var ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mc=0,No=1,wc=2;var Us=1,Sc=2,ts=3,ii=0,ze=1,sn=2,yi=0,es=1,Uo=2,Lo=3,Oo=4,la=5;var Mi=100,Ec=101,bc=102,Cc=103,Bc=104,Tc=200,Ls=201,Rc=202,Ic=203,ko=204,ns=205,Dc=206,Pc=207,Fc=208,Nc=209,Uc=210,Lc=211,Oc=212,kc=213,Gc=214,Rr=0,Ir=1,Dr=2,Vi=3,Pr=4,Fr=5,Nr=6,Ur=7,Go=0,Hc=1,Vc=2,En=0,Ho=1,Vo=2,Qo=3,zo=4,Wo=5,Os=6,Jo=7;var Yo=300,wi=301,is=302,ca=303,ha=304,Lr=1e3,Sn=1001,Or=1002,ve=1003,Qc=1004;var ks=1005;var Te=1006,ua=1007;var On=1008;var We=1009,Xo=1010,Zo=1011,si=1012,da=1013,xn=1014,rn=1015,_n=1016,fa=1017,pa=1018,Si=1020,qo=35902,Ko=35899,jo=1021,$o=1022,an=1023,Un=1026,kn=1027,Gs=1028,ma=1029,ri=1030,ga=1031;var Aa=1033,Hs=33776,Vs=33777,Qs=33778,zs=33779,xa=35840,_a=35841,va=35842,ya=35843,Ma=36196,wa=37492,Sa=37496,Ea=37488,ba=37489,Ws=37490,Ca=37491,Ba=37808,Ta=37809,Ra=37810,Ia=37811,Da=37812,Pa=37813,Fa=37814,Na=37815,Ua=37816,La=37817,Oa=37818,ka=37819,Ga=37820,Ha=37821,Va=36492,Qa=36494,za=36495,Wa=36283,Ja=36284,Js=36285,Ya=36286;var vs=2300,kr=2301,Cr=2302,Bo=2303,To=2400,Ro=2401,Io=2402;var zc=3200;var tl=0,Wc=1,vn="",$e="srgb",ys="srgb-linear",Ms="linear",le="srgb";var Br=7680;var Jc=519,Yc=512,Xc=513,Zc=514,Ys=515,qc=516,Kc=517,el=518,nl=519,jc=35044;var il="300 es",cn=2e3,ws=2001;function xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){let i=Qi("canvas");return i.style.display="block",i}var Kl={},zi=null;function sl(...i){let t="THREE."+i.shift();zi?zi("log",t,...i):console.log(t,...i)}function th(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=th(i);let t="THREE."+i.shift();if(zi)zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=th(i);let t="THREE."+i.shift();if(zi)zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in Kl||(Kl[t]=!0,Ot(...i))}function eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nh={[Rr]:Rr,[Dr]:Nr,[Pr]:Pr,[Vi]:Fr,[Ir]:Ir,[Nr]:Dr,[Ur]:Ur,[Fr]:Vi},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=1234567,xs=Math.PI/180,Wi=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function rl(i,t){return(i%t+t)%t}function vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yu(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function Mu(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function wu(i,t=1){return t-Math.abs(rl(i,t*2)-t)}function Su(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Eu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cu(i,t){return i+Math.random()*(t-i)}function Bu(i){return i*(.5-Math.random())}function Tu(i){i!==void 0&&(jl=i);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(i){return i*xs}function Iu(i){return i*Wi}function Du(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function al(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fu(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),g=r((n-t)/2),A=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*A,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*A,o*c);break;case"ZYZ":i.set(l*A,l*g,o*h,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ih(i,t){if(t.constructor===Float32Array)return i;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sh(i,t){if(t.constructor===Float32Array)return i;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ll={DEG2RAD:xs,RAD2DEG:Wi,generateUUID:ss,clamp:Zt,euclideanModulo:rl,mapLinear:vu,inverseLerp:yu,lerp:_s,damp:Mu,pingpong:wu,smoothstep:Su,smootherstep:Eu,randInt:bu,randFloat:Cu,randFloatSpread:Bu,seededRandom:Tu,degToRad:Ru,radToDeg:Iu,isPowerOfTwo:Du,ceilPowerOfTwo:Pu,floorPowerOfTwo:al,setQuaternionFromProperEuler:Fu,normalize:sh,denormalize:ih},fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;var Wt=fl,ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],A=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==g||h!==A){let m=l*d+c*g+h*A+f*y;m<0&&(d=-d,g=-g,A=-A,y=-y,m=-m);let p=1-o;if(m<.9995){let w=Math.acos(m),R=Math.sin(w);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R,l=l*p+d*o,c=c*p+g*o,h=h*p+A*o,f=f*p+y*o}else{l=l*p+d*o,c=c*p+g*o,h=h*p+A*o,f=f*p+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],g=r[a+2],A=r[a+3];return t[e]=o*A+h*f+l*g-c*d,t[e+1]=l*A+h*d+c*f-o*g,t[e+2]=c*A+h*g+o*d-l*f,t[e+3]=h*A-o*f-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*g*A,this._y=c*g*f-d*h*A,this._z=c*h*A+d*g*f,this._w=c*h*f-d*g*A;break;case"YXZ":this._x=d*h*f+c*g*A,this._y=c*g*f-d*h*A,this._z=c*h*A-d*g*f,this._w=c*h*f+d*g*A;break;case"ZXY":this._x=d*h*f-c*g*A,this._y=c*g*f+d*h*A,this._z=c*h*A+d*g*f,this._w=c*h*f-d*g*A;break;case"ZYX":this._x=d*h*f-c*g*A,this._y=c*g*f+d*h*A,this._z=c*h*A-d*g*f,this._w=c*h*f+d*g*A;break;case"YZX":this._x=d*h*f+c*g*A,this._y=c*g*f+d*h*A,this._z=c*h*A-d*g*f,this._w=c*h*f-d*g*A;break;case"XZY":this._x=d*h*f-c*g*A,this._y=c*g*f-d*h*A,this._z=c*h*A+d*g*f,this._w=c*h*f+d*g*A;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pl=class pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;var G=pl,lo=new G,$l=new ke,ml=class ml{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],g=n[5],A=n[8],y=s[0],m=s[3],p=s[6],w=s[1],R=s[4],S=s[7],I=s[2],B=s[5],u=s[8];return r[0]=a*y+o*w+l*I,r[3]=a*m+o*R+l*B,r[6]=a*p+o*S+l*u,r[1]=c*y+h*w+f*I,r[4]=c*m+h*R+f*B,r[7]=c*p+h*S+f*u,r[2]=d*y+g*w+A*I,r[5]=d*m+g*R+A*B,r[8]=d*p+g*S+A*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,g=c*r-a*l,A=e*f+n*d+s*g;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/A;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(co.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(co.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;var Ht=ml,co=new Ht,tc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nu(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:Ms,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:le,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var te=Nu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,Gr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Qi("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,Ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Lu=0,uo=new G,Ge=class i extends gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Te,a=On,o=an,l=We,c=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ss(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Yo;Ge.DEFAULT_ANISOTROPY=1;var gl=class gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],A=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(A-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(A+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,S=(g+1)/2,I=(p+1)/2,B=(h+d)/4,u=(f+y)/4,_=(A+m)/4;return R>S&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=B/n,r=u/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=B/s,r=_/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=u/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-A)*(m-A)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-A)/w,this.y=(f-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;var ae=gl,Hr=class extends gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Hr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oa=class oa{constructor(t,e,n,s,r,a,o,l,c,h,f,d,g,A,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,g,A,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,g,A,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=g,p[7]=A,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*f,A=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+A*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=A+g*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,g=l*f,A=c*h,y=c*f;e[0]=d+y*o,e[4]=A*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-A,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,g=l*f,A=c*h,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=A+g*o,e[1]=g+A*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,g=a*f,A=o*h,y=o*f;e[0]=l*h,e[4]=A*c-g,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=g*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,g=a*c,A=o*l,y=o*c;e[0]=l*h,e[4]=y-d*f,e[8]=A*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*f+A,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,g=a*c,A=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=a*h,e[9]=g*f-A,e[2]=A*f-g,e[6]=o*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,ku)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Vn.crossVectors(n,Ke),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Vn.crossVectors(n,Ke)),Vn.normalize(),rr.crossVectors(Ke,Vn),s[0]=Vn.x,s[4]=rr.x,s[8]=Ke.x,s[1]=Vn.y,s[5]=rr.y,s[9]=Ke.y,s[2]=Vn.z,s[6]=rr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],g=n[13],A=n[2],y=n[6],m=n[10],p=n[14],w=n[3],R=n[7],S=n[11],I=n[15],B=s[0],u=s[4],_=s[8],D=s[12],M=s[1],T=s[5],U=s[9],L=s[13],C=s[2],O=s[6],J=s[10],W=s[14],et=s[3],Q=s[7],$=s[11],nt=s[15];return r[0]=a*B+o*M+l*C+c*et,r[4]=a*u+o*T+l*O+c*Q,r[8]=a*_+o*U+l*J+c*$,r[12]=a*D+o*L+l*W+c*nt,r[1]=h*B+f*M+d*C+g*et,r[5]=h*u+f*T+d*O+g*Q,r[9]=h*_+f*U+d*J+g*$,r[13]=h*D+f*L+d*W+g*nt,r[2]=A*B+y*M+m*C+p*et,r[6]=A*u+y*T+m*O+p*Q,r[10]=A*_+y*U+m*J+p*$,r[14]=A*D+y*L+m*W+p*nt,r[3]=w*B+R*M+S*C+I*et,r[7]=w*u+R*T+S*O+I*Q,r[11]=w*_+R*U+S*J+I*$,r[15]=w*D+R*L+S*W+I*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],g=t[14],A=t[3],y=t[7],m=t[11],p=t[15],w=l*g-c*d,R=o*g-c*f,S=o*d-l*f,I=a*g-c*h,B=a*d-l*h,u=a*f-o*h;return e*(y*w-m*R+p*S)-n*(A*w-m*I+p*B)+s*(A*R-y*I+p*u)-r*(A*S-y*B+m*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],g=t[11],A=t[12],y=t[13],m=t[14],p=t[15],w=e*o-n*a,R=e*l-s*a,S=e*c-r*a,I=n*l-s*o,B=n*c-r*o,u=s*c-r*l,_=h*y-f*A,D=h*m-d*A,M=h*p-g*A,T=f*m-d*y,U=f*p-g*y,L=d*p-g*m,C=w*L-R*U+S*T+I*M-B*D+u*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(o*L-l*U+c*T)*O,t[1]=(s*U-n*L-r*T)*O,t[2]=(y*u-m*B+p*I)*O,t[3]=(d*B-f*u-g*I)*O,t[4]=(l*M-a*L-c*D)*O,t[5]=(e*L-s*M+r*D)*O,t[6]=(m*S-A*u-p*R)*O,t[7]=(h*u-d*S+g*R)*O,t[8]=(a*U-o*M+c*_)*O,t[9]=(n*M-e*U-r*_)*O,t[10]=(A*B-y*S+p*w)*O,t[11]=(f*S-h*B-g*w)*O,t[12]=(o*D-a*T-l*_)*O,t[13]=(e*T-n*D+s*_)*O,t[14]=(y*R-A*I-m*w)*O,t[15]=(h*I-f*R+d*w)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,g=r*h,A=r*f,y=a*h,m=a*f,p=o*f,w=l*c,R=l*h,S=l*f,I=n.x,B=n.y,u=n.z;return s[0]=(1-(y+p))*I,s[1]=(g+S)*I,s[2]=(A-R)*I,s[3]=0,s[4]=(g-S)*B,s[5]=(1-(d+p))*B,s[6]=(m+w)*B,s[7]=0,s[8]=(A+R)*u,s[9]=(m-w)*u,s[10]=(1-(d+y))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);let c=1/a,h=1/o,f=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=f,fn.elements[9]*=f,fn.elements[10]*=f,e.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),A,y;if(l)A=r/(a-r),y=a*r/(a-r);else if(o===cn)A=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ws)A=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),A,y;if(l)A=1/(a-r),y=a/(a-r);else if(o===cn)A=-2/(a-r),y=-(a+r)/(a-r);else if(o===ws)A=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=A,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oa.prototype.isMatrix4=!0;var fe=oa,Bi=new G,fn=new fe,Ou=new G(0,0,0),ku=new G(1,1,1),Vn=new G,rr=new G,Ke=new G,nc=new fe,ic=new ke,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gu=0,sc=new G,Ti=new ke,Rn=new fe,ar=new G,fs=new G,Hu=new G,Vu=new ke,rc=new G(1,0,0),ac=new G(0,1,0),oc=new G(0,0,1),lc={type:"added"},Qu={type:"removed"},Ri={type:"childadded",child:null},fo={type:"childremoved",child:null},en=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Xn,n=new ke,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Ht}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(fs,ar,this.up):Rn.lookAt(ar,fs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qu),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),g=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new G(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,A=.005;c.inputState.pinching&&d>g+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},or={h:0,s:0,l:0};function po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=rl(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=po(a,r,t+1/3),this.g=po(a,r,t),this.b=po(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return te.workingToColorSpace(Fe.copy(this),t),Math.round(Zt(Fe.r*255,0,255))*65536+Math.round(Zt(Fe.g*255,0,255))*256+Math.round(Zt(Fe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=$e){te.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(or);let n=_s(Qn.h,or.h,e),s=_s(Qn.s,or.s,e),r=_s(Qn.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new ne;ne.NAMES=rh;var Xi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pn=new G,In=new G,mo=new G,Dn=new G,Ii=new G,Di=new G,cc=new G,go=new G,Ao=new G,xo=new G,_o=new ae,vo=new ae,yo=new ae,Yn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),In.subVectors(n,e),mo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(In),l=pn.dot(mo),c=In.dot(In),h=In.dot(mo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-o*h)*d,A=(a*h-o*l)*d;return r.set(1-g-A,A,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _o.setScalar(0),vo.setScalar(0),yo.setScalar(0),_o.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),In.subVectors(t,e),pn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Di.subVectors(r,n),go.subVectors(t,n);let l=Ii.dot(go),c=Di.dot(go);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);let h=Ii.dot(Ao),f=Di.dot(Ao);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ii,a);xo.subVectors(t,r);let g=Ii.dot(xo),A=Di.dot(xo);if(A>=0&&g<=A)return e.copy(r);let y=g*c-l*A;if(y<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(n).addScaledVector(Di,o);let m=h*A-g*f;if(m<=0&&f-h>=0&&g-A>=0)return cc.subVectors(r,s),o=(f-h)/(f-h+(g-A)),e.copy(s).addScaledVector(cc,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(Ii,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),cr.subVectors(this.max,ps),Pi.subVectors(t.a,ps),Fi.subVectors(t.b,ps),Ni.subVectors(t.c,ps),zn.subVectors(Fi,Pi),Wn.subVectors(Ni,Fi),di.subVectors(Pi,Ni);let e=[0,-zn.z,zn.y,0,-Wn.z,Wn.y,0,-di.z,di.y,zn.z,0,-zn.x,Wn.z,0,-Wn.x,di.z,0,-di.x,-zn.y,zn.x,0,-Wn.y,Wn.x,0,-di.y,di.x,0];return!Mo(e,Pi,Fi,Ni,cr)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,Pi,Fi,Ni,cr))?!1:(hr.crossVectors(zn,Wn),e=[hr.x,hr.y,hr.z],Mo(e,Pi,Fi,Ni,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new G,new G,new G,new G,new G,new G,new G,new G],mn=new G,lr=new Zn,Pi=new G,Fi=new G,Ni=new G,zn=new G,Wn=new G,di=new G,ps=new G,cr=new G,hr=new G,fi=new G;function Mo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Me=new G,ur=new Wt,Wu=0,Ue=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ih(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sh(t,this.array)}};var bs=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var hn=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ju=new Zn,ms=new G,wo=new G,Ln=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ju.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(wo)),this.expandByPoint(ms.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yu=0,ln=new fe,So=new en,Ui=new G,je=new Zn,gs=new Zn,Ce=new G,Xe=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?Cs:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(je.min,gs.min),je.expandByPoint(Ce),Ce.addVectors(je.max,gs.max),je.expandByPoint(Ce)):(je.expandByPoint(gs.min),je.expandByPoint(gs.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),Ce.add(Ui)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new G,l[D]=new G;let h=new G,f=new G,d=new G,g=new Wt,A=new Wt,y=new Wt,m=new G,p=new G;function w(D,M,T){c[D]=c[M]=c[T]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),g.fromBufferAttribute(r,D),A.fromBufferAttribute(r,M),y.fromBufferAttribute(r,T),f.sub(h),d.sub(h),A.sub(g),y.sub(g);let U=1/(A.x*y.y-y.x*A.y);isFinite(U)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(d,-A.y).multiplyScalar(U),p.copy(d).multiplyScalar(A.x).addScaledVector(f,-y.x).multiplyScalar(U),o[D].add(m),o[M].add(m),o[T].add(m),l[D].add(p),l[M].add(p),l[T].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let D=0,M=R.length;D<M;++D){let T=R[D],U=T.start,L=T.count;for(let C=U,O=U+L;C<O;C+=3)w(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new G,I=new G,B=new G,u=new G;function _(D){B.fromBufferAttribute(s,D),u.copy(B);let M=o[D];S.copy(M),S.sub(B.multiplyScalar(B.dot(M))).normalize(),I.crossVectors(u,M);let U=I.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,M=n.count;D<M;++D)c[D]&&_(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let d=0,g=t.count;d<g;d+=3){let A=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),g=0,A=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let p=0;p<h;p++)d[A++]=c[g++]}return new Ue(d,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=t(d,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eo=new G,Xu=new G,Zu=new Ht,tn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eo.subVectors(n,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Eo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qu=0,qn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=es,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=ns,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new G,bo=new G,dr=new G,fr=new G,Ai=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bo.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),fr.copy(this.origin).sub(bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=fr.dot(this.direction),l=-fr.dot(dr),c=fr.lengthSq(),h=Math.abs(1-a*a),f,d,g,A;if(h>0)if(f=a*l-o,d=a*o-l,A=r*h,f>=0)if(d>=-A)if(d<=A){let y=1/h;f*=y,d*=y,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-A?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=A?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bo).addScaledVector(dr,d),g}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,g=t.z-a.z,A=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,w=n.y-a.y,R=n.z-a.z,S=Math.abs(l),I=Math.abs(c),B=Math.abs(h),u,_,D,M,T,U,L,C,O,J,W,et;if(S>=I&&S>=B?(D=l,U=f,O=A,et=p,l>=0?(u=c,_=h,M=d,T=g,L=y,C=m,J=w,W=R):(u=h,_=c,M=g,T=d,L=m,C=y,J=R,W=w)):I>=B?(D=c,U=d,O=y,et=w,c>=0?(u=h,_=l,M=g,T=f,L=m,C=A,J=R,W=p):(u=l,_=h,M=f,T=g,L=A,C=m,J=p,W=R)):(D=h,U=g,O=m,et=R,h>=0?(u=l,_=c,M=f,T=d,L=A,C=y,J=p,W=w):(u=c,_=l,M=d,T=f,L=y,C=A,J=w,W=p)),D===0)return null;let Q=u/D,$=_/D,nt=1/D,gt=M-Q*U,Rt=T-$*U,K=L-Q*O,ft=C-$*O,vt=J-Q*et,bt=W-$*et,pt=vt*ft-bt*K,Ft=gt*bt-Rt*vt,ce=K*Rt-ft*gt;if(s){if(pt<0||Ft<0||ce<0)return null}else if((pt<0||Ft<0||ce<0)&&(pt>0||Ft>0||ce>0))return null;let Ut=pt+Ft+ce;if(Ut===0)return null;let Jt=nt*(pt*U+Ft*O+ce*et);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hc=new fe,pi=new Ai,pr=new Ln,uc=new G,mr=new G,gr=new G,Ar=new G,Co=new G,xr=new G,dc=new G,_r=new G,Ve=class extends en{constructor(t=new Xe,e=new Qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Co.fromBufferAttribute(f,t),a?xr.addScaledVector(Co,h):xr.addScaledVector(Co.sub(e),h))}e.add(xr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(pr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(pr,uc)===null||pi.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,y=d.length;A<y;A++){let m=d[A],p=a[m.materialIndex],w=Math.max(m.start,g.start),R=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let S=w,I=R;S<I;S+=3){let B=o.getX(S),u=o.getX(S+1),_=o.getX(S+2);s=vr(this,p,t,n,c,h,f,B,u,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let A=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let m=A,p=y;m<p;m+=3){let w=o.getX(m),R=o.getX(m+1),S=o.getX(m+2);s=vr(this,a,t,n,c,h,f,w,R,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,y=d.length;A<y;A++){let m=d[A],p=a[m.materialIndex],w=Math.max(m.start,g.start),R=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let S=w,I=R;S<I;S+=3){let B=S,u=S+1,_=S+2;s=vr(this,p,t,n,c,h,f,B,u,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let A=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=A,p=y;m<p;m+=3){let w=m,R=m+1,S=m+2;s=vr(this,a,t,n,c,h,f,w,R,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;_r.copy(o),_r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function vr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,mr),i.getVertexPosition(l,gr),i.getVertexPosition(c,Ar);let h=Ku(i,t,e,n,mr,gr,Ar,dc);if(h){let f=new G;Yn.getBarycoord(dc,mr,gr,Ar,f),s&&(h.uv=Yn.getInterpolatedAttribute(s,o,l,c,f,new Wt)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,o,l,c,f,new Wt)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};Yn.getNormal(mr,gr,Ar,d.normal),h.face=d,h.barycoord=f}return h}var Zi=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mi=new Ln,ju=new Wt(.5,.5),yr=new G,xi=class{constructor(t=new tn,e=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],g=r[7],A=r[8],y=r[9],m=r[10],p=r[11],w=r[12],R=r[13],S=r[14],I=r[15];if(s[0].setComponents(c-a,g-h,p-A,I-w).normalize(),s[1].setComponents(c+a,g+h,p+A,I+w).normalize(),s[2].setComponents(c+o,g+f,p+y,I+R).normalize(),s[3].setComponents(c-o,g-f,p-y,I-R).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,g-d,p-m,I-S).normalize();else if(s[4].setComponents(c-l,g-d,p-m,I-S).normalize(),e===cn)s[5].setComponents(c+l,g+d,p+m,I+S).normalize();else if(e===ws)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=ju.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new fe,zr=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pc=new fe,Do=new Ai,Mr=new Ln,wr=new G,Bs=class extends en{constructor(t=new Xe,e=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;pc.copy(s).invert(),Do.copy(t.ray).applyMatrix4(pc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let A=d,y=g;A<y;A++){let m=c.getX(A);wr.fromBufferAttribute(f,m),mc(wr,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let A=d,y=g;A<y;A++)wr.fromBufferAttribute(f,A),mc(wr,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mc(i,t,e,n,s,r,a){let o=Do.distanceSqToPoint(i);if(o<e){let l=new G;Do.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ts=class extends Ge{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var An=class extends Ge{constructor(t,e,n=xn,s,r,a,o=ve,l=ve,c,h=Un,f=1){if(h!==Un&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rs=class extends An{constructor(t,e=xn,n=wi,s,r,a=ve,o=ve,l,c=Un){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Is=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,g=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(f,2));function A(y,m,p,w,R,S,I,B,u,_,D){let M=S/u,T=I/_,U=S/2,L=I/2,C=B/2,O=u+1,J=_+1,W=0,et=0,Q=new G;for(let $=0;$<J;$++){let nt=$*T-L;for(let gt=0;gt<O;gt++){let Rt=gt*M-U;Q[y]=Rt*w,Q[m]=nt*R,Q[p]=C,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[p]=B>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(gt/u),f.push(1-$/_),W+=1}}for(let $=0;$<_;$++)for(let nt=0;nt<u;nt++){let gt=d+nt+O*$,Rt=d+nt+O*($+1),K=d+(nt+1)+O*($+1),ft=d+(nt+1)+O*$;l.push(gt,Rt,ft),l.push(Rt,K,ft),et+=6}o.addGroup(g,et,D),g+=et,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _i=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,g=[],A=[],y=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let R=0;R<c;R++){let S=R*f-r;A.push(S,-w,0),y.push(0,0,1),m.push(R/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let R=w+c*p,S=w+c*(p+1),I=w+1+c*(p+1),B=w+1+c*p;g.push(R,S,B),g.push(S,I,B)}this.setIndex(g),this.setAttribute("position",new hn(A,3)),this.setAttribute("normal",new hn(y,3)),this.setAttribute("uv",new hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gc(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function gc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var ah={clone:Ei,merge:Le},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jr=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yr=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xr=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Li(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zr=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:To,endingEnd:To}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ro:r=t,o=2*e-n;break;case Io:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ro:a=t,l=2*n-e;break;case Io:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,A=(n-e)/(s-e),y=A*A,m=y*A,p=-d*m+2*d*y-d*A,w=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*A+1,R=(-1-g)*m+(1.5+g)*y+.5*A,S=g*m-g*y;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+w*a[c+I]+R*a[l+I]+S*a[f+I];return r}},qr=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Kr=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jr=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let A=(n-e)/(s-e),y=1-A;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*A;return r}let d=o*2,g=t-1;for(let A=0;A!==o;++A){let y=a[c+A],m=a[l+A],p=g*d+A*2,w=f[p],R=f[p+1],S=t*d+A*2,I=h[S],B=h[S+1],u=id(n,e,w,I,s);r[A]=oh(u,y,R,B,m)}return r}};function oh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function id(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=oh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Li(e,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Li(t.times,Array),values:Li(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sr(t.settings)&&(n.settings={inTangents:Li(t.settings.inTangents,Array),outTangents:Li(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case kr:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break;case Bo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sr(this.settings)&&(Ac(this.settings.inTangents,t),Ac(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sr(this.settings)&&(xc(this.settings.inTangents,t),xc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_u(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let A=0;A!==n;++A){let y=e[f+A];if(y!==e[d+A]||y!==e[g+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ac(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=kr;var $n=class extends nn{constructor(t,e,n){super(t,e,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=vs;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="color";var ta=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};ta.prototype.ValueTypeName="number";var ea=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ds=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends nn{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=vs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="vector";var Tr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(_c(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!_c(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _c(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ia=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],A=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lh=new ia,Ki=class{constructor(t){this.manager=t!==void 0?t:lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=new WeakMap,sa=class extends Ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Tr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Oi.get(a);f===void 0&&(f=[],Oi.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Qi("img");function l(){h(),e&&e(this);let f=Oi.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onLoad&&g.onLoad(this)}Oi.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Tr.remove(`image:${t}`);let d=Oi.get(this)||[];for(let g=0;g<d.length;g++){let A=d[g];A.onError&&A.onError(f)}Oi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ps=class extends Ki{constructor(t){super(t)}load(t,e,n,s){let r=new Ge,a=new sa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Er=new G,br=new ke,wn=new G,vi=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Er,br,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,br,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Er,br,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,br,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Jn=new G,vc=new Wt,yc=new Wt,Ne=class extends vi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,vc,yc),e.subVectors(yc,vc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends vi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fs=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ki=-90,Gi=1,ji=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(ki,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(ki,Gi,t,e);r.layers=this.layers,this.add(r);let a=new Ne(ki,Gi,t,e);a.layers=this.layers,this.add(a);let o=new Ne(ki,Gi,t,e);o.layers=this.layers,this.add(o);let l=new Ne(ki,Gi,t,e);l.layers=this.layers,this.add(l);let c=new Ne(ki,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},aa=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hl="\\[\\]\\.:\\/",sd=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",rd="[^"+hl.replace("\\.","")+"]",ad=/((?:WC+[\/:])*)/.source.replace("WC",ul),od=/(WCOD+)?/.source.replace("WCOD",rd),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),hd=new RegExp("^"+ad+od+ld+cd+"$"),ud=["material","materials","bones","map"],Po=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(t){let e=hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Po;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U0=new Float32Array(1);var $i=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Al=class Al{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Al.prototype.isMatrix2=!0;var Fo=Al;var Ns=class extends gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function dl(i,t,e,n){let s=dd(n);switch(e){case jo:return i*t;case Gs:return i*t/s.components*s.byteLength;case ma:return i*t/s.components*s.byteLength;case ri:return i*t*2/s.components*s.byteLength;case ga:return i*t*2/s.components*s.byteLength;case $o:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case Aa:return i*t*4/s.components*s.byteLength;case Hs:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case ya:return Math.max(i,16)*Math.max(t,8)/4;case xa:case va:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case wa:case Ea:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ws:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Va:case Qa:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wa:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Js:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(i){switch(i){case We:case Xo:return{byteLength:1,components:1};case si:case Zo:case _n:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case xn:case da:case rn:return{byteLength:4,components:1};case qo:case Ko:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Rh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((g,A)=>g.start-A.start);let d=0;for(let g=1;g<f.length;g++){let A=f[d],y=f[g];y.start<=A.start+A.count+1?A.count=Math.max(A.count,y.start+y.count-A.start):(++d,f[d]=y)}f.length=d+1;for(let g=0,A=f.length;g<A;g++){let y=f[g];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Od=`#define PI 3.141592653589793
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
} // validated`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`uniform sampler2D dfgLUT;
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform float backgroundBlurriness;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Pp=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,kp=`#define STANDARD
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Vp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:Ad,alphamap_pars_fragment:xd,alphatest_fragment:_d,alphatest_pars_fragment:vd,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:wd,batching_vertex:Sd,begin_vertex:Ed,beginnormal_vertex:bd,bsdfs:Cd,iridescence_fragment:Bd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Pd,color_fragment:Fd,color_pars_fragment:Nd,color_pars_vertex:Ud,color_vertex:Ld,common:Od,defaultnormal_vertex:kd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Hd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Qd,colorspace_fragment:zd,colorspace_pars_fragment:Wd,envmap_fragment:Jd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:Xd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:of,envmap_vertex:qd,fog_vertex:Kd,fog_pars_vertex:jd,fog_fragment:$d,fog_pars_fragment:tf,gradientmap_pars_fragment:ef,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,lightprobes_pars_fragment:Af,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:yf,map_fragment:Mf,map_pars_fragment:wf,map_particle_fragment:Sf,map_particle_pars_fragment:Ef,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Bf,morphcolor_vertex:Tf,morphnormal_vertex:Rf,morphtarget_pars_vertex:If,morphtarget_vertex:Df,normal_fragment_begin:Pf,normal_fragment_maps:Ff,normal_pars_fragment:Nf,normal_pars_vertex:Uf,normal_vertex:Lf,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Vf,opaque_fragment:Qf,packing:zf,premultiplied_alpha_fragment:Wf,project_vertex:Jf,dithering_fragment:Yf,dithering_pars_fragment:Xf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:jf,shadowmap_vertex:$f,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:Ap,backgroundCube_frag:xp,cube_vert:_p,cube_frag:vp,depth_vert:yp,depth_frag:Mp,distance_vert:wp,distance_frag:Sp,equirect_vert:Ep,equirect_frag:bp,linedashed_vert:Cp,linedashed_frag:Bp,meshbasic_vert:Tp,meshbasic_frag:Rp,meshlambert_vert:Ip,meshlambert_frag:Dp,meshmatcap_vert:Pp,meshmatcap_frag:Fp,meshnormal_vert:Np,meshnormal_frag:Up,meshphong_vert:Lp,meshphong_frag:Op,meshphysical_vert:kp,meshphysical_frag:Gp,meshtoon_vert:Hp,meshtoon_frag:Vp,points_vert:Qp,points_frag:zp,shadow_vert:Wp,shadow_frag:Jp,sprite_vert:Yp,sprite_frag:Xp},At={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Cn={basic:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Le([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Le([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ne(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Le([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Le([At.points,At.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Le([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Le([At.common,At.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Le([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Le([At.sprite,At.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Le([At.common,At.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Le([At.lights,At.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:Le([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Xa={r:0,b:0,g:0},Zp=new fe,Ih=new Ht;Ih.set(-1,0,0,0,1,0,0,0,1);function qp(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function g(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){let S=w.backgroundBlurriness>0;R=t.get(R,S)}return R}function A(w){let R=!1,S=g(w);S===null?m(a,o):S&&S.isColor&&(m(S,1),R=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,R){let S=g(R);S&&S.isCubeTexture?(c===void 0&&(c=new Ve(new qi(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ei(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,B,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(R.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ih),c.material.toneMapped=te.getTransfer(S.colorSpace)!==le,(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ve(new _i(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ei(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=te.getTransfer(S.colorSpace)!==le,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,R){w.getRGB(Xa,cl(i)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,R,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,R=1){a.set(w),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:A,addToRenderList:y,dispose:p}}function Kp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,U,L,C,O){let J=!1,W=f(T,C,L,U);r!==W&&(r=W,c(r.object)),J=g(T,C,L,O),J&&A(T,C,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(T,U,L,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,U,L,C){let O=C.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let W=T.isInstancedMesh===!0?T.id:0,et=J[W];et===void 0&&(et={},J[W]=et);let Q=et[L.id];Q===void 0&&(Q={},et[L.id]=Q);let $=Q[O];return $===void 0&&($=d(l()),Q[O]=$),$}function d(T){let U=[],L=[],C=[];for(let O=0;O<e;O++)U[O]=0,L[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:C,object:T,attributes:{},index:null}}function g(T,U,L,C){let O=r.attributes,J=U.attributes,W=0,et=L.getAttributes();for(let Q in et)if(et[Q].location>=0){let nt=O[Q],gt=J[Q];if(gt===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(gt=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(gt=T.instanceColor)),nt===void 0||nt.attribute!==gt||gt&&nt.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function A(T,U,L,C){let O={},J=U.attributes,W=0,et=L.getAttributes();for(let Q in et)if(et[Q].location>=0){let nt=J[Q];nt===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(nt=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(nt=T.instanceColor));let gt={};gt.attribute=nt,nt&&nt.data&&(gt.data=nt.data),O[Q]=gt,W++}r.attributes=O,r.attributesNum=W,r.index=C}function y(){let T=r.newAttributes;for(let U=0,L=T.length;U<L;U++)T[U]=0}function m(T){p(T,0)}function p(T,U){let L=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;L[T]=1,C[T]===0&&(i.enableVertexAttribArray(T),C[T]=1),O[T]!==U&&(i.vertexAttribDivisor(T,U),O[T]=U)}function w(){let T=r.newAttributes,U=r.enabledAttributes;for(let L=0,C=U.length;L<C;L++)U[L]!==T[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function R(T,U,L,C,O,J,W){W===!0?i.vertexAttribIPointer(T,U,L,O,J):i.vertexAttribPointer(T,U,L,C,O,J)}function S(T,U,L,C){y();let O=C.attributes,J=L.getAttributes(),W=U.defaultAttributeValues;for(let et in J){let Q=J[et];if(Q.location>=0){let $=O[et];if($===void 0&&(et==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),et==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){let nt=$.normalized,gt=$.itemSize,Rt=t.get($);if(Rt===void 0)continue;let K=Rt.buffer,ft=Rt.type,vt=Rt.bytesPerElement,bt=ft===i.INT||ft===i.UNSIGNED_INT||$.gpuType===da;if($.isInterleavedBufferAttribute){let pt=$.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=$.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<Q.locationSize;Ut++)p(Q.location+Ut,pt.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<Q.locationSize;Ut++)m(Q.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ut=0;Ut<Q.locationSize;Ut++)R(Q.location+Ut,gt/Q.locationSize,ft,nt,Ft*vt,(ce+gt/Q.locationSize*Ut)*vt,bt)}else{if($.isInstancedBufferAttribute){for(let pt=0;pt<Q.locationSize;pt++)p(Q.location+pt,$.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<Q.locationSize;pt++)m(Q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let pt=0;pt<Q.locationSize;pt++)R(Q.location+pt,gt/Q.locationSize,ft,nt,gt*vt,gt/Q.locationSize*pt*vt,bt)}}else if(W!==void 0){let nt=W[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(Q.location,nt);break;case 3:i.vertexAttrib3fv(Q.location,nt);break;case 4:i.vertexAttrib4fv(Q.location,nt);break;default:i.vertexAttrib1fv(Q.location,nt)}}}}w()}function I(){D();for(let T in n){let U=n[T];for(let L in U){let C=U[L];for(let O in C){let J=C[O];for(let W in J)h(J[W].object),delete J[W];delete C[O]}}delete n[T]}}function B(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let L in U){let C=U[L];for(let O in C){let J=C[O];for(let W in J)h(J[W].object),delete J[W];delete C[O]}}delete n[T.id]}function u(T){for(let U in n){let L=n[U];for(let C in L){let O=L[C];if(O[T.id]===void 0)continue;let J=O[T.id];for(let W in J)h(J[W].object),delete J[W];delete O[T.id]}}}function _(T){for(let U in n){let L=n[U],C=T.isInstancedMesh===!0?T.id:0,O=L[C];if(O!==void 0){for(let J in O){let W=O[J];for(let et in W)h(W[et].object),delete W[et];delete O[J]}delete L[C],Object.keys(L).length===0&&delete n[U]}}}function D(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:B,releaseStatesOfObject:_,releaseStatesOfProgram:u,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function jp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==an&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let _=u===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==We&&u!==rn&&!_&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:A,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:S,maxSamples:I,samples:B}}function tm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new tn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let A=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||A===null||A.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,R=w*4,S=p.clippingState||null;l.value=S,S=h(A,d,R,g);for(let I=0;I!==R;++I)S[I]=e[I];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,g,A){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,A!==!0||m===null){let p=g+y*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,S=g;R!==y;++R,S+=4)a.copy(f[R]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var qs=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ts(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:yi});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===On&&(e.minFilter=Te),new ji(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ch=256,em=3,nm=20,Dh=256,Ph=16,im=3,sm=new G,rm=new ne,qa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ji(1,10,null),this._boxMesh=new Ve(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,A=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(rm));let m=new ji(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=A,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ch,al(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===is?this._setSize(t.image.length===0?ch:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-em;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===wi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=am(),this._integrationMaterial=om());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ph);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-im)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hh(i,t,e){return new qs(i,{minFilter:On,generateMipmaps:t,type:_n,colorSpace:ys,depthBuffer:e})}function Ks(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ze,blending:yi,depthTest:!1,depthWrite:!1})}function am(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dh}u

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
	`)}function om(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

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
	`)}function lm(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nm}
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
	`)}function uh(){return Ks("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dh(){return Ks("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ca||g===ha)if(t.has(d)){let A=t.get(d).texture;return o(A,d.mapping)}else{let A=d.image;if(A&&A.height>0){let y=new qs(A.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,A=g===ca||g===ha,y=g===wi||g===is;if(A||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qa(i)),m=A?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return A&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new qa(i)),m=A?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,g){return g===ca?d.mapping=wi:g===ha&&(d.mapping=is),d}function l(d){let g=0,A=6;for(let y=0;y<A;y++)d[y]!==void 0&&g++;return g===A}function c(d){let g=d.target;g.removeEventListener("dispose",c);let A=t.get(g);A!==void 0&&(t.delete(g),A.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let A=e.get(g);A!==void 0&&(e.delete(g),A.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let m in A.attributes)t.remove(A.attributes[m]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let y=r.get(A);y&&(t.remove(y),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(A){let y=A.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(A){let y=A.index,m=A.attributes.position,p=0;if(m===void 0)return;let w=y!==null?y.array.length:m.array.length/3-1,R=m.count>=65535?Cs:bs,S=new R(Math.ceil(w/3)*6,1),I=S.array;if(y!==null){let u=y.array;p=y.version;for(let _=0,D=0;_<w;_+=3){let M=u[_+0],T=u[_+1],U=u[_+2];I[D++]=M,I[D++]=T,I[D++]=T,I[D++]=U,I[D++]=U,I[D++]=M}}else{p=m.version;for(let u=0,_=0;u<w;u+=3){let D=u+0,M=u+1,T=u+2;I[_++]=D,I[_++]=M,I[_++]=M,I[_++]=T,I[_++]=T,I[_++]=D}}S.version=p;let B=r.get(A);B&&t.remove(B),r.set(A,S)}function d(A){let y=r.get(A);if(y){let m=A.index;m!==null&&y.version<m.version&&f(A)}else f(A);return r.get(A)}function g(){for(let A in s){let y=s[A].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function dm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let y=0;for(let m=0;m<g;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let D=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],R=0;g===!0&&(R=1),A===!0&&(R=2),y===!0&&(R=3);let S=o.attributes.position.count*R,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let B=new Float32Array(S*I*4*f),u=new Ss(B,S,I,f);u.type=rn,u.needsUpdate=!0;let _=R*4;for(let M=0;M<f;M++){let T=m[M],U=p[M],L=w[M],C=S*I*4*M;for(let O=0;O<T.count;O++){let J=O*_;g===!0&&(s.fromBufferAttribute(T,O),B[C+J+0]=s.x,B[C+J+1]=s.y,B[C+J+2]=s.z,B[C+J+3]=0),A===!0&&(s.fromBufferAttribute(U,O),B[C+J+4]=s.x,B[C+J+5]=s.y,B[C+J+6]=s.z,B[C+J+7]=0),y===!0&&(s.fromBufferAttribute(L,O),B[C+J+8]=s.x,B[C+J+9]=s.y,B[C+J+10]=s.z,B[C+J+11]=L.itemSize===4?s.w:1)}}d={count:f,texture:u,size:new Wt(S,I)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let A=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gm={[Ho]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Qo]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[Os]:"AGX_TONE_MAPPING",[Jo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function Am(i,t,e,n,s,r){let a=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xe;h.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new hn([0,2,0,0,2,0],2));let f=new Jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(h,f),g=new ra(-1,1,1,-1,0,1),A=null,y=null,m=!1,p,w=null,R=[],S=!1;this.setSize=function(I,B){a.setSize(I,B),o!==null&&o.setSize(I,B),l!==null&&l.setSize(I,B);for(let u=0;u<R.length;u++){let _=R[u];_.setSize&&_.setSize(I,B)}},this.setEffects=function(I){R=I,S=R.length>0&&R[0].isRenderPass===!0;let B=a.width,u=a.height;R.length>0&&o===null&&(o=new He(B,u,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new He(B,u,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&R.some(D=>D.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new An(B,u),r===!0&&(c.format=kn,c.type=Si)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let D=0;D<R.length;D++){let M=R[D];M.setSize&&M.setSize(B,u),_&&M.needsDepthTexture===!0&&M.setDepthTexture&&M.setDepthTexture(c)}},this.begin=function(I,B){if(m||I.toneMapping===En&&R.length===0)return!1;if(w=B,B!==null){let u=B.width,_=B.height;(a.width!==u||a.height!==_)&&this.setSize(u,_)}return S===!1&&I.setRenderTarget(a),p=I.toneMapping,I.toneMapping=En,!0},this.hasRenderPass=function(){return S},this.end=function(I,B){I.toneMapping=p,m=!0;let u=a,_=o;for(let D=0;D<R.length;D++){let M=R[D];M.enabled!==!1&&(M.render(I,_,u,B),M.needsSwap!==!1&&(u=_,_=_===o?l:o))}if(A!==I.outputColorSpace||y!==I.toneMapping){A=I.outputColorSpace,y=I.toneMapping,f.defines={},te.getTransfer(A)===le&&(f.defines.SRGB_TRANSFER="");let D=gm[y];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=u.texture,I.setRenderTarget(w),I.render(d,g),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Fh=new Ge,Nh=new An(1,1),Uh=new Rs(1),Lh=new Ss,Oh=new Vr,kh=new Ts,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),Ah=new Float32Array(4);function as(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Se(e,n)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),Se(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),Se(e,n)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function $a(i){return i.version===0&&(i.compareFunction=nl,i.needsUpdate=!0),i}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(Nh):r=Fh,e.setTexture2D(t||r,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(Uh):r=kh,e.setTextureCube(t||r,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function Lm(i){switch(i){case 5126:return xm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return wm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return bm;case 35668:case 35672:return Cm;case 35669:case 35673:return Bm;case 5125:return Tm;case 36294:return Rm;case 36295:return Im;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Um}}function Om(i,t){i.uniform1fv(this.addr,t)}function km(i,t){let e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){let e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){let e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wm(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function Ym(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function Zm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function Km(i,t){i.uniform3uiv(this.addr,t)}function jm(i,t){i.uniform4uiv(this.addr,t)}function $m(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$a(Nh):a=Fh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oh,r[a])}function eg(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$a(Uh):a=kh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lh,r[a])}function ig(i){switch(i){case 5126:return Om;case 35664:return km;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Qm;case 35676:return zm;case 5124:case 35670:return Wm;case 35667:case 35671:return Jm;case 35668:case 35672:return Ym;case 35669:case 35673:return Xm;case 5125:return Zm;case 36294:return qm;case 36295:return Km;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}var vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lm(e.type)}},yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function xh(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){let n=i.name,s=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),a=xl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xh(e,c===void 0?new vl(o,i,t):new yl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ml(o),xh(e,f)),e=f}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rg=37297,ag=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vh=new Ht;function lg(i){te._getMatrix(vh,te.workingColorSpace,i);let t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Ms:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(t),o)}else return r}function cg(i,t){let e=lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hg={[Ho]:"Linear",[Vo]:"Reinhard",[Qo]:"Cineon",[zo]:"ACESFilmic",[Os]:"AgX",[Jo]:"Neutral",[Wo]:"Custom"};function ug(i,t){let e=hg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Za=new G;function dg(){te.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(gg,Ag)}function Ag(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wl(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(i){return i.replace(xg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vg={[Us]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function yg(i){return vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[is]:"ENVMAP_MODE_REFRACTION"};function wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sg={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Hc]:"ENVMAP_BLENDING_MIX",[Vc]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sg[i.combine]||"ENVMAP_BLENDING_NONE"}function bg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wg(e),f=Eg(e),d=fg(e),g=pg(r),A=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(y=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Yt.tonemapping_pars_fragment:"",e.toneMapping!==En?ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=wl(a),a=Mh(a,e),a=wh(a,e),o=wl(o),o=Mh(o,e),o=wh(o,e),a=Sh(a),o=Sh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=p+y+a,R=p+m+o,S=_h(s,s.VERTEX_SHADER,w),I=_h(s,s.FRAGMENT_SHADER,R);s.attachShader(A,S),s.attachShader(A,I),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function B(M){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(A)||"",U=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(I)||"",C=T.trim(),O=U.trim(),J=L.trim(),W=!0,et=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,S,I);else{let Q=yh(s,S,"vertex"),$=yh(s,I,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+C+`
`+Q+`
`+$)}else C!==""?Ot("WebGLProgram: Program Info Log:",C):(O===""||J==="")&&(et=!1);et&&(M.diagnostics={runnable:W,programLog:C,vertexShader:{log:O,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(S),s.deleteShader(I),u=new rs(s,A),_=mg(s,A)}let u;this.getUniforms=function(){return u===void 0&&B(this),u};let _;this.getAttributes=function(){return _===void 0&&B(this),_};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(A,rg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=S,this.fragmentShader=I,this}var Cg=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}};function Bg(i){return i===ri||i===Ws||i===Js}function Tg(i,t,e,n,s,r){let a=new Es,o=new Sl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return l.add(u),u===0?"uv":`uv${u}`}function A(u,_,D,M,T,U){let L=M.fog,C=T.geometry,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?M.environment:null,J=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,W=t.get(u.envMap||O,J),et=d[u.type],Q=n.precision;u.precision!==null&&(Q=n.getMaxPrecision(u.precision),Q!==u.precision&&Ot("WebGLProgram.getParameters:",u.precision,"not supported, using",Q,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,nt=$!==void 0?$.length:0,gt=0;C.morphAttributes.position!==void 0&&(gt=1),C.morphAttributes.normal!==void 0&&(gt=2),C.morphAttributes.color!==void 0&&(gt=3);let Rt,K,ft,vt;if(et){let ut=Cn[et];Rt=ut.vertexShader,K=ut.fragmentShader}else{Rt=u.vertexShader,K=u.fragmentShader;let ut=o.getVertexShaderStage(u),Kt=o.getFragmentShaderStage(u);o.update(u,ut,Kt),ft=ut.id,vt=Kt.id}let bt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=T.isInstancedMesh===!0,ce=T.isBatchedMesh===!0,Ut=!!u.map,Jt=!!u.matcap,Vt=!!W,Qt=Vt&&W.isPMREMTexture===!0,Ae=!!u.aoMap,he=!!u.lightMap,_e=!!u.bumpMap&&u.wireframe===!1,ee=!!u.normalMap,st=!!u.displacementMap,Ct=!!u.emissiveMap,It=!!u.metalnessMap,Pt=!!u.roughnessMap,se=u.anisotropy>0,F=u.clearcoat>0,qt=u.diffuseRoughness>0,Xt=u.dispersion>0,Dt=u.retroreflectivity>0,lt=u.iridescence>0,Lt=u.sheen>0,wt=u.transmission>0,Nt=se&&!!u.anisotropyMap,E=F&&!!u.clearcoatMap,x=F&&!!u.clearcoatNormalMap,k=F&&!!u.clearcoatRoughnessMap,it=qt&&!!u.diffuseRoughnessMap,j=lt&&!!u.iridescenceMap,at=lt&&!!u.iridescenceThicknessMap,rt=Lt&&!!u.sheenColorMap,q=Lt&&!!u.sheenRoughnessMap,P=!!u.specularMap,Y=!!u.specularColorMap,b=!!u.specularIntensityMap,X=wt&&!!u.transmissionMap,H=wt&&!!u.thicknessMap,ct=!!u.gradientMap,ot=!!u.alphaMap,ht=u.alphaTest>0,yt=!!u.alphaHash,kt=!!u.extensions,tt=En;u.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(tt=i.toneMapping);let _t=Qt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Bt={shaderID:et,shaderType:u.type,shaderName:u.name,vertexShader:Rt,fragmentShader:K,defines:u.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Q,batching:ce,batchingColor:ce&&T._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&T.instanceColor!==null,instancingMorph:Ft&&T.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ut,matcap:Jt,envMap:Vt,envMapMode:Vt&&W.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?_t.length-1:null,envMapSize:Qt?_t[0].width:null,aoMap:Ae,lightMap:he,bumpMap:_e,normalMap:ee,displacementMap:st,emissiveMap:Ct,normalMapObjectSpace:ee&&u.normalMapType===Wc,normalMapTangentSpace:ee&&u.normalMapType===tl,packedNormalMap:ee&&u.normalMapType===tl&&Bg(u.normalMap.format),metalnessMap:It,roughnessMap:Pt,anisotropy:se,anisotropyMap:Nt,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:qt,diffuseRoughnessMap:it,dispersion:Xt,retroreflection:Dt,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Lt,sheenColorMap:rt,sheenRoughnessMap:q,specularMap:P,specularColorMap:Y,specularIntensityMap:b,transmission:wt,transmissionMap:X,thicknessMap:H,gradientMap:ct,opaque:u.transparent===!1&&u.blending===es&&u.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:yt,combine:u.combine,mapUv:Ut&&g(u.map.channel),aoMapUv:Ae&&g(u.aoMap.channel),lightMapUv:he&&g(u.lightMap.channel),bumpMapUv:_e&&g(u.bumpMap.channel),normalMapUv:ee&&g(u.normalMap.channel),displacementMapUv:st&&g(u.displacementMap.channel),emissiveMapUv:Ct&&g(u.emissiveMap.channel),metalnessMapUv:It&&g(u.metalnessMap.channel),roughnessMapUv:Pt&&g(u.roughnessMap.channel),anisotropyMapUv:Nt&&g(u.anisotropyMap.channel),clearcoatMapUv:E&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(u.sheenRoughnessMap.channel),specularMapUv:P&&g(u.specularMap.channel),specularColorMapUv:Y&&g(u.specularColorMap.channel),specularIntensityMapUv:b&&g(u.specularIntensityMap.channel),transmissionMapUv:X&&g(u.transmissionMap.channel),thicknessMapUv:H&&g(u.thicknessMap.channel),alphaMapUv:ot&&g(u.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ee||se),vertexNormals:!!C.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(Ut||ot),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||C.attributes.normal===void 0&&ee===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:gt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ut&&u.map.isVideoTexture===!0&&te.getTransfer(u.map.colorSpace)===le,decodeVideoTextureEmissive:Ct&&u.emissiveMap.isVideoTexture===!0&&te.getTransfer(u.emissiveMap.colorSpace)===le,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===sn,flipSided:u.side===ze,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:kt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&u.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(u){let _=[];if(u.shaderID?_.push(u.shaderID):(_.push(u.customVertexShaderID),_.push(u.customFragmentShaderID)),u.defines!==void 0)for(let D in u.defines)_.push(D),_.push(u.defines[D]);return u.isRawShaderMaterial===!1&&(m(_,u),p(_,u),_.push(i.outputColorSpace)),_.push(u.customProgramCacheKey),_.join()}function m(u,_){u.push(_.precision),u.push(_.outputColorSpace),u.push(_.envMapMode),u.push(_.envMapPMREM),u.push(_.envMapMaxLod),u.push(_.envMapSize),u.push(_.mapUv),u.push(_.alphaMapUv),u.push(_.lightMapUv),u.push(_.aoMapUv),u.push(_.bumpMapUv),u.push(_.normalMapUv),u.push(_.displacementMapUv),u.push(_.emissiveMapUv),u.push(_.metalnessMapUv),u.push(_.roughnessMapUv),u.push(_.anisotropyMapUv),u.push(_.clearcoatMapUv),u.push(_.clearcoatNormalMapUv),u.push(_.clearcoatRoughnessMapUv),u.push(_.diffuseRoughnessMapUv),u.push(_.iridescenceMapUv),u.push(_.iridescenceThicknessMapUv),u.push(_.sheenColorMapUv),u.push(_.sheenRoughnessMapUv),u.push(_.specularMapUv),u.push(_.specularColorMapUv),u.push(_.specularIntensityMapUv),u.push(_.transmissionMapUv),u.push(_.thicknessMapUv),u.push(_.combine),u.push(_.fogExp2),u.push(_.sizeAttenuation),u.push(_.morphTargetsCount),u.push(_.numSunLights),u.push(_.numDirLights),u.push(_.numPointLights),u.push(_.numSpotLights),u.push(_.numSpotLightMaps),u.push(_.numHemiLights),u.push(_.numRectAreaLights),u.push(_.numSunLightShadows),u.push(_.numDirLightShadows),u.push(_.numPointLightShadows),u.push(_.numSpotLightShadows),u.push(_.numSpotLightShadowsWithMaps),u.push(_.numLightProbes),u.push(_.numLightProbeGrids),u.push(_.shadowMapType),u.push(_.toneMapping),u.push(_.numClippingPlanes),u.push(_.numClipIntersection),u.push(_.depthPacking)}function p(u,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function w(u){let _=d[u.type],D;if(_){let M=Cn[_];D=ah.clone(M.uniforms)}else D=u.uniforms;return D}function R(u,_){let D=h.get(_);return D!==void 0?++D.usedTimes:(D=new bg(i,_,u,s),c.push(D),h.set(_,D)),D}function S(u){if(--u.usedTimes===0){let _=c.indexOf(u);c[_]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function I(u){o.remove(u)}function B(){o.dispose()}return{getParameters:A,getProgramCacheKey:y,getUniforms:w,acquireProgram:R,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:B}}function Rg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,A,y,m,p){let w=i[t];return w===void 0?(w={id:d.id,object:d,geometry:g,material:A,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[t]=w):(w.id=d.id,w.object=d,w.geometry=g,w.material=A,w.materialVariant=a(d),w.groupOrder=y,w.renderOrder=d.renderOrder,w.z=m,w.group=p),t++,w}function l(d,g,A,y,m,p,w){w.reversedDepth===!0&&(m=-m);let R=o(d,g,A,y,m,p);A.transmission>0?n.push(R):A.transparent===!0?s.push(R):e.push(R)}function c(d,g,A,y,m,p){let w=o(d,g,A,y,m,p);A.transmission>0?n.unshift(w):A.transparent===!0?s.unshift(w):e.unshift(w)}function h(d,g){e.length>1&&e.sort(d||Ig),n.length>1&&n.sort(g||bh),s.length>1&&s.sort(g||bh)}function f(){for(let d=t,g=i.length;d<g;d++){let A=i[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ch,i.set(n,[a])):s>=r.length?(a=new Ch,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ne};break;case"SpotLight":e={position:new G,direction:new G,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ng=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lg(i){let t=new Pg,e=Fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new fe,a=new fe;function o(c){let h=0,f=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let g=0,A=0,y=0,m=0,p=0,w=0,R=0,S=0,I=0,B=0,u=0,_=0,D=0,M=0;c.sort(Ug);for(let U=0,L=c.length;U<L;U++){let C=c[U],O=C.color,J=C.intensity,W=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ri?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*J,f+=O.g*J,d+=O.b*J;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(C.sh.coefficients[Q],J);M++}else if(C.isSunLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,nt=e.get(C);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[A]=nt,n.sunShadowMap[A]=et;let gt=$.getViewportCount();for(let Rt=0;Rt<gt;Rt++)n.sunShadowMatrix[y+Rt]=$.getMatrix(Rt),n.sunShadowCascade[y+Rt]=$._cascadeData[Rt];y+=gt,A++}n.sun[g]=Q,g++}else if(C.isDirectionalLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,nt=e.get(C);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=C.shadow.matrix,I++}n.directional[m]=Q,m++}else if(C.isSpotLight){let Q=t.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(O).multiplyScalar(J),Q.distance=W,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,n.spot[w]=Q;let $=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,$.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[w]=$.matrix,C.castShadow){let nt=e.get(C);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.spotShadow[w]=nt,n.spotShadowMap[w]=et,u++}w++}else if(C.isRectAreaLight){let Q=t.get(C);Q.color.copy(O).multiplyScalar(J),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),n.rectArea[R]=Q,R++}else if(C.isPointLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let $=C.shadow,nt=e.get(C);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,n.pointShadow[p]=nt,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=C.shadow.matrix,B++}n.point[p]=Q,p++}else if(C.isHemisphereLight){let Q=t.get(C);Q.skyColor.copy(C.color).multiplyScalar(J),Q.groundColor.copy(C.groundColor).multiplyScalar(J),n.hemi[S]=Q,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==g||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==w||T.rectAreaLength!==R||T.hemiLength!==S||T.numSunShadows!==A||T.numDirectionalShadows!==I||T.numPointShadows!==B||T.numSpotShadows!==u||T.numSpotMaps!==_||T.numLightProbes!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=w,n.rectArea.length=R,n.point.length=p,n.hemi.length=S,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+_-D,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=M,T.sunLength=g,T.directionalLength=m,T.pointLength=p,T.spotLength=w,T.rectAreaLength=R,T.hemiLength=S,T.numSunShadows=A,T.numDirectionalShadows=I,T.numPointShadows=B,T.numSpotShadows=u,T.numSpotMaps=_,T.numLightProbes=M,n.version=Ng++)}function l(c,h){let f=0,d=0,g=0,A=0,y=0,m=0,p=h.matrixWorldInverse;for(let w=0,R=c.length;w<R;w++){let S=c[w];if(S.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),d++}else if(S.isSpotLight){let I=n.spot[A];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),A++}else if(S.isRectAreaLight){let I=n.rectArea[y];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let I=n.point[g];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),g++}else if(S.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Bh(i){let t=new Lg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Og(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bh(i),t.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`,Hg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Vg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Th=new fe,Xs=new G,_l=new G;function Qg(i,t,e){let n=new xi,s=new Wt,r=new Wt,a=new ae,o=new Yr,l=new Xr,c={},h=e.maxTextureSize,f={[ii]:ze,[ze]:ii,[sn]:sn},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:kg,fragmentShader:Gg}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let A=new Xe;A.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ve(A,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(B,u,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||B.length===0)return;this.type===Sc&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let D=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==this.type;L&&u.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=B.length;C<O;C++){let J=B[C],W=J.shadow;if(W===void 0){Ot("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let et=W.getFrameExtents();s.multiply(et),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,W.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ts){if(J.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new He(s.x,s.y,{format:ri,type:_n,minFilter:Te,magFilter:Te,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new An(s.x,s.y,rn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Un,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ve,W.map.depthTexture.magFilter=ve}else J.isPointLight?(W.map=new qs(s.x),W.map.depthTexture=new Rs(s.x,xn)):(W.map=new He(s.x,s.y),W.map.depthTexture=new An(s.x,s.y,xn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Un,this.type===Us?(W.map.depthTexture.compareFunction=Q?el:Ys,W.map.depthTexture.minFilter=Te,W.map.depthTexture.magFilter=Te):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ve,W.map.depthTexture.magFilter=ve);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,_);let nt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:_.layers;for(let gt=0;gt<$;gt++){let Rt=W.getCamera(gt);if(J.isPointLight){let K=W.camera,ft=W.matrix,vt=J.distance||K.far;vt!==K.far&&(K.far=vt,K.updateProjectionMatrix()),Xs.setFromMatrixPosition(J.matrixWorld),K.position.copy(Xs),_l.copy(K.position),_l.add(Hg[gt]),K.up.copy(Vg[gt]),K.lookAt(_l),K.updateMatrixWorld(),ft.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Th.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Th,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(W.map),i.clear());let K=W.getViewport(gt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}n=W.getFrustum(gt),S(u,_,Rt,J,nt,this.type)}W.isPointLightShadow!==!0&&this.type===ts&&w(W,_),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,M,T)};function w(B,u){let _=t.update(y);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,g.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),B.mapPass===null?B.mapPass=new He(s.x,s.y,{format:ri,type:_n}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),d.uniforms.shadow_pass.value=B.map.depthTexture,d.uniforms.resolution.value.set(B.map.width,B.map.height),d.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(u,null,_,d,y,null),g.uniforms.shadow_pass.value=B.mapPass.texture,g.uniforms.resolution.value.set(B.map.width,B.map.height),g.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(u,null,_,g,y,null)}function R(B,u,_,D){let M=null,T=_.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(T!==void 0)M=T;else if(M=_.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let U=M.uuid,L=u.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let O=C[L];O===void 0&&(O=M.clone(),C[L]=O,u.addEventListener("dispose",I)),M=O}if(M.visible=u.visible,M.wireframe=u.wireframe,D===ts?M.side=u.shadowSide!==null?u.shadowSide:u.side:M.side=u.shadowSide!==null?u.shadowSide:f[u.side],M.alphaMap=u.alphaMap,M.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,M.map=u.map,M.clipShadows=u.clipShadows,M.clippingPlanes=u.clippingPlanes,M.clipIntersection=u.clipIntersection,M.displacementMap=u.displacementMap,M.displacementScale=u.displacementScale,M.displacementBias=u.displacementBias,M.wireframeLinewidth=u.wireframeLinewidth,M.linewidth=u.linewidth,_.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=_}return M}function S(B,u,_,D,M,T){if(B.visible===!1)return;if(B.layers.test(M)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===ts)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,B.matrixWorld);let C=t.update(B),O=B.material;if(Array.isArray(O)){let J=C.groups;for(let W=0,et=J.length;W<et;W++){let Q=J[W],$=O[Q.materialIndex];if($&&$.visible){let nt=R(B,$,D,T);B.onBeforeShadow(i,B,u,_,C,nt,Q),i.renderBufferDirect(_,null,C,nt,B,Q),B.onAfterShadow(i,B,u,_,C,nt,Q)}}}else if(O.visible){let J=R(B,O,D,T);B.onBeforeShadow(i,B,u,_,C,J,null),i.renderBufferDirect(_,null,C,J,B,null),B.onAfterShadow(i,B,u,_,C,J,null)}}let L=B.children;for(let C=0,O=L.length;C<O;C++)S(L[C],u,_,D,M,T)}function I(B){B.target.removeEventListener("dispose",I);for(let _ in c){let D=c[_],M=B.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}function zg(i,t){function e(){let b=!1,X=new ae,H=null,ct=new ae(0,0,0,0);return{setMask:function(ot){H!==ot&&!b&&(i.colorMask(ot,ot,ot,ot),H=ot)},setLocked:function(ot){b=ot},setClear:function(ot,ht,yt,kt,tt){tt===!0&&(ot*=kt,ht*=kt,yt*=kt),X.set(ot,ht,yt,kt),ct.equals(X)===!1&&(i.clearColor(ot,ht,yt,kt),ct.copy(X))},reset:function(){b=!1,H=null,ct.set(-1,0,0,0)}}}function n(){let b=!1,X=!1,H=null,ct=null,ot=null;return{setReversed:function(ht){if(X!==ht){let yt=t.get("EXT_clip_control");ht?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let kt=ot;ot=null,this.setClear(kt)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ht){H!==ht&&!b&&(i.depthMask(ht),H=ht)},setFunc:function(ht){if(X&&(ht=nh[ht]),ct!==ht){switch(ht){case Rr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Pr:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ht}},setLocked:function(ht){b=ht},setClear:function(ht){ot!==ht&&(ot=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){b=!1,H=null,ct=null,ot=null,X=!1}}}function s(){let b=!1,X=null,H=null,ct=null,ot=null,ht=null,yt=null,kt=null,tt=null;return{setTest:function(_t){b||(_t?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(_t){X!==_t&&!b&&(i.stencilMask(_t),X=_t)},setFunc:function(_t,Bt,ut){(H!==_t||ct!==Bt||ot!==ut)&&(i.stencilFunc(_t,Bt,ut),H=_t,ct=Bt,ot=ut)},setOp:function(_t,Bt,ut){(ht!==_t||yt!==Bt||kt!==ut)&&(i.stencilOp(_t,Bt,ut),ht=_t,yt=Bt,kt=ut)},setLocked:function(_t){b=_t},setClear:function(_t){tt!==_t&&(i.clearStencil(_t),tt=_t)},reset:function(){b=!1,X=null,H=null,ct=null,ot=null,ht=null,yt=null,kt=null,tt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},g=new WeakMap,A=[],y=null,m=!1,p=null,w=null,R=null,S=null,I=null,B=null,u=null,_=new ne(0,0,0),D=0,M=!1,T=null,U=null,L=null,C=null,O=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=et>=1):Q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=et>=2);let $=null,nt={},gt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),K=new ae().fromArray(gt),ft=new ae().fromArray(Rt);function vt(b,X,H,ct){let ot=new Uint8Array(4),ht=i.createTexture();i.bindTexture(b,ht),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<H;yt++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(X+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return ht}let bt={};bt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Vi),_e(!1),ee(No),pt(i.CULL_FACE),Ae(yi);function pt(b){h[b]!==!0&&(i.enable(b),h[b]=!0)}function Ft(b){h[b]!==!1&&(i.disable(b),h[b]=!1)}function ce(b,X){return d[b]!==X?(i.bindFramebuffer(b,X),d[b]=X,b===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=X),b===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Ut(b,X){let H=A,ct=!1;if(b){H=g.get(X),H===void 0&&(H=[],g.set(X,H));let ot=b.textures;if(H.length!==ot.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,yt=ot.length;ht<yt;ht++)H[ht]=i.COLOR_ATTACHMENT0+ht;H.length=ot.length,ct=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,ct=!0);ct&&i.drawBuffers(H)}function Jt(b){return y!==b?(i.useProgram(b),y=b,!0):!1}let Vt={[Mi]:i.FUNC_ADD,[Ec]:i.FUNC_SUBTRACT,[bc]:i.FUNC_REVERSE_SUBTRACT};Vt[Cc]=i.MIN,Vt[Bc]=i.MAX;let Qt={[Tc]:i.ZERO,[Ls]:i.ONE,[Rc]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[Uc]:i.SRC_ALPHA_SATURATE,[Fc]:i.DST_COLOR,[Dc]:i.DST_ALPHA,[Ic]:i.ONE_MINUS_SRC_COLOR,[ns]:i.ONE_MINUS_SRC_ALPHA,[Nc]:i.ONE_MINUS_DST_COLOR,[Pc]:i.ONE_MINUS_DST_ALPHA,[Lc]:i.CONSTANT_COLOR,[Oc]:i.ONE_MINUS_CONSTANT_COLOR,[kc]:i.CONSTANT_ALPHA,[Gc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(b,X,H,ct,ot,ht,yt,kt,tt,_t){if(b===yi){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),b!==la){if(b!==p||_t!==M){if((w!==Mi||I!==Mi)&&(i.blendEquation(i.FUNC_ADD),w=Mi,I=Mi),_t)switch(b){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",b);break}else switch(b){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lo:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",b);break}R=null,S=null,B=null,u=null,_.set(0,0,0),D=0,p=b,M=_t}return}ot=ot||X,ht=ht||H,yt=yt||ct,(X!==w||ot!==I)&&(i.blendEquationSeparate(Vt[X],Vt[ot]),w=X,I=ot),(H!==R||ct!==S||ht!==B||yt!==u)&&(i.blendFuncSeparate(Qt[H],Qt[ct],Qt[ht],Qt[yt]),R=H,S=ct,B=ht,u=yt),(kt.equals(_)===!1||tt!==D)&&(i.blendColor(kt.r,kt.g,kt.b,tt),_.copy(kt),D=tt),p=b,M=!1}function he(b,X){b.side===sn?Ft(i.CULL_FACE):pt(i.CULL_FACE);let H=b.side===ze;X&&(H=!H),_e(H),b.blending===es&&b.transparent===!1?Ae(yi):Ae(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let ct=b.stencilWrite;o.setTest(ct),ct&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Ct(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(b){T!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),T=b)}function ee(b){b!==Mc?(pt(i.CULL_FACE),b!==U&&(b===No?i.cullFace(i.BACK):b===wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),U=b}function st(b){b!==L&&(W&&i.lineWidth(b),L=b)}function Ct(b,X,H){b?(pt(i.POLYGON_OFFSET_FILL),(C!==X||O!==H)&&(C=X,O=H,a.getReversed()&&(X=-X,H=-H),i.polygonOffset(X,H))):Ft(i.POLYGON_OFFSET_FILL)}function It(b){b?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Pt(b){b===void 0&&(b=i.TEXTURE0+J-1),$!==b&&(i.activeTexture(b),$=b)}function se(b,X,H){H===void 0&&($===null?H=i.TEXTURE0+J-1:H=$);let ct=nt[H];ct===void 0&&(ct={type:void 0,texture:void 0},nt[H]=ct),(ct.type!==b||ct.texture!==X)&&($!==H&&(i.activeTexture(H),$=H),i.bindTexture(b,X||bt[b]),ct.type=b,ct.texture=X)}function F(){let b=nt[$];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(b){Gt("WebGLState:",b)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(b){Gt("WebGLState:",b)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(b){Gt("WebGLState:",b)}}function lt(){try{i.texSubImage3D(...arguments)}catch(b){Gt("WebGLState:",b)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(b){Gt("WebGLState:",b)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(b){Gt("WebGLState:",b)}}function Nt(){try{i.texStorage2D(...arguments)}catch(b){Gt("WebGLState:",b)}}function E(){try{i.texStorage3D(...arguments)}catch(b){Gt("WebGLState:",b)}}function x(){try{i.texImage2D(...arguments)}catch(b){Gt("WebGLState:",b)}}function k(){try{i.texImage3D(...arguments)}catch(b){Gt("WebGLState:",b)}}function it(b){return f[b]!==void 0?f[b]:i.getParameter(b)}function j(b,X){f[b]!==X&&(i.pixelStorei(b,X),f[b]=X)}function at(b){K.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),K.copy(b))}function rt(b){ft.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),ft.copy(b))}function q(b,X){let H=c.get(X);H===void 0&&(H=new WeakMap,c.set(X,H));let ct=H.get(b);ct===void 0&&(ct=i.getUniformBlockIndex(X,b.name),i.uniformBlockBinding(X,ct,ct),H.set(b,ct))}function P(b,X,H){let ot=c.get(X).get(b);l[ot]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,H),l[ot]=H)}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,nt={},d={},l={},g=new WeakMap,A=[],y=null,m=!1,p=null,w=null,R=null,S=null,I=null,B=null,u=null,_=new ne(0,0,0),D=0,M=!1,T=null,U=null,L=null,C=null,O=null,K.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ft,bindFramebuffer:ce,drawBuffers:Ut,useProgram:Jt,setBlending:Ae,setMaterial:he,setFlipSided:_e,setCullFace:ee,setLineWidth:st,setPolygonOffset:Ct,setScissorTest:It,activeTexture:Pt,bindTexture:se,unbindTexture:F,compressedTexImage2D:qt,compressedTexImage3D:Xt,texImage2D:x,texImage3D:k,pixelStorei:j,getParameter:it,updateUBOMapping:q,uniformBlockBinding:P,texStorage2D:Nt,texStorage3D:E,texSubImage2D:Dt,texSubImage3D:lt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:wt,scissor:at,viewport:rt,reset:Y}}function Wg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,f=new Set,d,g=new WeakMap,A=new Set,y=new FinalizationRegistry(E=>A.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):Qi("canvas")}function w(E,x,k){let it=1,j=Nt(E);if((j.width>k||j.height>k)&&(it=k/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let at=Math.floor(it*j.width),rt=Math.floor(it*j.height);d===void 0&&(d=p(at,rt));let q=x?p(at,rt):d;return q.width=at,q.height=rt,q.getContext("2d").drawImage(E,0,0,at,rt),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+rt+")."),q}else return"data"in E&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function R(E){return E.generateMipmaps}function S(E){i.generateMipmap(E)}function I(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(E,x,k,it,j,at=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let rt;it&&(rt=t.get("EXT_texture_norm16"),rt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8),k===i.UNSIGNED_SHORT&&rt&&(q=rt.R16_EXT),k===i.SHORT&&rt&&(q=rt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),x===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8),k===i.UNSIGNED_SHORT&&rt&&(q=rt.RG16_EXT),k===i.SHORT&&rt&&(q=rt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_SHORT&&rt&&(q=rt.RGB16_EXT),k===i.SHORT&&rt&&(q=rt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let P=at?Ms:te.getTransfer(j);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=P===le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&rt&&(q=rt.RGBA16_EXT),k===i.SHORT&&rt&&(q=rt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function u(E,x){let k;return E?x===null||x===xn||x===Si?k=i.DEPTH24_STENCIL8:x===rn?k=i.DEPTH32F_STENCIL8:x===si&&(k=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xn||x===Si?k=i.DEPTH_COMPONENT24:x===rn?k=i.DEPTH_COMPONENT32F:x===si&&(k=i.DEPTH_COMPONENT16),k}function _(E,x){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==ve&&E.minFilter!==Te?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function D(E){let x=new WeakRef(E);n.get(E).__ref=x,A.add(x),y.register(E,x,x)}function M(E){let x=n.get(E).__ref;x!==void 0&&(A.delete(x),y.unregister(x))}function T(E){L(E.target)}function U(E){C(E.target)}function L(E){E.removeEventListener("dispose",T),M(E),J(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function C(E){E.removeEventListener("dispose",U),M(E),et(E)}function O(){for(let E of A){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):L(x))}A.clear(),f.clear()}function J(E){let x=n.get(E);if(x.__webglInit===void 0)return;let k=E.source,it=g.get(k);if(it){let j=it[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(E),Object.keys(it).length===0&&g.delete(k)}n.remove(E)}function W(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let k=E.source,it=g.get(k);delete it[x.__cacheKey],a.memory.textures--}function et(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&L(k),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let at=0;at<x.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[j][at]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=E.textures;for(let j=0,at=it.length;j<at;j++){let rt=n.get(it[j]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(it[j])}n.remove(E)}let Q=0;function $(){Q=0}function nt(){return Q}function gt(E){Q=E}function Rt(){let E=Q;return E>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,E}function K(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function ft(E,x){let k=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let it=E.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,E,x);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function vt(E,x){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){he(k,E,x);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function bt(E,x){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){he(k,E,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function pt(E,x){let k=n.get(E);if(E.version>0&&k.__version!==E.version){_e(k,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let Ft={[Lr]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},ce={[ve]:i.NEAREST,[Qc]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Ut={[Yc]:i.NEVER,[nl]:i.ALWAYS,[Xc]:i.LESS,[Ys]:i.LEQUAL,[Zc]:i.EQUAL,[el]:i.GEQUAL,[qc]:i.GREATER,[Kc]:i.NOTEQUAL};function Jt(E,x){if(x.type===rn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Te||x.magFilter===ua||x.magFilter===ks||x.magFilter===On||x.minFilter===Te||x.minFilter===ua||x.minFilter===ks||x.minFilter===On)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ve||x.minFilter!==ks&&x.minFilter!==On||x.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Vt(E,x){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T),D(x));let it=x.source,j=g.get(it);j===void 0&&(j={},g.set(it,j));let at=K(x);if(at!==E.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[at].usedTimes++;let rt=j[E.__cacheKey];rt!==void 0&&(j[E.__cacheKey].usedTimes--,rt.usedTimes===0&&W(x)),E.__cacheKey=at,E.__webglTexture=j[at].texture}return k}function Qt(E,x,k){return Math.floor(Math.floor(E/k)/x)}function Ae(E,x,k,it){let at=E.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,it,x.data);else{at.sort((b,X)=>b.start-X.start);let rt=0;for(let b=1;b<at.length;b++){let X=at[rt],H=at[b],ct=X.start+X.count,ot=Qt(H.start,x.width,4),ht=Qt(X.start,x.width,4);H.start<=ct+1&&ot===ht&&Qt(H.start+H.count-1,x.width,4)===ot?X.count=Math.max(X.count,H.start+H.count-X.start):(++rt,at[rt]=H)}at.length=rt+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),P=e.getParameter(i.UNPACK_SKIP_PIXELS),Y=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let b=0,X=at.length;b<X;b++){let H=at[b],ct=Math.floor(H.start/4),ot=Math.ceil(H.count/4),ht=ct%x.width,yt=Math.floor(ct/x.width),kt=ot,tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,ht,yt,kt,tt,k,it,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,P),e.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function he(E,x,k){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let j=Vt(E,x),at=x.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+k);let rt=n.get(at);if(at.version!==rt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let tt=te.getPrimaries(te.workingColorSpace),_t=x.colorSpace===vn?null:te.getPrimaries(x.colorSpace),Bt=x.colorSpace===vn||tt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let P=w(x.image,!1,s.maxTextureSize);P=wt(x,P);let Y=r.convert(x.format,x.colorSpace),b=r.convert(x.type),X=B(x.internalFormat,Y,b,x.normalized,x.colorSpace,x.isVideoTexture);Jt(it,x);let H,ct=x.mipmaps,ot=x.isVideoTexture!==!0,ht=rt.__version===void 0||j===!0,yt=at.dataReady,kt=_(x,P);if(x.isDepthTexture)X=u(x.format===kn,x.type),ht&&(ot?e.texStorage2D(i.TEXTURE_2D,1,X,P.width,P.height):e.texImage2D(i.TEXTURE_2D,0,X,P.width,P.height,0,Y,b,null));else if(x.isDataTexture)if(ct.length>0){ot&&ht&&e.texStorage2D(i.TEXTURE_2D,kt,X,ct[0].width,ct[0].height);for(let tt=0,_t=ct.length;tt<_t;tt++)H=ct[tt],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,Y,b,H.data):e.texImage2D(i.TEXTURE_2D,tt,X,H.width,H.height,0,Y,b,H.data);x.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(i.TEXTURE_2D,kt,X,P.width,P.height),yt&&Ae(x,P,Y,b)):e.texImage2D(i.TEXTURE_2D,0,X,P.width,P.height,0,Y,b,P.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,X,ct[0].width,ct[0].height,P.depth);for(let tt=0,_t=ct.length;tt<_t;tt++)if(H=ct[tt],x.format!==an)if(Y!==null)if(ot){if(yt)if(x.layerUpdates.size>0){let Bt=dl(H.width,H.height,x.format,x.type);for(let ut of x.layerUpdates){let Kt=H.data.subarray(ut*Bt/H.data.BYTES_PER_ELEMENT,(ut+1)*Bt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,ut,H.width,H.height,1,Y,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,H.width,H.height,P.depth,Y,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,X,H.width,H.height,P.depth,0,H.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,H.width,H.height,P.depth,Y,b,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,X,H.width,H.height,P.depth,0,Y,b,H.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(i.TEXTURE_2D,kt,X,ct[0].width,ct[0].height);for(let tt=0,_t=ct.length;tt<_t;tt++)H=ct[tt],x.format!==an?Y!==null?ot?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,Y,H.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,X,H.width,H.height,0,H.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?yt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,Y,b,H.data):e.texImage2D(i.TEXTURE_2D,tt,X,H.width,H.height,0,Y,b,H.data)}else if(x.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,X,P.width,P.height,P.depth),yt)if(x.layerUpdates.size>0){let tt=dl(P.width,P.height,x.format,x.type);for(let _t of x.layerUpdates){let Bt=P.data.subarray(_t*tt/P.data.BYTES_PER_ELEMENT,(_t+1)*tt/P.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,P.width,P.height,1,Y,b,Bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,Y,b,P.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,P.width,P.height,P.depth,0,Y,b,P.data);else if(x.isData3DTexture)ot?(ht&&e.texStorage3D(i.TEXTURE_3D,kt,X,P.width,P.height,P.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,Y,b,P.data)):e.texImage3D(i.TEXTURE_3D,0,X,P.width,P.height,P.depth,0,Y,b,P.data);else if(x.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(i.TEXTURE_2D,kt,X,P.width,P.height);else{let tt=P.width,_t=P.height;for(let Bt=0;Bt<kt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,X,tt,_t,0,Y,b,null),tt>>=1,_t>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let tt=i.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),P.parentNode!==tt){tt.appendChild(P),f.add(x),tt.onpaint=_t=>{let Bt=_t.changedElements;for(let ut of f)Bt.includes(ut.image)&&(ut.needsUpdate=!0)},tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,P);else{let Bt=i.RGBA,ut=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,ut,Kt,P)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ot&&ht){let tt=Nt(ct[0]);e.texStorage2D(i.TEXTURE_2D,kt,X,tt.width,tt.height)}for(let tt=0,_t=ct.length;tt<_t;tt++)H=ct[tt],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Y,b,H):e.texImage2D(i.TEXTURE_2D,tt,X,Y,b,H);x.generateMipmaps=!1}else if(ot){if(ht){let tt=Nt(P);e.texStorage2D(i.TEXTURE_2D,kt,X,tt.width,tt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,b,P)}else e.texImage2D(i.TEXTURE_2D,0,X,Y,b,P);R(x)&&x.mipmapsAutoUpdate===!0&&S(it),rt.__version=at.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function _e(E,x,k){if(x.image.length!==6)return;let it=Vt(E,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let at=n.get(j);if(j.version!==at.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let rt=te.getPrimaries(te.workingColorSpace),q=x.colorSpace===vn?null:te.getPrimaries(x.colorSpace),P=x.colorSpace===vn||rt===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let Y=x.isCompressedTexture||x.image[0].isCompressedTexture,b=x.image[0]&&x.image[0].isDataTexture,X=[];for(let ut=0;ut<6;ut++)!Y&&!b?X[ut]=w(x.image[ut],!0,s.maxCubemapSize):X[ut]=b?x.image[ut].image:x.image[ut],X[ut]=wt(x,X[ut]);let H=X[0],ct=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),ht=B(x.internalFormat,ct,ot,x.normalized,x.colorSpace),yt=x.isVideoTexture!==!0,kt=at.__version===void 0||it===!0,tt=j.dataReady,_t=_(x,H);Jt(i.TEXTURE_CUBE_MAP,x);let Bt;if(x.isDepthTexture){if(ht=u(x.format===kn,x.type),kt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,H.width,H.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,H.width,H.height,0,ct,ot,null)}else if(Y){yt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ht,H.width,H.height);for(let ut=0;ut<6;ut++){Bt=X[ut].mipmaps;for(let Kt=0;Kt<Bt.length;Kt++){let ge=Bt[Kt];x.format!==an?ct!==null?yt?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt,0,0,ge.width,ge.height,ct,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt,ht,ge.width,ge.height,0,ge.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt,0,0,ge.width,ge.height,ct,ot,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt,ht,ge.width,ge.height,0,ct,ot,ge.data)}}}else{if(Bt=x.mipmaps,yt&&kt){Bt.length>0&&_t++;let ut=Nt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ht,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(b){yt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,X[ut].width,X[ut].height,ct,ot,X[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,X[ut].width,X[ut].height,0,ct,ot,X[ut].data);for(let Kt=0;Kt<Bt.length;Kt++){let un=Bt[Kt].image[ut].image;yt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt+1,0,0,un.width,un.height,ct,ot,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt+1,ht,un.width,un.height,0,ct,ot,un.data)}}else{yt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ct,ot,X[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,ct,ot,X[ut]);for(let Kt=0;Kt<Bt.length;Kt++){let ge=Bt[Kt];yt?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt+1,0,0,ct,ot,ge.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Kt+1,ht,ct,ot,ge.image[ut])}}}R(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),at.__version=j.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ee(E,x,k,it,j,at){let rt=r.convert(k.format,k.colorSpace),q=r.convert(k.type),P=B(k.internalFormat,rt,q,k.normalized,k.colorSpace),Y=n.get(x),b=n.get(k);if(b.__renderTarget=x,!Y.__hasExternalTextures){let X=Math.max(1,x.width>>at),H=Math.max(1,x.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,P,X,H,x.depth,0,rt,q,null):e.texImage2D(j,at,P,X,H,0,rt,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,b.__webglTexture,0,Dt(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,b.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(E,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let it=x.depthTexture,j=it&&it.isDepthTexture?it.type:null,at=u(x.stencilBuffer,j),rt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(x),at,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,E)}else{let it=x.textures;for(let j=0;j<it.length;j++){let at=it[j],rt=r.convert(at.format,at.colorSpace),q=r.convert(at.type),P=B(at.internalFormat,rt,q,at.normalized,at.colorSpace);lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(x),P,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(x),P,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,P,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(E,x,k){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let at=it?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),it?pt(x.depthTexture,0):ft(x.depthTexture,0);let rt=j.__webglTexture,q=Dt(x),P=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Y=x.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Un)lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,P,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,Y,P,rt,0);else if(x.depthTexture.format===kn)lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,P,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,Y,P,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(E){let x=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=it}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ct(x.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Ct(x.__webglFramebuffer[0],E,0):Ct(x.__webglFramebuffer,E,0);else if(k){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),st(x.__webglDepthbuffer[it],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),st(x.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(E,x,k){let it=n.get(E);x!==void 0&&ee(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&It(E)}function se(E){let x=E.texture,k=n.get(E),it=n.get(x);E.addEventListener("dispose",U),D(E);let j=E.textures,at=E.isWebGLCubeRenderTarget===!0,rt=j.length>1;if(rt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let P=0;P<x.mipmaps.length;P++)k.__webglFramebuffer[q][P]=i.createFramebuffer()}else k.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)k.__webglFramebuffer[q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(rt)for(let q=0,P=j.length;q<P;q++){let Y=n.get(j[q]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&lt(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<j.length;q++){let P=j[q];k.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let Y=r.convert(P.format,P.colorSpace),b=r.convert(P.type),X=B(P.internalFormat,Y,b,P.normalized,P.colorSpace,E.isXRRenderTarget===!0),H=Dt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,k.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),st(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)ee(k.__webglFramebuffer[q][P],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,P);else ee(k.__webglFramebuffer[q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let q=0,P=j.length;q<P;q++){let Y=j[q],b=n.get(Y),X=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,b.__webglTexture),Jt(X,Y),ee(k.__webglFramebuffer,E,Y,i.COLOR_ATTACHMENT0+q,X,0),R(Y)&&S(X)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,it.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let P=0;P<x.mipmaps.length;P++)ee(k.__webglFramebuffer[P],E,x,i.COLOR_ATTACHMENT0,q,P);else ee(k.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,q,0);R(x)?S(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&It(E)}function F(E){let x=E.textures;for(let k=0,it=x.length;k<it;k++){let j=x[k];if(R(j)&&j.mipmapsAutoUpdate===!0){let at=I(E),rt=n.get(j).__webglTexture;e.bindTexture(at,rt),S(at),e.unbindTexture()}}}let qt=[];function Xt(E){if(E.samples>0){if(lt(E)===!1){let x=E.textures,k=E.width,it=E.height,j=i.COLOR_BUFFER_BIT,at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(E),q=x.length>1;if(q)for(let Y=0;Y<x.length;Y++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Y=0;Y<x.length;Y++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y]);let b=n.get(x[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,b,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,j,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+Y),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&qt.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let Y=0;Y<x.length;Y++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Y]);let b=n.get(x[Y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,b,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Dt(E){return Math.min(s.maxSamples,E.samples)}function lt(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Lt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function wt(E,x){let k=E.colorSpace,it=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==ys&&k!==vn&&(te.getTransfer(k)===le?(it!==an||j!==We)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),x}function Nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=gt,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=bt,this.setTextureCube=pt,this.rebindTextures=Pt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=lt,this.dispose=O}function Jg(i,t){function e(n,s=vn){let r,a=te.getTransfer(s);if(n===We)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ko)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xo)return i.BYTE;if(n===Zo)return i.SHORT;if(n===si)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===jo)return i.ALPHA;if(n===$o)return i.RGB;if(n===an)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===Gs)return i.RED;if(n===ma)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===ga)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Hs||n===Vs||n===Qs||n===zs)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===_a||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===wa||n===Sa||n===Ea||n===ba||n===Ws||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===wa)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ws)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===Ta||n===Ra||n===Ia||n===Da||n===Pa||n===Fa||n===Na||n===Ua||n===La||n===Oa||n===ka||n===Ga||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Qa||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Va)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===Ja||n===Js||n===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Is(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:Yg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,A=null,y=typeof XRWebGLBinding<"u",m=new bl,p={},w=e.getContextAttributes(),R=null,S=null,I=[],B=[],u=new Wt,_=null,D=null,M=new Ne;M.viewport=new ae;let T=new Ne;T.viewport=new ae;let U=[M,T],L=new aa,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ft=I[K];return ft===void 0&&(ft=new Yi,I[K]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(K){let ft=I[K];return ft===void 0&&(ft=new Yi,I[K]=ft),ft.getGripSpace()},this.getHand=function(K){let ft=I[K];return ft===void 0&&(ft=new Yi,I[K]=ft),ft.getHandSpace()};function J(K){let ft=B.indexOf(K.inputSource);if(ft===-1)return;let vt=I[ft];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let K=0;K<I.length;K++){let ft=B[K];ft!==null&&(B[K]=null,I[K].disconnect(ft))}C=null,O=null,m.reset();for(let K in p)delete p[K];if(t.setRenderTarget(R),g=null,d=null,f=null,s=null,S=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(u.width,u.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(u),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,bt=null,pt=null;w.depth&&(pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=w.stencil?kn:Un,bt=w.stencil?Si:xn);let Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new He(d.textureWidth,d.textureHeight,{format:an,type:We,depthTexture:new An(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new He(g.framebufferWidth,g.framebufferHeight,{format:an,type:We,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(K){for(let ft=0;ft<K.removed.length;ft++){let vt=K.removed[ft],bt=B.indexOf(vt);bt>=0&&(B[bt]=null,I[bt].disconnect(vt))}for(let ft=0;ft<K.added.length;ft++){let vt=K.added[ft],bt=B.indexOf(vt);if(bt===-1){for(let Ft=0;Ft<I.length;Ft++)if(Ft>=B.length){B.push(vt),bt=Ft;break}else if(B[Ft]===null){B[Ft]=vt,bt=Ft;break}if(bt===-1)break}let pt=I[bt];pt&&pt.connect(vt)}}function Q(K,ft){ft===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ft.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ft=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),L.near=T.near=M.near=ft,L.far=T.far=M.far=vt,(C!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,O=L.far),L.layers.mask=K.layers.mask|6,M.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let bt=K.parent,pt=L.cameras;Q(L,bt);for(let Ft=0;Ft<pt.length;Ft++)Q(pt[Ft],bt);L.projectionMatrix.copy(M.projectionMatrix),L.projectionMatrixInverse.copy(M.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),$(K,L,bt)};function $(K,ft,vt){vt===null?K.matrix.copy(ft.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ft.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ft.projectionMatrix),K.projectionMatrixInverse.copy(ft.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let nt=null;function gt(K,ft){if(h=ft.getViewerPose(c||a),A=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let bt=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let Ut=0;Ut<vt.length;Ut++){let Jt=vt[Ut],Vt=null;if(g!==null)Vt=g.getViewport(Jt);else{let Ae=f.getViewSubImage(d,Jt);Vt=Ae.viewport,Ut===0&&(t.setRenderTargetTextures(S,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(S))}let Qt=U[Ut];Qt===void 0&&(Qt=new Ne,Qt.layers.enable(Ut),Qt.viewport=new ae,U[Ut]=Qt),Qt.matrix.fromArray(Jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ut===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push(Qt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ut=f.getDepthInformation(vt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<vt.length;Ut++){let Jt=vt[Ut].camera;if(Jt){let Vt=p[Jt];Vt||(Vt=new Is,p[Jt]=Vt);let Qt=f.getCameraImage(Jt);Vt.sourceTexture=Qt}}}}for(let vt=0;vt<I.length;vt++){let bt=B[vt],pt=I[vt];bt!==null&&pt!==void 0&&pt.update(bt,ft,c||a)}nt&&nt(K,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),A=null}let Rt=new Rh;Rt.setAnimationLoop(gt),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}},Zg=new fe,Gh=new Ht;Gh.set(-1,0,0,0,1,0,0,0,1);function qg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,R,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&g(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),A(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),R=w.envMap,S=w.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=R*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,w){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function A(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,t,e,n){let s={},r={};function a(w,R){let S=R.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,R){let S=s[w.id];S===void 0&&(A(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",m));let I=R.program;n.updateUBOMapping(w,I);let B=t.render.frame;r[w.id]!==B&&(c(w),r[w.id]=B)}function l(w){let R=i.createBuffer(),S=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,S,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(w){let R=s[w.id],S=w.uniforms,I=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let B=0,u=S.length;B<u;B++){let _=S[B];if(Array.isArray(_))for(let D=0,M=_.length;D<M;D++)h(_[D],B,D,I);else h(_,B,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,R,S,I){if(d(w,R,S,I)===!0){let B=w.__offset,u=w.value;if(Array.isArray(u)){let _=0;for(let D=0;D<u.length;D++){let M=u[D],T=y(M,!0);f(M,w.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,w.__data)}}function f(w,R,S){typeof w=="number"||typeof w=="boolean"?R[S]=w:w.isMatrix3?(R[S]=w.elements[0],R[S+1]=w.elements[1],R[S+2]=w.elements[2],R[S+3]=0,R[S+4]=w.elements[3],R[S+5]=w.elements[4],R[S+6]=w.elements[5],R[S+7]=0,R[S+8]=w.elements[6],R[S+9]=w.elements[7],R[S+10]=w.elements[8],R[S+11]=0):ArrayBuffer.isView(w)?R.set(w.subarray(0,R.length-S),S):w.toArray(R,S)}function d(w,R,S,I){let B=w.value,u=R+"_"+S;if(Array.isArray(B)){I[u]===void 0&&(I[u]=[]);let _=I[u],D=!1;for(let M=0;M<B.length;M++)g(B[M],_,M)===!0&&(D=!0);return D}return g(B,I,u)}function g(w,R,S){if(R[S]===void 0)return typeof w=="number"||typeof w=="boolean"?R[S]=w:ArrayBuffer.isView(w)?R[S]=w.slice():R[S]=w.clone(),!0;{let I=R[S];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(I.equals(w)===!1)return I.copy(w),!0}}return!1}function A(w){let R=w.uniforms,S=0,I=16;for(let u=0,_=R.length;u<_;u++){let D=Array.isArray(R[u])?R[u]:[R[u]];for(let M=0,T=D.length;M<T;M++){let U=D[M],L=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(R[u])||Array.isArray(U.value),O=S;for(let W=0,et=L.length;W<et;W++){let Q=L[W],$=y(Q,C),nt=S%I,gt=nt%$.boundary,Rt=nt+gt;S+=gt,Rt!==0&&I-Rt<$.storage&&(S+=I-Rt),W===0&&(O=S),S+=$.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((S-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let B=S%I;return B>0&&(S+=I-B),w.__size=S,w.__cache={},this}function y(w,R){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",w),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(w){let R=w.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:p}}var jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function $g(){return bn===null&&(bn=new Zi(jg,16,16,ri,_n),bn.name="DFG_LUT",bn.minFilter=Te,bn.magFilter=Te,bn.wrapS=Sn,bn.wrapT=Sn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Ka=class{constructor(t={}){let{canvas:e=$c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=We}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let y=g,m=new Set([Aa,ga,ma]),p=new Set([We,xn,si,Si,fa,pa]),w=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},I=null,B=null,u=[],_=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1,U=null,L=null,C=null,O=null;this._outputColorSpace=$e;let J=0,W=0,et=null,Q=-1,$=null,nt=new ae,gt=new ae,Rt=null,K=new ne(0),ft=0,vt=e.width,bt=e.height,pt=1,Ft=null,ce=null,Ut=new ae(0,0,vt,bt),Jt=new ae(0,0,vt,bt),Vt=!1,Qt=new xi,Ae=new zr,he=!1,_e=!1,ee=new fe,st=new G,Ct=new ae,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function se(){return et===null?pt:1}let F=n;function qt(v,N){return e.getContext(v,N)}let Xt,Dt,lt,Lt,wt,Nt,E,x,k,it,j,at,rt,q,P,Y,b,X,H,ct,ot,ht,yt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let N="webgl2";if(F=qt(N,v),F===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(v){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Gt("WebGLRenderer: "+v.message),v}function kt(){Xt=new hm(F),Xt.init(),ot=new Jg(F,Xt),Dt=new $p(F,Xt,t,ot),lt=new zg(F,Xt),Dt.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),C=F.createFramebuffer(),O=F.createFramebuffer(),Lt=new fm(F),wt=new Rg,Nt=new Wg(F,Xt,lt,wt,Dt,ot,Lt),E=new cm(M),x=new pd(F),ht=new Kp(F,x),k=new um(F,x,Lt,ht),it=new mm(F,k,x,ht,Lt),X=new pm(F,Dt,Nt),P=new tm(wt),j=new Tg(M,E,Xt,Dt,ht,P),at=new qg(M,wt),rt=new Dg,q=new Og(Xt),b=new qp(M,E,lt,it,A,l),Y=new Qg(M,it,Dt),yt=new Kg(F,Lt,Dt,lt),H=new jp(F,Xt,Lt),ct=new dm(F,Xt,Lt),Lt.programs=j.programs,M.capabilities=Dt,M.extensions=Xt,M.properties=wt,M.renderLists=rt,M.shadowMap=Y,M.state=lt,M.info=Lt}y!==We&&(D=new Am(y,e.width,e.height,o,s,r));let tt=new Cl(M,F);this.xr=tt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=Xt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Xt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v!==void 0&&(pt=v,this.setSize(vt,bt,!1))},this.getSize=function(v){return v.set(vt,bt)},this.setSize=function(v,N,Z=!0){if(tt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,bt=N,e.width=Math.floor(v*pt),e.height=Math.floor(N*pt),Z===!0&&(e.style.width=v+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,bt*pt).floor()},this.setDrawingBufferSize=function(v,N,Z){vt=v,bt=N,pt=Z,e.width=Math.floor(v*Z),e.height=Math.floor(N*Z),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(y===We){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(nt)},this.getViewport=function(v){return v.copy(Ut)},this.setViewport=function(v,N,Z,V){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,N,Z,V),lt.viewport(nt.copy(Ut).multiplyScalar(se()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,N,Z,V){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,N,Z,V),lt.scissor(gt.copy(Jt).multiplyScalar(se()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(v){lt.setScissorTest(Vt=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(b.getClearColor())},this.setClearColor=function(){b.setClearColor(...arguments)},this.getClearAlpha=function(){return b.getClearAlpha()},this.setClearAlpha=function(){b.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,Z=!0){let V=0;if(v){let z=!1;if(et!==null){let mt=et.texture.format;z=m.has(mt)}if(z){let mt=et.texture.type,Mt=p.has(mt),dt=b.getClearColor(),xt=b.getClearAlpha(),Tt=dt.r,zt=dt.g,jt=dt.b;Mt?(w[0]=Tt,w[1]=zt,w[2]=jt,w[3]=xt,F.clearBufferuiv(F.COLOR,0,w)):(R[0]=Tt,R[1]=zt,R[2]=jt,R[3]=xt,F.clearBufferiv(F.COLOR,0,R))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),b.dispose(),rt.dispose(),q.dispose(),Nt.dispose(),wt.dispose(),E.dispose(),it.dispose(),k.dispose(),ht.dispose(),yt.dispose(),j.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Hl),tt.removeEventListener("sessionend",Vl),ci.stop()};function _t(v){v.preventDefault(),sl("WebGLRenderer: Context Lost."),T=!0}function Bt(){sl("WebGLRenderer: Context Restored."),T=!1;let v=Lt.autoReset,N=Y.enabled,Z=Y.autoUpdate,V=Y.needsUpdate,z=Y.type;kt(),Lt.autoReset=v,Y.enabled=N,Y.autoUpdate=Z,Y.needsUpdate=V,Y.type=z}function ut(v){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Kt(v){let N=v.target;N.removeEventListener("dispose",Kt),ge(N)}function ge(v){un(v),wt.remove(v)}function un(v){let N=wt.get(v).programs;N!==void 0&&(N.forEach(function(Z){j.releaseProgram(Z)}),v.isShaderMaterial&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,Z,V,z,mt){N===null&&(N=It);let Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=mu(v,N,Z,V,z);lt.setMaterial(V,Mt);let xt=Z.index,Tt=1;if(V.wireframe===!0){if(xt=k.getWireframeAttribute(Z),xt===void 0)return;Tt=2}let zt=Z.drawRange,jt=Z.attributes.position,St=zt.start*Tt,$t=(zt.start+zt.count)*Tt;mt!==null&&(St=Math.max(St,mt.start*Tt),$t=Math.min($t,(mt.start+mt.count)*Tt)),xt!==null?(St=Math.max(St,0),$t=Math.min($t,xt.count)):jt!=null&&(St=Math.max(St,0),$t=Math.min($t,jt.count));let ye=$t-St;if(ye<0||ye===1/0)return;ht.setup(z,V,dt,Z,xt);let de,ue=H;if(xt!==null&&(de=x.get(xt),ue=ct,ue.setIndex(de)),z.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*se()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(z.isLine){let Ie=V.linewidth;Ie===void 0&&(Ie=1),lt.setLineWidth(Ie*se()),z.isLineSegments?ue.setMode(F.LINES):z.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else z.isPoints?ue.setMode(F.POINTS):z.isSprite&&ue.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,Et=z._multiDrawCounts,Oe=z._multiDrawCount,re=xt?x.get(xt).bytesPerElement:1,hi=wt.get(V).currentProgram.getUniforms();for(let De=0;De<Oe;De++)hi.setValue(F,"_gl_DrawID",De),ue.render(Ie[De]/re,Et[De])}else if(z.isInstancedMesh)ue.renderInstances(St,ye,z.count);else if(Z.isInstancedBufferGeometry){let Ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Et=Math.min(Z.instanceCount,Ie);ue.renderInstances(St,ye,Et)}else ue.render(St,ye)};function Gl(v,N,Z,V){U!==null&&v.isNodeMaterial&&U.setObject(V,v),he===!0&&P.setState(v,Z,!1),v.transparent===!0&&v.side===sn&&v.forceSinglePass===!1?(v.side=ze,v.needsUpdate=!0,ds(v,N,V),v.side=ii,v.needsUpdate=!0,ds(v,N,V),v.side=sn):ds(v,N,V)}this.compile=function(v,N,Z=null){Z===null&&(Z=v),U!==null&&U.renderStart(v,N,Z),B=q.get(Z),B.init(N),_.push(B),Z.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(B.pushLight(z),z.castShadow&&B.pushShadow(z))}),v!==Z&&v.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(B.pushLight(z),z.castShadow&&B.pushShadow(z))}),B.setupLights(),U!==null&&U.updateLights(B.state.lightsArray),_e=this.localClippingEnabled,he=P.init(this.clippingPlanes,_e),he===!0&&P.setGlobalState(this.clippingPlanes,N),U!==null&&Y.render(B.state.shadowsArray,Z,N);let V=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let mt=z.material;if(mt)if(Array.isArray(mt))for(let Mt=0;Mt<mt.length;Mt++){let dt=mt[Mt];Gl(dt,Z,N,z),V.add(dt)}else Gl(mt,Z,N,z),V.add(mt)}),B=_.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(v,N,Z=null){let V=this.compile(v,N,Z);return new Promise(z=>{function mt(){if(V.forEach(function(Mt){let xt=wt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&V.delete(Mt)}),V.size===0){z(v);return}setTimeout(mt,10)}Xt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ao=null;function fu(v){ao&&ao(v)}function Hl(){ci.stop()}function Vl(){ci.start()}let ci=new Rh;ci.setAnimationLoop(fu),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(v){ao=v,tt.setAnimationLoop(v),v===null?ci.stop():ci.start()},tt.addEventListener("sessionstart",Hl),tt.addEventListener("sessionend",Vl),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;U!==null&&U.renderStart(v,N);let Z=tt.enabled===!0&&tt.isPresenting===!0,V=D!==null&&(et===null||Z)&&D.begin(M,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(N),N=tt.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,N,et),B=q.get(v,_.length),B.init(N),B.state.textureUnits=Nt.getTextureUnits(),_.push(B),ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ae.setFromArrayCamera(N):Qt.setFromProjectionMatrix(ee,cn,N.reversedDepth),_e=this.localClippingEnabled,he=P.init(this.clippingPlanes,_e),I=rt.get(v,u.length),I.init(),u.push(I),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&oo(Mt,N,-1/0,M.sortObjects)}oo(v,N,0,M.sortObjects),I.finish(),U!==null&&U.updateLights(B.state.lightsArray),M.sortObjects===!0&&I.sort(Ft,ce),Pt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Pt&&b.addToRenderList(I,v),this.info.autoReset===!0&&this.info.reset(),he===!0&&P.beginShadows();let z=B.state.shadowsArray;if(Y.render(z,v,N),he===!0&&P.endShadows(),(V&&D.hasRenderPass())===!1){let Mt=I.opaque,dt=I.transmissive;if(B.setupLights(),N.isArrayCamera){let xt=N.cameras;if(dt.length>0)for(let Tt=0,zt=xt.length;Tt<zt;Tt++){let jt=xt[Tt];zl(Mt,dt,v,jt)}Pt&&b.render(v);for(let Tt=0,zt=xt.length;Tt<zt;Tt++){let jt=xt[Tt];Ql(I,v,jt,jt.viewport)}}else dt.length>0&&zl(Mt,dt,v,N),Pt&&b.render(v),Ql(I,v,N)}et!==null&&W===0&&(Nt.updateMultisampleRenderTarget(et),Nt.updateRenderTargetMipmap(et)),V&&D.end(M),v.isScene===!0&&v.onAfterRender(M,v,N),ht.resetDefaultState(),Q=-1,$=null,_.pop(),_.length>0?(B=_[_.length-1],Nt.setTextureUnits(B.state.textureUnits),he===!0&&P.setGlobalState(M.clippingPlanes,B.state.camera)):B=null,u.pop(),u.length>0?I=u[u.length-1]:I=null,U!==null&&U.renderEnd()};function oo(v,N,Z,V){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)B.pushLight(v),v.castShadow&&B.pushShadow(v);else if(v.isSprite){let Mt=N.isArrayCamera?Ae:Qt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){V&&Ct.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ee);let dt=it.update(v),xt=v.material;xt.visible&&I.push(v,dt,xt,Z,Ct.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=N.isArrayCamera?Ae:Qt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let dt=it.update(v),xt=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ct.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ct.copy(dt.boundingSphere.center)),Ct.applyMatrix4(v.matrixWorld).applyMatrix4(ee)),Array.isArray(xt)){let Tt=dt.groups;for(let zt=0,jt=Tt.length;zt<jt;zt++){let St=Tt[zt],$t=xt[St.materialIndex];$t&&$t.visible&&I.push(v,dt,$t,Z,Ct.z,St,N)}}else xt.visible&&I.push(v,dt,xt,Z,Ct.z,null,N)}}}let mt=v.children;for(let Mt=0,dt=mt.length;Mt<dt;Mt++)oo(mt[Mt],N,Z,V)}function Ql(v,N,Z,V){let{opaque:z,transmissive:mt,transparent:Mt}=v;B.setupLightsView(Z),he===!0&&P.setGlobalState(M.clippingPlanes,Z),V&&lt.viewport(nt.copy(V)),z.length>0&&ir(z,N,Z),mt.length>0&&ir(mt,N,Z),Mt.length>0&&ir(Mt,N,Z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function zl(v,N,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[V.id]===void 0){let St=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[V.id]=new He(1,1,{generateMipmaps:!0,type:St?_n:We,minFilter:On,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let mt=B.state.transmissionRenderTarget[V.id],Mt=V.viewport||nt;mt.setSize(Mt.z*M.transmissionResolutionScale,Mt.w*M.transmissionResolutionScale);let dt=M.getRenderTarget(),xt=M.getActiveCubeFace(),Tt=M.getActiveMipmapLevel();M.setRenderTarget(mt),M.getClearColor(K),ft=M.getClearAlpha(),ft<1&&M.setClearColor(16777215,.5),M.clear(),Pt&&b.render(Z);let zt=M.toneMapping;M.toneMapping=En;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),B.setupLightsView(V),he===!0&&P.setGlobalState(M.clippingPlanes,V),ir(v,Z,V),Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let $t=0,ye=N.length;$t<ye;$t++){let de=N[$t],{object:ue,geometry:Ie,material:Et,group:Oe}=de;if(Et.side===sn&&ue.layers.test(V.layers)){let re=Et.side;Et.side=ze,Et.needsUpdate=!0,Wl(ue,Z,V,Ie,Et,Oe),Et.side=re,Et.needsUpdate=!0,St=!0}}St===!0&&(Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt))}M.setRenderTarget(dt,xt,Tt),M.setClearColor(K,ft),jt!==void 0&&(V.viewport=jt),M.toneMapping=zt}function ir(v,N,Z){let V=N.isScene===!0?N.overrideMaterial:null;for(let z=0,mt=v.length;z<mt;z++){let Mt=v[z],{object:dt,geometry:xt,group:Tt}=Mt,zt=Mt.material;zt.allowOverride===!0&&V!==null&&(zt=V),dt.layers.test(Z.layers)&&Wl(dt,N,Z,xt,zt,Tt)}}function Wl(v,N,Z,V,z,mt){U!==null&&z.isNodeMaterial&&U.setObject(v,z),v.onBeforeRender(M,N,Z,V,z,mt),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(M,N,Z,V,v,mt),z.transparent===!0&&z.side===sn&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,M.renderBufferDirect(Z,N,V,z,v,mt),z.side=ii,z.needsUpdate=!0,M.renderBufferDirect(Z,N,V,z,v,mt),z.side=sn):M.renderBufferDirect(Z,N,V,z,v,mt),v.onAfterRender(M,N,Z,V,z,mt)}function Jl(v){let N=0;for(let Z of v)Z.texture!==null&&N++;return N}function ds(v,N,Z){N.isScene!==!0&&(N=It);let V=wt.get(v),z=B.state.lights,mt=B.state.shadowsArray,Mt=z.state.version,dt=j.getParameters(v,z.state,mt,N,Z,B.state.lightProbeGridArray),xt=j.getProgramCacheKey(dt),Tt=V.programs;V.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;V.envMap=E.get(v.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Kt),Tt=new Map,V.programs=Tt,V.programVariants=new Map);let jt=Tt.get(xt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===Mt)return Xl(v,dt),jt}else dt.uniforms=j.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,Z,dt),v.onBeforeCompile(dt,M),jt=j.acquireProgram(dt,xt),Tt.set(xt,jt),V.uniforms=dt.uniforms;let St=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=P.uniform),Xl(v,dt),V.needsLights=Au(v),V.lightsStateVersion=Mt,V.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),V.numLightProbeGrids=Jl(B.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function pu(v,N,Z,V,z){let mt=wt.get(v),Mt=mt.currentProgram.id+","+V+","+z,dt=mt.programVariants.get(Mt);return dt===void 0?(dt=ds(v,N,Z),mt.programVariants.set(Mt,dt)):(mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=z),dt}function Yl(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=rs.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Xl(v,N){let Z=wt.get(v);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function mu(v,N,Z,V,z){N.isScene!==!0&&(N=It),Nt.resetTextureUnits();let mt=N.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,dt=et===null?M.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:te.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=E.get(V.envMap||Mt,xt),zt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),St=!!Z.morphAttributes.position,$t=!!Z.morphAttributes.normal,ye=!!Z.morphAttributes.color,de=En;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(de=M.toneMapping);let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=ue!==void 0?ue.length:0,Et=wt.get(V),Oe=B.state.lights;if(he===!0&&(_e===!0||v!==$)){let xe=v===$&&V.id===Q;P.setState(V,v,xe)}let re=!1,hi=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Oe.state.version||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==Tt||V.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==P.numPlanes||Et.numIntersection!==P.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==jt||Et.morphTargets!==St||Et.morphNormals!==$t||Et.morphColors!==ye||Et.morphTargetsCount!==Ie||Et.numLightProbeGrids!==Jl(B.state.lightProbeGridArray)?re=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==de)&&(hi=!0):(re=!0,Et.__version=V.version);let De=Et.currentProgram;(re===!0||hi===!0)&&(De=hi===!0?pu(V,N,z,dt,de):ds(V,N,z),U&&V.isNodeMaterial&&U.onUpdateProgram(V,De,Et));let sr=!1,Hn=!1,ui=!1,ie=De.getUniforms(),Be=Et.uniforms;if(lt.useProgram(De.program)&&(sr=!0,Hn=!0,ui=!0),V.id!==Q&&(Q=V.id,Hn=!0),sr||$!==v){lt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ie.setValue(F,"projectionMatrix",v.projectionMatrix),ie.setValue(F,"viewMatrix",v.matrixWorldInverse);let be=ie.map.cameraPosition;be!==void 0&&be.setValue(F,st.setFromMatrixPosition(v.matrixWorld)),Dt.logarithmicDepthBuffer&&ie.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ie.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,Hn=!0,ui=!0)}if(Et.needsLights&&(Oe.state.sunShadowMap.length>0&&ie.setValue(F,"sunShadowMap",Oe.state.sunShadowMap,Nt),Oe.state.directionalShadowMap.length>0&&ie.setValue(F,"directionalShadowMap",Oe.state.directionalShadowMap,Nt),Oe.state.spotShadowMap.length>0&&ie.setValue(F,"spotShadowMap",Oe.state.spotShadowMap,Nt),Oe.state.pointShadowMap.length>0&&ie.setValue(F,"pointShadowMap",Oe.state.pointShadowMap,Nt)),z.isSkinnedMesh){ie.setOptional(F,z,"bindMatrix"),ie.setOptional(F,z,"bindMatrixInverse");let xe=z.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ie.setValue(F,"boneTexture",xe.boneTexture,Nt))}z.isBatchedMesh&&(ie.setOptional(F,z,"batchingTexture"),ie.setValue(F,"batchingTexture",z._matricesTexture,Nt),ie.setOptional(F,z,"batchingIdTexture"),ie.setValue(F,"batchingIdTexture",z._indirectTexture,Nt),ie.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&ie.setValue(F,"batchingColorTexture",z._colorsTexture,Nt));let dn=Z.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&X.update(z,Z,De),(Hn||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,ie.setValue(F,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Be.envMapIntensity.value=N.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=$g()),Hn){if(ie.setValue(F,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&gu(Be,ui),mt&&V.fog===!0&&at.refreshFogUniforms(Be,mt),at.refreshMaterialUniforms(Be,V,pt,bt,B.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let xe=S,be=0;for(let Tn of B.state.lightProbeGridArray)Tn.texture!==null&&(xe.textures[be]=Tn.texture,xe.min[be]=Tn.boundingBox.min,xe.max[be]=Tn.boundingBox.max,xe.resolution[be]=Tn.resolution,be++);for(let Tn in xe)xe[Tn].length=be;Be.probesSH.value=xe.textures,Be.probesMin.value=xe.min,Be.probesMax.value=xe.max,Be.probesResolution.value=xe.resolution}rs.upload(F,Yl(Et),Be,Nt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rs.upload(F,Yl(Et),Be,Nt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ie.setValue(F,"center",z.center),ie.setValue(F,"modelViewMatrix",z.modelViewMatrix),ie.setValue(F,"normalMatrix",z.normalMatrix),ie.setValue(F,"modelMatrix",z.matrixWorld),V.uniformsGroups!==void 0){let xe=V.uniformsGroups;for(let be=0,Tn=xe.length;be<Tn;be++){let ql=xe[be];yt.update(ql,De),yt.bind(ql,De)}}return De}function gu(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function Au(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,N,Z){let V=wt.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=N,wt.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let Z=wt.get(v);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,Z=0){et=v,J=N,W=Z;let V=null,z=!1,mt=!1;if(v){let dt=wt.get(v);if(dt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),nt.copy(v.viewport),gt.copy(v.scissor),Rt=v.scissorTest,lt.viewport(nt),lt.scissor(gt),lt.setScissorTest(Rt),Q=-1;return}else if(dt.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(dt.__hasExternalTextures)Nt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let zt=v.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&wt.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(mt=!0);let Tt=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[N])?V=Tt[N][Z]:V=Tt[N],z=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?V=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[Z]:V=Tt,nt.copy(v.viewport),gt.copy(v.scissor),Rt=v.scissorTest}else nt.copy(Ut).multiplyScalar(pt).floor(),gt.copy(Jt).multiplyScalar(pt).floor(),Rt=Vt;if(Z!==0&&(V=L),lt.bindFramebuffer(F.FRAMEBUFFER,V)&&lt.drawBuffers(v,V),lt.viewport(nt),lt.scissor(gt),lt.setScissorTest(Rt),z){let dt=wt.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,Z)}else if(mt){let dt=N;for(let xt=0;xt<v.textures.length;xt++){let Tt=wt.get(v.textures[xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,Z,dt)}}else if(v!==null&&Z!==0){let dt=wt.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,Z)}Q=-1};function Zl(v){let N=wt.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=Dt.textureFormatReadable(v.format),N.__typeReadable=Dt.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,Z,V,z,mt,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){lt.bindFramebuffer(F.FRAMEBUFFER,xt);try{let Tt=v.textures[dt],zt=Tt.format,jt=Tt.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let St=Zl(Tt);if(St.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-V&&Z>=0&&Z<=v.height-z&&F.readPixels(N,Z,V,z,ot.convert(zt),ot.convert(jt),mt)}finally{let Tt=et!==null?wt.get(et).__webglFramebuffer:null;lt.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,N,Z,V,z,mt,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(N>=0&&N<=v.width-V&&Z>=0&&Z<=v.height-z){lt.bindFramebuffer(F.FRAMEBUFFER,xt);let Tt=v.textures[dt],zt=Tt.format,jt=Tt.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let St=Zl(Tt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,Z,V,z,ot.convert(zt),ot.convert(jt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ye=et!==null?wt.get(et).__webglFramebuffer:null;lt.bindFramebuffer(F.FRAMEBUFFER,ye);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await eh(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer($t),F.deleteSync(de),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,Z=0){let V=Math.pow(2,-Z),z=Math.floor(v.image.width*V),mt=Math.floor(v.image.height*V),Mt=N!==null?N.x:0,dt=N!==null?N.y:0;Nt.setTexture2D(v,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Mt,dt,z,mt),lt.unbindTexture()},this.copyTextureToTexture=function(v,N,Z=null,V=null,z=0,mt=0){let Mt,dt,xt,Tt,zt,jt,St,$t,ye,de=v.isCompressedTexture?v.mipmaps[mt]:v.image;if(Z!==null)Mt=Z.max.x-Z.min.x,dt=Z.max.y-Z.min.y,xt=Z.isBox3?Z.max.z-Z.min.z:1,Tt=Z.min.x,zt=Z.min.y,jt=Z.isBox3?Z.min.z:0;else{let ie=Math.pow(2,-z);Mt=Math.floor(de.width*ie),dt=Math.floor(de.height*ie),v.isDataArrayTexture?xt=de.depth:v.isData3DTexture?xt=Math.floor(de.depth*ie):xt=1,Tt=0,zt=0,jt=0}V!==null?(St=V.x,$t=V.y,ye=V.z):(St=0,$t=0,ye=0);let ue=ot.convert(N.format),Ie=ot.convert(N.type),Et;N.isData3DTexture?(Nt.setTexture3D(N,0),Et=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Nt.setTexture2DArray(N,0),Et=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(N,0),Et=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Oe=lt.getParameter(F.UNPACK_ROW_LENGTH),re=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),hi=lt.getParameter(F.UNPACK_SKIP_PIXELS),De=lt.getParameter(F.UNPACK_SKIP_ROWS),sr=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),lt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);let Hn=v.isDataArrayTexture||v.isData3DTexture,ui=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let ie=wt.get(v),Be=wt.get(N),dn=wt.get(ie.__renderTarget),xe=wt.get(Be.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,dn.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let be=0;be<xt;be++)Hn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,z,jt+be),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,mt,ye+be)),F.blitFramebuffer(Tt,zt,Tt+Mt,zt+dt,St,$t,St+Mt,$t+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||wt.has(v)){let ie=wt.get(v),Be=wt.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,C),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let dn=0;dn<xt;dn++)Hn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.__webglTexture,z,jt+dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ie.__webglTexture,z),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,mt,ye+dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,mt),z!==0?F.blitFramebuffer(Tt,zt,Tt+Mt,zt+dt,St,$t,St+Mt,$t+dt,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(Et,mt,St,$t,ye+dn,Tt,zt,Mt,dt):F.copyTexSubImage2D(Et,mt,St,$t,Tt,zt,Mt,dt);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(Et,mt,St,$t,ye,Mt,dt,xt,ue,Ie,de.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,mt,St,$t,ye,Mt,dt,xt,ue,de.data):F.texSubImage3D(Et,mt,St,$t,ye,Mt,dt,xt,ue,Ie,de):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,St,$t,Mt,dt,ue,Ie,de.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,St,$t,de.width,de.height,ue,de.data):F.texSubImage2D(F.TEXTURE_2D,mt,St,$t,Mt,dt,ue,Ie,de);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Oe),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,hi),lt.pixelStorei(F.UNPACK_SKIP_ROWS,De),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,sr),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),lt.unbindTexture()},this.resetState=function(){J=0,W=0,et=null,lt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Hh={type:"change"},Tl={type:"start"},Qh={type:"end"},to=new Ai,Vh=new tn,e0=Math.cos(70*ll.DEG2RAD),Ee=new G,Ze=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bl=1e-6,eo=class extends Ns{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ei.ROTATE,MIDDLE:ei.DOLLY,RIGHT:ei.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ke,this._lastTargetPosition=new G,this._quat=new ke().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $i,this._sphericalDelta=new $i,this._scale=1,this._panOffset=new G,this._rotateStart=new Wt,this._rotateEnd=new Wt,this._rotateDelta=new Wt,this._panStart=new Wt,this._panEnd=new Wt,this._panDelta=new Wt,this._dollyStart=new Wt,this._dollyEnd=new Wt,this._dollyDelta=new Wt,this._dollyDirection=new G,this._mouse=new Wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i0.bind(this),this._onPointerDown=n0.bind(this),this._onPointerUp=s0.bind(this),this._onContextMenu=u0.bind(this),this._onMouseWheel=o0.bind(this),this._onKeyDown=l0.bind(this),this._onTouchStart=c0.bind(this),this._onTouchMove=h0.bind(this),this._onMouseDown=r0.bind(this),this._onMouseMove=a0.bind(this),this._interceptControlDown=d0.bind(this),this._interceptControlUp=f0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hh),this.update(),this.state=oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ee.copy(e).sub(this.target),Ee.applyQuaternion(this._quat),this._spherical.setFromVector3(Ee),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ze:n>Math.PI&&(n-=Ze),s<-Math.PI?s+=Ze:s>Math.PI&&(s-=Ze),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ee.setFromSpherical(this._spherical),Ee.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ee.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(to.origin.copy(this.object.position),to.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(to.direction))<e0?this.object.lookAt(this.target):(Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),to.intersectPlane(Vh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bl||this._lastTargetPosition.distanceToSquared(this.target)>Bl?(this.dispatchEvent(Hh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ee.setFromMatrixColumn(e,0),Ee.multiplyScalar(-t),this._panOffset.add(Ee)}_panUp(t,e){this.screenSpacePanning===!0?Ee.setFromMatrixColumn(e,1):(Ee.setFromMatrixColumn(e,0),Ee.crossVectors(this.object.up,Ee)),Ee.multiplyScalar(t),this._panOffset.add(Ee)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ee.copy(s).sub(this.target);let r=Ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function n0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function i0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function s0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qh),this.state=oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function r0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Tl)}function a0(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function o0(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qh))}function l0(i){this.enabled!==!1&&this._handleKeyDown(i)}function c0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ni.ROTATE:if(this.enableRotate===!1){this.state=oe.NONE;break}this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case ni.PAN:if(this.enablePan===!1){this.state=oe.NONE;break}this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Tl)}function h0(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function u0(i){this.enabled!==!1&&i.preventDefault()}function d0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function f0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mn="#f3eee1",yn="#fff9eb";var pe="#354855",cs="#19262e",Re="#a2b3ba",ls="#d2dbe0",on="#b23f2b",Rl="#ff621d",Je="#ffb928",Wh="#397776",os="#1e4255",Dl="#c9b698",no="#ffe0a2!";function Il(i,t,e,n,s,r){let a=n/72,o=s/14,l=r/5,c=([h,f,d])=>[t+h*a,e+f*o,-.13+d*l];return{box:(h,[f,d,g],A)=>i.box(c(h),[f*a,d*o,g*l],A),rod:(h,f,d,g,A=6,y=d)=>i.rod(c(h),c(f),d*a,g,A,y*a),quad:(h,f,d,g,A)=>{i.tri(c(h),c(f),c(d),A),i.tri(c(h),c(d),c(g),A)}}}function Jh({quad:i,rod:t,box:e},n,s){let r=[[-36,4.7],[-34,5.95],[-29,6.8],[-24,7],[18,7],[23,6.84],[27,6.43],[30,5.72],[33,4.08],[35,2.1],[36,.06]],a=([o,l],c,h)=>{let f=Math.max(0,(o-18)/18)**2,d=Math.max(0,(-o-24)/12)**2,g=(5-h)/6;return[o+g*(1.9*d-3.1*f),c*l*(1-g*(.49*f+.36*d)),h+1.4*f*(1-g)**2]};for(let o=1;o<r.length;o++){let l=r[o-1],c=r[o];for(let[h,f,d]of[[-.8,.84,on],[.84,4.81,n],[4.81,5,Mn]])i(a(l,-1,h),a(c,-1,h),a(c,-1,f),a(l,-1,f),d),i(a(c,1,h),a(l,1,h),a(l,1,f),a(c,1,f),d),o===1&&i(a(l,1,h),a(l,-1,h),a(l,-1,f),a(l,1,f),d),o===r.length-1&&i(a(c,-1,h),a(c,1,h),a(c,1,f),a(c,-1,f),d);i(a(l,-1,5),a(c,-1,5),a(c,1,5),a(l,1,5),s);for(let h of[-1,1]){let f=a(l,h,5),d=a(c,h,5);t([f[0],f[1],f[2]+.83],[d[0],d[1],d[2]+.83],.062,yn,4);let g=Math.ceil((d[0]-f[0])/3);for(let A=0;A<g;A++){let[y,m,p]=f.map((w,R)=>w+(d[R]-w)*A/g);e([y,m,p+.405],[.082,.082,.86],yn)}}}for(let o of[-21,16])for(let l=0;l<8;l++)e([o,-7.015,.38+l*.26],[l%4?.18:.48,.042,.071],Mn);for(let o of[-1,1]){e([26.75,2.84*o,5.48],[2.5,1.66,.47],pe),t([26.75,2.84*o-.81,6],[26.75,2.84*o+.81,6],.56,Re,8);for(let l of[-30,22])e([l,o*4.86,5.41],[1.35,.72,.72],cs)}t([32,0,5.72],[32,0,10.05],.11,yn,6,.067),e([32,0,9.23],[.15,2.06,.15],Mn),e([32,0,10.18],[.24,.24,.25],no)}function Yh({box:i,rod:t},e){for(let n=0;n<3;n++){let s=5+n*2.85,r=-24+n*.79,a=[10,8.85,11.38][n],o=9.9-n*1.72;if(i([r,0,s+1.41],[o,a,2.82],Mn),i([r,0,s+2.84],[o+.93,a+.95,.26],yn),i([r,0,s+3],[o+.86,a+.87,.08],Wh),n===2){i([r,0,s+1.69],[o+.15,a+.15,1.31],os);for(let l=-2;l<=2;l++)i([r+1.29*l,-a/2-.09,s+1.69],[.098,.114,1.41],yn);for(let l=-4;l<=4;l++)i([r+o/2+.094,l*1.31,s+1.69],[.116,.098,1.41],Mn)}else for(let l=-2;l<=2;l++)i([r+1.49*l,-a/2,s+1.61],[.83,.11,.73],l===-2&&n===1?no:os),i([r+o/2,l*1.56,s+1.61],[.11,.79,.72],os)}i([-29.8,0,9.84],[3.77,3.8,9.68],e?pe:Rl),i([-29.8,0,13.43],[3.85,3.88,1.38],e?on:pe);for(let n of[-1,1])t([-29.8,n*.87,14.4],[-29.8,n*.87,15.46],.66,cs,8),t([-23,n*3.1,13.65],[-23,n*3.1,14.69],.52,yn,8,.69),t([-23,n*3.1,14.69],[-23,n*3.1,15.23],.69,yn,8,.26),i([-19.32,n*5.59,13.19],[.48,.33,.31],n===1?"#ff3e1f!":"#2ef1a3!");t([-21,0,13.66],[-21,0,19.65],.27,Mn,6,.098);for(let n of[15.74,17.55,18.64])i([-21,0,n],[.19,(20.2-n)*1.23,.17],yn);i([-21,0,19.7],[.25,.25,.3],"#ff4e21!");for(let n of[-26,-22])i([n,-5.7,8.02],[.2,1.24,2.84],pe);t([-26.5,-5.86,7.23],[-21.45,-5.86,7.23],.81,Rl,8),i([-24,-5.88,7.82],[2.86,1.22,.84],Rl),i([-24,-6.51,7.88],[2.22,.065,.33],os)}function p0({box:i,quad:t}){let n=(s,r,a,o)=>i([s,-7.04,r],[a,.055,o],yn);for(let s of[1.12,3.25,4.32,6.42])n(s,2.88,.39,2.89);t([1.13,-7.04-.04,4.325],[3.12,-7.04-.04,1.435],[3.51,-7.04-.04,1.435],[1.53,-7.04-.04,4.325],yn),n(5.36,2.88,2.16,.39);for(let s of[1.63,2.88,4.13])n(8.43,s,2.11,.39);n(9.42,2.88,.41,2.82)}function zh(i){let{box:t,rod:e}=i;Jh(i,"#164659",Wh),Yh(i,!1),p0(i);for(let n of[-9.36,9.36]){e([n-5.3,0,6.32],[n+5.3,0,6.32],3.05,Mn,16);for(let s of[-1,1]){let r=a=>[n+s*a,0,6.32];e(r(5.3),r(6.88),3.05,Mn,16,2.49),e(r(6.88),r(7.74),2.49,ls,16,1.12),e(r(3.35),r(3.65),3.117,Re,16),t([n+s*3.5,0,5.67],[.52,6.36,1.26],pe),e([n+s*2.6,0,9.3],[n+s*2.6,0,9.99],.61,Re,8),t([n+s*2.6,1.64,10.19],[.26,3.66,.39],Re),t([n+s*2.6,3.42,8.06],[.28,.28,4.54],Re),t([n+s*4.86,-1.62,9.46],[.13,.14,2.66],Je)}t([n,-1.62,9.34],[10.11,1.08,.17],pe),t([n,-1.62,10.73],[10.11,.14,.12],Je),e([n-4.4,-3.63,5.11],[n,-3.63,9.39],.33,Re,4),e([n-4.4,-3.63,6.16],[n,-3.63,10.54],.079,Je,5)}for(let[n,s,r,a]of[[-4.46,6.35,.19,ls],[-5,5.89,.12,on],[4.11,6.03,.22,Re]]){e([-17.52,n,s],[19.25,n,s],r,a,7);for(let o of[-17.52,-10,0,10,19.25])t([o,n,(s+5)/2],[.21,.23,s-4.85],pe)}for(let n of[-1,0,1])e([n,-4.46,6.29],[n,-4.46,7.51],.19,Re),e([n,-4.46,7.51],[n,6.81,7.51],.21,ls,8),e([n,6.48,7.51],[n,6.88,7.51],.36,pe,8),t([n,2.58,7.83],[.57,.57,.53],on);for(let n of[-4.18,5.7])t([0,n,6.16],[2.72,.23,2.37],pe)}function m0(i){let{box:t,rod:e}=i;Jh(i,"#203c69","#874730"),Yh(i,!0);let n=["#aa432e","#447e99","#ddddce","#da9638","#38797d","#ca502a","#384f6a"];for(let s=0;s<5;s++){let r=-14.3+s*8.46,a=[3,2,3,3,2][s],o=s===2?0:-2;t([r,0,5.19],[8.29,11.4,.38],pe);for(let l=o;l<=2;l++){let c=l*2.19;for(let h=0;h<a;h++){let f=6.45+h*2.18,d=n[(s*4+l*l*3+h*5+s*h)%n.length];if(t([r,c,f],[8.16,2.12,2.1],d),l===o){for(let g=-4;g<=4;g++)t([r+.862*g,c-1.08,f],[.145,.109,1.92],d);t([r+3.27,c-1.145,f+.57],[.84,.045,.36],Mn)}if(s===4||s===1&&l<0)for(let g of[-.54,.54])t([r+4.105,c+g,f],[.09,.093,1.96],Re)}}}t([2.62,-3.98,5.49],[7.54,5.87,.34],Re);for(let s of[3.6,4.7])e([s,-6.97,6.65],[s,-1.45,6.65],.21,ls,8),e([s,-1.45,6.65],[s,-1.45,5.47],.21,ls),e([s,-7.16,6.65],[s,-6.74,6.65],.32,pe,8),t([s,-4.59,6.91],[.54,.48,.48],on);t([1.51,-1.92,6.11],[1.78,1.34,1.24],Je)}function Gn(i,t,e,n,s=6){for(let r=1;r<t.length;r++)i.rod(t[r-1],t[r],e,n,s)}function g0(i){let t=[7.27,-13.02,1.02],e=[7.43,-12.97,1.81],n=[8.31,-12.43,2.11];i.rod([7.27,-13.02,.47],t,.103,Je,9,.084),Gn(i,[t,e,n],.066,Je,6),i.rod([7.58,-12.86,1.93],[7.48,-12.98,1.42],.03,Re,6),i.rod([7.44,-12.97,1.59],[8.06,-12.58,2.03],.032,pe,6);for(let[s,r,a]of[t,e,n])i.rod([s,r-.09,a],[s,r+.09,a],.081,pe,8);for(let s of[-1,1])i.rod([8.31,-12.43+s*.07,2.11],[8.31,-12.43+s*.09,1.77],.009,pe,5);i.box([8.31,-12.43,1.767],[.244,.236,.065],Je);for(let s=0;s<2;s++){let r=8+s*8.6/72,a=8+(3.6+s*1.1)*13/72,o=-12.5+s*.14,l=[[r,-12.66,.771],[r,-12.53,.771],[r-.048,o,.85],[r-.057,o,1.29],[r-.016,o,1.493],[8.1+s*.11,o,1.628],[8.245+s*.11,o,1.693],[8.395+s*.11,o,1.69],[a-.129,o,1.607],[a-.028,o,1.45],[a,o,1.26],[a,-12.31,1.147],[a,-12.155,1.147]],c=s?.035:.046;Gn(i,l,c,s?cs:"#ff7117!",8);for(let h=1;h<l.length-1;h++){let f=l[h],d=l[h+1];i.rod(f,f.map((g,A)=>g+.16*(d[A]-g)),c*1.14,h%3?pe:Re,8)}i.box([8.3,o,1.719],[.083,.112,.118],Je)}for(let s of[5.47,6.79,9.49,10.36]){i.rod([s-.31,-12.39,.015],[s+.31,-12.39,.015],.226,cs,10);for(let r of[-1,1])i.rod([s+r*.19,-12.39,.015],[s+r*.225,-12.39,.015],.234,Re,10),Gn(i,[[s+r*.23,-12.39,.21],[s+r*.42,-12.31,.29],[s+r*.56,-12.09,.86]],.008,Dl,4)}for(let[s,r]of[[4.42,3.8],[5.3,6.17],[10.61,9.81],[11.17,12.13]])Gn(i,[[s,-12.92,.563],[(s+r)/2,-12.47,.585],[r,-12.03,.86]],.012,Dl,5)}function A0(i){for(let t=0;t<2;t++){let e=-6.98+t*.38,n=-6+t*9.5/72,s=[e,-9.27,.86],r=[e+.207,-9.53,1.88],a=[n,-9.9,.987];i.rod([e,-9.27,0],s,.082,Je,10),i.rod([e,-9.27,0],[e,-9.27,.13],.116,pe,10),Gn(i,[[e-.23,-9.1,.427],s,r,a],.056,Je,6),i.box([e-.235,-9.1,.423],[.172,.22,.266],pe),i.rod([e-.27,-9.12,.52],[e+.106,-9.41,1.32],.024,Re,6);for(let[o,l,c]of[s,r,a])i.rod([o,l-.09,c],[o,l+.09,c],.083,pe,8);Gn(i,[[e-.088,-8.84,.12],[e-.088,-9.27,.12],[e-.088,-9.27,.91],[r[0],r[1],1.991],[n+.082,-9.897,.993],[n,-9.96,.8463],[n,-10.13,.8463]],.034,Re,7),i.rod([n,-10.01,.8463],[n,-10.068,.8463],.056,on,8)}for(let t=0;t<3;t++){let e=-8.88-t*.115;Gn(i,[[-11.47,e,0],[-11.47,e,.315],[-7.54,e,.315],[-7.54,e,.077]],.043,t===1?on:ls);for(let n of[-11.16,-9.41,-8.1])i.rod([n,e,.315],[n+.054,e,.315],.063,pe,8),i.box([n,e,.143],[.063,.082,.286],Re)}for(let t of[-9.2,-2.61])i.box([t,-9.21,.225],[.44,.37,.45],Mn),i.box([t,-9.407,.29],[.273,.021,.149],os),i.box([t+.138,-9.21,.513],[.062,.062,.133],no)}function x0(i,t){for(let e of[-1,1]){let n=t+e*.63;i.box([n,-9.19,.115],[.45,.807,.204],pe);for(let s of[-9.46,-8.93])i.box([n,s,1.47],[.111,.126,2.67],on),i.rod([n,s,1.93],[n,-9.2,2.82],.055,on,5);i.box([n,-10.49,2.855],[.137,3.24,.177],on),Gn(i,[[n,-9.46,2.89],[n,-9.08,3.92],[n,-8.93,2.89]],.067,on,5);for(let s of[-12.08,-10.88])i.rod([n,s,2.93],[n,-9.08,3.92],.014,pe,5);i.rod([n,-9.46,.21],[t,-9.46,1.335],.046,on,5)}for(let[e,n]of[[-9.46,1.32],[-9.08,3.91],[-12.02,2.857],[-9.21,2.857]])i.box([t,e,n],[1.39,.122,.115],on);i.box([t,-9.23,3.13],[1.39,.592,.443],Mn),i.box([t,-9.537,3.145],[1.223,.041,.217],os),i.box([t,-11.23,2.78],[1.39,.414,.165],pe);for(let e of[-1,1])i.rod([t+e*.537,-11.23,2.73],[t+e*.537,-11.23,2.31],.011,cs,5);i.box([t,-11.23,2.295],[1.216,.282,.112],Je);for(let e of[-9.08,-12.01])i.box([t,e,e===-9.08?4.012:2.971],[.064,.066,.093],"#ff591a!")}function _0(i){i.box([3,-9.2,-.18],[30.5,.9,.36],"#96948b");for(let t=0;t<25;t++){let e=-11.64+t*1.22;i.box([e,-9.2,-.021],[1.212,.886,.048],t%3?"#bdbab1":"#b3b0a7"),i.box([e,-9.669,-.078],[.203,.163,.337],cs),i.box([e,-9.738,-.077],[.257,.082,.274],pe);for(let n of[-1,1])i.box([e+n*.305,-9.589,.033],[.605,.103,.071],n===1?Je:pe);i.box([e,-8.829,.009],[.67,.04,.011],yn),t%2===0&&(i.rod([e,-9.438,.023],[e,-9.438,.142],.064,pe,7),i.rod([e-.1,-9.438,.146],[e+.1,-9.438,.146],.046,Je,6))}for(let[t,e]of[[-12.14,-10.1],[-5.3,-3.04],[-1.79,1.41],[14.78,18.16]]){for(let s of[.147,.264])i.box([(t+e)/2,-9.46,s],[e-t,.029,.026],Je);let n=Math.ceil((e-t)/.45);for(let s=0;s<=n;s++)i.box([t+(e-t)*s/n,-9.46,.135],[.03,.033,.267],Je)}for(let t of[-11.9,-4.29,1.73,6.58,15.77])i.rod([t,-8.99,0],[t,-8.99,1.47],.031,pe,6,.019),i.box([t,-9.11,1.49],[.039,.319,.051],Re),i.box([t,-9.217,1.444],[.163,.118,.053],no);for(let[t,e,n,s]of[[0,-10.04,-10.429,.614],[2,-7.59,-10.19,.577],[8,-2.73,-10.436,.684],[10,2.57,-10.187,.968],[20,11.98,-10.187,.968]]){let r=-11.64+1.22*t;Gn(i,[[e,n,s],[(e+r)/2,-9.871,.322],[r,-9.438,.125]],.011,Dl,5)}x0(i,12.36),A0(i)}function Xh(i){_0(i),zh(Il(i,-6,-11.2,9.5,2.2,.65)),m0(Il(i,8,-11,13,2.3,.96)),zh(Il(i,8,-13.6,8.6,1.94,.6)),g0(i)}function Zh(i){let t="#eef1ed",e="#c6d0d0",n="#8798a0",s="#637784",r="#334550",a="#14242f",o="#134453",l="#1c928b",c="#fbb222",h="#ff6919",f="#32ffb5!",d="#c47642",g="#b5b7b2",A="#10212a",y=(u,_,D,M,T,U,L,C)=>i.box([u,_,D],[M,T,U],L,C),m=(u,_,D,M,T,U,L=6)=>i.rod([u,_,D],[u,_,M],T,U,L);function p(u,_,D,M,T=!1){function U(C,O,J,W,et){let Q=(C-J/2)*M,$=(C+J/2)*M,nt=W*M/2,gt=(Rt,K)=>T?[u+Rt,_-O,D+K]:[u+O,_+Rt,D+K];i.tri(gt(Q,-nt),gt($,-nt),gt($,nt),et),i.tri(gt(Q,-nt),gt($,nt),gt(Q,nt),et)}let L=T?t:o;U(0,0,.91,.516,L),U(.49,0,.07,.19,L),U(0,.002,.81,.41,T?o:t);for(let C=-1;C<=1;C++)U(C*.247,.004,.184,.302,C===-1?L:l)}function w(u,_,D,M){i.tri([u,_-M,D-M*.62],[u,_+M,D-M*.62],[u,_,D+1.12*M],c),i.tri([u+.001,_-.27*M,D],[u+.001,_+.12*M,D],[u+.001,_+.08*M,D+.68*M],a),i.tri([u+.001,_-.08*M,D-.45*M],[u+.001,_+.29*M,D+.17*M],[u+.001,_-.1*M,D+.17*M],a)}function R(u,_,D){let M=(T,U,L,C,O,J,W,et)=>y(u+T,_+U,L,C,O,J,W,et);M(0,0,.041,.777,1.687,.064,g),M(0,0,.099,.612,1.56,.058,r),M(0,0,.416,.566,1.51,.59,s),M(0,0,.729,.625,1.574,.045,e),M(0,0,.755,.59,1.5,.01,t);for(let T of[-.748,.748]){for(let U of[-.27,.27])M(U,T,.419,.042,.053,.59,t);M(0,T,.761,.61,.036,.026,n)}M(.286,0,.409,.024,1.452,.564,a),M(.311,0,.141,.008,1.445,.012,l);for(let T=0;T<6;T++){let U=(T-2.5)*.24;M(.3,U,.414,.022,.232,.549,t),M(.315,U+.088,.394,.012,.019,.082,a),M(.315,U-.062,.537,.011,.061,.019,o),M(.322,U-.062,.537,.005,.041,.009,f);for(let L of[.221,.616]){M(.313,U,L,.009,.18,.091,r);let C=D?5:3;for(let O=0;O<C;O++)M(.321,U,L+.088*((O+.5)/C-.5),.016,.179,.005,L>.4?e:n,[0,.39,0])}if(D){M(.324,U+.088,.397,.011,.007,.046,e);for(let L of[.284,.532])M(.314,U-.107,L,.012,.009,.034,s);p(u+.314,_+U-.014,.427,.103),w(u+.314,_+U+.073,.303,.019),M(.314,U-.07,.297,.005,.043,.017,n)}M(0,U,.763,.47,.216,.007,e)}M(0,-.766,.419,.549,.038,.587,o),M(-.123,-.793,.421,.258,.027,.558,r);for(let T of[.309,.554]){let U=u-.123;if(i.rod([U,_-.805,T],[U,_-.82,T],.112,n,12),i.rod([U,_-.82,T],[U,_-.824,T],.101,A,12),D){for(let L=0;L<5;L++){let C=L*Math.PI/5;M(-.123,-.829,T,.205,.007,.005,s,[0,C,0])}i.rod([U,_-.823,T],[U,_-.834,T],.022,e,10)}}p(u+.125,_-.788,.568,.185,!0),M(.131,-.803,.396,.145,.04,.097,a),M(.131,-.826,.41,.097,.012,.021,f),M(.176,-.83,.367,.021,.022,.021,h);for(let T=0;T<6;T++)M(.13,-.795,.193+T*.021,.187,.021,.012,n);for(let T of[-.68,.67])M(.339,T,.083,.061,.063,.021,s)}function S(u,_){let D=(M,T,U,L,C,O,J)=>y(u+M,_+T,U,L,C,O,J);D(0,0,.044,.795,1.678,.073,g),D(0,.254,.146,.535,.746,.129,r),D(0,.254,.395,.388,.676,.428,s),D(0,.254,.621,.47,.741,.044,n);for(let M=0;M<15;M++)D(.241,-.056+M*.044,.388,.115,.019,.332,n);for(let M=0;M<9;M++)D(-.165+M*.041,-.131,.388,.017,.101,.332,n);for(let M of[-.189,.292])D(M,.243,.553,.027,.678,.025,e);for(let M=0;M<3;M++){let T=_+.061+M*.193;for(let U of[-1,1]){let L=u+U*.116,C=U===1?.818:.885;m(L,T,.637,C,.019,"#633626");for(let J=0;J<4;J++)m(L,T,.661+J*.039,.674+J*.039,.032,"#7c4935");m(L,T,C,C+.036,.011,d);let O=[L-.051,T,C+.091];i.rod([L,T,C+.027],O,.007,a,5),i.rod(O,[u-.344,T,C+.063],.007,a,5),i.rod([u-.344,T,C+.063],[u-.344,T,.091],.008,a,5)}}D(0,-.465,.387,.444,.453,.621,e),D(0,-.465,.713,.475,.474,.033,t);for(let M of[-.571,-.358]){D(.227,M,.398,.028,.204,.567,t),D(.246,M,.567,.015,.156,.141,r);for(let T=0;T<5;T++)D(.257,M,.515+T*.026,.017,.155,.012,n);D(.25,M+.066,.34,.018,.012,.076,a),w(u+.244,_+M,.367,.03)}for(let M=0;M<3;M++){let T=_-.222+M*.041;i.rod([u+.08,T,.18],[u+.318,T,.18],.013,h,6),m(u+.318,T,.075,.18,.013,h,6)}}function I(){y(13.16,2.38,.05,1.01,5.51,.08,g);for(let u=0;u<4;u++){let _=.083+u*.44;y(13.19,_,.428,.6,.432,.693,e),y(13.501,_,.424,.032,.408,.648,t),y(13.528,_,.559,.034,.212,.12,r),y(13.548,_,.564,.011,.154,.064,"#5dcdcd!"),y(13.524,_+.146,.375,.026,.026,.107,a),w(13.52,_,.348,.042)}y(13.165,.741,.792,.68,1.811,.051,t);for(let u of[2.26,4.59]){for(let _ of[12.827,13.489])m(_,u,.084,1.283,.028,n),y(_,u,.127,.123,.123,.078,r);y(13.16,u,1.27,.936,.072,.077,s);for(let _=0;_<3;_++){let D=12.845+_*.308;m(D,u,1.303,1.566,.026,"#704233");for(let M=0;M<5;M++)m(D,u,1.34+.041*M,1.355+.041*M,.051,"#824b32");m(D,u,1.555,1.617,.019,d)}}for(let u=0;u<3;u++){let _=12.845+u*.308,D=M=>[_,2.26+2.33*M,1.59-.44*M*(1-M)];for(let M=0;M<6;M++)i.rod(D(M/6),D((M+1)/6),.007,a,5);y(_,3.405,.335,.245,1.082,.481,s);for(let M=0;M<8;M++)y(_,3+M*.119,.354,.267,.047,.436,n);m(_,3.41,.57,1.494,.015,d)}}function B(u,_){let D="#233649",M="#15212c",T="#e3eddb",U=(L,C,O,J)=>i.rod([u+L[0],_+L[1],L[2]],[u+C[0],_+C[1],C[2]],O,J,7);for(let L of[-1,1])y(u-.008,_+.028*L,.032,.063,.037,.026,M),U([0,.028*L,.039],[.009,.019*L,.186],.022,D),m(u+.003,_+.025*L,.074,.09,.024,T),U([.008,.032*L,.261],[-.016,.064*L,.191],.019,h),U([-.016,.064*L,.191],[-.071,.041*L,.222],.016,h),U([-.071,.041*L,.222],[-.083,.038*L,.224],.014,M);i.rod([u+.009,_,.17],[u,_,.292],.044,h,9,.053),m(u+.006,_,.193,.208,.05,T),m(u+.003,_,.247,.257,.053,T),m(u-.005,_,.285,.351,.034,"#986b4f",9),m(u-.012,_,.343,.355,.045,t,10),i.rod([u-.006,_,.355],[u-.006,_,.382],.04,t,10,.028),y(u-.083,_,.237,.013,.105,.069,r,[0,-.42,0])}y(15.25,2.47,.005,5.38,6.42,.01,"#a5a9a0");for(let[u,_]of[[13.996,.464],[15.337,.683],[17.335,1.176]]){y(u,2.47,.013,_,6.41,.006,"#525e69");for(let D of[-1,1])y(u+D*(_/2-.039),2.47,.018,.016,6.36,.003,t)}for(let u=0;u<9;u++)y(17.335,-.494+u*.72,.018,.024,.313,.003,e);for(let u of[14.51,16.18])for(let _ of[2.27,4.47])R(u,_,u===16.18);S(16.14,.22),S(14.55,.22),I();for(let u of[-.609,1.252,3.371,5.356]){m(16.618,u,.011,.237,.024,c);for(let _ of[.111,.181])m(16.618,u,_,_+.034,.025,a)}B(16.655,1.643)}var so="#1889e7",$h="#df7843",ai="#b9ccdb",oi="#859daf",qh="#e3e9eb",$s="#253445",tr="#111c29",Bn="#4b6379",Pl="#ddf6ff!",io="#3ddfff!",Nl="#48f9af!",Kh="#ffa52a!";function v0(i){let t=(...e)=>i.box(...e);t([15.25,-4.525,.052],[5.16,5.81,.104],Bn),t([15.25,-4.525,1.835],[5.2,5.85,.13],qh),t([15.25,-4.525,1.753],[5.16,5.81,.034],Bn),t([15.25,-7.435,1.82],[5.14,.026,.067],$s),t([15.25,-7.445,1.813],[1.54,.009,.017],io),t([15.25,-1.709,.915],[5.12,.152,1.674],oi),t([15.25,-1.801,.756],[1.385,.062,1.309],$s),t([15.25,-1.835,1.479],[.29,.032,.062],Nl);for(let e of[-1,1]){let n=15.25+2.493*e;t([n,-4.52,.92],[.116,5.766,1.694],qh),t([n,-7.407,.932],[.139,.061,1.687],ai),t([n,-7.439,.935],[.039,.009,1.643],Bn),t([n+e*.064,-4.53,.252],[.02,5.742,.23],oi);for(let s=0;s<15;s++)t([n+e*.064,-7.347+s*.402,.973],[.023,.045,1.571],ai);for(let s of[-6.25,-3.04]){t([n+e*.074,s,1.208],[.022,1.38,.559],Bn);for(let r=0;r<7;r++)t([n+e*.089,s,1.003+r*.067],[.023,1.296,.036],oi)}t([15.25+e*.326,-1.842,.741],[.638,.028,1.266],Bn),t([15.25+e*.347,-1.862,.958],[.281,.019,.505],Pl),t([15.25+e*.094,-1.881,.667],[.023,.061,.208],ai);for(let s=0;s<10;s++)t([15.25+e*.391,-7.125+s*.555,.108],[.778,.551,.009],"#879db2");t([15.25+e*.543,-4.632,.115],[.025,5.531,.006],Pl);for(let s=0;s<5;s++)t([15.25+e*.635,-6.979+s*1.11,.116],[.088,.053,.008],"#ffb841",[0,0,e*.57]);t([15.25+e*.323,-4.533,1.626],[.096,5.607,.084],$s);for(let s=0;s<6;s++){let r=-6.903+s*.917;t([15.25+e*.323,r,1.577],[.062,.852,.021],Pl),t([15.25+e*.323,r,1.686],[.021,.021,.129],ai)}t([15.25+e*1.322,-4.341,1.484],[.401,4.659,.045],Bn);for(let s=0;s<4;s++){let r=15.25+e*(1.189+s*.085);i.rod([r,-6.65,1.535],[r,-2.02,1.535],.027,[$s,so,"#15a7bb",tr][s],6)}for(let s=0;s<7;s++)t([15.25+e*1.322,-6.541+s*.732,1.601],[.435,.027,.026],oi)}}function js(i,t,e,n){let s=(r,a,o)=>n?[t+n*a,e+r,o]:[t+r,e-a,o];return{panel(r,a,o,l,c,h,f){i.box(s(r,a,o),n?[c,l,h]:[l,c,h],f)},led(r,a,o,l,c,h){let f=n<0?-l/2:l/2,d=c/2,g=s(r-f,a,o-d),A=s(r+f,a,o-d),y=s(r+f,a,o+d),m=s(r-f,a,o+d);i.tri(g,A,y,h),i.tri(g,y,m,h)},tube(r,a,o,l,c=5){i.rod(s(...r),s(...a),o,l,c)}}}function jh({panel:i,tube:t,led:e},n,s,r){let a=s?.502:.548;i(0,s?-.269:-.394,.755,a,s?.538:.788,1.209,$s),i(0,.009,.74,a-.061,.028,1.069,tr),i(0,-.143,.136,a-.034,.308,.065,tr);for(let o of[-1,1])i(o*(a/2-.022),.021,.751,.028,.044,1.176,Bn);i(0,.015,1.31,a-.063,.047,.061,Bn),i(-.106,.041,1.313,.124,.012,.029,n%4===2?Kh:io),i(.118,.041,1.313,.061,.012,.019,ai);for(let o=0;o<6;o++){let l=.298+o*.173;i(0,.033,l,.398,.023,.151,o===2||o===5?Bn:"#374b60"),i(0,.049,l+.007,.364,.014,.092,tr),e(-.134,.059,l-.008,.056,.014,(o*3+n)%8===0?Kh:(n+o)%3?Nl:io),r&&(i(.082,.059,l+.005,.147,.008,.024,"#5b7182"),e(-.063,.059,l-.008,.025,.014,(n+o)%4===1?io:Nl),o%3===0&&i(.109,.052,l-.053,.089,.009,.014,ai),s&&(i(.18,.059,l,.02,.026,.094,oi),i(-.127,.059,l+.02,.078,.01,.008,"#556678")))}if(r){t([-.211,.075,.233],[-.211,.075,1.278],.014,"#258bad");for(let o=0;o<3;o++){let l=.315+.346*o;t([-.218,.067,l+.056],[-.124,.106,l+.055],.007,"#49bfd4"),t([-.124,.106,l+.055],[-.091,.056,l+.02],.007,"#49bfd4"),i(-.211,.073,l+.127,.039,.037,.019,Bn)}}}function Fl({panel:i,tube:t},e){for(let n of[.203,.811,1.239])i(0,.085,n,.249,.125,.02,oi);for(let n of[-1,1]){let s=n*.067,r=n<0?so:$h;t([s,.131,.168],[s,.131,1.416],.034,r,8);for(let a of e?[.184,.821,1.235,1.364]:[.184,.821])t([s,.131,a-.013],[s,.131,a+.013],.042,ai,6);if(t([s,.131,1.286],[s,.131,1.332],.043,"#d0a569",6),i(s,.171,1.311,.018,.059,.081,n<0?so:"#cf4e2f"),e){let a=.958+n*.046;t([s,.152,a],[s,.19,a],.05,oi,10),t([s,.189,a],[s,.196,a],.042,"#f8f2d5",10),t([s,.199,a],[s+n*.016,.199,a+.023],.0035,tr,4)}for(let a=0;a<3;a++){let o=.309+.346*a+n*.021;t([s,.13,o],[n*.175,.13,o],.012,r),t([n*.175,.13,o],[n*.211,.057,o-.027],.011,r),e&&(t([n*.104,.13,o],[n*.132,.13,o],.018,ai),t([s,.106,o],[-n*.184,.082,o],.009,r))}}}function tu(i){v0(i);for(let t of[-1,1]){for(let e=0;e<8;e++){let n=js(i,15.25+t*.805,-6.46+e*.56,-t);jh(n,e+(t>0?2:0),!1,e<2)}for(let e=0;e<3;e++){let n=js(i,15.25+t*(1.059+.515*e),-7.244,0);jh(n,e+(t>0?3:0),!0,!0)}}for(let t=0;t<4;t++){let e=-6.18+t*1.12;Fl(js(i,16.055,e,-1),t<2),Fl(js(i,14.445,e,1),!1)}for(let t of[-1,1])Fl(js(i,15.25+t*1.3165,-7.244,0),!0);for(let t of[-1,1]){let e=t<0,n=e?so:$h,s=e?16.04:16.21,r=e?1.481:1.591;i.rod([s,-4.5,r],[s,-4.5,1.9],.045,n,10),i.rod([s,-4.5,1.854],[s,-4.5,1.9],.074,oi,10);let a=-7.302+t*.047;i.rod([13.84,a,r],[16.66,a,r],.042,n,10);for(let o of[-1,1]){let l=15.25+o*(e?.79:.96);i.rod([l,a,r],[l,-2.195,r],.044,n,10);for(let h=0;h<4;h++){let f=-6.18+h*1.12+t*.067,d=15.25+o*.674;i.rod([d,f,1.407],[d,f,r],.034,n,8),i.rod([d,f,r],[l,f,r],.034,n,8)}let c=15.25+o*1.3165+t*.067;i.rod([c,-7.375,1.407],[c,-7.375,r],.034,n,8),i.rod([c,-7.375,r],[c,a,r],.034,n,8)}}}var y0="agxoDRIATg4MD3EBQwuEBaQBxQfEEmIB6Qu4FLAB0QfMAWkBVwTRAq4BagbEChkAZgT4Ck0C5wlTD0ADJwy4Cu4CmgfUBRoDAQhzB9sAkwgrDyYBOwzNDHoBHQRmBnQDIw1TE9QD4wjnE68EsASUDOwE4wl4A94E8wy2Co0GXwacAhcDtwYHAt0FjwtBFBMGuwzpEH8H3wQJBP4GSQhwDs4IEAkrCPEIqgv8EOMBRgjODyEC5AkrFAMDDgsmDC4Djg4fEB4DpA0+FNcEjQZ5DZYESA4aDpEFsAnFC+YFSwsbEyEHNAsKD40HHQcJEZsGGwfaDUAHzwsODEcHHgfJDbIG7gYjDToHjQs3C8cHyAbUDLEHmQYkDPcHNAsmCmQIZQugCikIPwYTC5QICguKCccIcQaNC1oI7wzQCeAF9QPsCOUF2gi6DuEFygw3DwcKgQZNDzMJiQkMEEQJuQPpCuwJrQXEBgkK9QeHBU8J4wiqBeIFrgzOBsUJCQ44CYcIWA7FDLYKBgg+EDAL4gQPDh0LhgkrBeMKxw0ACR8MLw4LEWkXqwvHBj4PaRDAC9IdAwqGB0Eaog6aCLgcPgjIEaAazgr8EscdoQVRDfMcgxD+DgYeDwfNEOodiAvGB2EeCQo0CEYfmgbNCcUcAwctCqAfBBEwDNIgOA0lE2IgdBAPEGUgyQ7gESQeIwmZElwgnQb+DoogSw6/CIUgDBR1DqEvHQ1fFdwtexEvFKQvWgeJEtMv/wVwDTwv+wekCNku4g1ABr4v1hFKCQwvlBJEC909+xKAD809qAz3Eso9vw+bEtA9bAkNEMc9OAlxC+k9IwueCJw9fg+jCN89HwwrEVkOnA9sDrsSlQ4cCFsO2Qr5EbwSfwWOD7oSaATjDVkOMAY/B7kScgaKBlkORQVFD74XxwvREr4XkBAKDr0XdQ5mCLAatw22B74Xwwv4Eq8akxBTD68aWAaIEK4aCgceCK4aaAeOB74X3gisEWwlXAZ4CYEvqQWvCWwlKwjjEYEv+QckEskungWACTEwGQWpCWAtKwWbC0Uu7gQXC28uJQWlCxIvoAZpEAIvrwYVEesuxgbDED8usiGYERkAQBofCicBdB9tFyAAGRsFEzwBxSOMGa4BVyCZCWIBMxylB7ABlCOiEAUCiR0wFCMD2B9OD2EDsR5gGfsBGyDqFNsAiR8xDSYB4RuQD3oBzCMyFScDbCPID+wEOR7lGN4E+RoKCdQDOR92CK8EvSHBGRcDeCN/GN0G3CFRGgMGKRunEY0GjRwcCBMGYRt0C38H0x/sDc4IDB8yFPEImB+tFeMBgR5BGb4C/CLbFiECwiD3EU4DtCQwGZYEyhyvEzAE+hyPGJEFRiEXG08EqCE7GpgGxR73ErkGJSSgFZsGpx/nFogHEB3iErMH0iE9EccHMB0jEzcH1BwdEkEIkSFnEEcI6Bw3Eq0HtByMEUsITyGQD8cIhBwcEaMIRxxUEDUJDSG5DkgJbRykEL0I8iLbDuAFShu7Ed0FqR9kE+YFEyNGEcIJ1xwgFMgJBhlgD7IJJBvUC9wFQh6WCboIrRkWDKgIQiD/CuUFRiK4CxEKhyOaDZYIJhu4CucJ5B6QFKgJoyFgEx4LHxp9EuEK4RskChAMTxkdDhYMQCLmDZwcpiCIE3AcpB3ZFBIdDxc5D6Uc9h6SCcUKniCjCrocDRxjCZQa3hwNCSgeIxhUC+UclyH7DCYfgSFnEAMfaxlDE98cBBwFFKkeFhi2EG8eIBi2C5weDB5SFGMgfBlNE8IgZRc9EG0gyx6VCWogphoPCXIgeSBiEhAhviFkDb0vBR//Brctth92Ej4vLBs/FF8u+xR/EZIvzxMrDHUvuBqDBe4uDhZKBwAv+h0xDKM9hh0wCNE90BpRD+c9uBfdD789YBTMDM49GRR8COM9KRZoBcE9GRupBds9qiIwC1oOUyOEELoSmSA3CrwSqyCpFFoOXxlxElkOlx4OFbwS0hnpClgOJxvECbwS9BfrELsSpyIcDb4XuSJREK0a8h/wCa8aBxpiFL8X6h3pFK8acCFwE8AXxheTDL4XDBj+Ea4aOR3gCL8XEBkQCq4aDiEhDmwljB7tBYEv2R0jBmwlWyBXDoEvXCE7DskuAB+XBTEwfB7ABWAtFyBnBwIvCCC6Busu8R8NBz8ujSE0DEUuyiG5DG8ukyErDBIvqx8XDoc03CCIClA3QiHkB/g00hxlEkc3owYYEXo0ggitEzk3xQ0EFjQ1PwXZDQU3qQcBB6U0/BFkAfI06Qq8BDg3tx07A4U2cBmcAco0YA4jFrc/5hJoFm431AXqCt06XBaMAP05yh8CBys/eB+EDhc/GRaAFU4/tgbLD4w/QweTCcw/FxB8AtQ/1BlGAmw/pAnEE7o/oyBkB/Y/mx+eCxJDLhzAEt1AUgpjEyNDSwvzBOQ+SgudBY9D3BxwBCJEERK0FfJDuhrtErpDHRbSAU1Ejxh6FBFIWiAADXRFMA7pFeZH0Ab0DW9D/wewEq1FNAdoC1dHvR6ABj9IkQdDERpIEg8KA45IIxhqAk1INRTyFgVTUQV3Dr1PhwnYFLtQOwjxB4FJSh34AldQdB8lDjBIrh39EWhO5yDzCFFO0gm1BcdTjhdRAYBWig1AFm9ZlQYvFO9UByI4DHpUIyEJBnBYWBwzE0BXnSA6DhhZBwaWEvZYVg6ZBMJZsRXtEyFbux21CjBbjgulCCNbRQUGDA9YFhefBDlbsw2ZEmZbOyBKDok0WR6FEfM2XSGbCvc2lQlXFbw0ihLvFgg3exZcFpE0KQVuCsY03wenE+c2CQ+pAYs0XhH6AOs2MAquBPY2lBpyAYk0ZSE0B+w08xwPAvo2VSD7Dh05UiEYBxE8NCHkBh45NxdXFhw5qB7ZEBA8Ag28Fh45agqAFQ88dRW9Fg080AWEERk5fwUYDw88JQdhBhw50AdSBgw8hxcAABw5DCFyCoFDrCDLC5BFcR4pBJZFwBntFJFFMwpxFJJDjgqxFZNFTRbsFY1DiAZhC5pDcQ+rApJDvhJvAZVFGwajCZVF9BmCApFD0x/bDjNJNh7fEQhMfiCABRBMkxa6FjFJcxWSFgZMpQetEytJqQogFghMtgXrCQ5MOA8dAjVJuxI+AQhMQRoAAjRJkSCkBzVJAwisBwVMGwonBm1YrwoiBQdMdgw7CV1b9A1+B11bewxEFgNMNA/bFm1YHRDjFgZMeQ8VE11brxGwE11bjgUcEJU2oAbiD41AkAXHD7U0OwY/EME/GAbHD9I/BgemD2xGRge1D5VDbgZKEJFFpQYhEEZI4gb/DwxJPgTREO5XygQYEbtYIQsFD3Rb7wmiE289uw5lFbZCYw4uFRJDFQocFG898g62FbRCfw7UFQ1DZhoOAgVM0Bf2AW1YwxZwAQdMlRfVBV1bXxU5BV1b2x6mEANM7RypEm1YMRwyEwZMmBquD11bGRlsEV1bESFmB5c2HiABCI1ACiGpB7Q0gCCdB8Q/oyAVCNA/yR93CGpGgR9MCJVDLyAOCEdIXyDKB5RF9R83CA1JxCIBCBxYPyKiB8FYJSL3B4pY2RvqCV1bfR8LDW89qBxCEb5CghzGEARDox+FDW890xy7EcJCoRxDEf9CcxZZFlpMWBYAFkVMrRYWFkxMcxZZFkpNWBYAFjVNrRYWFjxNcxZZFjtOWBYAFiVOrRYWFi1OcxZZFhxQWBYAFgZQrRYWFg1QcxZZFgxRWBYAFvdQrRYWFv5QcxZZFvxRWBYAFudRrRYWFu5RcxZZFu1SWBYAFthSrRYWFt9ScxZZFt1TWBYAFshTrRYWFs9TcxZZFs5UWBYAFrhUrRYWFsBUtRTSDOlXeBURCpdZ3xGACuVYMhgWDoNb8BTkD1FZ+BZgCXBfRRTkEdNcyhG4DpFYPg9JDapbXxB5EHBffw9aCnFgXxSWESNhchd9DRNjKhBiDT5j+BJDCCNhEhP1B9Nc0xMxClhkhBOoD1hkqxPsDC5loQ7QBbdY/RVxE1NZERsCDipZBhuZCcJb/Rb1BGxZsgs3DsJbRA2iELVYGRGuBKpdWxkhCDZeIRflETlezw7KEdFdzwxCCLld7Az7B9xYrQtgBkxgnQyVBm1gEA3ZA+lSLAkJBYxZaQnQBelSTQ2gBIxZbwz1AipWRgnDAyJWXQkPBDJWbwz1AttXRgnDA9NXXQkPBONX5ApbBTlY8wouBd9gVQvGBD1YLQtYA0lUJwwcA3pUHQz9AhlU7xT5EYtdAxlzE6lmAhk9Dr5f/hHMDENc6Q9KEWpg1A7pCuJjYBXgC1xcfxiWCr5jFBTyB19krBg1DLdrew6gDRtpExHqE/hpihNLCCJqrRBnDH9sbxPwCh5hDxZdDIVhdBbwCBJjrxEwCUNioQ4mC4RjGhU7Bwhmng4VDzNlHxJUDrxhbBA+CKRndRl9DbNnuhjLCT5oIRa2D8xjThGUEcBm/A0QDiJpXxRBCZhrPhByDGVsghdiDoBr9BS+C1JtLBV7EdpobBMCEKJshQ6wDfNgng9jD91jQQ6dC8Ri1w7BCzVhKQ4SDDtiTg9vDhdiaw7nCsFjgA7BDGpmMw/gDPJm8g7RCw5h9Q9zDmBjBg+rCmthfw7cC0JkfQ+iC3xmmw+YDQdnZA9eCv5h0g7dCYpjrQ/MC1JhDBCsDQljsxDhDKZlxw9iDJFn9w/ACothRQ9VC/hjfBCBDVRj/RASDGRkjA/ZCc5kThDFC4xnoxBrDTJnYRCCClVh5w90CwZjORE0DSxjURBACfli9RBvDFdnChD1CetlrxDPCZVhORD0CnFjTxGrDJZi2hESDDpjdRAHCVhkbBGsDB5nQhFBC3ZnMxF8CfthphBsCppjiRErC8lhKhLtDC5kChKODGBnYxLaChpiqhIADe5kPxJMC7RnchGhCbVhURG1CB9lDxI+DPdm/xGBCW5h+BIFCghjoxFyCPRkVxIVDHFkwhKZC2JnCRMtDDBjzBKCCYlhPBIXCspijBNWDNljSxNeCkxnLhJJCKdkEhOcC3xnAhPSCPlhnhKpCQRjyxMCCx5i2hKDCLFlqRO1Cudn2RNmDIxmiBNhCYFhZxQpCiNiFxPUB/FjxBN7C2FjrhQoDNllAhTYCp5n3BTKCzJjwxTgCd9mTBRbCVJhyxSFCyFnyxNpCbBm+BRgCZVhDBT/B51iXRXdC3ZjwxQsCsdniRVwC0xnOxXiCKlhbxQECFVj3xV/C+diqRWiCUFnIRWNCkNnCBb1Cw1nmBXuB2FiORVdCGFlixUdCT5hWBY1C1liWhb5C2JmPRaACltnSRaNCR5hdhd5Cwtm6BUuCNRheRacCypjGxaDCAZm3RZyCVxhshZJC4plqRf0CyNjVBY7CLdidRerCfplqhZYCdJmjRelCyxnDBhhCm5hbhf3Cz5kWxhmDAxkCxeWCJFhOxeBCZ1mCRhrCxZnaRfMCKxhOBgdCqtgshebCAhkxBiiDPlinBihCntmUxjNC7JmDhWbEw9gmxaxE3FgshV/EhRhHBWyE8JimhZxE19iBRbvFIFifxZEETBdwhhYC6ZggBMdDP1b/hfXEQBhMRIhE9hgYBLjEPVc+Q65D9ZgmhGNCktegRFMCsNgrw8wDw9kVxDQEK5fBRDzEGVkuBf2DCNkmxhJDq5fcxnFDU9kTxdQEv5h2hWcEIFjqBPSE+ph2xl1FM5juBsEEYxk9xGKFmpjWBbYEA1mRxDuEp9keBlhE0FmIhUZEyJnZA9nFbRkxxRSFXZm6xDGFpxlZRtZEyZlzBBgFrhkrw+QFZZk7A3TDWVn2BBpFThlOw3PDNphBg97DbZk8wxXC49l8A3pDiBhfQwJEEBlMA/OEYFjFw/XD2Bo/w7hER1naQ1CDZRo0A3sD+5oSw2WDs5hBAwCD+timQ32EOpiQA7AD+9mBg1ZDRpnzQxeEWNm3w27EfhmvQtZDWNmJA2LD4hoRQwQD0JiGw2sEY1kaAyjDb5ipguGD2tmoQ2mD01l6gtaDZpm7QwxEOFn+gsaD/1icwsnDntjkAzVEMZjjAvPDRdmIAzVD05ndwxZEcxlMAs8DgVmaAzKEChpvwsODgJm9goLDutlaQs/DltmcgtEDqllGQwdEfVkqAwQEfNkGwzOEBplLwx2ETNlQgwNEZxk7Ax8D41m3Q1aEmFr6g6XEXNrmRlhCm5hThjbCtZh2RpvDepikBjMBxFkehi+CyJooxruCbZkWhpeDOBoLhlvCWponBpUDh1nSRqvCQtiRxkmCppi5BqfDIViaRlBCH9lyhu5DCRj1BqGCfxmyRrADWBlPxoDDF9oMRscDDJoARutC2di+htIC0tldxpcCaxiABoKC4Bm+hroChhoUhqmCHxlnhs7DZFm0Bu4C1ZjoRsbC0tnFhtfCVZjEhspC9Jk/huEDAZm7xo6CSxm2hsRDChpXRt3Cd5lAhsjCetldRtXCVtmfhtcCall/RuTDPdkHRwHDPFkJxzmCxplOxyODDNlThwlDJxkshpGC41m4BqvDhpr1Bq/DahrNxvoCwNp4xvfEgZnnhqVDLBtDhjwB+BqohT2CAxvPBJTB5ZrABozFrNqhBHjFpZmqhYrF/tlKw43Ez9sOxLUFilsAxbxFZJtMRl9EQRv3hXCDJ9wkA8SDLhvzBDGEYJviRqAEpRmFQxNEpZopBFkGo9lExFMDIVpnxgPCMhqZhtUGQ5lexR1BiRsWQ4fCaFr4B2YEM1nHRDNDwZqzhdMGwxlWw5LCq1s2A+WC6hvaQ/lDTRwew+EDKtuVBEYFFdvyBEOEA5w3xHkEVxwpBCdDHlvFxL2Ey5ujhOTFvxskxO2FqtqRxJ7FxJrbRK0F+Nn8xNMGCRoTRP3CGBt3hJzCyxv/BMdC85vvRG2CO5trhLtC5dw1hOGEMVw7hTMDzxwBhU5EytviBVeEO9w7hXUE/ZvxBZsFatsuBVNFiZtdxe+FjVrHxaDF8FoWBddFohoLhU1CK1sqxaACahvPBbPCzRwTxZuCqtuKBgBEldvmxj4DQ5wshjOD1xwdxeHCnlv6hjgES5uYRp9FPxsZxqgFKtqGxllFRJrQBmeFeNnxxo2FiRoNA5sEs9rIQ5bEkds8g39ERlsYBtlDs9rTRtUDkdsHhv2DRlsZQ7DEtlrgw5bE+Rrfw4pE4VrWhvNDtlreBtkD+RrdBszD4VrBw8lFE5rKg/eE6hr+w6XE1lrVhthEE5rehsbEKhrShvUD1lrXRDaCCltNhTzB7ttDxRyB5ZswRCdB89pihJ1Bxxr4RLVBmppkxUPB+pp1A4wCX1qyg4QCVdpOAI+DepVDQbRCVRUIA1PDRBUmAjyCoFPIAXGFGZX6wEaE3VSMQtzFFZWSAubEwtNvQl1DuZJzQNYDftLKwG2ECZNdwJhFeRNFAbEDKBKcQZkFz9NTgH3DwRKFAvVEX5J4gklFntMJgk9EOVGvgX/DRNHUAH7FEBKDgSyFyxKFghtF+xJZAr8FEBI6wjdE61EhALJDqJHkQXtDzZEFQFMEqVFRQKKFqdG1gbpFyhGOQsvDeBNQQUOC0pOOAovDg1LIwHVDgxQ+wPBDLpLKgJ9FHFRlQDdEbdNnwcLFz9RfAVHF2xOegy+E31P1AqNFQRNJAKFF8JCZgVdFUVA4wjuEApEowrlFsZBDQJwFYFJGQieHaBJ2wXCEelJxQ3JF7JJzw9HGjtFQwsAHY5D7giPHiNGfg0vHFpDNAufG3tMpQtvIKpFtBAJGlJIlg70G7pMABLpHONGShDvHpNEVgv2IAVKxgxYH8NMWRHHGw5LrxMXHyJKRA7+IOdEmhJFIW1GeBAKI+BGHhFkIH9Nmg6jI0ZKPg1cFgtEgAifG29BHQ8WGfREpgWKG1BJGQjNHglHYggQGCNMuQmDG0RMTgxDFddJiw1VGGNLkQv5HANDKAbfEEJQOwvYEvNRzwnMDXNQKwWaC8VR2A2qD+FTcgI1D99S0guFCxxTzwWFFHpS+Qc2CSdVjAsVCyJYWQxaEtZYKgMVE0lX6AYRFRpYAAKhD85XQwWCCk1YbAlZDvdayAXaD/9awgL9Fa5MBAFNEKBQvQBjEK5MegITFqBQcQDXENdO8gHhFWBQAgLcFU5N1gDIEidOcgHiFEdOggHeFAdOvwB7EsdOigEvFedOmQEqFadOqQF5FWdPrwAsEodPoAAxEkdPoQD2Ee9NewCdEb9PVABEEe9N4wJvEvVAKgI3F2hCZwcCFj1BzAWNErhAvQg3EABElwawGPVD2gVxDyRDTQrsFOhF2QD6EOpFPQXhGClHAADYEyJE7gBrFqpHAwb5EDFJBwdjFZVJKwOrE8pJtgNHD5BGIQ0BIk5LSRD6INdFshJVHRdK0hRsIKtI1BFiIeRNthObJgBIaRTRJ+VK5RUlJelHYxF6JWxJzBMTInZH7xGdIBhLexJUIyNHfxVyIZ9K7RPrJmNNdRMJI29OFBbsJDJNjxFgJD5NsBMVJDZJBRaVJ+JJ2RaXJpVKsBMVJDdK6hbQJsFK9BVcJ7dLsBMVJDdM6hbQJsFM9BVcJ7hN/hJxI3xLORenIx1NwBWEJSxOexmhBrhTKR3BAlBUFCSuBb5WmyH3AvZQbRwXDnxVYxvpC9xPSiIyDS5XIyb0CvlOaSWBBQ1MDx8gBXtLoBzMCAlLEh5uDcFLmSEyBE9LKyIMD6xM9h2UB11INieuCOZLbiV3DZlNWybZBupI7iLlBNlHgB6QDAlIVyELD9tICiV4DmVKgSenCyZKiCcbCm9G5R/6BeFGNSRhBgBF3x88CRlEDyF9DQ9FjCV2Dm5G7iTABGRQHR8eA21OVCVgBVFNJxtjB9NNQB9+BGVLNRwbDedOARwQCipLhiE6D81QziAtD1NNNiZhC6tR/CXnDIxO7h/tCtZBKyTvC0NA1ShoCytFKibKEGNC5B9HCbNI6x1CE6ZI9SSVCURK1iV9E4JKWibLFiJGxiFUFVlDjR6ZFD9F3iNsFqRDxSAfFD5MFB/gF/hEbyY1F1VJsSLTFv9MhiUkGrxHciNQGuZEih3kFxZJDB/JFz1M/yTKGNtLViTFHN9KjyA0GpVE3iKMHcFGFyAoHZVG+SCsG4hNsB0ZHH9JwydJEh1FbSFrEgRB0SZ7FexF4x0OEDtIoR0gFPJFkSGlD/JL7R/2EsxLqya0EMVK6ySmEwpMHSKNFd9C6BwECnNQjSE2DMVRkCDxBkJQSRzaAyVSRSSbCN9SgBkGCclScSGIAotUMhzsDeFU1x+UDoBVtyQuCM5XjSO7BElXtSM/DFZWwBrIA+FUpxkVBiNYJh8gA7FYjB/VDLVZ6yCGBqFa2hlgC0RXMBwiCLFavB/ECf5aCifmCq5MTSU1BaBQBiVLBa5Mwyb7CqBQVydyCtdO1SVoBWBQxSVtBU5NjyY/BydOKydaCUdOOidVCQdOSiekCcdOfybwBudOcCb1BqdOYifxCWdPZyakBodPWCaoBkdPWiZtBu9NMyYUBr9PDSa8Be9N6yU0DPVAoyZsB2hCZyGhCD1BASMWDLhAECBtDgBE9CIyDyRDNyLzBfVD9SepDepFgB63CehFzSjLCiJE4Cc4CKpHkSPCBSlHyiKqDTFJoyX4CspJGCVcD5BGxyFACZVJFiUVGxdK6CDKGcBMxR1LGu9IzSPtHpFHoyDbHORNsCGoG9dFnh27HatI6B/9HYxH2R5AIMtHRyFIIQ5HkCMBIM9JAyHHHNJJkB+uI6RKUCKhI/dKeB4nHfFKYCFVHQ1NOCHzIHBOwx57H8ZN7x8SIBNJAiApJDtKHiEuIFRJ/B/0H5BLAiApJDxMOSFQIN5KhyHuIM5KYB4LI+NM1h4lIXxOnx9HH59KGiSVJJtQchB2IMVILRNmKQdRKyH+GjFJgiJTIxZRhREEIINK4RO7JytRHCB9G5dKswYvEqgDhAiLFFkFFgZ3CvgIwgqtCI0J0Aq5CP4IhA2FB7wSjiR6FKgD1iJREpMFYR3XE/cGHSI4EocHCyLzEQoHRBbhFZI0zQQdDfU2txaAAA08QQesCDRJYQcKCSlYUwv+FStYtgS/EAlYsBvUAilYqR/GDytYThaMFe03wxaKFVxa2hWOFVxahxbxFStPTRY0Fh1PoxZKFhZP8grfAzFTzwxvAyNYFQlPBCNYegwcA5JVYwzPAqJVUgnpA5pVegwcA7NWYwzPAsNWUgnpA7tWegwcA0NXYwzPAlNXUgnpA0tXghSAFYBmlRhRE21pLA6KDEphOA7ZDLpmFg87D9hmeA+cDrxmLBDyDeJmLBEkCb9lZhEdC7BnnhP6B25ioRY/CyFnYgzIDMRiSBseEudkWBiOCiVnfhldCqNnERqeDnlkBxsjCSlmdw1gEkpoBw2XC8VqlA9FCSdtaBYvBydt5g1lEH9sEQ7MEJpsFQ5CEOhsNhqhDH9sYRoIDZpsZRp+DOhs7Q0rEUBs+Q1tEZls6w2EER1s4ho1DUBs7hp3DZls4BqODR1sxhLhBnFq/BGMBlZpBhFgB6JqEAoZFVJWwQIADFNWXRDeJJFH/hOoI6ZLXhOJJMBKbxYWJzxMcBTDJONJKB60IX1KyCAJILNKYyBDIJNJAiApJDxL+yBTILBLMiDuH8hMAiApJD1NIk/rOwAAEFC4QCIBUFLHN5IB9kqfRGIBiUssOhYA4UgqQJYBUlEGM1kB9k0lMpwBuEmOOe8B209JQEIChU4eODcDFExRQPsCi05PPdMA8E/RQMMDZVLCNkcFV0tgPhoBdUuvRN0ERElrQnwEbklVOrcEL0xUNssBqVD8NCQCVk57MsAD6U91MsIFtE8IQL4Gr0xaNRgHsUtEPY4I9U6MNi4I5E1FPqcIuUskP84Bk0jlPwADiUu5QigCzE8TQgMD206PPGYDKEvnRNsDhUr8O2QE20ziQ3QGjlBRQFQFiU2iPFEGjk1VQDcHOUkwP1MGz0qLPKsGjE9GPTUHh0+LPb4G90rpO1sHvU+aPHMHDkuQO/UGa0saOhwIIVD3OrEIKVD5OiMIq0sJOYkIWVAoOuMIkUuNOaYIo1HSO6AFtEqpNqUF4EvWPaEFHk+1P7YJtEn8PNEI1EsSP+AImEnxN4AJKk2PNZwJt0+mNecIX1BoNqIF+VIDOVwJ4FK6OysInVFoPjgKg0pdPrAKA0kKO58KM1EMNnIK01I5O5wLO1IvOJcO51PYPbIcckyCN1wZsFBqNzAZ8lNuOocbo0z4QYkbgFAuQrIcOkrdOc8bJErsPoMZxlI7QMIctEliPb0cqk1SN1Uc1lEhOBcdpk+NNzYdM1RIPlEfok0vQgMfBlItQRQfn0qDP6MdREpuOy8flEz2N1UfK1BqN+4er1M2OicfAVFMRIEtxlXQQMAtLk1bQ48rNklNPvEt0UoEOWsttU4yNuIsGFTdNrktd1a8OlEsj1RzQDM7SFblPEg7sU0xQCM7XVBnQTc7dkxLPDc7jE5KOE47g1HxNgM7M1UuOUM7v0h+Or4NK0xZQL8NLFLbPr4NbVOGOfIR7FKOOL8NFUzKQPIRxVEvQPER4UgrPPARjE2vNe8RDE53Nb4NIVN+P7wWA1P+N5AZkVOBOb4WM0zXQb0WdUqPQJEZMVIKQY8ZV0kVOsAW50orOJIZKU9jNr4W8Eo3Ptkj7Uw+NoEtP0wTNtkjQkoMPoEt+UkpPtAsTUznNSouzEvGNXcr3kozN00s3kqvN8As8kr5Ng0tgklWPFAsqUnEPKssq0kjPBIt4VqwTFkBPV6QTZwBdWADRhcA1VzjQBAAF1ybPmEB41nvR5IBSmPHPlMB2mAiO54BNmLXRjMCC118SfgC11+NQB0DuFs4Q84Cg130R9IA22BVQRoBr1x5QWkBaGACSgUDxGJgRbcEAVpLSqkEKV+rO6oD72JKPXwEd1y7TPUCgl6OTJMGSlxBTcIFEFvWQkYG6WCvO9EFTV7aPS4HgWByQo4Ixlw6R3MIX16SSysCIWHTSQADFl4gSNUBy1kOSc8Cy1q8TC0D/V0kTi4EX12zRcgCFlzKRKAE+V/JRRMEW2BQTHkFFVrARl8FqlmuS2QFrFs/SwsH6V6pSgQH+2B0R6gFVl29RyQHyVu5RfQGiGCZRvgG0lu7RWYGP1zeQ7QH8GD4RO4HK1xaRIwHalxJQxwIJGE+RCQIJGEQRK0I8mKERKAFAFs7Q54Fx13NRqUFV2DFR3YJrFpVRcUIelyQR0kJeFoeQEcJnl8MPooFFWT+QbMIDl+3Pe0IRGJnRswJdlllQ2AKi2FYPmQKRl6yPWsKhGNVQl0KkV7NR+YLt1ouRgsLfmJ2REIZP2GQRhAcWVtqSGYbmFg6RV8cO14+SAEdYGJzQU4ccl/9PeEYZ1sYPi4VK1ytPYwcTWA+PuccdWCgRrIdi1huQHAbnFhEQjkdV2LJQzgf22EfQP0er1szSAkft1i+QHIeDlhzRCgfw1rOPQUfcl5IPREfsV7VR5gf7WEqRbst32J1PsUrwV1LSEotK1l4R20sbVU5QpMtGFdEPXQtD2AvO/IsSltSOiYtOF8ZQwo72GCQPzc7GlsWREs7SlgAQyU7DlfWPjQ79VgoO0g7JVypOSc7GWBMPEA7J1nzQ74NpFxGSL4NWGO2Rb0NJF+3SPIRgVjZRPARlltKPr8NAV0mPe8RU2EcPr8Nz2MjQvIRIWONRL4WjWHoRo4ZcWJOQJAZLl0hSb8WDVhyQ70WXFtPSI8ZVVw0PbwWJF44PZAZ6leQQZAZyGEcP70WDWE2RdkjCmM9PYEtXWISPdkjYGALRYEtQGFzRdAslGMwPSouE2MQPXcrYmL8Q00sXmJ5RK8seWLHQw8trl+CRVEyamItQ/w0C2Q0Qb0yOFujR/M0pUmhO0Qy6EmsPuU0E00vQ/cyG0pGOLQ0d0/ZM24ytVpUNLgyQFOWM+U0cGOhOzo0uWAwOJEyg02WQwg9F1EKRhk1B0woNmM4uF7NNYw3RmPBP4M8Tl/DRXA8K1TfRqQ8WUqYOt88303DNRw9nVhLNCU9t2DtOME8y0pOPws9yGN9QEU92WBzQz9AhFqdRyI+iUtUP1BAdVP0Mz48IVN/NLdAI2IzPERBwlANRRZBPVkLR+BA4125Nm5BzFc2R6dEx2DzRIhCeE1OQ99EV0siOZlA+UmbPb5C6kw8N1ZEqWLSPjVFU0o5PBFFgVc/NIBFQl81OEJFClVkRyNG5lEhR4dP20nROGJMK0oiQFZNeE/lNGlGN2M0O/ZMel9zRSdFIFy7RxxLO2PmQQVL4FHZM0FQUl8FN9xSxUxEQ6xVE0gjPlxRimIjRexQ3GSeP7dUbloRSJRTZGAXRllVaEiNPDhVIlYpNftVm1RhRUtXwl/HQVpX2VEdN05XBkvJNlpUT12AOWNXs05ZQI1XC2D0RVMy51ytR6I0y2J8Q6c0+EmRQIMyiVBMRrc0DlTER1oyuEttNY0yZUlWPpg0J1gZM1UyaFqwM5w0r1IwM6U0vmGdOFMyf2S1QLIyYmNJOqo0yl+RRrU2fWSUQIo5f2RbQLY2q1QdSLU2fV1GR4g5GExnQ7Y2kkobQYg5CFOTR4Y5w0iRO7I2sklrOYg5WU8VM7Q27U9cM4U58l/tNbQ2nGIzQ6lAo2EeRKNCk2PBPKlCclc0SKNC60oiQLpAmEpWQaZCH1RRR7VAYEziNsFA/lcgNLpAT1u+NKdC40w+NahCtGAuOblAbl83Rh9GnlzmR9VImGTcPt1I9FMdSBxGG1NvR9NIM0k+PhdGd0q+QdVI0ErGN9dITk4ENR9GR1HvM9NIFViPMyBGZVuUNNRIM2HpOB9GmWOoQCBGbE+SNNJI5FFaNLVU3lLNM9RITlILOIVXZFRaN4VX40vCQtBI1k2WRLRUkU4PRdNI60+eQYVXb1E1Q4VXPklJOkk0O0qgOtU9aUkDOn0yukm7OhI92UlHOiM9rUqhOnVD2krNOr1A3kndOqRCIUrXOjtFY0rZOvlF0Ec3OjtUIUi3Ov9UW04kPJtXGktWP9k6K04mQ+c//k3OQj9A/ErOP9k6ME6EQ+Y/w01lQzpASmEHOdJINl+tN7VUnF66NtRIHV29OoVXmVsmOYVXwF02R9BILFvpR7RUTlr8R9NIulpQRIVXpFgBRYVXIWS1QEs0DWO8QNY9+2PoQHwyj2OaQBU9cWMOQSE9jWLzQHRDZ2KsQL1AFWPPQDxFXWOvQKZC0GLUQPpFOmULQmdU/GR7QQVVvGS0QdBUm14yQIVXDWCQRNk6pFugRu8/w1snRjJA718HRdk6jVsZR/M/n1udRi1AwFT/RpI1UFQDR49W4VMHR5I1CVS+RyNJH1RnRw9JWlSkRxZJCVS+R71MH1RnR6hMWlSkR69MCVS+R6NNH1RnR49NWlSkR5VNCVS+R4lOH1RnR3VOWlSkR3xOCVS+R3BPH1RnR1tPWlSkR2JPCVS+R1ZQH1RnR0FQWlSkR0hQCVS+RzxRH1RnRyhRWlSkRy9RT1cPPzZUSlktPdJVH1bBOydVOFqFQM5X+1WyQY9VSliUQstX3VpYPWxbclQBQ+tY+VMuP9dUllK+PM5X8lHrP2xbP1R2OmJcrlTOQgxdOln1QOheTFNIPRFfIFh1OgxdXVhCOutY4Vd3PB9g7lTNQB9gZ1aiPuxgxlVONvtUPVV7RP9U8VssQ2lVFV6HP+VXDl26OahVUE+EPvlUxFQTReVXN0/CO+VXXFiYNrlZcF2APT9ay1ZsREJaA1A7QN5ZElNqN8dZTVM/Nx5VElNQNT9cvVPyNV9cdVXrM2xPrVH6MsdVfVG8M2xPRVWtNMdVglU5M7FP9VFWMm5U51GSMrFPc1V0M25UYVXhMhRTY1L7MQ1TUVJFMhxT7lIXNINUEVP5M8xclFPTM4dUKFSTMr1QElXdMuxQGlXAMo9Q/lQ9Q6tctVgOQoRlW1p5QWhd0VTLPuVYd1EoPxZe7VOSOANeEFimPwdZFVzXPBFfuFmoONFdXlx7On1m9lL7N4xjSFI/PWpnwlkPNrpiu1WYNiVm+VfnPIpc+VY+OU5cSVSRPIVdulv4OghenFmENzleR1eBP4BhHVxfPfBgjFR8NxpenVIuN6dhPVL+O3xhVFv2Nn5i6VzeOZ9jkldwNdpjhFtwPKBlmVI0OqJla1ebPcJmV1rEOWtnklciN0BnNlKJO6dcHFIrPClgu1JLOl1c+FHMObZfD1N6OCZfo1JAOTlis1KoOj1iV1OROIJdxFIhORthyFKmO69cpVLOOwFgxFOWODhhRlP6OSRcJFPpOR9igFMmOvdbqFM5O/JcG1QwOF9dzlI/O5ddUlNXO3Zg1VPKOexh7lN5OIZhulPSOmxc61QUOaVeU1Q9OTlcg1SoN2xfvVOLO5NfMVS5OTxibVSkOPZhh1TVOo5cg1SLOS9cOFRtOyNgyVTONzZgblS9OfhhElWwOAFiGVWyOiZcHVVBOdtbp1RxO/leRVUKOqth4VWbNzBfNVWAOKJhVlWHOhFcXFVrOw9fB1ZXOQJcCFVIObJexlXYOcxhqFXuOsJc2VaXOZ9fNlaZORVcqVamN2Ze21WpOHtgxFX0Ouhgd1a2OAliZlZPOhNcZ1aTO6ddDVepOKZcWFbEOBZdF1fMONZhGFevN35gh1YIOuph9FZvOsxb6lcPODtgmVdzOLtcXVZbO39eElfIOjBh4FaLONheTlflOKJhnFdtOgVcoFcwOStc61YTOwld2VcMO1RgHVjGNxZf/la9Ogdh3VfZOMlhxVezO/FfxliAODlhSFjiOR5cVFhkOF5dDlgwOQ5iMVgtOvNbvVj7Onxcv1hiOS5cD1kQOBpgKljvOYJhA1g0PLlexVi1OddhpFgEO+VbZVklOGhfllgKOz9hOllAOWBcR1m1ObxhuVhNPLldFFmcOgJcYVldOzNc6Fl7OFxe5VhiPNdehFmFOfJhjlkPO7dhBVoPOzZcO1oMOWxdNVnFO51cJ1o2OY9hI1pVOg9ifllYPKxgAVoGPA9chFr7OMhetVnjPARfbFpvOh9c5VoqOzNeFlp3O6xhlFr5ObFhWlonPBNcZlojPflfKFs/Oqpc+Vq0OvBh/VpgOchf7FnZPGdfC1uhO0Jc/lo9PRddeluaOeleRloSPUBfFFuxPFphp1tbOrFhGVs5Oz1ieVt4O2VcOVuOPYVcKVwpOgJgeluSOzBiOVtWPWZhkVu9PT9crVxRO39ewFt1PBJcMVvAPsFe8FtNO21h6FvqPBZiFFYiQ8Zf71QLQgphwlQsQ3lf1FXhQ3Jh51W+QjBivlRZQzBiY1WuQK9gsFPiQodhMVneQkNhsVloRFNjtVsAQ3pjDVWAPsRim0/gP+pi91g5QO5hllGtPtVj81kMQYVkDlhYQX5lzVHFQrhjqFMyQY9lSFBiQDhjNlKiOCFiVlAnQFtknlHzOhRdelCUOT9eqVC5PAJeyVI7O7hgalJnOO9dO1AVPdJhn1IyN7JgqFFzN8hiolD7Ocdj6VGsOWZkW1HfPDtjC1CkPNdeBFLJOORgrFDZOVVd7lClN7hgn088Ofdg8U8zO6pj9FBPOzdj81DXOKljQVAJOttdJE9vOh9hpU8hPC9fOFHvODphdlDXODpjTlABOCBg009gOwhjaU/eOsJeTU9qOrJiUE+bOyxhDlB1OGJiqU8rOcVekU+GOIFg0k9vOBxhsU/zN6dgHU9TO/5gvk59O5Fh9k4CO5FhG1vWQl5k61xOOyFi7FoLQzFjfVyTPAFd711BPPVdLV3bOVBgOVxcP6FdcVvSPPNiklv3P7lhfF2TPx1hnlz9Pr9jM119PGZkvV1aOsxiUl17P2VeSFyVPoFfRF37P0lhrl0XPVZdA19dPAZgFF7XOtdgxFymPCNivl25PRBky10rPLljGV6nPdldeF2CPOpfg13IP75f2V7pPVRg2V55O3hgul0KP9FiXF6XPF5jAl/iPApfAF/VO+ZgQ15CPrleql6RPdZiHl8pPMdgwV4/Pahk0166PMZkKl9pPIFga19TPBxhSV/XO6dgH14tP19hyV7/PLZkpV4bP0Rhtl43P/5gV15gP5Fhj17lPpFh3laZM0pjsVFFNoxk0k9HO9FkmF6COi9ka1yHQZBlB17BOpJoaFBQQOBlrVRuQgxqllZNRENmelCzO09p8VyZNo5jr1lSNDJo1FpFQI5qwFPiNRRpO1sTPEVr9VIgPIxrjFkxN8Fql1aRP+1rcFmhQRVlwU4bOtBkSVMGSENnrF6aOBdku1f7MjRjGlxZRVNmEl5MPVhlNVY7QaxmPk4qQW1m6lbsMxZkY1auMyZl91SkM05n2VTPMxdl8VQwNd1nr1XANuJptFXoNRVqjFNNOCVrrlREOelralTEO5trg1JhPetrp1JPPpBq8FJIQbNpuFLpQZVnPlHKQe5nR1gENBFmt1i7OJprX1nrNMhllVnpNANoy1dJNp1qUVfMOEprVlbTO7psTVdjPN5r21anPxVs8FXAQsto+1TQQTtq/lQrQi5oUVzwNRZljlyON1pp21ztNH1lilv+NHplY1u2NwhpNlv3NsVpdlvdO+hrplkZPmBryVkjPAdsKFqwQNFqUVk/P/prDVgmQ79nDFkyRCxovFHZN9ZnfVFqONNnvVFSOJJns13UOtZndF1mO9NntF1OO5JnGlFLOftnIVGtOAVoLVHfOK1nsl1vPPtnuV3QOwVoxV0DPK1n0VAHOuhn2lBvOfdnxVDpOUVonl04PehnqF2hPPdnk10aPUVo5FCGOyNooVDYO3lo5VBwO4Zo21yCPiNomFzTPnlo3FxsPoZoM1ehMxRl4FqANK5l21qWNHpkDVgsNM1hcFk7NMViiVmaNEJh/1s3NkVieFVfNMhiXlXINMJh60dINkxSwUxcNchQ1lC4O4dQSU6LNyhMlkbnPbhTx0TzOv1OukuhQLRSN0z7P81Jfk3+OspGK0kmN8hIWEWdOOdJG0QXPZ1KUkvMN3xHYEa0QP9J00UROOZG7UxsPmZG0UlgQUNJIUwqPOlDcEqkOBVEW0MxPCBHRUTGPw1HtUeLQdBGzkqsQDVFJ0oHP8lBZkezN55EV0kkOlhBfUTfObZCYEPxPa5DckZTQTRDV0+uOplKfUv8Nf9KBk4BO+RHP0YON65MmknBNopITEQ1PANOS0RGOXJKhEf/QNRNpkUiQB9LIk2vQCRM40pbQcZJr0OROV5B/keaOPRAukvAPU5CSkoMO/U8nUL9PzJDIEIkQPI5O0cOQq9DY0nQQuY62ErgPsQ3qkanO1M4T0MOPaU4wEg3PKI3gUTnQ7w5SUT+PL81mUruQZE3xUbwRIc3VUpwQLc0vEiHPSM0bkJuQMs1HUONQ0k2Kkk4RBQ2NkljQ1syDEbmPNUza0haP0ExxUXbPjkxBUNMQQAylEV5RQczrEvfPfY7N0ZIOcc6IEurPv84tUGcP808TEKYPfw4rUSGQ9s9mkNXQ6Q6wkkIQ4g9XkgqRLU6EkdAOyU4XEk0O+FMjkxVP4BO4E18OhBNJUtkNlRORVACPllQIkcCOGNPp1CbOZxPRkcIPgJPoU7QNZFRpVAcOW1Utk16PxlV0EWMO51T6EcFP2VUj0YjOBxUxEuKNZZUSU2/OiNXjkkvOipXC0S7PXRJbEU0ODtNJkUjOHRJxUOqPTtNdkM/PYZLtkReOP5Mp0RaOA5Ki0MwPN1KFEQoOvtKBUQkOr5KH0TcOXZLcUN4PJVLgEN8PFhLZkPFPBBMOUSTOS9MKkSPOfFLSURfOadKVUQEOWRMYUSoOKdK50XgOjk+9EJyPp0/2UcKQH4+PUhpPP49zkvxOyNB3EXWQRlB0UniOVFAxEqUQPdC80SsOPlCqERUQStE10KcOkRBVEIvPaVEMUk4Ox1G2EdYP3xGhkUHPK9GJEixOJhDKUdAPtUyFUkRQAwwZUm+Q140R0OZQGgwvkUARucxokK+QQQ0zUUCRCgrVUOAQxQuU0V3RmktoUekRS8vzkenQ8wrxUZgQPYrHUUJQCAvE0UKQoQr0Ej5QbotGke6P2swWEXTRe4wVkTSQl8xKkgLQz4xK0YDQy0yhUadQaMuukWWQsIq7UbgQs0qSUaLQqMuwUYJRN4qk0VVQ7QqDkZ6Q6MuS0VmRL4qZEbGRNEq0kVoRKMuEEVURb4qKUa1RdEqi0bZQ9QtL0eGRbkxNEkaRC8x1UVBQl0vN10OQa5OwWHUQD5MfGcVQB5RO2VIRTRN812YQH9W3VwERn1TvmMCQIRXt2YjSXBVPGd0S+VPiWGlSr9NNF72SltQQ14BSw5VEmRES5JNoGEZS8ZXY1/jTUJP62dSTEFTKGWqSllXQ2cJT/dQl2Q2TxxOYF69TpRTGGDMTupWD2QCTrpXFGeCTs5VBGc5UupTZWGvTyJO6GSgUnFPyWHWUq5PcF/SUl9TZ2JtUiNXmmQQUg9XomfERqlPlWJkR1NMYWcZSu5Prl2bRwpP4WG1SjZNHl1MR6xUTF3SSlpRkWGwRk5YcmAiSplXC2dlRjRW9WW9SR1XDl+PU99QvWLxVNNODmiTU1BSGWUHWVpRU2CaUNFWnV66WSJZYmW1UFdXaGbMWV9ZF2bFXe9VPGHdXPhTkV6yWy1WRmPgXQ9U/2HbWQtcD1/JXnlWzGZ7XexYJGRaXNtcrWV9YDlYLmMtYRBWZ17kXTtaGGAVXd5c9WVdXtFbNmU2YtZbaWAOYU5WDGO9Y4JYZ2BVY81Ysl6sYbZbjmKKYLBeJWfiWdZTaWCrWlRReGafXGRVdF7fViBY1l0VW+VWn2LUVbtaGmHcWJJbMWc0V+VY2GWYWfladmEuXYRTn2SuP0VNg18pPKBOwWF6Qb9MKmZHQ2NPB2ZBPQJPplyuQZxPJF81QUVNvmYmQxxUfWe9P51TRlwmQZ1T+F1fRCBUil1QPHBSZWVEPGVUiWG/RZZUI2G/RWVPcWTqP9FWd19+PF1Vwl/nPuBW3mH+QSpXzmKxUdJOGV+XU6BQb2QEVRJPVGQyT/hPYGEXV7dRi18BUEJRlGZtVtNT02dHU99QG2X5TWFTE2LvTctTomdIUMtT9WIbVztVf1//Uy1W12CoTx1WD2Q/VJFXWmdVUv1VhWOwUF1XrGWIYUVZ7WL5ZARZL2UvY75cEl8kYfBYf15fY09bG2HVXppdgmGQYTNfaGB/Z6NanGKzaCldCWOnZcJZA2TUYuxbpmAoYp1dFmEiZKhZJV9AZs1bBWD8Z5ZeUmOCZSFgA2LdZ4Vf/F9RZLBfEWFQZaBg22KxYmxfFWEaZedbbGHSaI1dVmJ1ZXFbP2KBZUtcbGHSaIJeUmEdZeBc7GCFZIdcTF5jZhRfe2L9Zadd11+AZbhguEhEQqgFK0svO5IHQkuqOq4H8U/JO+4H/VsXRfUGB1y6RFsHvGDIRXMHnlx4QpYIZGESQ/IITWGXQ9YIl2NMP8ksyGPJPk0spWPNPhUtHlRER1wyGkp0N6U0CV/vNYY5Ok5hNXNUE0v2QXZUPEhkOlRU+GFNOnNU2F7kRnZUTVRzRwpK/FONR/xJN1TJR/VJTVRzR/BK/FONR+JKN1TJR9xKTVRzR9ZL/FONR8lLN1TJR8JLV1UGM/hRalW8MghSWlIgMgBSV1UGM4JSalW8MpJSWlIgMopSV1UGM5dTalW8MqZTWlIgMp5TV1UGMyFUalW8MjBUWlIgMilUAFSDQa5luliEQLdnflbEOR1oUVUGOIpdQVaJNwhf1lWXOLNhkFcnO2pcqFT+Q0JgUlA0QYdko1p3QyNkfloOROtk309cOMdgr099Oahk3U//OMZkNE+OO3FhCk8bOzJhxU9AObZkhFC9OQZiTlGVOlpn+lBrOXFncl7gPg1fNF5TP05h5l0TPQZik118PXJn/VyfPF1nv1BiOgFoqFACOy1oslC3OmxoV12GPQFoQF0mPi1oSl3bPWxoq1i6NM5gAlg8NLBiCloYNTBifEqbQLBS+EiINbFSVWTCRbFS0WKuOrBS32H/ZCZek2GXZftcbGHSaHhfU2IyZc5eQ2FYZVteCWFBbcpiAAABAAIAAAADAAQABQAGAAcABgAIAAcABAABAAAAAQAJAAoAAwAJAAQACAAJAAMABgALAAgABQALAAYAAgALAAUACAALAAkACgAJAAsAHAAdAB4AHAAfAB0AHAAgAB8AHgAhABwAHwAiAB0AHwAjACQAIAAhACMAIwAlACYAIgAkACcAIwAmACQAJwAmACUAKAApACoAKwAsAC0ALgAvADAAMQAyADMAiQCKAIsAigCMAIsAiwCNAIkAigCOAI8AjQCQAIkAjACKAJEAjQCRAJIAkwCRAI0AigCSAJEAjgCSAI8AkACSAI4ApAClAKYApACmAKcApQCoAKYApwCpAKQApQCqAKsAqQCqAKUAqACrAKwAqgCsAKsAqQCtAKoAqACsAK4AqgCtAK8ArgCvAK0AsACxALIAswC0ALUAtgC3ALgAuQC6ALsAAAIBAgICAwIEAgUCBQIGAgMCDQIOAg8C0ALRAtIC0wLUAtUC1gLXAtgC2QLaAtsC1wLbAtwC2gLdAtsC3ALeAtgC3QLfAtwC3ALfAt4C9gL3AvgC/AL3Av0CAQMCAwMDBAMFAwYDBwMIAwUDCQMGAwoDBwMLAwgDCQMLAwcDCAMKAwwDIgMjAyQDKAMjAykDLQMuAy8DiwOMA40DjgOPA5ADFwQYBBkEFwQaBBgEGwQcBB0EGwQeBBwEGgQfBBgEHgQgBBwEIQQgBB4EIgQgBB8EIwQkBCUEJgQnBCgEKQQqBCsELAQtBC4EugS7BLwEugS9BL4EvAS/BMAEugTBBLsEugS+BMEEvgTCBMEEvQTCBL4EvwTDBMAEwQTCBMQEwgTDBMQExQTGBMcEyATJBMoEywTMBM0EzgTMBMsEzgTNBMwEywTNBM4EzwTQBNEE0gTRBNAEAAAHAAMAAAAFAAcABQAAAAIAAwAHAAgAAQAKAAIAAQAEAAkAAgAKAAsAHAAhACAAHgAdANcEHQAiANcEIQAeANgEHgDXBNgEHwAkACIAHwAgACMA1wQnANgE1wQiACcA2AQlACEAIwAhACUA2AQnACUAJwAkACYA2QTaBNsEigCJAI4AjgCJAJAAjQCLAJMAiwCMAJMAjACRAJMAkACNAJIAigCPAJIApgCoAN0EpQCrAKgApACpAKUApwCmAN0EpwDdBN4E3QSuAN4E3QSoAK4AqQCnAK0ApwDeBK0AqgCvAKwA3gSuAK0ArgCsAK8A3wTgBOEEAwIGAgQCBQIEAgYC2QLbAtcC2QLWAtoC1gLYAtoC1gLZAtcC2gLYAt4C3ALbAt0C1wLcAtgC2gLfAt0C2gLeAt8CCQUKBQsFBAMHAwUDBAMGAwkDBwMEAwkDBgMFAwwFBgMMBQwDBQMIAwwFCgMGAwwDCQMKAwsDDAUIAwwDCAMLAwoDHQQZBBsEGQQdBBcEFwQdBBoEGwQZBB4EHQQcBBoEHgQZBCEEGQQYBCEEGgQiBB8EGgQcBCIEIQQYBB8EIgQcBCAEIQQfBCAEJAUlBSYFLAQnBS0EJwUuBC0EJwUsBC4EvAS7BL8EugS8BL0EvATABL0EvwS7BCgFuwTBBCgFKAXBBMQEwgS9BMMEvQTABMMEKAXEBL8EvwTEBMMEKQUqBSsFLAUtBS4FzwTSBNAE0gTPBNEELwUwBTEFMgUwBS8FMwU0BTIFNQU2BTMFNgU3BTMFMAUyBTgFOAU5BTEFNAU6BTIFNwU6BTQFNQU5BTYFMQU5BTUFOAU6BTkFSwVMBU0FSwVOBU8FTQVMBVAFTwVRBUsFTgVSBVMFUQVPBVQFUwVUBU8FUwVSBVUFUQVUBVYFVgVVBVIFVwVYBVkFWgVbBVwFXQVeBV8FYAVhBWIFugW7BbwFvQW+Bb8FvQXABcEFuwXCBbwFwQW+Bb0FuwXDBcIFugXDBbsFvwXDBboFvgXEBcUFwAXEBcEFwgXEBcAFwgXDBcQFxQXEBcMF1gXXBdgF2AXZBdoF2gXbBdYF3AXdBdkF2AXeBdwF2AXXBd4F2wXfBdcF2QXgBeEF3AXeBd0F4QXiBdsF3wXjBeQF3wXiBeMF4AXiBeEF4AXlBeIF5AXlBd0F4gXlBeMF5gXnBegF6QXqBesF7AXtBe4FMQcyBzMHNAc1BzYHNgc3BzQHPwdAB0EH/gf/BwAIAQgCCAMIAQgECAUIAwgECAEIAwgCCAYIBwgICAIIAggICAkIBAgHCAUIBAgKCAcICQgKCAsIJggnCCgIKQgqCCsILAgtCC4ILwguCDAILwgwCDEIKwgyCC0ILwgxCDIILQgxCDAIRwhICEkITQhOCE8ItAi1CLYIPgk/CUAJQAlBCUIJQwlECUUJQwlGCUcJQAlICUEJPwlICUAJPwlECUkJQQlICUoJPwlJCUgJRAlHCUkJSQlLCUgJSglLCUcJTAlNCU4JTwlQCVEJUglTCVQJVQlWCVcJWAlZCVoJWwlZCVgJ1QnWCdcJ2AnZCdoJ1gnYCdcJ1QnbCdwJ2AnWCd0J1gncCd4J2wnZCd8J1gneCd0J3wngCdwJ2QnhCd8J3gngCd0J3QngCeEJ4gnjCeQJ5QnmCecJ6AnpCeoJ6gnrCegJLwUzBTIFLwU1BTMFNQUvBTEFNAUzBTcFMAU4BTEFOAUyBToFNwU2BTkFNwU5BToFSwVNBU4FTQVQBU4FSwVRBUwFUAVMBewJTwVOBVMFTgVQBVIFTAVWBewJTAVRBVYFUAXsCVIFUwVVBVQF7AlWBVIFVgVUBVUF7QnuCe8JvQW6BbwFvQW8BcAFugW9Bb8FwAW8BcIFvgXFBb8FvwXFBcMFvgXBBcQF1gXYBdoF2AXcBdkF1gXbBdcF2gXZBeEF2QXdBeAF3gXXBeQF1wXfBeQF2gXhBdsF3gXkBd0F3wXbBeIF4AXdBeUF5AXjBeUF8AnxCfIJ8wn0CfUJNAc3BzUHNgc1BzcHHgofCiAKAQgFCAIIAwgLCAQIAwgGCAsIBQgHCAIIAggJCAYIBAgLCAoIBggJCAsIBwgKCAgICQgICAoIIQoiCiMKJAolCiYKJwooCikKKQgsCCoILAgpCC0ILAgvCCoILAguCC8IKQgrCC0IKwgqCDIIKggvCDIILggtCDAILQgyCDEILAotCi4KNQo2CjcKPglDCUUJQwk+CUIJPglACUIJPglFCT8JQglBCUYJRQlECT8JQwlCCUYJRglBCUoJRAlDCUcJRglKCUcJSglICUsJSQlHCUsJWwlYCVoJWwlaCVkJ2gnVCdcJ1QnaCdsJ1wnYCdoJ2gnZCdsJ1gnVCdwJ2wnfCdwJ2QnYCeEJ2AndCeEJ3AngCd4J3wnhCeAJPAo9Cj4KPwpACkEK6gnpCesJ6AnrCekJDAANAA4ADAAPAA0ADQAQAA4ADQARABAADQASABEADwASAA0ADAAOABMAEAAUAA4AFQATABYAEAAXABgADwAZABIAEQAaABcAEgAZABoAEwAbABYAFAAbABMAFAAYABsAgACBAIIAlACVAJYAlACXAJUAlwCYAJUAlACWAJkAlQCaAJYAlQCbAJoAlQCYAJsAnACdAJcAnACZAJ4AmgCfAJYAlwCdAJgAmgCgAKEAmACdAKIAmQCjAJ4AnwCjAJkAmwCiAKAAnwChAKMACgELAQwBBwIIAgkCCgILAgwCDAAVAA8AFQAMABMAEwAOABQAEAARABcAFQAZAA8AFQAWABkAFAAQABgAEgAaABEAFwAaABgAFgAbABkAGwAYABoAGgAZABsAlACcAJcAnACUAJkAnACeAJ0AmQCWAJ8AmgCbAKAAnwCaAKEAmACiAJsAngCjAJ0AoACiAKEAogCdAKMAowChAKIA9AT1BPYE9wT4BPkE+gT7BPwEOwU8BT0FPgU/BTsFPgVABT8FPgVBBUAFQgVBBT4FQwVEBUIFQwU9BUUFPAU/BUYFQgVHBUEFRAVFBUcFQAVIBT8FQQVHBUgFPQVJBUUFRgVKBT0FSgVIBUkFsQWyBbMFxgXHBcgFxgXJBccFyQXKBccFxgXIBcsFxwXMBcgFxwXNBcwFxwXKBc0FzgXPBckFzgXLBdAFzAXRBcgFyQXPBcoFzAXSBdMFygXPBdQFywXVBdAF0QXVBcsFzQXUBdIF0QXTBdUFPAY9Bj4GPAc9Bz4HOwVCBT4FQgU7BUMFOwU/BTwFQwU7BT0FRAVDBUUFPAVGBT0FQgVEBUcFQQVIBUAFRgU/BUoFPwVIBUoFRwVFBUkFPQVKBUkFSAVHBUkFxgXOBckFzgXGBcsFzgXQBc8FywXIBdEFzAXNBdIF0QXMBdMFygXUBc0F0AXVBc8F0gXUBdMF1AXPBdUF1QXTBdQFCgoLCgwKDQoOCg8KEAoRChIKEwoUChUKNAA1ADYANgA3ADQANgA4ADkANQA6ADgANQA7ADoANQA8ADsAPQA8ADUANAA+AD0ANwA+AD8ANwBAAD4AOQBBADcAOQBCAEEAOAA6AEIAPgBDADwAQABEAD4ANwBBAEUARABGAEMAQABHAEQARgBIAEMARABJAEYARwBJAEQARQBHAEAAQQBKAEsAQgBMAEoARQBNAEcASgBOAEsASQBPAEgATwBQAFEAUQBSAEwATQBTAEcATQBUAFUAVgBXAFQASwBYAFcATgBSAFgARwBZAE8AVQBaAFMAVQBbAFwAVwBdAFsAWABeAF0AUABfAFIAWQBgAFAAUwBhAFkAWgBiAGEAWgBjAGIAWgBcAGMAXABkAGUAWwBmAGQAXQBnAGYAXwBnAF4AYABoAF8AYQBpAGAAXABlAGMAYwBkAGYAfAB9AH4AfgB/AHwAvAC9AL4AvgC/ALwAvQDAAL4AvQDBAMAAwgDBAL0AwgDDAMQAxQDGAMMAxQDHAMYAxADIAMEAyQDKAL8AwQDLAMAAyADMAM0AygDOAL8AwADPAMoAywDQAMAAzQDRAMsA0gDTANQA1ADVANYA0wDOANcAzwDYAM4AzwDQANgA2QDaANAA0QDbANkA1gDcANEA1gDVANwAzgDYANcA2gDdANgA2wDeANoA3ADfANsA1QDgAOEA2ADiANcA3QDiANgA1wDjAOQA4gDlAOMA3QDlAOIA3gDmAN0A3wDnAN4A3ADoAN8A4QDpAOoA4ADkAOkA4wDrAOwA4wDlAOsA5gDtAOUA5wDuAOYA6ADvAOcA6gDwAOgA6gDpAPEA5ADsAPIA5QDtAOsA6QDyAPEA7QDuAO8ABgEHAQgBCAEJAQYBWAFZAVoBWwFcAV0BXgFfAVsBYAFhAWIBYwFhAWABZAFlAWMBZAFaAWUBWwFfAVwBWgFZAWUBlQGWAZcBlQGYAZYBlQGZAZgBmgGWAZgBlgGbAZkBlgGcAZsBlgGdAZwBnAGdAZ4BmgGeAZ8BnQGfAaABnwGhAaABogGjAaQBpQGmAacBsgGzAbQBsgG1AbMBsgG2AbUBtwGzAbUBswG4AbYBswG5AboBswG6AbgBugG5AbsBtwG7AbwBuQG8Ab0BvgG/AbwBvAG/Ab0BwAHBAcIBwwHEAcUB9AH1AfYB9gH3AfgB9AH5AfoB+AH7AfQB9gH8AfcB9QH9AfYB/gH9AfUB+QH/Af4B9wH8AfgB/wH7AfwB7wPwA/ED8QPyA+8DEgQTBBQEFAQVBBYEEwQVBBQEkASRBJIEkgSTBJAEswS0BLUEswS2BLcEuAS2BLMEuAS5BLYEtAS3BLUEswS3BLQENAA9ADUANAA3AD8ANgA5ADcANgA1ADgAPQA+ADwANAA/AD4AOQA4AEIAPABDADsAPgBEAEMAQAA3AEUAQgA6AFEAOgA7AFEAQwBIADsARQBBAEsAQQBCAEoAQgBRAEwAOwBIAFEARgBJAEgARQBWAE0ARQBLAFYASgBMAE4ASABPAFEASQBHAE8ATgBMAFIAUQBQAFIATQBVAFMATQBWAFQAVgBLAFcASwBOAFgATwBZAFAARwBTAFkAUwBaAGEAVQBcAFoAVQBUAFsAVABXAFsAVwBYAF0AWABSAF4AUgBfAF4AUABgAF8AWQBhAGAAXABbAGQAWwBdAGYAXQBeAGcAXwBoAGcAYABpAGgAYQBiAGkAYwBlAGQAaQBiAGcAZwBoAGkAYgBjAGcAZgBnAGMAfAB/AH0AfgB9AH8AvADFAL0AvQDFAMIAvAC/AMcAvgDJAL8AvgDAAMkAwgDEAMEAwgDFAMMAxQC8AMcAxwC/AMYAxADDAMgAwwDGAMgAyADGANIAyQDAAMoAwQDNAMsAwQDIAM0AyADSAMwAxgC/AM4AygDPAM4AywDZANAAzQDMANYA0gDGAM4AwADQAM8AywDRANkAzQDWANEA1gDMANQAzADSANQA0gDOANMA1ADTANUA2QDbANoA0QDcANsA1QDTANcA2ADQANoA2gDeAN0A2wDfAN4A3ADVAOEA1QDXAOAA1wDiAOMA3QDmAOUA3gDnAOYA3wDoAOcA3ADqAOgA3ADhAOoA4QDgAOkA4ADXAOQA5ADjAOwA5gDuAO0A5wDvAO4A6ADwAO8A6gDxAPAA6QDkAPIA7ADrAO0A8gDsAPAA8ADxAPIA7ADtAPAA7wDwAO0ABgEJAQcBCAEHAQkBZAFjAVgBYwFgAV0BYAFeAVsBWwFdAWABXQFYAWMBZAFYAVoBWAFdAVkBXgHjBF8BXgFgAWIBYwFlAWEBXQFcAVkBXgFiAeMEWQFcAWEBXAFfAeMEXAHjBGIBYgFhAVwBYQFlAVkBlQGXAZkBlwGWAZkBmQGaAZgBmQGbAZoBmwGcAZoBlgGaAZ0BmgGcAZ4BnQGaAZ8BngGgAegEngGdAaABngHoBJ8BnwHoBKEB6ASgAaEBsgG0AbYBtAGzAbYBtgG3AbUBtgG4AbcBswG3AbkBuAG6AbcBtwG6AbsBuQG3AbwBuwG+AbwBuwG9Ab4BuwG5Ab0BvgG9Ab8B6wTsBO0E9gH4AfQB9AH6AfUB+gH+AfUB+gH5Af4B9AH/AfkB9AH7Af8B9gH9AfwB+AH8AfsB/QH+AfwB/gH/AfwB7wPyA/AD8QPwA/IDEwQjBRUEEwQSBCMFEgQWBCMFEgQUBBYEFQQjBRYEkASTBJEEkgSRBJMEuASzBLUEuAS1BLkEtQS3BLkEuQS3BLYEYwVkBWUFZQVmBWMFZQVnBWgFZAVpBWcFZAVqBWkFZAVrBWoFbAVrBWQFYwVtBWwFZgVtBW4FZgVvBW0FaAVwBWYFaAVxBXAFZwVpBXEFbQVyBWsFbwVzBW0FcwV0BXIFbwV1BXMFcgV2BWoFdAV3BXIFcwV4BXQFdQV4BXMFZgV5BXoFcQV7BXwFegV9BXUFfAV+BXkFdwV/BXYFeAWABXcFgAWBBX8FfQWCBXUFfQWDBYQFegWFBYMFfwWGBX4FgQWHBX8FgAWIBYEFdQWJBYAFggWKBYsFhAWMBYoFgwWNBYwFhgWNBYUFhwWOBYYFiAWPBYcFiQWQBYgFiQWLBZEFiwWSBZMFiwWKBZIFigWUBZUFjgWWBY0FjwWXBY4FkAWYBY8FkQWZBZAFigWVBZIFlgWUBY0FkgWUBZYFrQWuBa8FrwWwBa0F7wXwBfEF8QXyBe8F8QXzBfQF8AXzBfEF8AX1BfMF9gX3BfgF8gX5BfcF9QX6BfMF+AX7BfwF9wX9BfsF9AX+BfIF+gX/BfQF+QUABv0F/gUBBvIF/wUCBv4F+gUDBv8FAQYABvkFAgYEBv4F+wUFBgYGBwYGBggGBgYJBggGBAYKBgEGCwYMBgMGBQYNBg4GBQYKBg0GBAYPBgoGAwYPBgQGDAYQBhEGCAYSBhAGCQYOBhMGCgYUBg0GDwYUBgoGDQYVBhYGFAYXBhUGDwYXBhQGEQYYBg8GEAYZBhEGEgYaBhAGEwYbBhwGDgYWBhsGFQYdBh4GFQYXBh0GGAYfBhcGGQYgBhgGGgYhBhkGHAYiBhoGHAYbBiMGFgYeBiQGHwYdBhcGGwYkBiMGHwYgBiEGOAY5BjoGOgY7BjgGiAaJBooGiwaMBo0GjgaPBosGkAaRBpIGkwaRBpAGlAaVBpMGlAaKBpUGiwaPBowGigaJBpUGxwbIBskGxwbKBsgGxwbLBsoGzAbIBsoGyAbNBssGyAbOBs0GyAbPBs4GzgbPBtAGzAbQBtEGzwbRBtIG0QbTBtIG1AbVBtYG1wbYBtkG5AblBuYG5AbnBuUG5AboBucG6QblBucG5QbqBugG5QbrBuwG5QbsBuoG7AbrBu0G6QbtBu4G6wbuBu8G8AbxBu4G7gbxBu8G8gbzBvQG9Qb2BvcG+Ab5BvoGJAclByYHJgcnBygHKQcqByUHJAcrBykHKAcsByQHJgctBycHKgcuByYHLwcuByoHKwcwBy8HJwctBygHMAcsBy0HFQkWCRcJFwkYCRUJOAk5CToJOAk7CTkJOgk8CT0JzgnPCdAJ0QnSCc8J0wnSCdEJzgnUCdMJYwVsBWQFYwVmBW4FZQVoBWYFZQVkBWcFbAVtBWsFYwVuBW0FaAVnBXEFawVyBWoFbQVzBXIFZgVwBXkFcQVpBXYFaQVqBXYFcgV3BXYFbwV6BXUFbwVmBXoFeQVwBXwFcAVxBXwFcQV2BXsFdAV4BXcFfAV7BX4FdgV/BXsFdwWABX8FegV5BYUFeQV+BYUFeAV1BYAFfgV7BX8FfQWEBYIFfQV6BYMFhQV+BYYFfwWHBYYFgQWIBYcFgAWJBYgFdQWCBYkFggWEBYoFhAWDBYwFgwWFBY0FhgWOBY0FhwWPBY4FiAWQBY8FiQWRBZAFiQWCBYsFkQWLBZMFigWMBZQFjAWNBZQFjgWXBZYFjwWYBZcFkAWZBZgFkQWTBZkFkgWVBZQFmQWTBZcFlwWYBZkFkwWSBZcFlgWXBZIFrQWwBa4FrwWuBbAF9gXwBe8F7wXyBfcF8QX0BfIF8AX2BfUF9gX4BfUF9gXvBfcF9wX5Bf0F9AXzBfoF9QX4BfwF+AX3BfsF9AX/Bf4F8gUBBvkF/wUDBgIG+gX1BQcG9QX8BQcG/AX7BQYG/gUEBgEGAwb6BQsG+gUHBgsGBwb8BQYG+wX9BQUG/QUABgUGCwYHBggGAAYBBgUGBgYFBgkGAgYDBgQGCwYQBgwGCwYIBhAGBQYBBgoGAwYRBg8GAwYMBhEGCAYTBhIGCAYJBhMGCQYFBg4GDQYUBhUGDwYYBhcGEQYZBhgGEAYaBhkGEgYcBhoGEgYTBhwGEwYOBhsGDgYNBhYGFgYVBh4GGAYgBh8GGQYhBiAGGgYiBiEGHAYjBiIGGwYWBiQGHgYdBh8GJAYeBiIGIgYjBiQGHgYfBiIGIQYiBh8GOAY7BjkGOgY5BjsGlAaTBogGkwaQBo0GkAaOBosGiwaNBpAGjQaIBpMGlAaIBooGiAaNBokGjgb6CY8GjgaQBpIGkwaVBpEGjQaMBokGjgaSBvoJiQaMBpEGjAaPBvoJjAb6CZIGkgaRBowGkQaVBokGxwbJBssGyQbIBssGywbMBsoGywbNBswGzQbOBswGyAbMBs8GzAbOBtAGzwbMBtEG0AbSBv4J0AbPBtIG0Ab+CdEG0Qb+CdMG/gnSBtMG5AbmBugG5gblBugG6AbpBucG6AbqBukG5QbpBusG6gbsBukG6QbsBu0G6wbpBu4G7QbwBu4G7QbvBvAG7QbrBu8G8AbvBvEGJgcoByQHJAcpByUHJQcqByYHKQcvByoHKQcrBy8HJAcwBysHJAcsBzAHJgcuBy0HKActBywHLgcvBy0HLwcwBy0HFQkYCRYJFwkWCRgJOAk6CT0JOgk5CTwJOAk9CTsJPQk8CTsJOwk8CTkJ0wnRCc4JzgnRCc8J0wnUCdIJzgnQCdQJzwnSCdQJ0AnPCdQJagBrAGwAagBtAGsAagBuAG0AbwBwAG4AbABwAHEAcgBzAHQAdAB1AHYAcwB3AHgAcwB5AHcAcgB6AHkAdgB6AHsA8wD0APUA9gD0APMA9wD4APYA+QD6APsA8wD1APoA/AD9AP4A/wAAAQEBAgEDAf8ABAH+AAUBZgFnAWgBaQFqAWYBawFsAW0BbgFvAWwBcAFxAW8BcgFxAXABaAFnAXIBcwF0AXUBcwF2AXQBdwF4AXkBegF4AXcBewF8AX0BfgF8AXsBcwF1AX4BfwGAAYEBggGDAYABhAGFAYIBhAGGAYUBhwGIAYYBiQGIAYcBigGBAYkBiwGMAY0BjAGOAY8BkAGRAZIBkQGTAZQBqAGpAaoBqQGrAawBrQGuAa8BrgGwAbEBiAOJA4oDrgOvA7ADsQOyA68DswO0A7EDtQO2A7MDtwO4A7UDtwOwA7gDrwOyA7ADswO2A7QD1APVA9YD1wPYA9UD2QPaA9cD2wPcA9kD2wPWA9wD1QPdA9YD1wPaA9gD8wP0A/UDTARNBE4ETwRQBE0EUQRSBE8EUwRUBFEEVQRWBFMEVQROBFYETQRQBE4EUQRUBFIEcgRzBHQEdQR2BHMEdwR4BHUEeQR6BHcEeQR0BHoEcwR7BHQEdQR4BHYElASVBJYEbwBsAHEAbwBqAGwAbABrANwEagBvAG4AbwBxAHAAbADcBHAAbgBrAG0A3ARuAHAAawBuANwEcgB2AHsAdgByAHQAdAB4AHUAdABzAHgAcwByAHkAcgB7AHoAdgB1AHoAeQB4AHcAdQB5AHoAeAB5AHUA9wDzAPkA9wD2APMA9gD4APQA9wD7APgA9wD5APsA+QDzAPoA+wD0APgA9QD7APoA9AD7APUAAQECAf8AAgH8AAQB/AACAQEB/AABAf0AAQEAAf0A/wADAQABAgEFAQMBAgEEAQUBBAH8AP4AAwH9AAAB/gADAQUB/QADAf4AaAFyAWYBZgFyAWkBcgFwAWkBbgFrAXABawFpAXABZgFqAWcBaQFtAWoBaQFrAW0BawFuAWwBbgFwAW8BcgHkBHEBcgFnAeQEagFtAeQEbQFxAeQEbQFsAXEBbAFvAXEB5ARnAWoBfgF7AXkBewF6AXcBdwF5AXsBeQFzAX4BcwF5AXYBeQF4AXYBegF9AXgBegF7AX0BfgF1AXwBdAF2AXUBdgF8AXUBdgF4AXwBfQF8AXgBigGJAX8BiQGHAYIBhwHlBIQBhAGCAYcBggF/AYkBigF/AYEBfwGCAYABggGFAYMBhAHlBIYB5QSHAYYBiQGBAYgBgQGAAYgBgAGDAYgBgwGFAYgBhgGIAYUBiwHmBIwBjAHmBI4BkAHnBJEBkQHnBJMBqAHpBKkBqQHpBKsBrQHqBK4BrgHqBLABtwO1A7MDrwOuA7EDsQOuA7MDtwOzA64DtwOuA7ADsQO0A7IDtQO4A7YDsgO0A7ADtAO2A7ADtgO4A7AD2wPZA9cD1QPUA9cD2wPXA9QD2wPUA9YD1QPYA90D2QPcA9oD3QPYA9YD2APaA9YD2gPcA9YDVQRTBFEETQRMBE8ETwRMBFEEVQRRBEwEVQRMBE4ETwRSBFAEUwRWBFQEUARSBE4EUgRUBE4EVARWBE4EeQR3BHUEcwRyBHUEeQR1BHIEeQRyBHQEcwR2BHsEdwR6BHgEewR2BHQEdgR4BHQEeAR6BHQEmgWbBZwFnAWdBZ4FmwWfBaAFmwWhBZ8FmgWiBaEFngWiBaMFpAWlBaYFpwWoBakFqgWrBagFrAWrBaoFpgWlBawFJQYmBicGJgYoBicGJQYpBiYGKgYrBikGLAYtBisGLgYvBjAGMQYvBi4GMgYzBjEGNAY1BjYGNwYwBjUGlgaXBpgGmQaaBpYGmwacBp0GngafBpwGoAahBp8GogahBqAGmAaXBqIGowakBqUGowamBqQGpwaoBqkGqgaoBqcGqwasBq0GrgasBqsGowalBq4GrwawBrEGsgazBrAGtAa1BrIGtAa2BrUGtwa4BrYGuQa6BrgGuwa6BrkGvAaxBrsGvQa+Br8GvgbABsEGwgbDBsQGwwbFBsYG2gbbBtwG2wbdBt4G3wbgBuEG4AbiBuMGrgivCLAI1AjVCNYI1wjYCNUI2QjaCNcI2wjcCNkI3QjeCNsI3QjWCN4I1QjYCNYI2QjcCNoI+gj7CPwI/Qj+CPsI/wgACf0IAQkCCf8IAQn8CAIJ+wgDCfwI/QgACf4IGQkaCRsJegl7CXwJfQl+CXsJfwmACX0JgQmCCX8JgwmECYEJgwl8CYQJewl+CXwJfwmCCYAJoAmhCaIJowmkCaEJpQmmCaMJpwmoCaUJpwmiCagJoQmpCaIJowmmCaQJmgWeBaMFngWaBZwFnAWgBZ0FnAWbBaAFmwWaBaEFmgWjBaIFngWdBaIFoQWgBZ8FnQWhBaIFoAWhBZ0FqgWmBawFpgWqBaQFqgWnBaQFpAWpBaUFpAWnBakFpwWqBagFrAWlBasFqAWrBaUFqQWoBaUFJwYqBiUGKgYnBiwGJwYoBi0GJgYpBigGJQYqBikGKgYsBisGLAYnBi0GLQYpBisGKAYpBi0GMgYuBjQGNAYuBjcGMgYxBi4GMQYzBi8GMgY2BjMGMgY0BjYGNAY3BjUGNwYuBjAGNgYvBjMGMAY2BjUGLwY2BjAGmAaiBpYGlgaiBpkGogagBpkGngabBqAGmwaZBqAGlgaaBpcGmQadBpoGmQabBp0GmwaeBpwGngagBp8Gogb7CaEGogaXBvsJmgadBvsJnQahBvsJnQacBqEGnAafBqEG+wmXBpoGrgarBqkGqwaqBqcGpwapBqsGqQajBq4GowapBqYGqQaoBqYGqgatBqgGqgarBq0GrgalBqwGpAamBqUGpgasBqUGpgaoBqwGrQasBqgGvAa7Bq8Guwa5BrIGuQa3BrQGtAayBrkGsgavBrsGvAavBrEGrwayBrAGsga1BrMGtAa3BrYGtwa5BrgGuwaxBroGsQawBroGsAazBroGswa1BroGuAa1BrYGuAa6BrUGvQb8Cb4Gvgb8CcAGwgb9CcMGwwb9CcUG2gb/CdsG2wb/Cd0G3wYACuAG4AYACuIG3QjbCNkI1QjUCNcI1wjUCNkI3QjZCNQI3QjUCNYI1wjaCNgI2wjeCNwI2AjaCNYI2gjcCNYI3AjeCNYIAQn/CP0I+wj6CP0IAQn9CPoIAQn6CPwI+wj+CAMJ/wgCCQAJAwn+CPwI/ggACfwIAAkCCfwIgwmBCX8Jewl6CX0JfQl6CX8Jgwl/CXoJgwl6CXwJfQmACX4JgQmECYIJfgmACXwJgAmCCXwJggmECXwJpwmlCaMJoQmgCaMJpwmjCaAJpwmgCaIJoQmkCakJpQmoCaYJqQmkCaIJpAmmCaIJpgmoCaIJgwCEAIUAhgCHAIgADQEOAQ8BEAERARIBxgHHAcgByQHKAcsBzAHNAc4BzwHQAdEB0gHTAdQB1QHWAdcB2AHZAdoB2wHcAd0B3gHfAeAB+QL6AvsC/gL/AgADJQMmAycDKgMrAywD7gTvBPAEtAW1BbYFtwW4BbkFPwZABkEG+wb8Bv0G/gb/BgAHAQcCBwMHBAcFBwYHBwcIBwkHCgcLBwwHDQcOBw8HIAghCCIIIwgkCCUISghLCEwIUAhRCFII9gn3CfgJAQoCCgMKBAoFCgYKBwoICgkKEwEUARUBEwEWARQBFwEYARkBFwEaARgBGwEcAR0BFQEeAR8BFQEUAR4BGQEgASEBGQEYASABHQEiARoBHwEjARwBHgEjAR8BFAEkAR4BFgElARQBIQEmARYBIQEgASYBGgEiAScBHQEoASIBIwEpAR0BHgEkASoBIAEYASsBGAEnASsBIwEqASkBJAEsASoBJQEtASwBLgEtASUBKwEnAS8BMAExASgBKQExATABLQEyASwBJgEzATQBIAEzASYBIAEvATMBKQE1ATEBLAEyASoBNAE2ATcBMwE2ATQBLwE4ATMBOQE6AS8BOQE7AToBNwE8ATIBOgE9ATgBNQE+ATEBNQE/AT4BMgE8AT8BOAFAATYBPQFBAUIBPQFDAUEBPAFEAT8BRQFGAUcBPQFCATgBQwE+AUgBRAFJAT8BQgFKATgBQQFLAUIBRwFMAU0BRgFOAU8BOAFKAUABSwFBAVABSAFJAVEBRwFNAUQBQAFSAU4BTwFTAU0BUQFUAVUBSQFWAVEBTQFTAVYBSgFXAVIBUgFXAVYBkQOSA5MDkgOUA5MDlQOWA5EDlwOTA5gDkwOZA5gDkQOaA5IDkQOWA5sDlQOcA5YDnQOZA5QDlQOeA5wDmwOfA5oDmAOgA6EDnQOiA5kDnQOfA6MDmwOkA58DnAOeA6UDoQOmA54DpgOlA54DoAOnA6EDoAOoA6cDowOpA6oDnwOrA6kDpAOsA6sDpAOlA6wDpgOnA60DqwOqA6kDpQOtA6wDuQO6A7sDugO8A7sDvQO+A7kDvwO7A8ADuwPBA8ADuQPCA7oDuQO+A8MDxAPBA7wDvQPFA74DwwPGA8IDwAPHA8gDxAPJA8EDxAPGA8oDwwPLA8YDvgPFA8wDxwPNA8gDxwPOA80DygPPA9ADxgPRA88DywPSA9MDyAPNA9ID0QPQA88D3gPfA+AD4APhA94D3wPiA+AD4QPjA94D4gPkA+AD3gPjA+UD4QPkA+YD5APiA+cD3wPoA+ID5QPpA+oD5QPrA+kD5gPsA+ED5APnA+YD5wPoA+0D6QPrA+4D5wPtA+wD6APuA+0DAgQDBAQEBQQEBAYEAwQHBAQEBQQIBAIEBgQIBAUEBAQHBAkEAgQIBAoEAwQLBAcEDAQNBAMEBgQJBA4ECwQPBAkECgQQBA0EEQQQBAoECwQNBA8EDwQQBA4ELwQwBDEEMAQyBDEEMwQ0BC8ENQQxBDYEMQQ3BDYELwQ4BDAELwQ0BDkEMwQ6BDQEOwQ3BDIEMwQ8BDoEOQQ9BDgENgQ+BD8EOwRABDcEOwQ9BEEEOQRCBD0EOgQ8BEMEPwREBDwERARDBDwEPgRFBD8EPgRGBEUEQQRHBEgEPQRJBEcEQgRKBEkEQgRDBEoERARFBEsESQRIBEcEQwRLBEoEVwRYBFkEWARaBFkEWwRcBFcEXQRZBF4EWQRfBF4EVwRgBFgEVwRcBGEEYgRfBFoEWwRjBFwEYQRkBGAEXgRlBGYEYgRnBF8EYgRkBGgEYQRpBGQEXARjBGoEZQRrBGYEZQRsBGsEaARtBG4EZARvBG0EaQRwBHEEZgRrBHAEbwRuBG0EfAR9BH4EfgR/BHwEfQSABH4EfwSBBHwEfgSABIIEfQSDBIQEfASBBIMEggSFBIYEhASHBH0EiASJBIEEggSKBH8EhwSEBIsEgwSLBIQEiASKBIkEhgSKBIIEhgSFBIwEjQSJBI4EhQSPBIwEowSkBKUEpgSlBKcEpgSoBKMEpwSoBKYEpASpBKUEowSoBKoEpQSpBKsErAStBKQEpASuBKkEpwSrBK8EqgSwBK0EsQSwBKoErgSyBKsErgStBLIEsgSwBK8EFQEfARMBHwEcAeIEHAEbAeIEFwEZARsBGQHiBBsB4gQTAR8BEwHiBBYB4gQZASEBFwEbARoB4gQhARYBGwEdARoBHAEjAR0BFAElASQBGAEaAScBHQEwASgBHQEpATABIwEeASoBFgEmASUBIgEoAScBJAElASwBJQEmAS4BIAErAS8BKQEqATUBLQEuATQBLgEmATQBJwE5AS8BJwEoATkBKAExATkBKgEyATUBLQE3ATIBLQE0ATcBLwE6ATgBOQExATsBNwFFATwBNwE2AUUBNgEzATgBOgE7AT0BMQE+ATsBNQEyAT8BOwE+AUMBPAFFAUcBRQE2AUYBPQE7AUMBPwFJAT4BPAFHAUQBRwFGAUwBRgE2AUABTAFGAU8BRgFAAU4BQgFLAUoBQQFDAVUBQwFIAVUBSAE+AUkBRAFNAUkBTQFMAU8BQAFKAVIBSwFQAUoBUAFBAVUBVQFIAVEBTgFSAU8BVQFUAVABSQFNAVYBTwFSAVMBSgFQAVcBUAFUAVcBUQFWAVQBUwFSAVYBVAFWAVcBlwOVA5EDkwOXA5EDlAOSA5oDkQObA5oDlQOXA54DlwOYA6EDlAOaA50DngOXA6EDkwOUA5kDlgOcA5sDmAOZA6ADmgOfA50DmwOcA6QDnAOlA6QDoQOnA6YDmQOiA6ADnQOjA6IDowOfA6kDoAOiA6gDpAOrA58DpgOtA6UDowOqA6IDpwOoA60DogOqA6gDqgOrA6gDrAOtA6gDqAOrA6wDvwO9A7kDuwO/A7kDvAO6A8IDuQPDA8IDvQO/A8UDvwPAA8gDvAPCA8QDxQO/A8gDuwO8A8EDwAPBA8cDwgPGA8QDwwO+A8sDvgPMA8sDwQPJA8cDxAPKA8kDxQPIA8wDygPGA88DxwPJA84DywPTA8YDywPMA9IDyAPSA8wDygPQA8kDzQPOA9IDyQPQA84D0QPGA9MD0APRA84D0wPSA84DzgPRA9MD3wPeA+UD4QPgA+QD5QMhBd8D4QMiBeMD3wMhBegDIQXlA+oD5QPjA+sD4wMiBesD4QPsAyIF5wPiA+gD5gPnA+wD6AMhBeoD6QPuA+oD6wMiBewD6gPuA+gD6wPsA+4D7APtA+4DBQQCBAQEAwQCBAwEBgQEBAkEDAQCBAoEAwQNBAsECgQIBBEECAQGBBEEBwQLBAkEDAQKBA0EEQQGBA4EDgQJBA8EEQQOBBAEDwQNBBAENQQzBC8EMQQ1BC8EMgQwBDgELwQ5BDgEMwQ1BDwENQQ2BD8EMgQ4BDsEPAQ1BD8EMQQyBDcENAQ6BDkENgQ3BD4EOAQ9BDsEOQQ6BEIEOgRDBEIEPwRFBEQENwRABD4EOwRBBEAEQQQ9BEcEPgRABEYEQgRJBD0ERARLBEMEQQRIBEAERQRGBEsEQARIBEYESARJBEYESgRLBEYERgRJBEoEXQRbBFcEWQRdBFcEWgRYBGAEVwRhBGAEWwRdBGMEXQReBGYEWgRgBGIEYwRdBGYEWQRaBF8EXgRfBGUEYARkBGIEYQRcBGkEXARqBGkEXwRnBGUEYgRoBGcEYwRmBGoEaARkBG0EZQRnBGwEaQRxBGQEaQRqBHAEZgRwBGoEaARuBGcEawRsBHAEZwRuBGwEbwRkBHEEbgRvBGwEcQRwBGwEbARvBHEEfQR8BIMEfwSIBIEEfwR+BIIEfQSHBIAEggSABIUEgASHBIUEgwSBBI0EgQSJBI0EiAR/BIoEgwSNBIsEhQSHBIsEjQSOBIsEhgSMBIoEhQSLBI8EiwSOBI8EiQSKBI4EigSMBI4EjgSMBI8EpgSjBKUEpASjBKwErASjBKoEpwSlBKsEqgSoBLEEqASnBLEEpAStBK4ErASqBK0EqQSuBKsEsQSnBK8EsQSvBLAErwSrBLIEsgStBLAE4QHiAeMB4QHkAeIB5QHkAeEB4gHkAeYB5QHnAeQB6AHpAeoB4wHrAekB5AHsAe0B6gHsAecB6QHrAe4B5gHvAfAB7QHxAeYB6gHyAewB7gHyAeoB5gHxAe8B6wHxAe4B7gHzAfIB7QHzAfEBEwIUAhUCFgIXAhMCFgIYAhcCGQIYAhYCGQIaAhsCFQIcAhoCFwIdAh4CGwIfAhgCGgIcAh8CHQIgAh4CrwKwArECrwKxArICsQKwArMCrwKyArQCswKyArECswK0ArIC4QHjAegB4QHoAeUB6AHjAekB5QHoAecB4wHiAfAB5wHoAeoB4wHwAesB8AHiAeYB5AHtAeYB5AHnAewB6QHuAeoB6wHwAe8B7QHsAfIB6wHvAfEB7QHyAfMB7gHxAfMBFgITAhkCGQITAhUCEwL9BBQCEwIXAv0EGQIbAhgCGQIVAhoCFQIUAhwC/QQXAh4CFwIYAh0CGAIfAh0CGwIaAh8CHAIUAv4EFAL9BP4E/QQeAv4EHQIfAiACHwIcAiACHAL+BB4CHgIgAhwCsAKvArQCsAK0ArMCEAcRBxIHEAcTBxEHFAcVBxAHEQcTBxYHFAcXBxUHGAcZBxoHEgcbBxkHFQccBx0HGgccBxcHGQcbBx4HFgcfByAHHQchBxYHGgciBxwHHgciBxoHFgchBx8HGwchBx4HHgcjByIHHQcjByEHRQdGB0cHSAdJB0UHSAdKB0kHSwdKB0gHSwdMB00HRwdOB0wHSQdPB1AHTQdRB0oHTAdOB1EHTwdSB1AH6wfsB+0H7gfvB+sH7AfvB/AHEAcSBxgHEAcYBxQHEAcVBxMHGAcSBxkHFAcYBxcHEgcRByAHFwcYBxoHEgcgBxsHIAcRBxYHEwcdBxYHEwcVBx0HFQcXBxwHGQceBxoHGwcgBx8HHQccByIHGwcfByEHHQciByMHHgchByMHSAdFB0sHSwdFB0cHRQcWCkYHRQdJBxYKSwdNB0oHSwdHB0wHRwdGB04HFgpJB1AHSQdKB08HSgdRB08HTQdMB1EHTgdGBxcKRgcWChcKFgpQBxcKTwdRB1IHUQdOB1IHTgcXClAHUAdSB04H7QcdCusH6wcdCu4HHQrwB+4H7AfrB+8HHQrtB/AH7QfsB/AH7gfwB+8HEAIRAhIC6QLqAusC6QLsAuoC6wLsAukC6gLtAusC6wLtAu4C7QLqAu8C7ALvAuoCFgMXAxgDGAMZAxYDFwMaAxsDFwMcAxoD/wMABAEEoAShBKIE6wLuAuwC7QLvAu4C7ALuAu8CGAMbAxkDGwMYAxcDFgMcAxcDFgMZAxwDGQMbAxoDGQMaAxwDQgdDB0QHFAgVCBYIFggXCBQIFwgYCBkIFwgaCBgIPAg9CD4IPAg/CEAIPQhBCD4IPwhBCEIIPwhCCEAIJQkmCScJFAgZCBUIGQgUCBcIFwgWCBoIFggVCBoIFQgZCBgIFQgYCBoIPAg+CD8IPAhACD0IPghBCD8IPQhACEIIPQhCCEEIIQIiAiMCJAIlAiECIQIjAiQCIwImAiQCJQInAigCJgIpAiQCIwIqAisCIgIsAioCJwItAigCJQIpAi4CJwIuAi0CJgIrAi8CLwIwAikCKwIxAjICMwIxAioCLgIwAjQCMgI0AjACNQI2AjcCOAI5AjoCOwI8AjkCOAI6Aj0CPgI/AkACQAJBAj4CPwJCAkACQQJDAj8CRAJFAkYCRgJFAkcCSAJJAkUCSgJLAkwCSgJNAk4CTgJPAksCTQJPAk4CTQJQAk8CSwJQAkwCSwJPAlACUQJSAlMCVAJVAlYCUgJVAlMCUgJWAlUCVwJYAlkCWQJaAlcCVwJaAlsCWgJZAlwCWgJcAl0CWAJcAlkCXgJfAmACYAJfAmECXwJiAmECYwJkAmUCZgJnAmgCZwJlAmgCaQJqAmsCawJsAmkCbAJtAm4CagJtAmsCbwJwAnECbwJxAnICcAJzAnQCbwJyAnMCcwJyAnQCdQJ2AncCdQJ3AngCdwJ5AngCdwJ6AnkCdgJ6AncCdgJ4AnoCeAJ5AnoCewJ8An0CfgJ/AnwCfAKAAn0CgQKCAoMCgQKEAoIChQKEAoECggKEAoUChgKHAogChwKJAogChgKJAocCiQKKAogCiwKMAo0CjQKOAosCjwKQAo0CjAKOAo8CkQKSApMClAKVApYCkwKVApQCkwKSApUCkQKWApICkgKWApUClwKYApkCmQKaApcCmQKYApsCnAKdAp4CnwKdApwCngKgApwCnwKgAqECngKiAqACnQKiAp4CoAKiAqECowKkAqUCpgKjAqcCowKoAqcCowKlAqgCpAKoAqUCpwKoAqQCqQKqAqsCqgKpAqwCqgKsAq0CqQKuAqwCqQKrAq4CqgKtAqsCqwKtAq4CtQK2ArcCtQK4ArYCtQK5ArgCugK5ArUCtwK7AroCvAK9ArsCuAK5Ar0CvgK/AsACwQLCAsMCIQIoAiICIQIlAigCIgIoAiwCJQIkAikCIwIiAioCKAItAiwCIwIrAiYCJwIlAi4CLAIzAioCLAItAjMCKQIwAi4CKQImAi8CLwIrAjICKwIqAjECMwItAjQCLQIuAjQCMwI0AjECMAIvAjICMgIxAjQC/wQ1AjcC/wQABTUC/wQ3AgAFNQIBBTYCNQIABQEFNwI2AgAFNgIBBQAFOAI7AjkCOQI8AjoCOAI9AjsCPQI6AgIFPAI7Aj0COgI8AgIFPAI9AgIFPwI+AkECQAJCAkECQgI/AkMCQQJCAkMCRgJIAkQCRgJHAkgCRwJFAgMFRQJEAkgCSAJHAgMFAwVFAkkCSAIDBUkCSgJOAksCSgJMAk0CTQJMAlACUQJUAlICUQJTAlQCVAJWAlICVAJTAlUCVwJbAlgCWgJdAlsCWAJbAl0CWAJdAlwCYAJhAl4CXgIEBV8CXgJhAgQFBAVhAmICXwIEBQUFXwIFBWICBAViAgUFYwJmAmQCZgJjAmcCZAJmAmgCYwJlAmcCZAJoAmUCaQJuAmoCbgJpAmwCagJuAm0CbAJrAm0CbwJzAnACcAJ0AnECcgJxAnQCdQJ4AnYCfAJ7An4CewJ9An4CfgKAAn8CfgJ9AoACfAJ/AoACgwIGBYECgQIGBYUCBgWDAoICBgWCAoUChgKIAooChgKKAokCjAKLAo4CjQKMAo8CjgKNApACjwKOApACkwKUApECkQKUApYClwKaApgCmQKbApoCmgIHBZgCmgKbAgcFmwKYAgcFnwKcAqACnwKhAp0CnQKhAqICowKmAqQCpgKnAqQCrQKsAq4CtwK6ArUCugK7ArkCtwK8ArsCtwK2ArwCvAK2Ar0CuAK9ArYCuQK7Ar0CUwdUB1UHVgdXB1QHUwdYB1kHVQdYB1MHVAdXB1oHWwdcB1UHVgddB1cHWQdeB1YHWgdfB1sHWAdgB1kHWAdhB2IHXAdbB2EHXgdgB2MHXwdkB1sHXQdjB2QHYgdjB2AHZQdmB2cHZQdoB2YHaQdoB2cHaAdpB2oHaAdrB2YHbAdtB24HbgdtB28HbgdwB3EHbgdvB3AHbAdwB20HbwdyB3AHcwd0B3UHdgd3B3QHdgd4B3cHeAd5B3UHegd7B3wHfAd7B30Hfgd/B3sHegd9B38HfQeAB38HeweAB30HgQeCB4MHggeEB4MHhAeFB4MHgweFB4YHhweIB4kHhweKB4sHiQeKB4cHiAeMB4kHjAeKB4kHjQeOB48HjweQB40HjQeQB44HjweOB5EHkAeRB44HkgeTB5QHlAeTB5UHkgeWB5cHlQeWB5IHkweYB5UHmQeaB5sHmQecB5oHmwecB5kHmwedB54HmgefB50HnAefB5oHoAehB6IHowekB6AHogelB6AHoQekB6YHpQemB6MHpQehB6YHpweoB6kHqQeqB6cHpweqB6sHqQerB6wHqwetB6wHqgetB6sHrgevB7AHsQevB7IHsAevB7EHswe0B7UHtQe0B7YHswe2B7cHtAe4B7kHtwe5B7gHuge7B7wHvQe7B7oHvQe+B7sHvwe8B74HwAfBB8IHwQfAB8MHwAfCB8QHwQfFB8IHxAfFB8MHxQfEB8IHxgfHB8gHyQfKB8sHzAfNB84HzwfNB8wHzwfQB80HzQfRB84H0AfRB9IHzQfSB9EH0AfSB80H0wfUB9UH1AfWB9UH1QfXB9MH2AfWB9QH2QfaB9sH2wfcB9kH2gfdB94H2wffB9wH3QffB94H4AfhB+IH4QfjB+QH5QfmB+cH6AfmB+UH5QfnB+gH5wfpB+gH6QfqB+gHUwdWB1QHVQdUB1oHVgdTB1kHWgdbB1UHVQdcB1gHWgdXB18HVwddB18HVgdeB10HWQdgB14HWAdiB2AHWAdcB2EHWwdkB2EHXwddB2QHXQdeB2MHYgdhBxgKYQdkBxgKYgcYCmMHZAdjBxgKZQdnB2gHZwdmB2sHZwdrB2kHaAdqB2sHaQdrB2oHcQdsB24HbAdxB3AHbwdtB3IHbQdwB3IHcwd2B3QHcwd1B3YHdAd3B3gHdQd0B3gHdgd1B3kHdgd5B3gHegd+B3sHfAd9B3oHegd/B34Hewd/B4AHggeBBxkKgQeDBxkKGQqEB4IHGQqGB4QHGQqDB4YHhQeEB4YHiAeLB4wHiAeHB4sHiweKB4wHjwcaCpAHjweRBxoKkAcbCpEHkAcaChsKGgqRBxsKlAeVB5IHkgeXB5MHkweXB5gHlgeYB5cHlgeVB5gHmweeB5wHmweaB50HnwecB54HnweeB50HowegB6UHoAekB6EHpQeiB6EHowemB6QHqQesB6oHqAerB6kHqAenB6sHqgesB60HsAexBxwKHAquB7AHHAqxB7IHHAqyB64HrweuB7IHswe4B7QHtQe2B7MHuAezB7cHtAe5B7YHtwe2B7kHvQe6B78HvQe/B74Hvwe6B7wHvAe7B74HwQfDB8UHwAfEB8MHyAfLB8YHxgfLB8oHxwfGB8oHyAfHB8kHxwfKB8kHyAfJB8sHzwfMB9AHzAfOB9AH0AfOB9EH0wfYB9QH0wfXB9gH1QfWB9cH2AfXB9YH2gfZB9wH2gfcB90H2gfeB9sH3AffB90H2wfeB98H4QfkB+IH4QfgB+MH4AfiB+MH4gfkB+MH5gfoB+oH5wfmB+kH5gfqB+kHxALFAsYCxALHAsgCxALJAscCxALIAsUCxQLKAssCyALKAsUCxwLMAsgCywLNAs4CygLNAssCyALMAs0CzQLPAs4CxgLFAssCxALGAskCxgLOAskCxgLLAs4CxwLPAswCxwLJAs8CyQLOAs8CygLIAs0CzQLMAs8C8QfyB/MH8wf0B/UH8Qf2B/cH8Qf4B/YH8wf4B/EH9wf2B/kH+Af6B/YH9Af7B/UH/Af7B/QH+Qf9B/cH9gf6B/sH8Qf3B/IH8wfyB/QH8gf3B/wH8wf1B/gH9AfyB/wH+Af1B/oH9Qf7B/oH/Af9B/sH/Af3B/0H9gf7B/kH+Qf7B/0H4ALhAuIC4ALjAuQC4gLjAuAC5QLmAuIC4QLnAuUC4wLoAuQC8ALxAvIC8QLwAvMC8gL0AvAC8QLzAvQC8gL1AvQCDQMOAw8DDQMQAw4DDQMRAxIDDwMOAxMDDwMTAxEDDgMQAxQDEQMTAxUDEgMUAxADHQMeAx8DIAMhAx0DdgN3A3gDeQN6A3sDfAN9A34DfwOAA4EDggODA4QDhQOGA4cD9gP3A/gD+QP6A/sD/AP9A/4DlwSYBJkEmgSbBJwEnQSeBJ8E8QTyBPME4AIIBeECCAXnAuEC4gLhAuUC5wIIBeQCCAXgAuQC4wLiAuYC5wLkAugC5QLnAugC4wLmAugC5QLoAuYC8gLxAvUC8wLwAvQC8QL0AvUCDQMPAxEDEAMNAxIDDgMUAxMDEgMRAxUDFQMTAxQDEgMVAxQDHQMfAyADHwMNBSADDQUfAx4DHgMdAyEDIAMeAyEDIAMNBR4DEgUTBRQFFQUWBRcFGAUZBRoFGwUcBR0FHgUfBSAFOAc5BzoHOgc7BzgHDAgNCA4IDggNCA8IDAgQCBEIDAgRCBIIDQgTCA8IEAgTCBEIEggRCBMIGwgcCB0IHQgeCBsIHwgeCBwIMwg0CDUINgg3CDgIOAg5CDQINAg6CDUINwg7CDgIOQg7CDoIQwhECEUIRQhECEYIlgiXCJgImQiaCJsInAidCJ4InwigCKEIogijCKQIpQimCKcIqAipCKoIqwisCK0IsQiyCLMIHAkdCR4JHwkgCSEJIgkjCSQJOAc7BzkHOgc5BzsHDAgOCBAIDggPCBAIDQgMCBIIEAgPCBMIDQgSCBMIGwgfCBwIHwgbCB4IHggdCBwINggzCDcIMwg2CDQINgg4CDQIMwg1CDcINwg1CDoINAg5CDoIOQg4CDsINwg6CDsIRQgqCkMIKgpFCCsKQwgqCkYIKgorCkYIRQhGCCsKQwhGCEQILwowCjEKMgozCjQKMAMxAzIDMwM0AzUDMQM2AzIDNwM2AzgDOQM6AzcDNgM7AzwDOgM7AzYDMgM9AzQDPgM9Az8DPwM8AzsDQANBA0IDQwNAA0QDQANCA0UDQwNEA0YDRgNHA0MDQANIA0QDRwNGA0kDSANGA0QDSQNKA0IDSANKA0kDSANJA0YDSwNMA00DTgNNA08DUANRA0wDUgNPA1MDTQNRA08DUANTA1QDVANTA1UDVANWA08DVgNXA1UDWANXA1YDWQNaA1sDXANaA1kDWQNdA1wDWgNdA14DXwNeA2ADYQNiA14DYANjA18DYgNkA14DYQNjA2UDZANmA2ADZQNjA2cDZQNmA2QDZwNmA2UDaANpA2oDawNqA2wDbQNuA2kDbwNsA3ADagNuA2wDbQNwA3EDcQNwA3IDcQNzA2wDcwN0A3IDdQN0A3MDMAMzAw4FMwM1Aw8FDwUOBTMDDgU3AzADMAM3AzEDNwM4AzEDDgU5AzcDDgUPBTkDDwU1Az4DMAMyAzMDMQM4AzYDNwM6AzYDOQMPBT4DPgM1AzQDMwMyAzQDMgM2AzwDOQM/AzoDOQM+Az8DNAM9Az4DMgM8Az0DOgM/AzsDPwM9AzwDQANDA0EDQANFA0gDRQNCA0oDQwNHA0EDQQNJA0IDQQNHA0kDSANFA0oDEAVLA1IDEAVMA0sDSwNOA1IDEAVSA0wDTgNLA00DUgNQA0wDUgNOA08DTANRA00DUgNTA1ADUQNQA1QDUQNUA08DTwNWA1MDUwNWA1UDVANYA1YDVANVA1gDVQNXA1gDWgNcA10DWQNbA10DWgNfA1sDWwNhA10DWwNfA2EDXwNaA14DXQNhA14DXgNkA2ADYQNfA2MDYgNhA2UDYwNgA2YDYgNlA2QDZgNnA2MDEQVoA28DEQVpA2gDaANrA28DEQVvA2kDawNoA2oDbwNtA2kDbwNrA2wDaQNuA2oDbwNwA20DbgNtA3EDbgNxA2wDbANzA3ADcANzA3IDcQN1A3MDcQNyA3UDcgN0A3UD0wTUBNUE1gTVBNQE0wTWBNQE1gTTBNUEQgZDBkQGQgZFBkMGRgZHBkgGRgZJBkcGSgZLBkwGRAZNBk4GRAZDBk0GSAZPBlAGSAZHBk8GTAZRBkkGTgZSBksGTQZSBk4GQwZTBk0GRQZUBkMGUAZVBkUGUAZPBlUGSQZRBlYGTAZXBlEGUgZYBkwGTQZTBlkGTwZHBloGRwZWBloGUgZZBlgGUwZbBlkGVAZcBlsGXQZcBlQGWgZWBl4GXwZgBlcGWAZgBl8GXAZhBlsGVQZiBmMGTwZiBlUGTwZeBmIGWAZkBmAGWwZhBlkGYwZlBmYGYgZlBmMGXgZnBmIGaAZpBl4GaAZqBmkGZgZrBmEGaQZsBmcGZAZtBmAGZAZuBm0GYQZrBm4GZwZvBmUGZwZwBm8GbAZxBnIGbAZzBnEGawZ0Bm4GdQZ2BncGbAZyBmcGcwZtBngGdAZ5Bm4GcgZ6BmcGcQZ7BnIGdwZ8Bn0GdgZ+Bn8GZwZ6BnAGewZxBoAGeAZ5BoEGdwZ9BnQGcAaCBn4GfwaDBn0GgQaEBoUGeQaGBoEGfQaDBoYGegaHBoIGggaHBoYGtwi4CLkIuAi6CLkIuwi8CLcIvQi5CL4IuQi/CL4ItwjACLgItwi8CMEIuwjCCLwIwwi/CLoIuwjECMIIwQjFCMAIvgjGCMcIwwjICL8IwwjFCMkIwQjKCMUIwgjECMsIxwjMCMQIzAjLCMQIxgjNCMcIxgjOCM0IyQjPCNAIxQjRCM8IygjSCNEIygjLCNIIzAjNCNMI0QjQCM8IywjTCNII3wjgCOEI4AjiCOEI4wjkCN8I5QjhCOYI4QjnCOYI3wjoCOAI3wjkCOkI6gjnCOII4wjrCOQI6QjsCOgI5gjtCO4I6gjvCOcI6gjsCPAI6QjxCOwI5AjrCPII7gjyCOsI7QjzCO4I7Qj0CPMI8Aj1CPYI7Aj3CPUI8gj4CPEI8gj5CPgI7gjzCPkI9wj2CPUIBAkFCQYJBgkHCQQJBQkICQYJBwkJCQQJCAkKCQYJBAkJCQsJBwkKCQwJCgkICQ0JBQkOCQgJCwkPCRAJCwkRCQ8JDAkSCQcJCgkNCQwJDQkOCRMJDwkRCRQJDQkTCRIJDgkUCRMJKAkpCSoJKwkqCSwJKQktCSoJKwkuCSgJLAkuCSsJKgktCS8JKAkuCTAJKQkxCS0JMgkzCSkJLAkvCTQJMQk1CS8JMAk2CTMJNwk2CTAJMQkzCTUJNQk2CTQJXAldCV4JXQlfCV4JYAlhCVwJYgleCWMJXglkCWMJXAllCV0JXAlhCWYJYAlnCWEJaAlkCV8JYAlpCWcJZglqCWUJYwlrCWwJaAltCWQJaAlqCW4JZglvCWoJZwlpCXAJbAlxCWkJcQlwCWkJawlyCWwJawlzCXIJbgl0CXUJagl2CXQJcAl3CW8JcAl4CXcJcQlyCXkJdgl1CXQJeQl4CXAJhQmGCYcJhgmICYcJiQmKCYUJiwmHCYwJhwmNCYwJhQmOCYYJhQmKCY8JkAmNCYgJiQmRCYoJjwmSCY4JjAmTCZQJkAmVCY0JkAmSCZYJjwmXCZIJigmRCZgJlAmYCZEJkwmZCZQJkwmaCZkJlgmbCZwJkgmdCZsJmAmeCZcJmAmfCZ4JlAmZCZ8JnQmcCZsJqgmrCawJrAmtCaoJqgmtCa4JqwmvCbAJrgmxCbIJrwmzCbQJrwm1CbMJqwm1Ca8JrgmyCbYJtAm3CbgJsgmxCbkJswm6CbsJsQm8CbkJtAm8CbcJvQm+Cb8JvwnACb0JvgnBCb8JvQnACcIJvwnDCcQJvwnBCcMJwAnFCcYJxAnHCcAJwQnICcMJwQnJCcgJxgnKCcIJyAnLCcMJxQnKCcYJxQnMCc0JyQnNCcsJygnNCckJRAZOBkIGTgZLBvkJSwZKBvkJRgZIBkoGSAb5CUoG+QlCBk4GQgb5CUUG+QlIBlAGRgZKBkkG+QlQBkUGSgZMBkkGSwZSBkwGQwZUBlMGRwZJBlYGTAZfBlcGTAZYBl8GUgZNBlkGRQZVBlQGUQZXBlYGUwZUBlsGVAZVBl0GTwZaBl4GWAZZBmQGXAZdBmMGXQZVBmMGVgZoBl4GVgZXBmgGVwZgBmgGWQZhBmQGXAZmBmEGXAZjBmYGXgZpBmcGaAZgBmoGZgZ1BmsGZgZlBnUGZQZiBmcGaQZqBmwGYAZtBmoGZAZhBm4GZQZvBnUGagZtBnMGawZ1BncGdQZvBnYGbAZqBnMGbgZ5Bm0GawZ3BnQGdwZ2BnwGdgZvBnAGfAZ2Bn8GdgZwBn4GcgZ7BnoGcQZzBoUGcwZ4BoUGeAZtBnkGdAZ9BnkGfQZ8Bn8GcAZ6BoIGewaABnoGgAZxBoUGhQZ4BoEGfgaCBn8GhQaEBoAGeQZ9BoYGfwaCBoMGegaABocGgAaEBocGgQaGBoQGgwaCBoYGhAaGBocGvQi7CLcIuQi9CLcIugi4CMAItwjBCMAIuwi9CMQIvQi+CMcIugjACMMIxAi9CMcIuQi6CL8IvAjCCMEIvgi/CMYIwAjFCMMIwQjCCMoIwgjLCMoIxwjNCMwIvwjICMYIwwjJCMgIyQjFCM8IxgjICM4IygjRCMUIzAjTCMsIyQjQCMgIzQjOCNMIyAjQCM4I0AjRCM4I0gjTCM4IzgjRCNII5QjjCN8I4QjlCN8I4gjgCOgI3wjpCOgI4wjlCOsI5QjmCO4I4gjoCOoI6wjlCO4I4QjiCOcI5gjnCO0I6AjsCOoI6QjkCPEI5AjyCPEI5wjvCO0I6gjwCO8I8AjsCPUI7QjvCPQI8Qj4COwI7gj5CPII8Aj2CO8I8wj0CPkI7wj2CPQI9wjsCPgI9gj3CPQI+Aj5CPQI9Aj3CPgIBQkECQsJBwkGCQoJCwk4CgUJBwk5CgkJBQk4Cg4JOAoLCRAJCwkJCREJCQk5ChEJBwkSCTkKDQkICQ4JDAkNCRIJDgk4ChAJDwkUCRAJEQk5ChIJEAkUCQ4JEQkSCRQJEgkTCRQJKwkoCSoJKQkoCTIJLAkqCS8JMgkoCTAJKQkzCTEJMAkuCTcJLgksCTcJLQkxCS8JMgkwCTMJNwksCTQJNAkvCTUJNwk0CTYJNQkzCTYJYglgCVwJXgliCVwJXwldCWUJXAlmCWUJYAliCWkJYgljCWwJXwllCWgJaQliCWwJXglfCWQJYQlnCWYJYwlkCWsJZQlqCWgJZglnCW8JZwlwCW8JbAlyCXEJZAltCWsJaAluCW0JbglqCXQJawltCXMJbwl3CWoJcQl5CXAJbgl1CW0JcglzCXkJbQl1CXMJdglqCXcJdQl2CXMJeQlzCXgJdwl4CXMJcwl2CXcJiwmJCYUJhwmLCYUJiAmGCY4JhQmPCY4JiQmLCZEJiwmMCZQJiAmOCZAJkQmLCZQJhwmICY0JjAmNCZMJjgmSCZAJjwmKCZcJigmYCZcJjQmVCZMJkAmWCZUJlgmSCZsJkwmVCZoJlwmeCZIJlAmfCZgJlgmcCZUJmQmaCZ8JlQmcCZoJnQmSCZ4JnAmdCZoJngmfCZoJmgmdCZ4JrAmrCbAJrAm4Ca0JrAmwCbgJqwmqCa4JuAmwCa8JuAk6Cq0Jrgk7CqsJrgmtCbEJrQk6CrEJuAm3CToKuAmvCbQJqwk7CrUJOwquCbYJswm1CboJtQk7CroJsQk6CrcJswm7CbQJugk7CrYJsgm5CbYJsQm3CbwJtAm7CbwJugm2CbsJtgm5CbsJuwm5CbwJvwnECcAJvgm9CcIJwgnACcYJwAnHCcUJxAnDCcwJwQm+CckJvgnCCckJwgnKCckJxwnECcwJwwnLCcwJyAnJCcsJxQnNCcoJxQnHCcwJzQnMCcsJUwhUCFUIVghXCFgIWQhaCFsIVQhUCFwIXQheCFMIVwhfCFgIWwhaCF8IVAhgCFwIUwheCGAIVghYCF0IWAhfCGEIXAhiCFoIXAhgCGIIWAhjCF4IXwhkCGEIYAhjCGIIYghjCGQIZQhmCGcIZQhoCGkIZQhqCGgIaghrCGgIaghsCGsIbQhsCGcIZghuCG0IawhsCG4IbwhwCHEIcQhwCHIIcghzCHQIcAh0CHUIcwh2CHQIdgh1CHQIdQh3CHMIdgh4CHUIeAh5CHUIdQh5CHcIdgh3CHgIdwh5CHoIegh5CHsIegh8CHgIfAh7CHkIfQh+CH8IgAiBCH0IfQiBCIIIfgiDCIEIggiECH4IgwiECIIIfgiECIUIgwiGCIQIhQiHCIMIhwiICIMIhwiGCIgIiQiKCIsIiQiMCI0IjAiLCI4IjQiKCIkIigiOCIsIigiPCI4IjQiOCJAIjwiRCI4IjwiQCJIIjwiTCJEIkwiUCJEIkgiVCJMIlQiUCJMIVghdCFUIVQhdCFMIVQhZCFcIWwhXCFkIVwhWCFUIVQhcCFkIVwhbCF8IWQhcCFoIVAhTCGAIXQhYCF4IXwhaCGQIWghiCGQIWAhhCGMIYAheCGMIYQhkCGMIZQhpCGYIZQhnCGoIZwhmCG0IZghpCG4IaQhoCG4IaghnCGwIaAhrCG4IbQhuCGwIbwhxCHQIcQhyCHQIbwh0CHAIcgh1CHMIcghwCHUIcwh3CHYIeAh3CHoIeAh8CHkIfAh6CHsIfQh/CIAIfwh+CIAIfQiCCH4IgAh+CIEIggiBCIMIgwh+CIUIhQiECIYIgwiICIYIhwiFCIYIiwiMCIkIjQiMCI4IjQiQCIoIigiQCI8IkAiOCJEIkwiPCJIIkQiUCJAIkAiUCJIIkgiUCJUI",M0=[["#212528",418],["#373531",126],["#233345",684],["#c9d3d6",427],["#a6acb8",36],["#ff6215",470],["#b38163",144],["#f35e17",45],["#35291e",456],["#283c49",42],["#414549",122],["#f1f3f7",128],["#3e98b8",4],["#d7f225",478],["#ffcd1f",114]];function eu(i){let t=atob(y0),e=0,n=()=>t.charCodeAt(e++)|t.charCodeAt(e++)<<8,s=14/1048576,r=Array.from({length:2626},()=>[(-341249+n())*s,(-259949+n())*s,(19561+n())*s]);for(let[a,o]of M0)for(let l=0;l<o;l++)i.tri(r[n()],r[n()],r[n()],a)}var Ul=(i,t)=>i.map((e,n)=>e-t[n]),Ll=([i,t,e],[n,s,r])=>[t*r-e*s,e*n-i*r,i*s-t*n],nu=i=>{let t=Math.hypot(...i);return i.map(e=>e/t)},su=2*Math.PI;function iu(i,t,e){let n=[],s=[],r=[],a=[],o=[],l=new Map;function c(A){if(l.has(A))return l.get(A);let y=A.endsWith("!"),p=A.slice(1,7).match(/../g).map(S=>(parseInt(S,16)/255)**2.2),w=Math.max(...p)-Math.min(...p)<.12&&p[0]>.2,R=i.push({name:w?"satin":"white",cls:y?"glow":"solid",s:1.75,col:p,rough:w?.35:.49,metal:w?.31:.05,coat:.1})-1;return l.set(A,R),R}function h(A,y,m,p){let w=Ll(Ul(y,A),Ul(m,A)),R=Math.hypot(...w);if(R<1e-10)return;let[S,I,B]=w.map(T=>T/R),u=Math.abs(S)+Math.abs(I)+Math.abs(B),_=B>=0?S/u:(1-Math.abs(I)/u)*(S<0?-1:1),D=B>=0?I/u:(1-Math.abs(S)/u)*(I<0?-1:1),M=c(p);for(let T of[A,y,m]){n.push(T[0]/t,T[1]/t,T[2]/t),s.push(Math.round(_*127),Math.round(D*127)),r.push(M,e);let U=1+.22*B,L=T[2]<.075?.86:1,C=T[0]>12.6&&T[1]<-1.6&&T[1]>-7.5&&T[2]<1.9,O=C?1:.73+.27*Math.max(0,Math.sin(T[0]*2.6+T[1]*.92));a.push(Math.round(147*L*U),127,85),o.push(Math.round((C?77:49)*L*U*O),C?104:116,87)}}let f=(A,y,m,p,w)=>{h(A,y,m,w),h(A,m,p,w)};function d([A,y,m],[p,w,R],S,[I=0,B=0,u=0]=[]){let _=Math.sin(I),D=Math.cos(I),M=Math.sin(B),T=Math.cos(B),U=Math.sin(u),L=Math.cos(u),C=[];for(let O=0;O<8;O++){let J=(O&1?.5:-.5)*p,W=(O&2?.5:-.5)*w,et=(O&4?.5:-.5)*R,Q=D*W-_*et,$=_*W+D*et,nt=T*J+M*$;C.push([A+L*nt-U*Q,y+U*nt+L*Q,m+T*$-M*J])}for(let[O,J,W,et]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])f(C[O],C[J],C[W],C[et],S)}function g(A,y,m,p,w=10,R=m){let S=Ul(y,A);if(Math.hypot(...S)<1e-8)return;let I=nu(S),B=nu(Ll(I,Math.abs(I[2])<.9?[0,0,1]:[0,1,0])),u=Ll(I,B),_,D;for(let M=0;M<=w;M++){let T=su*M/w,U=B.map((O,J)=>O*Math.cos(T)+u[J]*Math.sin(T)),L=A.map((O,J)=>O+m*U[J]),C=y.map((O,J)=>O+R*U[J]);M&&(f(_,L,C,D,p),h(A,L,_,p),h(y,D,C,p)),_=L,D=C}}return{box:d,rod:g,tri:h,finish:()=>({P:new Float32Array(n),N:new Int8Array(s),M:new Uint16Array(r),D:new Uint8Array(a),L:new Uint8Array(o)})}}function w0({box:i,rod:t}){let e="#becbd4",n="#273644",s="#1889e7",r="#df7843";for(let[a,o,l]of[[16.04,-6.98,s],[16.21,-6.67,r]]){t([a,-4.5,1.9],[a,-4.5,2.1],.045,l),t([a,-4.5,2.1],[a,o,2.1],.045,l),t([13.14,o,2.1],[17.31,o,2.1],.066,l);for(let c of[13.3,14.55,15.95,17.2])t([c,o,2.1],[c,o,2.31],.04,l),t([c,o,2.31],[c,-6.22,2.31],.04,l),t([c,-6.52,2.31],[c,-6.46,2.31],.069,e)}for(let a of[13.94,16.56]){i([a,-4.49,2.35],[2.12,3.8,.56],n);for(let o of[-1,1]){for(let l=0;l<8;l++)i([a+o*1.065,-4.49,2.12+l*.063],[.04,3.7,.023],e);for(let l of[-6.32,-5.11,-3.87,-2.66])i([a+o*1.07,l,2.28],[.08,.085,.76],e);for(let l=0;l<9;l++)i([a,-4.49+o*1.91,2.12+l*.058],[2.1,.035,.02],e)}i([a,-4.49,2.64],[2.21,3.9,.12],"#dde4e7");for(let o of[a-.53,a+.53])for(let l=0;l<4;l++){let c=-5.92+l*.95;t([o,c,2.69],[o,c,2.82],.45,e,24),t([o,c,2.82],[o,c,2.83],.405,n,24),t([o,c,2.83],[o,c,2.89],.087,e,10);for(let h=0;h<7;h++){let f=su*h/7;i([o+.22*Math.cos(f),c+.22*Math.sin(f),2.849],[.315,.096,.026],"#687d8b",[.28,0,f+.16])}for(let h=-2;h<=2;h++)i([o+h*.13,c,2.884],[.012,Math.sqrt(.7-.0676*h*h),.014],n)}}}function S0({box:i,rod:t}){i([15.25,-1.375,-.475],[6,14.75,.95],"#727f87"),i([15.25,-1.375,-.026],[6,14.75,.052],"#b3babc"),i([15.25,-7.76,.006],[6,.86,.012],"#596470");for(let e=0;e<7;e++)i([12.58+e*.82,-7.76,.014],[.42,.022,.005],"#f4e3ba");for(let e of[-8.51,-1.19,5.88]){for(let n of[.12,.22])t([12.38,e,n],[18.14,e,n],.011,"#e5af55",6);for(let n=0;n<11;n++)t([12.4+n*.57,e,0],[12.4+n*.57,e,.23],.014,"#707a88",6)}i([3,-12,-.551],[30.5,6.5,.79],"#164e67");for(let e of[-12.24,18.24])i([e,-12,-.54],[.02,6.5,.82],"#235472");i([3,-15.248,-.54],[30.5,.01,.82],"#235472")}function ru(i){let t=(l,c)=>{let h=iu(i.pal,i.sc,i.stn.indexOf(c));return l(h),h.finish()},e=[t(S0,"site"),t(Zh,"power"),t(tu,"power"),t(w0,"hx"),t(Xh,"fuel"),t(eu,"pem")],n=iu(i.pal,i.sc,0),s=[-12.25,-15.25,-.13],r=[18.25,-15.25,-.13],a=[18.25,-8.75,-.13],o=[-12.25,-8.75,-.13];return n.tri(s,r,a,"#105277"),n.tri(s,a,o,"#105277"),{extension:e,water:n.finish()}}var au={dbd:"dbd",mw:"mw",pem:"pem",col:"cc",hx:"mw",farm:"dbd",power:"plant",fuel:"plant",site:"plant"},Ye=[{k:"dbd",n:"DBD-plasmareaktor",kick:"Plasma · SDU og PSI",t:"Driver plasmareaktorer med dielektrisk barriereudladning (DBD) i Power-to-X-laboratoriet på CIM, SDU Energy Systems, og har udført neutronbilledforsøg på en DBD-plasmareaktor ved ICON-strålelinjen, Paul Scherrer Institut. På Shiraz University: forsøg med spaltning af CO2 i ikke-termisk plasma (DBD).",m:"CAD: kvartsrør og GL14-studse fra min rørformede DBD-reaktor. Elektroder og udladning er illustrative.",links:[["Åbn CAD-modellen","design-tubular-dbd.html"],["Neutronbilleder","project-neutron-imaging-psi.html"]]},{k:"mw",n:"Mikrobølgeplasmareaktor",kick:"Plasma · reaktordesign",t:"Projekt: mikrobølgeplasmareaktor med dobbelt indsprøjtning til CO₂ til syntesegas og forstadier til grøn methanol. CAD-modellen viser mit koncept for en katalytisk mikrobølgereaktor med tre passager: op gennem et kvartsrør med mikrobølgeplasma, ned gennem et tætnet ringformet katalysatorleje og op gennem en ydre ringspalte, der køles af en kappe.",m:"CAD: mikrobølgereaktor med tre passager, rev. 2.0, skåret op; kun nogle af katalysatorpillerne er tegnet. Bølgeleder, generator og plasmaets skær er illustrative.",links:[["Åbn CAD-modellen","design-three-pass-mw.html"],["Projekt","project-microwave-plasma-reactor.html"]]},{k:"pem",n:"PEM-elektrolysestak",kick:"Brint · modeller",t:"PEM-vandelektrolyse: en model af en elektrolysør med adaptiv netforfining og en Jacobi-fri Newton–Krylov-løser (Python), en model af overgang og overmætning af brint og ilt i membranen (Julia) samt MLP- og LSTM-modeller trænet på et datasæt med 5.000 simulerede driftspunkter for en elektrolysør. På Koç University: en AI-baseret sikkerhedsmodel til elektrolyseanlæg.",m:"Illustrativ model, ikke i skala.",links:[["Arbejde med brint","research.html#h2"]]},{k:"tank",n:"Lagertank til brint",kick:"Brintsikkerhed · Koç University",t:"Konsekvensmodel i Python for brud på brintbeholdere: ildkuglens størrelse og varighed, varmestrålingens udbredelse, trykbølgens aftagen og fragmenternes baner. Udviklet i en ph.d.-stilling på Koç University, i ProSafe Doctoral Network for Improved Process Safety.",m:"Illustrativ model, ikke i skala.",links:[["Projekt","project-hydrogen-tank-explosion.html"]]},{k:"col",n:"Kolonne til CO₂-fangst",kick:"CO₂-fangst · modeller",t:"Fysikinformeret maskinlæring til CO₂-fangst i aminer, valideret på aminbenchmarken ccs-98 (98 molekyler), hvor én DOI ad gangen udelades; en ligevægtsmodel for CO₂'s opløselighed i MDEA/PZ-blandinger; og en beregner til omkostninger ved CO₂-fangst med følsomhedsanalyse.",m:"Illustrativ model, ikke i skala, skåret op, så de pakkede lejer ses.",links:[["Projekt","project-pinn-co2-amines.html"],["Arbejde med CO₂","research.html#co2"]]},{k:"hx",n:"Varmeveksler til varmegenvinding",kick:"Processer og teknoøkonomi",t:"Hurtig køling og varmegenvinding ved elektrificeret omdannelse af CO₂ til CO på SDU-CIM og vurderinger af energi, exergi, økonomi og miljø (4E), blandt andet af et kraftvarmesystem, der omdanner CO₂ til methanol med plasma og genvinder varmen. Kode: Python-pakken aspen-energy-exergy til resultater fra Aspen Plus.",m:"Illustrativ rørvarmeveksler, skåret op, så rørbundtet ses.",links:[["Projekt","project-co2-to-co-heat-recovery.html"],["aspen-energy-exergy","project-aspen-energy-exergy.html"]]},{k:"farm",n:"Elektrificeret landbrug",kick:"Koncept · landbrug",t:"Min artikel om et geotermisk drevet polygenereringssystem kombinerer PEM-elektrolyse med syntese af ammoniak i ikke-termisk plasma (udjævnet omkostning for ammoniak i basistilfældet cirka 7,6 $/kg). Binding af kvælstof med plasma er gennemgået af Patil m.fl. (2015) og plasmaaktiveret vand til fødevarer og landbrug af Thirumdas m.fl. (2018). En brændselscelle med brint (H₂ + ½O₂ → H₂O) har vand som eneste produkt: 18,015 / 2,016 = 8,94 kg vand pr. kg H₂.",m:"Konceptscene, illustrativ og ikke i skala: drivhuse med vækstlys, en plasmaenhed, en ammoniaktank og en traktor med brændselscelle.",links:[["Artikel om ammoniak","project-geothermal-plasma-ammonia.html"],["Patil 2015","https://doi.org/10.1016/j.cattod.2015.05.005"],["Thirumdas 2018","https://doi.org/10.1016/j.tifs.2018.05.007"],["Artikel om PEM-brændselsceller","project-pemfc-ceo2-tic.html"]]},{k:"water",n:"Vandrensning med plasma",kick:"Koncept · vand",t:"Plasma i kontakt med vand danner reaktive stoffer, som angriber forureninger og kan mineralisere dem. Foster (2017) ser en rolle for plasma i at fjerne mikroforureninger fra drikkevand og fra spildevand, der skal genbruges; oversigtsartikler af Locke m.fl. (2006) og Jiang m.fl. (2014). Vandelektrolyse forbruger vand: efter støkiometrien (H₂O → H₂ + ½O₂) mindst 18,015 / 2,016 = 8,94 kg pr. kg H₂.",m:"Konceptscene, illustrativ og ikke i skala: klaringstank, tårn til plasmabehandling og tank med rent vand.",links:[["Foster 2017","https://doi.org/10.1063/1.4977921"],["Locke 2006","https://doi.org/10.1021/ie050981u"],["Jiang 2014","https://doi.org/10.1016/j.cej.2013.09.090"]]},{k:"cat",n:"Design af katalysatorlejer",kick:"Katalyse · elektrificeret reaktor",t:"Fra CAD-modellen af min mikrobølgereaktor med tre passager: et tætnet ringformet katalysatorleje (effektive radier 40–63 mm, 23 mm radial tykkelse, 196 mm højt) fyldt med ringpiller (som tegnet: 7,2 mm ydre diameter, cirka 2,9 mm hul, 8,0 mm lange), holdt af holdeplader med 72 × Ø7,5 mm huller; hulrumsandel i designet 0,42. Køreplanen for plasmakatalyse fra 2020 (Bogaerts m.fl.) nævner den vigtigste udfordring: omkostningseffektive, meget aktive og stabile katalysatorer lavet til plasmamiljøet. En elektrisk opvarmning af en reaktor af metalrør gør opvarmningen og udnyttelsen af katalysatoren mere ensartet (Wismann m.fl. 2019).",m:"Lejets og pillernes form fra min CAD-model, forstørret og skåret op. Der er tegnet færre piller, end lejet rummer.",links:[["Åbn CAD-modellen","design-three-pass-mw.html"],["Køreplan 2020","https://doi.org/10.1088/1361-6463/ab9048"],["Wismann 2019","https://doi.org/10.1126/science.aaw8775"]]},{k:"power",n:"Vind-, sol- og bølgekraft",kick:"Koncept · vedvarende energi",t:"Elektricitet fra vindmøller på land og til havs, solcellemarker og bølgekraftanlæg løber langs de blågrønne linjer til anlæggets transformerstation og derfra i gulvrenden til elektrolysøren og plasmareaktorerne. Efter standarddannelsesenthalpien for flydende vand, −285,83 kJ/mol (CODATA-værdi i NIST Chemistry WebBook), optager spaltningen af vand til brint og ilt 285,83 / 2,016 = 141,8 MJ, eller 39,4 kWh, pr. kg H₂. Fremstilling af kemikalier med elektricitet drøftes af Van Geem, Galvita og Marin (2019).",m:"Illustrativt, ikke i skala: vindmøller, transformerstation på havet, solpaneler, bøjer og attenuatorer er forenklede.",links:[["Van Geem 2019","https://doi.org/10.1126/science.aax5179"],["NIST WebBook: vand","https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2"],["Forskning","research.html"]]},{k:"fuel",n:"Brændstoffer og kemikalier",kick:"Koncept · Power-to-X-produkter",t:"Her forlader produkterne anlægget: lagertanke og en læsseplads. Min 4E-artikel vurderer en reaktor til omvendt vandgas-skift i ikke-termisk plasma med varmegenvinding, integreret i et kraftvarmesystem, der fremstiller 0,27 kg/s methanol, og mit projekt om en mikrobølgereaktor sigter mod CO₂ til syntesegas og forstadier til grøn methanol. Efter støkiometrien (CO₂ + 3H₂ → CH₃OH + H₂O) kræver ét kg methanol mindst 44,009 / 32,042 = 1,37 kg CO₂ og 6,048 / 32,042 = 0,19 kg H₂. Ammoniak (N₂ + 3H₂ → 2NH₃) kræver 6,048 / 34,062 = 0,18 kg H₂ pr. kg.",m:"Konceptscene, illustrativ og ikke i skala: tre lagertanke i en tankgård, en læsseplads og en tankbil.",links:[["Artikel om methanol","project-plasma-co2-methanol.html"],["Mikrobølgereaktor","project-microwave-plasma-reactor.html"],["Artikel om ammoniak","project-geothermal-plasma-ammonia.html"]]},{k:"site",n:"Det samlede anlæg",kick:"Koncept · integration",t:"Sådan binder scenen teknologien sammen med dens ressourcer og anvendelser: hver linjefarve er én strøm. Power-to-X-demonstrationsprojekter i Europa er gennemgået af Wulf, Zapp og Schreiber (2020).",legend:[["#34e0d0","Elektricitet","fra vind-, sol- og bølgekraft til transformerstationen, derefter til elektrolysøren og plasmareaktorerne"],["#4ea3ff","Vand","fra renseanlægget til elektrolysøren og varmeveksleren og til landbruget"],["#b9dcff","Brint","fra elektrolysøren til lagertanken"],["#e8ecef","CO₂","fra fangstkolonnen til plasmareaktorerne"],["#ffb347","Produkter","fra plasmareaktorerne til brændstofterminalen"],["#4fd67a","Ammoniak","fra lageret til landbruget"]],m:"Konceptscene, illustrativ og ikke i skala. Ikke tegning af et virkeligt anlæg.",links:[["Wulf 2020","https://doi.org/10.3389/fenrg.2020.00191"],["Forskning","research.html"]]}],E0=10/7,ou=15.6,bi={t:[-.15,-.35,.35],d:74.5,az:-30,el:33},lu={dbd:[[-4.35,-5,.95],19,-24,25],mw:[[-.1,-5.1,1.6],20,-32,17],pem:[[-4.7,-1.5,.95],17.5,-32,30],tank:[[-2.7,-1.7,1.6],17,-30,20],col:[[-.75,-1.25,2.4],24,-34,16],hx:[[2.2,-1.75,1.25],16,-26,30],farm:[[8.7,.4,.35],34,-32,31],water:[[-9.3,-4.8,.75],25,-30,28],cat:[[2.7,-5.5,1.2],15.5,-28,19],power:[[1,4.3,2.3],52,-30,21],fuel:[[8.7,-5.1,.6],29,-28,27],site:[[-.15,-.2,.35],80,-30,46]},qe=Math.PI/180,b0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,li=matchMedia("(prefers-reduced-motion: reduce)"),uu=matchMedia("(prefers-color-scheme: dark)"),Ol=()=>{let i=document.documentElement.dataset.theme;return i?i==="dark":uu.matches},du=i=>new URL("../"+i,new URL("../../../assets/js/plant.js",import.meta.url)).href;async function C0(){let i=await fetch(du("models/plant-2.bin"));if(!i.ok||!i.body)throw new Error("model "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,h=l.c,f=l.bits/8,d=r,g=()=>new Uint8Array(t,(d+=c)-c,c);if(r+=c*h*f,l.raw){let y=new Uint32Array(c),m=g(),p=g(),w=g(),R=0;for(let S=0;S<c;S++){let I=R-(m[S]|p[S]<<8|w[S]<<16);y[S]=I,I===R&&R++}s[l.n]=y;continue}let A=new(f===2?Int16Array:Uint8Array)(c*h);for(let y=0;y<h;y++){let m=0,p=y,w=g();if(f===2){let R=g();for(let S=0;S<c;S++,p+=h){let I=w[S]|R[S]<<8;m+=I>>>1^-(I&1),A[p]=m}}else for(let R=0;R<c;R++,p+=h){let S=w[R];m+=S>>>1^-(S&1),A[p]=m}await o()}s[l.n]=A}return{H:n,A:s}}var B0={grass:1,grass2:1,road:2,roadv:2,conc:3,pad:3,wallc:4,path:5,sand:6,soil:7,gravel:8,cell:9,grate:10,tread:11,pack1:12,pack2:13,leaf:14,leaf2:14,leaf3:14,crop:14,mesh:15,basin:16,earth:17,clay:17,rock:18,steel:19,satin:19,liner:19,alu:19,copper:19,bark:20,birch:20,wood:20,cast:21,iron:21,roof:21,tower:22,hub:22,white:23,zinc:23,kerb:23},kl=`
uniform float uMix,uT,uAz,uSel,uHi;uniform vec3 uSun,uMoon,uLd,uLc;
vec3 oct(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float strip(float a,float c,float w,float s){return smoothstep(w+s,max(0.,w-s),abs(mod(a-c+3.14159,6.28318)-3.14159));}
/* A broad coastal horizon and soft flags in the metal. Blur reflections
   with surface roughness instead of putting a fixed white stripe on every pipe. */
vec3 studio(vec3 r,float g){
 float a=atan(r.x,-r.y)-uAz,z=r.z,s=.04+g*.78,v=1.-smoothstep(.38,1.,abs(z));
 float h=smoothstep(-.06-s,.05+s,z),zen=smoothstep(.04,.9,z);
 vec3 sky=mix(vec3(1.38,1.54,1.69),vec3(.41,.70,1.06),zen);
 vec3 day=mix(vec3(.22,.235,.245),sky,h);
 float key=strip(a,-.96,.28,s),fill=strip(a,1.18,.16,s),back=strip(a,-2.46,.31,s);
 float flags=strip(a,-1.61,.22,s)+strip(a,.42,.28,s);
 day*=1.-v*(.68-.45*g)*flags;
 day+=v*(1.-.60*g)*(key*vec3(2.4,2.13,1.78)+fill*vec3(.86,1.2,1.6)+back*vec3(.7,.82,.96));
 vec3 night=mix(vec3(.014,.02,.036),vec3(.076,.14,.26),h);
 night+=v*(1.-.52*g)*(key*vec3(.38,.60,.92)+fill*vec3(.73,.41,.145)+back*vec3(.18,.28,.53));
 return mix(day,night,uMix);}
/* the sun or the moon itself in a glossy surface */
vec3 spark(vec3 r,float g){float q=sqrt(g),k=max(dot(r,uLd),0.);return uLc*mix(5.6,.42,q)*pow(k,mix(240.,5.,q));}
vec3 focus(vec3 c,float st){float o=abs(st-uSel)<.5?0.:uHi;float l=dot(c,vec3(.3,.55,.15));return mix(c,mix(vec3(l)*.85+.07,vec3(l)*.5,uMix),mix(.2,.36,uMix)*o);}`,nr=`
uniform sampler2DShadow uSh;uniform mat4 uShM;uniform vec3 uShT;uniform vec4 uHub[8],uRot[8];uniform float uQ;
float sunny(vec3 p,vec3 N){
 float nl=clamp(dot(N,uLd),0.,1.);vec3 u=(uShM*vec4(p+N*uShT.y*(1.1+2.4*(1.-nl)),1.)).xyz;
 if(u.x<.002||u.y<.002||u.x>.998||u.y>.998)return 1.;u.z=min(u.z-uShT.z,.9999);
 if(uQ<.5)return texture(uSh,u);
 vec2 e=vec2(1.25,.46)*uShT.x;return .25*(texture(uSh,vec3(u.xy+e,u.z))+texture(uSh,vec3(u.xy-e,u.z))+texture(uSh,vec3(u.xy+vec2(-e.y,e.x),u.z))+texture(uSh,vec3(u.xy+vec2(e.y,-e.x),u.z)));}
float blades(vec3 p){
 if(uQ<.5)return 1.;float s=1.;
 for(int i=0;i<8;i++){vec4 h=uHub[i],r=uRot[i];if(r.z<=0.)continue;float t=dot(h.xyz-p,vec3(r.xy,0.))/dot(uLd,vec3(r.xy,0.));if(t<.12)continue;
  vec3 q=p+uLd*t-h.xyz;float l=length(q)/r.z;if(l>1.)continue;
  float b=mod(atan(dot(q,vec3(r.y,-r.x,0.)),q.z)-h.w+1.0472,2.0944)-1.0472,w=r.z*(l<.17?mix(.014,.034,l/.17):.034*(1.-.80*l)),e=.010+t*.009;
  s*=1.-smoothstep(w+e,w-e,abs(sin(b))*l*r.z)*min(1.,w*1.6/e);}
 return s;}
float lit(vec3 p,vec3 N){float s=sunny(p,N);return s>.004?s*blades(p):0.;}`,ro=`
float fade(float px,float s){return smoothstep(s*.55,s*.18,px);}
float fbm(vec2 p){return noise(p)*.5+noise(p*2.03+7.1)*.3+noise(p*4.1+3.7)*.2;}
vec2 cells(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.,h=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y),r=o+vec2(hash(i+o),hash(i+o+17.3))-f;float d=dot(r,r);if(d<m){m=d;h=hash(i+o+5.7);}}return vec2(sqrt(m),h);}
float line(float x,float w,float px){float d=abs(fract(x)-.5);d=.5-d;float e=max(w,px*.75);return smoothstep(e,e*.35,d)*min(1.,w/px*1.3+.0);}
void skin(float k,vec3 p,vec3 q,float px,inout vec3 C,inout vec3 N,inout float g,inout float hole){
 if(k<1.5){float a=fbm(p.xy*1.1),b=noise(p.xy*5.3+3.),f=fade(px,.045),c=noise(p.xy*vec2(47.,39.)),d=noise(p.yx*vec2(97.,113.));
  C*=mix(vec3(.34,.55,.57),vec3(.85,.85,.77),a);
  C*=.94+.08*sin(p.x*11.+b*.8)*fade(px,.4);
  C*=.86+.25*noise(p.xy*24.)+.09*noise(p.xy*52.)*fade(px,.043);
  C=mix(C,C*vec3(1.24,1.09,.77),smoothstep(.54,.91,b)*.64);C*=mix(1.,.56+.56*c+.32*d,f);N=normalize(N+vec3(c-.5,d-.5,0.)*.9*f);}
 else if(k<2.5){float a=fbm(p.xy*.8),f=fade(px,.035),c=noise(p.xy*62.),d=noise(p.xy*131.);
  C*=vec3(.60,.66,.72)*(.76+.4*a);C*=mix(1.,.59+.54*c+.28*d,f);N=normalize(N+vec3(c-.5,d-.5,0.)*.35*f);}
 else if(k<3.5){vec2 s=(p.xy-vec2(-6.6,-6.55))/vec2(1.07,1.0143);float l=max(line(s.x,.006,px/1.07),line(s.y,.006,px/1.01)),f=fade(px,.028);
  C*=.82+.14*hash(floor(s));C*=.82+.32*fbm(p.xy*1.6);C*=mix(1.,.86+.28*noise(p.xy*88.),f);C*=1.-.52*l;}
 else if(k<4.5){float u=dot(p.xy,vec2(-N.y,N.x)),l=line(u/1.2,.006,px/1.2),f=fade(px,.02);vec2 h=vec2(fract(u/.6)-.5,0.)*.6;C*=.93+.12*fbm(vec2(u*1.8,p.z*5.));C*=mix(1.,.95+.1*noise(vec2(u,p.z)*90.),f);C*=1.-.35*l;}
 else if(k<5.5){float f=fade(px,.03);vec2 c=cells(p.xy*34.);C*=.90+.18*fbm(p.xy*2.2);C*=mix(1.,.74+.42*c.y-.25*smoothstep(.30,.75,c.x),f);}
 else if(k<6.5){float f=fade(px,.03),r=sin((p.x*.7+p.y)*38.+5.*noise(p.xy*2.6)),c=noise(p.xy*120.);C*=.90+.18*fbm(p.xy*1.7);C*=mix(1.,.97+.045*r+.08*(c-.5),f);N=normalize(N+vec3(.7,1.,0.)*cos((p.x*.7+p.y)*38.+5.*noise(p.xy*2.6))*.10*fade(px,.08));}
 else if(k<7.5){float f=fade(px,.04);vec2 c=cells(p.xy*26.);C*=.78+.36*fbm(p.xy*5.);C*=mix(1.,.72+.5*c.y-.35*smoothstep(.3,.8,c.x),f);N=normalize(N+vec3(noise(p.xy*31.)-.5,noise(p.yx*29.)-.5,0.)*.8*f);}
 else if(k<8.5){float f=fade(px,.05);vec2 c=cells(p.xy*21.);C*=.92+.14*fbm(p.xy*2.);C*=mix(1.,.62+.62*c.y-.45*smoothstep(.28,.72,c.x),f);}
 else if(k<9.5){vec2 m=vec2(q.x/.24+.5,(q.y*.866+(q.z-.37)*.5)/.41);vec2 i=floor(m),s=(fract(m)-.5)/vec2(.925,.945)+.5,c=s*vec2(6.,10.);float w=px/.037,l=max(line(c.x,.055,w),line(c.y,.055,w)),b=line(c.x*3.+.5,.05,w*3.)*fade(px,.014);
  /* Module glass, silicon cells and three busbars. Fade the sub-cell
     detail before it aliases as the camera travels towards the array. */
  C*=vec3(.66,1.36,1.1)*(.92+.16*hash(i+floor(p.xy*.47)));
  C*=.98+.26*(hash(floor(c)+i*13.)-.5)*fade(px,.037);
  float frame=max(line(m.x,.014,px/.24),line(m.y,.011,px/.41));
  C=mix(C,vec3(.33,.51,.68),clamp(l*.27+b*.38+frame*.86,0.,1.));
  g=.13+.05*hash(i);}
 else if(k<10.5){if(abs(N.z)<.6)return;float a=max(line(p.x/.034,.17,px/.034),line(p.y/.105,.075,px/.105));
#ifndef PLAIN
  if(px<.011)hole=1.-step(.5,a);else
#endif
  C*=.62;C*=.9+.2*noise(p.xy*7.);}
 else if(k<11.5){if(abs(N.z)<.6)return;vec2 s=p.xy/.052;vec2 i=floor(s),f=fract(s)-.5;float o=mod(i.x+i.y,2.)<.5?1.:-1.;vec2 r=vec2(f.x+o*f.y,f.y-o*f.x)*.7071;float d=smoothstep(.12,.05,abs(r.y))*smoothstep(.46,.34,abs(r.x)),a=fade(px,.03);N=normalize(N+vec3(vec2(-o,1.)*sign(r.y)*d*.38*a,0.));C*=1.+.12*d*a;g=mix(g,.3,d*a);C*=.92+.14*fbm(p.xy*3.);}
 else if(k<13.5){vec2 t=vec2(-N.y,N.x);float u=abs(N.z)>.9?p.x+p.y:dot(p.xy,t),o=k<12.5?1.:-1.,s=sin((u*o*.9+p.z)*92.),f=fade(px,.05);C*=mix(.88,.70+.40*(s*.5+.5),f);N=normalize(N+vec3(t*o*.7,.7)*cos((u*o*.9+p.z)*92.)*.55*f);}
 else if(k<14.5){float h=hash(floor(q.xy*23.)+floor(q.z*19.));C*=vec3(.56,.82,.83)*(.75+.48*h);C=mix(C,C*vec3(1.35,1.1,.6),step(.86,h)*.55);}
 else if(k<16.5){float a=uT*.5;vec2 s=p.xy*9.;N=normalize(N+vec3(noise(s+a)+.5*noise(s*2.7-a)-.75,noise(s.yx-a+4.)+.5*noise(s.yx*2.7+a)-.75,0.)*.10);}
 else if(k<17.5){float u=p.x+p.y,f=fade(px,.03);C*=.80+.34*noise(vec2(u*1.4,p.z*22.));C*=.90+.2*noise(vec2(u*9.,p.z*31.));vec2 c=cells(vec2(u,p.z)*27.);C=mix(C,C*1.45,step(.80,c.y)*smoothstep(.34,.22,c.x)*f);}
 else if(k<18.5){float f=fade(px,.02);C*=.78+.40*noise(q.xy*3.1+q.z*2.3);C*=mix(1.,.86+.28*noise(p.xy*61.+p.z*47.),f);}
 else if(k<19.5){float f=fade(px,.021),grain=noise(vec2(p.z*135.,(p.x+p.y)*3.))-.5,h=fbm(p.xy*2.+p.z*3.)-.5;
  g=clamp(g+grain*.21*f+h*.12,.08,1.);C*=.98+grain*.16*f+h*.07;}
 else if(k<20.5){float f=fade(px,.02);C*=mix(1.,.66+.6*noise(vec2(atan(q.y,q.x)*7.,q.z*11.)),f);}
 else if(k<21.5){C*=.85+.27*fbm(p.xy*4.+p.z*5.);}
 else if(k<22.5){float finish=fbm(q.xy*3.1+q.z*6.);C*=.96+.06*finish;g=.25+.09*finish;}
 else if(k<23.5){vec2 t=vec2(dot(p.xy,vec2(.72,.69)),p.z);
  float paint=fbm(t*vec2(16.,1.5))-.5;
  C*=.93+paint*.11+.08*(noise(t*125.)-.5)*fade(px,.023);
  g=clamp(g+paint*.14,.12,.87);}}`,hs=`
gl_FragColor.rgb*=mix(.95,1.76,uMix);
#include <tonemapping_fragment>
#include <colorspace_fragment>
{vec3 c=gl_FragColor.rgb/max(gl_FragColor.a,1e-4);c=mix(c,c*c*(3.-2.*c),mix(.74,.50,uMix));float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.12),0.,1.);gl_FragColor.rgb=c*gl_FragColor.a;}`,us=`
uniform float uSc;uniform sampler2D uPal;
#ifdef COPY
attribute float aM,aO;attribute vec3 iP;attribute vec2 iK;attribute vec4 iQ;attribute vec3 iM;attribute vec4 iA,iB,iC,iD;uniform vec4 uSpin[8];
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
#else
attribute vec2 aM;
#endif
uniform float uDS,uNS;
#ifdef BAKED
attribute vec3 aD,aL;
#endif
#if defined(BAKED)||defined(COPY)
centroid varying vec3 vL;
vec3 tone(float l,vec2 c){float a=c.x*6.-3.,b=c.y*4.5-1.5;return max(vec3(0.),l*vec3(1.+a*.5-b*.3333,1.+b*.6667,1.-a*.5-b*.3333));}
#endif
#ifdef NRM
attribute vec2 aN;centroid varying vec3 vN;
#endif
#ifdef FLOW
attribute float aU;varying float vU;
#endif
varying vec3 vP,vC,vQ;varying vec4 vM;varying float vS;
${kl}
void main(){
#ifdef COPY
 int i=int(aM+.5);float st=iM.y;if(iM.x<254.5&&i==PTINT)i=int(iM.x+.5);
#else
 int i=int(aM.x+.5);float st=aM.y;
#endif
 vec4 a=texelFetch(uPal,ivec2(i,0),0);vM=texelFetch(uPal,ivec2(i,1),0);vC=a.rgb;vS=st;vec3 p;
#ifdef NRM
 vN=oct(aN);
#endif
#ifdef COPY
 vec3 q=position*iK.y;vQ=q;
 if(iK.x<0.){float w=uT*1.25+iP.x*31.+iP.y*23.,k=q.z*q.z;q.xy+=vec2(sin(w)+.5*sin(w*2.3+q.x*5.),cos(w*.83)+.5*sin(w*1.9+q.y*5.))*.011*k;}   /* leaves move in the wind */
 int s=int(iM.z);
 if(s>=100){float t=uSpin[s-100].x,c=cos(t),e=sin(t);q=vec3(q.x*c+q.z*e,q.y,q.z*c-q.x*e);vN=vec3(vN.x*c+vN.z*e,vN.y,vN.z*c-vN.x*e);}
 p=iP*uSc+turn(iQ,q)*abs(iK.x);vN=turn(iQ,vN);
 if(s>0&&s<100)p.z+=.045*sin(uT*1.3+iP.x*uSc*1.1+iP.y*uSc*.7);                                                                                   /* buoys and floats ride the waves */
 vec3 w2=vN*vN;vec4 A=iA*iA*uDS,B=iC*iC*uNS;vec2 A2=iB.xy*iB.xy*uDS,B2=iD.xy*iD.xy*uNS;
 float ld=dot(w2,vec3(vN.x>0.?A.x:A.y,vN.y>0.?A.z:A.w,vN.z>0.?A2.x:A2.y)),ln=dot(w2,vec3(vN.x>0.?B.x:B.y,vN.y>0.?B.z:B.w,vN.z>0.?B2.x:B2.y));
 vL=mix(tone(ld,iB.zw),tone(ln,iD.zw),uMix)*aO*aO;
#else
 p=position*uSc;vQ=p;
#endif
#ifdef BAKED
 vL=mix(tone(aD.x*aD.x*uDS,aD.yz),tone(aL.x*aL.x*uNS,aL.yz),uMix);
#endif
#ifdef FLOW
 vU=aU*327.67;
#endif
 vP=p;
#ifdef DEPTH
 gl_Position=uShP*vec4(p,1.);
#else
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#endif
}`,er=`varying vec3 vP,vC,vQ;varying vec4 vM;varying float vS;${kl}`,T0=`
vec4 solid(vec3 C,vec4 M,vec3 N,vec3 V,vec3 soft,float hole){
 float g=M.x,met=M.w>.5?1.:M.w,nv=clamp(dot(N,V),0.,1.),l=dot(soft,vec3(.3333)),o=clamp(l/mix(.40,.075,uMix),0.,1.15);
 soft*=mix(vec3(.54,.65,.82)*(.73+.32*o),vec3(.88,.96,1.06),uMix);
 float lf=floor(vM.z+.5)==-14.?1.:0.,nl=dot(N,uLd),sh=nl>0.||lf>.5?lit(vP,N):0.;vec3 sun=uLc*sh*(lf>.5?.12+.80*max(nl,0.)+.30*max(-nl,0.):max(nl,0.));
 vec3 R=reflect(-V,N),env=studio(R,g),glint=spark(R,g)*sh,e=env*o+glint;float F=.04+.96*pow(1.-nv,5.);
 vec3 d=C*(soft+sun)+e*F*(1.-g*.75)*(.55+M.y)*(1.-lf),k=env*(.065+mix(.69,.75,uMix)*o),m=C*(k/(1.+.16*k)+glint+(soft+sun)*.19)*(1.+.35*F);
 if(abs(M.z+9.)<.5){
  float band=R.x*.85-R.z*.42+vP.x*.17-vP.y*.12;
  vec3 sky=mix(vec3(.10,.24,.50),vec3(.80,.95,1.),smoothstep(-.62,.49,band));
  sky+=vec3(.92,1.1,1.4)*exp(-17.*band*band);
  d=C*(soft+sun)+(.065+.55*pow(1.-nv,4.))*(sky*mix(1.,.21,uMix)+glint)*o;
  met=.05;
 }
 if(abs(M.z+22.)<.5){
  float rim=pow(1.-nv,2.)*.43+.12+.28*max(N.z,0.);
  d+=mix(vec3(.08,.14,.20),vec3(.11,.23,.42),uMix)*rim;
 }
 return vec4(mix(d,m,met),1.);}`,cu={solid:`${er}${nr}${ro}centroid varying vec3 vL,vN;${T0}
void main(){
 if(vM.z>.5){float f=vM.z>2.5?1.+.10*sin(uT*21.+vP.x*9.)*sin(uT*6.3+vP.z*4.):1.;vec3 c=vC*mix(.62+.14*vM.z,.5+.45*vM.z,uMix)*f;gl_FragColor=vec4(focus(c,vS),1.);${hs}return;}
 vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-vP),C=vC;vec4 M=vM;float px=length(fwidth(vP)),hole=0.,k=-vM.z;
 if(k>.5)skin(k,vP,vQ,px,C,N,M.x,hole);
#ifndef PLAIN
 if(hole>.5)discard;
#endif
 gl_FragColor=vec4(focus(solid(C,M,N,V,vL*mix(.88,1.,uMix),0.).rgb,vS),1.);${hs}}`,depth:"varying vec3 vP,vC,vQ;varying vec4 vM;void main(){if(abs(vM.z+10.)<.5){vec2 d=abs(fract(vP.xy/vec2(.034,.105))-.5);if(max(d.x-.33,d.y-.425)<0.)discard;}gl_FragColor=vec4(1.);}",flat:`${er}${nr}${ro}uniform sampler2D uD,uN;uniform vec4 uBox;uniform float uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb,N=vec3(0.,0.,1.),C=vC;float g=vM.x,h=0.,px=length(fwidth(vP.xy)),k=-vM.z;
 if(k>.5)skin(k,vP,vP,px,C,N,g,h);else C*=.97+.06*noise(vP.xy*9.);
 vec3 L=mix(a*a*vec3(.52,.63,.77),b*b*uNS,uMix)+uLc*max(dot(N,uLd),0.)*lit(vP,vec3(0.,0.,1.));
 vec3 V=normalize(cameraPosition-vP);float F=pow(1.-max(V.z,0.),5.);gl_FragColor=vec4(focus(C*L+studio(reflect(-V,N),.7)*F*.12,vS),1.);${hs}}`,sea:`${er}${nr}${ro}uniform sampler2D uD,uN,uSea;uniform vec4 uBox;uniform float uNS;
void main(){vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy),q=vP.xy;vec3 a=texture2D(uD,uv).rgb,b=texture2D(uN,uv).rgb;float s=texture2D(uSea,uv).r,c=s*s*9.,px=length(fwidth(q));
 if(q.y < -8.75){c=(-8.75-q.y)*1.8;a=vec3(.69,.78,.9);b=vec3(.136,.17,.225);}
 float sh=lit(vP,vec3(0.,0.,1.));vec3 L=mix(a*a,b*b*uNS,uMix)+uLc*uLd.z*sh;
 float n1=noise(q*1.3+vec2(uT*.20,-uT*.13)),n2=noise(q*9.7-vec2(uT*.4,uT*.3));vec2 g=vec2(0.),d=vec2(.88,.47);float wa=.115,wf=1.7;
 for(int i=0;i<10;i++){float k=fade(px,2.4/wf);if(k<.01)break;float h=dot(d,q)*wf+uT*1.15*sqrt(wf)+1.2*sin(dot(vec2(-d.y,d.x),q)*wf*.41+float(i)*2.1+n1*1.5),e=exp(sin(h)-1.)*cos(h);g+=d*e*wa*k;wa*=.985;wf*=1.50;d=mat2(.70,.71,-.71,.70)*d;}
 g*=smoothstep(.0,1.2,c)*.72+.28;
 vec3 N=normalize(vec3(-g*.80,1.)),V=normalize(cameraPosition-vP),R=reflect(-V,N);R.z=abs(R.z);float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);
 vec3 w=mix(vec3(.065,.48,.43),vec3(.003,.071,.116),smoothstep(.0,3.8,c+n1*.32));w*=.84+.19*n1+.14*(g.x+g.y);
 float ca=1.-abs(noise(q*5.2+vec2(uT*.4,0.)+n1)-noise(q*6.1-vec2(0.,uT*.35)))*2.;w+=vec3(.10,.17,.15)*pow(max(ca,0.),9.)*smoothstep(1.5,.1,c)*fade(px,.16)*(.4+.6*sh)*(1.-uMix*.8);   /* light on the bed near the shore */
 vec3 sky=mix(mix(vec3(.88,.92,.94),vec3(.28,.55,.80),smoothstep(0.,.8,R.z)),mix(vec3(.08,.135,.23),vec3(.012,.028,.064),smoothstep(0.,.8,R.z)),uMix);
 vec3 col=w*(L+.032)+sky*F;
 float spec=max(dot(R,uLd),0.);col+=uLc*(.32*pow(spec,26.)+4.8*pow(spec,280.))*sh;
#ifndef PLAIN
 /* Intersect the reflected ray with each tower's vertical axis. This
    uses the real hub positions without a second scene render. */
 if(uQ>.5){
  vec2 dir=R.xy;float den=max(dot(dir,dir),.001),a=0.;
  for(int j=0;j<8;j++){
   vec3 tower=uHub[j].xyz-vP;
   float t=dot(tower.xy,dir)/den;
   if(t<=0.||t*R.z>tower.z||uRot[j].z<=0.)continue;
   float dist=length(tower.xy-t*dir),blur=.055+t*.04+px;
   a=max(a,(1.-smoothstep(.012,blur,dist))*.095/blur);
  }
  col+=mix(vec3(.75,.85,.96),vec3(.16,.28,.46),uMix)*a*(.10+F*.75);
 }
#endif
 float f=smoothstep(.30,.0,abs(fract(c*1.15-uT*.10+n1*.35)-.5))*smoothstep(1.15,.15,c)*smoothstep(.02,.12,c)*(.4+.6*n2)+smoothstep(.16,.03,c)*.55;f*=mix(1.,.62+.75*noise(q*41.+uT*.3),fade(px,.04));col=mix(col,vec3(.93)*L,clamp(f,0.,1.)*.75);
 gl_FragColor=vec4(focus(col,vS),1.);${hs}}`,flow:`${er}varying float vU;uniform float uFl;
void main(){float p=fract(vU*.42-uT*.42),k=smoothstep(0.,.55,p)*smoothstep(1.,.93,p);vec3 c=mix(vC*(.62+.30*k)+vec3(.16)*k*k,vC*(.34+.62*k)+vec3(.10)*k*k,uMix);
 gl_FragColor=vec4(mix(focus(c,vS),c*1.15,uFl),1.);${hs}}`,glass:`${er}${nr}${ro}centroid varying vec3 vN;
#ifdef COPY
centroid varying vec3 vL;
#endif
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);if(dot(N,V)<0.)N=-N;
#ifdef COPY
 if(vM.z<-14.5&&vM.z>-15.5){float px=length(fwidth(vP)),u=dot(vP.xy,vec2(-N.y,N.x)),r=px/.036,al=max(line((u+vP.z)/.036,.07,r),line((u-vP.z)/.036,.07,r));vec3 c=focus(vC*(vL+uLc*.5*sunny(vP,N)),vS);gl_FragColor=vec4(c,1.);${hs}gl_FragColor*=clamp(al,0.,1.);return;}
#endif
 float f=pow(1.-max(dot(N,V),0.),2.2),a=vC.r;float k=mix(.07,.62,f)*a;vec3 R=reflect(-V,N);gl_FragColor=vec4(studio(R,.04)+spark(R,.03)*sunny(vP,N),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 float al=clamp(k*.8+.02+vM.x,0.,1.);gl_FragColor=vec4(gl_FragColor.rgb*k,al*(1.-.35*uMix));}`},R0="varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",I0=`varying vec2 vUv;varying vec3 vP;uniform sampler2D uF;${kl}${nr}void main(){vec2 e=smoothstep(vec2(0.),vec2(.12),vUv)*smoothstep(vec2(1.),vec2(.88),vUv);vec3 t=texture2D(uF,vUv).rgb;float s=1.-lit(vP,vec3(0.,0.,1.));
 s*=clamp(uLc.g/mix(1.01,.14,step(.5,uMix)),0.,1.)*smoothstep(2.6,.2,length(max(abs(vP.xy)-vec2(12.,8.5),0.)));gl_FragColor=vec4(0.,0.,0.,mix((t.r*.40+s*.62)*.62,(t.g*.45+s*.45)*.75,uMix)*e.x*e.y);}`,D0="attribute vec4 aC;attribute float aR;varying vec4 vC;uniform float uH,uMix;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aR*uH/-m.z;vC=aC;}",P0="varying vec4 vC;uniform float uMix;void main(){float d=length(gl_PointCoord-.5)*2.,k=pow(max(0.,1.-d),3.7);float s=mix(vC.w,1.,uMix);gl_FragColor=vec4(vC.rgb*k*s*.62,k*s*.45);}",hu=[1.35,1.17,.975],F0=[.135,.19,.305];function N0({H:i,A:t},e,n,s){let r=new Xi,a=st=>new G(...st),o={uMix:{value:Ol()?1:0},uT:{value:0},uAz:{value:0},uSel:{value:-1},uHi:{value:0},uFl:{value:0},uSc:{value:i.sc},uDS:{value:i.ds},uNS:{value:i.ns},uBox:{value:new ae(...i.box)},uSun:{value:a([-.7068,-.2296,.6691])},uMoon:{value:a([.6958,.37,.6157])},uLd:{value:a([-.7068,-.2296,.6691])},uLc:{value:a(hu)},uD:{value:e.day},uN:{value:e.night},uSea:{value:e.sea},uF:{value:e.floor},uH:{value:1},uQ:{value:1},uSh:{value:null},uShM:{value:new fe},uShP:{value:new fe},uShT:{value:new G}},{extension:l,water:c}=ru(i),h=i.pal.length,f=new Float32Array(h*8),d=-1;i.pal.forEach((st,Ct)=>{st.name==="tint"&&(d=Ct);let It=st.cls==="glow",Pt=st.cls==="glass",se=Pt?[st.name.startsWith("greenhouse")?.62:1,0,0]:st.col;f.set([...se,st.metal||0],Ct*4),f.set([Pt?st.name==="glasscab"?.45:0:st.rough??1,st.coat||0,It?Math.max(st.s,.6):-(B0[st.name]||0),Pt?0:st.metal||0],(h+Ct)*4)});let g=new Zi(f,h,2,an,rn);g.needsUpdate=!0,o.uPal={value:g};let A=(st,Ct,It)=>new Ue(st,Ct,It),y=st=>new Int8Array(st.buffer,st.byteOffset,st.length),m=(st,Ct,It,Pt={})=>new Qe({uniforms:o,vertexShader:st,fragmentShader:cu[Ct],defines:s?{...It,PLAIN:1}:It,side:sn,...Pt}),p={transparent:!0,depthWrite:!1,blending:la,blendSrc:Ls,blendDst:ns,blendSrcAlpha:Ls,blendDstAlpha:ns},w=new Ln(new G,20),R=(st,Ct,It=0)=>{st.boundingSphere=w;let Pt=new Ve(st,Ct);return Pt.frustumCulled=!1,Pt.renderOrder=It,r.add(Pt),Pt},S=[],I=(st,Ct,It,Pt,se)=>{let F=new Xe;return F.setIndex(A(t[st+".I"],1)),F.setAttribute("position",A(t[st+".P"],3,!0)),F.setAttribute("aM",A(t[st+".M"],2)),It.NRM&&F.setAttribute("aN",A(y(t[st+".N"]),2,!0)),It.BAKED&&(F.setAttribute("aD",A(t[st+".D"],3,!0)),F.setAttribute("aL",A(t[st+".L"],3,!0))),It.FLOW&&F.setAttribute("aU",A(t[st+".U"],1,!0)),R(F,m(us,Ct,It,Pt),se)},B=new Ve(new _i(i.floor[2]-i.floor[0],i.floor[3]-i.floor[1]),new Qe({uniforms:o,vertexShader:R0,fragmentShader:I0,transparent:!0,depthWrite:!1}));B.position.set((i.floor[0]+i.floor[2])/2,(i.floor[1]+i.floor[3])/2,i.zb-.01),B.renderOrder=-1,r.add(B),S.push(I("solid","solid",{BAKED:1,NRM:1}),I("flat","flat",{})),I("sea","sea",{}),I("flow","flow",{FLOW:1}),I("glass","glass",{NRM:1},p,2);for(let st of[...l,c]){let Ct=new Xe;for(let[Pt,se,F]of[["position",st.P,3],["aM",st.M,2],["aN",st.N,2],["aD",st.D,3],["aL",st.L,3]])Ct.setAttribute(Pt,A(se,F,Pt!=="aM"&&Pt!=="position"));let It=new Ve(Ct,st===c?m(us,"sea",{}):m(us,"solid",{BAKED:1,NRM:1}));Ct.computeBoundingSphere(),Ct.boundingSphere.center.multiplyScalar(i.sc),Ct.boundingSphere.radius*=i.sc,r.add(It),st!==c&&S.push(It)}let u=i.spin.slice(0,8),_=t["copy.M"].slice();for(u.forEach(([st],Ct)=>{_[st*3+2]=100+Ct}),o.uSpin={value:u.map(st=>new ae(st[1],st[2],0,0))};o.uSpin.value.length<8;)o.uSpin.value.push(new ae);let D=A(t["part.P"],3,!0),M=A(y(t["part.N"]),2,!0),T=A(t["part.M"],1),U=A(t["part.O"],1,!0),L=new Uint16Array(t["copy.K"].buffer,t["copy.K"].byteOffset,t["copy.K"].length),C={COPY:1,NRM:1,PTINT:d},O=m(us,"solid",C),J=m(us,"glass",C,p),W=[];i.parts.forEach((st,Ct)=>{if(s&&st.fine)return;let[It,Pt]=st.c,se=(Dt,lt)=>{let Lt=new Fs;Lt.setIndex(A(Dt,1)),Lt.setAttribute("position",D),Lt.setAttribute("aN",M),Lt.setAttribute("aM",T),Lt.setAttribute("aO",U),Lt.instanceCount=Pt;let wt=(E,x,k,it,j)=>Lt.setAttribute(E,new Kn(x.slice(It*it,(It+Pt)*it),k,j));wt("iP",t["copy.P"],3,3,!0),wt("iQ",t["copy.Q"],4,4,!0),wt("iM",_,3,3,!1);let Nt=new Float32Array(Pt*2);for(let E=0;E<Pt;E++){let x=L[It+E]/65535*2;Nt[2*E]=st.grow?-x:x,Nt[2*E+1]=st.s}Lt.setAttribute("iK",new Kn(Nt,2));for(let[E,x,k]of[["copy.D","iA","iB"],["copy.E","iC","iD"]]){let it=new Uint8Array(Pt*4),j=new Uint8Array(Pt*4),at=t[E];for(let rt=0;rt<Pt;rt++)for(let q=0;q<4;q++)it[4*rt+q]=at[(It+rt)*8+q],j[4*rt+q]=at[(It+rt)*8+4+q];Lt.setAttribute(x,new Kn(it,4,!0)),Lt.setAttribute(k,new Kn(j,4,!0))}return R(Lt,lt?J:O,lt?2:0)},F=t["part.I"+Ct],qt=new Uint32Array(F.length);for(let Dt=0;Dt<F.length;Dt++)qt[Dt]=F[Dt]+st.v[0];let Xt=se(qt.subarray(0,st.i[1]),0);st.fine?W.push(Xt):st.spin||S.push(Xt),st.i[2]&&se(qt.subarray(st.i[1]),1)});let et=[],Q=[],$=new ke,nt=new G;for(u.forEach(([st,Ct])=>{$.fromArray(Array.from(t["copy.Q"].slice(st*4,st*4+4),se=>se/32767)).normalize(),nt.set(0,1,0).applyQuaternion($);let It=L[st]/65535*2,Pt=t["copy.P"];et.push(new ae(Pt[st*3]/32767*i.sc,Pt[st*3+1]/32767*i.sc,Pt[st*3+2]/32767*i.sc,Ct)),Q.push(new ae(nt.x,nt.y,It*i.rr,1))});et.length<8;)et.push(new ae),Q.push(new ae);o.uHub={value:et},o.uRot={value:Q};let gt=s?2048:4096,Rt=new He(gt,gt,{format:Gs,type:We,minFilter:ve,magFilter:ve,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});Rt.depthTexture=new An(gt,gt,si),Rt.depthTexture.compareFunction=Ys,Rt.depthTexture.minFilter=Rt.depthTexture.magFilter=Te,o.uSh.value=Rt.depthTexture;let K={uShP:o.uShP,uPal:o.uPal,uSc:o.uSc,uT:o.uT,uSpin:o.uSpin},ft=st=>new Qe({uniforms:{...o},vertexShader:us.replace("uniform float uSc;","uniform float uSc;uniform mat4 uShP;"),fragmentShader:cu.depth,defines:{...st,DEPTH:1},side:sn,colorWrite:!1}),vt=ft({}),bt=ft({COPY:1,NRM:1,PTINT:d}),pt=new Xi,Ft=new vi;for(let st of S){let Ct=new Ve(st.geometry,st.material===O?bt:vt);Ct.frustumCulled=!1,pt.add(Ct)}let ce=-1,Ut=()=>{let st=o.uMix.value>=.5?1:0,Ct=o.uMix.value,It=st?Math.max(0,Ct*2-1):Math.max(0,1-2*Ct),Pt=It*It*(3-2*It),se=st?F0:hu;if(o.uLc.value.set(se[0]*Pt,se[1]*Pt,se[2]*Pt),ce===st)return;ce=st;let F=(st?o.uMoon:o.uSun).value;o.uLd.value.copy(F);let qt=new G().crossVectors(new G(0,0,1),F).normalize(),Xt=new G().crossVectors(F,qt),Dt=[1e9,1e9,1e9,-1e9,-1e9,-1e9],lt=new G;for(let it of[i.box[0],18.25])for(let j of[-15.25,i.box[3]])for(let at of[i.zb,4.7])lt.set(it,j,at),[lt.dot(qt),lt.dot(Xt),lt.dot(F)].forEach((rt,q)=>{Dt[q]=Math.min(Dt[q],rt),Dt[q+3]=Math.max(Dt[q+3],rt)});for(let it of et)!it.x&&!it.y||(lt.set(it.x,it.y,it.z+.4),[lt.dot(qt),lt.dot(Xt),lt.dot(F)].forEach((j,at)=>{Dt[at]=Math.min(Dt[at],j-.3),Dt[at+3]=Math.max(Dt[at+3],j+.3)}));let Lt=Math.max(Dt[3]-Dt[0],Dt[4]-Dt[1])*1.01,wt=(Dt[0]+Dt[3])/2,Nt=(Dt[1]+Dt[4])/2,E=Dt[5]+.5,x=Dt[5]-Dt[2]+1;o.uShP.value.set(2*qt.x/Lt,2*qt.y/Lt,2*qt.z/Lt,-2*wt/Lt,2*Xt.x/Lt,2*Xt.y/Lt,2*Xt.z/Lt,-2*Nt/Lt,-2*F.x/x,-2*F.y/x,-2*F.z/x,2*E/x-1,0,0,0,1),o.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.uShP.value),o.uShT.value.set(1/gt,Lt/gt,.006/x);let k=n.getRenderTarget();o.uSh.value=null,n.setRenderTarget(Rt),n.clear(),n.render(pt,Ft),n.setRenderTarget(k),o.uSh.value=Rt.depthTexture},Jt=(i.lamps||[]).concat((i.beacons||[]).map(st=>[st,.8,[1,.16,.1]])),Vt=new Float32Array(Jt.length*3),Qt=new Float32Array(Jt.length*4),Ae=new Float32Array(Jt.length);Jt.forEach(([st,Ct,It],Pt)=>{Vt.set(st,Pt*3);let se=It[2]>It[0]&&It[1]<.5;Qt.set([...It,se?.3:0],Pt*4),Ae[Pt]=se?2.6:.55+.16*Ct});let he=new Xe;he.setAttribute("position",new Ue(Vt,3)),he.setAttribute("aC",new Ue(Qt,4)),he.setAttribute("aR",new Ue(Ae,1));let _e=new Bs(he,new Qe({uniforms:o,vertexShader:D0,fragmentShader:P0,...p}));_e.frustumCulled=!1,_e.renderOrder=3,r.add(_e);let ee=st=>u.forEach((Ct,It)=>{let Pt=et[It].w-=st*.85*Ct[2];o.uSpin.value[It].x=Pt});return u.forEach((st,Ct)=>{o.uSpin.value[Ct].x=st[1]}),{scene:r,U:o,hubs:et,turn:ee,shadow:Ut,ready:()=>Promise.all([n.compileAsync(r,new Ne),n.compileAsync(pt,Ft)]),near:st=>{let Ct=st<44;for(let It of W)It.visible=Ct},again:()=>{ce=-1}}}async function Cv(i){let t=i.querySelector("#stage"),e=i.querySelector("#dock"),n=i.querySelector("#pinfo"),s=(P,Y,b)=>{let X=document.createElement(P);return Y&&(X.className=Y),b!=null&&(X.textContent=b),X},r=null,a=null,o=()=>{},l=(P,Y,b)=>{if(b||o(),a=P,e.querySelectorAll("button").forEach(tt=>tt.setAttribute("aria-pressed",tt.dataset.k===P)),i.classList.toggle("sel",!!P),r&&r.go(P),!P){n.hidden=!0;return}let X=Ye.findIndex(tt=>tt.k===P),H=Ye[X];n.hidden=!1,n.textContent="";let ct=s("h2","",H.n);if(ct.tabIndex=-1,n.append(s("p","no","Stop "+(X+1)+" af "+Ye.length),ct,s("p","k",H.kick),s("p","t",H.t)),H.legend){let tt=s("ul","lg");for(let[_t,Bt,ut]of H.legend){let Kt=s("li"),ge=s("span"),un=s("i");un.style.setProperty("--c",_t),ge.append(s("b","",Bt)," "+ut),Kt.append(un,ge),tt.append(Kt)}n.append(tt)}n.append(s("p","cadnote",H.m));let ot=s("p","ln");if(au[P]&&document.getElementById("bench")){let tt=s("a","","Regn på tallene ↓");tt.href="#bench",tt.dataset.bench=au[P],ot.append(tt)}for(let[tt,_t]of H.links){let Bt=s("a","",tt+" →");Bt.href=_t,ot.append(Bt)}let ht=s("div","nxt"),yt=(tt,_t,Bt)=>{let ut=s("button","nav-b",tt);ut.type="button",_t&&ut.setAttribute("aria-label",_t),ut.onclick=Bt,ht.append(ut)};yt("←","Forrige stop",()=>l(Ye[(X+Ye.length-1)%Ye.length].k)),yt("→","Næste stop",()=>l(Ye[(X+1)%Ye.length].k)),yt("Luk","",()=>l(null)),n.append(ot,ht);let kt=e.querySelector(`[data-k="${P}"]`);if(kt){let tt=kt.closest("ol"),_t=kt.getBoundingClientRect(),Bt=tt.getBoundingClientRect();(_t.left<Bt.left+20||_t.right>Bt.right-20)&&tt.scrollTo({left:tt.scrollLeft+_t.left-Bt.left-60,behavior:li.matches?"auto":"smooth"})}Y&&ct.focus({preventScroll:!0})};if(e.addEventListener("click",P=>{let Y=P.target.closest("button");Y&&l(Y.dataset.k===a?null:Y.dataset.k)}),addEventListener("lab:select",P=>{Ye.some(Y=>Y.k===P.detail)&&l(P.detail)}),i.addEventListener("keydown",P=>{P.key==="Escape"&&a&&l(null)}),!("DecompressionStream"in window)||navigator.connection?.saveData)return i.classList.add("noscene"),{show:l};let c;try{c=new Ka({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return i.classList.add("noscene"),{show:l}}let h=new Ps,f=P=>h.loadAsync(du("img/plant/"+P)).then(Y=>(Y.colorSpace=vn,Y.anisotropy=4,Y)),d,g;try{let[P,Y,b,X,H]=await Promise.all([C0(),f("ground-day.webp"),f("ground-night.webp"),f("shore.webp"),f("shade.webp")]);d=P,g={day:Y,night:b,sea:X,floor:H}}catch(P){return console.warn(P),c.dispose(),i.classList.add("noscene"),{show:l}}c.toneMapping=Os,c.setClearColor(0,0);let A=c.domElement;A.setAttribute("role","img"),A.setAttribute("aria-label","Interaktiv 3D-model af et Power-to-X-anlæg. Træk for at dreje den.");let y=N0(d,g,c,innerWidth<=760||Math.min(screen.width,screen.height)<=500),{U:m}=y,p=new Ne(ou,1,4,400);p.up.set(0,0,1);let w=Math.min(devicePixelRatio||1,2),R=1,S=1,I=(P,Y={})=>{let b=new G(...P.t),X=P.az*qe,H=P.el*qe;return{t:b,p:new G(Math.sin(X)*Math.cos(H),-Math.cos(X)*Math.cos(H),Math.sin(H)).multiplyScalar(P.d).add(b),v:P}},B=P=>{let Y=lu[P];return Y?{t:Y[0],d:Y[1],az:Y[2],el:Y[3]}:bi},u={t:new G(...bi.t),d:bi.d,az:bi.az,el:bi.el},_=()=>{let P=I({t:u.t.toArray(),d:u.d,az:u.az,el:u.el});p.position.copy(P.p),D.target.copy(u.t),p.lookAt(u.t)},D=new eo(p,A);D.enablePan=D.enableZoom=!1,D.enableDamping=!0,D.dampingFactor=.07,D.rotateSpeed=.55,D.minPolarAngle=22*qe,D.maxPolarAngle=84*qe,A.style.touchAction="pan-y";let M=null,T=0,U=0,L=m.uMix.value,C=L,O=0,J=0,W=!1,et=!1,Q=3,$=0,nt=0;D.addEventListener("start",()=>{W=!0,M=null,i.classList.add("held"),o()}),D.addEventListener("end",()=>{W=!1}),D.addEventListener("change",()=>{Q=2});let gt=()=>{let P=p.position.clone().sub(D.target);u.d=P.length(),u.el=Math.asin(P.z/u.d)/qe,u.az=Math.atan2(P.x,-P.y)/qe,u.t.copy(D.target)},Rt=P=>{gt();let Y=B(P),b={t:u.t.clone(),d:u.d,az:u.az,el:u.el},X=(Y.az-b.az+540)%360-180;U=P&&P!=="site"?1:0,J=P==="site"?1:0,P&&(m.uSel.value=d.H.stn.indexOf(P));let H={t:new G(...Y.t),d:Y.d,az:b.az+X,el:Y.el};if(li.matches){Object.assign(u,{d:H.d,az:H.az,el:H.el}),u.t.copy(H.t),_(),T=U,O=J,Q=3;return}M={s:b,e:H,t0:performance.now(),ms:P&&a?1150:1250},Q=3},K=()=>{let P=t.getBoundingClientRect();R=Math.max(1,P.width),S=Math.max(1,P.height),c.setPixelRatio(w),c.setSize(R,S,!1),p.aspect=R/S;let Y=E0/p.aspect,b=innerWidth<=1e3&&!t.closest(".plant-story")?Math.min(1,Y):Math.max(1,Y);p.fov=2*Math.atan(Math.tan(ou*qe/2)*b)/qe,p.updateProjectionMatrix(),m.uH.value=S*w/(2*Math.tan(p.fov*qe/2)),Q=3},ft=s("div","pins");ft.setAttribute("aria-hidden","true");let vt=Ye.filter(P=>P.k!=="site").map(P=>{let Y=s("button","pin",String(Ye.indexOf(P)+1));return Y.type="button",Y.tabIndex=-1,Y.append(s("b","",P.n)),Y.onclick=()=>l(P.k===a?null:P.k),ft.append(Y),{b:Y,k:P.k,p:new G(...d.H.anch[P.k])}}),bt=!1,pt=s("div","ctl"),Ft=s("button","still");Ft.type="button",pt.append(s("span","","Konceptmodel, ikke i skala"),s("span","dr","Træk for at dreje"),Ft);let ce=P=>{bt=P,Ft.setAttribute("aria-label",P?"Afspil animationen":"Sæt animationen på pause"),Ft.title=P?"Afspil":"Pause",Ft.innerHTML=`<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">${P?'<path d="M4 2.2v11.6L13.5 8z"/>':'<path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/>'}</svg>`};ce(!1),Ft.onclick=()=>{ce(!bt),Q=3};let Ut=8,Jt=s("button","tour");Jt.type="button";let Vt=!1,Qt=()=>{Jt.setAttribute("aria-pressed",Vt),Jt.setAttribute("aria-label",Vt?"Stop rundturen":"Start en rundtur til de tolv stop"),Jt.title=Vt?"Stop rundturen":"Rundtur til de tolv stop",Jt.innerHTML=`<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">${Vt?'<path d="M3.5 3.5h9v9h-9z"/>':'<path d="M4 2.2v11.6L13.5 8z"/>'}</svg><b>${Vt?"Stop":"Rundtur"}</b>`,i.classList.toggle("touring",Vt),n.setAttribute("aria-live",Vt?"off":"polite")},Ae=(P,Y)=>{if(!Vt)return;if(!Y||li.matches){Vt=!1,Qt(),n.querySelector(".tbar")?.remove(),l(null,!1,!0);return}l(Ye[P%Ye.length].k,!1,!0);let b=s("i","tbar");b.style.animationDuration=Ut+"s",b.addEventListener("animationend",()=>Ae(P+1,Y-1),{once:!0}),n.append(b)};o=()=>{Vt&&(Vt=!1,Qt(),n.querySelector(".tbar")?.remove())},Jt.onclick=()=>{if(Vt){o();return}Vt=!0,Qt(),Ae(a?Ye.findIndex(P=>P.k===a)+1:0,Ye.length)},Qt(),li.matches||pt.insertBefore(Jt,Ft),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});let he=[5.5,2.4],_e=new G,ee=0,st=0,Ct=0,It=0;i.addEventListener("pointermove",P=>{if(P.pointerType!=="mouse"||li.matches)return;let Y=t.getBoundingClientRect();Ct=-Math.max(-1,Math.min(1,(P.clientX-Y.left)/Y.width*2-1))*he[0],It=Math.max(-1,Math.min(1,(P.clientY-Y.top)/Y.height*2-1))*he[1],Q=Math.max(Q,2)},{passive:!0}),i.addEventListener("pointerleave",()=>{Ct=It=0,Q=Math.max(Q,2)});let Pt=new G,se=()=>{let P=innerWidth>1e3?84:16;for(let Y of vt){Pt.copy(Y.p).project(p);let b=(Pt.x*.5+.5)*R,X=(-Pt.y*.5+.5)*S,H=b<16||b>R-16||X<P||X>S-16;Y.b.style.translate=`${b.toFixed(1)}px ${X.toFixed(1)}px`,Y.b.classList.toggle("on",Y.k===a),Y.b.style.visibility=H||Y.k===a?"hidden":""}},F=P=>{let Y=Math.min(.05,(P-$)/1e3);$=P;let b=!1;if(M){let Bt=Math.min(1,(P-M.t0)/M.ms),ut=b0(Bt);u.t.lerpVectors(M.s.t,M.e.t,ut),u.d=Math.exp(Math.log(M.s.d)*(1-ut)+Math.log(M.e.d)*ut),u.az=M.s.az+(M.e.az-M.s.az)*ut,u.el=M.s.el+(M.e.el-M.s.el)*ut,_(),Bt>=1&&(M=null,k=!Xt,x=[]),b=!0}else D.enabled&&D.update()&&(b=!0);let X=Math.min(4,u.d*.57);p.near!==X&&(p.near=X,p.updateProjectionMatrix());let H=li.matches?1:Math.min(1,Y*4.2);Math.abs(T-U)>.002?(T+=(U-T)*H,b=!0):T=U,Math.abs(O-J)>.002?(O+=(J-O)*H,b=!0):O=J,Math.abs(L-C)>.002?(L+=(C-L)*H,b=!0):L=C;let ct=a||W||M||p.userData.presenting,ot=ct?0:bt?ee:Ct,ht=ct?0:bt?st:It,yt=Math.min(1,Y*3.4);Math.abs(ee-ot)>.004||Math.abs(st-ht)>.004?(ee+=(ot-ee)*yt,st+=(ht-st)*yt,b=!0):(ee=ot,st=ht);let kt=ee!==0||st!==0,tt=D.target;if(kt){_e.copy(p.position);let Bt=p.position.sub(tt),ut=Bt.length(),Kt=Math.min(86*qe,Math.max(6*qe,Math.asin(Bt.z/ut)+st*qe)),ge=Math.atan2(Bt.x,-Bt.y)+ee*qe;p.position.set(Math.sin(ge)*Math.cos(Kt),-Math.cos(ge)*Math.cos(Kt),Math.sin(Kt)).multiplyScalar(ut).add(tt),p.lookAt(tt)}m.uHi.value=T,m.uFl.value=O,m.uMix.value=L;let _t=p.position;return m.uAz.value=(Math.atan2(_t.x-tt.x,-(_t.y-tt.y))+bi.az*qe)/2,!li.matches&&!bt&&(m.uT.value+=Y,y.turn(Y)),y.shadow(),y.near(u.d),it(()=>c.render(y.scene,p)),p.userData.presenting||se(),kt&&(p.position.copy(_e),p.lookAt(tt)),b},qt=c.getContext(),Xt=/swiftshader|llvmpipe|software|basic render/i.test(qt.getParameter(qt.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||qt.RENDERER)),Dt=qt.getExtension("EXT_disjoint_timer_query_webgl2"),lt=()=>{if(m.uQ.value)m.uQ.value=0;else if(w>1)w=Math.max(1,w-.5),K();else return!1;return Q=2,!0},Lt=Xt?null:[],wt=0,Nt=performance.now(),E=null,x=[],k=!Xt,it=P=>{if(E&&qt.getQueryParameter(E,qt.QUERY_RESULT_AVAILABLE)){let Y=qt.getQueryParameter(E,qt.QUERY_RESULT)/1e6;if(qt.getParameter(Dt.GPU_DISJOINT_EXT)||x.push(Y),qt.deleteQuery(E),E=null,x.length>8){let b=x.sort((X,H)=>X-H)[4];x=[],k=b>10.5&&lt()}}if(!Dt||!k||E||wt<12){P();return}E=qt.createQuery(),qt.beginQuery(Dt.TIME_ELAPSED_EXT,E),P(),qt.endQuery(Dt.TIME_ELAPSED_EXT)},j=P=>{if(!et||document.hidden){at=0;return}if(at=requestAnimationFrame(j),wt++,!(!W&&!M&&Q<=0&&(li.matches||bt||wt%2))&&(F(P)?Q=2:Q--,Lt&&(wt>30||P-Nt>1200)&&(Lt.push(P),Lt.length>(Lt[1]-Lt[0]>150?5:40)))){let Y=Lt.slice(1).map((H,ct)=>H-Lt[ct]).sort((H,ct)=>H-ct),b=Y[Y.length>>1],X=b>40&&lt();if(Lt=X?[]:null,b>150){for(;lt(););(!X||b>250)&&!bt&&(ce(!0),Lt=null)}}},at=0,rt=()=>{et&&!document.hidden&&!at&&($=performance.now(),wt||(Nt=$),at=requestAnimationFrame(j))};new IntersectionObserver(P=>{et=P[P.length-1].isIntersecting,et||o(),rt()},{rootMargin:"80px"}).observe(t),document.addEventListener("visibilitychange",rt);let q=()=>{C=Ol()?1:0,Q=3,rt()};if(addEventListener("themechange",q),uu.addEventListener("change",q),A.addEventListener("webglcontextlost",P=>{P.preventDefault(),i.classList.remove("live")}),A.addEventListener("webglcontextrestored",()=>{y.again(),E=null,i.classList.add("live"),Q=3,rt()}),t.append(A,ft,pt),_(),K(),new ResizeObserver(()=>{K(),rt()}).observe(t),r={go:P=>{Rt(P),rt()}},a&&r.go(a),Xt){for(;lt(););ce(!0)}return await y.ready(),F(performance.now()),i.classList.add("live"),rt(),{show:l,cam:p,ctl:D,at:u,U:m,renderer:c,place:_,readCam:gt,draw:F,size:K,VIEWS:lu,HOME:bi,present:(P,Y)=>{p.userData.presenting=P!=null,C=Y==null?Ol()?1:0:Number(Y),P&&(M=null,ee=st=Ct=It=0,T=U=O=J=0,u.t.fromArray(P),u.d=P[3],u.az=P[4],u.el=P[5],_()),Q=3,rt()}}}export{Cv as mountPlant};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/* made by a program from /assets/js/plant.js, sha256 e37147cb5de6fc9b */
