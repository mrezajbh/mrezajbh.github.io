var Ju=0,eh=1,Qu=2;var _a=1,ju=2,Lr=3,Ts=0,Dn=1,gn=2,Xs=0,Nr=1,nh=2,ih=3,sh=4,al=5;var qs=100,tf=101,ef=102,nf=103,sf=104,rf=200,ol=201,af=202,of=203,rh=204,ya=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,To=0,Eo=1,Ro=2,Tr=3,Co=4,Po=5,Io=6,Lo=7,ah=0,xf=1,vf=2,Ni=0,oh=1,lh=2,ch=3,hh=4,uh=5,fh=6,dh=7;var ph=300,Ys=301,Dr=302,ll=303,cl=304,Vs=1e3,Ri=1001,No=1002,nn=1003,_f=1004;var Ma=1005;var Xe=1006,hl=1007;var ei=1008;var sn=1009,mh=1010,gh=1011,Es=1012,ul=1013,_i=1014,Kn=1015,yi=1016,fl=1017,dl=1018,Ks=1020,xh=35902,vh=35899,_h=1021,yh=1022,Un=1023,Ki=1026,Ji=1027,Fn=1028,pl=1029,Mi=1030,ml=1031;var gl=1033,Sa=33776,ba=33777,wa=33778,Aa=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37488,Al=37489,Ta=37490,Tl=37491,El=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Nl=37814,Dl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Gl=36492,Vl=36494,Hl=36495,Wl=36283,Xl=36284,Ea=36285,ql=36286;var na=2300,Do=2301,wo=2302,$c=2303,Zc=2400,Jc=2401,Qc=2402;var yf=3200;var Mh=0,Mf=1,$n="",Xn="srgb",Hs="srgb-linear",ia="linear",Ne="srgb";var Ao=7680;var Sf=519,bf=512,wf=513,Af=514,Ra=515,Tf=516,Ef=517,Sh=518,bh=519,wh=35044,Ur=35048;var Di="300 es",Qn=2e3,sa=2001;function lm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=ra("canvas");return i.style.display="block",i}var Au={},Er=null;function aa(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Cf(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Cf(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ea(...i){let t=i.join(" ");t in Au||(Au[t]=!0,ie(...i))}function Pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[To]:To,[Ro]:Io,[Co]:Co,[Tr]:Po,[Eo]:Eo,[Io]:Ro,[Lo]:Lo,[Po]:Tr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Uo=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function hm(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function Lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Df(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var ye=Ch,Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],x=n[s+3],g=r[a+0],v=r[a+1],y=r[a+2],d=r[a+3];if(x!==d||l!==g||c!==v||h!==y){let p=l*g+c*v+h*y+x*d;p<0&&(g=-g,v=-v,y=-y,d=-d,p=-p);let f=1-o;if(p<.9995){let M=Math.acos(p),F=Math.sin(M);f=Math.sin(f*M)/F,o=Math.sin(o*M)/F,l=l*f+g*o,c=c*f+v*o,h=h*f+y*o,x=x*f+d*o}else{l=l*f+g*o,c=c*f+v*o,h=h*f+y*o,x=x*f+d*o;let M=1/Math.sqrt(l*l+c*c+h*h+x*x);l*=M,c*=M,h*=M,x*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],x=r[a],g=r[a+1],v=r[a+2],y=r[a+3];return t[e]=o*y+h*x+l*v-c*g,t[e+1]=l*y+h*g+c*x-o*v,t[e+2]=c*y+h*v+o*g-l*x,t[e+3]=h*y-o*x-l*g-c*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),x=o(r/2),g=l(n/2),v=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=g*h*x+c*v*y,this._y=c*v*x-g*h*y,this._z=c*h*y+g*v*x,this._w=c*h*x-g*v*y;break;case"YXZ":this._x=g*h*x+c*v*y,this._y=c*v*x-g*h*y,this._z=c*h*y-g*v*x,this._w=c*h*x+g*v*y;break;case"ZXY":this._x=g*h*x-c*v*y,this._y=c*v*x+g*h*y,this._z=c*h*y+g*v*x,this._w=c*h*x-g*v*y;break;case"ZYX":this._x=g*h*x-c*v*y,this._y=c*v*x+g*h*y,this._z=c*h*y-g*v*x,this._w=c*h*x+g*v*y;break;case"YZX":this._x=g*h*x+c*v*y,this._y=c*v*x+g*h*y,this._z=c*h*y-g*v*x,this._w=c*h*x-g*v*y;break;case"XZY":this._x=g*h*x-c*v*y,this._y=c*v*x-g*h*y,this._z=c*h*y+g*v*x,this._w=c*h*x+g*v*y;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],x=e[10],g=n+o+x;if(g>0){let v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(h-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>x){let v=2*Math.sqrt(1+n-o-x);this._w=(h-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>x){let v=2*Math.sqrt(1+o-n-x);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+h)/v}else{let v=2*Math.sqrt(1+x-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),x=2*(r*n-a*e);return this.x=e+l*c+a*x-o*h,this.y=n+l*h+o*c-r*x,this.z=s+l*x+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var it=Ph,Cc=new it,Tu=new Pi,Ih=class Ih{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],x=n[7],g=n[2],v=n[5],y=n[8],d=s[0],p=s[3],f=s[6],M=s[1],F=s[4],C=s[7],I=s[2],R=s[5],u=s[8];return r[0]=a*d+o*M+l*I,r[3]=a*p+o*F+l*R,r[6]=a*f+o*C+l*u,r[1]=c*d+h*M+x*I,r[4]=c*p+h*F+x*R,r[7]=c*f+h*C+x*u,r[2]=g*d+v*M+y*I,r[5]=g*p+v*F+y*R,r[8]=g*f+v*C+y*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],x=h*a-o*c,g=o*l-h*r,v=c*r-a*l,y=e*x+n*g+s*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/y;return t[0]=x*d,t[1]=(s*c-h*n)*d,t[2]=(o*n-s*a)*d,t[3]=g*d,t[4]=(h*e-s*l)*d,t[5]=(s*r-o*e)*d,t[6]=v*d,t[7]=(n*l-c*e)*d,t[8]=(a*e-n*r)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var ce=Ih,Pc=new ce,Eu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Eu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Eu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Te=um();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=ra("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var dm=0,Lc=new it,Tn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Xe,a=ei,o=Un,l=sn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=$s(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ph;Tn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],x=l[8],g=l[1],v=l[5],y=l[9],d=l[2],p=l[6],f=l[10];if(Math.abs(h-g)<.01&&Math.abs(x-d)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+g)<.1&&Math.abs(x+d)<.1&&Math.abs(y+p)<.1&&Math.abs(c+v+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,C=(v+1)/2,I=(f+1)/2,R=(h+g)/4,u=(x+d)/4,m=(y+p)/4;return F>C&&F>I?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=R/n,r=u/n):C>I?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=R/s,r=m/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=u/r,s=m/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-y)*(p-y)+(x-d)*(x-d)+(g-h)*(g-h));return Math.abs(M)<.001&&(M=1),this.x=(p-y)/M,this.y=(x-d)/M,this.z=(g-h)/M,this.w=Math.acos((c+v+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var fe=Lh,Oo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,a,o,l,c,h,x,g,v,y,d,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,x,g,v,y,d,p)}set(t,e,n,s,r,a,o,l,c,h,x,g,v,y,d,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=x,f[14]=g,f[3]=v,f[7]=y,f[11]=d,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let g=a*h,v=a*x,y=o*h,d=o*x;e[0]=l*h,e[4]=-l*x,e[8]=c,e[1]=v+y*c,e[5]=g-d*c,e[9]=-o*l,e[2]=d-g*c,e[6]=y+v*c,e[10]=a*l}else if(t.order==="YXZ"){let g=l*h,v=l*x,y=c*h,d=c*x;e[0]=g+d*o,e[4]=y*o-v,e[8]=a*c,e[1]=a*x,e[5]=a*h,e[9]=-o,e[2]=v*o-y,e[6]=d+g*o,e[10]=a*l}else if(t.order==="ZXY"){let g=l*h,v=l*x,y=c*h,d=c*x;e[0]=g-d*o,e[4]=-a*x,e[8]=y+v*o,e[1]=v+y*o,e[5]=a*h,e[9]=d-g*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let g=a*h,v=a*x,y=o*h,d=o*x;e[0]=l*h,e[4]=y*c-v,e[8]=g*c+d,e[1]=l*x,e[5]=d*c+g,e[9]=v*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let g=a*l,v=a*c,y=o*l,d=o*c;e[0]=l*h,e[4]=d-g*x,e[8]=y*x+v,e[1]=x,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=v*x+y,e[10]=g-d*x}else if(t.order==="XZY"){let g=a*l,v=a*c,y=o*l,d=o*c;e[0]=l*h,e[4]=-x,e[8]=c*h,e[1]=g*x+d,e[5]=a*h,e[9]=v*x-y,e[2]=y*x-v,e[6]=o*h,e[10]=d*x+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ds.crossVectors(n,Hn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ds.crossVectors(n,Hn)),ds.normalize(),eo.crossVectors(Hn,ds),s[0]=ds.x,s[4]=eo.x,s[8]=Hn.x,s[1]=ds.y,s[5]=eo.y,s[9]=Hn.y,s[2]=ds.z,s[6]=eo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],x=n[5],g=n[9],v=n[13],y=n[2],d=n[6],p=n[10],f=n[14],M=n[3],F=n[7],C=n[11],I=n[15],R=s[0],u=s[4],m=s[8],L=s[12],A=s[1],E=s[5],N=s[9],D=s[13],O=s[2],W=s[6],K=s[10],Z=s[14],at=s[3],$=s[7],j=s[11],X=s[15];return r[0]=a*R+o*A+l*O+c*at,r[4]=a*u+o*E+l*W+c*$,r[8]=a*m+o*N+l*K+c*j,r[12]=a*L+o*D+l*Z+c*X,r[1]=h*R+x*A+g*O+v*at,r[5]=h*u+x*E+g*W+v*$,r[9]=h*m+x*N+g*K+v*j,r[13]=h*L+x*D+g*Z+v*X,r[2]=y*R+d*A+p*O+f*at,r[6]=y*u+d*E+p*W+f*$,r[10]=y*m+d*N+p*K+f*j,r[14]=y*L+d*D+p*Z+f*X,r[3]=M*R+F*A+C*O+I*at,r[7]=M*u+F*E+C*W+I*$,r[11]=M*m+F*N+C*K+I*j,r[15]=M*L+F*D+C*Z+I*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],x=t[6],g=t[10],v=t[14],y=t[3],d=t[7],p=t[11],f=t[15],M=l*v-c*g,F=o*v-c*x,C=o*g-l*x,I=a*v-c*h,R=a*g-l*h,u=a*x-o*h;return e*(d*M-p*F+f*C)-n*(y*M-p*I+f*R)+s*(y*F-d*I+f*u)-r*(y*C-d*R+p*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],x=t[9],g=t[10],v=t[11],y=t[12],d=t[13],p=t[14],f=t[15],M=e*o-n*a,F=e*l-s*a,C=e*c-r*a,I=n*l-s*o,R=n*c-r*o,u=s*c-r*l,m=h*d-x*y,L=h*p-g*y,A=h*f-v*y,E=x*p-g*d,N=x*f-v*d,D=g*f-v*p,O=M*D-F*N+C*E+I*A-R*L+u*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return t[0]=(o*D-l*N+c*E)*W,t[1]=(s*N-n*D-r*E)*W,t[2]=(d*u-p*R+f*I)*W,t[3]=(g*R-x*u-v*I)*W,t[4]=(l*A-a*D-c*L)*W,t[5]=(e*D-s*A+r*L)*W,t[6]=(p*C-y*u-f*F)*W,t[7]=(h*u-g*C+v*F)*W,t[8]=(a*N-o*A+c*m)*W,t[9]=(n*A-e*N-r*m)*W,t[10]=(y*R-d*C+f*M)*W,t[11]=(x*C-h*R-v*M)*W,t[12]=(o*L-a*E-l*m)*W,t[13]=(e*E-n*L+s*m)*W,t[14]=(d*F-y*I-p*M)*W,t[15]=(h*I-x*F+g*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,x=o+o,g=r*c,v=r*h,y=r*x,d=a*h,p=a*x,f=o*x,M=l*c,F=l*h,C=l*x,I=n.x,R=n.y,u=n.z;return s[0]=(1-(d+f))*I,s[1]=(v+C)*I,s[2]=(y-F)*I,s[3]=0,s[4]=(v-C)*R,s[5]=(1-(g+f))*R,s[6]=(p+M)*R,s[7]=0,s[8]=(y+F)*u,s[9]=(p-M)*u,s[10]=(1-(g+d))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,x=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=x,fi.elements[9]*=x,fi.elements[10]*=x,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2*r/(e-t),x=2*r/(n-s),g=(e+t)/(e-t),v=(n+s)/(n-s),y,d;if(l)y=r/(a-r),d=a*r/(a-r);else if(o===Qn)y=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===sa)y=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=x,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),x=2/(n-s),g=-(e+t)/(e-t),v=-(n+s)/(n-s),y,d;if(l)y=1/(a-r),d=a/(a-r);else if(o===Qn)y=-2/(a-r),d=-(a+r)/(a-r);else if(o===sa)y=-1/(a-r),d=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=x,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=y,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var De=rl,dr=new it,fi=new De,pm=new it(0,0,0),mm=new it(1,1,1),ds=new it,eo=new it,Hn=new it,Cu=new De,Pu=new Pi,_s=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],x=s[2],g=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,v),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,Iu=new it,pr=new Pi,Vi=new De,no=new it,Zr=new it,xm=new it,vm=new Pi,Lu=new it(1,0,0),Nu=new it(0,1,0),Du=new it(0,0,1),Uu={type:"added"},_m={type:"removed"},mr={type:"childadded",child:null},Nc={type:"childremoved",child:null},qn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new _s,n=new Pi,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ce}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Zr,no,this.up):Vi.lookAt(no,Zr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Vi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),mr.child=t,this.dispatchEvent(mr),mr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let x=l[c];r(t.shapes,x)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),x=a(t.shapes),g=a(t.skeletons),v=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),v.length>0&&(n.animations=v),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new it(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gs=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let d of t.hand.values()){let p=e.getJointPose(d,n),f=this._getHandJoint(c,d);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],x=c.joints["thumb-tip"],g=h.position.distanceTo(x.position),v=.02,y=.005;c.inputState.pinching&&g>v+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=v-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},io={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=hm(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Te.workingToColorSpace(An.copy(this),t),Math.round(Re(An.r*255,0,255))*65536+Math.round(Re(An.g*255,0,255))*256+Math.round(Re(An.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let x=a-o;switch(c=h<=.5?x/(a+o):x/(2-a-o),a){case n:l=(s-r)/x+(s<r?6:0);break;case s:l=(r-n)/x+2;break;case r:l=(n-s)/x+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Xn){Te.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(io);let n=Rc(ps.h,io.h,e),s=Rc(ps.s,io.s,e),r=Rc(ps.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ce;Ce.NAMES=Uf;var gi=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new it,Hi=new it,Uc=new it,Wi=new it,gr=new it,xr=new it,Fu=new it,Fc=new it,Oc=new it,Bc=new it,zc=new fe,kc=new fe,Gc=new fe,vs=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Hi.subVectors(n,e),Uc.subVectors(t,e);let a=di.dot(di),o=di.dot(Hi),l=di.dot(Uc),c=Hi.dot(Hi),h=Hi.dot(Uc),x=a*c-o*o;if(x===0)return r.set(0,0,0),null;let g=1/x,v=(c*l-o*h)*g,y=(a*h-o*l)*g;return r.set(1-v-y,y,v)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Hi.subVectors(t,e),di.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),Fc.subVectors(t,n);let l=gr.dot(Fc),c=xr.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let h=gr.dot(Oc),x=xr.dot(Oc);if(h>=0&&x<=h)return e.copy(s);let g=l*x-h*c;if(g<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gr,a);Bc.subVectors(t,r);let v=gr.dot(Bc),y=xr.dot(Bc);if(y>=0&&v<=y)return e.copy(r);let d=v*c-l*y;if(d<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(xr,o);let p=h*y-v*x;if(p<=0&&x-h>=0&&v-y>=0)return Fu.subVectors(r,s),o=(x-h)/(x-h+(v-y)),e.copy(s).addScaledVector(Fu,o);let f=1/(p+d+g);return a=d*f,o=g*f,e.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),ro.subVectors(this.max,Jr),vr.subVectors(t.a,Jr),_r.subVectors(t.b,Jr),yr.subVectors(t.c,Jr),ms.subVectors(_r,vr),gs.subVectors(yr,_r),Os.subVectors(vr,yr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return!Vc(e,vr,_r,yr,ro)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,vr,_r,yr,ro))?!1:(ao.crossVectors(ms,gs),e=[ao.x,ao.y,ao.z],Vc(e,vr,_r,yr,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new it,new it,new it,new it,new it,new it,new it,new it],pi=new it,so=new ys,vr=new it,_r=new it,yr=new it,ms=new it,gs=new it,Os=new it,Jr=new it,ro=new it,ao=new it,Bs=new it;function Vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new it,oo=new ye,Mm=0,be=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.array)}};var ca=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gn=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=new ys,Qr=new it,Hc=new it,$i=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Hc)),this.expandByPoint(Qr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,Jn=new De,Wc=new qn,Mr=new it,Wn=new ys,jr=new ys,yn=new it,cn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lm(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Wn.min,jr.min),Wn.expandByPoint(yn),yn.addVectors(Wn.max,jr.max),Wn.expandByPoint(yn)):(Wn.expandByPoint(jr.min),Wn.expandByPoint(jr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),yn.add(Mr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new it,l[L]=new it;let h=new it,x=new it,g=new it,v=new ye,y=new ye,d=new ye,p=new it,f=new it;function M(L,A,E){c[L]=c[A]=c[E]=1,h.fromBufferAttribute(n,L),x.fromBufferAttribute(n,A),g.fromBufferAttribute(n,E),v.fromBufferAttribute(r,L),y.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),x.sub(h),g.sub(h),y.sub(v),d.sub(v);let N=1/(y.x*d.y-d.x*y.y);isFinite(N)&&(p.copy(x).multiplyScalar(d.y).addScaledVector(g,-y.y).multiplyScalar(N),f.copy(g).multiplyScalar(y.x).addScaledVector(x,-d.x).multiplyScalar(N),o[L].add(p),o[A].add(p),o[E].add(p),l[L].add(f),l[A].add(f),l[E].add(f))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let L=0,A=F.length;L<A;++L){let E=F[L],N=E.start,D=E.count;for(let O=N,W=N+D;O<W;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let C=new it,I=new it,R=new it,u=new it;function m(L){R.fromBufferAttribute(s,L),u.copy(R);let A=o[L];C.copy(A),C.sub(R.multiplyScalar(R.dot(A))).normalize(),I.crossVectors(u,A);let N=I.dot(l[L])<0?-1:1;a.setXYZW(L,C.x,C.y,C.z,N)}for(let L=0,A=n.count;L<A;++L)c[L]&&m(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,v=n.count;g<v;g++)n.setXYZ(g,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,c=new it,h=new it,x=new it;if(t)for(let g=0,v=t.count;g<v;g+=3){let y=t.getX(g+0),d=t.getX(g+1),p=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,d),a.fromBufferAttribute(e,p),h.subVectors(a,r),x.subVectors(s,r),h.cross(x),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let g=0,v=e.count;g<v;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),h.subVectors(a,r),x.subVectors(s,r),h.cross(x),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,x=o.normalized,g=new c.constructor(l.length*h),v=0,y=0;for(let d=0,p=l.length;d<p;d++){o.isInterleavedBufferAttribute?v=l[d]*o.data.stride+o.offset:v=l[d]*h;for(let f=0;f<h;f++)g[y++]=c[v++]}return new be(g,h,x)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,x=c.length;h<x;h++){let g=c[h],v=t(g,n);l.push(v)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let x=0,g=c.length;x<g;x++){let v=c[x];h.push(v.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],x=r[c];for(let g=0,v=x.length;g<v;g++)h.push(x[g].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let x=a[c];this.addGroup(x.start,x.count,x.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new it,jn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.data.array)}},Xc=new it,wm=new it,Am=new ce,mi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xc.subVectors(n,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,Ms=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Nr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ya,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new it,qc=new it,lo=new it,co=new it,ua=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),x,g,v,y;if(h>0)if(x=a*l-o,g=a*o-l,y=r*h,x>=0)if(g>=-y)if(g<=y){let d=1/h;x*=d,g*=d,v=x*(x+a*g+2*o)+g*(a*x+g+2*l)+c}else g=r,x=Math.max(0,-(a*g+o)),v=-x*x+g*(g+2*l)+c;else g=-r,x=Math.max(0,-(a*g+o)),v=-x*x+g*(g+2*l)+c;else g<=-y?(x=Math.max(0,-(-a*r+o)),g=x>0?-r:Math.min(Math.max(-r,-l),r),v=-x*x+g*(g+2*l)+c):g<=y?(x=0,g=Math.min(Math.max(-r,-l),r),v=g*(g+2*l)+c):(x=Math.max(0,-(a*r+o)),g=x>0?r:Math.min(Math.max(-r,-l),r),v=-x*x+g*(g+2*l)+c);else g=a>0?-r:r,x=Math.max(0,-(a*g+o)),v=-x*x+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(qc).addScaledVector(lo,g),v}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,x=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),h>=0?(r=(t.min.y-g.y)*h,a=(t.max.y-g.y)*h):(r=(t.max.y-g.y)*h,a=(t.min.y-g.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(o=(t.min.z-g.z)*x,l=(t.max.z-g.z)*x):(o=(t.max.z-g.z)*x,l=(t.min.z-g.z)*x),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,x=t.x-a.x,g=t.y-a.y,v=t.z-a.z,y=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=n.x-a.x,M=n.y-a.y,F=n.z-a.z,C=Math.abs(l),I=Math.abs(c),R=Math.abs(h),u,m,L,A,E,N,D,O,W,K,Z,at;if(C>=I&&C>=R?(L=l,N=x,W=y,at=f,l>=0?(u=c,m=h,A=g,E=v,D=d,O=p,K=M,Z=F):(u=h,m=c,A=v,E=g,D=p,O=d,K=F,Z=M)):I>=R?(L=c,N=g,W=d,at=M,c>=0?(u=h,m=l,A=v,E=x,D=p,O=y,K=F,Z=f):(u=l,m=h,A=x,E=v,D=y,O=p,K=f,Z=F)):(L=h,N=v,W=p,at=F,h>=0?(u=l,m=c,A=x,E=g,D=y,O=d,K=f,Z=M):(u=c,m=l,A=g,E=x,D=d,O=y,K=M,Z=f)),L===0)return null;let $=u/L,j=m/L,X=1/L,lt=A-$*N,dt=E-j*N,nt=D-$*W,vt=O-j*W,Pt=K-$*at,_t=Z-j*at,yt=Pt*vt-_t*nt,Ft=lt*_t-dt*Pt,ge=nt*dt-vt*lt;if(s){if(yt<0||Ft<0||ge<0)return null}else if((yt<0||Ft<0||ge<0)&&(yt>0||Ft>0||ge>0))return null;let Kt=yt+Ft+ge;if(Kt===0)return null;let de=X*(yt*N+Ft*W+ge*at);return(Kt>0?de<0:de>0)?null:this.at(de/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zo=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new De,zs=new ua,ho=new $i,zu=new it,uo=new it,fo=new it,po=new it,Yc=new it,mo=new it,ku=new it,go=new it,dn=class extends qn{constructor(t=new cn,e=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],x=r[l];h!==0&&(Yc.fromBufferAttribute(x,t),a?mo.addScaledVector(Yc,h):mo.addScaledVector(Yc.sub(e),h))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ho,zu)===null||zs.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,x=r.attributes.normal,g=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,d=g.length;y<d;y++){let p=g[y],f=a[p.materialIndex],M=Math.max(p.start,v.start),F=Math.min(o.count,Math.min(p.start+p.count,v.start+v.count));for(let C=M,I=F;C<I;C+=3){let R=o.getX(C),u=o.getX(C+1),m=o.getX(C+2);s=xo(this,f,t,n,c,h,x,R,u,m),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),d=Math.min(o.count,v.start+v.count);for(let p=y,f=d;p<f;p+=3){let M=o.getX(p),F=o.getX(p+1),C=o.getX(p+2);s=xo(this,a,t,n,c,h,x,M,F,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,d=g.length;y<d;y++){let p=g[y],f=a[p.materialIndex],M=Math.max(p.start,v.start),F=Math.min(l.count,Math.min(p.start+p.count,v.start+v.count));for(let C=M,I=F;C<I;C+=3){let R=C,u=C+1,m=C+2;s=xo(this,f,t,n,c,h,x,R,u,m),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),d=Math.min(l.count,v.start+v.count);for(let p=y,f=d;p<f;p+=3){let M=p,F=p+1,C=p+2;s=xo(this,a,t,n,c,h,x,M,F,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Em(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,uo),i.getVertexPosition(l,fo),i.getVertexPosition(c,po);let h=Em(i,t,e,n,uo,fo,po,ku);if(h){let x=new it;vs.getBarycoord(ku,uo,fo,po,x),s&&(h.uv=vs.getInterpolatedAttribute(s,o,l,c,x,new ye)),r&&(h.uv1=vs.getInterpolatedAttribute(r,o,l,c,x,new ye)),a&&(h.normal=vs.getInterpolatedAttribute(a,o,l,c,x,new it),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let g={a:o,b:l,c,normal:new it,materialIndex:0};vs.getNormal(uo,fo,po,g.normal),h.face=g,h.barycoord=x}return h}var ti=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,x,g){super(null,a,o,l,c,h,s,r,x,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ks=new $i,Rm=new ye(.5,.5),vo=new it,Ws=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],x=r[5],g=r[6],v=r[7],y=r[8],d=r[9],p=r[10],f=r[11],M=r[12],F=r[13],C=r[14],I=r[15];if(s[0].setComponents(c-a,v-h,f-y,I-M).normalize(),s[1].setComponents(c+a,v+h,f+y,I+M).normalize(),s[2].setComponents(c+o,v+x,f+d,I+F).normalize(),s[3].setComponents(c-o,v-x,f-d,I-F).normalize(),n)s[4].setComponents(l,g,p,C).normalize(),s[5].setComponents(c-l,v-g,f-p,I-C).normalize();else if(s[4].setComponents(c-l,v-g,f-p,I-C).normalize(),e===Qn)s[5].setComponents(c+l,v+g,f+p,I+C).normalize();else if(e===sa)s[5].setComponents(l,g,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Rm.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new De,ko=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Go=class extends Ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vo=new it,Ho=new it,Vu=new De,ta=new ua,_o=new $i,Kc=new it,Hu=new it,Wo=class extends qn{constructor(t=new cn,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Ho.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Ho);t.setAttribute("lineDistance",new Gn(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Vu.copy(s).invert(),ta.copy(t.ray).applyMatrix4(Vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,g=n.attributes.position;if(h!==null){let v=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let d=v,p=y-1;d<p;d+=c){let f=h.getX(d),M=h.getX(d+1),F=yo(this,t,ta,l,f,M,d);F&&e.push(F)}if(this.isLineLoop){let d=h.getX(y-1),p=h.getX(v),f=yo(this,t,ta,l,d,p,y-1);f&&e.push(f)}}else{let v=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let d=v,p=y-1;d<p;d+=c){let f=yo(this,t,ta,l,d,d+1,d);f&&e.push(f)}if(this.isLineLoop){let d=yo(this,t,ta,l,y-1,v,y-1);d&&e.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Ho.fromBufferAttribute(o,r),e.distanceSqToSegment(Vo,Ho,Kc,Hu)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kc);if(!(c<t.near||c>t.far))return{distance:c,point:Hu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wu=new it,Xu=new it,fa=class extends Wo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),Xu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo(Xu);t.setAttribute("lineDistance",new Gn(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var da=class extends Tn{constructor(t=[],e=Ys,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xi=class extends Tn{constructor(t,e,n=_i,s,r,a,o=nn,l=nn,c,h=Ki,x=1){if(h!==Ki&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:x};super(g,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends xi{constructor(t,e=_i,n=Ys,s,r,a=nn,o=nn,l,c=Ki){let h={width:t,height:t,depth:1},x=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pr=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],x=[],g=0,v=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(h,3)),this.setAttribute("uv",new Gn(x,2));function y(d,p,f,M,F,C,I,R,u,m,L){let A=C/u,E=I/m,N=C/2,D=I/2,O=R/2,W=u+1,K=m+1,Z=0,at=0,$=new it;for(let j=0;j<K;j++){let X=j*E-D;for(let lt=0;lt<W;lt++){let dt=lt*A-N;$[d]=dt*M,$[p]=X*F,$[f]=O,c.push($.x,$.y,$.z),$[d]=0,$[p]=0,$[f]=R>0?1:-1,h.push($.x,$.y,$.z),x.push(lt/u),x.push(1-j/m),Z+=1}}for(let j=0;j<m;j++)for(let X=0;X<u;X++){let lt=g+X+W*j,dt=g+X+W*(j+1),nt=g+(X+1)+W*(j+1),vt=g+(X+1)+W*j;l.push(lt,dt,vt),l.push(dt,nt,vt),at+=6}o.addGroup(v,at,L),v+=at,g+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ga=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,x=t/o,g=e/l,v=[],y=[],d=[],p=[];for(let f=0;f<h;f++){let M=f*g-a;for(let F=0;F<c;F++){let C=F*x-r;y.push(C,-M,0),d.push(0,0,1),p.push(F/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let F=M+c*f,C=M+c*(f+1),I=M+1+c*(f+1),R=M+1+c*f;v.push(F,C,R),v.push(C,I,R)}this.setIndex(v),this.setAttribute("position",new Gn(y,3)),this.setAttribute("normal",new Gn(d,3)),this.setAttribute("uv",new Gn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Ff={clone:Zs,merge:En},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vi=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xo=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,v=this._weightNext,y=(n-e)/(s-e),d=y*y,p=d*y,f=-g*p+2*g*d-g*y,M=(1+g)*p+(-1.5-2*g)*d+(-.5+g)*y+1,F=(-1-v)*p+(1.5+v)*d+.5*y,C=v*p-v*d;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+M*a[c+I]+F*a[l+I]+C*a[x+I];return r}},Ko=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),x=1-h;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*h;return r}},$o=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,x=this.outTangents;if(!h||!x){let y=(n-e)/(s-e),d=1-y;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*y;return r}let g=o*2,v=t-1;for(let y=0;y!==o;++y){let d=a[c+y],p=a[l+y],f=v*g+y*2,M=x[f],F=x[f+1],C=t*g+y*2,I=h[C],R=h[C+1],u=Nm(n,e,M,I,s);r[y]=Of(u,d,F,R,p)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case $c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let x=o*n,g=x-n,v=x+n;for(let y=0;y!==n;++y){let d=e[x+y];if(d!==e[g+y]||d!==e[v+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let x=o*n,g=a*n;for(let v=0;v!==n;++v)e[g+v]=e[x+v]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Do;var ws=class extends Yn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=na;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var Qo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var jo=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Yn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=na;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,x){return c.push(h,x),this},this.removeHandler=function(h){let x=c.indexOf(h);return x!==-1&&c.splice(x,2),this},this.getHandler=function(h){for(let x=0,g=c.length;x<g;x+=2){let v=c[x],y=c[x+1];if(v.global&&(v.lastIndex=0),v.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=new it,bo=new Pi,Ei=new it,va=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(So,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new it,$u=new ye,Zu=new ye,Nn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Zu),e.subVectors(Zu,$u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var il=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zi=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var br=-90,wr=1,Ir=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(br,wr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(br,wr,t,e);r.layers=this.layers,this.add(r);let a=new Nn(br,wr,t,e);a.layers=this.layers,this.add(a);let o=new Nn(br,wr,t,e);o.layers=this.layers,this.add(o);let l=new Nn(br,wr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(br,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=d,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(x,g,v),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},sl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Dm=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",Um="[^"+Th.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),km=new RegExp("^"+Fm+Om+Bm+zm+"$"),Gm=["material","materials","bones","map"],jc=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=jc;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var th=Nh;function Rh(i,t,e,n){let s=Vm(n);switch(e){case _h:return i*t;case Fn:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ta:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(i){switch(i){case sn:case mh:return{byteLength:1,components:1};case Es:case gh:case yi:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case _i:case ul:case Kn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,x=c.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,c,h),o.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:x}}function n(o,l,c){let h=l.array,x=l.updateRanges;if(i.bindBuffer(c,o),x.length===0)i.bufferSubData(c,0,h);else{x.sort((v,y)=>v.start-y.start);let g=0;for(let v=1;v<x.length;v++){let y=x[g],d=x[v];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++g,x[g]=d)}x.length=g+1;for(let v=0,y=x.length;v<y;v++){let d=x[v];i.bufferSubData(c,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Km,alphatest_fragment:$m,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:Qm,batching_pars_vertex:jm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:v0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:E0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:Z0,map_fragment:J0,map_pars_fragment:Q0,map_particle_fragment:j0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:vg,packing:_g,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:bg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Ng,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Kg,cube_frag:$g,depth_vert:Zg,depth_frag:Jg,distance_vert:Qg,distance_frag:jg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:ox,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:vx,points_frag:_x,shadow_vert:yx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:bx},Gt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Fi={basic:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:En([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:En([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:En([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:En([Gt.points,Gt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:En([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:En([Gt.common,Gt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:En([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:En([Gt.sprite,Gt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:En([Gt.common,Gt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:En([Gt.lights,Gt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Kl={r:0,b:0,g:0},wx=new De,od=new ce;od.set(-1,0,0,0,1,0,0,0,1);function Ax(i,t,e,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,x=0,g=null;function v(M){let F=M.isScene===!0?M.background:null;if(F&&F.isTexture){let C=M.backgroundBlurriness>0;F=t.get(F,C)}return F}function y(M){let F=!1,C=v(M);C===null?p(a,o):C&&C.isColor&&(p(C,1),F=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(M,F){let C=v(F);C&&C.isCubeTexture?(c===void 0&&(c=new dn(new Pr(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Zs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,R,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=C,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(F.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=Te.getTransfer(C.colorSpace)!==Ne,(h!==C||x!==C.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,x=C.version,g=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new dn(new ga(2,2),new Li({name:"BackgroundMaterial",uniforms:Zs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=Te.getTransfer(C.colorSpace)!==Ne,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||x!==C.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,x=C.version,g=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,F){M.getRGB(Kl,Ah(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,F,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,F=1){a.set(M),o=F,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:y,addToRenderList:d,dispose:f}}function Tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function o(E,N,D,O,W){let K=!1,Z=x(E,O,D,N);r!==Z&&(r=Z,c(r.object)),K=v(E,O,D,W),K&&y(E,O,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,C(E,N,D,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function x(E,N,D,O){let W=O.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let Z=E.isInstancedMesh===!0?E.id:0,at=K[Z];at===void 0&&(at={},K[Z]=at);let $=at[D.id];$===void 0&&($={},at[D.id]=$);let j=$[W];return j===void 0&&(j=g(l()),$[W]=j),j}function g(E){let N=[],D=[],O=[];for(let W=0;W<e;W++)N[W]=0,D[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:O,object:E,attributes:{},index:null}}function v(E,N,D,O){let W=r.attributes,K=N.attributes,Z=0,at=D.getAttributes();for(let $ in at)if(at[$].location>=0){let X=W[$],lt=K[$];if(lt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor)),X===void 0||X.attribute!==lt||lt&&X.data!==lt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==O}function y(E,N,D,O){let W={},K=N.attributes,Z=0,at=D.getAttributes();for(let $ in at)if(at[$].location>=0){let X=K[$];X===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let lt={};lt.attribute=X,X&&X.data&&(lt.data=X.data),W[$]=lt,Z++}r.attributes=W,r.attributesNum=Z,r.index=O}function d(){let E=r.newAttributes;for(let N=0,D=E.length;N<D;N++)E[N]=0}function p(E){f(E,0)}function f(E,N){let D=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;D[E]=1,O[E]===0&&(i.enableVertexAttribArray(E),O[E]=1),W[E]!==N&&(i.vertexAttribDivisor(E,N),W[E]=N)}function M(){let E=r.newAttributes,N=r.enabledAttributes;for(let D=0,O=N.length;D<O;D++)N[D]!==E[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function F(E,N,D,O,W,K,Z){Z===!0?i.vertexAttribIPointer(E,N,D,W,K):i.vertexAttribPointer(E,N,D,O,W,K)}function C(E,N,D,O){d();let W=O.attributes,K=D.getAttributes(),Z=N.defaultAttributeValues;for(let at in K){let $=K[at];if($.location>=0){let j=W[at];if(j===void 0&&(at==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),at==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){let X=j.normalized,lt=j.itemSize,dt=t.get(j);if(dt===void 0)continue;let nt=dt.buffer,vt=dt.type,Pt=dt.bytesPerElement,_t=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===ul;if(j.isInterleavedBufferAttribute){let yt=j.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ge=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Kt=0;Kt<$.locationSize;Kt++)f($.location+Kt,yt.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Kt=0;Kt<$.locationSize;Kt++)p($.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Kt=0;Kt<$.locationSize;Kt++)F($.location+Kt,lt/$.locationSize,vt,X,Ft*Pt,(ge+lt/$.locationSize*Kt)*Pt,_t)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<$.locationSize;yt++)f($.location+yt,j.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<$.locationSize;yt++)p($.location+yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let yt=0;yt<$.locationSize;yt++)F($.location+yt,lt/$.locationSize,vt,X,lt*Pt,lt/$.locationSize*yt*Pt,_t)}}else if(Z!==void 0){let X=Z[at];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv($.location,X);break;case 3:i.vertexAttrib3fv($.location,X);break;case 4:i.vertexAttrib4fv($.location,X);break;default:i.vertexAttrib1fv($.location,X)}}}}M()}function I(){L();for(let E in n){let N=n[E];for(let D in N){let O=N[D];for(let W in O){let K=O[W];for(let Z in K)h(K[Z].object),delete K[Z];delete O[W]}}delete n[E]}}function R(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let D in N){let O=N[D];for(let W in O){let K=O[W];for(let Z in K)h(K[Z].object),delete K[Z];delete O[W]}}delete n[E.id]}function u(E){for(let N in n){let D=n[N];for(let O in D){let W=D[O];if(W[E.id]===void 0)continue;let K=W[E.id];for(let Z in K)h(K[Z].object),delete K[Z];delete W[E.id]}}}function m(E){for(let N in n){let D=n[N],O=E.isInstancedMesh===!0?E.id:0,W=D[O];if(W!==void 0){for(let K in W){let Z=W[K];for(let at in Z)h(Z[at].object),delete Z[at];delete W[K]}delete D[O],Object.keys(D).length===0&&delete n[N]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:m,releaseStatesOfProgram:u,initAttributes:d,enableAttribute:p,disableUnusedAttributes:M}}function Ex(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let g=0;for(let v=0;v<h;v++)g+=c[v];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Un&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let m=u===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==sn&&u!==Kn&&!m&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:v,maxVertexTextures:y,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:F,maxFragmentUniforms:C,maxSamples:I,samples:R}}function Cx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let v=x.length!==0||g||n!==0||s;return s=g,n=x.length,v},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,g){e=h(x,g,0)},this.setState=function(x,g,v){let y=x.clippingPlanes,d=x.clipIntersection,p=x.clipShadows,f=i.get(x);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,F=M*4,C=f.clippingState||null;l.value=C,C=h(y,g,F,v);for(let I=0;I!==F;++I)C[I]=e[I];f.clippingState=C,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(x,g,v,y){let d=x!==null?x.length:0,p=null;if(d!==0){if(p=l.value,y!==!0||p===null){let f=v+d*4,M=g.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let F=0,C=v;F!==d;++F,C+=4)a.copy(x[F]).applyMatrix4(M,o),a.normal.toArray(p,C),p[C+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,p}}var Ia=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new dn(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=Xe),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zf=256,Px=3,Ix=20,ld=256,cd=16,Lx=3,Nx=new it,Dx=new Ce,Zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new dn(new Pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let x=l.autoClear,g=l.autoClearColor,v=l.autoClearDepth,y=l.autoClearStencil,d=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,d===null&&(t.background=l.getClearColor(Dx));let p=new Ir(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=x,l.autoClearColor=g,l.autoClearDepth=v,l.autoClearStencil=y,t.background=d,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,Lf(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===Dr?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),n=Math.log2(t)-Px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function kf(i,t,e){return new Ia(i,{minFilter:ei,generateMipmaps:t,type:yi,colorSpace:Hs,depthBuffer:e})}function La(i,t,e){return new Li({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Dn,blending:Xs,depthTest:!1,depthWrite:!1})}function Ux(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function Fx(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function Ox(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ix}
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
	`)}function Gf(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,v=!1){return g==null?null:v?a(g):r(g)}function r(g){if(g&&g.isTexture){let v=g.mapping;if(v===ll||v===cl)if(t.has(g)){let y=t.get(g).texture;return o(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let d=new Ia(y.height);return d.fromEquirectangularTexture(i,g),t.set(g,d),g.addEventListener("dispose",c),o(d.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let v=g.mapping,y=v===ll||v===cl,d=v===Ys||v===Dr;if(y||d){let p=e.get(g),f=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return n===null&&(n=new Zl(i)),p=y?n.fromEquirectangular(g,p):n.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,e.set(g,p),p.texture;if(p!==void 0)return p.texture;{let M=g.image;return y&&M&&M.height>0||d&&M&&l(M)?(n===null&&(n=new Zl(i)),p=y?n.fromEquirectangular(g):n.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,e.set(g,p),g.addEventListener("dispose",h),p.texture):null}}}return g}function o(g,v){return v===ll?g.mapping=Ys:v===cl&&(g.mapping=Dr),g}function l(g){let v=0,y=6;for(let d=0;d<y;d++)g[d]!==void 0&&v++;return v===y}function c(g){let v=g.target;v.removeEventListener("dispose",c);let y=t.get(v);y!==void 0&&(t.delete(v),y.dispose())}function h(g){let v=g.target;v.removeEventListener("dispose",h);let y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ea("WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let p in y.attributes)t.remove(y.attributes[p]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let d=r.get(y);d&&(t.remove(d),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,d){return s[d.id]!==void 0||(d.addEventListener("dispose",o),s[d.id]=new WeakRef(d),a.register(d,d.id,d),e.memory.geometries++),d}function h(y){let d=y.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function x(y){let d=y.index,p=y.attributes.position,f=0;if(p===void 0)return;let M=d!==null?d.array.length:p.array.length/3-1,F=p.count>=65535?ha:ca,C=new F(Math.ceil(M/3)*6,1),I=C.array;if(d!==null){let u=d.array;f=d.version;for(let m=0,L=0;m<M;m+=3){let A=u[m+0],E=u[m+1],N=u[m+2];I[L++]=A,I[L++]=E,I[L++]=E,I[L++]=N,I[L++]=N,I[L++]=A}}else{f=p.version;for(let u=0,m=0;u<M;u+=3){let L=u+0,A=u+1,E=u+2;I[m++]=L,I[m++]=A,I[m++]=A,I[m++]=E,I[m++]=E,I[m++]=L}}C.version=f;let R=r.get(y);R&&t.remove(R),r.set(y,C)}function g(y){let d=r.get(y);if(d){let p=y.index;p!==null&&d.version<p.version&&x(y)}else x(y);return r.get(y)}function v(){for(let y in s){let d=s[y].deref();d!==void 0&&l(d)}}return{get:c,update:h,getWireframeAttribute:g,dispose:v}}function Gx(i,t,e){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function l(x,g){i.drawElements(n,g,r,x*a),e.update(g,n,1)}function c(x,g,v){v!==0&&(i.drawElementsInstanced(n,g,r,x*a,v),e.update(g,n,v))}function h(x,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,x,0,v);let d=0;for(let p=0;p<v;p++)d+=g[p];e.update(d,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=h!==void 0?h.length:0,g=n.get(o);if(g===void 0||g.count!==x){let L=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],F=0;v===!0&&(F=1),y===!0&&(F=2),d===!0&&(F=3);let C=o.attributes.position.count*F,I=1;C>t.maxTextureSize&&(I=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let R=new Float32Array(C*I*4*x),u=new oa(R,C,I,x);u.type=Kn,u.needsUpdate=!0;let m=F*4;for(let A=0;A<x;A++){let E=p[A],N=f[A],D=M[A],O=C*I*4*A;for(let W=0;W<E.count;W++){let K=W*m;v===!0&&(s.fromBufferAttribute(E,W),R[O+K+0]=s.x,R[O+K+1]=s.y,R[O+K+2]=s.z,R[O+K+3]=0),y===!0&&(s.fromBufferAttribute(N,W),R[O+K+4]=s.x,R[O+K+5]=s.y,R[O+K+6]=s.z,R[O+K+7]=0),d===!0&&(s.fromBufferAttribute(D,W),R[O+K+8]=s.x,R[O+K+9]=s.y,R[O+K+10]=s.z,R[O+K+11]=D.itemSize===4?s.w:1)}}g={count:x,texture:u,size:new ye(C,I)},n.set(o,g),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let d=0;d<c.length;d++)v+=c[d];let y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Wx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,x=c.geometry,g=t.get(c,x);if(r.get(g)!==h&&(t.update(g),r.set(g,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==h&&(v.update(),r.set(v,h))}return g}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xx={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function qx(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gn([0,2,0,0,2,0],2));let x=new vi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new dn(h,x),v=new il(-1,1,1,-1,0,1),y=null,d=null,p=!1,f,M=null,F=[],C=!1;this.setSize=function(I,R){a.setSize(I,R),o!==null&&o.setSize(I,R),l!==null&&l.setSize(I,R);for(let u=0;u<F.length;u++){let m=F[u];m.setSize&&m.setSize(I,R)}},this.setEffects=function(I){F=I,C=F.length>0&&F[0].isRenderPass===!0;let R=a.width,u=a.height;F.length>0&&o===null&&(o=new Sn(R,u,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(R,u,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let m=s===!0&&F.some(L=>L.needsDepthTexture===!0);m!==(a.depthTexture!==null)&&(m===!0&&c===null&&(c=new xi(R,u),r===!0&&(c.format=Ji,c.type=Ks)),a.dispose(),a.depthTexture=m?c:null,a.resolveDepthBuffer=m,a.storeMultisampledDepthBuffer=m);for(let L=0;L<F.length;L++){let A=F[L];A.setSize&&A.setSize(R,u),m&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(I,R){if(p||I.toneMapping===Ni&&F.length===0)return!1;if(M=R,R!==null){let u=R.width,m=R.height;(a.width!==u||a.height!==m)&&this.setSize(u,m)}return C===!1&&I.setRenderTarget(a),f=I.toneMapping,I.toneMapping=Ni,!0},this.hasRenderPass=function(){return C},this.end=function(I,R){I.toneMapping=f,p=!0;let u=a,m=o;for(let L=0;L<F.length;L++){let A=F[L];A.enabled!==!1&&(A.render(I,m,u,R),A.needsSwap!==!1&&(u=m,m=m===o?l:o))}if(y!==I.outputColorSpace||d!==I.toneMapping){y=I.outputColorSpace,d=I.toneMapping,x.defines={},Te.getTransfer(y)===Ne&&(x.defines.SRGB_TRANSFER="");let L=Xx[d];L&&(x.defines[L]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=u.texture,I.setRenderTarget(M),I.render(g,v),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),x.dispose()}}var hd=new Tn,ud=new xi(1,1),fd=new pa(1),dd=new oa,pd=new Bo,md=new da,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),vn(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),vn(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),vn(e,n)}}function t1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(ud):r=hd,e.setTexture2D(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(fd):r=md,e.setTextureCube(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function f1(i){switch(i){case 5126:return Yx;case 35664:return Kx;case 35665:return $x;case 35666:return Zx;case 35674:return Jx;case 35675:return Qx;case 35676:return jx;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(i,t){i.uniform1fv(this.addr,t)}function p1(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function m1(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function g1(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _1(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function M1(i,t){i.uniform2iv(this.addr,t)}function S1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function A1(i,t){i.uniform2uiv(this.addr,t)}function T1(i,t){i.uniform3uiv(this.addr,t)}function E1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function P1(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(fd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return A1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f1(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function N1(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kf(e,c===void 0?new Fh(o,i,t):new Oh(o,i,t));break}else{let x=e.map[o];x===void 0&&(x=new Bh(o),Kf(e,x)),e=x}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);N1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D1=37297,U1=0;function F1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zf=new ce;function O1(i){Te._getMatrix(Zf,Te.workingColorSpace,i);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+F1(i.getShaderSource(t),o)}else return r}function B1(i,t){let e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z1={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[fh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function k1(i,t){let e=z1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new it;function G1(){Te.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(X1,q1)}function q1(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(Y1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $1={[_a]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Z1(i){return $1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J1={[Dr]:"ENVMAP_MODE_REFRACTION"};function Q1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[ah]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j1[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Z1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q1(e),x=tv(e),g=V1(e),v=H1(r),y=s.createProgram(),d,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Pa).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(d=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?me.tonemapping_pars_fragment:"",e.toneMapping!==Ni?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),G1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=zh(a),a=Qf(a,e),a=jf(a,e),o=zh(o),o=Qf(o,e),o=jf(o,e),a=td(a),o=td(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,d=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Di?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Di?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=f+d+a,F=f+p+o,C=$f(s,s.VERTEX_SHADER,M),I=$f(s,s.FRAGMENT_SHADER,F);s.attachShader(y,C),s.attachShader(y,I),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(C)||"",D=s.getShaderInfoLog(I)||"",O=E.trim(),W=N.trim(),K=D.trim(),Z=!0,at=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,I);else{let $=Jf(s,C,"vertex"),j=Jf(s,I,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+$+`
`+j)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(W===""||K==="")&&(at=!1);at&&(A.diagnostics={runnable:Z,programLog:O,vertexShader:{log:W,prefix:d},fragmentShader:{log:K,prefix:p}})}s.deleteShader(C),s.deleteShader(I),u=new Fr(s,y),m=W1(s,y)}let u;this.getUniforms=function(){return u===void 0&&R(this),u};let m;this.getAttributes=function(){return m===void 0&&R(this),m};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(y,D1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=I,this}var nv=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i){return i===Mi||i===Ta||i===Ea}function sv(i,t,e,n,s,r){let a=new la,o=new kh,l=new Set,c=[],h=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(u){return l.add(u),u===0?"uv":`uv${u}`}function y(u,m,L,A,E,N){let D=A.fog,O=E.geometry,W=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?A.environment:null,K=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,Z=t.get(u.envMap||W,K),at=g[u.type],$=n.precision;u.precision!==null&&($=n.getMaxPrecision(u.precision),$!==u.precision&&ie("WebGLProgram.getParameters:",u.precision,"not supported, using",$,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,X=j!==void 0?j.length:0,lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let dt,nt,vt,Pt;if(at){let zt=Fi[at];dt=zt.vertexShader,nt=zt.fragmentShader}else{dt=u.vertexShader,nt=u.fragmentShader;let zt=o.getVertexShaderStage(u),Pe=o.getFragmentShaderStage(u);o.update(u,zt,Pe),vt=zt.id,Pt=Pe.id}let _t=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ft=E.isInstancedMesh===!0,ge=E.isBatchedMesh===!0,Kt=!!u.map,de=!!u.matcap,Ue=!!Z,xe=Ue&&Z.isPMREMTexture===!0,pn=!!u.aoMap,rn=!!u.lightMap,bn=!!u.bumpMap&&u.wireframe===!1,qe=!!u.normalMap,Zn=!!u.displacementMap,hn=!!u.emissiveMap,Pn=!!u.metalnessMap,In=!!u.roughnessMap,On=u.anisotropy>0,J=u.clearcoat>0,Bn=u.diffuseRoughness>0,qt=u.dispersion>0,Ie=u.retroreflectivity>0,Bt=u.iridescence>0,ue=u.sheen>0,te=u.transmission>0,ae=On&&!!u.anisotropyMap,B=J&&!!u.clearcoatMap,T=J&&!!u.clearcoatNormalMap,et=J&&!!u.clearcoatRoughnessMap,St=Bn&&!!u.diffuseRoughnessMap,xt=Bt&&!!u.iridescenceMap,Lt=Bt&&!!u.iridescenceThicknessMap,Ut=ue&&!!u.sheenColorMap,ft=ue&&!!u.sheenRoughnessMap,mt=!!u.specularMap,Rt=!!u.specularColorMap,H=!!u.specularIntensityMap,gt=te&&!!u.transmissionMap,ct=te&&!!u.thicknessMap,It=!!u.gradientMap,Et=!!u.alphaMap,Nt=u.alphaTest>0,Zt=!!u.alphaHash,ne=!!u.extensions,At=Ni;u.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(At=i.toneMapping);let jt=xe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,he={shaderID:at,shaderType:u.type,shaderName:u.name,vertexShader:dt,fragmentShader:nt,defines:u.defines,customVertexShaderID:vt,customFragmentShaderID:Pt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:$,batching:ge,batchingColor:ge&&E._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&E.instanceColor!==null,instancingMorph:Ft&&E.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Kt,matcap:de,envMap:Ue,envMapMode:Ue&&Z.mapping,envMapPMREM:xe,envMapMaxLod:xe?jt.length-1:null,envMapSize:xe?jt[0].width:null,aoMap:pn,lightMap:rn,bumpMap:bn,normalMap:qe,displacementMap:Zn,emissiveMap:hn,normalMapObjectSpace:qe&&u.normalMapType===Mf,normalMapTangentSpace:qe&&u.normalMapType===Mh,packedNormalMap:qe&&u.normalMapType===Mh&&iv(u.normalMap.format),metalnessMap:Pn,roughnessMap:In,anisotropy:On,anisotropyMap:ae,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:Bn,diffuseRoughnessMap:St,dispersion:qt,retroreflection:Ie,iridescence:Bt,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:ue,sheenColorMap:Ut,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:Rt,specularIntensityMap:H,transmission:te,transmissionMap:gt,thicknessMap:ct,gradientMap:It,opaque:u.transparent===!1&&u.blending===Nr&&u.alphaToCoverage===!1,alphaMap:Et,alphaTest:Nt,alphaHash:Zt,combine:u.combine,mapUv:Kt&&v(u.map.channel),aoMapUv:pn&&v(u.aoMap.channel),lightMapUv:rn&&v(u.lightMap.channel),bumpMapUv:bn&&v(u.bumpMap.channel),normalMapUv:qe&&v(u.normalMap.channel),displacementMapUv:Zn&&v(u.displacementMap.channel),emissiveMapUv:hn&&v(u.emissiveMap.channel),metalnessMapUv:Pn&&v(u.metalnessMap.channel),roughnessMapUv:In&&v(u.roughnessMap.channel),anisotropyMapUv:ae&&v(u.anisotropyMap.channel),clearcoatMapUv:B&&v(u.clearcoatMap.channel),clearcoatNormalMapUv:T&&v(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&v(u.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&v(u.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(u.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(u.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(u.sheenRoughnessMap.channel),specularMapUv:mt&&v(u.specularMap.channel),specularColorMapUv:Rt&&v(u.specularColorMap.channel),specularIntensityMapUv:H&&v(u.specularIntensityMap.channel),transmissionMapUv:gt&&v(u.transmissionMap.channel),thicknessMapUv:ct&&v(u.thicknessMap.channel),alphaMapUv:Et&&v(u.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(qe||On),vertexNormals:!!O.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!O.attributes.uv&&(Kt||Et),fog:!!D,useFog:u.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||O.attributes.normal===void 0&&qe===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:yt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:lt,numSunLights:m.sun.length,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numSunLightShadows:m.sunShadowMap.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numLightProbeGrids:N.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Kt&&u.map.isVideoTexture===!0&&Te.getTransfer(u.map.colorSpace)===Ne,decodeVideoTextureEmissive:hn&&u.emissiveMap.isVideoTexture===!0&&Te.getTransfer(u.emissiveMap.colorSpace)===Ne,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===gn,flipSided:u.side===Dn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:ne&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&u.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function d(u){let m=[];if(u.shaderID?m.push(u.shaderID):(m.push(u.customVertexShaderID),m.push(u.customFragmentShaderID)),u.defines!==void 0)for(let L in u.defines)m.push(L),m.push(u.defines[L]);return u.isRawShaderMaterial===!1&&(p(m,u),f(m,u),m.push(i.outputColorSpace)),m.push(u.customProgramCacheKey),m.join()}function p(u,m){u.push(m.precision),u.push(m.outputColorSpace),u.push(m.envMapMode),u.push(m.envMapPMREM),u.push(m.envMapMaxLod),u.push(m.envMapSize),u.push(m.mapUv),u.push(m.alphaMapUv),u.push(m.lightMapUv),u.push(m.aoMapUv),u.push(m.bumpMapUv),u.push(m.normalMapUv),u.push(m.displacementMapUv),u.push(m.emissiveMapUv),u.push(m.metalnessMapUv),u.push(m.roughnessMapUv),u.push(m.anisotropyMapUv),u.push(m.clearcoatMapUv),u.push(m.clearcoatNormalMapUv),u.push(m.clearcoatRoughnessMapUv),u.push(m.diffuseRoughnessMapUv),u.push(m.iridescenceMapUv),u.push(m.iridescenceThicknessMapUv),u.push(m.sheenColorMapUv),u.push(m.sheenRoughnessMapUv),u.push(m.specularMapUv),u.push(m.specularColorMapUv),u.push(m.specularIntensityMapUv),u.push(m.transmissionMapUv),u.push(m.thicknessMapUv),u.push(m.combine),u.push(m.fogExp2),u.push(m.sizeAttenuation),u.push(m.morphTargetsCount),u.push(m.numSunLights),u.push(m.numDirLights),u.push(m.numPointLights),u.push(m.numSpotLights),u.push(m.numSpotLightMaps),u.push(m.numHemiLights),u.push(m.numRectAreaLights),u.push(m.numSunLightShadows),u.push(m.numDirLightShadows),u.push(m.numPointLightShadows),u.push(m.numSpotLightShadows),u.push(m.numSpotLightShadowsWithMaps),u.push(m.numLightProbes),u.push(m.numLightProbeGrids),u.push(m.shadowMapType),u.push(m.toneMapping),u.push(m.numClippingPlanes),u.push(m.numClipIntersection),u.push(m.depthPacking)}function f(u,m){a.disableAll(),m.instancing&&a.enable(0),m.instancingColor&&a.enable(1),m.instancingMorph&&a.enable(2),m.matcap&&a.enable(3),m.envMap&&a.enable(4),m.normalMapObjectSpace&&a.enable(5),m.normalMapTangentSpace&&a.enable(6),m.clearcoat&&a.enable(7),m.iridescence&&a.enable(8),m.alphaTest&&a.enable(9),m.vertexColors&&a.enable(10),m.vertexAlphas&&a.enable(11),m.vertexUv1s&&a.enable(12),m.vertexUv2s&&a.enable(13),m.vertexUv3s&&a.enable(14),m.vertexTangents&&a.enable(15),m.anisotropy&&a.enable(16),m.alphaHash&&a.enable(17),m.batching&&a.enable(18),m.dispersion&&a.enable(19),m.retroreflection&&a.enable(24),m.diffuseRoughness&&a.enable(25),m.batchingColor&&a.enable(20),m.gradientMap&&a.enable(21),m.packedNormalMap&&a.enable(22),m.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),m.numLightProbeGrids>0&&a.enable(22),m.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function M(u){let m=g[u.type],L;if(m){let A=Fi[m];L=Ff.clone(A.uniforms)}else L=u.uniforms;return L}function F(u,m){let L=h.get(m);return L!==void 0?++L.usedTimes:(L=new ev(i,m,u,s),c.push(L),h.set(m,L)),L}function C(u){if(--u.usedTimes===0){let m=c.indexOf(u);c[m]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function I(u){o.remove(u)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:d,getUniforms:M,acquireProgram:F,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:R}}function rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function o(g,v,y,d,p,f){let M=i[t];return M===void 0?(M={id:g.id,object:g,geometry:v,material:y,materialVariant:a(g),groupOrder:d,renderOrder:g.renderOrder,z:p,group:f},i[t]=M):(M.id=g.id,M.object=g,M.geometry=v,M.material=y,M.materialVariant=a(g),M.groupOrder=d,M.renderOrder=g.renderOrder,M.z=p,M.group=f),t++,M}function l(g,v,y,d,p,f,M){M.reversedDepth===!0&&(p=-p);let F=o(g,v,y,d,p,f);y.transmission>0?n.push(F):y.transparent===!0?s.push(F):e.push(F)}function c(g,v,y,d,p,f){let M=o(g,v,y,d,p,f);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):e.unshift(M)}function h(g,v){e.length>1&&e.sort(g||av),n.length>1&&n.sort(v||nd),s.length>1&&s.sort(v||nd)}function x(){for(let g=t,v=i.length;g<v;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:x,sort:h}}function ov(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Ce};break;case"SpotLight":e={position:new it,direction:new it,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new it);let s=new it,r=new De,a=new De;function o(c){let h=0,x=0,g=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let v=0,y=0,d=0,p=0,f=0,M=0,F=0,C=0,I=0,R=0,u=0,m=0,L=0,A=0;c.sort(uv);for(let N=0,D=c.length;N<D;N++){let O=c[N],W=O.color,K=O.intensity,Z=O.distance,at=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Mi?at=O.shadow.map.texture:at=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*K,x+=W.g*K,g+=W.b*K;else if(O.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(O.sh.coefficients[$],K);A++}else if(O.isSunLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,X=e.get(O);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[y]=X,n.sunShadowMap[y]=at;let lt=j.getViewportCount();for(let dt=0;dt<lt;dt++)n.sunShadowMatrix[d+dt]=j.getMatrix(dt),n.sunShadowCascade[d+dt]=j._cascadeData[dt];d+=lt,y++}n.sun[v]=$,v++}else if(O.isDirectionalLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,X=e.get(O);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=O.shadow.matrix,I++}n.directional[p]=$,p++}else if(O.isSpotLight){let $=t.get(O);$.position.setFromMatrixPosition(O.matrixWorld),$.color.copy(W).multiplyScalar(K),$.distance=Z,$.coneCos=Math.cos(O.angle),$.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),$.decay=O.decay,n.spot[M]=$;let j=O.shadow;if(O.map&&(n.spotLightMap[m]=O.map,m++,j.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[M]=j.matrix,O.castShadow){let X=e.get(O);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=at,u++}M++}else if(O.isRectAreaLight){let $=t.get(O);$.color.copy(W).multiplyScalar(K),$.halfWidth.set(O.width*.5,0,0),$.halfHeight.set(0,O.height*.5,0),n.rectArea[F]=$,F++}else if(O.isPointLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),$.distance=O.distance,$.decay=O.decay,O.castShadow){let j=O.shadow,X=e.get(O);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[f]=X,n.pointShadowMap[f]=at,n.pointShadowMatrix[f]=O.shadow.matrix,R++}n.point[f]=$,f++}else if(O.isHemisphereLight){let $=t.get(O);$.skyColor.copy(O.color).multiplyScalar(K),$.groundColor.copy(O.groundColor).multiplyScalar(K),n.hemi[C]=$,C++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=x,n.ambient[2]=g;let E=n.hash;(E.sunLength!==v||E.directionalLength!==p||E.pointLength!==f||E.spotLength!==M||E.rectAreaLength!==F||E.hemiLength!==C||E.numSunShadows!==y||E.numDirectionalShadows!==I||E.numPointShadows!==R||E.numSpotShadows!==u||E.numSpotMaps!==m||E.numLightProbes!==A)&&(n.sun.length=v,n.directional.length=p,n.spot.length=M,n.rectArea.length=F,n.point.length=f,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+m-L,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,E.sunLength=v,E.directionalLength=p,E.pointLength=f,E.spotLength=M,E.rectAreaLength=F,E.hemiLength=C,E.numSunShadows=y,E.numDirectionalShadows=I,E.numPointShadows=R,E.numSpotShadows=u,E.numSpotMaps=m,E.numLightProbes=A,n.version=hv++)}function l(c,h){let x=0,g=0,v=0,y=0,d=0,p=0,f=h.matrixWorldInverse;for(let M=0,F=c.length;M<F;M++){let C=c[M];if(C.isSunLight){let I=n.sun[x];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(f),x++}else if(C.isDirectionalLight){let I=n.directional[g];I.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),g++}else if(C.isSpotLight){let I=n.spot[y];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(f),I.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),y++}else if(C.isRectAreaLight){let I=n.rectArea[d];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(f),a.identity(),r.copy(C.matrixWorld),r.premultiply(f),a.extractRotation(r),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),d++}else if(C.isPointLight){let I=n.point[v];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(f),v++}else if(C.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function sd(i){let t=new fv(i),e=[],n=[],s=[];function r(x){h.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function o(x){n.push(x)}function l(){t.setup(e),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function c(x){t.setupView(e,x)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sd(i),t.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],xv=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],rd=new De,Ca=new it,Uh=new it;function vv(i,t,e){let n=new Ws,s=new ye,r=new ye,a=new fe,o=new Xo,l=new qo,c={},h=e.maxTextureSize,x={[Ts]:Dn,[Dn]:Ts,[gn]:gn},g=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let y=new cn;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new dn(y,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let f=this.type;this.render=function(R,u,m){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===ju&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Xs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=f!==this.type;D&&u.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=R.length;O<W;O++){let K=R[O],Z=K.shadow;if(Z===void 0){ie("WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let at=Z.getFrameExtents();s.multiply(at),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=$,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Lr){if(K.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Sn(s.x,s.y,{format:Mi,type:yi,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),Z.map.texture.name=K.name+".shadowMap",Z.map.depthTexture=new xi(s.x,s.y,Kn),Z.map.depthTexture.name=K.name+".shadowMapDepth",Z.map.depthTexture.format=Ki,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn}else K.isPointLight?(Z.map=new Ia(s.x),Z.map.depthTexture=new pa(s.x,_i)):(Z.map=new Sn(s.x,s.y),Z.map.depthTexture=new xi(s.x,s.y,_i)),Z.map.depthTexture.name=K.name+".shadowMap",Z.map.depthTexture.format=Ki,this.type===_a?(Z.map.depthTexture.compareFunction=$?Sh:Ra,Z.map.depthTexture.minFilter=Xe,Z.map.depthTexture.magFilter=Xe):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let j=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();K.isPointLight!==!0&&Z.updateMatrices(K,m);let X=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:m.layers;for(let lt=0;lt<j;lt++){let dt=Z.getCamera(lt);if(K.isPointLight){let nt=Z.camera,vt=Z.matrix,Pt=K.distance||nt.far;Pt!==nt.far&&(nt.far=Pt,nt.updateProjectionMatrix()),Ca.setFromMatrixPosition(K.matrixWorld),nt.position.copy(Ca),Uh.copy(nt.position),Uh.add(gv[lt]),nt.up.copy(xv[lt]),nt.lookAt(Uh),nt.updateMatrixWorld(),vt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),rd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(rd,nt.coordinateSystem,nt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(Z.map),i.clear());let nt=Z.getViewport(lt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),N.viewport(a)}n=Z.getFrustum(lt),C(u,m,dt,K,X,this.type)}Z.isPointLightShadow!==!0&&this.type===Lr&&M(Z,m),Z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(L,A,E)};function M(R,u){let m=t.update(d);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,v.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),R.mapPass===null?R.mapPass=new Sn(s.x,s.y,{format:Mi,type:yi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),g.uniforms.shadow_pass.value=R.map.depthTexture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(u,null,m,g,d,null),v.uniforms.shadow_pass.value=R.mapPass.texture,v.uniforms.resolution.value.set(R.map.width,R.map.height),v.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(u,null,m,v,d,null)}function F(R,u,m,L){let A=null,E=m.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)A=E;else if(A=m.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let N=A.uuid,D=u.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let W=O[D];W===void 0&&(W=A.clone(),O[D]=W,u.addEventListener("dispose",I)),A=W}if(A.visible=u.visible,A.wireframe=u.wireframe,L===Lr?A.side=u.shadowSide!==null?u.shadowSide:u.side:A.side=u.shadowSide!==null?u.shadowSide:x[u.side],A.alphaMap=u.alphaMap,A.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,A.map=u.map,A.clipShadows=u.clipShadows,A.clippingPlanes=u.clippingPlanes,A.clipIntersection=u.clipIntersection,A.displacementMap=u.displacementMap,A.displacementScale=u.displacementScale,A.displacementBias=u.displacementBias,A.wireframeLinewidth=u.wireframeLinewidth,A.linewidth=u.linewidth,m.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=m}return A}function C(R,u,m,L,A,E){if(R.visible===!1)return;if(R.layers.test(A)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===Lr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,R.matrixWorld);let O=t.update(R),W=R.material;if(Array.isArray(W)){let K=O.groups;for(let Z=0,at=K.length;Z<at;Z++){let $=K[Z],j=W[$.materialIndex];if(j&&j.visible){let X=F(R,j,L,E);R.onBeforeShadow(i,R,u,m,O,X,$),i.renderBufferDirect(m,null,O,X,R,$),R.onAfterShadow(i,R,u,m,O,X,$)}}}else if(W.visible){let K=F(R,W,L,E);R.onBeforeShadow(i,R,u,m,O,K,null),i.renderBufferDirect(m,null,O,K,R,null),R.onAfterShadow(i,R,u,m,O,K,null)}}let D=R.children;for(let O=0,W=D.length;O<W;O++)C(D[O],u,m,L,A,E)}function I(R){R.target.removeEventListener("dispose",I);for(let m in c){let L=c[m],A=R.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function _v(i,t){function e(){let H=!1,gt=new fe,ct=null,It=new fe(0,0,0,0);return{setMask:function(Et){ct!==Et&&!H&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){H=Et},setClear:function(Et,Nt,Zt,ne,At){At===!0&&(Et*=ne,Nt*=ne,Zt*=ne),gt.set(Et,Nt,Zt,ne),It.equals(gt)===!1&&(i.clearColor(Et,Nt,Zt,ne),It.copy(gt))},reset:function(){H=!1,ct=null,It.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,ct=null,It=null,Et=null;return{setReversed:function(Nt){if(gt!==Nt){let Zt=t.get("EXT_clip_control");Nt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),gt=Nt;let ne=Et;Et=null,this.setClear(ne)}},getReversed:function(){return gt},setTest:function(Nt){Nt?yt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Nt){ct!==Nt&&!H&&(i.depthMask(Nt),ct=Nt)},setFunc:function(Nt){if(gt&&(Nt=If[Nt]),It!==Nt){switch(Nt){case To:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Nt}},setLocked:function(Nt){H=Nt},setClear:function(Nt){Et!==Nt&&(Et=Nt,gt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){H=!1,ct=null,It=null,Et=null,gt=!1}}}function s(){let H=!1,gt=null,ct=null,It=null,Et=null,Nt=null,Zt=null,ne=null,At=null;return{setTest:function(jt){H||(jt?yt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!H&&(i.stencilMask(jt),gt=jt)},setFunc:function(jt,he,zt){(ct!==jt||It!==he||Et!==zt)&&(i.stencilFunc(jt,he,zt),ct=jt,It=he,Et=zt)},setOp:function(jt,he,zt){(Nt!==jt||Zt!==he||ne!==zt)&&(i.stencilOp(jt,he,zt),Nt=jt,Zt=he,ne=zt)},setLocked:function(jt){H=jt},setClear:function(jt){At!==jt&&(i.clearStencil(jt),At=jt)},reset:function(){H=!1,gt=null,ct=null,It=null,Et=null,Nt=null,Zt=null,ne=null,At=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},x={},g={},v=new WeakMap,y=[],d=null,p=!1,f=null,M=null,F=null,C=null,I=null,R=null,u=null,m=new Ce(0,0,0),L=0,A=!1,E=null,N=null,D=null,O=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=at>=2);let j=null,X={},lt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),nt=new fe().fromArray(lt),vt=new fe().fromArray(dt);function Pt(H,gt,ct,It){let Et=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(H,Nt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(gt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Nt}let _t={};_t[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Tr),bn(!1),qe(eh),yt(i.CULL_FACE),pn(Xs);function yt(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ft(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ge(H,gt){return g[H]!==gt?(i.bindFramebuffer(H,gt),g[H]=gt,H===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Kt(H,gt){let ct=y,It=!1;if(H){ct=v.get(gt),ct===void 0&&(ct=[],v.set(gt,ct));let Et=H.textures;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Zt=Et.length;Nt<Zt;Nt++)ct[Nt]=i.COLOR_ATTACHMENT0+Nt;ct.length=Et.length,It=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,It=!0);It&&i.drawBuffers(ct)}function de(H){return d!==H?(i.useProgram(H),d=H,!0):!1}let Ue={[qs]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};Ue[nf]=i.MIN,Ue[sf]=i.MAX;let xe={[rf]:i.ZERO,[ol]:i.ONE,[af]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function pn(H,gt,ct,It,Et,Nt,Zt,ne,At,jt){if(H===Xs){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),H!==al){if(H!==f||jt!==A){if((M!==qs||I!==qs)&&(i.blendEquation(i.FUNC_ADD),M=qs,I=qs),jt)switch(H){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",H);break}else switch(H){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",H);break}F=null,C=null,R=null,u=null,m.set(0,0,0),L=0,f=H,A=jt}return}Et=Et||gt,Nt=Nt||ct,Zt=Zt||It,(gt!==M||Et!==I)&&(i.blendEquationSeparate(Ue[gt],Ue[Et]),M=gt,I=Et),(ct!==F||It!==C||Nt!==R||Zt!==u)&&(i.blendFuncSeparate(xe[ct],xe[It],xe[Nt],xe[Zt]),F=ct,C=It,R=Nt,u=Zt),(ne.equals(m)===!1||At!==L)&&(i.blendColor(ne.r,ne.g,ne.b,At),m.copy(ne),L=At),f=H,A=!1}function rn(H,gt){H.side===gn?Ft(i.CULL_FACE):yt(i.CULL_FACE);let ct=H.side===Dn;gt&&(ct=!ct),bn(ct),H.blending===Nr&&H.transparent===!1?pn(Xs):pn(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let It=H.stencilWrite;o.setTest(It),It&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),hn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function bn(H){E!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),E=H)}function qe(H){H!==Ju?(yt(i.CULL_FACE),H!==N&&(H===eh?i.cullFace(i.BACK):H===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),N=H}function Zn(H){H!==D&&(Z&&i.lineWidth(H),D=H)}function hn(H,gt,ct){H?(yt(i.POLYGON_OFFSET_FILL),(O!==gt||W!==ct)&&(O=gt,W=ct,a.getReversed()&&(gt=-gt,ct=-ct),i.polygonOffset(gt,ct))):Ft(i.POLYGON_OFFSET_FILL)}function Pn(H){H?yt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function In(H){H===void 0&&(H=i.TEXTURE0+K-1),j!==H&&(i.activeTexture(H),j=H)}function On(H,gt,ct){ct===void 0&&(j===null?ct=i.TEXTURE0+K-1:ct=j);let It=X[ct];It===void 0&&(It={type:void 0,texture:void 0},X[ct]=It),(It.type!==H||It.texture!==gt)&&(j!==ct&&(i.activeTexture(ct),j=ct),i.bindTexture(H,gt||_t[H]),It.type=H,It.texture=gt)}function J(){let H=X[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Bn(){try{i.compressedTexImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function ae(){try{i.texStorage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function B(){try{i.texStorage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function T(){try{i.texImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function et(){try{i.texImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function St(H){return x[H]!==void 0?x[H]:i.getParameter(H)}function xt(H,gt){x[H]!==gt&&(i.pixelStorei(H,gt),x[H]=gt)}function Lt(H){nt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),nt.copy(H))}function Ut(H){vt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),vt.copy(H))}function ft(H,gt){let ct=c.get(gt);ct===void 0&&(ct=new WeakMap,c.set(gt,ct));let It=ct.get(H);It===void 0&&(It=i.getUniformBlockIndex(gt,H.name),i.uniformBlockBinding(gt,It,It),ct.set(H,It))}function mt(H,gt,ct){let Et=c.get(gt).get(H);l[Et]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},x={},j=null,X={},g={},l={},v=new WeakMap,y=[],d=null,p=!1,f=null,M=null,F=null,C=null,I=null,R=null,u=null,m=new Ce(0,0,0),L=0,A=!1,E=null,N=null,D=null,O=null,W=null,nt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ft,bindFramebuffer:ge,drawBuffers:Kt,useProgram:de,setBlending:pn,setMaterial:rn,setFlipSided:bn,setCullFace:qe,setLineWidth:Zn,setPolygonOffset:hn,setScissorTest:Pn,activeTexture:In,bindTexture:On,unbindTexture:J,compressedTexImage2D:Bn,compressedTexImage3D:qt,texImage2D:T,texImage3D:et,pixelStorei:xt,getParameter:St,updateUBOMapping:ft,uniformBlockBinding:mt,texStorage2D:ae,texStorage3D:B,texSubImage2D:Ie,texSubImage3D:Bt,compressedTexSubImage2D:ue,compressedTexSubImage3D:te,scissor:Lt,viewport:Ut,reset:Rt}}function yv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,x=new Set,g,v=new WeakMap,y=new Set,d=new FinalizationRegistry(B=>y.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,T){return p?new OffscreenCanvas(B,T):ra("canvas")}function M(B,T,et){let St=1,xt=ae(B);if((xt.width>et||xt.height>et)&&(St=et/Math.max(xt.width,xt.height)),St<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Lt=Math.floor(St*xt.width),Ut=Math.floor(St*xt.height);g===void 0&&(g=f(Lt,Ut));let ft=T?f(Lt,Ut):g;return ft.width=Lt,ft.height=Ut,ft.getContext("2d").drawImage(B,0,0,Lt,Ut),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Lt+"x"+Ut+")."),ft}else return"data"in B&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function F(B){return B.generateMipmaps}function C(B){i.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(B,T,et,St,xt,Lt=!1){if(B!==null){if(i[B]!==void 0)return i[B];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ut;St&&(Ut=t.get("EXT_texture_norm16"),Ut||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===i.RED&&(et===i.FLOAT&&(ft=i.R32F),et===i.HALF_FLOAT&&(ft=i.R16F),et===i.UNSIGNED_BYTE&&(ft=i.R8),et===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.R16_EXT),et===i.SHORT&&Ut&&(ft=Ut.R16_SNORM_EXT)),T===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.R8UI),et===i.UNSIGNED_SHORT&&(ft=i.R16UI),et===i.UNSIGNED_INT&&(ft=i.R32UI),et===i.BYTE&&(ft=i.R8I),et===i.SHORT&&(ft=i.R16I),et===i.INT&&(ft=i.R32I)),T===i.RG&&(et===i.FLOAT&&(ft=i.RG32F),et===i.HALF_FLOAT&&(ft=i.RG16F),et===i.UNSIGNED_BYTE&&(ft=i.RG8),et===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RG16_EXT),et===i.SHORT&&Ut&&(ft=Ut.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RG8UI),et===i.UNSIGNED_SHORT&&(ft=i.RG16UI),et===i.UNSIGNED_INT&&(ft=i.RG32UI),et===i.BYTE&&(ft=i.RG8I),et===i.SHORT&&(ft=i.RG16I),et===i.INT&&(ft=i.RG32I)),T===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),et===i.UNSIGNED_INT&&(ft=i.RGB32UI),et===i.BYTE&&(ft=i.RGB8I),et===i.SHORT&&(ft=i.RGB16I),et===i.INT&&(ft=i.RGB32I)),T===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),et===i.UNSIGNED_INT&&(ft=i.RGBA32UI),et===i.BYTE&&(ft=i.RGBA8I),et===i.SHORT&&(ft=i.RGBA16I),et===i.INT&&(ft=i.RGBA32I)),T===i.RGB&&(et===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGB16_EXT),et===i.SHORT&&Ut&&(ft=Ut.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),T===i.RGBA){let mt=Lt?ia:Te.getTransfer(xt);et===i.FLOAT&&(ft=i.RGBA32F),et===i.HALF_FLOAT&&(ft=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ft=mt===Ne?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGBA16_EXT),et===i.SHORT&&Ut&&(ft=Ut.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function u(B,T){let et;return B?T===null||T===_i||T===Ks?et=i.DEPTH24_STENCIL8:T===Kn?et=i.DEPTH32F_STENCIL8:T===Es&&(et=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_i||T===Ks?et=i.DEPTH_COMPONENT24:T===Kn?et=i.DEPTH_COMPONENT32F:T===Es&&(et=i.DEPTH_COMPONENT16),et}function m(B,T){return F(B)===!0||B.isFramebufferTexture&&B.minFilter!==nn&&B.minFilter!==Xe?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function L(B){let T=new WeakRef(B);n.get(B).__ref=T,y.add(T),d.register(B,T,T)}function A(B){let T=n.get(B).__ref;T!==void 0&&(y.delete(T),d.unregister(T))}function E(B){D(B.target)}function N(B){O(B.target)}function D(B){B.removeEventListener("dispose",E),A(B),K(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&x.delete(B)}function O(B){B.removeEventListener("dispose",N),A(B),at(B)}function W(){for(let B of y){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):D(T))}y.clear(),x.clear()}function K(B){let T=n.get(B);if(T.__webglInit===void 0)return;let et=B.source,St=v.get(et);if(St){let xt=St[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&Z(B),Object.keys(St).length===0&&v.delete(et)}n.remove(B)}function Z(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let et=B.source,St=v.get(et);delete St[T.__cacheKey],a.memory.textures--}function at(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=B.depthTexture;if(et&&et.renderTarget===B&&D(et),B.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Lt=0;Lt<T.__webglFramebuffer[xt].length;Lt++)i.deleteFramebuffer(T.__webglFramebuffer[xt][Lt]);else i.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[xt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=B.textures;for(let xt=0,Lt=St.length;xt<Lt;xt++){let Ut=n.get(St[xt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(St[xt])}n.remove(B)}let $=0;function j(){$=0}function X(){return $}function lt(B){$=B}function dt(){let B=$;return B>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,B}function nt(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function vt(B,T){let et=n.get(B);if(B.isVideoTexture&&ue(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let St=B.image;if(St===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(et,B,T);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+T)}function Pt(B,T){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){rn(et,B,T);return}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+T)}function _t(B,T){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){rn(et,B,T);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+T)}function yt(B,T){let et=n.get(B);if(B.version>0&&et.__version!==B.version){bn(et,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+T)}let Ft={[Vs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},ge={[nn]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Kt={[bf]:i.NEVER,[bh]:i.ALWAYS,[wf]:i.LESS,[Ra]:i.LEQUAL,[Af]:i.EQUAL,[Sh]:i.GEQUAL,[Tf]:i.GREATER,[Ef]:i.NOTEQUAL};function de(B,T){if(T.type===Kn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xe||T.magFilter===hl||T.magFilter===Ma||T.magFilter===ei||T.minFilter===Xe||T.minFilter===hl||T.minFilter===Ma||T.minFilter===ei)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ft[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ft[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ft[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ge[T.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Ma&&T.minFilter!==ei||T.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ue(B,T){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",E),L(T));let St=T.source,xt=v.get(St);xt===void 0&&(xt={},v.set(St,xt));let Lt=nt(T);if(Lt!==B.__cacheKey){xt[Lt]===void 0&&(xt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),xt[Lt].usedTimes++;let Ut=xt[B.__cacheKey];Ut!==void 0&&(xt[B.__cacheKey].usedTimes--,Ut.usedTimes===0&&Z(T)),B.__cacheKey=Lt,B.__webglTexture=xt[Lt].texture}return et}function xe(B,T,et){return Math.floor(Math.floor(B/et)/T)}function pn(B,T,et,St){let Lt=B.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,et,St,T.data);else{Lt.sort((H,gt)=>H.start-gt.start);let Ut=0;for(let H=1;H<Lt.length;H++){let gt=Lt[Ut],ct=Lt[H],It=gt.start+gt.count,Et=xe(ct.start,T.width,4),Nt=xe(gt.start,T.width,4);ct.start<=It+1&&Et===Nt&&xe(ct.start+ct.count-1,T.width,4)===Et?gt.count=Math.max(gt.count,ct.start+ct.count-gt.start):(++Ut,Lt[Ut]=ct)}Lt.length=Ut+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let H=0,gt=Lt.length;H<gt;H++){let ct=Lt[H],It=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),Nt=It%T.width,Zt=Math.floor(It/T.width),ne=Et,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Zt,ne,At,et,St,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function rn(B,T,et){let St=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=i.TEXTURE_3D);let xt=Ue(B,T),Lt=T.source;e.bindTexture(St,B.__webglTexture,i.TEXTURE0+et);let Ut=n.get(Lt);if(Lt.version!==Ut.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let At=Te.getPrimaries(Te.workingColorSpace),jt=T.colorSpace===$n?null:Te.getPrimaries(T.colorSpace),he=T.colorSpace===$n||At===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=M(T.image,!1,s.maxTextureSize);mt=te(T,mt);let Rt=r.convert(T.format,T.colorSpace),H=r.convert(T.type),gt=R(T.internalFormat,Rt,H,T.normalized,T.colorSpace,T.isVideoTexture);de(St,T);let ct,It=T.mipmaps,Et=T.isVideoTexture!==!0,Nt=Ut.__version===void 0||xt===!0,Zt=Lt.dataReady,ne=m(T,mt);if(T.isDepthTexture)gt=u(T.format===Ji,T.type),Nt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,gt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Rt,H,null));else if(T.isDataTexture)if(It.length>0){Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ne,gt,It[0].width,It[0].height);for(let At=0,jt=It.length;At<jt;At++)ct=It[At],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ct.width,ct.height,Rt,H,ct.data):e.texImage2D(i.TEXTURE_2D,At,gt,ct.width,ct.height,0,Rt,H,ct.data);T.generateMipmaps=!1}else Et?(Nt&&e.texStorage2D(i.TEXTURE_2D,ne,gt,mt.width,mt.height),Zt&&pn(T,mt,Rt,H)):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Rt,H,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Et&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,gt,It[0].width,It[0].height,mt.depth);for(let At=0,jt=It.length;At<jt;At++)if(ct=It[At],T.format!==Un)if(Rt!==null)if(Et){if(Zt)if(T.layerUpdates.size>0){let he=Rh(ct.width,ct.height,T.format,T.type);for(let zt of T.layerUpdates){let Pe=ct.data.subarray(zt*he/ct.data.BYTES_PER_ELEMENT,(zt+1)*he/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,zt,ct.width,ct.height,1,Rt,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,mt.depth,Rt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,gt,ct.width,ct.height,mt.depth,0,ct.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,mt.depth,Rt,H,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,gt,ct.width,ct.height,mt.depth,0,Rt,H,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ne,gt,It[0].width,It[0].height);for(let At=0,jt=It.length;At<jt;At++)ct=It[At],T.format!==Un?Rt!==null?Et?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,At,gt,ct.width,ct.height,0,ct.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ct.width,ct.height,Rt,H,ct.data):e.texImage2D(i.TEXTURE_2D,At,gt,ct.width,ct.height,0,Rt,H,ct.data)}else if(T.isDataArrayTexture)if(Et){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,gt,mt.width,mt.height,mt.depth),Zt)if(T.layerUpdates.size>0){let At=Rh(mt.width,mt.height,T.format,T.type);for(let jt of T.layerUpdates){let he=mt.data.subarray(jt*At/mt.data.BYTES_PER_ELEMENT,(jt+1)*At/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,mt.width,mt.height,1,Rt,H,he)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,H,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,mt.width,mt.height,mt.depth,0,Rt,H,mt.data);else if(T.isData3DTexture)Et?(Nt&&e.texStorage3D(i.TEXTURE_3D,ne,gt,mt.width,mt.height,mt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,H,mt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,mt.width,mt.height,mt.depth,0,Rt,H,mt.data);else if(T.isFramebufferTexture){if(Nt)if(Et)e.texStorage2D(i.TEXTURE_2D,ne,gt,mt.width,mt.height);else{let At=mt.width,jt=mt.height;for(let he=0;he<ne;he++)e.texImage2D(i.TEXTURE_2D,he,gt,At,jt,0,Rt,H,null),At>>=1,jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),mt.parentNode!==At){At.appendChild(mt),x.add(T),At.onpaint=jt=>{let he=jt.changedElements;for(let zt of x)he.includes(zt.image)&&(zt.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let he=i.RGBA,zt=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,zt,Pe,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(Et&&Nt){let At=ae(It[0]);e.texStorage2D(i.TEXTURE_2D,ne,gt,At.width,At.height)}for(let At=0,jt=It.length;At<jt;At++)ct=It[At],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Rt,H,ct):e.texImage2D(i.TEXTURE_2D,At,gt,Rt,H,ct);T.generateMipmaps=!1}else if(Et){if(Nt){let At=ae(mt);e.texStorage2D(i.TEXTURE_2D,ne,gt,At.width,At.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,H,mt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Rt,H,mt);F(T)&&T.mipmapsAutoUpdate===!0&&C(St),Ut.__version=Lt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function bn(B,T,et){if(T.image.length!==6)return;let St=Ue(B,T),xt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let Lt=n.get(xt);if(xt.version!==Lt.__version||St===!0){e.activeTexture(i.TEXTURE0+et);let Ut=Te.getPrimaries(Te.workingColorSpace),ft=T.colorSpace===$n?null:Te.getPrimaries(T.colorSpace),mt=T.colorSpace===$n||Ut===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Rt=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let zt=0;zt<6;zt++)!Rt&&!H?gt[zt]=M(T.image[zt],!0,s.maxCubemapSize):gt[zt]=H?T.image[zt].image:T.image[zt],gt[zt]=te(T,gt[zt]);let ct=gt[0],It=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),Nt=R(T.internalFormat,It,Et,T.normalized,T.colorSpace),Zt=T.isVideoTexture!==!0,ne=Lt.__version===void 0||St===!0,At=xt.dataReady,jt=m(T,ct);de(i.TEXTURE_CUBE_MAP,T);let he;if(T.isDepthTexture){if(Nt=u(T.format===Ji,T.type),ne)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ct.width,ct.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,ct.width,ct.height,0,It,Et,null)}else if(Rt){Zt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Nt,ct.width,ct.height);for(let zt=0;zt<6;zt++){he=gt[zt].mipmaps;for(let Pe=0;Pe<he.length;Pe++){let an=he[Pe];T.format!==Un?It!==null?Zt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,0,0,an.width,an.height,It,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,Nt,an.width,an.height,0,an.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,0,0,an.width,an.height,It,Et,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,Nt,an.width,an.height,0,It,Et,an.data)}}}else{if(he=T.mipmaps,Zt&&ne){he.length>0&&jt++;let zt=ae(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Nt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(H){Zt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,gt[zt].width,gt[zt].height,It,Et,gt[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,gt[zt].width,gt[zt].height,0,It,Et,gt[zt].data);for(let Pe=0;Pe<he.length;Pe++){let ri=he[Pe].image[zt].image;Zt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,0,0,ri.width,ri.height,It,Et,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,Nt,ri.width,ri.height,0,It,Et,ri.data)}}else{Zt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,It,Et,gt[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,It,Et,gt[zt]);for(let Pe=0;Pe<he.length;Pe++){let an=he[Pe];Zt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,0,0,It,Et,an.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,Nt,It,Et,an.image[zt])}}}F(T)&&T.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Lt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function qe(B,T,et,St,xt,Lt){let Ut=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),mt=R(et.internalFormat,Ut,ft,et.normalized,et.colorSpace),Rt=n.get(T),H=n.get(et);if(H.__renderTarget=T,!Rt.__hasExternalTextures){let gt=Math.max(1,T.width>>Lt),ct=Math.max(1,T.height>>Lt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Lt,mt,gt,ct,T.depth,0,Ut,ft,null):e.texImage2D(xt,Lt,mt,gt,ct,0,Ut,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,xt,H.__webglTexture,0,Ie(T)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,xt,H.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(B,T,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let St=T.depthTexture,xt=St&&St.isDepthTexture?St.type:null,Lt=u(T.stencilBuffer,xt),Ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),Lt,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),Lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,B)}else{let St=T.textures;for(let xt=0;xt<St.length;xt++){let Lt=St[xt],Ut=r.convert(Lt.format,Lt.colorSpace),ft=r.convert(Lt.type),mt=R(Lt.internalFormat,Ut,ft,Lt.normalized,Lt.colorSpace);Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),mt,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(B,T,et){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(T.depthTexture);xt.__renderTarget=T;let Lt=St?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Lt.width!==T.width||Lt.height!==T.height)&&(Lt.width=T.width,Lt.height=T.height,T.depthTexture.needsUpdate=!0),St?yt(T.depthTexture,0):vt(T.depthTexture,0);let Ut=xt.__webglTexture,ft=Ie(T),mt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Rt=T.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,mt,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,mt,Ut,0);else if(T.depthTexture.format===Ji)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,mt,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,mt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(B){let T=n.get(B),et=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let St=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",xt)};St.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=St}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let St=0;St<6;St++)hn(T.__webglFramebuffer[St],B,St);else B.texture.mipmaps.length>0?hn(T.__webglFramebuffer[0],B,0):hn(T.__webglFramebuffer,B,0);else if(et){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=i.createRenderbuffer(),Zn(T.__webglDepthbuffer[St],B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Zn(T.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(B,T,et){let St=n.get(B);T!==void 0&&qe(St.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Pn(B)}function On(B){let T=B.texture,et=n.get(B),St=n.get(T);B.addEventListener("dispose",N),L(B);let xt=B.textures,Lt=B.isWebGLCubeRenderTarget===!0,Ut=xt.length>1;if(Ut||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=T.version,a.memory.textures++),Lt){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let mt=0;mt<T.mipmaps.length;mt++)et.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else et.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)et.__webglFramebuffer[ft]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ft=0,mt=xt.length;ft<mt;ft++){let Rt=n.get(xt[ft]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Bt(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<xt.length;ft++){let mt=xt[ft];et.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);let Rt=r.convert(mt.format,mt.colorSpace),H=r.convert(mt.type),gt=R(mt.internalFormat,Rt,H,mt.normalized,mt.colorSpace,B.isXRRenderTarget===!0),ct=Ie(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),de(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)qe(et.__webglFramebuffer[ft][mt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else qe(et.__webglFramebuffer[ft],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);F(T)?C(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ft=0,mt=xt.length;ft<mt;ft++){let Rt=xt[ft],H=n.get(Rt),gt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(gt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,H.__webglTexture),de(gt,Rt),qe(et.__webglFramebuffer,B,Rt,i.COLOR_ATTACHMENT0+ft,gt,0),F(Rt)&&C(gt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,St.__webglTexture),de(ft,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)qe(et.__webglFramebuffer[mt],B,T,i.COLOR_ATTACHMENT0,ft,mt);else qe(et.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,ft,0);F(T)?C(ft):T.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Pn(B)}function J(B){let T=B.textures;for(let et=0,St=T.length;et<St;et++){let xt=T[et];if(F(xt)&&xt.mipmapsAutoUpdate===!0){let Lt=I(B),Ut=n.get(xt).__webglTexture;e.bindTexture(Lt,Ut),C(Lt),e.unbindTexture()}}}let Bn=[];function qt(B){if(B.samples>0){if(Bt(B)===!1){let T=B.textures,et=B.width,St=B.height,xt=i.COLOR_BUFFER_BIT,Lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(B),ft=T.length>1;if(ft)for(let Rt=0;Rt<T.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);let H=n.get(T[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,et,St,0,0,et,St,xt,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+Rt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Bn.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Rt=0;Rt<T.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);let H=n.get(T[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(B){return Math.min(s.maxSamples,B.samples)}function Bt(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ue(B){let T=a.render.frame;h.get(B)!==T&&(h.set(B,T),B.update())}function te(B,T){let et=B.colorSpace,St=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Hs&&et!==$n&&(Te.getTransfer(et)===Ne?(St!==Un||xt!==sn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",et)),T}function ae(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=j,this.getTextureUnits=X,this.setTextureUnits=lt,this.setTexture2D=vt,this.setTexture2DArray=Pt,this.setTexture3D=_t,this.setTextureCube=yt,this.rebindTextures=In,this.setupRenderTarget=On,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Bt,this.dispose=W}function Mv(i,t){function e(n,s=$n){let r,a=Te.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===yh)return i.RGB;if(n===Un)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Fn)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Aa)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===Al||n===Ta||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Ea||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,x=null,g=null,v=null,y=null,d=typeof XRWebGLBinding<"u",p=new Vh,f={},M=e.getContextAttributes(),F=null,C=null,I=[],R=[],u=new ye,m=null,L=null,A=new Nn;A.viewport=new fe;let E=new Nn;E.viewport=new fe;let N=[A,E],D=new sl,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let vt=I[nt];return vt===void 0&&(vt=new Cr,I[nt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(nt){let vt=I[nt];return vt===void 0&&(vt=new Cr,I[nt]=vt),vt.getGripSpace()},this.getHand=function(nt){let vt=I[nt];return vt===void 0&&(vt=new Cr,I[nt]=vt),vt.getHandSpace()};function K(nt){let vt=R.indexOf(nt.inputSource);if(vt===-1)return;let Pt=I[vt];Pt!==void 0&&(Pt.update(nt.inputSource,nt.frame,c||a),Pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<I.length;nt++){let vt=R[nt];vt!==null&&(R[nt]=null,I[nt].disconnect(vt))}O=null,W=null,p.reset();for(let nt in f)delete f[nt];if(t.setRenderTarget(F),v=null,g=null,x=null,s=null,C=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(u.width,u.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return x===null&&d&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(u),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,_t=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=M.stencil?Ji:Ki,_t=M.stencil?Ks:_i);let Ft={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};x=this.getBinding(),g=x.createProjectionLayer(Ft),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new Sn(g.textureWidth,g.textureHeight,{format:Un,type:sn,depthTexture:new xi(g.textureWidth,g.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),C=new Sn(v.framebufferWidth,v.framebufferHeight,{format:Un,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(nt){for(let vt=0;vt<nt.removed.length;vt++){let Pt=nt.removed[vt],_t=R.indexOf(Pt);_t>=0&&(R[_t]=null,I[_t].disconnect(Pt))}for(let vt=0;vt<nt.added.length;vt++){let Pt=nt.added[vt],_t=R.indexOf(Pt);if(_t===-1){for(let Ft=0;Ft<I.length;Ft++)if(Ft>=R.length){R.push(Pt),_t=Ft;break}else if(R[Ft]===null){R[Ft]=Pt,_t=Ft;break}if(_t===-1)break}let yt=I[_t];yt&&yt.connect(Pt)}}function $(nt,vt){vt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(vt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let vt=nt.near,Pt=nt.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),D.near=E.near=A.near=vt,D.far=E.far=A.far=Pt,(O!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,W=D.far),D.layers.mask=nt.layers.mask|6,A.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;let _t=nt.parent,yt=D.cameras;$(D,_t);for(let Ft=0;Ft<yt.length;Ft++)$(yt[Ft],_t);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),j(nt,D,_t)};function j(nt,vt,Pt){Pt===null?nt.matrix.copy(vt.matrixWorld):(nt.matrix.copy(Pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(vt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Uo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(g===null&&v===null))return l},this.setFoveation=function(nt){l=nt,g!==null&&(g.fixedFoveation=nt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(nt){return f[nt]};let X=null;function lt(nt,vt){if(h=vt.getViewerPose(c||a),y=vt,h!==null){let Pt=h.views;v!==null&&(t.setRenderTargetFramebuffer(C,v.framebuffer),t.setRenderTarget(C));let _t=!1;Pt.length!==D.cameras.length&&(D.cameras.length=0,_t=!0);for(let Kt=0;Kt<Pt.length;Kt++){let de=Pt[Kt],Ue=null;if(v!==null)Ue=v.getViewport(de);else{let pn=x.getViewSubImage(g,de);Ue=pn.viewport,Kt===0&&(t.setRenderTargetTextures(C,pn.colorTexture,pn.depthStencilTexture),t.setRenderTarget(C))}let xe=N[Kt];xe===void 0&&(xe=new Nn,xe.layers.enable(Kt),xe.viewport=new fe,N[Kt]=xe),xe.matrix.fromArray(de.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(de.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Kt===0&&(D.matrix.copy(xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_t===!0&&D.cameras.push(xe)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){x=n.getBinding();let Kt=x.getDepthInformation(Pt[0]);Kt&&Kt.isValid&&Kt.texture&&p.init(Kt,s.renderState)}if(yt&&yt.includes("camera-access")&&d){t.state.unbindTexture(),x=n.getBinding();for(let Kt=0;Kt<Pt.length;Kt++){let de=Pt[Kt].camera;if(de){let Ue=f[de];Ue||(Ue=new ma,f[de]=Ue);let xe=x.getCameraImage(de);Ue.sourceTexture=xe}}}}for(let Pt=0;Pt<I.length;Pt++){let _t=R[Pt],yt=I[Pt];_t!==null&&yt!==void 0&&yt.update(_t,vt,c||a)}X&&X(nt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),y=null}let dt=new ad;dt.setAnimationLoop(lt),this.setAnimationLoop=function(nt){X=nt},this.dispose=function(){}}},wv=new De,gd=new ce;gd.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ah(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,F,C){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),x(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),g(p,f),f.isMeshPhysicalMaterial&&v(p,f,C)):f.isMeshMatcapMaterial?(r(p,f),y(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),d(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,M,F):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Dn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Dn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=t.get(f),F=M.envMap,C=M.envMapRotation;F&&(p.envMap.value=F,p.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(C)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gd),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,F){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=F*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function x(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function g(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function v(p,f,M){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,f){f.matcap&&(p.matcap.value=f.matcap)}function d(p,f){let M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={};function a(M,F){let C=F.program;n.uniformBlockBinding(M,C,s[M.id])}function o(M,F){let C=s[M.id];C===void 0&&(y(M),C=l(M),s[M.id]=C,M.addEventListener("dispose",p));let I=F.program;n.updateUBOMapping(M,I);let R=t.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let F=i.createBuffer(),C=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function c(M){let F=s[M.id],C=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let R=0,u=C.length;R<u;R++){let m=C[R];if(Array.isArray(m))for(let L=0,A=m.length;L<A;L++)h(m[L],R,L,I);else h(m,R,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,F,C,I){if(g(M,F,C,I)===!0){let R=M.__offset,u=M.value;if(Array.isArray(u)){let m=0;for(let L=0;L<u.length;L++){let A=u[L],E=d(A,!0);x(A,M.__data,m),m+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else x(u,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function x(M,F,C){typeof M=="number"||typeof M=="boolean"?F[C]=M:M.isMatrix3?(F[C]=M.elements[0],F[C+1]=M.elements[1],F[C+2]=M.elements[2],F[C+3]=0,F[C+4]=M.elements[3],F[C+5]=M.elements[4],F[C+6]=M.elements[5],F[C+7]=0,F[C+8]=M.elements[6],F[C+9]=M.elements[7],F[C+10]=M.elements[8],F[C+11]=0):ArrayBuffer.isView(M)?F.set(M.subarray(0,F.length-C),C):M.toArray(F,C)}function g(M,F,C,I){let R=M.value,u=F+"_"+C;if(Array.isArray(R)){I[u]===void 0&&(I[u]=[]);let m=I[u],L=!1;for(let A=0;A<R.length;A++)v(R[A],m,A)===!0&&(L=!0);return L}return v(R,I,u)}function v(M,F,C){if(F[C]===void 0)return typeof M=="number"||typeof M=="boolean"?F[C]=M:ArrayBuffer.isView(M)?F[C]=M.slice():F[C]=M.clone(),!0;{let I=F[C];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return F[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function y(M){let F=M.uniforms,C=0,I=16;for(let u=0,m=F.length;u<m;u++){let L=Array.isArray(F[u])?F[u]:[F[u]];for(let A=0,E=L.length;A<E;A++){let N=L[A],D=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(F[u])||Array.isArray(N.value),W=C;for(let Z=0,at=D.length;Z<at;Z++){let $=D[Z],j=d($,O),X=C%I,lt=X%j.boundary,dt=X+lt;C+=lt,dt!==0&&I-dt<j.storage&&(C+=I-dt),Z===0&&(W=C),C+=j.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((C-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let R=C%I;return R>0&&(C+=I-R),M.__size=C,M.__cache={},this}function d(M,F){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=16,C.storage=48):M.isMatrix4?(C.boundary=16,C.storage=64):M.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",M),F===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function p(M){let F=M.target;F.removeEventListener("dispose",p),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Rv(){return Ui===null&&(Ui=new ti(Ev,16,16,Mi,yi),Ui.name="DFG_LUT",Ui.minFilter=Xe,Ui.magFilter=Xe,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Jl=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:v=sn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let d=v,p=new Set([gl,ml,pl]),f=new Set([sn,_i,Es,Ks,fl,dl]),M=new Uint32Array(4),F=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},I=null,R=null,u=[],m=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,N=null,D=null,O=null,W=null;this._outputColorSpace=Xn;let K=0,Z=0,at=null,$=-1,j=null,X=new fe,lt=new fe,dt=null,nt=new Ce(0),vt=0,Pt=e.width,_t=e.height,yt=1,Ft=null,ge=null,Kt=new fe(0,0,Pt,_t),de=new fe(0,0,Pt,_t),Ue=!1,xe=new Ws,pn=new ko,rn=!1,bn=!1,qe=new De,Zn=new it,hn=new fe,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function On(){return at===null?yt:1}let J=n;function Bn(P,G){return e.getContext(P,G)}let qt,Ie,Bt,ue,te,ae,B,T,et,St,xt,Lt,Ut,ft,mt,Rt,H,gt,ct,It,Et,Nt,Zt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",zt,!1),J===null){let G="webgl2";if(J=Bn(G,P),J===null)throw Bn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(P){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),oe("WebGLRenderer: "+P.message),P}function ne(){qt=new zx(J),qt.init(),Et=new Mv(J,qt),Ie=new Rx(J,qt,t,Et),Bt=new _v(J,qt),Ie.reversedDepthBuffer&&g&&Bt.buffers.depth.setReversed(!0),D=J.createFramebuffer(),O=J.createFramebuffer(),W=J.createFramebuffer(),ue=new Vx(J),te=new rv,ae=new yv(J,qt,Bt,te,Ie,Et,ue),B=new Bx(A),T=new Wm(J),Nt=new Tx(J,T),et=new kx(J,T,ue,Nt),St=new Wx(J,et,T,Nt,ue),gt=new Hx(J,Ie,ae),mt=new Cx(te),xt=new sv(A,B,qt,Ie,Nt,mt),Lt=new Av(A,te),Ut=new ov,ft=new dv(qt),H=new Ax(A,B,Bt,St,y,l),Rt=new vv(A,St,Ie),Zt=new Tv(J,ue,Ie,Bt),ct=new Ex(J,qt,ue),It=new Gx(J,qt,ue),ue.programs=xt.programs,A.capabilities=Ie,A.extensions=qt,A.properties=te,A.renderLists=Ut,A.shadowMap=Rt,A.state=Bt,A.info=ue}d!==sn&&(L=new qx(d,e.width,e.height,o,s,r));let At=new Hh(A,J);this.xr=At,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let P=qt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=qt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(P){P!==void 0&&(yt=P,this.setSize(Pt,_t,!1))},this.getSize=function(P){return P.set(Pt,_t)},this.setSize=function(P,G,ot=!0){if(At.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=P,_t=G,e.width=Math.floor(P*yt),e.height=Math.floor(G*yt),ot===!0&&(e.style.width=P+"px",e.style.height=G+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(Pt*yt,_t*yt).floor()},this.setDrawingBufferSize=function(P,G,ot){Pt=P,_t=G,yt=ot,e.width=Math.floor(P*ot),e.height=Math.floor(G*ot),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(d===sn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(X)},this.getViewport=function(P){return P.copy(Kt)},this.setViewport=function(P,G,ot,st){P.isVector4?Kt.set(P.x,P.y,P.z,P.w):Kt.set(P,G,ot,st),Bt.viewport(X.copy(Kt).multiplyScalar(On()).round())},this.getScissor=function(P){return P.copy(de)},this.setScissor=function(P,G,ot,st){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,G,ot,st),Bt.scissor(lt.copy(de).multiplyScalar(On()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(P){Bt.setScissorTest(Ue=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){ge=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,ot=!0){let st=0;if(P){let rt=!1;if(at!==null){let Ot=at.texture.format;rt=p.has(Ot)}if(rt){let Ot=at.texture.type,Ht=f.has(Ot),Dt=H.getClearColor(),kt=H.getClearAlpha(),Jt=Dt.r,le=Dt.g,ve=Dt.b;Ht?(M[0]=Jt,M[1]=le,M[2]=ve,M[3]=kt,J.clearBufferuiv(J.COLOR,0,M)):(F[0]=Jt,F[1]=le,F[2]=ve,F[3]=kt,J.clearBufferiv(J.COLOR,0,F))}else st|=J.COLOR_BUFFER_BIT}G&&(st|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(st|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&J.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),N=P},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),H.dispose(),Ut.dispose(),ft.dispose(),ae.dispose(),te.dispose(),B.dispose(),St.dispose(),et.dispose(),Nt.dispose(),Zt.dispose(),xt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Gr),At.removeEventListener("sessionend",Vr),ai.stop()};function jt(P){P.preventDefault(),aa("WebGLRenderer: Context Lost."),E=!0}function he(){aa("WebGLRenderer: Context Restored."),E=!1;let P=ue.autoReset,G=Rt.enabled,ot=Rt.autoUpdate,st=Rt.needsUpdate,rt=Rt.type;ne(),ue.autoReset=P,Rt.enabled=G,Rt.autoUpdate=ot,Rt.needsUpdate=st,Rt.type=rt}function zt(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Pe(P){let G=P.target;G.removeEventListener("dispose",Pe),an(G)}function an(P){ri(P),te.remove(P)}function ri(P){let G=te.get(P).programs;G!==void 0&&(G.forEach(function(ot){xt.releaseProgram(ot)}),P.isShaderMaterial&&xt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,ot,st,rt,Ot){G===null&&(G=Pn);let Ht=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=zn(P,G,ot,st,rt);Bt.setMaterial(st,Ht);let kt=ot.index,Jt=1;if(st.wireframe===!0){if(kt=et.getWireframeAttribute(ot),kt===void 0)return;Jt=2}let le=ot.drawRange,ve=ot.attributes.position,Xt=le.start*Jt,_e=(le.start+le.count)*Jt;Ot!==null&&(Xt=Math.max(Xt,Ot.start*Jt),_e=Math.min(_e,(Ot.start+Ot.count)*Jt)),kt!==null?(Xt=Math.max(Xt,0),_e=Math.min(_e,kt.count)):ve!=null&&(Xt=Math.max(Xt,0),_e=Math.min(_e,ve.count));let Je=_e-Xt;if(Je<0||Je===1/0)return;Nt.setup(rt,st,Dt,ot,kt);let Fe,Oe=ct;if(kt!==null&&(Fe=T.get(kt),Oe=It,Oe.setIndex(Fe)),rt.isMesh)st.wireframe===!0?(Bt.setLineWidth(st.wireframeLinewidth*On()),Oe.setMode(J.LINES)):Oe.setMode(J.TRIANGLES);else if(rt.isLine){let un=st.linewidth;un===void 0&&(un=1),Bt.setLineWidth(un*On()),rt.isLineSegments?Oe.setMode(J.LINES):rt.isLineLoop?Oe.setMode(J.LINE_LOOP):Oe.setMode(J.LINE_STRIP)}else rt.isPoints?Oe.setMode(J.POINTS):rt.isSprite&&Oe.setMode(J.TRIANGLES);if(rt.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let un=rt._multiDrawStarts,Yt=rt._multiDrawCounts,_n=rt._multiDrawCount,we=kt?T.get(kt).bytesPerElement:1,wi=te.get(st).currentProgram.getUniforms();for(let on=0;on<_n;on++)wi.setValue(J,"_gl_DrawID",on),Oe.render(un[on]/we,Yt[on])}else if(rt.isInstancedMesh)Oe.renderInstances(Xt,Je,rt.count);else if(ot.isInstancedBufferGeometry){let un=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Yt=Math.min(ot.instanceCount,un);Oe.renderInstances(Xt,Je,Yt)}else Oe.render(Xt,Je)};function ns(P,G,ot,st){N!==null&&P.isNodeMaterial&&N.setObject(st,P),rn===!0&&mt.setState(P,ot,!1),P.transparent===!0&&P.side===gn&&P.forceSinglePass===!1?(P.side=Dn,P.needsUpdate=!0,Mn(P,G,st),P.side=Ts,P.needsUpdate=!0,Mn(P,G,st),P.side=gn):Mn(P,G,st)}this.compile=function(P,G,ot=null){ot===null&&(ot=P),N!==null&&N.renderStart(P,G,ot),R=ft.get(ot),R.init(G),m.push(R),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(R.pushLight(rt),rt.castShadow&&R.pushShadow(rt))}),P!==ot&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(R.pushLight(rt),rt.castShadow&&R.pushShadow(rt))}),R.setupLights(),N!==null&&N.updateLights(R.state.lightsArray),bn=this.localClippingEnabled,rn=mt.init(this.clippingPlanes,bn),rn===!0&&mt.setGlobalState(this.clippingPlanes,G),N!==null&&Rt.render(R.state.shadowsArray,ot,G);let st=new Set;return P.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ot=rt.material;if(Ot)if(Array.isArray(Ot))for(let Ht=0;Ht<Ot.length;Ht++){let Dt=Ot[Ht];ns(Dt,ot,G,rt),st.add(Dt)}else ns(Ot,ot,G,rt),st.add(Ot)}),R=m.pop(),N!==null&&N.renderEnd(),st},this.compileAsync=function(P,G,ot=null){let st=this.compile(P,G,ot);return new Promise(rt=>{function Ot(){if(st.forEach(function(Ht){let kt=te.get(Ht).currentProgram;(kt===void 0||kt.isReady())&&st.delete(Ht)}),st.size===0){rt(P);return}setTimeout(Ot,10)}qt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let kr=null;function Is(P){kr&&kr(P)}function Gr(){ai.stop()}function Vr(){ai.start()}let ai=new ad;ai.setAnimationLoop(Is),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(P){kr=P,At.setAnimationLoop(P),P===null?ai.stop():ai.start()},At.addEventListener("sessionstart",Gr),At.addEventListener("sessionend",Vr),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;N!==null&&N.renderStart(P,G);let ot=At.enabled===!0&&At.isPresenting===!0,st=L!==null&&(at===null||ot)&&L.begin(A,at);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(G),G=At.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,G,at),R=ft.get(P,m.length),R.init(G),R.state.textureUnits=ae.getTextureUnits(),m.push(R),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pn.setFromArrayCamera(G):xe.setFromProjectionMatrix(qe,Qn,G.reversedDepth),bn=this.localClippingEnabled,rn=mt.init(this.clippingPlanes,bn),I=Ut.get(P,u.length),I.init(),u.push(I),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&js(Ht,G,-1/0,A.sortObjects)}js(P,G,0,A.sortObjects),I.finish(),N!==null&&N.updateLights(R.state.lightsArray),A.sortObjects===!0&&I.sort(Ft,ge),In=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,In&&H.addToRenderList(I,P),this.info.autoReset===!0&&this.info.reset(),rn===!0&&mt.beginShadows();let rt=R.state.shadowsArray;if(Rt.render(rt,P,G),rn===!0&&mt.endShadows(),(st&&L.hasRenderPass())===!1){let Ht=I.opaque,Dt=I.transmissive;if(R.setupLights(),G.isArrayCamera){let kt=G.cameras;if(Dt.length>0)for(let Jt=0,le=kt.length;Jt<le;Jt++){let ve=kt[Jt];Bi(Ht,Dt,P,ve)}In&&H.render(P);for(let Jt=0,le=kt.length;Jt<le;Jt++){let ve=kt[Jt];tr(I,P,ve,ve.viewport)}}else Dt.length>0&&Bi(Ht,Dt,P,G),In&&H.render(P),tr(I,P,G)}at!==null&&Z===0&&(ae.updateMultisampleRenderTarget(at),ae.updateRenderTargetMipmap(at)),st&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,G),Nt.resetDefaultState(),$=-1,j=null,m.pop(),m.length>0?(R=m[m.length-1],ae.setTextureUnits(R.state.textureUnits),rn===!0&&mt.setGlobalState(A.clippingPlanes,R.state.camera)):R=null,u.pop(),u.length>0?I=u[u.length-1]:I=null,N!==null&&N.renderEnd()};function js(P,G,ot,st){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)ot=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)R.pushLight(P),P.castShadow&&R.pushShadow(P);else if(P.isSprite){let Ht=G.isArrayCamera?pn:xe;if(!P.frustumCulled||P.intersectsFrustum(Ht)){st&&hn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(qe);let Dt=St.update(P),kt=P.material;kt.visible&&I.push(P,Dt,kt,ot,hn.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){let Ht=G.isArrayCamera?pn:xe;if(!P.frustumCulled||P.intersectsFrustum(Ht)){let Dt=St.update(P),kt=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),hn.copy(P.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),hn.copy(Dt.boundingSphere.center)),hn.applyMatrix4(P.matrixWorld).applyMatrix4(qe)),Array.isArray(kt)){let Jt=Dt.groups;for(let le=0,ve=Jt.length;le<ve;le++){let Xt=Jt[le],_e=kt[Xt.materialIndex];_e&&_e.visible&&I.push(P,Dt,_e,ot,hn.z,Xt,G)}}else kt.visible&&I.push(P,Dt,kt,ot,hn.z,null,G)}}}let Ot=P.children;for(let Ht=0,Dt=Ot.length;Ht<Dt;Ht++)js(Ot[Ht],G,ot,st)}function tr(P,G,ot,st){let{opaque:rt,transmissive:Ot,transparent:Ht}=P;R.setupLightsView(ot),rn===!0&&mt.setGlobalState(A.clippingPlanes,ot),st&&Bt.viewport(X.copy(st)),rt.length>0&&Si(rt,G,ot),Ot.length>0&&Si(Ot,G,ot),Ht.length>0&&Si(Ht,G,ot),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Bi(P,G,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[st.id]===void 0){let Xt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[st.id]=new Sn(1,1,{generateMipmaps:!0,type:Xt?yi:sn,minFilter:ei,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Ot=R.state.transmissionRenderTarget[st.id],Ht=st.viewport||X;Ot.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Dt=A.getRenderTarget(),kt=A.getActiveCubeFace(),Jt=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(nt),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),In&&H.render(ot);let le=A.toneMapping;A.toneMapping=Ni;let ve=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),R.setupLightsView(st),rn===!0&&mt.setGlobalState(A.clippingPlanes,st),Si(P,ot,st),ae.updateMultisampleRenderTarget(Ot),ae.updateRenderTargetMipmap(Ot),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let _e=0,Je=G.length;_e<Je;_e++){let Fe=G[_e],{object:Oe,geometry:un,material:Yt,group:_n}=Fe;if(Yt.side===gn&&Oe.layers.test(st.layers)){let we=Yt.side;Yt.side=Dn,Yt.needsUpdate=!0,bi(Oe,ot,st,un,Yt,_n),Yt.side=we,Yt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ae.updateMultisampleRenderTarget(Ot),ae.updateRenderTargetMipmap(Ot))}A.setRenderTarget(Dt,kt,Jt),A.setClearColor(nt,vt),ve!==void 0&&(st.viewport=ve),A.toneMapping=le}function Si(P,G,ot){let st=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,Ot=P.length;rt<Ot;rt++){let Ht=P[rt],{object:Dt,geometry:kt,group:Jt}=Ht,le=Ht.material;le.allowOverride===!0&&st!==null&&(le=st),Dt.layers.test(ot.layers)&&bi(Dt,G,ot,kt,le,Jt)}}function bi(P,G,ot,st,rt,Ot){N!==null&&rt.isNodeMaterial&&N.setObject(P,rt),P.onBeforeRender(A,G,ot,st,rt,Ot),P.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(A,G,ot,st,P,Ot),rt.transparent===!0&&rt.side===gn&&rt.forceSinglePass===!1?(rt.side=Dn,rt.needsUpdate=!0,A.renderBufferDirect(ot,G,st,rt,P,Ot),rt.side=Ts,rt.needsUpdate=!0,A.renderBufferDirect(ot,G,st,rt,P,Ot),rt.side=gn):A.renderBufferDirect(ot,G,st,rt,P,Ot),P.onAfterRender(A,G,ot,st,rt,Ot)}function er(P){let G=0;for(let ot of P)ot.texture!==null&&G++;return G}function Mn(P,G,ot){G.isScene!==!0&&(G=Pn);let st=te.get(P),rt=R.state.lights,Ot=R.state.shadowsArray,Ht=rt.state.version,Dt=xt.getParameters(P,rt.state,Ot,G,ot,R.state.lightProbeGridArray),kt=xt.getProgramCacheKey(Dt),Jt=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,st.fog=G.fog;let le=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=B.get(P.envMap||st.environment,le),st.envMapRotation=st.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Jt===void 0&&(P.addEventListener("dispose",Pe),Jt=new Map,st.programs=Jt,st.programVariants=new Map);let ve=Jt.get(kt);if(ve!==void 0){if(st.currentProgram===ve&&st.lightsStateVersion===Ht)return ka(P,Dt),ve}else Dt.uniforms=xt.getUniforms(P),N!==null&&P.isNodeMaterial&&N.build(P,ot,Dt),P.onBeforeCompile(Dt,A),ve=xt.acquireProgram(Dt,kt),Jt.set(kt,ve),st.uniforms=Dt.uniforms;let Xt=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=mt.uniform),ka(P,Dt),st.needsLights=li(P),st.lightsStateVersion=Ht,st.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=er(R.state.lightProbeGridArray),st.currentProgram=ve,st.uniformsList=null,ve}function za(P,G,ot,st,rt){let Ot=te.get(P),Ht=Ot.currentProgram.id+","+st+","+rt,Dt=Ot.programVariants.get(Ht);return Dt===void 0?(Dt=Mn(P,G,ot),Ot.programVariants.set(Ht,Dt)):(Ot.currentProgram=Dt,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=rt),Dt}function oi(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Fr.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ka(P,G){let ot=te.get(P);ot.outputColorSpace=G.outputColorSpace,ot.batching=G.batching,ot.batchingColor=G.batchingColor,ot.instancing=G.instancing,ot.instancingColor=G.instancingColor,ot.instancingMorph=G.instancingMorph,ot.skinning=G.skinning,ot.morphTargets=G.morphTargets,ot.morphNormals=G.morphNormals,ot.morphColors=G.morphColors,ot.morphTargetsCount=G.morphTargetsCount,ot.numClippingPlanes=G.numClippingPlanes,ot.numIntersection=G.numClipIntersection,ot.vertexAlphas=G.vertexAlphas,ot.vertexTangents=G.vertexTangents,ot.toneMapping=G.toneMapping}function zn(P,G,ot,st,rt){G.isScene!==!0&&(G=Pn),ae.resetTextureUnits();let Ot=G.fog,Ht=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?G.environment:null,Dt=at===null?A.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Te.workingColorSpace,kt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Jt=B.get(st.envMap||Ht,kt),le=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ve=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,Je=!!ot.morphAttributes.color,Fe=Ni;st.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Fe=A.toneMapping);let Oe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,un=Oe!==void 0?Oe.length:0,Yt=te.get(st),_n=R.state.lights;if(rn===!0&&(bn===!0||P!==j)){let Ge=P===j&&st.id===$;mt.setState(st,P,Ge)}let we=!1,wi=!1;st.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==_n.state.version||rt.isBatchedMesh&&Yt.batching===!1||!rt.isBatchedMesh&&Yt.batching===!0||rt.isBatchedMesh&&Yt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Yt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Yt.instancing===!1||!rt.isInstancedMesh&&Yt.instancing===!0||rt.isSkinnedMesh&&Yt.skinning===!1||!rt.isSkinnedMesh&&Yt.skinning===!0||rt.isInstancedMesh&&Yt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Yt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Yt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Yt.instancingMorph===!1&&rt.morphTexture!==null||Yt.envMap!==Jt||st.fog===!0&&Yt.fog!==Ot||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==le||Yt.vertexTangents!==ve||Yt.morphTargets!==Xt||Yt.morphNormals!==_e||Yt.morphColors!==Je||Yt.morphTargetsCount!==un||Yt.numLightProbeGrids!==er(R.state.lightProbeGridArray)?we=!0:(Yt.outputColorSpace!==Dt||Yt.toneMapping!==Fe)&&(wi=!0):(we=!0,Yt.__version=st.version);let on=Yt.currentProgram;(we===!0||wi===!0)&&(on=wi===!0?za(st,G,rt,Dt,Fe):Mn(st,G,rt),N&&st.isNodeMaterial&&N.onUpdateProgram(st,on,Yt));let zi=!1,Ze=!1,Ai=!1,Ae=on.getUniforms(),ln=Yt.uniforms;if(Bt.useProgram(on.program)&&(zi=!0,Ze=!0,Ai=!0),st.id!==$&&($=st.id,Ze=!0),zi||j!==P){Bt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ae.setValue(J,"projectionMatrix",P.projectionMatrix),Ae.setValue(J,"viewMatrix",P.matrixWorldInverse);let je=Ae.map.cameraPosition;je!==void 0&&je.setValue(J,Zn.setFromMatrixPosition(P.matrixWorld)),Ie.logarithmicDepthBuffer&&Ae.setValue(J,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ae.setValue(J,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,Ze=!0,Ai=!0)}if(Yt.needsLights&&(_n.state.sunShadowMap.length>0&&Ae.setValue(J,"sunShadowMap",_n.state.sunShadowMap,ae),_n.state.directionalShadowMap.length>0&&Ae.setValue(J,"directionalShadowMap",_n.state.directionalShadowMap,ae),_n.state.spotShadowMap.length>0&&Ae.setValue(J,"spotShadowMap",_n.state.spotShadowMap,ae),_n.state.pointShadowMap.length>0&&Ae.setValue(J,"pointShadowMap",_n.state.pointShadowMap,ae)),rt.isSkinnedMesh){Ae.setOptional(J,rt,"bindMatrix"),Ae.setOptional(J,rt,"bindMatrixInverse");let Ge=rt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ae.setValue(J,"boneTexture",Ge.boneTexture,ae))}rt.isBatchedMesh&&(Ae.setOptional(J,rt,"batchingTexture"),Ae.setValue(J,"batchingTexture",rt._matricesTexture,ae),Ae.setOptional(J,rt,"batchingIdTexture"),Ae.setValue(J,"batchingIdTexture",rt._indirectTexture,ae),Ae.setOptional(J,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ae.setValue(J,"batchingColorTexture",rt._colorsTexture,ae));let Qe=ot.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&gt.update(rt,ot,on),(Ze||Yt.receiveShadow!==rt.receiveShadow)&&(Yt.receiveShadow=rt.receiveShadow,Ae.setValue(J,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&G.environment!==null&&(ln.envMapIntensity.value=G.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Rv()),Ze){if(Ae.setValue(J,"toneMappingExposure",A.toneMappingExposure),Yt.needsLights&&Ls(ln,Ai),Ot&&st.fog===!0&&Lt.refreshFogUniforms(ln,Ot),Lt.refreshMaterialUniforms(ln,st,yt,_t,R.state.transmissionRenderTarget[P.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ge=C,je=0;for(let ci of R.state.lightProbeGridArray)ci.texture!==null&&(Ge.textures[je]=ci.texture,Ge.min[je]=ci.boundingBox.min,Ge.max[je]=ci.boundingBox.max,Ge.resolution[je]=ci.resolution,je++);for(let ci in Ge)Ge[ci].length=je;ln.probesSH.value=Ge.textures,ln.probesMin.value=Ge.min,ln.probesMax.value=Ge.max,ln.probesResolution.value=Ge.resolution}Fr.upload(J,oi(Yt),ln,ae)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Fr.upload(J,oi(Yt),ln,ae),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ae.setValue(J,"center",rt.center),Ae.setValue(J,"modelViewMatrix",rt.modelViewMatrix),Ae.setValue(J,"normalMatrix",rt.normalMatrix),Ae.setValue(J,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let Ge=st.uniformsGroups;for(let je=0,ci=Ge.length;je<ci;je++){let He=Ge[je];Zt.update(He,on),Zt.bind(He,on)}}return on}function Ls(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function li(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(P,G,ot){let st=te.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),te.get(P.texture).__webglTexture=G,te.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ot,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let ot=te.get(P);ot.__webglFramebuffer=G,ot.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,ot=0){at=P,K=G,Z=ot;let st=null,rt=!1,Ot=!1;if(P){let Dt=te.get(P);if(Dt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(J.FRAMEBUFFER,Dt.__webglFramebuffer),X.copy(P.viewport),lt.copy(P.scissor),dt=P.scissorTest,Bt.viewport(X),Bt.scissor(lt),Bt.setScissorTest(dt),$=-1;return}else if(Dt.__webglFramebuffer===void 0)ae.setupRenderTarget(P);else if(Dt.__hasExternalTextures)ae.rebindTextures(P,te.get(P.texture).__webglTexture,te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let le=P.depthTexture;if(Dt.__boundDepthTexture!==le){if(le!==null&&te.has(le)&&(P.width!==le.image.width||P.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ot=!0);let Jt=te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[G])?st=Jt[G][ot]:st=Jt[G],rt=!0):P.samples>0&&ae.useMultisampledRTT(P)===!1?st=te.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?st=Jt[ot]:st=Jt,X.copy(P.viewport),lt.copy(P.scissor),dt=P.scissorTest}else X.copy(Kt).multiplyScalar(yt).floor(),lt.copy(de).multiplyScalar(yt).floor(),dt=Ue;if(ot!==0&&(st=D),Bt.bindFramebuffer(J.FRAMEBUFFER,st)&&Bt.drawBuffers(P,st),Bt.viewport(X),Bt.scissor(lt),Bt.setScissorTest(dt),rt){let Dt=te.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,ot)}else if(Ot){let Dt=G;for(let kt=0;kt<P.textures.length;kt++){let Jt=te.get(P.textures[kt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,ot,Dt)}}else if(P!==null&&ot!==0){let Dt=te.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Dt.__webglTexture,ot)}$=-1};function Hr(P){let G=te.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=Ie.textureFormatReadable(P.format),G.__typeReadable=Ie.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,ot,st,rt,Ot,Ht,Dt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht],Array.isArray(kt)&&(kt=kt[0])),kt){Bt.bindFramebuffer(J.FRAMEBUFFER,kt);try{let Jt=P.textures[Dt],le=Jt.format,ve=Jt.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Dt);let Xt=Hr(Jt);if(Xt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-st&&ot>=0&&ot<=P.height-rt&&J.readPixels(G,ot,st,rt,Et.convert(le),Et.convert(ve),Ot)}finally{let Jt=at!==null?te.get(at).__webglFramebuffer:null;Bt.bindFramebuffer(J.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(P,G,ot,st,rt,Ot,Ht,Dt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht],Array.isArray(kt)&&(kt=kt[0])),kt)if(G>=0&&G<=P.width-st&&ot>=0&&ot<=P.height-rt){Bt.bindFramebuffer(J.FRAMEBUFFER,kt);let Jt=P.textures[Dt],le=Jt.format,ve=Jt.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Dt);let Xt=Hr(Jt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,_e),J.bufferData(J.PIXEL_PACK_BUFFER,Ot.byteLength,J.STREAM_READ),J.readPixels(G,ot,st,rt,Et.convert(le),Et.convert(ve),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Je=at!==null?te.get(at).__webglFramebuffer:null;Bt.bindFramebuffer(J.FRAMEBUFFER,Je);let Fe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Pf(J,Fe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,_e),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ot),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(_e),J.deleteSync(Fe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,ot=0){let st=Math.pow(2,-ot),rt=Math.floor(P.image.width*st),Ot=Math.floor(P.image.height*st),Ht=G!==null?G.x:0,Dt=G!==null?G.y:0;ae.setTexture2D(P,0),J.copyTexSubImage2D(J.TEXTURE_2D,ot,0,0,Ht,Dt,rt,Ot),Bt.unbindTexture()},this.copyTextureToTexture=function(P,G,ot=null,st=null,rt=0,Ot=0){let Ht,Dt,kt,Jt,le,ve,Xt,_e,Je,Fe=P.isCompressedTexture?P.mipmaps[Ot]:P.image;if(ot!==null)Ht=ot.max.x-ot.min.x,Dt=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,le=ot.min.y,ve=ot.isBox3?ot.min.z:0;else{let Ae=Math.pow(2,-rt);Ht=Math.floor(Fe.width*Ae),Dt=Math.floor(Fe.height*Ae),P.isDataArrayTexture?kt=Fe.depth:P.isData3DTexture?kt=Math.floor(Fe.depth*Ae):kt=1,Jt=0,le=0,ve=0}st!==null?(Xt=st.x,_e=st.y,Je=st.z):(Xt=0,_e=0,Je=0);let Oe=Et.convert(G.format),un=Et.convert(G.type),Yt;G.isData3DTexture?(ae.setTexture3D(G,0),Yt=J.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ae.setTexture2DArray(G,0),Yt=J.TEXTURE_2D_ARRAY):(ae.setTexture2D(G,0),Yt=J.TEXTURE_2D),Bt.activeTexture(J.TEXTURE0),Bt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,G.flipY),Bt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Bt.pixelStorei(J.UNPACK_ALIGNMENT,G.unpackAlignment);let _n=Bt.getParameter(J.UNPACK_ROW_LENGTH),we=Bt.getParameter(J.UNPACK_IMAGE_HEIGHT),wi=Bt.getParameter(J.UNPACK_SKIP_PIXELS),on=Bt.getParameter(J.UNPACK_SKIP_ROWS),zi=Bt.getParameter(J.UNPACK_SKIP_IMAGES);Bt.pixelStorei(J.UNPACK_ROW_LENGTH,Fe.width),Bt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Fe.height),Bt.pixelStorei(J.UNPACK_SKIP_PIXELS,Jt),Bt.pixelStorei(J.UNPACK_SKIP_ROWS,le),Bt.pixelStorei(J.UNPACK_SKIP_IMAGES,ve);let Ze=P.isDataArrayTexture||P.isData3DTexture,Ai=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let Ae=te.get(P),ln=te.get(G),Qe=te.get(Ae.__renderTarget),Ge=te.get(ln.__renderTarget);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let je=0;je<kt;je++)Ze&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(P).__webglTexture,rt,ve+je),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(G).__webglTexture,Ot,Je+je)),J.blitFramebuffer(Jt,le,Jt+Ht,le+Dt,Xt,_e,Xt+Ht,_e+Dt,J.DEPTH_BUFFER_BIT,J.NEAREST);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(rt!==0||P.isRenderTargetTexture||te.has(P)){let Ae=te.get(P),ln=te.get(G);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,O),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,W);for(let Qe=0;Qe<kt;Qe++)Ze?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ae.__webglTexture,rt,ve+Qe):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ae.__webglTexture,rt),Ai?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ln.__webglTexture,Ot,Je+Qe):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ln.__webglTexture,Ot),rt!==0?J.blitFramebuffer(Jt,le,Jt+Ht,le+Dt,Xt,_e,Xt+Ht,_e+Dt,J.COLOR_BUFFER_BIT,J.NEAREST):Ai?J.copyTexSubImage3D(Yt,Ot,Xt,_e,Je+Qe,Jt,le,Ht,Dt):J.copyTexSubImage2D(Yt,Ot,Xt,_e,Jt,le,Ht,Dt);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ai?P.isDataTexture||P.isData3DTexture?J.texSubImage3D(Yt,Ot,Xt,_e,Je,Ht,Dt,kt,Oe,un,Fe.data):G.isCompressedArrayTexture?J.compressedTexSubImage3D(Yt,Ot,Xt,_e,Je,Ht,Dt,kt,Oe,Fe.data):J.texSubImage3D(Yt,Ot,Xt,_e,Je,Ht,Dt,kt,Oe,un,Fe):P.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ot,Xt,_e,Ht,Dt,Oe,un,Fe.data):P.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ot,Xt,_e,Fe.width,Fe.height,Oe,Fe.data):J.texSubImage2D(J.TEXTURE_2D,Ot,Xt,_e,Ht,Dt,Oe,un,Fe);Bt.pixelStorei(J.UNPACK_ROW_LENGTH,_n),Bt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,we),Bt.pixelStorei(J.UNPACK_SKIP_PIXELS,wi),Bt.pixelStorei(J.UNPACK_SKIP_ROWS,on),Bt.pixelStorei(J.UNPACK_SKIP_IMAGES,zi),Ot===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&J.generateMipmap(Yt),Bt.unbindTexture()},this.initRenderTarget=function(P){te.get(P).__webglFramebuffer===void 0&&ae.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ae.setTextureCube(P,0):P.isData3DTexture?ae.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ae.setTexture2DArray(P,0):ae.setTexture2D(P,0),Bt.unbindTexture()},this.resetState=function(){K=0,Z=0,at=null,Bt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Na=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var $e=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
uniform float uT,uMix,uPx,uGo;uniform vec3 uSun,uSunC,uSkyC,uGndC,uHaze,uEye;uniform vec2 uFog;uniform mat4 uShF,uShN;uniform vec4 uShP;uniform sampler2DShadow uMapF,uMapN;uniform vec4 uCloud[7];uniform vec4 uYa;uniform vec2 uYb;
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
`,tc=`#define TOWNS
${$e}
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
}`,xd=`${$e}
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
}`,vd=`${$e}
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
}`,_d=`${$e}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC;out float vL,vG;
void main(){
 vec4 q=vec4(uL.xyz+position*uL.w,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Wh=`${$e}
in vec3 vP,vN,vC;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-max(dot(N,V),0.),3.);vec3 c=vC*L+uSkyC*r*.20*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.03+.40*g)*sh;
 c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);
}`,yd=Wh,Xh="precision highp float;out vec4 o;void main(){o=vec4(1.);}",Da=`${$e}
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
 gl_Position=uVP*vec4(vP,1.);}`,qh=`${$e}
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
}`,Md=`${$e}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,Sd=`${$e}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${Na.length}]=vec4[${Na.length}](${Na.map(i=>`vec4(${i.map(t=>t.toFixed(1))})`)});
float drawn(vec2 q,float px){float a=0.;for(int i=0;i<${Na.length};i++){vec4 k=INKS[i];vec2 u=(q-k.xy)/k.z;if(max(abs(u.x),abs(u.y))<1.)a=textureLod(uOldT,vec2((abs(k.w)-.5+.5*u.x*sign(k.w))/4.,.5-.5*u.y),max(0.,log2(px*180./k.z)-.35)).r;}return min(1.,a*1.3);}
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
}`,bd=`#define TOWNS
${$e}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,wd=`${$e}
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
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,Ad=`${$e}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Td=`${$e}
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
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,Ed=`${$e}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Rd=`${$e}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,Cd=`${$e}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Pd=`${$e}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,Id=`#define TOWNS
${$e}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,Ld=`${$e}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,Nd=`${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,Dd=`${$e}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,Ud=`${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,Fd=`${$e}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,Od=`#define TOWNS
${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out float vL;void main(){vU=position.xy;vL=uLight[int(iS.w+.5)]*uMix*(1.+.9*uFar);vec3 sw=swell(iS.xy,int(iS.w+.5));vec2 lf=lift(iS.xy,sw.xy,int(iS.w+.5));vL*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*2.6*(1.+.8*uFar);gl_Position=uVP*vec4(p,1.);if(vL<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Bd="precision highp float;in vec2 vU;flat in float vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vec3(1.,.60,.26)*d*d*vL*.23,0.);}",zd=`${$e}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Yh="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",kd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,Gd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,Vd="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",Hd="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",Wd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",Xd=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var ni=[1,1,1],Cv=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],Yd=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Kd=[[.71,.33,.24],[.36,.4,.44]];function $d({make:i,box:t,round:e,tube:n,rod:s,quad:r,face:a}){let y=()=>{t(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),t(-.52,.52,-.016,.085,-.06,.052,8),t(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let d of[.17,.68])t(-.52,.52,d-.028,d+.028,.034,.0365,10,0,0,230),t(-.52,.52,d-.009,d+.009,.036,.046,11,0,0,235);for(let d of[-.36,-.02,.32])n(1,[d,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[d,-.066,-.15],.036,.036,.004,53,{n:7});for(let d of[-.26,.26])s([d,.035,.05],[d,.035,.105],.026,34,7),s([d,.035,.105],[d,.035,.122],.038,34,7,.034);t(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),t(-.004,.004,0,1.04,.034,.0352,9,0,0,225),t(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[d,p,f,M]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])e([[f,0,34],[f*.86,M*.24,34],[f*.55,M*.62,34],[f*.24,M*.92,34],[0,M,34]],{x:d,y:p,n:7,sy:.92});t(-.6,.6,.33,.365,0,.13,19);for(let d of[-.6,.565])t(d,d+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[d,p,f,M]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])t(d-M/2,d+M/2,p-M/2,p+M/2,f,f+M,20+(f?1:0),0,.004);for(let[d,p]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])e([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:d,y:p,n:9});for(let[d,p,f]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])e([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:d,y:p,z:f,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[d,p,f]of[[-.36,.1,.3],[.32,.14,.26]])e([[f*1.12,0,8],[f*1.12,.04,8],[f,.04,45],[f,.3,45],[f,.3,31],[f,.37,31],[f,.37,45],[f*.86,.47,45],[f*.5,.55,45],[0,.58,45]],{x:d,y:p,n:18}),s([d,p,.57],[d,p,.64],.014,11,5);for(let d of[-.24,-.3]){n(0,[-.55,d,.07],.02,.02,1.1,d<-.27?11:31,{n:7});for(let p of[-.4,0,.4])t(p-.012,p+.012,d-.012,d+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[d,p]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,d,p],[-.62,d,p],.034,0,8,.04),s([-.62,d,p],[.2,d,p+.012],.04,0,8,.026),s([.2,d,p+.012],[.82,d,p+.03],.026,0,8,.004);for(let d of[-.66,.1])t(d-.02,d+.02,-.3,.12,0,.105,28);for(let d of[-.44,.3]){n(0,[d-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let p of[-.2,.2])t(d+p-.02,d+p+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let d=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],p=[.1,.17,.215,.225,.225,.18,.095,.006],f=M=>.155+.075*Math.max(0,(M-.35)/.77)**2+.03*Math.max(0,(-M-.6)/.5)**2;for(let M=0;M<d.length-1;M++){let[F,C]=[d[M],d[M+1]],[I,R]=[p[M],p[M+1]],u=f(F),m=f(C);for(let[L,A,E,N,D]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let O=A===1,W=O?u:A,K=O?m:A,Z=$=>$*E,at=$=>$*N;a([[F,-Z(I),L],[C,-Z(R),L],[C,-at(R),K],[F,-at(I),W]],D),a([[C,Z(R),L],[F,Z(I),L],[F,at(I),W],[C,at(R),K]],D)}a([[F,-I,u-.022],[C,-R,m-.022],[C,R,m-.022],[F,I,u-.022]],20)}a([[d[0],p[0]*.86,-.15],[d[0],-p[0]*.86,-.15],[d[0],-p[0],f(d[0])],[d[0],p[0],f(d[0])]],26),t(-.24,.2,-.185,.185,.13,.25,0),t(-.2,.16,-.165,.165,.25,.35,0),t(0,.15,-.2,.2,.35,.43,0),t(.151,.154,-.17,.17,.375,.41,10);for(let M of[-.187,.187])t(-.2,.16,M-.001,M+.001,.175,.2,10);e([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[M,F]of[[-.62,1],[.52,-1]]){for(let C of[-.17,.17])t(M+C-.115,M+C+.115,-.105,.105,.12,.175,19),t(M+C-.1,M+C+.1,-.09,.09,.175,.188,2);s([M,0,.12],[M,0,.72],.016,7,6,.01),s([M,-.09,.6],[M,.09,.6],.008,7,5);for(let C of[-.3,.3])for(let I of[-.05,.05])s([M+Math.sign(C)*.02,I*.6,.24],[M+C,I*1.5,.52],.008,7,5,.006)}for(let M of[-.17,.17])e([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:M,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),t(-.13,.13,-.022,.022,1,1.035,10);for(let d of[-.1,0,.1])t(d-.032,d+.032,-.045,-.018,.985,1.045,47,13)})}var Ua=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},ec=i=>i.L*1.04/2,Zd=.58,Br=i=>i.L>5,Kh=i=>Br(i)?[i.w*ec(i)/2,-i.w*ec(i)/2]:[0],Jd=i=>Ua(i,Kh(i)[0],-Zd),nc=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo";function Qd(i,t,e,n,s,r,a){let o=i.kai;if(!o)return;let l=e.t,c=o.a/1e3,h=o.p[2]/100,x=ec(o),g=N=>r(n*997,N),v=Kh(o),y=0,d=(N,D,O,W=1,K=0,Z=ni,at=ni,$=.034)=>{let[j,X]=Ua(o,D,O);s(`kai${n}.${N}${y++}`,N,j,X,h+$,W,c+K,Z,at,n,g(y))};if(o.j){let[N,D]=o.j;d("jetty",N/100,D/100+.8,1,0,ni,ni,-.02);for(let O of[-1,1])if(O<0||!a){let[W,K]=Ua(o,N/100+O*.36,D/100+.55+.3*(O>0));s(`kai${n}.b${O}`,l<8?"sailship":"fishing",W,K,0,l<8?.42:.8,c+Math.PI/2*(O>0?1:-1),ni,ni,n,.5)}}if(v.length>1){let[N,D]=Ua(o,v[1],-Zd);s(`moor${n}`,nc(l,g(3*l),e.green),N,D,0,1,c+(g(4)<.5?0:Math.PI),ni,ni,n,.5)}if(t.age<1){o.s.forEach((N,D)=>{let O=Math.max(1.6,N/100+.22),W=Math.ceil(O/1.6);for(let K=0;K<W;K++)d("jetty",v[D],-.12+.8+(W>1?(O-1.6)*K/(W-1):0),1,0,ni,ni,-.02);d("goods",v[D]+.55,N/100+.55,.8)});return}let p=Cv[l<5?0:l<11?1:2],f=l>11&&t.age>2;for(let N=0;N<o.L;N++)for(let D=0;D<o.D;D++)d(D?"apron":"kai",-x+(N+.5)*1.04,D*1.04,1,0,p,ni,0);if(o.g){let[N,D,O,W]=o.g,K=Math.hypot(O-N,W-D)/100,Z=Math.max(1,Math.ceil((K+.1)/.5)),at=Math.atan2(W-D,O-N)-Math.PI/2;for(let $=0;$<Z;$++){let j=($+0)/Z;s(`kai${n}.g${$}`,"apron",(N+(O-N)*j)/100,(D+(W-D)*j)/100,h-.004,.52,at,[.45,.46,.48],ni,n,.5)}}for(let N of f?o.L>6?[-x*.62,0,x*.62]:Br(o)?[-x/2,x/2]:[0]:Br(o)?[-x*.62,0,x*.62]:[-x*.45,x*.45])d(f?"crane2":"crane1",N,.425,f?.85:1.05);let M=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",F=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),C=t.k.sea&&t.k.sea.length&&l>12,I=e.green>0||t.k.efuel||t.k.ammonia,R=[I&&"greentanks",F&&(l<12?"oiltanks":"tanks"),F&&l>11&&o.D>2&&Br(o)&&"tanks"].filter(N=>N),u=o.D>2,m=u?1.36:1.48,L=Math.max(2,Math.floor((2*x+.1)/1.25)),A=[...Array(L)].map((N,D)=>-x+(D+.5)*2*x/L),E=[];for(M&&E.push("coalheap"),C&&o.L>3&&E.push("windparts"),M&&!f&&L>4&&E.push("coalheap");E.length<L;)E.push(f?"boxes":"goods");if(u||(E[L-1]="ware",L>2&&R.length&&(E[L-2]=R[0])),A.forEach((N,D)=>{let O=E[(D*2+(D*2>=L&&L%2===0?1:0))%L];O==="ware"?d(O,N,m,.92,0,Yd[1],Kd[0]):d(O,N,m,O.endsWith("tanks")?.72:O==="boxes"?.96:O==="windparts"?.72:.94,O==="boxes"&&g(D)<.5?Math.PI:0)}),u){let N=Math.max(2,Math.floor(2*x/1.42));for(let D=0;D<N;D++){let O=-x+(D+.5)*2*x/N,W=N-1-D<N-1?R[N-1-D]:0;W?d(W,O,2.52,.76):d("ware",O,2.5,.96,0,Yd[(D+n)%3],Kd[D%2])}}if(l>4)for(let N of Br(o)?[-x+.12,0,x-.12]:[-x+.12,x-.12])d("floodlight",N,.9);d(t.ride>1?"lorry":"cart",A[0]+.62,u?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(g(8)<.5))}function jd(i,t,e,n,s,r){let a=i.kai;if(!a)return[];let o=ec(a),l=Kh(a),c=[],h=a.p[2]/100+(t.age<1?0:.04),x=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],g=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(t.age<1?l.map((y,d)=>[y+.05,(a.s[d]??100)/100+.28]):(Br(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,d],p)=>{if(t.age>0&&a.D<3&&d>1.9)return;let[f,M]=Ua(a,y,d);c.push({m:x[p%3],at:[f,M,h,a.a/1e3+(p%2?.6:-Math.PI/2)+s(e*71+p,3)],phase:9*s(e*71+p,4),c:g[(e+p)%4],k:.97+.1*s(p,5)})}),c}var Pv=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},pt=(i,t)=>Pv(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),Iv=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Rn=i=>i.map(Iv),Tt=[1,1,1],ic=[Rn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Rn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Rn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Rn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Rn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Rn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Rn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],$h=[Rn(["#b5543c"]),Rn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Rn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Rn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Rn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Rn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Rn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],tp=Rn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Zh=Rn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),Lv={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},Nv=[0,.8,.62,.28,.36,.26,.5],ep=[.28,.42,.56,.7,.86,.95,1];var sc=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]],Rs=(i,t)=>Math.max(2,Math.min(i.b.length,Math.round(i.b.length*(.62*ep[t.age]+.38*Math.min(1,Math.sqrt(t.grown)))))),Fa={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Jh(i,t,e){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,h,x,g,v,y=1,d=0,p=Tt,f=Tt,M=13,F=0)=>n.push({key:c,m:h,x,y:g,z:v,s:y,a:d,A:p,B:f,t:M,seed:F});return o.forEach((c,h)=>{let x=t.areas[h],g=Math.cos(c.a/1e3),v=Math.sin(c.a/1e3),y=Rs(c,x),d=c.b.length,p=x.age,f=h*997,M=(u,m,L)=>[u[0]/100+m*g-L*v,u[1]/100+m*v+L*g,u[2]/100];for(let u=0;u<y;u++){let m=c.b[u],L=m[3],A=m[5]+f,E=m[4]===15,N=0;for(;N<p&&u>=ep[N]*d;)N++;let D=Math.min(N,p);for(let X=D+1;X<=p;X++)(pt(A,X)<Nv[X]*(L===1&&X<6&&X>3?.45:1)||L===4&&X>D)&&(D=X);let O=`p${h}.${u}`;for(let X=0;X<4;X++)if(m[4]>>X&1){let[lt,dt,nt]=M(m,0,0);s.push({key:O+X,x:lt,y:dt,z:nt,s:1.525,a:c.a/1e3+[0,1,2,3][X]*Math.PI/2,age:p,zone:L===5&&!x.rail?2:L,seed:pt(A,40),t:h})}((u&1)===0||d<8)&&a.push([m[0]/100,m[1]/100,m[2]/100+.8,h]);let W=X=>ic[D][Math.floor(pt(A,60+X)*ic[D].length)],K=X=>$h[D][Math.floor(pt(A,80+X)*$h[D].length)];if(L===0){let[X,lt,dt]=M(m,.05,.72);l(O+"c",p>1&&d>14?"church2":"church",X,lt,dt,.92,c.a/1e3,Tt,Tt,h);let[nt,vt,Pt]=M(m,0,-.55);p<4?l(O+"m","market",nt,vt,Pt,1.05,c.a/1e3,Tt,Tt,h):l(O+"m","statue",nt,vt,Pt,1.1,0,Tt,Tt,h);for(let _t=0;_t<(e?3:6);_t++){let[yt,Ft,ge]=M(m,-1.05+_t*.42,-1.08);l(O+"t"+_t,"tree1",yt,Ft,ge,.62,0,Tt,Tt,h,pt(A,_t))}if(t.t>5){let[_t,yt,Ft]=M(m,-.88,.06);l(O+"x","fir",_t,yt,Ft,1,0,Tt,Tt,h,.5)}if(t.t>4)for(let _t=0,yt=Math.abs(g)>.707;_t<5;_t++){let[Ft,ge,Kt]=yt?M(m,.98,-.98+_t*.16):M(m,-.98+_t*.16,-.98);l(O+"y"+_t,_t%2?"bikeb":"bike",Ft,ge,Kt,.56,c.a/1e3+(yt?0:-Math.PI/2)+(pt(A,_t+91)-.5)*.3,tp[Math.floor(pt(A,_t+92)*tp.length)],Tt,h,pt(A,_t))}continue}if(x.ride>3&&L<4&&E&&u%3===1){let[X,lt,dt]=M(m,1.17,u%2?.58:-.58);l(O+"ch","charger",X,lt,dt,1.15,c.a/1e3,Tt,Tt,h)}if(L===5&&x.rail){let[X,lt,dt]=M(m,0,.25);l(O+"s","station",X,lt,dt,1,c.a/1e3,Tt,Tt,h);let[nt,vt,Pt]=M(m,-.75,-.75);l(O+"h",p<2?"house1":p<4?"row3":"funkis",nt,vt,Pt,.95,c.a/1e3,W(1),K(1),h,pt(A,3));let[_t,yt,Ft]=M(m,.75,-.72);l(O+"h2",p<2?"house2":p<5?"row2":"office",_t,yt,Ft,.95,c.a/1e3,W(2),K(2),h,pt(A,4));continue}let Z=L===5?2:L,at=Lv[Z][D].split(" "),$=at[Math.floor(pt(A,D*7+1)*at.length)],j=Math.floor(pt(A,5)*4)*Math.PI/2;if(u===2&&p>1&&Z===1&&E&&d>9){let[X,lt,dt]=M(m,0,.5);l(O+"th","townhall",X,lt,dt,1.25,c.a/1e3,Tt,Tt,h,pt(A,2));for(let nt=0;nt<4;nt++){let[vt,Pt,_t]=M(m,-.9+nt*.6,-.75);l(O+"t"+nt,"tree2",vt,Pt,_t,.7,0,Tt,Tt,h,pt(A,nt))}continue}if($[0]==="+"&&E){let X=$.slice(1),[lt,dt,nt]=M(m,0,0),vt=["factory","hall","hallpv"].includes(X),Pt=c.a/1e3+(vt?pt(A,9)<.5?0:Math.PI:j);if(vt){let[_t,yt]=M(m,0,.42);l(O+"b",X,_t,yt,nt,.98,Pt,W(0),K(0),h,pt(A,3));let[Ft,ge]=M(m,-.7,-.95);l(O+"b2",p<3?"workshop":p<6?"tanks":"battery",Ft,ge,nt,p<3?.8:.62,c.a/1e3,W(1),K(1),h,pt(A,4))}else l(O+"b",X,lt,dt,nt,X==="farm"?1:.98,Pt,W(0),K(0),h,pt(A,3));if(X==="block")for(let _t=0;_t<(e?1:3);_t++){let yt=pt(A,_t+50)*6.3,[Ft,ge,Kt]=M(m,(.12+.2*_t)*Math.cos(yt),(.12+.2*_t)*Math.sin(yt));l(O+"t"+_t,_t===1?"tree2":"tree1",Ft,ge,Kt,.62+.3*pt(A,_t+53),0,Tt,Tt,h,pt(A,_t+56))}if(Fa[X]&&x.stack>0&&r.push({i:h,m:X,x:lt,y:dt,z:nt,a:Pt,s:.98,p:x.stack*Fa[X],d:x.stackd,w:[lt,dt]}),X==="farm")for(let _t=0;_t<2;_t++){let[yt,Ft,ge]=M(m,-1.1+2.2*_t,-1.05+pt(A,_t)*.5);l(O+"t"+_t,"tree1",yt,Ft,ge,1,0,Tt,Tt,h,pt(A,_t+20))}continue}if($[0]==="="&&E){for(let X=0;X<2;X++){let[lt,dt,nt]=M(m,0,X?.66:-.6);l(O+"b"+X,$.slice(1),lt,dt,nt,.98,c.a/1e3,W(X),K(X),h,pt(A,X+3))}for(let X=0;X<4;X++){let[lt,dt,nt]=M(m,-1+X*.66,.05);l(O+"t"+X,"tree1",lt,dt,nt,.85,0,Tt,Tt,h,pt(A,X))}continue}if(E&&Z>0&&Z<4&&pt(A,71)<(e?.45:.7)){let[X,lt,dt]=M(m,(pt(A,72)-.5)*.34,(pt(A,73)-.5)*.34);l(O+"sn","snowman",X,lt,dt,.8,pt(A,74)*1.6-.8,Tt,Tt,h,.5)}for(let X=0;X<4;X++){if(!(m[4]>>X&1))continue;let lt=at[Math.floor(pt(A,X*11+D*3+2)*at.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(lt)&&(lt=Z===4?D<3?"workshop":"silo":at.find(Ft=>!/^[+=.]/.test(Ft))||"house1");let dt=D===0?.22:.05,[nt,vt,Pt]=M(m,sc[X][0]+(pt(A,X+30)-.5)*dt,sc[X][1]+(pt(A,X+34)-.5)*dt),_t=D===0?(pt(A,X+50)-.5)*1.1:0,yt=c.a/1e3+(X<2?0:Math.PI)+_t;if(lt==="."){for(let Ft=0;Ft<(e?1:3);Ft++)l(O+X+"g"+Ft,pt(A,Ft+X*5)<.5?"tree1":"tree2",nt+(pt(A,Ft+X*9+90)-.5)*.9,vt+(pt(A,Ft+X*9+95)-.5)*.9,Pt,.85+.4*pt(A,Ft+70),0,Tt,Tt,h,pt(A,Ft+71));continue}if(l(O+X,lt,nt,vt,Pt,D===0?1.04:.98,yt,W(X),K(X),h,pt(A,X+13)),Fa[lt]&&x.stack>0&&r.push({i:h,m:lt,x:nt,y:vt,z:Pt,a:yt,s:.98,p:x.stack*Fa[lt],d:x.stackd}),X===0&&x.hearth>0&&D<5&&(u&1)===0&&r.push({i:h,x:nt+.15*g,y:vt+.15*v,z:Pt+[.82,.95,1.45,1.3,1.3][D],r:.055,p:x.hearth,d:x.hearthd}),!e&&(p===0||p>4||X===1&&Z>1)){let[Ft,ge,Kt]=M(m,sc[X][0]*1.86,sc[X][1]*1.86);l(O+X+"t",p===0?"tree2":"tree1",Ft,ge,Kt,.62+.3*pt(A,X+44),0,Tt,Tt,h,pt(A,X+45))}}}if(p>1){let u=c.b[Math.min(d-1,Math.round(d*.55))];if(u[3]<4&&y>d*.55){let[m,L,A]=M(u,1.36,1.36);l(`w${h}`,"watertower",m,L,A,1.05,0,Tt,Tt,h)}}if(p>3&&d>12){let[u,m,L]=M(c.b[Math.min(y,d)-1],-1.3,1.3);l(`tv${h}`,"mast",u,m,L,1.2,.4,Tt,Tt,h)}Qd(c,x,t,h,l,pt,e),c.s.H.forEach((u,m)=>{let L=u[0]/100,A=u[1]/100,E=u[2]/100,N=u[3]/1e3;l(`f${h}.${m}`,"farm",L,A,E,.95,N,ic[0][m%3],p>1&&pt(f,m+77)<.18+p*.12?$h[1][m%3?0:1]:Tt,h,pt(f,m+90)),p>3&&l(`fs${h}.${m}`,"silo",L+1.35,A+.3,E,.6,N,Tt,Tt,h);for(let D=0;D<(e?2:4);D++)l(`ft${h}.${m}.${D}`,"tree1",L-1.3+pt(f+m,D)*.4,A-.9+D*.55,E,1.15,0,Tt,Tt,h,pt(f+m,D+9))});let F=(u,m)=>{let L=u[m];return L&&[L[0]/100,L[1]/100,(L[2]??0)/100,(L[3]??0)/1e3]},C=(u,m,L,A,E,N=0,D=0)=>{let O=F(L,A);if(O)return l(`${u}${h}.${A}`,m,O[0],O[1],O[2],E,O[3],ic[1][3],Tt,h,pt(f,A)),N>0&&r.push({i:h,m,x:O[0],y:O[1],z:O[2],a:O[3],s:E,p:N,d:D}),O},I=x.k,R=c.s;for(let[u,m]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let L=I[u];if(!L)continue;let[A,E,N]=L;for(let D=0;D<A;D++)C(u,N?"power1":u,R.S,m+4*D,N?E*1.05:E,(x.burn[u]||0)*Fa[u],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[u])}for(let[u,m,L]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let A=I[u];if(A)for(let E=0;E<Math.min(A[0],L?2:1);E++)C(u,u,R.X,m+E*L,A[1])}for(let[u,m]of[["nuclear",R.N],["abroad",R.C],["solheat",R.T],["geo",R.G],["soec",R.Y],["char",R.K]]){let L=I[u];if(!(!L||!m))for(let A=0;A<Math.min(L[0],m.length);A++)C(u,u,m,A,L[1])}for(let u=0;u<(I.wet||0);u++)C("wet","wet",R.L,u,1);x.net&&C("net",x.net==="hp"?"heatpumps":x.net==="wood"?"woodst":x.net==="gas"?"gasst":"power1",R.X,R.X.length-1,x.net==="hp"?1:.62,x.net==="hp"?0:.35,x.net==="coal"?.6:.15);for(let u=0;u<(I.windmill||0);u++){let m=C("mill","mill",R.M,u,1);m&&l(`mills${h}.${u}`,"sails",m[0]+Math.sin(m[3])*.36,m[1]-Math.cos(m[3])*.36,m[2]+1.62,1,m[3],Tt,Tt,h,pt(f,u+5))}for(let u=0;u<(I.watermill||0);u++){let m=C("wm","watermill",R.R,u,1.05);m&&l(`wmw${h}.${u}`,"wheel",m[0]-.63*Math.cos(m[3]),m[1]-.63*Math.sin(m[3]),m[2]+.21,1.05,m[3],Tt,Tt,h,pt(f,u+5))}for(let u=0;u<(I.turbine||0);u++)C("hy","hydro",R.R,R.R.length-1-u,1.05);for(let u=0;u<(I.biogas||0);u++)C("bio","biogas",R.B,u,1);for(let u=0;u<(I.sun||0);u++)C("pv","solar",R.P,u,1.05);(I.wind||[]).forEach((u,m)=>{let L=F(R.W,m);if(!L)return;let A=t.yaw+L[3]*.25,E=u<0?"tower0":"tower",N=i.hub[E],D=Math.abs(u);l(`wt${h}.${m}`,E,L[0],L[1],L[2],D,A,Tt,Tt,h,pt(f,m)),l(`wb${h}.${m}`,u<0?"vanes":"blades",L[0]-N[1]*-Math.sin(A)*D,L[1]+N[1]*Math.cos(A)*D,L[2]+N[2]*D,D,A,Tt,Tt,h,pt(f,m+300))}),(I.sea||[]).forEach((u,m)=>{let L=R.O[m];if(!L)return;let A=t.yaw+(pt(f,m)-.5)*.12,E=i.hub.towersea,N=L[0]/100,D=L[1]/100;l(`ot${h}.${m}`,"towersea",N,D,0,u,A,Tt,Tt,13,pt(f,m)),l(`ob${h}.${m}`,"blades",N+E[1]*Math.sin(A)*-u,D+E[1]*Math.cos(A)*u,E[2]*u,u*1.06,A,Tt,Tt,13,pt(f,m+300))});for(let u=0;u<(I.forest||0);u++){let m=F(R.F,u);if(!m)continue;let L=e?9:19;for(let A=0;A<L;A++){let E=1.75*Math.sqrt((A+.5)/L),N=A*2.4+u;l(`wo${h}.${u}.${A}`,pt(f+u,A)<.45?"pine":"tree1",m[0]+E*Math.cos(N),m[1]+E*Math.sin(N),m[2],1.05+.5*pt(f+u,A+40),0,Tt,Tt,h,pt(f+u,A+60))}}}),t.store&&t.store.forEach((c,h)=>c&&l(`ccs${h}`,"platform",i.ccs[h][0],i.ccs[h][1],0,1.25,.3,Tt,Tt,13)),{out:n,plots:s,smoke:r,glow:a}}function np(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=[],c=t["m.P"].length/3,h=t["m.I"].length,x=m=>Math.round(m/8*32767),g=(m,L,A,E,N)=>{let D=c+e.length/3;for(let[O,W]of m.entries())e.push(x(W[0]),x(W[1]),x(W[2])),n.push(L[0]*127,L[1]*127),s.push(A),r.push(E),a.push(N[O]),o.push(0,0);l.push(D,D+1,D+2,D,D+2,D+3)},v=(m,L,A,E,N,D,O,W=0,K=0,Z=150)=>{let at=m+K,$=L-K,j=A+K,X=E-K,lt=[Z,Z,245,245];g([[m,A,N],[L,A,N],[$,j,D],[at,j,D]],[0,-1],O,W,lt),g([[L,A,N],[L,E,N],[$,X,D],[$,j,D]],[1,0],O,W,lt),g([[L,E,N],[m,E,N],[at,X,D],[$,X,D]],[0,1],O,W,lt),g([[m,E,N],[m,A,N],[at,j,D],[at,X,D]],[-1,0],O,W,lt),g([[at,j,D],[$,j,D],[$,X,D],[at,X,D]],[0,0],O,W,[255,255,255,255])},y=([m,L,A])=>{let E=Math.abs(m)+Math.abs(L)+Math.abs(A);return m/=E,L/=E,A>=0?[m,L]:[(1-Math.abs(L))*(m<0?-1:1),(1-Math.abs(m))*(L<0?-1:1)]},d=0,p=(m,L)=>{let A=d=h+l.length;L(),i.models[m]={i:[A,h+l.length-A],f:[40,20]}},f=m=>{let L=i.pal.indexOf(m);return L<0?i.pal.push(m)-1:L},M=(m,L,A=0,E=235)=>{let N=m[0],D=m[1],O=m[3],W=[D[0]-N[0],D[1]-N[1],D[2]-N[2]],K=[O[0]-N[0],O[1]-N[1],O[2]-N[2]];g(m,y([W[1]*K[2]-W[2]*K[1],W[2]*K[0]-W[0]*K[2],W[0]*K[1]-W[1]*K[0]]),L,A,[E,E,E,E])},F=(m,{x:L=0,y:A=0,z:E=0,f:N=1,n:D=12,k:O=0,sx:W=1,sy:K=1,col:Z}={})=>{let at=m.map(($,j)=>{let X=m[Math.max(0,j-1)],lt=m[Math.min(m.length-1,j+1)],dt=lt[1]-X[1],nt=X[0]-lt[0],vt=Math.hypot(dt,nt)||1;return[dt/vt,nt/vt]});for(let $=0;$<m.length-1;$++)for(let j=0;j<D;j++){let X=[j/D*6.28319,(j+1)/D*6.28319],lt=(_t,yt)=>[L+N*W*m[yt][0]*Math.cos(_t),A+N*K*m[yt][0]*Math.sin(_t),E+N*m[yt][1]],dt=(_t,yt)=>y([at[yt][0]*Math.cos(_t)/W,at[yt][0]*Math.sin(_t)/K,at[yt][1]+1e-4]),nt=Z?Z($,(X[0]+X[1])/2):m[$][2],vt=c+e.length/3,Pt=[[X[0],$],[X[1],$],[X[1],$+1],[X[0],$+1]];for(let[_t,yt]of Pt){e.push(...lt(_t,yt).map(x));let Ft=dt(_t,yt);n.push(Ft[0]*127,Ft[1]*127),s.push(nt),r.push(Array.isArray(O)?O[$]:O),a.push(E+N*m[yt][1]<.03?170:245),o.push(0,0)}l.push(vt,vt+1,vt+2,vt,vt+2,vt+3)}},C=(m,L,A,E,N,D,{n:O=10,k:W=0,cap:K=D}={})=>{let Z=(j,X,lt)=>{let dt=[0,0,0];return dt[m]=lt,dt[(m+1)%3]=X*Math.cos(j),dt[(m+2)%3]=X*Math.sin(j),[L[0]+dt[0],L[1]+dt[1],L[2]+dt[2]]},at=j=>{let X=[0,0,0];return X[(m+1)%3]=Math.cos(j),X[(m+2)%3]=Math.sin(j),y(X)},$=j=>{let X=[0,0,0];return X[m]=j,y(X)};for(let j=0;j<O;j++){let X=j/O*6.28319,lt=(j+1)/O*6.28319,dt=c+e.length/3;for(let[nt,vt,Pt]of[[X,A,0],[lt,A,0],[lt,E,N],[X,E,N]]){let _t=at(nt);e.push(...Z(nt,vt,Pt).map(x)),n.push(_t[0]*127,_t[1]*127),s.push(D),r.push(W),a.push(225),o.push(0,0)}l.push(dt,dt+1,dt+2,dt,dt+2,dt+3)}for(let[j,X,lt]of[[A,0,-1],[E,N,1]]){if(K<0||j<1e-4)continue;let dt=c+e.length/3,nt=$(lt);for(let vt=0;vt<O;vt++)e.push(...Z(vt/O*6.28319,j,X).map(x)),n.push(nt[0]*127,nt[1]*127),s.push(K),r.push(0),a.push(235),o.push(0,0);for(let vt=1;vt<O-1;vt++)lt>0?l.push(dt,dt+vt,dt+vt+1):l.push(dt,dt+vt+1,dt+vt)}},I=(m,L,A,E,N=5,D=A,O=0)=>{let W=[L[0]-m[0],L[1]-m[1],L[2]-m[2]],K=Math.hypot(...W)||1;W.forEach((lt,dt)=>W[dt]=lt/K);let Z=Math.abs(W[2])<.9?[0,0,1]:[1,0,0],at=(lt,dt)=>[lt[1]*dt[2]-lt[2]*dt[1],lt[2]*dt[0]-lt[0]*dt[2],lt[0]*dt[1]-lt[1]*dt[0]],$=at(Z,W),j=Math.hypot(...$);$.forEach((lt,dt)=>$[dt]=lt/j);let X=at(W,$);for(let lt=0;lt<N;lt++){let dt=c+e.length/3;for(let[nt,vt,Pt]of[[lt/N,m,A],[(lt+1)/N,m,A],[(lt+1)/N,L,D],[lt/N,L,D]]){let _t=Math.cos(nt*6.28319),yt=Math.sin(nt*6.28319),Ft=[0,1,2].map(Kt=>$[Kt]*_t+X[Kt]*yt);e.push(...Ft.map((Kt,de)=>x(vt[de]+Kt*Pt)));let ge=y(Ft);n.push(ge[0]*127,ge[1]*127),s.push(E),r.push(O),a.push(235),o.push(0,0)}l.push(dt,dt+1,dt+2,dt,dt+2,dt+3)}},R=m=>{let L=Math.cos(m),A=Math.sin(m),E=l[d-h]-c,N=1e9;for(let D=E;D<e.length/3;D++){let O=e[3*D],W=e[3*D+2];e[3*D]=Math.round(O*L-W*A),e[3*D+2]=Math.round(O*A+W*L),N=Math.min(N,e[3*D+2]);let K=n[2*D]/127,Z=n[2*D+1]/127,at=1-Math.abs(K)-Math.abs(Z);at<0&&([K,Z]=[(1-Math.abs(Z))*(K<0?-1:1),(1-Math.abs(K))*(Z<0?-1:1)]);let $=y([K*L-at*A,Z,K*A+at*L]);n[2*D]=$[0]*127,n[2*D+1]=$[1]*127}for(let D=E;D<e.length/3;D++)e[3*D+2]-=N};function u(){let m=(L,A,E)=>{let N=new A(t[L].length+E.length);N.set(t[L]),N.set(E,t[L].length),t[L]=N};m("m.P",Int16Array,e),m("m.N",Int8Array,n),m("m.C",Uint8Array,s),m("m.K",Uint8Array,r),m("m.S",Uint8Array,a),m("m.U",Int8Array,o),m("m.I",Uint16Array,l)}return{P:e,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:x,oct:y,quad:g,box:v,face:M,round:F,tube:C,rod:I,make:p,lean:R,hue:f,done:u}}var Qi=0,Js=1,rc=2,Oa=3,ip=4,Cs=5,ac=6,Qh=7;var sp=6.2;function rp(i,{mesh:t,own:e,small:n}){let s=i.n,r=i.points,a=new Uint8Array(r.length),o=i.bones.map(M=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[M]||[0,0,0]);a.set(r);for(let M=0;M<s;M++){let F=M*16,C=r[F+14]/255,I=[0,0,0,0,0],R=[0,0,0,0,0],u=0;for(let[L,A]of[[r[F+12],C],[r[F+13],1-C]]){let[E,,N]=o[L];I[E]+=A,R[E]+=N*A,L>0&&L<9&&(u+=A)}let m=0;for(let L=1;L<5;L++)I[L]>(m?I[m]:0)&&(m=L);a[F+12]=m,a[F+13]=255*(m>2?Math.abs(I[3]-I[4]):I[m]),a[F+14]=255*R[m],a[F+15]=255*u}let l=new Ii(new Uint16Array(a.buffer),8),c=new Ii(a,16),h=new jn(l,3,0,!0),x=new Ii(new Int8Array(a.buffer),16),g=new jn(x,2,6,!0),v=new jn(c,4,8,!0),y=new jn(c,4,12,!1),d=new fe(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),p={},f=n?90:150;for(let[M,F,C]of i.chunks){let I=new Zi,R=i.joints[M],u=N=>{let D=new Ss(new Float32Array(f*4),4);return D.setUsage(Ur),I.setAttribute(N,D),D},m=(N,D)=>[(R[N+"R"][1]+R[N+"L"][1])/2,(R[N+"R"][2]+R[N+"L"][2])/2],L=0,A=1e9;for(let N=F;N<F+C;N++)L=Math.max(L,i.idx[N]),A=Math.min(A,i.idx[N]);I.setIndex(new be(new Uint16Array(i.idx.subarray(F,F+C)),1)),I.setAttribute("position",h),I.setAttribute("aO",g),I.setAttribute("aC",v),I.setAttribute("aB",y);let E={c:0,g:I,P:u("iP"),R:u("iR"),A:u("iA")};E.m=t(I,e(vd,Wh,{uL:{value:d},uJ:{value:new fe(...m("S"),...m("E"))},uK:{value:new fe(...m("H"),...m("K"))}}),1),I.instanceCount=0,E.m.visible=!1,p[M]=E}return{has:M=>!!p[M],kinds:Object.keys(p),clear(){for(let M in p)p[M].c=0},add(M,F,C,I,R,u,m=0,L=0,A=[.6,.6,.6],E=13){let N=p[M];if(!N||N.c>=f)return;let D=4*N.c++;N.P.array.set([F,C,I,R/sp],D),N.R.array.set([Math.cos(u),Math.sin(u),L%6283.1853,m],D),N.A.array.set([A[0],A[1],A[2],E],D)},flush(){for(let M in p){let F=p[M];if(F.g.instanceCount=F.c,F.m.visible=F.c>0,F.c)for(let C of[F.P,F.R,F.A])C.clearUpdateRanges(),C.addUpdateRange(0,F.c*4),C.needsUpdate=!0}}}}function ap(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let h=new cn,x=s.points,g=new Ii(new Uint16Array(x.buffer,x.byteOffset,x.length/2),8),v=new Ii(x,16),y=new Ii(new Int8Array(x.buffer,x.byteOffset,x.length),16);return h.setAttribute("position",new jn(g,3,0,!0)),h.setAttribute("aO",new jn(y,2,6,!0)),h.setAttribute("aC",new jn(v,4,8,!0)),h.setAttribute("aB",new jn(v,4,12,!1)),h.setIndex(new be(s.idx,1)),h})()),a=new Float32Array(252),o={uL:{value:new fe(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new fe},uTo:{value:new fe}},l=e(_d,yd,o),c=[0,1,2,3,4].map(()=>{let h=t(r,l,1);return h.visible=!1,h});return{P:i,show(h,x,g,v,y,d,p){i.matrices(p).forEach((M,F)=>a.set(M,F*12)),o.uAt.value.set(h,x,g,v/sp),o.uTo.value.set(Math.cos(y),Math.sin(y),d,0);let f=i.parts();c.forEach((M,F)=>{M.visible=!!f[F],f[F]&&(M.range=f[F])})},ready(){c.forEach(h=>h.onBeforeRender=()=>{r.setDrawRange(h.range[0],h.range[1])})},hide(){c.forEach(h=>h.visible=!1)},gone(){c.forEach(h=>n.remove(h)),l.dispose()}}}var op=(i,t,e)=>i<t?t:i>e?e:i;function lp({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,h=Math.sin;t([[.8*c(o),.8*h(o),0],[1*c(o),1*h(o),0],[1*c(l),1*h(l),0],[.8*c(l),.8*h(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,h,x,g]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+h,-.012,.012,s+x,s+g,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function eu(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,a=t["m.I"],o=t["m.P"],l=0,c=0;for(let h=s;h<s+r;h++){let x=a[h]*3;l=Math.max(l,o[x+2]),c=Math.max(c,Math.abs(o[x]),Math.abs(o[x+1]))}return n.size=[l/32767*8,c/32767*8]}var oc=3.05,cp=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function Dv(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=g=>{let v=g[0]/100-r,y=g[1]/100-a;return[Math.round((v*n+y*s)/oc),Math.round((-v*s+y*n)/oc)]},l=new Map,c=(g,v)=>g*4096+v,h=(g,v,y)=>{let d=c(g,v),p=l.get(d);if(!p){let f=(g-.5)*oc,M=(v-.5)*oc;l.set(d,p={x:r+f*n-M*s,y:a+f*s+M*n,z:y,to:new Set})}return p},x=[];for(let g=0;g<t;g++){let v=i.b[g],[y,d]=o(v),p=v[2]/100,f=[h(y,d,p),h(y+1,d,p),h(y+1,d+1,p),h(y,d+1,p)];for(let M=0;M<4;M++){let F=f[(M+1)%4];e([f[M].x,f[M].y],[F.x,F.y])&&(f[M].to.add(F),F.to.add(f[M]))}x.push({z:v[3],q:f})}return{B:x,all:[...l.values()].filter(g=>g.to.size)}}function Uv(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===t)break;for(let o of a.to)e.has(o)||(e.set(o,a),n.push(o))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var jh=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],tu=i=>i<5?0:i<10?1:i<14?2:3,nu=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function hp(i,t,e,n,s=0,r=()=>!0,a=()=>!0){let o=Rs(i,t),l=Dv(i,o,a),c=l.B.filter(f=>f.z>0&&f.z<4||f.z===5),h=l.B.filter(f=>f.z===4||f.z===0||f.z===1),x=[],g=cp[t.age<2?0:t.age<4?1:2],v=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(f=>[f[0]/100,f[1]/100,f[2]/100]),y=Math.round((n?46:80)*op(.35+o/22,.4,1.5));if(!c.length||!h.length)return x;for(let f=0;f<y;f++){let M=c[Math.floor(pt(e*97+f,11)*c.length)],F=M.q[Math.floor(pt(e*97+f,12)*4)],C=pt(e*97+f,13)<(t.age<2?.42:t.age<4?.18:.07)&&v.length,I=null,R=null;if(C){R=v[Math.floor(pt(e*97+f,14)*v.length)];let D=1e9;for(let O of l.all){let W=Math.hypot(O.x-R[0],O.y-R[1]);W<D&&(D=W,I=O)}if(!I||!a([I.x,I.y],R))continue}else I=h[Math.floor(pt(e*97+f,15)*h.length)].q[Math.floor(pt(e*97+f,16)*4)];let u=Uv(F,I);if(!u||u.length+(R?1:0)<2)continue;let m=(pt(e*97+f,17)<.5?-1:1)*(.3+.08*pt(e*97+f,37)),L=u.map((D,O)=>{let W=u[Math.min(u.length-1,O+1)],K=u[Math.max(0,O-1)],Z=Math.hypot(W.x-K.x,W.y-K.y)||1;return[D.x-(W.y-K.y)/Z*m,D.y+(W.x-K.x)/Z*m,D.z]});R&&L.push([R[0]+(pt(f,18)-.5)*1.2,R[1]+(pt(f,19)-.5)*1.2,R[2]]);let A=[0];for(let D=1;D<L.length;D++)A.push(A[D-1]+Math.hypot(L[D][0]-L[D-1][0],L[D][1]-L[D-1][1]));let E=A[A.length-1],N=C&&s<5?"farmer":jh[tu(s)][Math.floor(pt(f,20)*6)];x.push({m:N,p:L,L:A,len:E,v:.46+.24*pt(f,21),rest:3+7*pt(f,22),s:0,phase:pt(e*97+f,23)*(2*E/.6+16),c:g[Math.floor(pt(f,24)*g.length)],k:(/girl|boy/.test(N)?.68:.95)+.12*pt(f,25)})}let d=Math.cos(i.a/1e3),p=Math.sin(i.a/1e3);if(l.all.length)for(let f=0;f<(n?7:12);f++){let M=l.all[Math.floor(pt(e*53+f,31)*l.all.length)],F=pt(e*53+f,32)<.5?-1:1,C=pt(e*53+f,38)<.5?-1:1,I=pt(e*53+f,39)<.5,R=A=>{let E=I?C*A:F*.345,N=I?F*.345:C*A;return[M.x+E*d-N*p,M.y+E*p+N*d]},u=R(.62),m=R(1.1);if(!r(...u)||!r(...m))continue;let L=Math.atan2(m[1]-u[1],m[0]-u[0]);for(let A of[1,-1]){let E=A>0?u:m;x.push({m:jh[tu(s)][Math.floor(pt(f*2+(A>0?1:0),33)*5)],at:[E[0],E[1],M.z+.05,L+(A>0?0:Math.PI)],phase:9*pt(f*2+(A>0?1:0),34),c:g[Math.floor(pt(f*2+(A>0?1:0),35)*g.length)],k:.95+.12*pt(f,36)})}}return x}var iu=(i,t,e=0)=>{let n=jh[tu(i)][Math.floor(pt(t,40)*6)],s=cp[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(pt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*pt(t,42),phase:9*pt(t,43)}};function su(i,t){if(i.at)return[...i.at,1,0,Math.sin(t*.37+i.phase*3)>.72?Cs:Qi];let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],h=i.p[l+1],x=o[l+1]-o[l]||1,g=op((r-o[l])/x,0,1);return[c[0]+(h[0]-c[0])*g,c[1]+(h[1]-c[1])*g,c[2]+(h[2]-c[2])*g+.05,Math.atan2(h[1]-c[1],h[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Js]}var ji=3.05,ii=.145,si=.37,Oi=ji-2*si,ru=(i,t,e)=>i<t?t:i>e?e:i,Fv={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function up({make:i,box:t,round:e,tube:n,rod:s,hue:r}){let v=r("#2b2d31"),y=r("#f3ead6"),d=r("#c79a5b"),p=r("#5fd08a"),f=(I,R,u,m,L,A=11)=>{n(1,[I,R-L,u],m,m,2*L,v,{n:12});let E=R<0?-1:1;n(1,[I,R+E*L-(E<0?.003:0),u],m*.58,m*.58,.003,A,{n:8})},M=(I,R,u,m)=>{let A=(E,N,D)=>[I+N*Math.cos(E),R+D,u+N*Math.sin(E)];for(let E=0;E<14;E++){let N=E/14*6.28319,D=(E+1)/14*6.28319;s(A(N,m,0),A(D,m,0),.016,v,4)}for(let E=0;E<3;E++){let N=E*1.0472+.3;s(A(N,m,0),A(N+3.14159,m,0),.005,11,3)}s([I,R-.022,u],[I,R+.022,u],.018,11,5)},F=(I,R)=>{s([I,-.105,R],[I,.105,R],.011,11,4);for(let u of[-1,1])s([I-.002,u*.105,R],[I-.045,u*.115,R-.004],.014,v,4)},C=I=>()=>{let R=(u,m,L=.014)=>s(u,m,L,0,5,L,9);M(-.225,0,.15,.15),M(.235,0,.15,.15),R([-.225,.014,.15],[-.03,.014,.14]),R([-.03,0,.14],[-.092,0,.345]),R([-.03,0,.14],[.15,0,.33]),R([-.085,0,.32],[.148,0,.345]),R([-.225,0,.15],[-.088,0,.33],.01),R([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),F(.122,.458),t(-.15,-.03,-.034,.034,.345,.372,46,0,.008),t(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),I&&(t(.205,.335,-.07,.07,.325,.425,d,0,-.012),t(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",C(!1)),i("bikeb",C(!0)),i("boxbike",()=>{let I=(R,u,m=.014)=>s(R,u,m,0,5,m,9);M(-.3,0,.15,.15);for(let R of[-1,1])M(.3,R*.205,.13,.13);I([-.3,.014,.15],[-.11,.014,.14]),I([-.11,0,.14],[-.165,0,.345]),I([-.11,0,.14],[.08,0,.23]),I([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),F(.04,.446),t(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),t(.095,.505,-.165,.165,.105,.3,0,9,-.018),t(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{t(-.1,.096,-.032,.032,.024,.036,34),t(-.104,.026,-.039,.039,.034,.07,0,9,.002),t(.026,.09,-.024,.024,.034,.064,0,9,.004),t(.089,.094,-.021,.021,.03,.062,11,0,.002),t(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let I of[-.094,-.038,.016])for(let R of[-1,1])t(I,I+.006,R<0?-.0385:.034,R<0?-.034:.0385,.07,.098,0,9);t(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let I of[-1,1]){let R=I<0?-.054:.034,u=I<0?-.034:.054;for(let m of[.06,-.066])t(m-.034,m+.034,R,u,.046,.055,0,9,.004),f(m,I*.045,.025,.025,.006,y);t(-.04,.034,R,u,.026,.031,34),n(0,[.078,I*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,v,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{t(-.205,.205,-.052,.052,.026,.072,0,9,.002),t(-.202,.202,-.05,.05,.072,.108,32);for(let I of[-.202,-.137,-.072,-.007,.058,.123,.194])t(I,I+.008,-.0515,.0515,.072,.108,y);t(-.205,.205,-.052,.052,.106,.123,y,0,.007),t(-.206,.206,-.0528,.0528,.068,.0725,y),t(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let I of[-1,1]){t(.2045,.207,I*.036-.008,I*.036+.008,.036,.046,47),t(-.207,-.2045,I*.036-.008,I*.036+.008,.036,.046,27);for(let R of[.128,-.118])f(R,I*.046,.026,.026,.008)}}),i("puff",()=>{let I=[];for(let R=0;R<=6;R++){let u=(R/6-.5)*3.14159;I.push([Math.cos(u),Math.sin(u),0])}e(I,{n:8,k:9})}),i("charger",()=>{t(-.03,.03,-.022,.022,0,.3,y,0,.003),t(.0295,.032,-.014,.014,.205,.265,p),t(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function fp(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(h,x,g)=>{let v=h*4096+x,y=o.get(v);if(!y){let d=(h-.5)*ji,p=(x-.5)*ji;o.set(v,y={x:r+d*n-p*s,y:a+d*s+p*n,z:g,out:[],by:null})}return y};for(let h=0;h<t;h++){let x=i.b[h];if(x[4]!==15)continue;let g=x[0]/100-r,v=x[1]/100-a,y=Math.round((g*n+v*s)/ji),d=Math.round((-g*s+v*n)/ji),p=x[2]/100,f=[c(y,d+1,p),c(y+1,d+1,p),c(y+1,d,p),c(y,d,p)],M=f.map((F,C)=>{let I=f[(C+1)%4],R=[(I.x-F.x)/ji,(I.y-F.y)/ji];return{A:F,B:I,d:R,r:[R[1],-R[0]],z:p,on:[]}});if(M.every(F=>[.1,.5,.9].every(C=>e(F.A.x+F.d[0]*C*ji+F.r[0]*.2,F.A.y+F.d[1]*C*ji+F.r[1]*.2))))for(let F of M)F.A.out.push(F),l.push(F)}return l}function Ov(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*si,2*si]:e<-.5?[3.14159*ii,4*ii]:n>0?[1.5708*(si-ii),1.657*(si-ii)]:[1.5708*(si+ii),1.657*(si+ii)]}function Bv(i,t){let e=i.a,n=i.to;if(t<=Oi){let I=si+t;return[e.A.x+e.d[0]*I+e.r[0]*ii,e.A.y+e.d[1]*I+e.r[1]*ii,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,a=ru((t-Oi)/s,0,1),o=e.B,l=o.x-e.d[0]*si+e.r[0]*ii,c=o.y-e.d[1]*si+e.r[1]*ii,h=o.x+n.d[0]*si+n.r[0]*ii,x=o.y+n.d[1]*si+n.r[1]*ii,g=a*a,v=g*a,y=2*v-3*g+1,d=v-2*g+a,p=3*g-2*v,f=v-g,M=6*g-6*a,F=3*g-4*a+1,C=3*g-2*a;return[y*l+d*r*e.d[0]+p*h+f*r*n.d[0],y*c+d*r*e.d[1]+p*x+f*r*n.d[1],Math.atan2(M*(c-x)+F*r*e.d[1]+C*r*n.d[1],M*(l-h)+F*r*e.d[0]+C*r*n.d[0])]}var Qs=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Ps={old:Qs(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Qs(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Qs(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Qs(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Qs(["#e3a52f"]),newbus:Qs(["#4fb889"]),box:Qs(["#d8543f","#3d7fb5","#e9b949"])};function dp(i,t,e,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?e<8?.24:e<11?.34:.46:e<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let h=pt(t*61+c,71),x=pt(t*61+c,72),g="cart";if(a){let M=e<11?.34:e<16?.24:.36,F=.11,C=e<8?0:.07,I=e<9?.12:0;g=h<M?e>=14&&h<M*.34?"boxbike":x<.5?"bike":"bikeb":h<M+F?"lorry":h<M+F+C?"bus":h<M+F+C+I?"cart":e<11?"oldcar":"car"}else e>=4&&h<(e<5?.3:.62)&&(g=x<.6?"bike":"bikeb");let v=n===5||n===4&&g==="car",y=g==="oldcar"?Ps.old:g==="car"?v?Ps.clean:Ps.petrol:g.startsWith("bike")?Ps.bike:g==="boxbike"?Ps.box:g==="bus"?n===5?Ps.newbus:Ps.bus:Ps.petrol,d=i[Math.floor((c+.15+.7*pt(t*61+c,73))/l*i.length)%i.length],p=Fv[g];if(d.on.some(M=>M.k!==void 0))continue;let f={id:t*61+c,k:g,a:d,s:.3+1.2*x,f:p[2]*(.94+.12*pt(t*61+c,74)),now:0,way:9*x,turns:0,big:0,len:p[1],size:p[0],c:y[Math.floor(pt(t*61+c,75)*y.length)],smoke:a&&!v&&/car|lorry|bus/.test(g),wait:0,hold:0,free:0};pp(f),d.on.push(f),r.push(f)}for(let c of i)c.on.length=0;return r}function pp(i){let t=i.a.B.out,e=t.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=pt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(pt(i.id*7+i.turns,82)*n.length)],i.bend=Ov(i.a,i.to)}function mp(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let x of s.a.on)x!==s&&x.s>s.s&&(l=Math.min(l,x.s-x.len/2-r));if(s.s>Oi-1.6)for(let x of s.to.on)x!==s&&(l=Math.min(l,Oi+a+x.s-x.len/2-r));if(o.out.length>1&&s.s<Oi&&r>Oi-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=t,l=Math.min(l,Oi-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let x=Math.cos(s.p[2]),g=Math.sin(s.p[2]),v=9;for(let y of e){let d=y[1]-s.p[0],p=y[2]-s.p[1],f=d*x+p*g;f>s.len*.35&&f<s.len/2+.55&&Math.abs(p*x-d*g)<.19&&(v=Math.min(v,f-s.len/2-.14))}v<9?(l=Math.min(l,v),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let c=n&&n(s)?0:s.f*(s.s>Oi?.8:1)*ru((l-.1)/.45,0,1);s.now+=ru(c-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let h=s.now*t;s.s+=h,s.way+=h,s.big=Math.min(1,s.big+t*1.5),s.s>=Oi+a&&(s.s-=Oi+a,s.a=s.to,pp(s))}for(let s of i)s.a.on.length=0,s.p=Bv(s,s.s),s.z=s.a.z}function gp({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:a,hue:o}){let f=o("#e7b13c"),M=(u,m,L,A,E,N=34,D=11)=>{n(1,[u,m-E,L],A,A,2*E,N,{n:12});let O=m<0?-1:1;n(1,[u,m+O*E-(O<0?.003:0),L],A*.55,A*.55,.003,D,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let u of[-1,1])t(-.207,.037,u<0?-.055:.048,u<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let u of[-1,1])M(-.12,u*.064,.044,.044,.006,19,21),t(.035,.165,u<0?-.031:.027,u<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let u of[.098,.106,.166,.174])t(u-.006,u+.006,u%.016<.008?-.024:.012,u%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let u of[-1,1])r((m=>u<0?m:m.reverse())([[.094,u*.0515,.086],[.14,u*.0515,.086],[.138,u*.0495,.116],[.096,u*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let u of[-1,1])t(.197,.201,u*.03-.007,u*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let u of[-1,1])t(-.202,.078,u<0?-.058:.052,u<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[u,m]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,u,m],.0135,.0135,.168,31,{n:8,cap:34});for(let u of[.15,-.07,-.146])for(let m of[-1,1])M(u,m*.05,.03,.03,.009)});let F=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let u of[-1,1]){t(.107,.111,u*.032-.007,u*.032+.007,.04,.05,47),t(-.111,-.107,u*.032-.007,u*.032+.007,.04,.05,27);for(let m of[.066,-.066])M(m,u*.042,.021,.021,.007)}};i("car",F),i("carup",()=>{F(),a(.62)});let C=(u,m,L,A)=>[[u,m,A],[u,L,A],[u,L,A]];i("plinth",()=>{e([...C(.52,0,.06,53),...C(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,f],[.4,.27,f],[.4,.31,f],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let u=.36,m=.17+u,L=[];for(let N=0;N<=10;N++){let D=(N/10-.5)*3.14159;L.push([Math.cos(D)*u,Math.sin(D)*u,30])}e(L,{z:m,n:18});let A=26,E=.42;for(let[N,D,O]of[[.47,.54,1]])for(let W=0;W<A;W++){let K=($,j,X)=>{let lt=j*Math.cos($),dt=j*Math.sin($);return[lt*Math.cos(E)-X*Math.sin(E),dt,m+lt*Math.sin(E)+X*Math.cos(E)]},Z=W/A*6.28319,at=(W+1)/A*6.28319;for(let $ of[.02,-.02])r((j=>$>0?j:j.reverse())([K(Z,N,$),K(Z,D,$),K(at,D,$),K(at,N,$)]),f);r([K(Z,D,-.02),K(at,D,-.02),K(at,D,.02),K(Z,D,.02)],f),r([K(at,N,-.02),K(Z,N,-.02),K(Z,N,.02),K(at,N,.02)],f)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,f],[.065,1.345,f],[0,1.4,f]],{n:9});let u=7,m=.032,L=[.66,1.27],A=at=>.085*Math.sin(at*5.4)*at,E=at=>at>.68?(at-.68)/.32*.21:0,N=(L[0]+L[1])/2,D=(at,$,j)=>[.03+at*.82,A(at)+j,$-.05*at*at],O=()=>L[1],W=()=>L[0],K=at=>N+E(at),Z=at=>N-E(at);for(let at=0;at<u;at++){let $=at/u,j=(at+1)/u;for(let[X,lt]of[[W,Z],[K,O]]){for(let dt of[m,-m])r([D($,X($),dt),D(j,X(j),dt),D(j,lt(j),dt),D($,lt($),dt)],27);for(let dt of[X,lt])(dt===W||dt===O||E(j)>0)&&r([D($,dt($),-m),D(j,dt(j),-m),D(j,dt(j),m),D($,dt($),m)],27);at===u-1&&r([D(j,X(j),-m),D(j,lt(j),-m),D(j,lt(j),m),D(j,X(j),m)],27)}}}),i("wingwheel",()=>{for(let N=0;N<20;N++){let D=N/20*6.28319,O=(N+1)/20*6.28319,W=(K,Z,at)=>[Z*Math.cos(K),at,.52+Z*Math.sin(K)];r([W(D,.4,.055),W(O,.4,.055),W(O,.4,-.055),W(D,.4,-.055)],f),r([W(O,.31,.055),W(D,.31,.055),W(D,.31,-.055),W(O,.31,-.055)],f);for(let K of[1,-1])r([W(D,.31,K*.055),W(O,.31,K*.055),W(O,.4,K*.055),W(D,.4,K*.055)],f)}n(1,[0,-.09,.52],.095,.095,.18,f,{n:12});for(let N=0;N<8;N++){let D=N/8*6.28319+.39;s([.08*Math.cos(D),0,.52+.08*Math.sin(D)],[.32*Math.cos(D),0,.52+.32*Math.sin(D)],.026,f,5)}s([0,0,0],[0,0,.14],.1,f,10,.07);for(let N of[-1,1])for(let[D,O,W]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let K=N*.1,Z=.1*(N>0?1:-1)*0;r([[K,.07,.52+.1-D*.07],[K,.07,.52-.02-D*.07],[N*O*.86,.02,.52+W-.1],[N*O,.02,.52+W+.05]],f)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let u of[-1,1])s([.01,u*.035,.92],[0,u*.035,1.15],.014,27,5);e(Array.from({length:7},(u,m)=>{let L=(m/6-.5)*3.14159;return[Math.cos(L)*.105,Math.sin(L)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(u,m)=>{let L=(m/5-.5)*3.14159;return[Math.cos(L)*.052,Math.sin(L)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let I=(u,m,L)=>{for(let A of[-m,m])for(let E=1;E<u.length-1;E+=2)r([u[0],u[E],u[E+1],u[Math.min(E+2,u.length-1)]].map(([N,D])=>[N,A,D]),L);u.forEach(([A,E],N)=>{let[D,O]=u[(N+1)%u.length];r([[A,-m,E],[D,-m,O],[D,m,O],[A,m,E]],L)})},R=(u=.2,m=.1)=>e([[u,0,f],[u,m*.6,f],[u*.45,m,f],[0,m,f]],{n:12});i("sunface",()=>{R(),s([0,0,.08],[0,0,.4],.05,f,8),n(1,[0,-.075,.66],.27,.27,.15,f,{n:18});for(let m=0;m<12;m++){let L=m/12*6.28319+.262,A=(E,N)=>[E*Math.cos(L)-N*Math.sin(L),.66+E*Math.sin(L)+N*Math.cos(L)];I([A(.31,-.075),A(.31,.075),A(m%2?.5:.58,0)],.05,f)}}),i("bolt",()=>{R(.24),I([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,f),I([[-.1,.78],[.29,.78],[-.12,.07]],.085,f)}),i("arrow",()=>{e([[.4,0,f],[.4,.09,f],[.31,.12,f],[.27,.04,34],[0,.04,34]],{n:20}),I([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,f),I([[-.33,.62],[.33,.62],[0,.1]],.1,f)}),i("rotor",()=>{R(),s([0,0,.06],[0,0,.84],.055,f,8,.036),n(1,[0,-.12,.84],.075,.075,.17,f,{n:10});for(let u=0;u<3;u++){let m=1.5708+u*2.0944,L=(A,E)=>[A*Math.cos(m)-E*Math.sin(m),.84+A*Math.sin(m)+E*Math.cos(m)];I([L(.05,-.035),L(.18,-.085),L(.56,-.012),L(.56,.012),L(.05,.045)],.03,f)}}),i("keep",()=>{e([...C(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let u=0;u<8;u++){let m=u/8*6.28319;s([.29*Math.cos(m),.29*Math.sin(m),.99],[.29*Math.cos(m),.29*Math.sin(m),1.13],.062,1,4)}for(let u=0;u<8;u++){let m=u/8*6.28319;t(.29*Math.cos(m)-.04,.29*Math.cos(m)+.04,.29*Math.sin(m)-.04,.29*Math.sin(m)+.04,1.12,1.132,1)}}),i("snowman",()=>{e([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),e([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),e([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),e([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let u of[-.026,.026])t(u-.008,u+.008,-.077,-.062,.462,.478,34);for(let u of[.26,.31])t(-.009,.009,-.113,-.095,u,u+.018,34);for(let u of[-1,1])s([u*.085,0,.31],[u*.235,-.02,.4],.009,19,5),s([u*.19,-.012,.375],[u*.235,-.05,.42],.006,19,4);e([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),t(-.17,.17,-.17,.17,0,.07,20);for(let[u,m,L]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])e([[0,m,39],[u,m,39],[u*.92,m+.035,39],[0,L,39]],{n:13,k:15});for(let[u,m,L]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let A=0;A<L;A++){let E=A/L*6.283+m*5,N=u*.97*Math.cos(E),D=u*.97*Math.sin(E);t(N-.018,N+.018,D-.018,D+.018,m,m+.04,47,13)}e([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let u=(m,L,A)=>{n(2,[m,L,0],.035*A,.03*A,.2*A,19,{n:6});for(let[E,N,D]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,N*A,39],[E*A,N*A,39],[E*A,N*A,39],[0,D*A,39]],{x:m,y:L,n:9})};u(0,.02,1.25),u(.27,-.12,.86),u(-.25,-.1,.95)})}var xp={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var Cn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),zr=[0,0,0,0,0,0,0,0],au=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],zv=i=>{let t=1;for(;i>au[t][0];)t++;let[e,n]=au[t-1],[s,r]=au[t];return(n+(r-n)*(i-e)/(s-e))%1};function ou(i,t){if(!(i>=0))return zr;i%=1;let e=i;t&&(i=zv(i));let n=i>.5?Cn(.755,.86,i):1-Cn(0,.045,i),s=i>.5?Cn(.665,.75,i):1-Cn(.015,.085,i);return[Cn(.03,.1,i)*(1-Cn(.19,.3,i)),Cn(.49,.6,i)*(1-Cn(.7,.76,i)),s,n,i>.4?Cn(.455,.55,i):1-Cn(.02,.12,i),Cn(.745,.78,i)*(1-Cn(.93,.97,i)),Cn(.585,.62,i)*(1-Cn(.71,.75,i)),t?e>.5?Cn(.7,.88,e):1-Cn(0,.1,e):0]}var re=400,ke=387,_p=-190,kv=200,Gv=-172,vp=205,lu=(kv-_p)/re,Vv=14,Hv=9;function cu(i,t){let n=Math.max(re,ke),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(re*ke),l=t&&new Int32Array(re*ke),c=(g,v,y)=>{let d=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let p=0;p<g;p++)s[p]=v(p);for(let p=1;p<g;p++){let f;for(;;){let M=r[d];if(f=(s[p]+p*p-(s[M]+M*M))/(2*p-2*M),f<=a[d]&&d>0)d--;else break}f<=a[d]?(r[d]=p,a[d+1]=1e9):(d++,r[d]=p,a[d]=f,a[d+1]=1e9)}d=0;for(let p=0;p<g;p++){for(;a[d+1]<p;)d++;let f=r[d];y(p,(p-f)*(p-f)+s[f],f)}},h=new Float32Array(re*ke),x=t&&new Int32Array(re*ke);for(let g=0;g<re;g++)c(ke,v=>i[v*re+g]?0:1e7,(v,y,d)=>{h[v*re+g]=y,x&&(x[v*re+g]=d*re+g)});for(let g=0;g<ke;g++)c(re,v=>h[g*re+v],(v,y,d)=>{o[g*re+v]=Math.sqrt(y),l&&(l[g*re+v]=x[g*re+d])});return t?[o,l]:o}function yp(i,t,e,n,s){let r=new Uint8Array(re*ke),a=new Uint8Array(re*ke);for(let c=0;c<ke;c++)for(let h=0;h<re;h++)a[c*re+h]=r[c*re+h]=i[Math.min(e-1,Math.round((c+.5)/ke*e-.5))*t+Math.min(t-1,Math.round((h+.5)/re*t-.5))];let o=new Uint8Array(re*ke),l=450/32767;for(let c=0;c<s.length;c+=3){let h=[0,1,2].map(y=>(n[s[c+y]*3]*l-_p)/lu),x=[0,1,2].map(y=>(vp-n[s[c+y]*3+1]*l)/(vp-Gv)*ke),g=Math.max(0,Math.floor(Math.min(...x))),v=Math.min(ke-1,Math.ceil(Math.max(...x)));for(let y=g;y<=v;y++){let d=[];for(let p=0,f=2;p<3;f=p++)x[p]>y+.5!=x[f]>y+.5&&d.push(h[p]+(h[f]-h[p])*(y+.5-x[p])/(x[f]-x[p]));if(d.length>1)for(let p=Math.max(0,Math.floor(Math.min(...d)));p<=Math.min(re-1,Math.ceil(Math.max(...d)));p++)o[y*re+p]=1}}{let[c,h]=cu(a.map(v=>v?1:0),!0);for(let v=0;v<r.length;v++)!r[v]&&!o[v]&&c[v]*lu<Hv&&(r[v]=a[h[v]]);let x=new Uint8Array(re*ke),g=[];for(let v=0;v<re;v++)g.push(v,(ke-1)*re+v);for(let v=0;v<ke;v++)g.push(v*re,v*re+re-1);for(let v of g)x[v]=1;for(;g.length;){let v=g.pop(),y=v%re;for(let d of[y?v-1:-1,y<re-1?v+1:-1,v-re,v+re])d>=0&&d<re*ke&&!x[d]&&!r[d]&&(x[d]=1,g.push(d))}for(let v=0;v<r.length;v++)!r[v]&&!x[v]&&!o[v]&&(r[v]=a[h[v]])}return function(h){let x=new Uint8Array(re*ke),g=new Uint8Array(re*ke);for(let f=0;f<x.length;f++)x[f]=r[f]&&h[r[f]-1]?1:0,g[f]=1-x[f];let v=cu(g),y=cu(x),d=new Float32Array(re*ke),p=new Float32Array(re*ke);for(let f=0;f<d.length;f++)d[f]=(x[f]?v[f]-.5:.5-y[f])*lu;for(let f=0;f<2;f++){for(let M=0;M<ke;M++)for(let F=0;F<re;F++){let C=M*re+F;p[C]=(d[F?C-1:C]+2*d[C]+d[F<re-1?C+1:C])/4}for(let M=0;M<ke;M++)for(let F=0;F<re;F++){let C=M*re+F;d[C]=(p[M?C-re:C]+2*p[C]+p[M<ke-1?C+re:C])/4}}return Uint8Array.from(d,f=>Math.max(0,Math.min(255,127.5+f/Vv*127.5)))}}function hu(i,t){let e=i.ways.map(o=>({a:o.a,b:o.b,L:[t(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=Jd(i.towns[12].kai).map(o=>o*100),a=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of e)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let h=s.map(()=>1e9),x=[],g=new Set([o]);for(h[o]=0;g.size;){let d=-1;for(let p of g)(d<0||h[p]<h[d])&&(d=p);if(g.delete(d),d===l)break;for(let p of e){let f=p.a===d?p.b:p.b===d?p.a:-1;if(f<0)continue;let M=h[d]+p.len;M<h[f]&&(h[f]=M,x[f]=[p,d],g.add(f))}}let v=[];for(let d=l;d!==o&&x[d];d=x[d][1]){let p=x[d][0],f=p.b===x[d][1],M=p.L.map(F=>({p:F,back:f,sea:!!p.sea}));v.unshift(...f?M.reverse():M)}let y={L:v,len:v.reduce((d,p)=>d+p.p.len,0)};return n.set(c,y),y}}var Wv=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Xv=.62,qv=.02,Yv=i=>i<=0?0:Xv*Wv(0,.35,i)+qv*i,Mp=64,Sp=62,Kv=.1/4;function bp({R:i,U:t,cam:e,picture:n,texture:s,meshes:r,ask:a}){let o=0,l=0,c=0,h=0,x=null,g=!1,v=null,y=2.6,d=new Uint8Array(Mp*Sp),p=new ti(d,Mp,Sp,Fn,sn);p.minFilter=p.magFilter=Xe,p.unpackAlignment=1,p.needsUpdate=!0;let f=C=>{let I=C.uniforms;I.uRise=t.uRise,I.uSurge=t.uSurge;let R=new vi({glslVersion:Di,uniforms:I,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,defines:{...C.defines,RISE:1}});for(let u of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])R[u]=C[u];return R},M=()=>v=v||(async()=>{t.uRise={value:s(await n("rise"))},t.uSurge={value:p};let C=new gi;x=r.map(I=>{let R=f(I.material),u=new dn(I.geometry,R);return u.frustumCulled=!1,C.add(u),R}),await i.compileAsync(C,e)})().catch(C=>{throw v=null,C}),F=C=>{C!==g&&(g=C,r.forEach((I,R)=>{let u=I.material;I.material=x[R],x[R]=u}))};return{async to(C,{at:I,cells:R,quick:u}={}){if(await M(),R){for(let m=0;m<d.length;m++)d[m]=Math.round(Math.min(6.375,R[m])/Kv);p.needsUpdate=!0}l=Math.max(0,C),h=I||0,y=u||2.6,(l>0||h>0)&&F(!0),a()},ready:M,get on(){return g},get level(){return o},get storm(){return c},step(C,I){if(!g)return;let R=I?1:1-Math.exp(-C*y),u=(m,L)=>Math.abs(L-m)<.004?L:m+(L-m)*R;o=u(o,l),c=u(c,h),t.uRs.value.set(o,Yv(Math.max(o,c*3)),c,0),o===0&&c===0&&l===0&&h===0&&(t.uRs.value.set(0,0,0,0),F(!1))}}}var wp=i=>new URL("../../"+i,import.meta.url).href,se=(i,t,e)=>i+(t-i)*e,Be=(i,t,e)=>i<t?t:i>e?e:i,ts=(i,t,e)=>{let n=Be((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function $v(){let i=await fetch(wp("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,h=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let g=new Uint8Array(t,r,c),v=new Uint8Array(t,r+c,c),y=new Uint8Array(t,r+2*c,c),d=new Uint16Array(c);r+=3*c;let p=0;for(let f=0;f<c;f++){let M=g[f]|v[f]<<8|y[f]<<16;p+=M>>>1^-(M&1),d[f]=p}s[l.n]=d;continue}let x=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let g=0;g<l.c;g++){let v=0,y=g,d=new Uint8Array(t,r,c),p=h===2?new Uint8Array(t,r+c,c):null;r+=c*h;for(let f=0;f<c;f++,y+=l.c){let M=p?d[f]|p[f]<<8:d[f];v+=M>>>1^-(M&1),x[y]=v}}s[l.n]=x}return{H:n,A:s}}async function Ba(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=wp(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var Zv=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},es={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},lc={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},cc=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],hc=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function ub(i,t={}){let e=!!t.small,[{H:n,A:s},r,a,o]=await Promise.all([$v(),Ba("mask"),Ba("base"),Ba("sea")]);{let _=s["m.I"],b=n.models.townhall.i[0]+54;_.fill(_[b],b,b+12);let w=np(n,s);lp(w),gp(w),up(w),$d(w),w.done()}let l=new Jl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Hs,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),h={...n.map,hub:{}};for(let _ in n.models)n.models[_].hub&&(h.hub[_]=n.models[_].hub);h.ccs=[[-118,96],[-150,30],[-96,150]];let x=new Float32Array(13),g=new Float32Array(13).fill(1),v=new Float32Array(13).fill(1),y=_=>new it(..._),d={uT:{value:0},uGo:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:y(es.sun).normalize()},uSunC:{value:y(es.sunC)},uSkyC:{value:y(es.sky)},uGndC:{value:y(es.gnd)},uHaze:{value:y(es.haze)},uEye:{value:new it},uFog:{value:new ye(300,900)},uShF:{value:new De},uShN:{value:new De},uShP:{value:new fe(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:hc.map(()=>new fe)},uVP:{value:new De},uLight:{value:new Float32Array(14)},uRight:{value:new it},uUp:{value:new it},uWind:{value:new ye(.94,-.34)},uScale:{value:new it(450,450,8)},uBox:{value:new fe(-190,-172,200,205)},uBoxS:{value:new fe(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new fe},uTown:{value:h.towns.map(_=>new fe(_.c[0]/100,_.c[1]/100,4,0))},uSwell:{value:cc.map(y)},uNear:{value:1},uFrame:{value:new fe(...h.frame.map(_=>_/100))},uWay:{value:Array.from({length:15},()=>new fe)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new fe},uYb:{value:new ye},uFl:{value:new fe(0,0,0,100)},uFk:{value:new ye}},p=(_,b,w,S)=>{let U=new Tn(_);return U.format=b,U.flipY=!1,U.colorSpace=$n,U.minFilter=w?ei:Xe,U.magFilter=Xe,U.generateMipmaps=!!w,U.anisotropy=e?1:2,U.needsUpdate=!0,U};d.uMask={value:p(r,Fn,!0)},d.uBase={value:p(a,Un,!0)},d.uSea={value:p(o,Fn,!1)};let f=new Float32Array(512);n.pal.forEach((_,b)=>f.set([...Zv(_),1],b*4));let M=new ti(f,128,1,Un,Kn);M.needsUpdate=!0,d.uPal={value:M};let F=new $i(new it,1e5),C=new gi,I=new gi,R=(_,b,w={})=>new vi({glslVersion:Di,uniforms:d,vertexShader:_,fragmentShader:b,...w}),u={transparent:!0,depthWrite:!1,blending:al,blendSrc:ol,blendDst:ya},m=(_,b,w=0,S=dn,U=C)=>{_.boundingSphere=F;let k=new S(_,b);return k.frustumCulled=!1,k.renderOrder=w,k.matrixAutoUpdate=!1,U.add(k),k},L=(_,b)=>{let w=new Sn(b,b,{format:Un,type:sn,minFilter:ei,magFilter:Xe,wrapS:Vs,wrapT:Vs,generateMipmaps:!0,depthBuffer:!1});w.texture.anisotropy=e?1:2,w.texture.colorSpace=$n;let S=new cn;S.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let U=new gi;return m(S,R(Yh,_,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,dn,U),l.setRenderTarget(w),l.render(U,E),l.setRenderTarget(null),w.texture},A=(_,b,w)=>R(_,b,{side:gn,uniforms:{...d,...w}}),E=new Nn(27,1,1,4e3);E.up.set(0,0,1),d.uTile={value:L(kd,1024)},d.uWave={value:L(Xd,512)},d.uCrown={value:L(Gd,512)},d.uCoast={value:null},d.uHigh={value:null};let N=512,D=Math.round(512*377/390),O=new Uint8Array(N*D),W=new ti(O,N,D,Fn,sn);W.minFilter=W.magFilter=Xe,W.unpackAlignment=1,W.needsUpdate=!0,d.uSelT={value:W};let K=1024,Z=990,at=new Uint8Array(K*Z),$=new ti(at,K,Z,Fn,sn);$.minFilter=$.magFilter=nn,$.unpackAlignment=1,d.uAreaT={value:$};let j=!1,X=new Uint8Array(re*ke*2),lt=new ti(X,re,ke,Mi,sn);lt.minFilter=lt.magFilter=Xe,lt.unpackAlignment=1,lt.needsUpdate=!0,d.uRealT={value:lt},d.uRealG={value:0},d.uOldT={value:new ti(new Uint8Array(4),1,1)},d.uOldT.value.needsUpdate=!0;function dt(){j||(j=!0,h.areas.forEach((_,b)=>{for(let w of _)for(let S=0;S<Z;S++){let U=205-(S+.5)/Z*377,k=[];for(let z=0,Q=w.length/2,Y=Q-1;z<Q;Y=z++){let V=w[2*Y+1]/10,q=w[2*z+1]/10;V>U!=q>U&&k.push((w[2*Y]+(w[2*z]-w[2*Y])*(U-V)/(q-V))/10)}k.sort((z,Q)=>z-Q);for(let z=0;z+1<k.length;z+=2)for(let Q=Math.max(0,Math.ceil((k[z]+190)/390*K-.5));Q<=Math.min(K-1,Math.floor((k[z+1]+190)/390*K-.5));Q++)at[S*K+Q]=b+1}}),$.needsUpdate=!0)}let nt=(_,b)=>new be(_,b,!0),vt=(_,b)=>new be(_,b,!0),Pt=(_,b,w)=>new vi({glslVersion:Di,uniforms:{...d,uVP:_t,...w},vertexShader:b,fragmentShader:Xh,defines:_,side:gn,colorWrite:!1}),_t={value:new De},yt=new gi,Ft=[];for(let[_,b]of[["dk",0],["nb",1]]){let w=new cn;w.setIndex(new be(s[_+".I"],1)),w.setAttribute("position",nt(s[_+".P"],3)),w.setAttribute("aN",vt(s[_+".N"],2)),w.setAttribute("aS",nt(s[_+".S"],1));let S=b?{QUIET:1}:{};{let bt=m(w,R(Da,qh,{defines:S}),1);b||Ft.push(bt)}m(w,R(Vd,Hd,{depthTest:!1,depthWrite:!1,side:gn}),0,dn,yt),b||m(w,Pt({},Da),0,dn,I);let U=s[_+".E"],k=s[_+".P"],z=U.length/2,Q=new Float32Array(z*12),Y=new Float32Array(z*12),V=new Uint32Array(z*6),q=[450/32767,450/32767,8/32767];for(let bt=0;bt<z;bt++){let Mt=U[2*bt]*3,wt=U[2*bt+1]*3,Ct=k[Mt]*q[0],Vt=k[Mt+1]*q[1],$t=k[Mt+2]*q[2],Qt=k[wt]*q[0],pe=k[wt+1]*q[1],ze=k[wt+2]*q[2],Se=Math.hypot(Qt-Ct,pe-Vt)||1,en=(pe-Vt)/Se,Ve=(Ct-Qt)/Se;Q.set([Ct,Vt,$t,Qt,pe,ze,Qt,pe,-.3,Ct,Vt,-.3],bt*12);for(let Le=0;Le<4;Le++)Y.set([en,Ve,.12],bt*12+Le*3);V.set([bt*4,bt*4+2,bt*4+1,bt*4,bt*4+3,bt*4+2],bt*6)}let tt=new cn;tt.setIndex(new be(V,1)),tt.setAttribute("position",new be(Q,3)),tt.setAttribute("aW",new be(Y,3));let ut={...d,uScale:{value:new it(1,1,1)}},ht=m(tt,new vi({glslVersion:Di,uniforms:ut,vertexShader:Da.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:qh,defines:{...S,WALL:1},side:gn}),1);b||Ft.push(ht),b||m(tt,new vi({glslVersion:Di,uniforms:{...ut,uVP:_t},vertexShader:Da.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Xh,defines:{WALL:1},side:gn,colorWrite:!1}),0,dn,I)}let ge=null,Kt=null,de=(_,b)=>{let U=d.uBox.value;Kt||(Kt=new Uint8Array(1024*990*4),l.setRenderTarget(ge),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,Kt),l.setRenderTarget(null));let k=Math.floor((_-U.x)/(U.z-U.x)*1024),z=Math.floor((U.w-b)/(U.w-U.y)*990);return k>=0&&z>=0&&k<1024&&z<990&&Kt[4*(z*1024+k)]>127},Ue=(_,b)=>{let w=Math.ceil(Math.hypot(b[0]-_[0],b[1]-_[1])/.3);for(let S=0;S<=w;S++)if(!de(_[0]+(b[0]-_[0])*S/w,_[1]+(b[1]-_[1])*S/w))return!1;return!0};{let _=Q=>{let Y=new Sn(1024,990,{format:Q,type:sn,minFilter:Xe,magFilter:Xe,depthBuffer:!1});return Y.texture.colorSpace=$n,Y},b=_(Mi),w=_(Fn),S=_(Fn),U=new cn;U.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let k={uIn:{value:null},uStep:{value:new ye}},z=new gi;m(U,R(Yh,Wd,{depthTest:!1,depthWrite:!1,uniforms:k}),0,dn,z),l.setClearColor(0,1),l.setRenderTarget(b),l.clear(),l.render(yt,E);for(let[Q,Y,V,q]of[[b,S,1/1024,0],[S,w,0,1/990]])k.uIn.value=Q.texture,k.uStep.value.set(V,q),l.setRenderTarget(Y),l.render(z,E);l.setRenderTarget(null),l.setClearColor(10470614,1),d.uCoast.value=w.texture,d.uHigh.value=b.texture,ge=b,S.dispose()}{let _=new cn,b=2600;_.setAttribute("position",new be(new Float32Array([-b,-b,0,b,-b,0,b,b,0,-b,b,0]),3)),_.setIndex([0,1,2,0,2,3]),Ft.push(m(_,R(Md,Sd),2))}let xe=nt(s["m.P"],3),pn=vt(s["m.N"],2),rn=new be(s["m.C"],1),bn=new be(s["m.K"],1),qe=nt(s["m.S"],1),Zn=new be(s["m.U"],2),hn=s["m.I"],Pn={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},In=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),On=new Set(["snowman","fir"]),J={},Bn=(_,b)=>{let w=Pn[_]?_:In.has(_)?"float":On.has(_)?"cold":b?"moves":"solid";return J[w]||(J[w]=[w==="solid"?{}:w==="float"?{FLOATS:1}:w==="cold"?{WINTER:1,MOVES:1}:w==="moves"?{MOVES:1}:{ROTOR:Pn[_],..._==="wheel"?{WHEEL:1}:{}}].map(S=>[R(tc,xd,{defines:S,side:gn}),Pt(S,tc)])[0])},qt={};function Ie(_,b,w){let S=n.models[_],U=new Zi;U.setIndex(new be(hn.subarray(S.i[0],S.i[0]+S.i[1]),1)),U.setAttribute("position",xe),U.setAttribute("aN",pn),U.setAttribute("aC",rn),U.setAttribute("aK",bn),U.setAttribute("aS",qe),U.setAttribute("aU",Zn);let k=(V,q,tt,ut)=>{let ht=new Ss(q,tt,ut);return ht.setUsage(Ur),U.setAttribute(V,ht),ht},z={n:_,cap:b,g:U,P:k("iP",new Float32Array(b*4),4),R:k("iR",new Float32Array(b*4),4),A:k("iA",new Uint8Array(b*4),4,!0),B:k("iB",new Uint8Array(b*4),4,!0),c:0},[Q,Y]=_==="cloud"?[R(tc,zd,u),null]:Bn(_,w);return z.m=m(U,Q,_==="cloud"?9:0),Y&&!In.has(_)&&!w&&(z.d=m(U,Y,0,dn,I)),U.instanceCount=0,qt[_]=z}let Bt=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char"]),ue=(_,b,w,S,U,k,z,Q,Y,V,q,tt)=>{Bt.has(_.n)&&(q+=32);let ut=_.c++;_.P.array.set([b,w,S,U],ut*4),_.R.array.set([Math.cos(k),Math.sin(k),z,Q],ut*4),_.A.array.set([Y[0]*255,Y[1]*255,Y[2]*255,tt*255],ut*4),_.B.array.set([V[0]*255,V[1]*255,V[2]*255,q],ut*4)},te=["position","aN","aC","aK","aS","aU"],ae=_=>{C.remove(_.m),_.d&&I.remove(_.d),_.g.setIndex(null);for(let b of te)_.g.deleteAttribute(b);_.g.dispose()},B=_=>{_.g.instanceCount=_.c;for(let b of["P","R","A","B"])_[b].needsUpdate=!0;_.m.visible=_.c>0,_.d&&(_.d.visible=_.c>0)},T=()=>{let _=new Zi;return _.setAttribute("position",new be(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),_.setIndex([0,1,2,0,2,3]),_},et=(_,b,w,S,U)=>{let k=new Ss(U?new Uint8Array(w*S):new Float32Array(w*S),S,!!U);return k.setUsage(Ur),_.setAttribute(b,k),k},St=new Zi;St.setAttribute("position",new be(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),St.setIndex([0,1,2,0,2,3]);let xt=1400,Lt=et(St,"iP",xt,4),Ut=et(St,"iR",xt,4),ft=et(St,"iA",xt,4,!0);Ft.push(m(St,R(bd,wd,{...u}),3));{let _=[],b=[],w=[];h.ways.forEach((U,k)=>{let z=(q,tt)=>{let ut=h.towns[tt].c,ht=Math.ceil(Math.hypot(ut[0]-q[0],ut[1]-q[1])/60);return Array.from({length:ht},(bt,Mt)=>[se(q[0],ut[0],(Mt+1)/ht),se(q[1],ut[1],(Mt+1)/ht),q[2],0])},Q=U.p.length,Y=z(U.p[0],U.a).reverse(),V=[...Y,...U.p,...z(U.p[Q-1],U.b)];for(let[q,tt,ut]of[[0,.3,0],[.78,.27,1]]){let ht=ut?V:U.p,bt=Ct=>ut?Ct<=Y.length?16*(U.a+1):Ct>=Y.length+Q-1?16*(U.b+1):0:0,Mt=-1,wt=0;for(let Ct=0;Ct<ht.length;Ct++){let Vt=ht[Math.max(0,Ct-1)],$t=ht[Math.min(ht.length-1,Ct+1)],Qt=ht[Ct],pe=$t[0]-Vt[0],ze=$t[1]-Vt[1],Se=Math.hypot(pe,ze)||1;pe/=Se,ze/=Se,Ct&&(wt+=Math.hypot(Qt[0]-ht[Ct-1][0],Qt[1]-ht[Ct-1][1])/100);let en=Qt[0]/100-ze*q,Ve=Qt[1]/100+pe*q,Le=Qt[2]/100+(Qt[3]?.1:.045),tn=_.length/3,Ti=Qt[3]?3:0;_.push(en+ze*tt,Ve-pe*tt,Le,en-ze*tt,Ve+pe*tt,Le),b.push(wt,-1,k+bt(Ct),ut,wt,1,k+bt(Ct),ut),Mt>=0&&!(Qt[3]&&ht[Ct-1][3]&&!1)&&w.push(Mt,tn,tn+1,Mt,tn+1,Mt+1),Mt=tn}}});let S=new cn;S.setAttribute("position",new be(new Float32Array(_),3)),S.setAttribute("aW",new be(new Float32Array(b),4)),S.setIndex(w),Ft.push(m(S,R(Ad,Td,{...u,side:gn}),4))}let mt=[];{let _=[],b=[],w=[],S=[],U=[];h.cables.forEach((Q,Y)=>{let V=0;for(let[q,...tt]of Q.s){let ut=q===1,ht=tt.map(Mt=>[Mt[0]/100,Mt[1]/100,Mt[2]/100]),bt=(Mt,wt,Ct,Vt,$t,Qt)=>{let pe=wt[0]-Mt[0],ze=wt[1]-Mt[1],Se=Math.hypot(pe,ze)||1,en=ut?.22:.34,Ve=ze/Se*en,Le=-pe/Se*en,tn=w.length/3;w.push(Mt[0]+Ve,Mt[1]+Le,Ct,Mt[0]-Ve,Mt[1]-Le,Ct,wt[0]+Ve,wt[1]+Le,Vt,wt[0]-Ve,wt[1]-Le,Vt),S.push(V,-1,Y,$t,V,1,Y,$t,V+Se,-1,Y,Qt,V+Se,1,Y,Qt),U.push(tn,tn+2,tn+3,tn,tn+3,tn+1),V+=Se};if(ut){ht.forEach((Mt,wt)=>{let Ct=ht[Math.max(0,wt-1)],Vt=ht[Math.min(ht.length-1,wt+1)];mt.push([Y,Mt[0],Mt[1],Mt[2],Math.atan2(Vt[1]-Ct[1],Vt[0]-Ct[0])+Math.PI/2])});for(let Mt=1;Mt<ht.length;Mt++){let wt=ht[Mt-1],Ct=ht[Mt],Vt=Ct[0]-wt[0],$t=Ct[1]-wt[1],Qt=Math.hypot(Vt,$t)||1,pe=6;for(let ze of[-.34,.34]){let Se=-$t/Qt*ze,en=Vt/Qt*ze;for(let Ve=0;Ve<pe;Ve++){let Le=Ve/pe,tn=(Ve+1)/pe,Ti=ur=>se(wt[2],Ct[2],ur)+.93-4*.3*ur*(1-ur);_.push(wt[0]+Vt*Le+Se,wt[1]+$t*Le+en,Ti(Le),wt[0]+Vt*tn+Se,wt[1]+$t*tn+en,Ti(tn)),b.push(Y,Y)}}for(let ze=0;ze<4;ze++){let Se=ze/4,en=(ze+1)/4,Ve=Ti=>se(wt[2],Ct[2],Ti)+1-4*.3*Ti*(1-Ti),Le=[wt[0]+Vt*Se,wt[1]+$t*Se],tn=[wt[0]+Vt*en,wt[1]+$t*en];bt(Le,tn,Ve(Se),Ve(en),1,1)}}}else{let Mt=ht[0],wt=ht[1],Ct=Math.max(1,Math.round(Math.hypot(wt[0]-Mt[0],wt[1]-Mt[1])/4)),Vt=q===2||Q.e&&Q.s.indexOf(Q.s.find($t=>$t[1]===tt[0]))>0;for(let $t=0;$t<Ct;$t++){let Qt=$t/Ct,pe=($t+1)/Ct;bt([se(Mt[0],wt[0],Qt),se(Mt[1],wt[1],Qt)],[se(Mt[0],wt[0],pe),se(Mt[1],wt[1],pe)],.06,.06,Vt?1-Qt:1,Vt?1-pe:1)}}}});let k=new cn;k.setAttribute("position",new be(new Float32Array(_),3)),k.setAttribute("aL",new be(new Float32Array(b),1)),m(k,R(Ed,Rd,u),5,fa);let z=new cn;z.setAttribute("position",new be(new Float32Array(w),3)),z.setAttribute("aF",new be(new Float32Array(S),4)),z.setIndex(U),m(z,R(Cd,Pd,{...u,side:gn}),6)}let Rt=T(),H=e?1300:3600,gt=et(Rt,"iS",H,4),ct=et(Rt,"iQ",H,4);m(Rt,R(Id,Ld,u),8),Rt.instanceCount=0;let It=T(),Et=320,Nt=et(It,"iS",Et,4);m(It,R(Nd,Dd,u),4.5),It.instanceCount=0;let Zt=0,ne=(_,b,w,S)=>{Zt<Et&&Nt.array.set([_,b,w,S],4*Zt++)},At=T(),jt=260,he=et(At,"iS",jt,4);m(At,R(Od,Bd,{...u,depthTest:!1}),7),At.instanceCount=0;let zt=e?300:520,Pe=T(),an=et(Pe,"iS",zt,4);for(let _=0;_<zt;_++)an.array.set([pt(_,61),pt(_,62),pt(_,63),pt(_,64)],_*4);an.needsUpdate=!0,Pe.instanceCount=zt;let ri=m(Pe,R(Ud,Fd,{...u,depthTest:!1}),10);ri.visible=!1;let ns=h.trees,kr=ns.length/4;for(let[_,b]of["tree1","tree2","pine"].entries()){let w=[];for(let S=0;S<kr;S++)ns[4*S+3]===_&&(!e||S%2===0)&&w.push(S);Ie(("woods"+_ in qt,b),w.length+1500),qt["w"+_]={m:b,L:w}}let Is=Ie("cloud",hc.length);hc.forEach((_,b)=>ue(Is,_[0],_[1],e?17:18,_[2]/4,pt(b,3)*.5-.25,-9,0,Tt,Tt,13,pt(b,1))),B(Is);let Gr=_=>{let b=new Sn(_,_,{format:Fn,type:sn,minFilter:nn,magFilter:nn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return b.depthTexture=new xi(_,_,Es),b.depthTexture.compareFunction=Ra,b.depthTexture.minFilter=b.depthTexture.magFilter=Xe,b},Vr=e?2048:4096,ai=2048,js=Gr(Vr),tr=Gr(ai);d.uMapF.value=js.depthTexture,d.uMapN.value=tr.depthTexture;let Bi=new it,Si=new it,bi=new it;function er(_,b,w,S,U,k){bi.copy(d.uSun.value),Bi.crossVectors(new it(0,0,1),bi).normalize(),Si.crossVectors(bi,Bi);let z=new it(b,w,1),Q=S*(S>100?.86:.8),Y=new De().set(Bi.x/S,Bi.y/S,Bi.z/S,-z.dot(Bi)/S,Si.x/Q,Si.y/Q,Si.z/Q,-z.dot(Si)/Q,-bi.x/U,-bi.y/U,-bi.z/U,z.dot(bi)/U,0,0,0,1);_t.value.copy(Y),k.copy(new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Y)),l.setRenderTarget(_),l.clear(),l.render(I,E),l.setRenderTarget(null)}let Mn=null,za=-9,oi=2;er(tr,0,0,40,60,d.uShN.value);function ka(_){(oi>1||_)&&(er(js,-17,18,212,330,d.uShF.value),d.uShP.value.w=424/Vr*1.4,za=d.uT.value);let b=Wt.d<190?{x:Wt.x,y:Wt.y,h:Be(Wt.d*.44,13,62)}:null;b?(_||oi||!Mn||Math.hypot(b.x-Mn.x,b.y-Mn.y)>Mn.h*.16||Math.abs(b.h/Mn.h-1)>.22)&&(Mn=b,er(tr,Mn.x,Mn.y,Mn.h,60,d.uShN.value),d.uShP.value.set(1/ai,Mn.h*2/ai*1.6,.0011,d.uShP.value.w)):(d.uShP.value.y=0,Mn=null),oi=0}let zn=new Map,Ls=new Map,li=[],Hr=[],P=[],G=null,ot=[],st=new Set,rt=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function Ot(_,b=0,w=!1,S=null){let U=d.uT.value,k=Jh(h,_,e),z=new Set,Q=V=>{if(!b)return-9;let q=pt(V.length*31+V.charCodeAt(V.length-1)*7+V.charCodeAt(1)*13+V.charCodeAt(V.length>>1)*17,5),tt=_.pace&&rt.exec(V);return U+.1+(tt&&tt[1]!=="ccs"?_.pace[+tt[2]]*(.15+.85*q):q)*b};for(let V of k.out){z.add(V.key);let q=zn.get(V.key);if(q&&q.m===V.m&&Math.hypot(q.x-V.x,q.y-V.y)<.02){q.s=V.s,q.a=V.a,q.A=V.A,q.B=V.B,!w&&q.t1<0&&(q.t0=Q(V.key),b||(q.t1=0));continue}if(w&&rt.test(V.key)&&!st.has(V.key)){q&&(q.t1=.001,li.push(q)),zn.set(V.key,{...V,t0:1e9,t1:-(b?U+2:2)});continue}let tt=Q(V.key);q&&(q.t1=b?tt:.001,li.push(q)),zn.set(V.key,{...V,t0:tt,t1:0})}if(w||(st=new Set(z)),S){for(let V of Jh(h,S,e).out)if(rt.test(V.key)&&!z.has(V.key)){z.add(V.key);let q=zn.get(V.key);if(q&&q.t1<0){q.x=V.x,q.y=V.y,q.z=V.z,q.s=V.s;continue}q&&(q.t1=.001,li.push(q)),zn.set(V.key,{...V,t0:1e9,t1:-(b?U+2:2)})}}for(let[V,q]of zn)z.has(V)||(b&&(q.t1<0&&(q.t0=-9),q.t1=q.t1<0||w?U+.02:Q(V),li.push(q)),zn.delete(V));zi=w||b||S?ci():[],li=b?li.filter(V=>V.t1>U-1):[];let Y=new Set;for(let V of k.plots){Y.add(V.key);let q=Ls.get(V.key);q?Object.assign(q,V):Ls.set(V.key,{...V,t0:b?Q(V.key)*1-.1:-9})}for(let V of Ls.keys())Y.has(V)||Ls.delete(V);G=_,Hr=k.smoke,P=k.glow,_.areas.forEach((V,q)=>{x[q]=V.light,d.uLight.value[q]=V.light*g[q];let tt=h.towns[q],ut=Math.max(2,Math.round(tt.b.length*[.28,.42,.56,.7,.86,.95,1][V.age])),ht=0;for(let bt=0;bt<Math.min(ut,tt.b.length);bt++)ht=Math.max(ht,Math.hypot(tt.b[bt][0]-tt.c[0],tt.b[bt][1]-tt.c[1])/100);d.uTown.value[q].z=ht+1.5,d.uTown.value[q].w=Be((V.age-1)/3,0,.8)}),d.uLight.value[13]=.7,h.ways.forEach((V,q)=>{let tt=_.areas[V.a],ut=_.areas[V.b];d.uWay.value[q].set(tt.rail&&ut.rail?1:0,tt.cars&&ut.cars?2:1,0,1)});for(let V=0;V<32;V++)d.uLink.value[V]=_.links[V]?1:0,d.uFlow.value[V]=_.flows[V]||0;Dt(),_e(),oi=2,Me()}let Ht=0;function Dt(){let _={};for(let S of zn.values())(_[S.m]=_[S.m]||[]).push(S);for(let S of li)(_[S.m]=_[S.m]||[]).push(S);mt.forEach(([S,U,k,z,Q])=>{G.links[S]&&(_[G.t<8?"pole":"pylon"]=_[G.t<8?"pole":"pylon"]||[]).push({x:U,y:k,z,s:G.t<8?1.5:1,a:Q,t0:-9,t1:0,A:Tt,B:Tt,t:13,seed:.5})}),["w0","w1","w2"].forEach(S=>{let{m:U,L:k}=qt[S];_[U]=_[U]||[]});for(let S in _){let U=qt[S],k=_[S],z=S==="tree1"?qt.w0.L:S==="tree2"?qt.w1.L:S==="pine"?qt.w2.L:null,Q=k.length+(z?z.length:0);if((!U||U.cap<Q)&&(U&&U.g&&ae(U),U=Ie(S,Math.ceil(Q*1.5)+8)),U.c=0,z)for(let Y of z)ue(U,ns[4*Y]/100,ns[4*Y+1]/100,ns[4*Y+2]/100-.03,1.25+.75*pt(Y,2),0,-9,0,Tt,Tt,13,pt(Y,3));for(let Y of k)ue(U,Y.x,Y.y,Y.z,Y.s,Y.a,Y.t0,Y.t1,Y.A,Y.B,Y.t,Y.seed),Ht=Math.max(Ht,Y.t0<1e8?Y.t0+1.2:-Y.t1,Y.t1+.6);B(U)}for(let S in qt){let U=qt[S];U.g&&!_[S]&&S!=="cloud"&&!U.dyn&&(U.c=0,B(U))}let b=0;for(let S of Ls.values()){if(b>=xt)break;Lt.array.set([S.x-S.s*0,S.y,S.z,S.s],b*4),Ut.array.set([Math.cos(S.a),Math.sin(S.a),S.t0,0],b*4),ft.array.set([S.age,S.zone,S.seed*255,S.t],b*4),b++}St.instanceCount=b,Lt.needsUpdate=Ut.needsUpdate=ft.needsUpdate=!0,b=0;let w=e?8:12;for(let S of Hr){let U=S.m?n.models[S.m].smoke||(S.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,S.r]];for(let k of U){let z=Math.cos(S.a||0),Q=Math.sin(S.a||0),Y=S.s||1,V=S.x+(k[0]*z-k[1]*Q)*Y,q=S.y+(k[0]*Q+k[1]*z)*Y,tt=S.z+k[2]*Y,ut=pt(b,9);for(let ht=0;ht<w&&b<H;ht++)gt.array.set([V,q,tt,k[3]*Y*1.7],b*4),ct.array.set([Math.min(1,S.p),S.d||0,ht/w,(S.i??13)+Math.min(.999,ut)],b*4),b++}}Rt.instanceCount=b,gt.needsUpdate=ct.needsUpdate=!0,b=0;for(let S of P){if(b>=jt)break;he.array.set(S,b*4),b++}At.instanceCount=b,he.needsUpdate=!0}let kt=(_,b)=>{let w=[0];for(let S=1;S<_.length;S++)w.push(w[S-1]+Math.hypot(_[S][0]-_[S-1][0],_[S][1]-_[S-1][1])/100);return{Q:_,L:w,len:w[w.length-1],z:b}},Jt=h.lanes.map(_=>kt(_)),le=h.port.map(_=>kt(_.p)),ve=h.ways.map(_=>kt(_.p,1)),Xt=(_,b,w=0)=>{let S=_.L;b=Be(b,0,_.len-.001);let U=0,k=S.length-1;for(;k-U>1;){let ut=U+k>>1;S[ut]<=b?U=ut:k=ut}let z=_.Q[U],Q=_.Q[U+1],Y=(b-S[U])/(S[U+1]-S[U]||1),V=Q[0]-z[0],q=Q[1]-z[1],tt=Math.hypot(V,q)||1;return[(z[0]+V*Y)/100-q/tt*w,(z[1]+q*Y)/100+V/tt*w,_.z?se(z[2],Q[2],Y)/100+.05:0,Math.atan2(q,V),z[3]]};function _e(){ot=[];let _=G.t,b=S=>nc(_,pt(S*7+_,3),G.green);Jt.forEach((S,U)=>{let k=Math.max(1,Math.round(S.len/(_<3?95:_<10?75:58)));for(let z=0;z<k;z++)ot.push({m:b(U*31+z),p:S,s:S.len*(z+pt(U,z))/k,v:(pt(U,z+50)<.5?1:-1)*(_<3?.9:1.35),k:1.15,o:.9,sea:1})}),le.forEach((S,U)=>{let k=h.towns[h.port[U].t].kai;ot.push({m:_>3&&(U%3===1||_>11&&(U%3===0||k.L<6))?"ferry":nc(_,pt(U*7+_,5),G.green),p:S,s:S.len*pt(U,8)*pt(U,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:k.a/1e3}),U%2===0&&ot.push({m:_<8?"sailship":"fishing",p:S,s:S.len*pt(U,18),v:.7,k:_<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),ve.forEach((S,U)=>{let k=h.ways[U],z=G.areas[k.a],Q=G.areas[k.b];if(z.rail&&Q.rail){let q=z.rail===1||Q.rail===1,tt=S.len>60?2:1;for(let ut=0;ut<tt;ut++)ot.push({m:q?"loco":"etrain",p:S,s:S.len*(ut+pt(U,4))/tt,v:(ut?-1:1)*(q?2.1:3.4),k:1.35,back:1,train:q?4:2,rail:1})}let Y=z.cars&&Q.cars,V=Math.round(S.len/(Y?7.5:17)*(e?.6:1));for(let q=0;q<V;q++){let tt=pt(U,q+30)<.5?1:-1;ot.push({m:Y?pt(U,q)<.25?"lorry":"car":"cart",p:S,s:S.len*pt(U,q+7),v:tt*(Y?2.2+pt(U,q+9):.42),k:Y?1.7:1.9,back:1,o:.78+(tt>0?-.12:.12),c:Zh[Math.floor(pt(U,q+2)*8)],road:1})}});let w={};for(let S of ot)w[S.m]=(w[S.m]||0)+(S.train&&S.m!=="etrain"?1:S.train||1),S.m==="loco"&&(w.wagon=(w.wagon||0)+S.train-1);for(let S in w)if(!qt["$"+S]||qt["$"+S].cap<w[S]){let U=qt[S],k=qt["$"+S];k&&ae(k);let z=Ie(S,w[S]+24,!0);z.dyn=!0,qt["$"+S]=z,U?qt[S]=U:delete qt[S]}}let Je=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],Fe=_=>(_.o||0)*(_.quay?Be((_.s-2)/6,0,1):1);function Oe(_){Zt=0,Ze&&Ze.clear();for(let w in qt)qt[w].dyn&&(qt[w].c=0);let b=Wt.d<150;for(let w of ot){let S=w.p.len,U=w.s0||0;if(w.rest>0?w.rest-=_:w.s+=w.v*_*(w.quay?Be(.16+w.s/5,0,1):1),w.back?(w.s>S&&(w.s=S,w.v=-Math.abs(w.v)),w.s<U&&(w.s=U,w.v=Math.abs(w.v),w.quay&&(w.rest=9+7*pt(w.p.Q.length,1)))):w.s=(w.s+S)%S,w.road&&!b)continue;let k=qt["$"+w.m];if(!k)continue;let z=w.v<0?-1:1,Q=w.sea&&!w.back?Be(Math.min(w.s,S-w.s)/6,0,1):1,Y=Xt(w.p,w.s,Fe(w)*(w.road?1:z));if(!(Y[4]&&w.road)){if(w.sea){let V=w.quay&&z>0&&w.s<4.2?-1:1,q=V*z,tt=Xt(w.p,w.s+q*1.2>0?w.s+q*1.2:w.s+1.2,Fe(w)*z),ut=w.s+q*1.2>0?Math.atan2(tt[1]-Y[1],tt[0]-Y[0]):Math.atan2(Y[1]-tt[1],Y[0]-tt[0]);w.quay&&w.s<1.4&&w.yaw!==void 0&&(ut=Math.cos(w.yaw-w.lie)<0?w.lie+Math.PI:w.lie),w.yaw=un(w.yaw??ut,ut,_*1.2),ue(k,Y[0],Y[1],0,w.k*Q,w.yaw,-9,0,Tt,Tt,13,pt(k.c,1));continue}if(ue(k,Y[0],Y[1],Y[2],w.road?w.k*se(1.5,1,ts(34,110,Wt.d)):w.k,Y[3]+(z<0?Math.PI:0),-9,0,w.c||Tt,Tt,13,.5),w.train){let V=qt["$"+(w.m==="loco"?"wagon":"etrain")],q=w.m==="loco"?.6:1.2;for(let tt=1;tt<w.train;tt++){let ut=Xt(w.p,w.s-z*tt*q*w.k,0);V&&ue(V,ut[0],ut[1],ut[2],w.k,ut[3]+(z<0?Math.PI:0)+(w.m==="etrain"?Math.PI:0),-9,0,w.m==="loco"?Je[tt%4]:Tt,Tt,13,.5)}}}}Cp(_),Op(),Bp(),kp(_),Lp(_),Ze&&Ze.flush();for(let w in qt)qt[w].dyn&&B(qt[w]);It.instanceCount=Zt,Nt.needsUpdate=!0}let un=(_,b,w)=>{let S=(b-_+Math.PI*3)%(Math.PI*2)-Math.PI;return _+S*Math.min(1,w)},Yt=[],_n="",we=[],wi="",on=1,zi=[],Ze=null,Ai=!1,Ae=new Float32Array(13).fill(-9),ln=()=>{Ai||!t.figure||(Ai=!0,t.figure("folk").then(_=>{Ze=rp(_,{mesh:m,own:A,small:e}),Me()}).catch(()=>{}))},Qe=(_,b)=>{let w="$"+_;if(qt[w])return qt[w];let S=qt[_],U=Ie(_,b,!0);return U.dyn=!0,qt[w]=U,S?qt[_]=S:delete qt[_],U},Ge=()=>Be(.6*Wt.d/40,.6,1.15);function je(_,b,w,S,U,k,z,Q=1){if(!Ze)return;let Y=nu(G?G.t:0),V=Math.cos(U),q=Math.sin(U),tt=.46*S;for(let ut=0;ut<3;ut++){let ht=ut?-.3*S:.18*S,bt=ut?ut===1?-tt:tt:0,Mt=_+ht*V-bt*q,wt=b+ht*q+bt*V;Ze.add(Y[ut],Mt,wt,w,S*(ut===1?.96:1),U+(k===Qi?(ut-1)*.18:0),k,z+ut*1.9),Q&&ne(Mt,wt,w,.24*S)}}function ci(){let _=[],b={};for(let[w,S]of zn){if(!(S.t1<0)||S.m==="blades"||S.m==="vanes"||S.m==="sails"||S.m==="wheel")continue;let U=rt.exec(w);if(!U||U[1]==="wo"&&!w.endsWith(".0")||U[1]==="ccs"||U[1][0]==="o"&&U[1]!=="oilst")continue;let k=U[1]+U[2];(b[k]=(b[k]||0)+1)>2||_.push({x:S.x,y:S.y,z:S.z,a:+U[2],k:w,tree:U[1]==="wo"||U[1]==="wet",n:_.length})}return _}let He=null,Ga=-1,is=[],uu=(_,b,w)=>{if(!He||He.w!==_||!w)return w;if(b<He.t1){let S=He.q;return[S[0],S[1],S[2],Math.atan2(E.position.y-S[1],E.position.x-S[0]),1,0,b<He.t0+1.5?Cs:Qi]}return _.phase!==void 0&&!_.stay&&(_.phase-=He.t1-He.t0),He=null,_.stay?w:su(_,b)||w};function Ap(_,b){let w=null,S=1;if(Wt.d>70)return w;for(let U of is){let[,k,z,Q,Y]=U,[V,q]=Fs.project(k,z,Q+Y*.5),tt=Y/2/(2*Math.tan(E.fov*Math.PI/360)/Ye*Math.hypot(E.position.x-k,E.position.y-z,E.position.z-Q)),ut=Math.max(Math.abs(_-V)/Math.max(15,tt*.7),Math.abs(b-q)/Math.max(20,tt*1.15));ut<S&&(S=ut,w=U)}return w}function fu(_){let b=d.uT.value,[w,S,U,k]=_;return He&&He.w!==w&&!He.w.stay&&He.w.phase!==void 0&&(He.w.phase-=Math.min(b,He.t1)-He.t0),He={w,q:[S,U,k],h:_[4],t0:b,t1:b+7},Me(),{a:Ga,m:w.m,ride:w.ride}}let Vn=null;function Tp(_,b=1){if(!(_>=0)){Vn&&!Vn.t1&&(Vn.t1=d.uT.value),Me();return}if(!G||Vn&&Vn.i===_&&!Vn.t1)return;let w=Yr(_,0),S=h.towns[_],U=S.b.slice(0,Rs(S,G.areas[_])),k=Math.cos(S.a/1e3),z=Math.sin(S.a/1e3),Q=Wa(_).slice(0,4),Y=[],V=[],q=[],tt=e?18:26,ut=(ht,bt,Mt,wt)=>ht.every(Ct=>Math.hypot(Ct[0]-bt,Ct[1]-Mt)>wt);for(let ht=0,bt=-3;bt<=4.4;bt+=.38)for(let Mt=-4.4;Mt<=4.4;Mt+=.38,ht++){let wt=w[0]+Mt+.2*(pt(ht,51)-.5),Ct=w[1]+bt+.2*(pt(ht,52)-.5),Vt=Math.hypot(wt-w[0],Ct-w[1]);if(Vt<1.05||Vt>4.6||!de(wt,Ct))continue;let $t=Vt+(bt<0?-1.1*bt:0),Qt=!0;for(let pe of U){let ze=wt-pe[0]/100,Se=Ct-pe[1]/100;if(Math.max(Math.abs(ze*k+Se*z),Math.abs(Se*k-ze*z))<1.24){Qt=!1;break}Math.abs(ze)<1.5&&Se>0&&Se<3.6&&($t+=(3.6-Se)*.7)}Qt&&ut(Q,wt,Ct,.55)&&Y.push([wt,Ct,$t])}if(Y.sort((ht,bt)=>ht[2]-bt[2]),b!==2)for(let[ht,bt]of Y){if(q.length>4)break;Math.hypot(ht-w[0],bt-w[1])>1.5&&bt>w[1]-.4&&ut(q,ht,bt,1.35)&&q.push([ht,bt,sr(ht,bt)])}for(let[ht,bt]of Y){if(V.length>=tt)break;if(!ut(V,ht,bt,.5)||!ut(q,ht,bt,.36))continue;let Mt=V.length,wt=Math.atan2(bt-w[1],ht-w[0]);V.push(Object.assign([ht,bt],iu(G.t,Mt+37*_,G.areas[_].age),{stay:!0,x:ht,y:bt,z:sr(ht,bt)+.03,a:wt+Math.PI,far:[ht+1.9*Math.cos(wt),bt+1.9*Math.sin(wt)],act:b===2?Qi:[Oa,Cs,Qi,Oa,Cs][Mt%5],late:.9*pt(Mt,53)}))}Vn={i:_,P:V,F:q,t0:d.uT.value},Me()}function Ep(_,b,w){if(!Vn)return;let S=Vn,U=S.t1?Be((_-S.t1)/1.8,0,1):0;if(U>=1){Vn=null;return}if(S.i!==w)return;for(let z of S.P){let Q=Be((_-S.t0-z.late)/1.7,0,1);if(Q<=0)continue;let Y=Ee?1:U?1-U:Q,V=Y<1&&Y>0,q=[se(z.far[0],z.x,Y),se(z.far[1],z.y,Y),z.z,z.a+(U?Math.PI:0),1,0,V?Js:z.act];q=uu(z,_,q);let tt=b*1.06*z.k*Be(Y*4,.2,1);is.push([z,q[0],q[1],q[2],tt]),Ze.add(z.m,q[0],q[1],q[2],tt,q[3],q[6],q[6]===Js?_*7+z.phase:q[6]===Oa?_*6+z.phase:_*4.4+z.phase,z.c,w),ne(q[0],q[1],q[2],.24*tt)}let k=b*1.12;S.F.forEach((z,Q)=>{let Y=(Ee?1:Be((_-S.t0-.12*Q)/.5,0,1))*(1-U);Y>0&&ue(Qe("dannebrog",10),z[0],z[1],z[2]-(1-Y)*2.8*k,k,.22*Math.sin(_*1.7+Q*1.3)+.1*Math.sin(_*4.1+Q),-9,0,Tt,Tt,13,.5)})}let uc=_=>{let b="st$"+_;if(qt[b])return qt[b];let w=qt[_],S=Ie(_,_==="puff"?140:60,!0);return S.dyn=!0,qt[b]=S,w?qt[_]=w:delete qt[_],S};function Rp(_,b,w,S){let U=Vn&&Vn.i===S&&!Vn.t1;if(on=Ee?U?0:1:on+((U?0:1)-on)*(1-Math.exp(-_*2.6)),!we.length)return;mp(we,_,is.filter(z=>z[5]===Js),z=>!!He&&He.w===z.who&&b<He.t1);let k=(1-ts(78,116,Wt.d))*on;if(!(k<.02))for(let z of we){let[Q,Y,V]=z.p,q=z.z+.045,tt=Math.cos(V),ut=Math.sin(V),ht=k*(Ee?1:z.big),bt=z.who||(z.who=Object.assign(iu(G.t,z.id,G.areas[S].age),{stay:!0,ride:z.k==="bikeb"?"bike":z.k})),Mt=w*bt.k*ht;if(z.k.includes("bike")){let Ct=z.k==="boxbike",Vt=Ct?.165:.09;Mt=w*(.95+.1*(bt.phase/9))*ht,ue(uc(z.k),Q,Y,q,Mt,V,-9,0,z.c,Tt,S,.5),Ze.add(bt.m,Q-tt*Vt*Mt,Y-ut*Vt*Mt,q,Mt,V,Qh,z.way*3.1/Mt,bt.c,S),ne(Q,Y,q-.02,-.27*Mt),is.push([bt,Q,Y,q+.1,Mt,Qh]),Ct&&Ze.add(z.id%2?"girl0":"boy3",Q+tt*.27*Mt,Y+ut*.27*Mt,q+.13*Mt,Mt*.6,V,ac,0,z.c,S);continue}let wt=z.size*ht;ue(uc(z.k),Q,Y,q,wt,V,-9,0,z.c,Tt,S,.5);for(let Ct of z.len>.8?[-.27,.27]:[0])ne(Q+tt*Ct*z.len,Y+ut*Ct*z.len,q-.02,-(z.len>.8?.3:.32)*ht);if(z.k==="cart"&&(Ze.add(bt.m,Q-tt*.062*wt,Y-ut*.062*wt,q+.093*wt,Mt*.96,V,ac,0,bt.c,S),is.push([bt,Q-tt*.062*wt,Y-ut*.062*wt,q+.06*wt,Mt,ac])),z.smoke&&Wt.d<72)for(let Ct=0;Ct<4;Ct++){let Vt=((Ee?.2:b*.8)+Ct/4+z.id*.37)%1,$t=z.len*.5+.015+Vt*(.06+.2*z.now),Qt=(z.k==="lorry"||z.k==="bus"?.4:.56)+.26*Vt;ue(uc("puff"),Q-tt*$t+.02*Math.sin(Vt*9+z.id),Y-ut*$t+.02*Math.cos(Vt*8+z.id),q+.05+.17*Vt,(.024+.04*Vt)*Math.min(1,(1-Vt)*2.4)*ht,0,-9,0,[Qt,Qt*.985,Qt*.96],Tt,S,.5)}}}function Cp(_){if(is.length=0,Ga=-1,Wt.d>150||(ln(),!Ze))return;let b=d.uT.value,w=-1,S=1e9;h.towns.forEach((V,q)=>{let tt=Math.hypot(Wt.x-V.c[0]/100,Wt.y-V.c[1]/100)/(V.R/100);tt<S&&(S=tt,w=q)});let U=G.areas[w],k=S<2.2?[w,U.age,G.t,Rs(h.towns[w],U),U.k.coal?1:0].join():"";k!==_n&&(_n=k,Yt=k?[...hp(h.towns[w],U,w,e,G.t,de,Ue),...jd(h.towns[w],U,w,G.t,pt,e)]:[]);{let V=k?Rs(h.towns[w],U):0,q=k?[w,V,G.t,U.ride||0].join():"";q!==wi&&(wi=q,we=q?dp(fp(h.towns[w],V,de),w,G.t,U.ride||0,e):[])}let z=Ge();if(Yt.length){let V=b<Ae[w];Ga=w;for(let q of Yt){let tt=uu(q,b,su(q,b));if(!tt)continue;let ut=z*q.k*Be(tt[4],.2,1);is.push([q,tt[0],tt[1],tt[2],ut,tt[6]]),Ze.add(q.m,tt[0],tt[1],tt[2],ut,tt[3],V?Oa:tt[6],V?b*7+q.phase:tt[6]===Js?tt[5]*9.6/z:b*(tt[6]===Cs?5:4)+q.phase,q.c,w),ne(tt[0],tt[1],tt[2],.24*ut)}}Ga=w,Rp(_,b,z,w),Ep(b,z,w);let Q=qr&&qr.filter(V=>V.site&&V.state==="work"),Y=0;for(let V of zi){if(Y>8)break;let q=zn.get(V.k);if(!q||q.t0<b||Q&&!Q.some(ht=>V.k.startsWith(ht.site))||Math.hypot(V.x-Wt.x,V.y-Wt.y)>Wt.d*.5)continue;Y++;let tt=pt(V.n,3)*6.28;V.tree||ue(Qe("crane",24),V.x+1.25*Math.cos(tt),V.y+1.25*Math.sin(tt),V.z,1.15,b*.22+tt,-9,0,Tt,Tt,13,.5);let ut=nu(G.t);for(let ht=0;ht<5;ht++){let bt=tt+.9+ht*1.13+.1*Math.sin(b*.3+ht*2.1),Mt=1.05+.28*pt(V.n*7+ht,4),wt=V.x+Mt*Math.cos(bt),Ct=V.y+Mt*Math.sin(bt);Ze.add(ut[(V.n+ht)%3],wt,Ct,V.z+.02,z*1.05,bt+Math.PI+.25*(pt(ht,V.n)-.5),V.tree||ht%3===2?ip:rc,b*(4.6+pt(ht,5))+ht*2.2),ne(wt,Ct,V.z+.02,.25*z)}}}let Pp={flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},mn=null;function Ip(_,b){if(_==="crew")return ln(),mn={P:[],crew:!0,big:1.18,w:1,x:Wt.x,y:Wt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Me(),!0;let w=(_==="wind"?b>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:Pp[_]||[[_]]).map(([z,Q=0,Y=0,V=0,q=1])=>({m:z,x:Q,y:Y,z:V,s:q}));if(w.some(z=>!n.models[z.m]))return mn=null,!1;let S=0,U=0;for(let z of w){let[Q,Y]=eu(n,s,z.m);S=Math.max(S,z.z+Q*z.s),U=Math.max(U,Math.hypot(z.x,z.y)+Y*z.s)}let k=new Map;for(let z of w)k.set(z.m,(k.get(z.m)||0)+1);for(let[z,Q]of k)if(!qt["h$"+z]){let Y=qt[z],V=Ie(z,Q+4,!0);V.dyn=!0,qt["h$"+z]=V,Y?qt[z]=Y:delete qt[z]}return mn={P:w,big:Math.max(S,U*1.25),w:S>U*3?1.45:1,x:Wt.x,y:Wt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Me(),!0}function Lp(_){let b=mn;if(!b)return;let w=d.uT.value,S=Ee?1:1-Math.exp(-_*26);b.k+=((b.on?1:0)-b.k)*(Ee?1:1-Math.exp(-_*15)),b.on&&(b.x=se(b.x,b.gx,S),b.y=se(b.y,b.gy,S));let U=.48*Math.hypot(E.position.x-b.x,E.position.y-b.y,E.position.z)/Ye,k=b.yaw+(Ee?0:.22*Math.sin(w*1.4)),z=(e?64:78)*b.w*U/b.big*Math.max(.001,b.k),Q=b.x,Y=b.y,V=.7+z*b.big*(Ee?.12:.12+.03*Math.sin(w*5)),q=U*(e?17:21)*b.k;if(b.to){b.p=Math.min(1,(b.p||0)+(Ee?1:_*3.2));let ht=b.p*b.p*(3-2*b.p);if(Q=se(Q,b.to.x,ht),Y=se(Y,b.to.y,ht),V=se(V,b.to.z,b.p*b.p),z=se(z,b.to.s,ht),q*=1-ht,b.p>=1){mn=null;return}}else if(!b.on&&b.k<.02&&b.end){mn=null;return}let tt=Math.cos(k),ut=Math.sin(k);for(let ht of b.P){let bt=qt["h$"+ht.m];bt&&bt.c<bt.cap&&ue(bt,Q+(ht.x*tt-ht.y*ut)*z,Y+(ht.x*ut+ht.y*tt)*z,V+ht.z*z,z*ht.s,k,-9,0,Tt,Tt,13,.5)}b.crew&&je(Q,Y,V,z*1.05,k,Cs,w*5,0),q>.05&&ue(Qe("ring",2),Q,Y,.95,q,0,-9,0,Tt,Tt,13,.5),ne(Q,Y,.7,z*b.big*.34)}let fc=null,Wr=0,nr=0,du=null,Xr="",dc=["",null],Va=null,qr=null,pu=_=>Array.from(_,b=>b?1:0).join("");function mu(_){let b=pu(_);return dc[0]!==b&&(dt(),fc=fc||yp(at,K,Z,s["nb.P"],s["nb.I"]),dc=[b,fc(_)]),dc[1]}function Np(_,b){if(!_){Wr=nr=0,Xr="",b&&(d.uReal.value=d.uOld.value=0),Me();return}let w=pu(_);if(w===Xr)return;let S=mu(_),U=!Xr||b;d.uRealG.value=[...Xr].some((k,z)=>k==="1"&&w[z]==="0")?1:0,Xr=w;for(let k=0;k<S.length;k++)X[2*k]=U?S[k]:X[2*k+1],X[2*k+1]=S[k];lt.needsUpdate=!0,d.uRealK.value=U?1:0,Wr=1,nr=_.every?.(k=>k)?0:1,b&&(d.uReal.value=1,d.uOld.value=nr),du=du||Ba("old").then(k=>{let z=p(k,Fn,!0);d.uOldT.value.dispose(),d.uOldT.value=z,Me()},()=>{}),Me()}let ir=_=>{let b=h.towns[_].c,w=cc[_],S=d.uFar.value;return[b[0]/100+w[0]*S,b[1]/100+w[1]*S,1+w[2]*S]},gu={},ss=_=>gu[_]=gu[_]||eu(n,s,_),pc=[],xu=_=>{if(pc[_]!==void 0)return pc[_];let b=h.towns[_],w=d.uTown.value[_].z-1.5,S=-1.2,U=-1;for(let k of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let z of[1]){let Q=0;for(let[Y,V]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])$r(b.c[0]/100+(w*Y+V)*Math.cos(k),b.c[1]/100+(w*Y+V)*Math.sin(k))===_&&(Q+=z);Q>U&&(U=Q,S=k)}return pc[_]=S},vu=new Map,sr=(_,b)=>{let w=Math.round(_*2)*2048+Math.round(b*2),S=vu.get(w);if(S===void 0){let U=s["dk.P"],k=_*32767/450,z=b*32767/450,Q=1e18,Y=0;for(let V=0;V<U.length;V+=3){let q=(U[V]-k)**2+(U[V+1]-z)**2;q<Q&&(Q=q,Y=V)}S=Q<(3*32767/450)**2?U[Y+2]*8/32767:0,vu.set(w,S)}return S},mc=[],gc={},Dp=[[1,.74,.24],[.72,.79,.9]],Up=[.24,.15,.07],Fp=_=>{if(gc[_]!==void 0)return gc[_];let b=h.towns[_],w=d.uTown.value[_].z-1.5,S=xu(_),U=-2.5,k=-1;for(let z of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(z-S),Math.cos(z-S)))<.75)continue;let Q=0;for(let[Y,V]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])$r(b.c[0]/100+cc[_][0]+(w*Y+V)*Math.cos(z),b.c[1]/100+cc[_][1]+(w*Y+V)*Math.sin(z))===_&&Q++;Q>k&&(k=Q,U=z)}return gc[_]=U};function Op(){if(!mc.length)return;let _=d.uT.value,b={},w=2*Math.tan(E.fov*Math.PI/360)/Ye,S=E.matrixWorld.elements,U=(e?1:1.4)*Be(d.uFar.value*1.6-.4,0,1);for(let k of mc){let z=xp[k.k];if(!z)continue;let Q=b[k.a]=(b[k.a]??-1)+1,Y=Fp(k.a),V=ir(k.a),q=(d.uTown.value[k.a].z-1.5)*V[2],tt=Math.hypot(E.position.x-V[0],E.position.y-V[1],E.position.z),ut=Math.max(1.05,(e?31:47)*w*tt/1.76),ht=q*1.06+.9*ut+.7*(1-d.uFar.value),bt=V[0]+ht*Math.cos(Y)-Q*1.45*ut*Math.sin(Y),Mt=V[1]+ht*Math.sin(Y)+Q*1.45*ut*Math.cos(Y),wt=0,Ct=0;for(let[Se,en=0,Ve=0,Le=0]of z){let tn=ss(Se);wt=Math.max(wt,Le+tn[0]),Ct=Math.max(Ct,Math.hypot(en,Ve)+tn[1])}let Vt=sr(bt,Mt),$t=Math.min(1.45/wt,.86/Ct),Qt=se(.55,.16,d.uFar.value)+(Ee?0:.3*Math.sin(_*.55+k.a)),pe=Math.cos(Qt),ze=Math.sin(Qt);ne(bt,Mt,Vt,.78*ut),ue(Qe("plinth",16),bt,Mt,Vt,ut,0,-9,0,Tt,Tt,13,.5);for(let[Se,en=0,Ve=0,Le=0]of z){let tn=bt+(en*pe-Ve*ze)*$t*ut,Ti=Mt+(en*ze+Ve*pe)*$t*ut,ur=Vt+(.31+Le*$t)*ut,wu=$t*ut/(Bt.has(Se)?1+d.uFar.value:1);if(ue(Qe(Se,60),tn,Ti,ur,wu,Qt,-9,0,Dp[k.first?0:1],Tt,77,.5),U>0)for(let sm of[-1,1])for(let rm of[-1,1]){let am=U*w*tt,om=.22*ut,Ac=Tc=>am*(sm*S[Tc]+rm*S[4+Tc])-om*S[8+Tc];ue(Qe(Se,60),tn+Ac(0),Ti+Ac(1),ur+Ac(2),wu,Qt,-9,0,Up,Tt,205,.5)}}}}function Bp(){if(!qr)return;ln();let _=d.uT.value,b={},w=2*Math.tan(E.fov*Math.PI/360)/Ye;for(let S of qr){if(S.state==="go"&&S.a!==S.b){let wt=(Va=Va||hu(h,kt))(S.a,S.b),Ct=Be(S.f,0,1)*wt.len,Vt=wt.L[wt.L.length-1];for(let Le of wt.L){if(Ct<=Le.p.len){Vt=Le;break}Ct-=Le.p.len}let $t=Xt(Vt.p,Vt.back?Vt.p.len-Ct:Ct,0),Qt=Vt.sea||$t[4],pe=Qt?G.t<3?"sailship":"steamship":S.kind===2?"lorry":S.kind===1?"loco":"cart",ze=w*Math.hypot(E.position.x-$t[0],E.position.y-$t[1],E.position.z),Se=Math.max(Qt?1:S.kind===1?1.35:1.8,(Qt?e?26:32:S.kind===1?e?17:22:e?25:32)*ze/(2*ss(pe)[1]));Qt||ne($t[0],$t[1],$t[2],ss(pe)[1]*Se*.95);let en=S.yaw=un(S.yaw??$t[3]+(Vt.back?Math.PI:0),$t[3]+(Vt.back?Math.PI:0),.14);ue(Qe(pe,40),$t[0],$t[1],Qt?0:$t[2],Se,en,-9,0,pe==="lorry"?Zh[6]:Tt,Tt,13,.5);let Ve=[$t[0],$t[1],(Qt?.55:.8)*ss(pe)[0]*Se+(Qt?0:$t[2])];if(pe==="loco"){let Le=Xt(Vt.p,(Vt.back?Vt.p.len-Ct:Ct)-(Vt.back?-1:1)*.66*Se,0);ue(Qe("wagon",80),Le[0],Le[1],Le[2],Se,en,-9,0,Je[S.id%2],Tt,13,.5),Ve=[Le[0],Le[1],Le[2]+.8*ss("wagon")[0]*Se]}je(Ve[0],Ve[1],Ve[2],(e?16:20)*ze,-1.45,Qi,_*4+S.id,0);continue}if(S.state==="work"&&S.site&&Wt.d<150&&zi.some(wt=>wt.k.startsWith(S.site)))continue;if(S.state==="work"&&!S.site&&Wt.d<150){let wt=Wa(S.a),Ct=b[S.a+"w"]=(b[S.a+"w"]??0)+1,Vt=wt[Math.min(wt.length-1,Ct+1)];je(Vt[0],Vt[1],Vt[2],Ge()*1.05,2.2,rc,_*4.8+S.id*2);continue}let U=h.towns[S.a],k=b[S.a]=(b[S.a]??-1)+1,z=xu(S.a)+Math.ceil(k/2)*.62*(k%2?-1:1),Q=d.uTown.value[S.a],Y=ir(S.a),V=(Q.z-1.5)*Y[2]+.6+k*.4,q=Y[0]+V*Math.cos(z),tt=Y[1]+V*Math.sin(z),ut=sr(q,tt),ht=w*Math.hypot(E.position.x-q,E.position.y-tt,E.position.z);if(S.state==="work"){let wt=ss("crane")[0],Ct=Math.max(1.3,(e?32:42)*ht/wt);ne(q,tt,ut,.34*Ct),ue(Qe("crane",40),q,tt,ut,Ct,_*.45+S.id*2,-9,0,Tt,Tt,13,.5)}let bt=Math.max(Ge(),(S.state==="work"?e?27:34:e?22:28)*ht),Mt=S.state==="work"?.8*bt:0;je(q+Mt,tt-Mt*.4,ut,bt,-1.45+(S.state==="work"?.9:0),S.state==="work"?rc:Qi,_*(S.state==="work"?4.8:4)+S.id*2)}}let Ha={};function Wa(_){let b=G&&G.areas[_],w=h.towns[_],S=b?Rs(w,b):4,U=S+"";if(Ha[_]&&Ha[_].key===U)return Ha[_].l;let k=w.c,z=w.b.slice(0,S).map(tt=>[tt[0]/100,tt[1]/100]),Q=[],Y=k[0]/100,V=k[1]/100;for(let tt=-7;tt<=5;tt+=.45)for(let ut=-7;ut<=7;ut+=.45){let ht=Y+ut,bt=V+tt,Mt=de(ht,bt)&&de(ht-.5,bt)&&de(ht+.5,bt)&&de(ht,bt-.4),wt=Math.hypot(ut,tt*1.15);if(Mt){for(let[Ct,Vt]of z){let $t=Math.abs(ht-Ct),Qt=bt-Vt;if(Math.max($t,Math.abs(Qt))<1.62){Mt=!1;break}$t<1.7&&Qt>0&&Qt<4.6&&(wt+=(4.6-Qt)*1.1)}Mt&&Q.push([wt,ht,bt])}}Q.sort((tt,ut)=>tt[0]-ut[0]);let q=[];for(let[,tt,ut]of Q)if(q.every(ht=>Math.hypot(ht[0]-tt,ht[1]-ut)>1.15)&&q.push([tt,ut,sr(tt,ut)+.03]),q.length>5)break;return q.length||q.push([Y,V,k[2]/100]),Ha[_]={key:U,l:q},q}let Yr=(_,b)=>{let w=Wa(_);return w[Math.min(w.length-1,b)]},rr=new Map,Xa=[],zp=(_,b,w)=>{let S=(Va=Va||hu(h,kt))(_,b),U=Be(w,0,1)*S.len,k=S.L[S.L.length-1];for(let Q of S.L){if(U<=Q.p.len){k=Q;break}U-=Q.p.len}let z=Xt(k.p,k.back?k.p.len-U:U,0);return{q:z,yaw:z[3]+(k.back?Math.PI:0),wet:k.sea||z[4]}};function kp(_){if(!Xa.length)return;let b=d.uT.value,w=2*Math.tan(E.fov*Math.PI/360)/Ye,S=d.uFar.value;for(let U of Xa){let k=rr.get(U.id);(!k||k.P!==U.P)&&(k&&k.gone(),k=ap(U.P,{mesh:m,own:A,scene:C}),k.ready(),rr.set(U.id,k));let z=(e?58:80)*(U.big||1),Q,Y,V,q,tt,ut=!1,ht=!1,bt=(Mt,wt,Ct)=>Math.max(1.22,z*se(1,1.15,S)*w*Math.hypot(E.position.x-Mt,E.position.y-wt,E.position.z-Ct));if(U.b!==void 0&&U.b!==U.a){let Mt=zp(U.a,U.b,U.f);[Q,Y,V]=Mt.q,ut=!!Mt.wet,q=Mt.yaw,ht=!0,tt=bt(Q,Y,V);let wt=Yr(U.a,U.k||0),Ct=Yr(U.b,U.k||0),Vt=Be(U.f*14,0,1),$t=Be((1-U.f)*14,0,1);if(Vt<1&&(Q=se(wt[0],Q,Vt),Y=se(wt[1],Y,Vt),V=se(wt[2],V,Vt)),$t<1&&(Q=se(Ct[0],Q,$t),Y=se(Ct[1],Y,$t),V=se(Ct[2],V,$t)),ut){let Qt=G.t<3?"sailship":G.t<10?"steamship":"ferry",pe=Math.max(1.2,tt*.95/ss(Qt)[0]);ue(Qe(Qt,40),Q,Y,0,pe,q,-9,0,Tt,Tt,13,.5),V=.42*ss(Qt)[0]*pe}}else{let Mt=Yr(U.a,U.k||0),wt=[-2.15,-2.75,-1.55,2.7][U.k||0],Ct=ir(U.a),Vt=(d.uTown.value[U.a].z-1.5)*Ct[2];tt=bt(Mt[0],Mt[1],Mt[2]);let $t=Ct[0]+(Vt+.35*tt)*Math.cos(wt),Qt=Ct[1]+(Vt+.35*tt)*Math.sin(wt);Q=se(Mt[0],$t,S),Y=se(Mt[1],Qt,S),V=se(Mt[2],sr($t,Qt),S),q=Math.atan2(E.position.y-Y,E.position.x-Q)+(U.turn||0)}if(k.yaw=k.yaw===void 0||Ee?q:un(k.yaw,q,_*(ht?4:6)),U.P.walk=ht&&!ut?7.5:0,U.P.run(_,Ee),U.light&&U.light(U.a),k.at=[Q,Y,V,tt],k.show(Q,Y,V,tt,k.yaw,U.a,Ee),ut||ne(Q,Y,V,.3*tt),U.ring){let Mt=.42*tt;ue(Qe("ring",6),Q,Y,V+.03,Mt*(1+.05*Math.sin(b*3)),0,-9,0,Tt,Tt,13,.5)}}}function Gp(_){Xa=_||[];let b=new Set(Xa.map(w=>w.id));for(let[w,S]of rr)b.has(w)||(S.gone(),rr.delete(w));Me()}function _u(_,b){let w=null,S=1;for(let[U,k]of rr){if(!k.at)continue;let[z,Q,Y,V]=k.at,[q,tt]=Fs.project(z,Q,Y+V*.5),ut=V/2/(2*Math.tan(E.fov*Math.PI/360)/Ye*Math.hypot(E.position.x-z,E.position.y-Q,E.position.z-Y)),ht=Math.max(Math.abs(_-q)/Math.max(18,ut*.62),Math.abs(b-tt)/Math.max(24,ut*1.1));ht<S&&(S=ht,w=U)}return w}let Kr=-1,ar=0,xc=0;function Vp(_){let b=new Float32Array(N*D),w=[-190,-172,200,205];for(let U of h.areas[_])for(let k=0;k<D;k++){let z=w[3]-(k+.5)/D*377,Q=[];for(let Y=0,V=U.length/2,q=V-1;Y<V;q=Y++){let tt=U[2*q+1]/10,ut=U[2*Y+1]/10;tt>z!=ut>z&&Q.push((U[2*q]+(U[2*Y]-U[2*q])*(z-tt)/(ut-tt))/10)}Q.sort((Y,V)=>Y-V);for(let Y=0;Y+1<Q.length;Y+=2){let V=(Q[Y]+190)/390*N,q=(Q[Y+1]+190)/390*N;for(let tt=Math.max(0,Math.floor(V));tt<=Math.min(N-1,Math.floor(q));tt++)b[k*N+tt]=Math.max(b[k*N+tt],Math.min(tt+1,q)-Math.max(tt,V))}}let S=new Float32Array(N*D);for(let U=0;U<2;U++){for(let k=0;k<D;k++)for(let z=0;z<N;z++){let Q=k*N+z;S[Q]=(b[k*N+Math.max(0,z-1)]+b[Q]*2+b[k*N+Math.min(N-1,z+1)])/4}for(let k=0;k<D;k++)for(let z=0;z<N;z++){let Q=k*N+z;b[Q]=(S[Math.max(0,k-1)*N+z]+S[Q]*2+S[Math.min(D-1,k+1)*N+z])/4}}for(let U=0;U<b.length;U++)O[U]=b[U]*255;W.needsUpdate=!0}let $r=(_,b)=>{_*=10,b*=10;for(let w=0;w<13;w++)for(let S of h.areas[w]){let U=!1;for(let k=0,z=S.length/2,Q=z-1;k<z;Q=k++)S[2*k+1]>b!=S[2*Q+1]>b&&_<(S[2*Q]-S[2*k])*(b-S[2*k+1])/(S[2*Q+1]-S[2*k+1])+S[2*k]&&(U=!U);if(U)return w}return-1};function Hp(_,b,w,S=9){let U=$r(_,b);if(U>=0&&(!w||w[U]))return U;let k=-1,z=S*10;_*=10,b*=10;for(let Q=0;Q<13;Q++)if(!(w&&!w[Q])){for(let Y of h.areas[Q])for(let V=0;V<Y.length;V+=4){let q=Math.hypot(Y[V]-_,Y[V+1]-b);q<z&&(z=q,k=Q)}for(let Y of h.towns[Q].s.O){let V=Math.hypot(Y[0]/10-_,Y[1]/10-b)*.8;V<z&&(z=V,k=Q)}}return k>=0?k:U}let kn=2,Ye=2,We={l:0,r:0,t:0,b:0},or=[0,0],Wp=[...h.areas.flatMap(_=>_.flatMap(b=>{let w=[];for(let S=0;S<b.length;S+=16)w.push([b[S]/10,b[S+1]/10]);return w})),[d.uFrame.value.x,d.uFrame.value.y],[d.uFrame.value.x,d.uFrame.value.w],[d.uFrame.value.z,d.uFrame.value.y],[d.uFrame.value.z,d.uFrame.value.w]],yu="",vc=null;function _c(){let _=[kn,Ye,We.l,We.r,We.t,We.b].join();if(_===yu)return{...vc};let b=Math.max(120,kn-We.l-We.r)*.965,w=Math.max(120,Ye-We.t-We.b)*.955,S=53,U=Ye/(2*Math.tan(E.fov*Math.PI/360)),k=Math.sin(S*Math.PI/180),z=Math.cos(S*Math.PI/180),Q=-13,Y=14,V=700;for(let q=0;q<14;q++){let tt=9,ut=-9,ht=9,bt=-9;for(let[Mt,wt]of Wp){let Ct=V+z*(wt-Y),Vt=(Mt-Q)/Ct,$t=k*(wt-Y)/Ct;tt=Math.min(tt,Vt),ut=Math.max(ut,Vt),ht=Math.min(ht,$t),bt=Math.max(bt,$t)}Q+=(tt+ut)/2*V,Y+=(ht+bt)/2*V/k,V*=Math.max((ut-tt)*U/b,(bt-ht)*U/w)}return yu=_,vc={x:Q,y:Y,d:V,az:0,el:S},{...vc}}let Wt={x:-13,y:14,d:800,az:0,el:53},ee={...Wt},Xp=null,lr=_=>_<45?se(26,33,ts(22,45,_)):se(33,53,ts(45,330,_));function qp(_){let b=_.flatMap(q=>Array.isArray(q)?[q]:h.areas[q].flatMap(tt=>{let ut=[];for(let ht=0;ht<tt.length;ht+=16)ut.push([tt[ht]/10,tt[ht+1]/10]);return ut})),w=Math.max(120,kn-We.l-We.r)*.94,S=Math.max(120,Ye-We.t-We.b)*.9,U=Ye/(2*Math.tan(E.fov*Math.PI/360)),k=0,z=0,Q=300,Y=50;for(let[q,tt]of b)k+=q/b.length,z+=tt/b.length;for(let q=0;q<14;q++){Y=lr(Q);let tt=Math.sin(Y*Math.PI/180),ut=Math.cos(Y*Math.PI/180),ht=9,bt=-9,Mt=9,wt=-9;for(let[Ct,Vt]of b){let $t=Math.max(20,Q+ut*(Vt-z)),Qt=(Ct-k)/$t,pe=tt*(Vt-z)/$t;ht=Math.min(ht,Qt),bt=Math.max(bt,Qt),Mt=Math.min(Mt,pe),wt=Math.max(wt,pe)}k+=(ht+bt)/2*Q,z+=(Mt+wt)/2*Q/tt,Q*=Math.max((bt-ht)*U/w,(wt-Mt)*U/S)}let V=_c();return Q>V.d*.96?V:{x:k,y:z,d:Math.max(60,Q),az:0,el:Y}}let qa=0,Ns=0,rs=!1,Mu=_=>{rs=!1,Object.assign(ee,_c()),_&&Object.assign(Wt,ee),Kr=-1,ar=0,Me()};function Yp(_,b=1,w=!1,S){rs=!1;let U=h.towns[_],k=Math.max(120,kn-We.l-We.r),z=Math.max(120,Ye-We.t-We.b),Q=Math.tan(E.fov*Math.PI/360),Y=Math.max(U.R/100,7)+4,V=Math.max(2.15*Y*Ye/(2*Q)/k,2*Y*.62*Ye/(2*Q)/z)*b;Object.assign(ee,{x:U.c[0]/100,y:U.c[1]/100,d:V,az:0,el:lr(V)-3},S),w&&Object.assign(Wt,ee),Me()}function Ya(){let _=_c();ee.d=Be(ee.d,16,_.d*1.12);let b=1-Be(ee.d/_.d,0,1);ee.x=Be(ee.x,se(_.x,-185,b**.6),se(_.x,185,b**.6)),ee.y=Be(ee.y,se(_.y,-165,b**.6),se(_.y,195,b**.6))}function Kp(){let _=Wt.az*Math.PI/180,b=Wt.el*Math.PI/180,w=Wt.x-Math.sin(_)*Math.cos(b)*Wt.d,S=Wt.y-Math.cos(_)*Math.cos(b)*Wt.d,U=Math.sin(b)*Wt.d+1;E.position.set(w,S,U),E.up.set(0,0,1),E.lookAt(Wt.x,Wt.y,1),E.near=Math.max(.5,Wt.d*.06),E.far=Wt.d*9+500,d.uNear.value=E.near,E.aspect=kn/Ye,E.setViewOffset(kn,Ye,or[0],or[1],kn,Ye),E.updateProjectionMatrix(),E.updateMatrixWorld(),E.matrixWorldInverse.copy(E.matrixWorld).invert(),d.uVP.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),d.uEye.value.copy(E.position),d.uFog.value.set(Wt.d*1.25+20,Wt.d*4.2+260);let k=E.matrixWorld.elements;d.uRight.value.set(k[0],k[1],k[2]),d.uUp.value.set(k[4],k[5],k[6])}let Ka=new it;function as(_,b,w=.62){Ka.set(_/kn*2-1,1-b/Ye*2,.5).unproject(E).sub(E.position);let S=(w-E.position.z)/Ka.z;return S>0?[E.position.x+Ka.x*S,E.position.y+Ka.y*S]:null}let hi=new Map,os=0,$p=null,Ds=!1,$a=_=>{let b=i.getBoundingClientRect();return[_.clientX-b.left,_.clientY-b.top]},Zp=_=>{Ds&&(i.setPointerCapture?.(_.pointerId),hi.set(_.pointerId,$a(_)),os=0,$p=null,Xp=null,Ns=0,i.classList.add("drag"))},Jp=_=>{let b=$a(_);if(!hi.has(_.pointerId)){if(_.pointerType==="mouse"&&t.onHover){let S=as(...b);t.onHover(S?$r(...S):-1,...b)}return}let w=hi.get(_.pointerId);if(hi.size===1){let S=b[0]-w[0],U=b[1]-w[1];if(os+=Math.abs(S)+Math.abs(U),os<5&&_.pointerType!=="mouse")return;if(_.buttons&2||_.shiftKey)ee.az=Be(ee.az+S*.25,-70,70),ee.el=Be(ee.el+U*.18,22,74),Wt.az=ee.az,Wt.el=ee.el;else{let k=as(...w),z=as(...b);k&&z&&(ee.x+=k[0]-z[0],ee.y+=k[1]-z[1],Ya(),Wt.x=ee.x,Wt.y=ee.y)}hi.set(_.pointerId,b)}else if(hi.size===2){let S=[...hi].find(([tt])=>tt!==_.pointerId)[1],U=Math.hypot(b[0]-S[0],b[1]-S[1]),k=Math.hypot(w[0]-S[0],w[1]-S[1])||1,z=Math.atan2(b[1]-S[1],b[0]-S[0]),Q=Math.atan2(w[1]-S[1],w[0]-S[0]);os+=9;let Y=[(b[0]+S[0])/2,(b[1]+S[1])/2],V=as(...Y);yc(k/U,V,!0);let q=(z-Q)*180/Math.PI;q>180&&(q-=360),q<-180&&(q+=360),ee.az=Be(ee.az+q*.8,-70,70),Wt.az=ee.az,hi.set(_.pointerId,b)}os>=5&&(rs=!0),Me()};function yc(_,b,w){let S=ee.d;ee.d*=_,Ya();let U=1-ee.d/S;b&&U>0&&(ee.x+=(b[0]-ee.x)*U,ee.y+=(b[1]-ee.y)*U),Ya(),Math.abs(ee.az)<71&&(ee.el=lr(ee.d)),w&&Object.assign(Wt,ee),rs=!0,Me()}let Qp=_=>{if(!hi.has(_.pointerId))return;let b=$a(_);if(hi.delete(_.pointerId),i.classList.remove("drag"),os<6&&Ds&&t.onHero){let w=_u(...b);if(w){t.onHero(w);return}}if(os<6&&Ds&&t.onFolk){let w=Ap(...b);if(w){t.onFolk(fu(w));return}}if(os<6&&Ds&&t.onPick){let w=as(...b);if(w){let S=-1,U=1e9;h.towns.forEach((k,z)=>{let Q=ir(z),Y=Math.hypot(w[0]-Q[0],w[1]-Q[1]-1)/(k.R/100);Y<U&&(U=Y,S=z)}),t.onPick(U<1.15?S:$r(...w),...b)}}},jp=_=>{Ds&&(_.preventDefault(),yc(Math.exp(Be(_.deltaY,-120,120)*(_.ctrlKey?.006:.0016)),as(...$a(_))))};i.addEventListener("pointerdown",Zp),i.addEventListener("pointermove",Jp),i.addEventListener("pointerup",Qp),i.addEventListener("pointercancel",_=>{hi.delete(_.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",jp,{passive:!1}),i.addEventListener("contextmenu",_=>Ds&&_.preventDefault());let ui=1,Za=0,ls=0,cr=0,Mc=0,Ja=!0,Ee=!!t.still,cs=t.night?1:0,Us=cs,hr=null,Qa=!1,Sc=1,Su=1,ja=(_,b,w,S)=>S.set(se(_[0],b[0],w),se(_[1],b[1],w),se(_[2],b[2],w));function tm(){let _=cs;if(hr){let b=(d.uT.value-hr.t)/hr.d;if(b>=1)hr=null;else{let w=ts(.18,.42,b)*(1-ts(.66,.92,b));_=cs<.5?w*.92:1-w}}if(d.uMix.value=_,ja(es.sunC,lc.sunC,ts(0,.8,_),d.uSunC.value),ja(es.sky,lc.sky,_,d.uSkyC.value),ja(es.gnd,lc.gnd,_,d.uGndC.value),ja(es.haze,lc.haze,_,d.uHaze.value),_>.02&&_<.98){let b=Math.sin(_*Math.PI);d.uSunC.value.multiply(new it(1+.1*b,1-.18*b,1-.42*b)),d.uHaze.value.multiply(new it(1+.3*b,1-.02*b,1-.18*b))}}let hs=zr,us=zr,fs=null,to=!1;function em(_){if(fs){let tt=(d.uT.value-fs.t)/fs.d;us=tt<1?ou((.36+tt)%1,to):zr,tt>=1&&(fs=null)}if(hs!==us){let tt=Ee?1:1-Math.exp(-_*(fs?9:2.2)),ut=0;hs=hs.map((ht,bt)=>{let Mt=us[bt]-ht;return ut=Math.max(ut,Math.abs(Mt)),ht+Mt*tt}),(ut<.002||Ee)&&(hs=us)}let[b,w,S,U,k,z,Q,Y]=hs;if(d.uYa.value.set(b,w,S,U),d.uYb.value.set(k,Y),U>0){let tt=1-d.uMix.value;d.uSunC.value.multiply(new it(1-.13*U,1-.07*U,1+.03*U)),d.uGndC.value.multiplyScalar(1+.75*U),d.uSkyC.value.multiply(new it(1-.06*U*tt,1-.02*U*tt,1+.03*U*tt))}let V=Q*.3*Be((95-Wt.d)/40,0,1),q=Ee?0:Math.max(z*(Wt.d>200?.7:1),V);ri.visible=q>.01,q>.01&&(d.uFk.value.set(q,z>=V?0:1),d.uFl.value.set(Wt.x,Wt.y,0,Be(Wt.d*1.35,16,470)))}function bu(_){Ns&&(qa+=(Ns-qa)*(1-Math.exp(-_*2.2)),Math.abs(Math.log(ee.d/Wt.d))<.012&&Math.hypot(ee.x-Wt.x,ee.y-Wt.y)<Wt.d*.01&&(Ns=0)),d.uT.value+=_;let b=d.uT.value,w=1-Math.exp(-_*(Ns?qa:4.2));Ee&&(Object.assign(Wt,ee),cs=Us);let S=Ns?.42*Math.hypot(ee.x-Wt.x,ee.y-Wt.y):0;Wt.d*=Math.exp(Math.log((ee.d+S)/Wt.d)*w),Wt.x=se(Wt.x,ee.x,w),Wt.y=se(Wt.y,ee.y,w),Wt.az=se(Wt.az,ee.az,w),Wt.el=se(Wt.el,S>1?lr(ee.d+S):ee.el,w);{let U=Ee?1:w,k=(We.r-We.l)/2,z=(We.b-We.t)/2;or=[se(or[0],k,U),se(or[1],z,U)]}cs=Math.abs(Us-cs)<.004?Us:se(cs,Us,1-Math.exp(-_*3)),d.uSel.value=se(d.uSel.value,ar,Ee?1:1-Math.exp(-_*7)),d.uPaint.value=se(d.uPaint.value,xc,Ee?1:1-Math.exp(-_*11)),d.uPaint.value<.004&&!xc&&(d.uPaint.value=0),wc.step(_,Ee),d.uReal.value=se(d.uReal.value,wc.on?0:Wr,Ee?1:1-Math.exp(-_*2.4)),d.uReal.value<.004&&!Wr&&(d.uReal.value=0),d.uOld.value=se(d.uOld.value,nr,Ee?1:1-Math.exp(-_*(Wr&&!nr?.7:2.4))),d.uOld.value<.004&&!nr&&(d.uOld.value=0),d.uRealK.value=Ee?1:Math.min(1,d.uRealK.value+_/1.7),tm(),em(_),Sc=se(Sc,Su,1-Math.exp(-_*3)),d.uGo.value+=_*(Sc-1);for(let U=0;U<13;U++)if(g[U]!==v[U]){let k=v[U];g[U]=Ee||Math.abs(g[U]-k)<.01?k:se(g[U],k,1-Math.exp(-_*9)),d.uLight.value[U]=x[U]*g[U]}if(hc.forEach((U,k)=>{let z=(U[0]+b*.42*(1+.2*k%3)+230)%470-230;Is.P.array[k*4]=z,d.uCloud.value[k].set(z,U[1],U[2]*1.05,d.uCl.value*(1-d.uMix.value*.6))}),Is.P.needsUpdate=!0,d.uFar.value=.95*ts(150,460,Wt.d),d.uCl.value=ts(170,420,Wt.d)*(G&&G.clouds===0?0:.93),Is.m.visible=d.uCl.value>.01,G&&Oe(Ee?0:_),Kp(),b<Ht&&!Ee)!oi&&(b*30|0)%4===0&&(oi=1),b-za>.35&&(oi=2);else if(Ht&&b>=Ht){Ht=0,oi=2;let U=li.length;li=[],U&&Dt()}ka(),l.render(C,E),t.onFrame&&t.onFrame(Fs)}function ki(_){if(Za=0,Qa||!Ja)return;let b=ls?Math.min(.05,(_-ls)/1e3):.016;if(ls&&!Ee){let w=_-ls;if(w>27?cr++:w<20&&Mc++,cr+Mc>=50){let S=Math.min(devicePixelRatio||1,2);cr>24&&ui>.8?(ui=Math.max(.8,ui*.84),l.setPixelRatio(ui),l.setSize(kn,Ye,!1)):cr>24&&w>90&&(ki.bad=(ki.bad||0)+1)>1?(Ee=!0,hr=null,t.onSlow&&t.onSlow()):cr<3&&ui<S&&!ki.max&&(ui=Math.min(S,ui*1.12),l.setPixelRatio(ui),l.setSize(kn,Ye,!1),ki.n=(ki.n||0)+1,ki.n>4&&(ki.max=1)),cr=Mc=0}}ls=_,bu(Ee?0:b),Ee||(Za=requestAnimationFrame(ki))}function Me(){!Za&&Ja&&!Qa&&!nm&&(Za=requestAnimationFrame(ki))}let nm=!!t.manual,bc=()=>{let _=i.getBoundingClientRect();kn=Math.max(2,Math.round(_.width)),Ye=Math.max(2,Math.round(_.height)),l.setPixelRatio(ui),l.setSize(kn,Ye,!1),Me()};ui=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),bc(),new ResizeObserver(()=>{bc(),Ya()}).observe(i),document.addEventListener("visibilitychange",()=>{Ja=!document.hidden,ls=0,Ja&&Me()}),i.addEventListener("webglcontextlost",_=>{_.preventDefault(),Qa=!0,t.onLost&&t.onLost()});let Gi=new it,wc=bp({R:l,U:d,cam:E,picture:Ba,texture:_=>p(_,Fn,!0),meshes:Ft,ask:Me}),im=()=>G?G.t>9?8:G.t>4?5:0:0,Fs={map:h,set:Ot,home:Mu,visit:Yp,zoom:yc,cur:Wt,goal:ee,info:()=>l.info.render,get strayed(){return rs},get ratio(){return ui},size:bc,pad(_,b){We={...We,..._},b&&(or=[(We.r-We.l)/2,(We.b-We.t)/2]),Me()},free(_){Ds=_,i.style.touchAction=_?"none":""},still(_){Ee=_,ls=0,Me()},stop(_){Qa=_,ls=0,_||Me()},round(_,b){to=!!b,fs=_&&!Ee?{t:d.uT.value,d:_}:null,fs||(us=zr),Me()},season(_,b,w){fs=null,to=!!w,us=ou(_,to),b&&(hs=us),(hs!==us||b)&&Me()},get year(){return hs},rise:wc,hour(_){Su=_?_.wind:1;for(let b=0;b<13;b++)v[b]=_&&_.lit?_.lit[b]:1;_&&(Us=_.dark),Me()},night(_,b){Us=_?1:0,b&&(cs=Us),Me()},swing(_){hr=_&&!Ee?{t:d.uT.value,d:_}:null},select(_){_>=0?(_!==Kr&&Vp(_),ar=1):ar=0,Kr=_,Me()},clouds(_){d.uCl.value=_},paint(_){_&&(dt(),d.uLev.value.set(_),d.uHov.value=-1),xc=_?1:0,Me()},hover(_){d.uHov.value=_,Me()},at(_,b,w,S){let U=as(_,b);return U?{a:Hp(U[0],U[1],w,S),x:U[0],y:U[1]}:{a:-1}},hold:Ip,holdAt(_,b){if(!mn)return;let w=as(_,b);mn.on=!!w,w&&(mn.gx=w[0],mn.gy=w[1],mn.new&&(mn.x=w[0],mn.y=w[1],mn.new=!1)),Me()},letGo(_,b){if(!mn)return;if(mn.end=!0,_===void 0||_<0){mn.on=!1,Me();return}let w=null;if(b){for(let[U,k]of zn)if(U.startsWith(b)&&k.t1<0&&(w=k,!mn.first))break}let S=ir(_);mn.to=w?{x:w.x,y:w.y,z:w.z,s:w.s}:{x:S[0],y:S[1],z:1,s:.4},Me()},heroes:Gp,heroAt(_){let b=rr.get(_);if(!b||!b.at)return null;let[w,S,U,k]=b.at,z=Fs.project(w,S,U),Q=Fs.project(w,S,U+k);return[Q[0],Q[1],z[1]-Q[1],w,S,U,k]},hit:_u,street(_,b=!1,w=0,S){rs=!1,w=w||Be(28*Ye/844,17,31);let U=Yr(_,0);Object.assign(ee,{x:U[0],y:U[1]+1.4,d:w,az:0,el:lr(w)+im()},S),b&&Object.assign(Wt,ee),Kr=-1,ar=0,Me()},spots:Wa,glide(_){qa=0,Ns=_},look(_,b,w,S){rs=!1,Object.assign(ee,{x:_,y:b,d:w,az:0,el:lr(w)},S),Me()},find(_){let b=null;for(let[w,S]of zn)if(w.startsWith(_)&&S.m!=="blades"&&S.m!=="vanes"&&S.m!=="sails"&&S.m!=="wheel"&&(!b||S.t1<0)&&(b=S,S.t1<0))break;return b&&[b.x,b.y,b.z]},realm:Np,prepare:_=>{mu(_)},crews(_){qr=_,_||Me()},marks(_){mc=_||[],Me()},frame(_,b){rs=!1,Object.assign(ee,qp(_)),b&&Object.assign(Wt,ee),Kr=-1,ar=0,Me()},folkAt(){if(!He||d.uT.value>He.t1)return null;let _=He.q;return Fs.project(_[0],_[1],_[2]+He.h*1.12)},get near(){return is},askFolk:fu,feast:Tp,cheer(_,b=5){Ae[_]=d.uT.value+b,Me()},get folk(){return Yt.length},get crowd(){return Ze},get works(){return zi.length},town(_,b){let w=ir(_),S=G?G.areas[_].age:0;return b?Gi.set(w[0],w[1]-3.4-d.uFar.value*(d.uTown.value[_].z-1.5)*.9,.4):Gi.set(w[0],w[1]+2.2+d.uFar.value*(d.uTown.value[_].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][S]*(1+d.uFar.value)),Gi.project(E),[(Gi.x*.5+.5)*kn,(.5-Gi.y*.5)*Ye,Gi.z<1]},project(_,b,w){return Gi.set(_,b,w).project(E),[(Gi.x*.5+.5)*kn,(.5-Gi.y*.5)*Ye]},step(_,b=1){for(let w=0;w<b;w++)bu(_)},get puffs(){return Rt.instanceCount},smS:gt,smQ:ct,renderer:l,U:d};return Mu(!0),Fs}export{ub as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
