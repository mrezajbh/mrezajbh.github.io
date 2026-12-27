var Ju=0,eh=1,Qu=2;var _a=1,ju=2,Lr=3,As=0,Dn=1,gn=2,Xs=0,Nr=1,nh=2,ih=3,sh=4,al=5;var qs=100,tf=101,ef=102,nf=103,sf=104,rf=200,ol=201,af=202,of=203,rh=204,ya=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,Ao=0,Eo=1,Ro=2,Ar=3,Co=4,Po=5,Io=6,Lo=7,ah=0,xf=1,vf=2,Ni=0,oh=1,lh=2,ch=3,hh=4,uh=5,fh=6,dh=7;var ph=300,Ys=301,Dr=302,ll=303,cl=304,Vs=1e3,Ri=1001,No=1002,nn=1003,_f=1004;var Ma=1005;var Xe=1006,hl=1007;var ei=1008;var sn=1009,mh=1010,gh=1011,Es=1012,ul=1013,_i=1014,Kn=1015,yi=1016,fl=1017,dl=1018,Ks=1020,xh=35902,vh=35899,_h=1021,yh=1022,Un=1023,Ki=1026,Ji=1027,Fn=1028,pl=1029,Mi=1030,ml=1031;var gl=1033,Sa=33776,ba=33777,wa=33778,Ta=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37488,Tl=37489,Aa=37490,Al=37491,El=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Nl=37814,Dl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Gl=36492,Vl=36494,Hl=36495,Wl=36283,Xl=36284,Ea=36285,ql=36286;var na=2300,Do=2301,wo=2302,$c=2303,Zc=2400,Jc=2401,Qc=2402;var yf=3200;var Mh=0,Mf=1,$n="",Xn="srgb",Hs="srgb-linear",ia="linear",Ne="srgb";var To=7680;var Sf=519,bf=512,wf=513,Tf=514,Ra=515,Af=516,Ef=517,Sh=518,bh=519,wh=35044,Ur=35048;var Di="300 es",Qn=2e3,sa=2001;function um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=ra("canvas");return i.style.display="block",i}var Tu={},Er=null;function aa(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Cf(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=Cf(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ea(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,se(...i))}function Pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[Ao]:Ao,[Ro]:Io,[Co]:Co,[Ar]:Po,[Eo]:Eo,[Io]:Ro,[Lo]:Lo,[Po]:Ar},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Uo=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function dm(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function Lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Df(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var ye=Ch,Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],p=r[a+0],x=r[a+1],y=r[a+2],f=r[a+3];if(g!==f||l!==p||c!==x||h!==y){let d=l*p+c*x+h*y+g*f;d<0&&(p=-p,x=-x,y=-y,f=-f,d=-d);let u=1-o;if(d<.9995){let M=Math.acos(d),O=Math.sin(M);u=Math.sin(u*M)/O,o=Math.sin(o*M)/O,l=l*u+p*o,c=c*u+x*o,h=h*u+y*o,g=g*u+f*o}else{l=l*u+p*o,c=c*u+x*o,h=h*u+y*o,g=g*u+f*o;let M=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=M,c*=M,h*=M,g*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],p=r[a+1],x=r[a+2],y=r[a+3];return t[e]=o*y+h*g+l*x-c*p,t[e+1]=l*y+h*p+c*g-o*x,t[e+2]=c*y+h*x+o*p-l*g,t[e+3]=h*y-o*g-l*p-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),p=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*g+c*x*y,this._y=c*x*g-p*h*y,this._z=c*h*y+p*x*g,this._w=c*h*g-p*x*y;break;case"YXZ":this._x=p*h*g+c*x*y,this._y=c*x*g-p*h*y,this._z=c*h*y-p*x*g,this._w=c*h*g+p*x*y;break;case"ZXY":this._x=p*h*g-c*x*y,this._y=c*x*g+p*h*y,this._z=c*h*y+p*x*g,this._w=c*h*g-p*x*y;break;case"ZYX":this._x=p*h*g-c*x*y,this._y=c*x*g+p*h*y,this._z=c*h*y-p*x*g,this._w=c*h*g+p*x*y;break;case"YZX":this._x=p*h*g+c*x*y,this._y=c*x*g+p*h*y,this._z=c*h*y-p*x*g,this._w=c*h*g-p*x*y;break;case"XZY":this._x=p*h*g-c*x*y,this._y=c*x*g-p*h*y,this._z=c*h*y+p*x*g,this._w=c*h*g+p*x*y;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],p=n+o+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var st=Ph,Cc=new st,Au=new Pi,Ih=class Ih{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],p=n[2],x=n[5],y=n[8],f=s[0],d=s[3],u=s[6],M=s[1],O=s[4],L=s[7],U=s[2],P=s[5],m=s[8];return r[0]=a*f+o*M+l*U,r[3]=a*d+o*O+l*P,r[6]=a*u+o*L+l*m,r[1]=c*f+h*M+g*U,r[4]=c*d+h*O+g*P,r[7]=c*u+h*L+g*m,r[2]=p*f+x*M+y*U,r[5]=p*d+x*O+y*P,r[8]=p*u+x*L+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,p=o*l-h*r,x=c*r-a*l,y=e*g+n*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/y;return t[0]=g*f,t[1]=(s*c-h*n)*f,t[2]=(o*n-s*a)*f,t[3]=p*f,t[4]=(h*e-s*l)*f,t[5]=(s*r-o*e)*f,t[6]=x*f,t[7]=(n*l-c*e)*f,t[8]=(a*e-n*r)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var ue=Ih,Pc=new ue,Eu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Eu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Eu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Ae=pm();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=ra("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var gm=0,Lc=new st,An=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Xe,a=ei,o=Un,l=sn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$s(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ph;An.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],g=l[8],p=l[1],x=l[5],y=l[9],f=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(g-f)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(g+f)<.1&&Math.abs(y+d)<.1&&Math.abs(c+x+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,L=(x+1)/2,U=(u+1)/2,P=(h+p)/4,m=(g+f)/4,_=(y+d)/4;return O>L&&O>U?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=P/n,r=m/n):L>U?L<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),n=P/s,r=_/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=m/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-y)*(d-y)+(g-f)*(g-f)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(d-y)/M,this.y=(g-f)/M,this.z=(p-h)/M,this.w=Math.acos((c+x+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var pe=Lh,Oo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,a,o,l,c,h,g,p,x,y,f,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,g,p,x,y,f,d)}set(t,e,n,s,r,a,o,l,c,h,g,p,x,y,f,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=g,u[14]=p,u[3]=x,u[7]=y,u[11]=f,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=a*h,x=a*g,y=o*h,f=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=x+y*c,e[5]=p-f*c,e[9]=-o*l,e[2]=f-p*c,e[6]=y+x*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,x=l*g,y=c*h,f=c*g;e[0]=p+f*o,e[4]=y*o-x,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=x*o-y,e[6]=f+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,x=l*g,y=c*h,f=c*g;e[0]=p-f*o,e[4]=-a*g,e[8]=y+x*o,e[1]=x+y*o,e[5]=a*h,e[9]=f-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,x=a*g,y=o*h,f=o*g;e[0]=l*h,e[4]=y*c-x,e[8]=p*c+f,e[1]=l*g,e[5]=f*c+p,e[9]=x*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,x=a*c,y=o*l,f=o*c;e[0]=l*h,e[4]=f-p*g,e[8]=y*g+x,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=x*g+y,e[10]=p-f*g}else if(t.order==="XZY"){let p=a*l,x=a*c,y=o*l,f=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=p*g+f,e[5]=a*h,e[9]=x*g-y,e[2]=y*g-x,e[6]=o*h,e[10]=f*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,vm)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ds.crossVectors(n,Hn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ds.crossVectors(n,Hn)),ds.normalize(),eo.crossVectors(Hn,ds),s[0]=ds.x,s[4]=eo.x,s[8]=Hn.x,s[1]=ds.y,s[5]=eo.y,s[9]=Hn.y,s[2]=ds.z,s[6]=eo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],p=n[9],x=n[13],y=n[2],f=n[6],d=n[10],u=n[14],M=n[3],O=n[7],L=n[11],U=n[15],P=s[0],m=s[4],_=s[8],b=s[12],I=s[1],S=s[5],R=s[9],N=s[13],w=s[2],B=s[6],V=s[10],Y=s[14],nt=s[3],K=s[7],J=s[11],ot=s[15];return r[0]=a*P+o*I+l*w+c*nt,r[4]=a*m+o*S+l*B+c*K,r[8]=a*_+o*R+l*V+c*J,r[12]=a*b+o*N+l*Y+c*ot,r[1]=h*P+g*I+p*w+x*nt,r[5]=h*m+g*S+p*B+x*K,r[9]=h*_+g*R+p*V+x*J,r[13]=h*b+g*N+p*Y+x*ot,r[2]=y*P+f*I+d*w+u*nt,r[6]=y*m+f*S+d*B+u*K,r[10]=y*_+f*R+d*V+u*J,r[14]=y*b+f*N+d*Y+u*ot,r[3]=M*P+O*I+L*w+U*nt,r[7]=M*m+O*S+L*B+U*K,r[11]=M*_+O*R+L*V+U*J,r[15]=M*b+O*N+L*Y+U*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],p=t[10],x=t[14],y=t[3],f=t[7],d=t[11],u=t[15],M=l*x-c*p,O=o*x-c*g,L=o*p-l*g,U=a*x-c*h,P=a*p-l*h,m=a*g-o*h;return e*(f*M-d*O+u*L)-n*(y*M-d*U+u*P)+s*(y*O-f*U+u*m)-r*(y*L-f*P+d*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],p=t[10],x=t[11],y=t[12],f=t[13],d=t[14],u=t[15],M=e*o-n*a,O=e*l-s*a,L=e*c-r*a,U=n*l-s*o,P=n*c-r*o,m=s*c-r*l,_=h*f-g*y,b=h*d-p*y,I=h*u-x*y,S=g*d-p*f,R=g*u-x*f,N=p*u-x*d,w=M*N-O*R+L*S+U*I-P*b+m*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/w;return t[0]=(o*N-l*R+c*S)*B,t[1]=(s*R-n*N-r*S)*B,t[2]=(f*m-d*P+u*U)*B,t[3]=(p*P-g*m-x*U)*B,t[4]=(l*I-a*N-c*b)*B,t[5]=(e*N-s*I+r*b)*B,t[6]=(d*L-y*m-u*O)*B,t[7]=(h*m-p*L+x*O)*B,t[8]=(a*R-o*I+c*_)*B,t[9]=(n*I-e*R-r*_)*B,t[10]=(y*P-f*L+u*M)*B,t[11]=(g*L-h*P-x*M)*B,t[12]=(o*b-a*S-l*_)*B,t[13]=(e*S-n*b+s*_)*B,t[14]=(f*O-y*U-d*M)*B,t[15]=(h*U-g*O+p*M)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,g=o+o,p=r*c,x=r*h,y=r*g,f=a*h,d=a*g,u=o*g,M=l*c,O=l*h,L=l*g,U=n.x,P=n.y,m=n.z;return s[0]=(1-(f+u))*U,s[1]=(x+L)*U,s[2]=(y-O)*U,s[3]=0,s[4]=(x-L)*P,s[5]=(1-(p+u))*P,s[6]=(d+M)*P,s[7]=0,s[8]=(y+O)*m,s[9]=(d-M)*m,s[10]=(1-(p+f))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,g=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=g,fi.elements[9]*=g,fi.elements[10]*=g,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2*r/(e-t),g=2*r/(n-s),p=(e+t)/(e-t),x=(n+s)/(n-s),y,f;if(l)y=r/(a-r),f=a*r/(a-r);else if(o===Qn)y=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===sa)y=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-s),p=-(e+t)/(e-t),x=-(n+s)/(n-s),y,f;if(l)y=1/(a-r),f=a/(a-r);else if(o===Qn)y=-2/(a-r),f=-(a+r)/(a-r);else if(o===sa)y=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var De=rl,dr=new st,fi=new De,xm=new st(0,0,0),vm=new st(1,1,1),ds=new st,eo=new st,Hn=new st,Cu=new De,Pu=new Pi,_s=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,Iu=new st,pr=new Pi,Vi=new De,no=new st,Zr=new st,ym=new st,Mm=new Pi,Lu=new st(1,0,0),Nu=new st(0,1,0),Du=new st(0,0,1),Uu={type:"added"},Sm={type:"removed"},mr={type:"childadded",child:null},Nc={type:"childremoved",child:null},qn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new _s,n=new Pi,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ue}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Zr,no,this.up):Vi.lookAt(no,Zr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Vi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),mr.child=t,this.dispatchEvent(mr),mr.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),p=a(t.skeletons),x=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new st(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gs=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let f of t.hand.values()){let d=e.getJointPose(f,n),u=this._getHandJoint(c,f);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=h.position.distanceTo(g.position),x=.02,y=.005;c.inputState.pinching&&p>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},io={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=dm(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Ae.workingToColorSpace(Tn.copy(this),t),Math.round(Re(Tn.r*255,0,255))*65536+Math.round(Re(Tn.g*255,0,255))*256+Math.round(Re(Tn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Xn){Ae.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(io);let n=Rc(ps.h,io.h,e),s=Rc(ps.s,io.s,e),r=Rc(ps.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ce;Ce.NAMES=Uf;var gi=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new st,Hi=new st,Uc=new st,Wi=new st,gr=new st,xr=new st,Fu=new st,Fc=new st,Oc=new st,Bc=new st,zc=new pe,kc=new pe,Gc=new pe,vs=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Hi.subVectors(n,e),Uc.subVectors(t,e);let a=di.dot(di),o=di.dot(Hi),l=di.dot(Uc),c=Hi.dot(Hi),h=Hi.dot(Uc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,x=(c*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Hi.subVectors(t,e),di.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),Fc.subVectors(t,n);let l=gr.dot(Fc),c=xr.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let h=gr.dot(Oc),g=xr.dot(Oc);if(h>=0&&g<=h)return e.copy(s);let p=l*g-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gr,a);Bc.subVectors(t,r);let x=gr.dot(Bc),y=xr.dot(Bc);if(y>=0&&x<=y)return e.copy(r);let f=x*c-l*y;if(f<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(xr,o);let d=h*y-x*g;if(d<=0&&g-h>=0&&x-y>=0)return Fu.subVectors(r,s),o=(g-h)/(g-h+(x-y)),e.copy(s).addScaledVector(Fu,o);let u=1/(d+f+p);return a=f*u,o=p*u,e.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),ro.subVectors(this.max,Jr),vr.subVectors(t.a,Jr),_r.subVectors(t.b,Jr),yr.subVectors(t.c,Jr),ms.subVectors(_r,vr),gs.subVectors(yr,_r),Os.subVectors(vr,yr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return!Vc(e,vr,_r,yr,ro)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,vr,_r,yr,ro))?!1:(ao.crossVectors(ms,gs),e=[ao.x,ao.y,ao.z],Vc(e,vr,_r,yr,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new st,new st,new st,new st,new st,new st,new st,new st],pi=new st,so=new ys,vr=new st,_r=new st,yr=new st,ms=new st,gs=new st,Os=new st,Jr=new st,ro=new st,ao=new st,Bs=new st;function Vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new st,oo=new ye,wm=0,be=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.array)}};var ca=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gn=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tm=new ys,Qr=new st,Hc=new st,$i=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Hc)),this.expandByPoint(Qr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Am=0,Jn=new De,Wc=new qn,Mr=new st,Wn=new ys,jr=new ys,yn=new st,cn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Wn.min,jr.min),Wn.expandByPoint(yn),yn.addVectors(Wn.max,jr.max),Wn.expandByPoint(yn)):(Wn.expandByPoint(jr.min),Wn.expandByPoint(jr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),yn.add(Mr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new st,l[b]=new st;let h=new st,g=new st,p=new st,x=new ye,y=new ye,f=new ye,d=new st,u=new st;function M(b,I,S){c[b]=c[I]=c[S]=1,h.fromBufferAttribute(n,b),g.fromBufferAttribute(n,I),p.fromBufferAttribute(n,S),x.fromBufferAttribute(r,b),y.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.sub(h),p.sub(h),y.sub(x),f.sub(x);let R=1/(y.x*f.y-f.x*y.y);isFinite(R)&&(d.copy(g).multiplyScalar(f.y).addScaledVector(p,-y.y).multiplyScalar(R),u.copy(p).multiplyScalar(y.x).addScaledVector(g,-f.x).multiplyScalar(R),o[b].add(d),o[I].add(d),o[S].add(d),l[b].add(u),l[I].add(u),l[S].add(u))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let b=0,I=O.length;b<I;++b){let S=O[b],R=S.start,N=S.count;for(let w=R,B=R+N;w<B;w+=3)M(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let L=new st,U=new st,P=new st,m=new st;function _(b){P.fromBufferAttribute(s,b),m.copy(P);let I=o[b];L.copy(I),L.sub(P.multiplyScalar(P.dot(I))).normalize(),U.crossVectors(m,I);let R=U.dot(l[b])<0?-1:1;a.setXYZW(b,L.x,L.y,L.z,R)}for(let b=0,I=n.count;b<I;++b)c[b]&&_(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new st,r=new st,a=new st,o=new st,l=new st,c=new st,h=new st,g=new st;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),f=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,f),a.fromBufferAttribute(e,d),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,p=new c.constructor(l.length*h),x=0,y=0;for(let f=0,d=l.length;f<d;f++){o.isInterleavedBufferAttribute?x=l[f]*o.data.stride+o.offset:x=l[f]*h;for(let u=0;u<h;u++)p[y++]=c[x++]}return new be(p,h,g)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let p=c[h],x=t(p,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,p=c.length;g<p;g++){let x=c[g];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],g=r[c];for(let p=0,x=g.length;p<x;p++)h.push(g[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new st,jn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.data.array)}},Xc=new st,Em=new st,Rm=new ue,mi=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xc.subVectors(n,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rm.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cm=0,Ms=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Nr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ya,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new st,qc=new st,lo=new st,co=new st,ua=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),g,p,x,y;if(h>0)if(g=a*l-o,p=a*o-l,y=r*h,g>=0)if(p>=-y)if(p<=y){let f=1/h;g*=f,p*=f,x=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=r,g=Math.max(0,-(a*p+o)),x=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(a*p+o)),x=-g*g+p*(p+2*l)+c;else p<=-y?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+p*(p+2*l)+c):p<=y?(g=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+p*(p+2*l)+c);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),x=-g*g+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(qc).addScaledVector(lo,p),x}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,p=t.y-a.y,x=t.z-a.z,y=e.x-a.x,f=e.y-a.y,d=e.z-a.z,u=n.x-a.x,M=n.y-a.y,O=n.z-a.z,L=Math.abs(l),U=Math.abs(c),P=Math.abs(h),m,_,b,I,S,R,N,w,B,V,Y,nt;if(L>=U&&L>=P?(b=l,R=g,B=y,nt=u,l>=0?(m=c,_=h,I=p,S=x,N=f,w=d,V=M,Y=O):(m=h,_=c,I=x,S=p,N=d,w=f,V=O,Y=M)):U>=P?(b=c,R=p,B=f,nt=M,c>=0?(m=h,_=l,I=x,S=g,N=d,w=y,V=O,Y=u):(m=l,_=h,I=g,S=x,N=y,w=d,V=u,Y=O)):(b=h,R=x,B=d,nt=O,h>=0?(m=l,_=c,I=g,S=p,N=y,w=f,V=u,Y=M):(m=c,_=l,I=p,S=g,N=f,w=y,V=M,Y=u)),b===0)return null;let K=m/b,J=_/b,ot=1/b,Z=I-K*R,ht=S-J*R,Q=N-K*B,_t=w-J*B,Mt=V-K*nt,kt=Y-J*nt,dt=Mt*_t-kt*Q,Ut=Z*kt-ht*Mt,te=Q*ht-_t*Z;if(s){if(dt<0||Ut<0||te<0)return null}else if((dt<0||Ut<0||te<0)&&(dt>0||Ut>0||te>0))return null;let Ht=dt+Ut+te;if(Ht===0)return null;let ce=ot*(dt*R+Ut*B+te*nt);return(Ht>0?ce<0:ce>0)?null:this.at(ce/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zo=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new De,zs=new ua,ho=new $i,zu=new st,uo=new st,fo=new st,po=new st,Yc=new st,mo=new st,ku=new st,go=new st,dn=class extends qn{constructor(t=new cn,e=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],g=r[l];h!==0&&(Yc.fromBufferAttribute(g,t),a?mo.addScaledVector(Yc,h):mo.addScaledVector(Yc.sub(e),h))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ho,zu)===null||zs.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,f=p.length;y<f;y++){let d=p[y],u=a[d.materialIndex],M=Math.max(d.start,x.start),O=Math.min(o.count,Math.min(d.start+d.count,x.start+x.count));for(let L=M,U=O;L<U;L+=3){let P=o.getX(L),m=o.getX(L+1),_=o.getX(L+2);s=xo(this,u,t,n,c,h,g,P,m,_),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),f=Math.min(o.count,x.start+x.count);for(let d=y,u=f;d<u;d+=3){let M=o.getX(d),O=o.getX(d+1),L=o.getX(d+2);s=xo(this,a,t,n,c,h,g,M,O,L),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,f=p.length;y<f;y++){let d=p[y],u=a[d.materialIndex],M=Math.max(d.start,x.start),O=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let L=M,U=O;L<U;L+=3){let P=L,m=L+1,_=L+2;s=xo(this,u,t,n,c,h,g,P,m,_),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),f=Math.min(l.count,x.start+x.count);for(let d=y,u=f;d<u;d+=3){let M=d,O=d+1,L=d+2;s=xo(this,a,t,n,c,h,g,M,O,L),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Pm(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===As,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,uo),i.getVertexPosition(l,fo),i.getVertexPosition(c,po);let h=Pm(i,t,e,n,uo,fo,po,ku);if(h){let g=new st;vs.getBarycoord(ku,uo,fo,po,g),s&&(h.uv=vs.getInterpolatedAttribute(s,o,l,c,g,new ye)),r&&(h.uv1=vs.getInterpolatedAttribute(r,o,l,c,g,new ye)),a&&(h.normal=vs.getInterpolatedAttribute(a,o,l,c,g,new st),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new st,materialIndex:0};vs.getNormal(uo,fo,po,p.normal),h.face=p,h.barycoord=g}return h}var ti=class extends An{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,g,p){super(null,a,o,l,c,h,s,r,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ks=new $i,Im=new ye(.5,.5),vo=new st,Ws=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],p=r[6],x=r[7],y=r[8],f=r[9],d=r[10],u=r[11],M=r[12],O=r[13],L=r[14],U=r[15];if(s[0].setComponents(c-a,x-h,u-y,U-M).normalize(),s[1].setComponents(c+a,x+h,u+y,U+M).normalize(),s[2].setComponents(c+o,x+g,u+f,U+O).normalize(),s[3].setComponents(c-o,x-g,u-f,U-O).normalize(),n)s[4].setComponents(l,p,d,L).normalize(),s[5].setComponents(c-l,x-p,u-d,U-L).normalize();else if(s[4].setComponents(c-l,x-p,u-d,U-L).normalize(),e===Qn)s[5].setComponents(c+l,x+p,u+d,U+L).normalize();else if(e===sa)s[5].setComponents(l,p,d,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Im.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new De,ko=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Go=class extends Ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vo=new st,Ho=new st,Vu=new De,ta=new ua,_o=new $i,Kc=new st,Hu=new st,Wo=class extends qn{constructor(t=new cn,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Ho.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Ho);t.setAttribute("lineDistance",new Gn(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Vu.copy(s).invert(),ta.copy(t.ray).applyMatrix4(Vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let f=x,d=y-1;f<d;f+=c){let u=h.getX(f),M=h.getX(f+1),O=yo(this,t,ta,l,u,M,f);O&&e.push(O)}if(this.isLineLoop){let f=h.getX(y-1),d=h.getX(x),u=yo(this,t,ta,l,f,d,y-1);u&&e.push(u)}}else{let x=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let f=x,d=y-1;f<d;f+=c){let u=yo(this,t,ta,l,f,f+1,f);u&&e.push(u)}if(this.isLineLoop){let f=yo(this,t,ta,l,y-1,x,y-1);f&&e.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Ho.fromBufferAttribute(o,r),e.distanceSqToSegment(Vo,Ho,Kc,Hu)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kc);if(!(c<t.near||c>t.far))return{distance:c,point:Hu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wu=new st,Xu=new st,fa=class extends Wo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),Xu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo(Xu);t.setAttribute("lineDistance",new Gn(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var da=class extends An{constructor(t=[],e=Ys,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xi=class extends An{constructor(t,e,n=_i,s,r,a,o=nn,l=nn,c,h=Ki,g=1){if(h!==Ki&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends xi{constructor(t,e=_i,n=Ys,s,r,a=nn,o=nn,l,c=Ki){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pr=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],p=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(h,3)),this.setAttribute("uv",new Gn(g,2));function y(f,d,u,M,O,L,U,P,m,_,b){let I=L/m,S=U/_,R=L/2,N=U/2,w=P/2,B=m+1,V=_+1,Y=0,nt=0,K=new st;for(let J=0;J<V;J++){let ot=J*S-N;for(let Z=0;Z<B;Z++){let ht=Z*I-R;K[f]=ht*M,K[d]=ot*O,K[u]=w,c.push(K.x,K.y,K.z),K[f]=0,K[d]=0,K[u]=P>0?1:-1,h.push(K.x,K.y,K.z),g.push(Z/m),g.push(1-J/_),Y+=1}}for(let J=0;J<_;J++)for(let ot=0;ot<m;ot++){let Z=p+ot+B*J,ht=p+ot+B*(J+1),Q=p+(ot+1)+B*(J+1),_t=p+(ot+1)+B*J;l.push(Z,ht,_t),l.push(ht,Q,_t),nt+=6}o.addGroup(x,nt,b),x+=nt,p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ga=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=t/o,p=e/l,x=[],y=[],f=[],d=[];for(let u=0;u<h;u++){let M=u*p-a;for(let O=0;O<c;O++){let L=O*g-r;y.push(L,-M,0),f.push(0,0,1),d.push(O/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){let O=M+c*u,L=M+c*(u+1),U=M+1+c*(u+1),P=M+1+c*u;x.push(O,L,P),x.push(L,U,P)}this.setIndex(x),this.setAttribute("position",new Gn(y,3)),this.setAttribute("normal",new Gn(f,3)),this.setAttribute("uv",new Gn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Ff={clone:Zs,merge:En},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vi=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xo=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),f=y*y,d=f*y,u=-p*d+2*p*f-p*y,M=(1+p)*d+(-1.5-2*p)*f+(-.5+p)*y+1,O=(-1-x)*d+(1.5+x)*f+.5*y,L=x*d-x*f;for(let U=0;U!==o;++U)r[U]=u*a[h+U]+M*a[c+U]+O*a[l+U]+L*a[g+U];return r}},Ko=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),g=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*h;return r}},$o=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let y=(n-e)/(s-e),f=1-y;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*y;return r}let p=o*2,x=t-1;for(let y=0;y!==o;++y){let f=a[c+y],d=a[l+y],u=x*p+y*2,M=g[u],O=g[u+1],L=t*p+y*2,U=h[L],P=h[L+1],m=Fm(n,e,M,U,s);r[y]=Of(m,f,O,P,d)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case $c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,p=g-n,x=g+n;for(let y=0;y!==n;++y){let f=e[g+y];if(f!==e[p+y]||f!==e[x+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,p=a*n;for(let x=0;x!==n;++x)e[p+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Do;var ws=class extends Yn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=na;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var Qo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var jo=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=na;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,p=c.length;g<p;g+=2){let x=c[g],y=c[g+1];if(x.global&&(x.lastIndex=0),x.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=new st,bo=new Pi,Ei=new st,va=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(So,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new st,$u=new ye,Zu=new ye,Nn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Zu),e.subVectors(Zu,$u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var il=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zi=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var br=-90,wr=1,Ir=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(br,wr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(br,wr,t,e);r.layers=this.layers,this.add(r);let a=new Nn(br,wr,t,e);a.layers=this.layers,this.add(a);let o=new Nn(br,wr,t,e);o.layers=this.layers,this.add(o);let l=new Nn(br,wr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(br,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let f=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=f,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,p,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},sl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",Om=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",Bm="[^"+Ah.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),km=/(WCOD+)?/.source.replace("WCOD",Bm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Hm=new RegExp("^"+zm+km+Gm+Vm+"$"),Wm=["material","materials","bones","map"],jc=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=jc;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var th=Nh;function Rh(i,t,e,n){let s=Xm(n);switch(e){case _h:return i*t;case Fn:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Aa:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(i){switch(i){case sn:case mh:return{byteLength:1,components:1};case Es:case gh:case yi:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case _i:case ul:case Kn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ym(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,g=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let h=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,h);else{g.sort((x,y)=>x.start-y.start);let p=0;for(let x=1;x<g.length;x++){let y=g[p],f=g[x];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,g[p]=f)}g.length=p+1;for(let x=0,y=g.length;x<y;x++){let f=g[x];i.bufferSubData(c,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,y1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Km,alphahash_pars_fragment:$m,alphamap_fragment:Zm,alphamap_pars_fragment:Jm,alphatest_fragment:Qm,alphatest_pars_fragment:jm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:v0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:E0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:z0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:I0,fog_fragment:L0,fog_pars_fragment:N0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:K0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:j0,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:ag,morphcolor_vertex:og,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:Sg,premultiplied_alpha_fragment:bg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Ng,skinning_pars_vertex:Dg,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Hg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Kg,backgroundCube_vert:$g,backgroundCube_frag:Zg,cube_vert:Jg,cube_frag:Qg,depth_vert:jg,depth_frag:t1,distance_vert:e1,distance_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:a1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:v1,meshtoon_vert:_1,meshtoon_frag:y1,points_vert:M1,points_frag:S1,shadow_vert:b1,shadow_frag:w1,sprite_vert:T1,sprite_frag:A1},Gt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Fi={basic:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:En([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:En([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:En([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:En([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:En([Gt.points,Gt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:En([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:En([Gt.common,Gt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:En([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:En([Gt.sprite,Gt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:En([Gt.common,Gt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:En([Gt.lights,Gt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Kl={r:0,b:0,g:0},E1=new De,od=new ue;od.set(-1,0,0,0,1,0,0,0,1);function R1(i,t,e,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,g=0,p=null;function x(M){let O=M.isScene===!0?M.background:null;if(O&&O.isTexture){let L=M.backgroundBlurriness>0;O=t.get(O,L)}return O}function y(M){let O=!1,L=x(M);L===null?d(a,o):L&&L.isColor&&(d(L,1),O=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(M,O){let L=x(O);L&&L.isCubeTexture?(c===void 0&&(c=new dn(new Pr(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Zs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,P,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=L,c.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(O.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=Ae.getTransfer(L.colorSpace)!==Ne,(h!==L||g!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,g=L.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new dn(new ga(2,2),new Li({name:"BackgroundMaterial",uniforms:Zs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(L.colorSpace)!==Ne,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||g!==L.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,g=L.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,O){M.getRGB(Kl,Th(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,O,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,O=1){a.set(M),o=O,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,d(a,o)},render:y,addToRenderList:f,dispose:u}}function C1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(S,R,N,w,B){let V=!1,Y=g(S,w,N,R);r!==Y&&(r=Y,c(r.object)),V=x(S,w,N,B),V&&y(S,w,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,L(S,R,N,w),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function g(S,R,N,w){let B=w.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let Y=S.isInstancedMesh===!0?S.id:0,nt=V[Y];nt===void 0&&(nt={},V[Y]=nt);let K=nt[N.id];K===void 0&&(K={},nt[N.id]=K);let J=K[B];return J===void 0&&(J=p(l()),K[B]=J),J}function p(S){let R=[],N=[],w=[];for(let B=0;B<e;B++)R[B]=0,N[B]=0,w[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:w,object:S,attributes:{},index:null}}function x(S,R,N,w){let B=r.attributes,V=R.attributes,Y=0,nt=N.getAttributes();for(let K in nt)if(nt[K].location>=0){let ot=B[K],Z=V[K];if(Z===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),ot===void 0||ot.attribute!==Z||Z&&ot.data!==Z.data)return!0;Y++}return r.attributesNum!==Y||r.index!==w}function y(S,R,N,w){let B={},V=R.attributes,Y=0,nt=N.getAttributes();for(let K in nt)if(nt[K].location>=0){let ot=V[K];ot===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));let Z={};Z.attribute=ot,ot&&ot.data&&(Z.data=ot.data),B[K]=Z,Y++}r.attributes=B,r.attributesNum=Y,r.index=w}function f(){let S=r.newAttributes;for(let R=0,N=S.length;R<N;R++)S[R]=0}function d(S){u(S,0)}function u(S,R){let N=r.newAttributes,w=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,w[S]===0&&(i.enableVertexAttribArray(S),w[S]=1),B[S]!==R&&(i.vertexAttribDivisor(S,R),B[S]=R)}function M(){let S=r.newAttributes,R=r.enabledAttributes;for(let N=0,w=R.length;N<w;N++)R[N]!==S[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function O(S,R,N,w,B,V,Y){Y===!0?i.vertexAttribIPointer(S,R,N,B,V):i.vertexAttribPointer(S,R,N,w,B,V)}function L(S,R,N,w){f();let B=w.attributes,V=N.getAttributes(),Y=R.defaultAttributeValues;for(let nt in V){let K=V[nt];if(K.location>=0){let J=B[nt];if(J===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let ot=J.normalized,Z=J.itemSize,ht=t.get(J);if(ht===void 0)continue;let Q=ht.buffer,_t=ht.type,Mt=ht.bytesPerElement,kt=_t===i.INT||_t===i.UNSIGNED_INT||J.gpuType===ul;if(J.isInterleavedBufferAttribute){let dt=J.data,Ut=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,te=J.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ht=0;Ht<K.locationSize;Ht++)u(K.location+Ht,dt.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ht=0;Ht<K.locationSize;Ht++)d(K.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ht=0;Ht<K.locationSize;Ht++)O(K.location+Ht,Z/K.locationSize,_t,ot,Ut*Mt,(te+Z/K.locationSize*Ht)*Mt,kt)}else{if(J.isInstancedBufferAttribute){for(let dt=0;dt<K.locationSize;dt++)u(K.location+dt,J.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<K.locationSize;dt++)d(K.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let dt=0;dt<K.locationSize;dt++)O(K.location+dt,Z/K.locationSize,_t,ot,Z*Mt,Z/K.locationSize*dt*Mt,kt)}}else if(Y!==void 0){let ot=Y[nt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(K.location,ot);break;case 3:i.vertexAttrib3fv(K.location,ot);break;case 4:i.vertexAttrib4fv(K.location,ot);break;default:i.vertexAttrib1fv(K.location,ot)}}}}M()}function U(){b();for(let S in n){let R=n[S];for(let N in R){let w=R[N];for(let B in w){let V=w[B];for(let Y in V)h(V[Y].object),delete V[Y];delete w[B]}}delete n[S]}}function P(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let N in R){let w=R[N];for(let B in w){let V=w[B];for(let Y in V)h(V[Y].object),delete V[Y];delete w[B]}}delete n[S.id]}function m(S){for(let R in n){let N=n[R];for(let w in N){let B=N[w];if(B[S.id]===void 0)continue;let V=B[S.id];for(let Y in V)h(V[Y].object),delete V[Y];delete B[S.id]}}}function _(S){for(let R in n){let N=n[R],w=S.isInstancedMesh===!0?S.id:0,B=N[w];if(B!==void 0){for(let V in B){let Y=B[V];for(let nt in Y)h(Y[nt].object),delete Y[nt];delete B[V]}delete N[w],Object.keys(N).length===0&&delete n[R]}}}function b(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:I,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:f,enableAttribute:d,disableUnusedAttributes:M}}function P1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let _=m===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==sn&&m!==Kn&&!_&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:f,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:M,maxVaryings:O,maxFragmentUniforms:L,maxSamples:U,samples:P}}function L1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||n!==0||s;return s=p,n=g.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=h(g,p,0)},this.setState=function(g,p,x){let y=g.clippingPlanes,f=g.clipIntersection,d=g.clipShadows,u=i.get(g);if(!s||y===null||y.length===0||r&&!d)r?h(null):c();else{let M=r?0:n,O=M*4,L=u.clippingState||null;l.value=L,L=h(y,p,O,x);for(let U=0;U!==O;++U)L[U]=e[U];u.clippingState=L,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,p,x,y){let f=g!==null?g.length:0,d=null;if(f!==0){if(d=l.value,y!==!0||d===null){let u=x+f*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<u)&&(d=new Float32Array(u));for(let O=0,L=x;O!==f;++O,L+=4)a.copy(g[O]).applyMatrix4(M,o),a.normal.toArray(d,L),d[L+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,d}}var Ia=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new dn(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=Xe),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zf=256,N1=3,D1=20,ld=256,cd=16,U1=3,F1=new st,O1=new Ce,Zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new dn(new Pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=F1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,f=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(t.background=l.getClearColor(O1));let d=new Ir(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=y,t.background=f,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,Lf(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===Dr?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),n=Math.log2(t)-N1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function kf(i,t,e){return new Ia(i,{minFilter:ei,generateMipmaps:t,type:yi,colorSpace:Hs,depthBuffer:e})}function La(i,t,e){return new Li({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Dn,blending:Xs,depthTest:!1,depthWrite:!1})}function B1(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function z1(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function k1(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D1}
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
	`)}function G1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===ll||x===cl)if(t.has(p)){let y=t.get(p).texture;return o(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let f=new Ia(y.height);return f.fromEquirectangularTexture(i,p),t.set(p,f),p.addEventListener("dispose",c),o(f.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,y=x===ll||x===cl,f=x===Ys||x===Dr;if(y||f){let d=e.get(p),u=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new Zl(i)),d=y?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let M=p.image;return y&&M&&M.height>0||f&&M&&l(M)?(n===null&&(n=new Zl(i)),d=y?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,x){return x===ll?p.mapping=Ys:x===cl&&(p.mapping=Dr),p}function l(p){let x=0,y=6;for(let f=0;f<y;f++)p[f]!==void 0&&x++;return x===y}function c(p){let x=p.target;x.removeEventListener("dispose",c);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function h(p){let x=p.target;x.removeEventListener("dispose",h);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function V1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ea("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let d in y.attributes)t.remove(y.attributes[d]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let f=r.get(y);f&&(t.remove(f),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),e.memory.geometries++),f}function h(y){let f=y.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function g(y){let f=y.index,d=y.attributes.position,u=0;if(d===void 0)return;let M=f!==null?f.array.length:d.array.length/3-1,O=d.count>=65535?ha:ca,L=new O(Math.ceil(M/3)*6,1),U=L.array;if(f!==null){let m=f.array;u=f.version;for(let _=0,b=0;_<M;_+=3){let I=m[_+0],S=m[_+1],R=m[_+2];U[b++]=I,U[b++]=S,U[b++]=S,U[b++]=R,U[b++]=R,U[b++]=I}}else{u=d.version;for(let m=0,_=0;m<M;m+=3){let b=m+0,I=m+1,S=m+2;U[_++]=b,U[_++]=I,U[_++]=I,U[_++]=S,U[_++]=S,U[_++]=b}}L.version=u;let P=r.get(y);P&&t.remove(P),r.set(y,L)}function p(y){let f=r.get(y);if(f){let d=y.index;d!==null&&f.version<d.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let f=s[y].deref();f!==void 0&&l(f)}}return{get:c,update:h,getWireframeAttribute:p,dispose:x}}function W1(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,r,g*a),e.update(p,n,1)}function c(g,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,g*a,x),e.update(p,n,x))}function h(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,x);let f=0;for(let d=0;d<x;d++)f+=p[d];e.update(f,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q1(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==g){let b=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],O=0;x===!0&&(O=1),y===!0&&(O=2),f===!0&&(O=3);let L=o.attributes.position.count*O,U=1;L>t.maxTextureSize&&(U=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let P=new Float32Array(L*U*4*g),m=new oa(P,L,U,g);m.type=Kn,m.needsUpdate=!0;let _=O*4;for(let I=0;I<g;I++){let S=d[I],R=u[I],N=M[I],w=L*U*4*I;for(let B=0;B<S.count;B++){let V=B*_;x===!0&&(s.fromBufferAttribute(S,B),P[w+V+0]=s.x,P[w+V+1]=s.y,P[w+V+2]=s.z,P[w+V+3]=0),y===!0&&(s.fromBufferAttribute(R,B),P[w+V+4]=s.x,P[w+V+5]=s.y,P[w+V+6]=s.z,P[w+V+7]=0),f===!0&&(s.fromBufferAttribute(N,B),P[w+V+8]=s.x,P[w+V+9]=s.y,P[w+V+10]=s.z,P[w+V+11]=N.itemSize===4?s.w:1)}}p={count:g,texture:m,size:new ye(L,U)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let f=0;f<c.length;f++)x+=c[f];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Y1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,p=t.get(c,g);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K1={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function $1(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new cn;h.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gn([0,2,0,0,2,0],2));let g=new vi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new dn(h,g),x=new il(-1,1,1,-1,0,1),y=null,f=null,d=!1,u,M=null,O=[],L=!1;this.setSize=function(U,P){a.setSize(U,P),o!==null&&o.setSize(U,P),l!==null&&l.setSize(U,P);for(let m=0;m<O.length;m++){let _=O[m];_.setSize&&_.setSize(U,P)}},this.setEffects=function(U){O=U,L=O.length>0&&O[0].isRenderPass===!0;let P=a.width,m=a.height;O.length>0&&o===null&&(o=new Sn(P,m,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(P,m,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&O.some(b=>b.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new xi(P,m),r===!0&&(c.format=Ji,c.type=Ks)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let b=0;b<O.length;b++){let I=O[b];I.setSize&&I.setSize(P,m),_&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(U,P){if(d||U.toneMapping===Ni&&O.length===0)return!1;if(M=P,P!==null){let m=P.width,_=P.height;(a.width!==m||a.height!==_)&&this.setSize(m,_)}return L===!1&&U.setRenderTarget(a),u=U.toneMapping,U.toneMapping=Ni,!0},this.hasRenderPass=function(){return L},this.end=function(U,P){U.toneMapping=u,d=!0;let m=a,_=o;for(let b=0;b<O.length;b++){let I=O[b];I.enabled!==!1&&(I.render(U,_,m,P),I.needsSwap!==!1&&(m=_,_=_===o?l:o))}if(y!==U.outputColorSpace||f!==U.toneMapping){y=U.outputColorSpace,f=U.toneMapping,g.defines={},Ae.getTransfer(y)===Ne&&(g.defines.SRGB_TRANSFER="");let b=K1[f];b&&(g.defines[b]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=m.texture,U.setRenderTarget(M),U.render(p,x),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var hd=new An,ud=new xi(1,1),fd=new pa(1),dd=new oa,pd=new Bo,md=new da,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),vn(e,n)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),vn(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),vn(e,n)}}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(ud):r=hd,e.setTexture2D(t||r,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(fd):r=md,e.setTextureCube(t||r,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function mx(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return Q1;case 35666:return j1;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(i,t){i.uniform1fv(this.addr,t)}function xx(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function vx(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function _x(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function yx(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mx(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sx(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bx(i,t){i.uniform1iv(this.addr,t)}function wx(i,t){i.uniform2iv(this.addr,t)}function Tx(i,t){i.uniform3iv(this.addr,t)}function Ax(i,t){i.uniform4iv(this.addr,t)}function Ex(i,t){i.uniform1uiv(this.addr,t)}function Rx(i,t){i.uniform2uiv(this.addr,t)}function Cx(i,t){i.uniform3uiv(this.addr,t)}function Px(i,t){i.uniform4uiv(this.addr,t)}function Ix(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Lx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function Nx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(fd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function Ux(i){switch(i){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return _x;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Dx}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function Fx(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kf(e,c===void 0?new Fh(o,i,t):new Oh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Bh(o),Kf(e,g)),e=g}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ox=37297,Bx=0;function zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zf=new ue;function kx(i){Ae._getMatrix(Zf,Ae.workingColorSpace,i);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zx(i.getShaderSource(t),o)}else return r}function Gx(i,t){let e=kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vx={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[fh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function Hx(i,t){let e=Vx[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new st;function Wx(){Ae.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(Kx,$x)}function $x(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(Zx,Jx)}function Jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qx={[_a]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function jx(i){return Qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[Dr]:"ENVMAP_MODE_REFRACTION"};function ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[ah]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nv[i.combine]||"ENVMAP_BLENDING_NONE"}function sv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ev(e),g=iv(e),p=Xx(e),x=qx(r),y=s.createProgram(),f,d,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Pa).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(f=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),Wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=zh(a),a=Qf(a,e),a=jf(a,e),o=zh(o),o=Qf(o,e),o=jf(o,e),a=td(a),o=td(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",e.glslVersion===Di?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Di?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=u+f+a,O=u+d+o,L=$f(s,s.VERTEX_SHADER,M),U=$f(s,s.FRAGMENT_SHADER,O);s.attachShader(y,L),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(I){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(y)||"",R=s.getShaderInfoLog(L)||"",N=s.getShaderInfoLog(U)||"",w=S.trim(),B=R.trim(),V=N.trim(),Y=!0,nt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,U);else{let K=Jf(s,L,"vertex"),J=Jf(s,U,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+w+`
`+K+`
`+J)}else w!==""?se("WebGLProgram: Program Info Log:",w):(B===""||V==="")&&(nt=!1);nt&&(I.diagnostics={runnable:Y,programLog:w,vertexShader:{log:B,prefix:f},fragmentShader:{log:V,prefix:d}})}s.deleteShader(L),s.deleteShader(U),m=new Fr(s,y),_=Yx(s,y)}let m;this.getUniforms=function(){return m===void 0&&P(this),m};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Ox)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=U,this}var rv=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}};function av(i){return i===Mi||i===Aa||i===Ea}function ov(i,t,e,n,s,r){let a=new la,o=new kh,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,_,b,I,S,R){let N=I.fog,w=S.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Y=t.get(m.envMap||B,V),nt=p[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&se("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let J=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ot=J!==void 0?J.length:0,Z=0;w.morphAttributes.position!==void 0&&(Z=1),w.morphAttributes.normal!==void 0&&(Z=2),w.morphAttributes.color!==void 0&&(Z=3);let ht,Q,_t,Mt;if(nt){let Bt=Fi[nt];ht=Bt.vertexShader,Q=Bt.fragmentShader}else{ht=m.vertexShader,Q=m.fragmentShader;let Bt=o.getVertexShaderStage(m),Pe=o.getFragmentShaderStage(m);o.update(m,Bt,Pe),_t=Bt.id,Mt=Pe.id}let kt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ut=S.isInstancedMesh===!0,te=S.isBatchedMesh===!0,Ht=!!m.map,ce=!!m.matcap,Ue=!!Y,xe=Ue&&Y.isPMREMTexture===!0,pn=!!m.aoMap,rn=!!m.lightMap,bn=!!m.bumpMap&&m.wireframe===!1,qe=!!m.normalMap,Zn=!!m.displacementMap,hn=!!m.emissiveMap,Pn=!!m.metalnessMap,In=!!m.roughnessMap,On=m.anisotropy>0,j=m.clearcoat>0,Bn=m.diffuseRoughness>0,Yt=m.dispersion>0,Ie=m.retroreflectivity>0,Ot=m.iridescence>0,de=m.sheen>0,ee=m.transmission>0,oe=On&&!!m.anisotropyMap,z=j&&!!m.clearcoatMap,C=j&&!!m.clearcoatNormalMap,it=j&&!!m.clearcoatRoughnessMap,St=Bn&&!!m.diffuseRoughnessMap,vt=Ot&&!!m.iridescenceMap,It=Ot&&!!m.iridescenceThicknessMap,Dt=de&&!!m.sheenColorMap,pt=de&&!!m.sheenRoughnessMap,gt=!!m.specularMap,Rt=!!m.specularColorMap,X=!!m.specularIntensityMap,xt=ee&&!!m.transmissionMap,ct=ee&&!!m.thicknessMap,Pt=!!m.gradientMap,Et=!!m.alphaMap,Lt=m.alphaTest>0,Zt=!!m.alphaHash,ie=!!m.extensions,Tt=Ni;m.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let jt=xe?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,fe={shaderID:nt,shaderType:m.type,shaderName:m.name,vertexShader:ht,fragmentShader:Q,defines:m.defines,customVertexShaderID:_t,customFragmentShaderID:Mt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:te,batchingColor:te&&S._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&S.instanceColor!==null,instancingMorph:Ut&&S.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ht,matcap:ce,envMap:Ue,envMapMode:Ue&&Y.mapping,envMapPMREM:xe,envMapMaxLod:xe?jt.length-1:null,envMapSize:xe?jt[0].width:null,aoMap:pn,lightMap:rn,bumpMap:bn,normalMap:qe,displacementMap:Zn,emissiveMap:hn,normalMapObjectSpace:qe&&m.normalMapType===Mf,normalMapTangentSpace:qe&&m.normalMapType===Mh,packedNormalMap:qe&&m.normalMapType===Mh&&av(m.normalMap.format),metalnessMap:Pn,roughnessMap:In,anisotropy:On,anisotropyMap:oe,clearcoat:j,clearcoatMap:z,clearcoatNormalMap:C,clearcoatRoughnessMap:it,diffuseRoughness:Bn,diffuseRoughnessMap:St,dispersion:Yt,retroreflection:Ie,iridescence:Ot,iridescenceMap:vt,iridescenceThicknessMap:It,sheen:de,sheenColorMap:Dt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Rt,specularIntensityMap:X,transmission:ee,transmissionMap:xt,thicknessMap:ct,gradientMap:Pt,opaque:m.transparent===!1&&m.blending===Nr&&m.alphaToCoverage===!1,alphaMap:Et,alphaTest:Lt,alphaHash:Zt,combine:m.combine,mapUv:Ht&&x(m.map.channel),aoMapUv:pn&&x(m.aoMap.channel),lightMapUv:rn&&x(m.lightMap.channel),bumpMapUv:bn&&x(m.bumpMap.channel),normalMapUv:qe&&x(m.normalMap.channel),displacementMapUv:Zn&&x(m.displacementMap.channel),emissiveMapUv:hn&&x(m.emissiveMap.channel),metalnessMapUv:Pn&&x(m.metalnessMap.channel),roughnessMapUv:In&&x(m.roughnessMap.channel),anisotropyMapUv:oe&&x(m.anisotropyMap.channel),clearcoatMapUv:z&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(m.sheenRoughnessMap.channel),specularMapUv:gt&&x(m.specularMap.channel),specularColorMapUv:Rt&&x(m.specularColorMap.channel),specularIntensityMapUv:X&&x(m.specularIntensityMap.channel),transmissionMapUv:xt&&x(m.transmissionMap.channel),thicknessMapUv:ct&&x(m.thicknessMap.channel),alphaMapUv:Et&&x(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(qe||On),vertexNormals:!!w.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!w.attributes.uv&&(Ht||Et),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||w.attributes.normal===void 0&&qe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:dt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Z,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:R.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Ht&&m.map.isVideoTexture===!0&&Ae.getTransfer(m.map.colorSpace)===Ne,decodeVideoTextureEmissive:hn&&m.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(m.emissiveMap.colorSpace)===Ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===gn,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ie&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&m.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function f(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)_.push(b),_.push(m.defines[b]);return m.isRawShaderMaterial===!1&&(d(_,m),u(_,m),_.push(i.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()}function d(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function u(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let _=p[m.type],b;if(_){let I=Fi[_];b=Ff.clone(I.uniforms)}else b=m.uniforms;return b}function O(m,_){let b=h.get(_);return b!==void 0?++b.usedTimes:(b=new sv(i,_,m,s),c.push(b),h.set(_,b)),b}function L(m){if(--m.usedTimes===0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function U(m){o.remove(m)}function P(){o.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:M,acquireProgram:O,releaseProgram:L,releaseShaderCache:U,programs:c,dispose:P}}function lv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,y,f,d,u){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:x,material:y,materialVariant:a(p),groupOrder:f,renderOrder:p.renderOrder,z:d,group:u},i[t]=M):(M.id=p.id,M.object=p,M.geometry=x,M.material=y,M.materialVariant=a(p),M.groupOrder=f,M.renderOrder=p.renderOrder,M.z=d,M.group=u),t++,M}function l(p,x,y,f,d,u,M){M.reversedDepth===!0&&(d=-d);let O=o(p,x,y,f,d,u);y.transmission>0?n.push(O):y.transparent===!0?s.push(O):e.push(O)}function c(p,x,y,f,d,u){let M=o(p,x,y,f,d,u);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,x){e.length>1&&e.sort(p||cv),n.length>1&&n.sort(x||nd),s.length>1&&s.sort(x||nd)}function g(){for(let p=t,x=i.length;p<x;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new Ce};break;case"SpotLight":e={position:new st,direction:new st,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mv(i){let t=new uv,e=fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new st);let s=new st,r=new De,a=new De;function o(c){let h=0,g=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let x=0,y=0,f=0,d=0,u=0,M=0,O=0,L=0,U=0,P=0,m=0,_=0,b=0,I=0;c.sort(pv);for(let R=0,N=c.length;R<N;R++){let w=c[R],B=w.color,V=w.intensity,Y=w.distance,nt=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Mi?nt=w.shadow.map.texture:nt=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=B.r*V,g+=B.g*V,p+=B.b*V;else if(w.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(w.sh.coefficients[K],V);I++}else if(w.isSunLight){let K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let J=w.shadow,ot=e.get(w);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[y]=ot,n.sunShadowMap[y]=nt;let Z=J.getViewportCount();for(let ht=0;ht<Z;ht++)n.sunShadowMatrix[f+ht]=J.getMatrix(ht),n.sunShadowCascade[f+ht]=J._cascadeData[ht];f+=Z,y++}n.sun[x]=K,x++}else if(w.isDirectionalLight){let K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let J=w.shadow,ot=e.get(w);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,n.directionalShadow[d]=ot,n.directionalShadowMap[d]=nt,n.directionalShadowMatrix[d]=w.shadow.matrix,U++}n.directional[d]=K,d++}else if(w.isSpotLight){let K=t.get(w);K.position.setFromMatrixPosition(w.matrixWorld),K.color.copy(B).multiplyScalar(V),K.distance=Y,K.coneCos=Math.cos(w.angle),K.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),K.decay=w.decay,n.spot[M]=K;let J=w.shadow;if(w.map&&(n.spotLightMap[_]=w.map,_++,J.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[M]=J.matrix,w.castShadow){let ot=e.get(w);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,n.spotShadow[M]=ot,n.spotShadowMap[M]=nt,m++}M++}else if(w.isRectAreaLight){let K=t.get(w);K.color.copy(B).multiplyScalar(V),K.halfWidth.set(w.width*.5,0,0),K.halfHeight.set(0,w.height*.5,0),n.rectArea[O]=K,O++}else if(w.isPointLight){let K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),K.distance=w.distance,K.decay=w.decay,w.castShadow){let J=w.shadow,ot=e.get(w);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,ot.shadowCameraNear=J.camera.near,ot.shadowCameraFar=J.camera.far,n.pointShadow[u]=ot,n.pointShadowMap[u]=nt,n.pointShadowMatrix[u]=w.shadow.matrix,P++}n.point[u]=K,u++}else if(w.isHemisphereLight){let K=t.get(w);K.skyColor.copy(w.color).multiplyScalar(V),K.groundColor.copy(w.groundColor).multiplyScalar(V),n.hemi[L]=K,L++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=p;let S=n.hash;(S.sunLength!==x||S.directionalLength!==d||S.pointLength!==u||S.spotLength!==M||S.rectAreaLength!==O||S.hemiLength!==L||S.numSunShadows!==y||S.numDirectionalShadows!==U||S.numPointShadows!==P||S.numSpotShadows!==m||S.numSpotMaps!==_||S.numLightProbes!==I)&&(n.sun.length=x,n.directional.length=d,n.spot.length=M,n.rectArea.length=O,n.point.length=u,n.hemi.length=L,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,S.sunLength=x,S.directionalLength=d,S.pointLength=u,S.spotLength=M,S.rectAreaLength=O,S.hemiLength=L,S.numSunShadows=y,S.numDirectionalShadows=U,S.numPointShadows=P,S.numSpotShadows=m,S.numSpotMaps=_,S.numLightProbes=I,n.version=dv++)}function l(c,h){let g=0,p=0,x=0,y=0,f=0,d=0,u=h.matrixWorldInverse;for(let M=0,O=c.length;M<O;M++){let L=c[M];if(L.isSunLight){let U=n.sun[g];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(u),g++}else if(L.isDirectionalLight){let U=n.directional[p];U.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(u),p++}else if(L.isSpotLight){let U=n.spot[y];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(u),U.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(u),y++}else if(L.isRectAreaLight){let U=n.rectArea[f];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(u),a.identity(),r.copy(L.matrixWorld),r.premultiply(u),a.extractRotation(r),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),f++}else if(L.isPointLight){let U=n.point[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(u),x++}else if(L.isHemisphereLight){let U=n.hemi[d];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(u),d++}}}return{setup:o,setupView:l,state:n}}function sd(i){let t=new mv(i),e=[],n=[],s=[];function r(g){h.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sd(i),t.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,_v=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],yv=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],rd=new De,Ca=new st,Uh=new st;function Mv(i,t,e){let n=new Ws,s=new ye,r=new ye,a=new pe,o=new Xo,l=new qo,c={},h=e.maxTextureSize,g={[As]:Dn,[Dn]:As,[gn]:gn},p=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:xv,fragmentShader:vv}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new cn;y.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new dn(y,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let u=this.type;this.render=function(P,m,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;this.type===ju&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let b=i.getRenderTarget(),I=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Xs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=u!==this.type;N&&m.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(B=>B.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,B=P.length;w<B;w++){let V=P[w],Y=V.shadow;if(Y===void 0){se("WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let nt=Y.getFrameExtents();s.multiply(nt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,Y.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Lr){if(V.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Sn(s.x,s.y,{format:Mi,type:yi,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),Y.map.texture.name=V.name+".shadowMap",Y.map.depthTexture=new xi(s.x,s.y,Kn),Y.map.depthTexture.name=V.name+".shadowMapDepth",Y.map.depthTexture.format=Ki,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=nn,Y.map.depthTexture.magFilter=nn}else V.isPointLight?(Y.map=new Ia(s.x),Y.map.depthTexture=new pa(s.x,_i)):(Y.map=new Sn(s.x,s.y),Y.map.depthTexture=new xi(s.x,s.y,_i)),Y.map.depthTexture.name=V.name+".shadowMap",Y.map.depthTexture.format=Ki,this.type===_a?(Y.map.depthTexture.compareFunction=K?Sh:Ra,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=nn,Y.map.depthTexture.magFilter=nn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let J=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();V.isPointLight!==!0&&Y.updateMatrices(V,_);let ot=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:_.layers;for(let Z=0;Z<J;Z++){let ht=Y.getCamera(Z);if(V.isPointLight){let Q=Y.camera,_t=Y.matrix,Mt=V.distance||Q.far;Mt!==Q.far&&(Q.far=Mt,Q.updateProjectionMatrix()),Ca.setFromMatrixPosition(V.matrixWorld),Q.position.copy(Ca),Uh.copy(Q.position),Uh.add(_v[Z]),Q.up.copy(yv[Z]),Q.lookAt(Uh),Q.updateMatrixWorld(),_t.makeTranslation(-Ca.x,-Ca.y,-Ca.z),rd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(rd,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(Y.map),i.clear());let Q=Y.getViewport(Z);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),R.viewport(a)}n=Y.getFrustum(Z),L(m,_,ht,V,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Lr&&M(Y,_),Y.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(b,I,S)};function M(P,m){let _=t.update(f);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null?P.mapPass=new Sn(s.x,s.y,{format:Mi,type:yi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),p.uniforms.shadow_pass.value=P.map.depthTexture,p.uniforms.resolution.value.set(P.map.width,P.map.height),p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(m,null,_,p,f,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(m,null,_,x,f,null)}function O(P,m,_,b){let I=null,S=_.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)I=S;else if(I=_.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=I.uuid,N=m.uuid,w=c[R];w===void 0&&(w={},c[R]=w);let B=w[N];B===void 0&&(B=I.clone(),w[N]=B,m.addEventListener("dispose",U)),I=B}if(I.visible=m.visible,I.wireframe=m.wireframe,b===Lr?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:g[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=i.properties.get(I);R.light=_}return I}function L(P,m,_,b,I,S){if(P.visible===!1)return;if(P.layers.test(I)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Lr)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,P.matrixWorld);let w=t.update(P),B=P.material;if(Array.isArray(B)){let V=w.groups;for(let Y=0,nt=V.length;Y<nt;Y++){let K=V[Y],J=B[K.materialIndex];if(J&&J.visible){let ot=O(P,J,b,S);P.onBeforeShadow(i,P,m,_,w,ot,K),i.renderBufferDirect(_,null,w,ot,P,K),P.onAfterShadow(i,P,m,_,w,ot,K)}}}else if(B.visible){let V=O(P,B,b,S);P.onBeforeShadow(i,P,m,_,w,V,null),i.renderBufferDirect(_,null,w,V,P,null),P.onAfterShadow(i,P,m,_,w,V,null)}}let N=P.children;for(let w=0,B=N.length;w<B;w++)L(N[w],m,_,b,I,S)}function U(P){P.target.removeEventListener("dispose",U);for(let _ in c){let b=c[_],I=P.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function Sv(i,t){function e(){let X=!1,xt=new pe,ct=null,Pt=new pe(0,0,0,0);return{setMask:function(Et){ct!==Et&&!X&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){X=Et},setClear:function(Et,Lt,Zt,ie,Tt){Tt===!0&&(Et*=ie,Lt*=ie,Zt*=ie),xt.set(Et,Lt,Zt,ie),Pt.equals(xt)===!1&&(i.clearColor(Et,Lt,Zt,ie),Pt.copy(xt))},reset:function(){X=!1,ct=null,Pt.set(-1,0,0,0)}}}function n(){let X=!1,xt=!1,ct=null,Pt=null,Et=null;return{setReversed:function(Lt){if(xt!==Lt){let Zt=t.get("EXT_clip_control");Lt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),xt=Lt;let ie=Et;Et=null,this.setClear(ie)}},getReversed:function(){return xt},setTest:function(Lt){Lt?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!X&&(i.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(xt&&(Lt=If[Lt]),Pt!==Lt){switch(Lt){case Ao:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Lt}},setLocked:function(Lt){X=Lt},setClear:function(Lt){Et!==Lt&&(Et=Lt,xt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){X=!1,ct=null,Pt=null,Et=null,xt=!1}}}function s(){let X=!1,xt=null,ct=null,Pt=null,Et=null,Lt=null,Zt=null,ie=null,Tt=null;return{setTest:function(jt){X||(jt?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(jt){xt!==jt&&!X&&(i.stencilMask(jt),xt=jt)},setFunc:function(jt,fe,Bt){(ct!==jt||Pt!==fe||Et!==Bt)&&(i.stencilFunc(jt,fe,Bt),ct=jt,Pt=fe,Et=Bt)},setOp:function(jt,fe,Bt){(Lt!==jt||Zt!==fe||ie!==Bt)&&(i.stencilOp(jt,fe,Bt),Lt=jt,Zt=fe,ie=Bt)},setLocked:function(jt){X=jt},setClear:function(jt){Tt!==jt&&(i.clearStencil(jt),Tt=jt)},reset:function(){X=!1,xt=null,ct=null,Pt=null,Et=null,Lt=null,Zt=null,ie=null,Tt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},g={},p={},x=new WeakMap,y=[],f=null,d=!1,u=null,M=null,O=null,L=null,U=null,P=null,m=null,_=new Ce(0,0,0),b=0,I=!1,S=null,R=null,N=null,w=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,nt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=nt>=2);let J=null,ot={},Z=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Q=new pe().fromArray(Z),_t=new pe().fromArray(ht);function Mt(X,xt,ct,Pt){let Et=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(X,Lt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(xt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Lt}let kt={};kt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ar),bn(!1),qe(eh),dt(i.CULL_FACE),pn(Xs);function dt(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Ut(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function te(X,xt){return p[X]!==xt?(i.bindFramebuffer(X,xt),p[X]=xt,X===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=xt),X===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Ht(X,xt){let ct=y,Pt=!1;if(X){ct=x.get(xt),ct===void 0&&(ct=[],x.set(xt,ct));let Et=X.textures;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Zt=Et.length;Lt<Zt;Lt++)ct[Lt]=i.COLOR_ATTACHMENT0+Lt;ct.length=Et.length,Pt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(ct)}function ce(X){return f!==X?(i.useProgram(X),f=X,!0):!1}let Ue={[qs]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};Ue[nf]=i.MIN,Ue[sf]=i.MAX;let xe={[rf]:i.ZERO,[ol]:i.ONE,[af]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function pn(X,xt,ct,Pt,Et,Lt,Zt,ie,Tt,jt){if(X===Xs){d===!0&&(Ut(i.BLEND),d=!1);return}if(d===!1&&(dt(i.BLEND),d=!0),X!==al){if(X!==u||jt!==I){if((M!==qs||U!==qs)&&(i.blendEquation(i.FUNC_ADD),M=qs,U=qs),jt)switch(X){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",X);break}else switch(X){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",X);break}O=null,L=null,P=null,m=null,_.set(0,0,0),b=0,u=X,I=jt}return}Et=Et||xt,Lt=Lt||ct,Zt=Zt||Pt,(xt!==M||Et!==U)&&(i.blendEquationSeparate(Ue[xt],Ue[Et]),M=xt,U=Et),(ct!==O||Pt!==L||Lt!==P||Zt!==m)&&(i.blendFuncSeparate(xe[ct],xe[Pt],xe[Lt],xe[Zt]),O=ct,L=Pt,P=Lt,m=Zt),(ie.equals(_)===!1||Tt!==b)&&(i.blendColor(ie.r,ie.g,ie.b,Tt),_.copy(ie),b=Tt),u=X,I=!1}function rn(X,xt){X.side===gn?Ut(i.CULL_FACE):dt(i.CULL_FACE);let ct=X.side===Dn;xt&&(ct=!ct),bn(ct),X.blending===Nr&&X.transparent===!1?pn(Xs):pn(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Pt=X.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),hn(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function bn(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function qe(X){X!==Ju?(dt(i.CULL_FACE),X!==R&&(X===eh?i.cullFace(i.BACK):X===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),R=X}function Zn(X){X!==N&&(Y&&i.lineWidth(X),N=X)}function hn(X,xt,ct){X?(dt(i.POLYGON_OFFSET_FILL),(w!==xt||B!==ct)&&(w=xt,B=ct,a.getReversed()&&(xt=-xt,ct=-ct),i.polygonOffset(xt,ct))):Ut(i.POLYGON_OFFSET_FILL)}function Pn(X){X?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function In(X){X===void 0&&(X=i.TEXTURE0+V-1),J!==X&&(i.activeTexture(X),J=X)}function On(X,xt,ct){ct===void 0&&(J===null?ct=i.TEXTURE0+V-1:ct=J);let Pt=ot[ct];Pt===void 0&&(Pt={type:void 0,texture:void 0},ot[ct]=Pt),(Pt.type!==X||Pt.texture!==xt)&&(J!==ct&&(i.activeTexture(ct),J=ct),i.bindTexture(X,xt||kt[X]),Pt.type=X,Pt.texture=xt)}function j(){let X=ot[J];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Bn(){try{i.compressedTexImage2D(...arguments)}catch(X){le("WebGLState:",X)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(X){le("WebGLState:",X)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(X){le("WebGLState:",X)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(X){le("WebGLState:",X)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(X){le("WebGLState:",X)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(X){le("WebGLState:",X)}}function oe(){try{i.texStorage2D(...arguments)}catch(X){le("WebGLState:",X)}}function z(){try{i.texStorage3D(...arguments)}catch(X){le("WebGLState:",X)}}function C(){try{i.texImage2D(...arguments)}catch(X){le("WebGLState:",X)}}function it(){try{i.texImage3D(...arguments)}catch(X){le("WebGLState:",X)}}function St(X){return g[X]!==void 0?g[X]:i.getParameter(X)}function vt(X,xt){g[X]!==xt&&(i.pixelStorei(X,xt),g[X]=xt)}function It(X){Q.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Q.copy(X))}function Dt(X){_t.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),_t.copy(X))}function pt(X,xt){let ct=c.get(xt);ct===void 0&&(ct=new WeakMap,c.set(xt,ct));let Pt=ct.get(X);Pt===void 0&&(Pt=i.getUniformBlockIndex(xt,X.name),i.uniformBlockBinding(xt,Pt,Pt),ct.set(X,Pt))}function gt(X,xt,ct){let Et=c.get(xt).get(X);l[Et]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},J=null,ot={},p={},l={},x=new WeakMap,y=[],f=null,d=!1,u=null,M=null,O=null,L=null,U=null,P=null,m=null,_=new Ce(0,0,0),b=0,I=!1,S=null,R=null,N=null,w=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ut,bindFramebuffer:te,drawBuffers:Ht,useProgram:ce,setBlending:pn,setMaterial:rn,setFlipSided:bn,setCullFace:qe,setLineWidth:Zn,setPolygonOffset:hn,setScissorTest:Pn,activeTexture:In,bindTexture:On,unbindTexture:j,compressedTexImage2D:Bn,compressedTexImage3D:Yt,texImage2D:C,texImage3D:it,pixelStorei:vt,getParameter:St,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:oe,texStorage3D:z,texSubImage2D:Ie,texSubImage3D:Ot,compressedTexSubImage2D:de,compressedTexSubImage3D:ee,scissor:It,viewport:Dt,reset:Rt}}function bv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,g=new Set,p,x=new WeakMap,y=new Set,f=new FinalizationRegistry(z=>y.delete(z)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(z,C){return d?new OffscreenCanvas(z,C):ra("canvas")}function M(z,C,it){let St=1,vt=oe(z);if((vt.width>it||vt.height>it)&&(St=it/Math.max(vt.width,vt.height)),St<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let It=Math.floor(St*vt.width),Dt=Math.floor(St*vt.height);p===void 0&&(p=u(It,Dt));let pt=C?u(It,Dt):p;return pt.width=It,pt.height=Dt,pt.getContext("2d").drawImage(z,0,0,It,Dt),se("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+It+"x"+Dt+")."),pt}else return"data"in z&&se("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),z;return z}function O(z){return z.generateMipmaps}function L(z){i.generateMipmap(z)}function U(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(z,C,it,St,vt,It=!1){if(z!==null){if(i[z]!==void 0)return i[z];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Dt;St&&(Dt=t.get("EXT_texture_norm16"),Dt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=C;if(C===i.RED&&(it===i.FLOAT&&(pt=i.R32F),it===i.HALF_FLOAT&&(pt=i.R16F),it===i.UNSIGNED_BYTE&&(pt=i.R8),it===i.UNSIGNED_SHORT&&Dt&&(pt=Dt.R16_EXT),it===i.SHORT&&Dt&&(pt=Dt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.R8UI),it===i.UNSIGNED_SHORT&&(pt=i.R16UI),it===i.UNSIGNED_INT&&(pt=i.R32UI),it===i.BYTE&&(pt=i.R8I),it===i.SHORT&&(pt=i.R16I),it===i.INT&&(pt=i.R32I)),C===i.RG&&(it===i.FLOAT&&(pt=i.RG32F),it===i.HALF_FLOAT&&(pt=i.RG16F),it===i.UNSIGNED_BYTE&&(pt=i.RG8),it===i.UNSIGNED_SHORT&&Dt&&(pt=Dt.RG16_EXT),it===i.SHORT&&Dt&&(pt=Dt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RG8UI),it===i.UNSIGNED_SHORT&&(pt=i.RG16UI),it===i.UNSIGNED_INT&&(pt=i.RG32UI),it===i.BYTE&&(pt=i.RG8I),it===i.SHORT&&(pt=i.RG16I),it===i.INT&&(pt=i.RG32I)),C===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),it===i.UNSIGNED_INT&&(pt=i.RGB32UI),it===i.BYTE&&(pt=i.RGB8I),it===i.SHORT&&(pt=i.RGB16I),it===i.INT&&(pt=i.RGB32I)),C===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),it===i.UNSIGNED_INT&&(pt=i.RGBA32UI),it===i.BYTE&&(pt=i.RGBA8I),it===i.SHORT&&(pt=i.RGBA16I),it===i.INT&&(pt=i.RGBA32I)),C===i.RGB&&(it===i.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGB16_EXT),it===i.SHORT&&Dt&&(pt=Dt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),C===i.RGBA){let gt=It?ia:Ae.getTransfer(vt);it===i.FLOAT&&(pt=i.RGBA32F),it===i.HALF_FLOAT&&(pt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(pt=gt===Ne?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGBA16_EXT),it===i.SHORT&&Dt&&(pt=Dt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(z,C){let it;return z?C===null||C===_i||C===Ks?it=i.DEPTH24_STENCIL8:C===Kn?it=i.DEPTH32F_STENCIL8:C===Es&&(it=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===_i||C===Ks?it=i.DEPTH_COMPONENT24:C===Kn?it=i.DEPTH_COMPONENT32F:C===Es&&(it=i.DEPTH_COMPONENT16),it}function _(z,C){return O(z)===!0||z.isFramebufferTexture&&z.minFilter!==nn&&z.minFilter!==Xe?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function b(z){let C=new WeakRef(z);n.get(z).__ref=C,y.add(C),f.register(z,C,C)}function I(z){let C=n.get(z).__ref;C!==void 0&&(y.delete(C),f.unregister(C))}function S(z){N(z.target)}function R(z){w(z.target)}function N(z){z.removeEventListener("dispose",S),I(z),V(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&g.delete(z)}function w(z){z.removeEventListener("dispose",R),I(z),nt(z)}function B(){for(let z of y){let C=z.deref();C!==void 0&&(C.isRenderTarget===!0?w(C):N(C))}y.clear(),g.clear()}function V(z){let C=n.get(z);if(C.__webglInit===void 0)return;let it=z.source,St=x.get(it);if(St){let vt=St[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&Y(z),Object.keys(St).length===0&&x.delete(it)}n.remove(z)}function Y(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let it=z.source,St=x.get(it);delete St[C.__cacheKey],a.memory.textures--}function nt(z){let C=n.get(z);C.__depthDisposeCallback&&C.__depthDisposeCallback();let it=z.depthTexture;if(it&&it.renderTarget===z&&N(it),z.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let It=0;It<C.__webglFramebuffer[vt].length;It++)i.deleteFramebuffer(C.__webglFramebuffer[vt][It]);else i.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[vt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let St=z.textures;for(let vt=0,It=St.length;vt<It;vt++){let Dt=n.get(St[vt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(St[vt])}n.remove(z)}let K=0;function J(){K=0}function ot(){return K}function Z(z){K=z}function ht(){let z=K;return z>=s.maxTextures&&se("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,z}function Q(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.mipmapsAutoUpdate),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function _t(z,C){let it=n.get(z);if(z.isVideoTexture&&de(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&it.__version!==z.version){let St=z.image;if(St===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(it,z,C);return}}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+C)}function Mt(z,C){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){rn(it,z,C);return}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+C)}function kt(z,C){let it=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){rn(it,z,C);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+C)}function dt(z,C){let it=n.get(z);if(z.version>0&&it.__version!==z.version){bn(it,z,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+C)}let Ut={[Vs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},te={[nn]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ht={[bf]:i.NEVER,[bh]:i.ALWAYS,[wf]:i.LESS,[Ra]:i.LEQUAL,[Tf]:i.EQUAL,[Sh]:i.GEQUAL,[Af]:i.GREATER,[Ef]:i.NOTEQUAL};function ce(z,C){if(C.type===Kn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xe||C.magFilter===hl||C.magFilter===Ma||C.magFilter===ei||C.minFilter===Xe||C.minFilter===hl||C.minFilter===Ma||C.minFilter===ei)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Ut[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Ut[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Ut[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,te[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,te[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Ht[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==Ma&&C.minFilter!==ei||C.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(z,C){let it=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",S),b(C));let St=C.source,vt=x.get(St);vt===void 0&&(vt={},x.set(St,vt));let It=Q(C);if(It!==z.__cacheKey){vt[It]===void 0&&(vt[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),vt[It].usedTimes++;let Dt=vt[z.__cacheKey];Dt!==void 0&&(vt[z.__cacheKey].usedTimes--,Dt.usedTimes===0&&Y(C)),z.__cacheKey=It,z.__webglTexture=vt[It].texture}return it}function xe(z,C,it){return Math.floor(Math.floor(z/it)/C)}function pn(z,C,it,St){let It=z.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,it,St,C.data);else{It.sort((X,xt)=>X.start-xt.start);let Dt=0;for(let X=1;X<It.length;X++){let xt=It[Dt],ct=It[X],Pt=xt.start+xt.count,Et=xe(ct.start,C.width,4),Lt=xe(xt.start,C.width,4);ct.start<=Pt+1&&Et===Lt&&xe(ct.start+ct.count-1,C.width,4)===Et?xt.count=Math.max(xt.count,ct.start+ct.count-xt.start):(++Dt,It[Dt]=ct)}It.length=Dt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let X=0,xt=It.length;X<xt;X++){let ct=It[X],Pt=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),Lt=Pt%C.width,Zt=Math.floor(Pt/C.width),ie=Et,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Zt,ie,Tt,it,St,C.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function rn(z,C,it){let St=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(St=i.TEXTURE_3D);let vt=Ue(z,C),It=C.source;e.bindTexture(St,z.__webglTexture,i.TEXTURE0+it);let Dt=n.get(It);if(It.version!==Dt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Tt=Ae.getPrimaries(Ae.workingColorSpace),jt=C.colorSpace===$n?null:Ae.getPrimaries(C.colorSpace),fe=C.colorSpace===$n||Tt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let gt=M(C.image,!1,s.maxTextureSize);gt=ee(C,gt);let Rt=r.convert(C.format,C.colorSpace),X=r.convert(C.type),xt=P(C.internalFormat,Rt,X,C.normalized,C.colorSpace,C.isVideoTexture);ce(St,C);let ct,Pt=C.mipmaps,Et=C.isVideoTexture!==!0,Lt=Dt.__version===void 0||vt===!0,Zt=It.dataReady,ie=_(C,gt);if(C.isDepthTexture)xt=m(C.format===Ji,C.type),Lt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,xt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,xt,gt.width,gt.height,0,Rt,X,null));else if(C.isDataTexture)if(Pt.length>0){Et&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,xt,Pt[0].width,Pt[0].height);for(let Tt=0,jt=Pt.length;Tt<jt;Tt++)ct=Pt[Tt],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Rt,X,ct.data):e.texImage2D(i.TEXTURE_2D,Tt,xt,ct.width,ct.height,0,Rt,X,ct.data);C.generateMipmaps=!1}else Et?(Lt&&e.texStorage2D(i.TEXTURE_2D,ie,xt,gt.width,gt.height),Zt&&pn(C,gt,Rt,X)):e.texImage2D(i.TEXTURE_2D,0,xt,gt.width,gt.height,0,Rt,X,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Et&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,xt,Pt[0].width,Pt[0].height,gt.depth);for(let Tt=0,jt=Pt.length;Tt<jt;Tt++)if(ct=Pt[Tt],C.format!==Un)if(Rt!==null)if(Et){if(Zt)if(C.layerUpdates.size>0){let fe=Rh(ct.width,ct.height,C.format,C.type);for(let Bt of C.layerUpdates){let Pe=ct.data.subarray(Bt*fe/ct.data.BYTES_PER_ELEMENT,(Bt+1)*fe/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,Bt,ct.width,ct.height,1,Rt,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ct.width,ct.height,gt.depth,Rt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,xt,ct.width,ct.height,gt.depth,0,ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ct.width,ct.height,gt.depth,Rt,X,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,xt,ct.width,ct.height,gt.depth,0,Rt,X,ct.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Et&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,xt,Pt[0].width,Pt[0].height);for(let Tt=0,jt=Pt.length;Tt<jt;Tt++)ct=Pt[Tt],C.format!==Un?Rt!==null?Et?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,xt,ct.width,ct.height,0,ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Rt,X,ct.data):e.texImage2D(i.TEXTURE_2D,Tt,xt,ct.width,ct.height,0,Rt,X,ct.data)}else if(C.isDataArrayTexture)if(Et){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,xt,gt.width,gt.height,gt.depth),Zt)if(C.layerUpdates.size>0){let Tt=Rh(gt.width,gt.height,C.format,C.type);for(let jt of C.layerUpdates){let fe=gt.data.subarray(jt*Tt/gt.data.BYTES_PER_ELEMENT,(jt+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,gt.width,gt.height,1,Rt,X,fe)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Rt,X,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,gt.width,gt.height,gt.depth,0,Rt,X,gt.data);else if(C.isData3DTexture)Et?(Lt&&e.texStorage3D(i.TEXTURE_3D,ie,xt,gt.width,gt.height,gt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Rt,X,gt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,gt.width,gt.height,gt.depth,0,Rt,X,gt.data);else if(C.isFramebufferTexture){if(Lt)if(Et)e.texStorage2D(i.TEXTURE_2D,ie,xt,gt.width,gt.height);else{let Tt=gt.width,jt=gt.height;for(let fe=0;fe<ie;fe++)e.texImage2D(i.TEXTURE_2D,fe,xt,Tt,jt,0,Rt,X,null),Tt>>=1,jt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),g.add(C),Tt.onpaint=jt=>{let fe=jt.changedElements;for(let Bt of g)fe.includes(Bt.image)&&(Bt.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let fe=i.RGBA,Bt=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,fe,Bt,Pe,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Et&&Lt){let Tt=oe(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ie,xt,Tt.width,Tt.height)}for(let Tt=0,jt=Pt.length;Tt<jt;Tt++)ct=Pt[Tt],Et?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Rt,X,ct):e.texImage2D(i.TEXTURE_2D,Tt,xt,Rt,X,ct);C.generateMipmaps=!1}else if(Et){if(Lt){let Tt=oe(gt);e.texStorage2D(i.TEXTURE_2D,ie,xt,Tt.width,Tt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,X,gt)}else e.texImage2D(i.TEXTURE_2D,0,xt,Rt,X,gt);O(C)&&C.mipmapsAutoUpdate===!0&&L(St),Dt.__version=It.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function bn(z,C,it){if(C.image.length!==6)return;let St=Ue(z,C),vt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+it);let It=n.get(vt);if(vt.version!==It.__version||St===!0){e.activeTexture(i.TEXTURE0+it);let Dt=Ae.getPrimaries(Ae.workingColorSpace),pt=C.colorSpace===$n?null:Ae.getPrimaries(C.colorSpace),gt=C.colorSpace===$n||Dt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Rt=C.isCompressedTexture||C.image[0].isCompressedTexture,X=C.image[0]&&C.image[0].isDataTexture,xt=[];for(let Bt=0;Bt<6;Bt++)!Rt&&!X?xt[Bt]=M(C.image[Bt],!0,s.maxCubemapSize):xt[Bt]=X?C.image[Bt].image:C.image[Bt],xt[Bt]=ee(C,xt[Bt]);let ct=xt[0],Pt=r.convert(C.format,C.colorSpace),Et=r.convert(C.type),Lt=P(C.internalFormat,Pt,Et,C.normalized,C.colorSpace),Zt=C.isVideoTexture!==!0,ie=It.__version===void 0||St===!0,Tt=vt.dataReady,jt=_(C,ct);ce(i.TEXTURE_CUBE_MAP,C);let fe;if(C.isDepthTexture){if(Lt=m(C.format===Ji,C.type),ie)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ct.width,ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,ct.width,ct.height,0,Pt,Et,null)}else if(Rt){Zt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Lt,ct.width,ct.height);for(let Bt=0;Bt<6;Bt++){fe=xt[Bt].mipmaps;for(let Pe=0;Pe<fe.length;Pe++){let an=fe[Pe];C.format!==Un?Pt!==null?Zt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,0,0,an.width,an.height,Pt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,Lt,an.width,an.height,0,an.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,0,0,an.width,an.height,Pt,Et,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,Lt,an.width,an.height,0,Pt,Et,an.data)}}}else{if(fe=C.mipmaps,Zt&&ie){fe.length>0&&jt++;let Bt=oe(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Lt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(X){Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,xt[Bt].width,xt[Bt].height,Pt,Et,xt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,xt[Bt].width,xt[Bt].height,0,Pt,Et,xt[Bt].data);for(let Pe=0;Pe<fe.length;Pe++){let ri=fe[Pe].image[Bt].image;Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,0,0,ri.width,ri.height,Pt,Et,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,Lt,ri.width,ri.height,0,Pt,Et,ri.data)}}else{Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Pt,Et,xt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,Pt,Et,xt[Bt]);for(let Pe=0;Pe<fe.length;Pe++){let an=fe[Pe];Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,0,0,Pt,Et,an.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,Lt,Pt,Et,an.image[Bt])}}}O(C)&&C.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),It.__version=vt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function qe(z,C,it,St,vt,It){let Dt=r.convert(it.format,it.colorSpace),pt=r.convert(it.type),gt=P(it.internalFormat,Dt,pt,it.normalized,it.colorSpace),Rt=n.get(C),X=n.get(it);if(X.__renderTarget=C,!Rt.__hasExternalTextures){let xt=Math.max(1,C.width>>It),ct=Math.max(1,C.height>>It);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,It,gt,xt,ct,C.depth,0,Dt,pt,null):e.texImage2D(vt,It,gt,xt,ct,0,Dt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Ot(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,vt,X.__webglTexture,0,Ie(C)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,vt,X.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(z,C,it){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let St=C.depthTexture,vt=St&&St.isDepthTexture?St.type:null,It=m(C.stencilBuffer,vt),Dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(C),It,C.width,C.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(C),It,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,It,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,z)}else{let St=C.textures;for(let vt=0;vt<St.length;vt++){let It=St[vt],Dt=r.convert(It.format,It.colorSpace),pt=r.convert(It.type),gt=P(It.internalFormat,Dt,pt,It.normalized,It.colorSpace);Ot(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(C),gt,C.width,C.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(C),gt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,gt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(z,C,it){let St=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(C.depthTexture);vt.__renderTarget=C;let It=St?C.depthTexture.image[0]:C.depthTexture.image;(!vt.__webglTexture||It.width!==C.width||It.height!==C.height)&&(It.width=C.width,It.height=C.height,C.depthTexture.needsUpdate=!0),St?dt(C.depthTexture,0):_t(C.depthTexture,0);let Dt=vt.__webglTexture,pt=Ie(C),gt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Rt=C.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ki)Ot(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,gt,Dt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,gt,Dt,0);else if(C.depthTexture.format===Ji)Ot(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,gt,Dt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,gt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(z){let C=n.get(z),it=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let St=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),St){let vt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,St.removeEventListener("dispose",vt)};St.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=St}if(z.depthTexture&&!C.__autoAllocateDepthBuffer)if(it)for(let St=0;St<6;St++)hn(C.__webglFramebuffer[St],z,St);else z.texture.mipmaps.length>0?hn(C.__webglFramebuffer[0],z,0):hn(C.__webglFramebuffer,z,0);else if(it){C.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[St]),C.__webglDepthbuffer[St]===void 0)C.__webglDepthbuffer[St]=i.createRenderbuffer(),Zn(C.__webglDepthbuffer[St],z,!1);else{let vt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=C.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,It)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Zn(C.__webglDepthbuffer,z,!1);else{let vt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(z,C,it){let St=n.get(z);C!==void 0&&qe(St.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Pn(z)}function On(z){let C=z.texture,it=n.get(z),St=n.get(C);z.addEventListener("dispose",R),b(z);let vt=z.textures,It=z.isWebGLCubeRenderTarget===!0,Dt=vt.length>1;if(Dt||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=C.version,a.memory.textures++),It){it.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0){it.__webglFramebuffer[pt]=[];for(let gt=0;gt<C.mipmaps.length;gt++)it.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else it.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){it.__webglFramebuffer=[];for(let pt=0;pt<C.mipmaps.length;pt++)it.__webglFramebuffer[pt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let pt=0,gt=vt.length;pt<gt;pt++){let Rt=n.get(vt[pt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Ot(z)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let pt=0;pt<vt.length;pt++){let gt=vt[pt];it.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);let Rt=r.convert(gt.format,gt.colorSpace),X=r.convert(gt.type),xt=P(gt.internalFormat,Rt,X,gt.normalized,gt.colorSpace,z.isXRRenderTarget===!0),ct=Ie(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,xt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(it.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),ce(i.TEXTURE_CUBE_MAP,C);for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)qe(it.__webglFramebuffer[pt][gt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else qe(it.__webglFramebuffer[pt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);O(C)?L(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let pt=0,gt=vt.length;pt<gt;pt++){let Rt=vt[pt],X=n.get(Rt),xt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,X.__webglTexture),ce(xt,Rt),qe(it.__webglFramebuffer,z,Rt,i.COLOR_ATTACHMENT0+pt,xt,0),O(Rt)&&L(xt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,St.__webglTexture),ce(pt,C),C.mipmaps.length>0)for(let gt=0;gt<C.mipmaps.length;gt++)qe(it.__webglFramebuffer[gt],z,C,i.COLOR_ATTACHMENT0,pt,gt);else qe(it.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,pt,0);O(C)?L(pt):C.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&Pn(z)}function j(z){let C=z.textures;for(let it=0,St=C.length;it<St;it++){let vt=C[it];if(O(vt)&&vt.mipmapsAutoUpdate===!0){let It=U(z),Dt=n.get(vt).__webglTexture;e.bindTexture(It,Dt),L(It),e.unbindTexture()}}}let Bn=[];function Yt(z){if(z.samples>0){if(Ot(z)===!1){let C=z.textures,it=z.width,St=z.height,vt=i.COLOR_BUFFER_BIT,It=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(z),pt=C.length>1;if(pt)for(let Rt=0;Rt<C.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<C.length;Rt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let X=n.get(C[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,it,St,0,0,it,St,vt,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+Rt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Bn.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Rt=0;Rt<C.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let X=n.get(C[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ie(z){return Math.min(s.maxSamples,z.samples)}function Ot(z){let C=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function de(z){let C=a.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function ee(z,C){let it=z.colorSpace,St=z.format,vt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||it!==Hs&&it!==$n&&(Ae.getTransfer(it)===Ne?(St!==Un||vt!==sn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",it)),C}function oe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=J,this.getTextureUnits=ot,this.setTextureUnits=Z,this.setTexture2D=_t,this.setTexture2DArray=Mt,this.setTexture3D=kt,this.setTextureCube=dt,this.rebindTextures=In,this.setupRenderTarget=On,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Ot,this.dispose=B}function wv(i,t){function e(n,s=$n){let r,a=Ae.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===yh)return i.RGB;if(n===Un)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Fn)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Ta)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Aa||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Ea||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,p=null,x=null,y=null,f=typeof XRWebGLBinding<"u",d=new Vh,u={},M=e.getContextAttributes(),O=null,L=null,U=[],P=[],m=new ye,_=null,b=null,I=new Nn;I.viewport=new pe;let S=new Nn;S.viewport=new pe;let R=[I,S],N=new sl,w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _t=U[Q];return _t===void 0&&(_t=new Cr,U[Q]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Q){let _t=U[Q];return _t===void 0&&(_t=new Cr,U[Q]=_t),_t.getGripSpace()},this.getHand=function(Q){let _t=U[Q];return _t===void 0&&(_t=new Cr,U[Q]=_t),_t.getHandSpace()};function V(Q){let _t=P.indexOf(Q.inputSource);if(_t===-1)return;let Mt=U[_t];Mt!==void 0&&(Mt.update(Q.inputSource,Q.frame,c||a),Mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",nt);for(let Q=0;Q<U.length;Q++){let _t=P[Q];_t!==null&&(P[Q]=null,U[Q].disconnect(_t))}w=null,B=null,d.reset();for(let Q in u)delete u[Q];if(t.setRenderTarget(O),x=null,p=null,g=null,s=null,L=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(m.width,m.height,!1),b!==null){let Q=b.camera;Q.fov=b.fov,Q.zoom=b.zoom,Q.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&f&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(m),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,kt=null,dt=null;M.depth&&(dt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?Ji:Ki,kt=M.stencil?Ks:_i);let Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),L=new Sn(p.textureWidth,p.textureHeight,{format:Un,type:sn,depthTexture:new xi(p.textureWidth,p.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new Sn(x.framebufferWidth,x.framebufferHeight,{format:Un,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function nt(Q){for(let _t=0;_t<Q.removed.length;_t++){let Mt=Q.removed[_t],kt=P.indexOf(Mt);kt>=0&&(P[kt]=null,U[kt].disconnect(Mt))}for(let _t=0;_t<Q.added.length;_t++){let Mt=Q.added[_t],kt=P.indexOf(Mt);if(kt===-1){for(let Ut=0;Ut<U.length;Ut++)if(Ut>=P.length){P.push(Mt),kt=Ut;break}else if(P[Ut]===null){P[Ut]=Mt,kt=Ut;break}if(kt===-1)break}let dt=U[kt];dt&&dt.connect(Mt)}}function K(Q,_t){_t===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_t.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _t=Q.near,Mt=Q.far;d.texture!==null&&(d.depthNear>0&&(_t=d.depthNear),d.depthFar>0&&(Mt=d.depthFar)),N.near=S.near=I.near=_t,N.far=S.far=I.far=Mt,(w!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),w=N.near,B=N.far),N.layers.mask=Q.layers.mask|6,I.layers.mask=N.layers.mask&-5,S.layers.mask=N.layers.mask&-3;let kt=Q.parent,dt=N.cameras;K(N,kt);for(let Ut=0;Ut<dt.length;Ut++)K(dt[Ut],kt);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),b===null&&Q.isPerspectiveCamera&&(b={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,N,kt)};function J(Q,_t,Mt){Mt===null?Q.matrix.copy(_t.matrixWorld):(Q.matrix.copy(Mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_t.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_t.projectionMatrix),Q.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Uo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(Q){return u[Q]};let ot=null;function Z(Q,_t){if(h=_t.getViewerPose(c||a),y=_t,h!==null){let Mt=h.views;x!==null&&(t.setRenderTargetFramebuffer(L,x.framebuffer),t.setRenderTarget(L));let kt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Ht=0;Ht<Mt.length;Ht++){let ce=Mt[Ht],Ue=null;if(x!==null)Ue=x.getViewport(ce);else{let pn=g.getViewSubImage(p,ce);Ue=pn.viewport,Ht===0&&(t.setRenderTargetTextures(L,pn.colorTexture,pn.depthStencilTexture),t.setRenderTarget(L))}let xe=R[Ht];xe===void 0&&(xe=new Nn,xe.layers.enable(Ht),xe.viewport=new pe,R[Ht]=xe),xe.matrix.fromArray(ce.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ce.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ht===0&&(N.matrix.copy(xe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(xe)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){g=n.getBinding();let Ht=g.getDepthInformation(Mt[0]);Ht&&Ht.isValid&&Ht.texture&&d.init(Ht,s.renderState)}if(dt&&dt.includes("camera-access")&&f){t.state.unbindTexture(),g=n.getBinding();for(let Ht=0;Ht<Mt.length;Ht++){let ce=Mt[Ht].camera;if(ce){let Ue=u[ce];Ue||(Ue=new ma,u[ce]=Ue);let xe=g.getCameraImage(ce);Ue.sourceTexture=xe}}}}for(let Mt=0;Mt<U.length;Mt++){let kt=P[Mt],dt=U[Mt];kt!==null&&dt!==void 0&&dt.update(kt,_t,c||a)}ot&&ot(Q,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),y=null}let ht=new ad;ht.setAnimationLoop(Z),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},Ev=new De,gd=new ue;gd.set(-1,0,0,0,1,0,0,0,1);function Rv(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Th(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,M,O,L){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),g(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&x(d,u,L)):u.isMeshMatcapMaterial?(r(d,u),y(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),f(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,M,O):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Dn&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Dn&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let M=t.get(u),O=M.envMap,L=M.envMapRotation;O&&(d.envMap.value=O,d.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(L)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(gd),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,M,O){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*M,d.scale.value=O*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function g(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function x(d,u,M){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,u){u.matcap&&(d.matcap.value=u.matcap)}function f(d,u){let M=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,t,e,n){let s={},r={};function a(M,O){let L=O.program;n.uniformBlockBinding(M,L,s[M.id])}function o(M,O){let L=s[M.id];L===void 0&&(y(M),L=l(M),s[M.id]=L,M.addEventListener("dispose",d));let U=O.program;n.updateUBOMapping(M,U);let P=t.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let O=i.createBuffer(),L=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,L,U),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function c(M){let O=s[M.id],L=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let P=0,m=L.length;P<m;P++){let _=L[P];if(Array.isArray(_))for(let b=0,I=_.length;b<I;b++)h(_[b],P,b,U);else h(_,P,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,O,L,U){if(p(M,O,L,U)===!0){let P=M.__offset,m=M.value;if(Array.isArray(m)){let _=0;for(let b=0;b<m.length;b++){let I=m[b],S=f(I,!0);g(I,M.__data,_),_+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function g(M,O,L){typeof M=="number"||typeof M=="boolean"?O[L]=M:M.isMatrix3?(O[L]=M.elements[0],O[L+1]=M.elements[1],O[L+2]=M.elements[2],O[L+3]=0,O[L+4]=M.elements[3],O[L+5]=M.elements[4],O[L+6]=M.elements[5],O[L+7]=0,O[L+8]=M.elements[6],O[L+9]=M.elements[7],O[L+10]=M.elements[8],O[L+11]=0):ArrayBuffer.isView(M)?O.set(M.subarray(0,O.length-L),L):M.toArray(O,L)}function p(M,O,L,U){let P=M.value,m=O+"_"+L;if(Array.isArray(P)){U[m]===void 0&&(U[m]=[]);let _=U[m],b=!1;for(let I=0;I<P.length;I++)x(P[I],_,I)===!0&&(b=!0);return b}return x(P,U,m)}function x(M,O,L){if(O[L]===void 0)return typeof M=="number"||typeof M=="boolean"?O[L]=M:ArrayBuffer.isView(M)?O[L]=M.slice():O[L]=M.clone(),!0;{let U=O[L];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return O[L]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(U.equals(M)===!1)return U.copy(M),!0}}return!1}function y(M){let O=M.uniforms,L=0,U=16;for(let m=0,_=O.length;m<_;m++){let b=Array.isArray(O[m])?O[m]:[O[m]];for(let I=0,S=b.length;I<S;I++){let R=b[I],N=Array.isArray(R.value)?R.value:[R.value],w=Array.isArray(O[m])||Array.isArray(R.value),B=L;for(let Y=0,nt=N.length;Y<nt;Y++){let K=N[Y],J=f(K,w),ot=L%U,Z=ot%J.boundary,ht=ot+Z;L+=Z,ht!==0&&U-ht<J.storage&&(L+=U-ht),Y===0&&(B=L),L+=J.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((L-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let P=L%U;return P>0&&(L+=U-P),M.__size=L,M.__cache={},this}function f(M,O){let L={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(L.boundary=4,L.storage=4):M.isVector2?(L.boundary=8,L.storage=8):M.isVector3||M.isColor?(L.boundary=16,L.storage=12):M.isVector4?(L.boundary=16,L.storage=16):M.isMatrix3?(L.boundary=16,L.storage=48):M.isMatrix4?(L.boundary=16,L.storage=64):M.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(L.boundary=16,L.storage=M.byteLength):se("WebGLRenderer: Unsupported uniform value type.",M),O===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function d(M){let O=M.target;O.removeEventListener("dispose",d),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:u}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Iv(){return Ui===null&&(Ui=new ti(Pv,16,16,Mi,yi),Ui.name="DFG_LUT",Ui.minFilter=Xe,Ui.magFilter=Xe,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Jl=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=sn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let f=x,d=new Set([gl,ml,pl]),u=new Set([sn,_i,Es,Ks,fl,dl]),M=new Uint32Array(4),O=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]},U=null,P=null,m=[],_=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,S=!1,R=null,N=null,w=null,B=null;this._outputColorSpace=Xn;let V=0,Y=0,nt=null,K=-1,J=null,ot=new pe,Z=new pe,ht=null,Q=new Ce(0),_t=0,Mt=e.width,kt=e.height,dt=1,Ut=null,te=null,Ht=new pe(0,0,Mt,kt),ce=new pe(0,0,Mt,kt),Ue=!1,xe=new Ws,pn=new ko,rn=!1,bn=!1,qe=new De,Zn=new st,hn=new pe,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function On(){return nt===null?dt:1}let j=n;function Bn(D,H){return e.getContext(D,H)}let Yt,Ie,Ot,de,ee,oe,z,C,it,St,vt,It,Dt,pt,gt,Rt,X,xt,ct,Pt,Et,Lt,Zt;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),j===null){let H="webgl2";if(j=Bn(H,D),j===null)throw Bn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(D){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),le("WebGLRenderer: "+D.message),D}function ie(){Yt=new V1(j),Yt.init(),Et=new wv(j,Yt),Ie=new I1(j,Yt,t,Et),Ot=new Sv(j,Yt),Ie.reversedDepthBuffer&&p&&Ot.buffers.depth.setReversed(!0),N=j.createFramebuffer(),w=j.createFramebuffer(),B=j.createFramebuffer(),de=new X1(j),ee=new lv,oe=new bv(j,Yt,Ot,ee,Ie,Et,de),z=new G1(I),C=new Ym(j),Lt=new C1(j,C),it=new H1(j,C,de,Lt),St=new Y1(j,it,C,Lt,de),xt=new q1(j,Ie,oe),gt=new L1(ee),vt=new ov(I,z,Yt,Ie,Lt,gt),It=new Rv(I,ee),Dt=new hv,pt=new gv(Yt),X=new R1(I,z,Ot,St,y,l),Rt=new Mv(I,St,Ie),Zt=new Cv(j,de,Ie,Ot),ct=new P1(j,Yt,de),Pt=new W1(j,Yt,de),de.programs=vt.programs,I.capabilities=Ie,I.extensions=Yt,I.properties=ee,I.renderLists=Dt,I.shadowMap=Rt,I.state=Ot,I.info=de}f!==sn&&(b=new $1(f,e.width,e.height,o,s,r));let Tt=new Hh(I,j);this.xr=Tt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let D=Yt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Yt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(D){D!==void 0&&(dt=D,this.setSize(Mt,kt,!1))},this.getSize=function(D){return D.set(Mt,kt)},this.setSize=function(D,H,lt=!0){if(Tt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=D,kt=H,e.width=Math.floor(D*dt),e.height=Math.floor(H*dt),lt===!0&&(e.style.width=D+"px",e.style.height=H+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(Mt*dt,kt*dt).floor()},this.setDrawingBufferSize=function(D,H,lt){Mt=D,kt=H,dt=lt,e.width=Math.floor(D*lt),e.height=Math.floor(H*lt),this.setViewport(0,0,D,H)},this.setEffects=function(D){if(f===sn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let H=0;H<D.length;H++)if(D[H].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(ot)},this.getViewport=function(D){return D.copy(Ht)},this.setViewport=function(D,H,lt,rt){D.isVector4?Ht.set(D.x,D.y,D.z,D.w):Ht.set(D,H,lt,rt),Ot.viewport(ot.copy(Ht).multiplyScalar(On()).round())},this.getScissor=function(D){return D.copy(ce)},this.setScissor=function(D,H,lt,rt){D.isVector4?ce.set(D.x,D.y,D.z,D.w):ce.set(D,H,lt,rt),Ot.scissor(Z.copy(ce).multiplyScalar(On()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(D){Ot.setScissorTest(Ue=D)},this.setOpaqueSort=function(D){Ut=D},this.setTransparentSort=function(D){te=D},this.getClearColor=function(D){return D.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,lt=!0){let rt=0;if(D){let at=!1;if(nt!==null){let Ft=nt.texture.format;at=d.has(Ft)}if(at){let Ft=nt.texture.type,Wt=u.has(Ft),Nt=X.getClearColor(),zt=X.getClearAlpha(),Jt=Nt.r,he=Nt.g,ve=Nt.b;Wt?(M[0]=Jt,M[1]=he,M[2]=ve,M[3]=zt,j.clearBufferuiv(j.COLOR,0,M)):(O[0]=Jt,O[1]=he,O[2]=ve,O[3]=zt,j.clearBufferiv(j.COLOR,0,O))}else rt|=j.COLOR_BUFFER_BIT}H&&(rt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(rt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&j.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),R=D},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),X.dispose(),Dt.dispose(),pt.dispose(),oe.dispose(),ee.dispose(),z.dispose(),St.dispose(),it.dispose(),Lt.dispose(),Zt.dispose(),vt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Gr),Tt.removeEventListener("sessionend",Vr),ai.stop()};function jt(D){D.preventDefault(),aa("WebGLRenderer: Context Lost."),S=!0}function fe(){aa("WebGLRenderer: Context Restored."),S=!1;let D=de.autoReset,H=Rt.enabled,lt=Rt.autoUpdate,rt=Rt.needsUpdate,at=Rt.type;ie(),de.autoReset=D,Rt.enabled=H,Rt.autoUpdate=lt,Rt.needsUpdate=rt,Rt.type=at}function Bt(D){le("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Pe(D){let H=D.target;H.removeEventListener("dispose",Pe),an(H)}function an(D){ri(D),ee.remove(D)}function ri(D){let H=ee.get(D).programs;H!==void 0&&(H.forEach(function(lt){vt.releaseProgram(lt)}),D.isShaderMaterial&&vt.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,lt,rt,at,Ft){H===null&&(H=Pn);let Wt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Nt=zn(D,H,lt,rt,at);Ot.setMaterial(rt,Wt);let zt=lt.index,Jt=1;if(rt.wireframe===!0){if(zt=it.getWireframeAttribute(lt),zt===void 0)return;Jt=2}let he=lt.drawRange,ve=lt.attributes.position,qt=he.start*Jt,_e=(he.start+he.count)*Jt;Ft!==null&&(qt=Math.max(qt,Ft.start*Jt),_e=Math.min(_e,(Ft.start+Ft.count)*Jt)),zt!==null?(qt=Math.max(qt,0),_e=Math.min(_e,zt.count)):ve!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,ve.count));let Je=_e-qt;if(Je<0||Je===1/0)return;Lt.setup(at,rt,Nt,lt,zt);let Fe,Oe=ct;if(zt!==null&&(Fe=C.get(zt),Oe=Pt,Oe.setIndex(Fe)),at.isMesh)rt.wireframe===!0?(Ot.setLineWidth(rt.wireframeLinewidth*On()),Oe.setMode(j.LINES)):Oe.setMode(j.TRIANGLES);else if(at.isLine){let un=rt.linewidth;un===void 0&&(un=1),Ot.setLineWidth(un*On()),at.isLineSegments?Oe.setMode(j.LINES):at.isLineLoop?Oe.setMode(j.LINE_LOOP):Oe.setMode(j.LINE_STRIP)}else at.isPoints?Oe.setMode(j.POINTS):at.isSprite&&Oe.setMode(j.TRIANGLES);if(at.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let un=at._multiDrawStarts,Kt=at._multiDrawCounts,_n=at._multiDrawCount,we=zt?C.get(zt).bytesPerElement:1,wi=ee.get(rt).currentProgram.getUniforms();for(let on=0;on<_n;on++)wi.setValue(j,"_gl_DrawID",on),Oe.render(un[on]/we,Kt[on])}else if(at.isInstancedMesh)Oe.renderInstances(qt,Je,at.count);else if(lt.isInstancedBufferGeometry){let un=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Kt=Math.min(lt.instanceCount,un);Oe.renderInstances(qt,Je,Kt)}else Oe.render(qt,Je)};function ns(D,H,lt,rt){R!==null&&D.isNodeMaterial&&R.setObject(rt,D),rn===!0&&gt.setState(D,lt,!1),D.transparent===!0&&D.side===gn&&D.forceSinglePass===!1?(D.side=Dn,D.needsUpdate=!0,Mn(D,H,rt),D.side=As,D.needsUpdate=!0,Mn(D,H,rt),D.side=gn):Mn(D,H,rt)}this.compile=function(D,H,lt=null){lt===null&&(lt=D),R!==null&&R.renderStart(D,H,lt),P=pt.get(lt),P.init(H),_.push(P),lt.traverseVisible(function(at){at.isLight&&at.layers.test(H.layers)&&(P.pushLight(at),at.castShadow&&P.pushShadow(at))}),D!==lt&&D.traverseVisible(function(at){at.isLight&&at.layers.test(H.layers)&&(P.pushLight(at),at.castShadow&&P.pushShadow(at))}),P.setupLights(),R!==null&&R.updateLights(P.state.lightsArray),bn=this.localClippingEnabled,rn=gt.init(this.clippingPlanes,bn),rn===!0&&gt.setGlobalState(this.clippingPlanes,H),R!==null&&Rt.render(P.state.shadowsArray,lt,H);let rt=new Set;return D.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ft=at.material;if(Ft)if(Array.isArray(Ft))for(let Wt=0;Wt<Ft.length;Wt++){let Nt=Ft[Wt];ns(Nt,lt,H,at),rt.add(Nt)}else ns(Ft,lt,H,at),rt.add(Ft)}),P=_.pop(),R!==null&&R.renderEnd(),rt},this.compileAsync=function(D,H,lt=null){let rt=this.compile(D,H,lt);return new Promise(at=>{function Ft(){if(rt.forEach(function(Wt){let zt=ee.get(Wt).currentProgram;(zt===void 0||zt.isReady())&&rt.delete(Wt)}),rt.size===0){at(D);return}setTimeout(Ft,10)}Yt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let kr=null;function Is(D){kr&&kr(D)}function Gr(){ai.stop()}function Vr(){ai.start()}let ai=new ad;ai.setAnimationLoop(Is),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(D){kr=D,Tt.setAnimationLoop(D),D===null?ai.stop():ai.start()},Tt.addEventListener("sessionstart",Gr),Tt.addEventListener("sessionend",Vr),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;R!==null&&R.renderStart(D,H);let lt=Tt.enabled===!0&&Tt.isPresenting===!0,rt=b!==null&&(nt===null||lt)&&b.begin(I,nt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(H),H=Tt.getCamera()),D.isScene===!0&&D.onBeforeRender(I,D,H,nt),P=pt.get(D,_.length),P.init(H),P.state.textureUnits=oe.getTextureUnits(),_.push(P),qe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?pn.setFromArrayCamera(H):xe.setFromProjectionMatrix(qe,Qn,H.reversedDepth),bn=this.localClippingEnabled,rn=gt.init(this.clippingPlanes,bn),U=Dt.get(D,m.length),U.init(),m.push(U),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Wt=I.xr.getDepthSensingMesh();Wt!==null&&js(Wt,H,-1/0,I.sortObjects)}js(D,H,0,I.sortObjects),U.finish(),R!==null&&R.updateLights(P.state.lightsArray),I.sortObjects===!0&&U.sort(Ut,te),In=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,In&&X.addToRenderList(U,D),this.info.autoReset===!0&&this.info.reset(),rn===!0&&gt.beginShadows();let at=P.state.shadowsArray;if(Rt.render(at,D,H),rn===!0&&gt.endShadows(),(rt&&b.hasRenderPass())===!1){let Wt=U.opaque,Nt=U.transmissive;if(P.setupLights(),H.isArrayCamera){let zt=H.cameras;if(Nt.length>0)for(let Jt=0,he=zt.length;Jt<he;Jt++){let ve=zt[Jt];Bi(Wt,Nt,D,ve)}In&&X.render(D);for(let Jt=0,he=zt.length;Jt<he;Jt++){let ve=zt[Jt];tr(U,D,ve,ve.viewport)}}else Nt.length>0&&Bi(Wt,Nt,D,H),In&&X.render(D),tr(U,D,H)}nt!==null&&Y===0&&(oe.updateMultisampleRenderTarget(nt),oe.updateRenderTargetMipmap(nt)),rt&&b.end(I),D.isScene===!0&&D.onAfterRender(I,D,H),Lt.resetDefaultState(),K=-1,J=null,_.pop(),_.length>0?(P=_[_.length-1],oe.setTextureUnits(P.state.textureUnits),rn===!0&&gt.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,m.pop(),m.length>0?U=m[m.length-1]:U=null,R!==null&&R.renderEnd()};function js(D,H,lt,rt){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)lt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)P.pushLight(D),D.castShadow&&P.pushShadow(D);else if(D.isSprite){let Wt=H.isArrayCamera?pn:xe;if(!D.frustumCulled||D.intersectsFrustum(Wt)){rt&&hn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(qe);let Nt=St.update(D),zt=D.material;zt.visible&&U.push(D,Nt,zt,lt,hn.z,null,H)}}else if(D.isMesh||D.isLine||D.isPoints){let Wt=H.isArrayCamera?pn:xe;if(!D.frustumCulled||D.intersectsFrustum(Wt)){let Nt=St.update(D),zt=D.material;if(rt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),hn.copy(D.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),hn.copy(Nt.boundingSphere.center)),hn.applyMatrix4(D.matrixWorld).applyMatrix4(qe)),Array.isArray(zt)){let Jt=Nt.groups;for(let he=0,ve=Jt.length;he<ve;he++){let qt=Jt[he],_e=zt[qt.materialIndex];_e&&_e.visible&&U.push(D,Nt,_e,lt,hn.z,qt,H)}}else zt.visible&&U.push(D,Nt,zt,lt,hn.z,null,H)}}}let Ft=D.children;for(let Wt=0,Nt=Ft.length;Wt<Nt;Wt++)js(Ft[Wt],H,lt,rt)}function tr(D,H,lt,rt){let{opaque:at,transmissive:Ft,transparent:Wt}=D;P.setupLightsView(lt),rn===!0&&gt.setGlobalState(I.clippingPlanes,lt),rt&&Ot.viewport(ot.copy(rt)),at.length>0&&Si(at,H,lt),Ft.length>0&&Si(Ft,H,lt),Wt.length>0&&Si(Wt,H,lt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Bi(D,H,lt,rt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[rt.id]===void 0){let qt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[rt.id]=new Sn(1,1,{generateMipmaps:!0,type:qt?yi:sn,minFilter:ei,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Ft=P.state.transmissionRenderTarget[rt.id],Wt=rt.viewport||ot;Ft.setSize(Wt.z*I.transmissionResolutionScale,Wt.w*I.transmissionResolutionScale);let Nt=I.getRenderTarget(),zt=I.getActiveCubeFace(),Jt=I.getActiveMipmapLevel();I.setRenderTarget(Ft),I.getClearColor(Q),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),In&&X.render(lt);let he=I.toneMapping;I.toneMapping=Ni;let ve=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),P.setupLightsView(rt),rn===!0&&gt.setGlobalState(I.clippingPlanes,rt),Si(D,lt,rt),oe.updateMultisampleRenderTarget(Ft),oe.updateRenderTargetMipmap(Ft),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,Je=H.length;_e<Je;_e++){let Fe=H[_e],{object:Oe,geometry:un,material:Kt,group:_n}=Fe;if(Kt.side===gn&&Oe.layers.test(rt.layers)){let we=Kt.side;Kt.side=Dn,Kt.needsUpdate=!0,bi(Oe,lt,rt,un,Kt,_n),Kt.side=we,Kt.needsUpdate=!0,qt=!0}}qt===!0&&(oe.updateMultisampleRenderTarget(Ft),oe.updateRenderTargetMipmap(Ft))}I.setRenderTarget(Nt,zt,Jt),I.setClearColor(Q,_t),ve!==void 0&&(rt.viewport=ve),I.toneMapping=he}function Si(D,H,lt){let rt=H.isScene===!0?H.overrideMaterial:null;for(let at=0,Ft=D.length;at<Ft;at++){let Wt=D[at],{object:Nt,geometry:zt,group:Jt}=Wt,he=Wt.material;he.allowOverride===!0&&rt!==null&&(he=rt),Nt.layers.test(lt.layers)&&bi(Nt,H,lt,zt,he,Jt)}}function bi(D,H,lt,rt,at,Ft){R!==null&&at.isNodeMaterial&&R.setObject(D,at),D.onBeforeRender(I,H,lt,rt,at,Ft),D.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),at.onBeforeRender(I,H,lt,rt,D,Ft),at.transparent===!0&&at.side===gn&&at.forceSinglePass===!1?(at.side=Dn,at.needsUpdate=!0,I.renderBufferDirect(lt,H,rt,at,D,Ft),at.side=As,at.needsUpdate=!0,I.renderBufferDirect(lt,H,rt,at,D,Ft),at.side=gn):I.renderBufferDirect(lt,H,rt,at,D,Ft),D.onAfterRender(I,H,lt,rt,at,Ft)}function er(D){let H=0;for(let lt of D)lt.texture!==null&&H++;return H}function Mn(D,H,lt){H.isScene!==!0&&(H=Pn);let rt=ee.get(D),at=P.state.lights,Ft=P.state.shadowsArray,Wt=at.state.version,Nt=vt.getParameters(D,at.state,Ft,H,lt,P.state.lightProbeGridArray),zt=vt.getProgramCacheKey(Nt),Jt=rt.programs;rt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?H.environment:null,rt.fog=H.fog;let he=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;rt.envMap=z.get(D.envMap||rt.environment,he),rt.envMapRotation=rt.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",Pe),Jt=new Map,rt.programs=Jt,rt.programVariants=new Map);let ve=Jt.get(zt);if(ve!==void 0){if(rt.currentProgram===ve&&rt.lightsStateVersion===Wt)return ka(D,Nt),ve}else Nt.uniforms=vt.getUniforms(D),R!==null&&D.isNodeMaterial&&R.build(D,lt,Nt),D.onBeforeCompile(Nt,I),ve=vt.acquireProgram(Nt,zt),Jt.set(zt,ve),rt.uniforms=Nt.uniforms;let qt=rt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qt.clippingPlanes=gt.uniform),ka(D,Nt),rt.needsLights=li(D),rt.lightsStateVersion=Wt,rt.needsLights&&(qt.ambientLightColor.value=at.state.ambient,qt.lightProbe.value=at.state.probe,qt.sunLights.value=at.state.sun,qt.sunLightShadows.value=at.state.sunShadow,qt.directionalLights.value=at.state.directional,qt.directionalLightShadows.value=at.state.directionalShadow,qt.spotLights.value=at.state.spot,qt.spotLightShadows.value=at.state.spotShadow,qt.rectAreaLights.value=at.state.rectArea,qt.ltc_1.value=at.state.rectAreaLTC1,qt.ltc_2.value=at.state.rectAreaLTC2,qt.pointLights.value=at.state.point,qt.pointLightShadows.value=at.state.pointShadow,qt.hemisphereLights.value=at.state.hemi,qt.sunShadowMatrix.value=at.state.sunShadowMatrix,qt.sunShadowCascade.value=at.state.sunShadowCascade,qt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,qt.spotLightMatrix.value=at.state.spotLightMatrix,qt.spotLightMap.value=at.state.spotLightMap,qt.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=er(P.state.lightProbeGridArray),rt.currentProgram=ve,rt.uniformsList=null,ve}function za(D,H,lt,rt,at){let Ft=ee.get(D),Wt=Ft.currentProgram.id+","+rt+","+at,Nt=Ft.programVariants.get(Wt);return Nt===void 0?(Nt=Mn(D,H,lt),Ft.programVariants.set(Wt,Nt)):(Ft.currentProgram=Nt,Ft.uniformsList=null,Ft.outputColorSpace=rt,Ft.toneMapping=at),Nt}function oi(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=Fr.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function ka(D,H){let lt=ee.get(D);lt.outputColorSpace=H.outputColorSpace,lt.batching=H.batching,lt.batchingColor=H.batchingColor,lt.instancing=H.instancing,lt.instancingColor=H.instancingColor,lt.instancingMorph=H.instancingMorph,lt.skinning=H.skinning,lt.morphTargets=H.morphTargets,lt.morphNormals=H.morphNormals,lt.morphColors=H.morphColors,lt.morphTargetsCount=H.morphTargetsCount,lt.numClippingPlanes=H.numClippingPlanes,lt.numIntersection=H.numClipIntersection,lt.vertexAlphas=H.vertexAlphas,lt.vertexTangents=H.vertexTangents,lt.toneMapping=H.toneMapping}function zn(D,H,lt,rt,at){H.isScene!==!0&&(H=Pn),oe.resetTextureUnits();let Ft=H.fog,Wt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?H.environment:null,Nt=nt===null?I.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ae.workingColorSpace,zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Jt=z.get(rt.envMap||Wt,zt),he=rt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ve=!!lt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),qt=!!lt.morphAttributes.position,_e=!!lt.morphAttributes.normal,Je=!!lt.morphAttributes.color,Fe=Ni;rt.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Fe=I.toneMapping);let Oe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,un=Oe!==void 0?Oe.length:0,Kt=ee.get(rt),_n=P.state.lights;if(rn===!0&&(bn===!0||D!==J)){let Ge=D===J&&rt.id===K;gt.setState(rt,D,Ge)}let we=!1,wi=!1;rt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==_n.state.version||at.isBatchedMesh&&Kt.batching===!1||!at.isBatchedMesh&&Kt.batching===!0||at.isBatchedMesh&&Kt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Kt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Kt.instancing===!1||!at.isInstancedMesh&&Kt.instancing===!0||at.isSkinnedMesh&&Kt.skinning===!1||!at.isSkinnedMesh&&Kt.skinning===!0||at.isInstancedMesh&&Kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Kt.instancingMorph===!1&&at.morphTexture!==null||Kt.envMap!==Jt||rt.fog===!0&&Kt.fog!==Ft||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==he||Kt.vertexTangents!==ve||Kt.morphTargets!==qt||Kt.morphNormals!==_e||Kt.morphColors!==Je||Kt.morphTargetsCount!==un||Kt.numLightProbeGrids!==er(P.state.lightProbeGridArray)?we=!0:(Kt.outputColorSpace!==Nt||Kt.toneMapping!==Fe)&&(wi=!0):(we=!0,Kt.__version=rt.version);let on=Kt.currentProgram;(we===!0||wi===!0)&&(on=wi===!0?za(rt,H,at,Nt,Fe):Mn(rt,H,at),R&&rt.isNodeMaterial&&R.onUpdateProgram(rt,on,Kt));let zi=!1,Ze=!1,Ti=!1,Te=on.getUniforms(),ln=Kt.uniforms;if(Ot.useProgram(on.program)&&(zi=!0,Ze=!0,Ti=!0),rt.id!==K&&(K=rt.id,Ze=!0),zi||J!==D){Ot.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Te.setValue(j,"projectionMatrix",D.projectionMatrix),Te.setValue(j,"viewMatrix",D.matrixWorldInverse);let je=Te.map.cameraPosition;je!==void 0&&je.setValue(j,Zn.setFromMatrixPosition(D.matrixWorld)),Ie.logarithmicDepthBuffer&&Te.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Te.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),J!==D&&(J=D,Ze=!0,Ti=!0)}if(Kt.needsLights&&(_n.state.sunShadowMap.length>0&&Te.setValue(j,"sunShadowMap",_n.state.sunShadowMap,oe),_n.state.directionalShadowMap.length>0&&Te.setValue(j,"directionalShadowMap",_n.state.directionalShadowMap,oe),_n.state.spotShadowMap.length>0&&Te.setValue(j,"spotShadowMap",_n.state.spotShadowMap,oe),_n.state.pointShadowMap.length>0&&Te.setValue(j,"pointShadowMap",_n.state.pointShadowMap,oe)),at.isSkinnedMesh){Te.setOptional(j,at,"bindMatrix"),Te.setOptional(j,at,"bindMatrixInverse");let Ge=at.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Te.setValue(j,"boneTexture",Ge.boneTexture,oe))}at.isBatchedMesh&&(Te.setOptional(j,at,"batchingTexture"),Te.setValue(j,"batchingTexture",at._matricesTexture,oe),Te.setOptional(j,at,"batchingIdTexture"),Te.setValue(j,"batchingIdTexture",at._indirectTexture,oe),Te.setOptional(j,at,"batchingColorTexture"),at._colorsTexture!==null&&Te.setValue(j,"batchingColorTexture",at._colorsTexture,oe));let Qe=lt.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&xt.update(at,lt,on),(Ze||Kt.receiveShadow!==at.receiveShadow)&&(Kt.receiveShadow=at.receiveShadow,Te.setValue(j,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Iv()),Ze){if(Te.setValue(j,"toneMappingExposure",I.toneMappingExposure),Kt.needsLights&&Ls(ln,Ti),Ft&&rt.fog===!0&&It.refreshFogUniforms(ln,Ft),It.refreshMaterialUniforms(ln,rt,dt,kt,P.state.transmissionRenderTarget[D.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ge=L,je=0;for(let ci of P.state.lightProbeGridArray)ci.texture!==null&&(Ge.textures[je]=ci.texture,Ge.min[je]=ci.boundingBox.min,Ge.max[je]=ci.boundingBox.max,Ge.resolution[je]=ci.resolution,je++);for(let ci in Ge)Ge[ci].length=je;ln.probesSH.value=Ge.textures,ln.probesMin.value=Ge.min,ln.probesMax.value=Ge.max,ln.probesResolution.value=Ge.resolution}Fr.upload(j,oi(Kt),ln,oe)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Fr.upload(j,oi(Kt),ln,oe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Te.setValue(j,"center",at.center),Te.setValue(j,"modelViewMatrix",at.modelViewMatrix),Te.setValue(j,"normalMatrix",at.normalMatrix),Te.setValue(j,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let Ge=rt.uniformsGroups;for(let je=0,ci=Ge.length;je<ci;je++){let He=Ge[je];Zt.update(He,on),Zt.bind(He,on)}}return on}function Ls(D,H){D.ambientLightColor.needsUpdate=H,D.lightProbe.needsUpdate=H,D.sunLights.needsUpdate=H,D.sunLightShadows.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function li(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(D,H,lt){let rt=ee.get(D);rt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ee.get(D.texture).__webglTexture=H,ee.get(D.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:lt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let lt=ee.get(D);lt.__webglFramebuffer=H,lt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,lt=0){nt=D,V=H,Y=lt;let rt=null,at=!1,Ft=!1;if(D){let Nt=ee.get(D);if(Nt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(j.FRAMEBUFFER,Nt.__webglFramebuffer),ot.copy(D.viewport),Z.copy(D.scissor),ht=D.scissorTest,Ot.viewport(ot),Ot.scissor(Z),Ot.setScissorTest(ht),K=-1;return}else if(Nt.__webglFramebuffer===void 0)oe.setupRenderTarget(D);else if(Nt.__hasExternalTextures)oe.rebindTextures(D,ee.get(D.texture).__webglTexture,ee.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let he=D.depthTexture;if(Nt.__boundDepthTexture!==he){if(he!==null&&ee.has(he)&&(D.width!==he.image.width||D.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(D)}}let zt=D.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ft=!0);let Jt=ee.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?rt=Jt[H][lt]:rt=Jt[H],at=!0):D.samples>0&&oe.useMultisampledRTT(D)===!1?rt=ee.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?rt=Jt[lt]:rt=Jt,ot.copy(D.viewport),Z.copy(D.scissor),ht=D.scissorTest}else ot.copy(Ht).multiplyScalar(dt).floor(),Z.copy(ce).multiplyScalar(dt).floor(),ht=Ue;if(lt!==0&&(rt=N),Ot.bindFramebuffer(j.FRAMEBUFFER,rt)&&Ot.drawBuffers(D,rt),Ot.viewport(ot),Ot.scissor(Z),Ot.setScissorTest(ht),at){let Nt=ee.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+H,Nt.__webglTexture,lt)}else if(Ft){let Nt=H;for(let zt=0;zt<D.textures.length;zt++){let Jt=ee.get(D.textures[zt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+zt,Jt.__webglTexture,lt,Nt)}}else if(D!==null&&lt!==0){let Nt=ee.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Nt.__webglTexture,lt)}K=-1};function Hr(D){let H=ee.get(D);return(H.__readFormat!==D.format||H.__readType!==D.type)&&(H.__readFormat=D.format,H.__readType=D.type,H.__formatReadable=Ie.textureFormatReadable(D.format),H.__typeReadable=Ie.textureTypeReadable(D.type)),H}this.readRenderTargetPixels=function(D,H,lt,rt,at,Ft,Wt,Nt=0){if(!(D&&D.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt],Array.isArray(zt)&&(zt=zt[0])),zt){Ot.bindFramebuffer(j.FRAMEBUFFER,zt);try{let Jt=D.textures[Nt],he=Jt.format,ve=Jt.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Nt);let qt=Hr(Jt);if(qt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-rt&&lt>=0&&lt<=D.height-at&&j.readPixels(H,lt,rt,at,Et.convert(he),Et.convert(ve),Ft)}finally{let Jt=nt!==null?ee.get(nt).__webglFramebuffer:null;Ot.bindFramebuffer(j.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(D,H,lt,rt,at,Ft,Wt,Nt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt],Array.isArray(zt)&&(zt=zt[0])),zt)if(H>=0&&H<=D.width-rt&&lt>=0&&lt<=D.height-at){Ot.bindFramebuffer(j.FRAMEBUFFER,zt);let Jt=D.textures[Nt],he=Jt.format,ve=Jt.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Nt);let qt=Hr(Jt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,_e),j.bufferData(j.PIXEL_PACK_BUFFER,Ft.byteLength,j.STREAM_READ),j.readPixels(H,lt,rt,at,Et.convert(he),Et.convert(ve),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let Je=nt!==null?ee.get(nt).__webglFramebuffer:null;Ot.bindFramebuffer(j.FRAMEBUFFER,Je);let Fe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Pf(j,Fe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,_e),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ft),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(_e),j.deleteSync(Fe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,lt=0){let rt=Math.pow(2,-lt),at=Math.floor(D.image.width*rt),Ft=Math.floor(D.image.height*rt),Wt=H!==null?H.x:0,Nt=H!==null?H.y:0;oe.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,lt,0,0,Wt,Nt,at,Ft),Ot.unbindTexture()},this.copyTextureToTexture=function(D,H,lt=null,rt=null,at=0,Ft=0){let Wt,Nt,zt,Jt,he,ve,qt,_e,Je,Fe=D.isCompressedTexture?D.mipmaps[Ft]:D.image;if(lt!==null)Wt=lt.max.x-lt.min.x,Nt=lt.max.y-lt.min.y,zt=lt.isBox3?lt.max.z-lt.min.z:1,Jt=lt.min.x,he=lt.min.y,ve=lt.isBox3?lt.min.z:0;else{let Te=Math.pow(2,-at);Wt=Math.floor(Fe.width*Te),Nt=Math.floor(Fe.height*Te),D.isDataArrayTexture?zt=Fe.depth:D.isData3DTexture?zt=Math.floor(Fe.depth*Te):zt=1,Jt=0,he=0,ve=0}rt!==null?(qt=rt.x,_e=rt.y,Je=rt.z):(qt=0,_e=0,Je=0);let Oe=Et.convert(H.format),un=Et.convert(H.type),Kt;H.isData3DTexture?(oe.setTexture3D(H,0),Kt=j.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(oe.setTexture2DArray(H,0),Kt=j.TEXTURE_2D_ARRAY):(oe.setTexture2D(H,0),Kt=j.TEXTURE_2D),Ot.activeTexture(j.TEXTURE0),Ot.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,H.flipY),Ot.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ot.pixelStorei(j.UNPACK_ALIGNMENT,H.unpackAlignment);let _n=Ot.getParameter(j.UNPACK_ROW_LENGTH),we=Ot.getParameter(j.UNPACK_IMAGE_HEIGHT),wi=Ot.getParameter(j.UNPACK_SKIP_PIXELS),on=Ot.getParameter(j.UNPACK_SKIP_ROWS),zi=Ot.getParameter(j.UNPACK_SKIP_IMAGES);Ot.pixelStorei(j.UNPACK_ROW_LENGTH,Fe.width),Ot.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Fe.height),Ot.pixelStorei(j.UNPACK_SKIP_PIXELS,Jt),Ot.pixelStorei(j.UNPACK_SKIP_ROWS,he),Ot.pixelStorei(j.UNPACK_SKIP_IMAGES,ve);let Ze=D.isDataArrayTexture||D.isData3DTexture,Ti=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let Te=ee.get(D),ln=ee.get(H),Qe=ee.get(Te.__renderTarget),Ge=ee.get(ln.__renderTarget);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let je=0;je<zt;je++)Ze&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ee.get(D).__webglTexture,at,ve+je),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ee.get(H).__webglTexture,Ft,Je+je)),j.blitFramebuffer(Jt,he,Jt+Wt,he+Nt,qt,_e,qt+Wt,_e+Nt,j.DEPTH_BUFFER_BIT,j.NEAREST);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(at!==0||D.isRenderTargetTexture||ee.has(D)){let Te=ee.get(D),ln=ee.get(H);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,w),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,B);for(let Qe=0;Qe<zt;Qe++)Ze?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Te.__webglTexture,at,ve+Qe):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Te.__webglTexture,at),Ti?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ln.__webglTexture,Ft,Je+Qe):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ln.__webglTexture,Ft),at!==0?j.blitFramebuffer(Jt,he,Jt+Wt,he+Nt,qt,_e,qt+Wt,_e+Nt,j.COLOR_BUFFER_BIT,j.NEAREST):Ti?j.copyTexSubImage3D(Kt,Ft,qt,_e,Je+Qe,Jt,he,Wt,Nt):j.copyTexSubImage2D(Kt,Ft,qt,_e,Jt,he,Wt,Nt);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ti?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(Kt,Ft,qt,_e,Je,Wt,Nt,zt,Oe,un,Fe.data):H.isCompressedArrayTexture?j.compressedTexSubImage3D(Kt,Ft,qt,_e,Je,Wt,Nt,zt,Oe,Fe.data):j.texSubImage3D(Kt,Ft,qt,_e,Je,Wt,Nt,zt,Oe,un,Fe):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ft,qt,_e,Wt,Nt,Oe,un,Fe.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ft,qt,_e,Fe.width,Fe.height,Oe,Fe.data):j.texSubImage2D(j.TEXTURE_2D,Ft,qt,_e,Wt,Nt,Oe,un,Fe);Ot.pixelStorei(j.UNPACK_ROW_LENGTH,_n),Ot.pixelStorei(j.UNPACK_IMAGE_HEIGHT,we),Ot.pixelStorei(j.UNPACK_SKIP_PIXELS,wi),Ot.pixelStorei(j.UNPACK_SKIP_ROWS,on),Ot.pixelStorei(j.UNPACK_SKIP_IMAGES,zi),Ft===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&j.generateMipmap(Kt),Ot.unbindTexture()},this.initRenderTarget=function(D){ee.get(D).__webglFramebuffer===void 0&&oe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?oe.setTextureCube(D,0):D.isData3DTexture?oe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?oe.setTexture2DArray(D,0):oe.setTexture2D(D,0),Ot.unbindTexture()},this.resetState=function(){V=0,Y=0,nt=null,Ot.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Na=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var $e=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,Td=`${$e}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Ad=`${$e}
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
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out vec4 vL;void main(){vU=position.xy;int w=int(iS.w+.5),c=w>99?(w-100)/20:-1,t=c<0?w:(w-100)%20;vec3 sw=swell(iS.xy,t);vec2 lf=lift(iS.xy,sw.xy,t);
 /* above a town the shine of its windows at night; above a plasma plant that of its flame, by day too */
 vL=c<0?vec4(vec3(1.,.60,.26)*uLight[t]*uMix*(1.+.9*uFar)*.23,2.6*(1.+.8*uFar)):vec4((c==0?vec3(1.,.62,.32):c==1?vec3(1.,.28,.70):vec3(.28,.50,1.))*mix(.34,.62,uMix)*(1.+.08*sin(uT*17.+iS.x*7.)+.06*sin(uT*29.+iS.y*5.))*(1.+.7*uFar),1.25*(1.+3.4*uFar));
 vL.rgb*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*vL.w;gl_Position=uVP*vec4(p,1.);if(vL.r+vL.b<.003)gl_Position=vec4(2.,2.,2.,1.);}`,Bd="precision highp float;in vec2 vU;flat in vec4 vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vL.rgb*d*d,0.);}",zd=`${$e}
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
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var ni=[1,1,1],Lv=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],Yd=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Kd=[[.71,.33,.24],[.36,.4,.44]];function $d({make:i,box:t,round:e,tube:n,rod:s,quad:r,face:a}){let y=()=>{t(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),t(-.52,.52,-.016,.085,-.06,.052,8),t(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let f of[.17,.68])t(-.52,.52,f-.028,f+.028,.034,.0365,10,0,0,230),t(-.52,.52,f-.009,f+.009,.036,.046,11,0,0,235);for(let f of[-.36,-.02,.32])n(1,[f,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[f,-.066,-.15],.036,.036,.004,53,{n:7});for(let f of[-.26,.26])s([f,.035,.05],[f,.035,.105],.026,34,7),s([f,.035,.105],[f,.035,.122],.038,34,7,.034);t(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),t(-.004,.004,0,1.04,.034,.0352,9,0,0,225),t(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[f,d,u,M]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])e([[u,0,34],[u*.86,M*.24,34],[u*.55,M*.62,34],[u*.24,M*.92,34],[0,M,34]],{x:f,y:d,n:7,sy:.92});t(-.6,.6,.33,.365,0,.13,19);for(let f of[-.6,.565])t(f,f+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[f,d,u,M]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])t(f-M/2,f+M/2,d-M/2,d+M/2,u,u+M,20+(u?1:0),0,.004);for(let[f,d]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])e([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:f,y:d,n:9});for(let[f,d,u]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])e([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:f,y:d,z:u,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[f,d,u]of[[-.36,.1,.3],[.32,.14,.26]])e([[u*1.12,0,8],[u*1.12,.04,8],[u,.04,45],[u,.3,45],[u,.3,31],[u,.37,31],[u,.37,45],[u*.86,.47,45],[u*.5,.55,45],[0,.58,45]],{x:f,y:d,n:18}),s([f,d,.57],[f,d,.64],.014,11,5);for(let f of[-.24,-.3]){n(0,[-.55,f,.07],.02,.02,1.1,f<-.27?11:31,{n:7});for(let d of[-.4,0,.4])t(d-.012,d+.012,f-.012,f+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[f,d]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,f,d],[-.62,f,d],.034,0,8,.04),s([-.62,f,d],[.2,f,d+.012],.04,0,8,.026),s([.2,f,d+.012],[.82,f,d+.03],.026,0,8,.004);for(let f of[-.66,.1])t(f-.02,f+.02,-.3,.12,0,.105,28);for(let f of[-.44,.3]){n(0,[f-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let d of[-.2,.2])t(f+d-.02,f+d+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let f=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],d=[.1,.17,.215,.225,.225,.18,.095,.006],u=M=>.155+.075*Math.max(0,(M-.35)/.77)**2+.03*Math.max(0,(-M-.6)/.5)**2;for(let M=0;M<f.length-1;M++){let[O,L]=[f[M],f[M+1]],[U,P]=[d[M],d[M+1]],m=u(O),_=u(L);for(let[b,I,S,R,N]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let w=I===1,B=w?m:I,V=w?_:I,Y=K=>K*S,nt=K=>K*R;a([[O,-Y(U),b],[L,-Y(P),b],[L,-nt(P),V],[O,-nt(U),B]],N),a([[L,Y(P),b],[O,Y(U),b],[O,nt(U),B],[L,nt(P),V]],N)}a([[O,-U,m-.022],[L,-P,_-.022],[L,P,_-.022],[O,U,m-.022]],20)}a([[f[0],d[0]*.86,-.15],[f[0],-d[0]*.86,-.15],[f[0],-d[0],u(f[0])],[f[0],d[0],u(f[0])]],26),t(-.24,.2,-.185,.185,.13,.25,0),t(-.2,.16,-.165,.165,.25,.35,0),t(0,.15,-.2,.2,.35,.43,0),t(.151,.154,-.17,.17,.375,.41,10);for(let M of[-.187,.187])t(-.2,.16,M-.001,M+.001,.175,.2,10);e([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[M,O]of[[-.62,1],[.52,-1]]){for(let L of[-.17,.17])t(M+L-.115,M+L+.115,-.105,.105,.12,.175,19),t(M+L-.1,M+L+.1,-.09,.09,.175,.188,2);s([M,0,.12],[M,0,.72],.016,7,6,.01),s([M,-.09,.6],[M,.09,.6],.008,7,5);for(let L of[-.3,.3])for(let U of[-.05,.05])s([M+Math.sign(L)*.02,U*.6,.24],[M+L,U*1.5,.52],.008,7,5,.006)}for(let M of[-.17,.17])e([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:M,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),t(-.13,.13,-.022,.022,1,1.035,10);for(let f of[-.1,0,.1])t(f-.032,f+.032,-.045,-.018,.985,1.045,47,13)})}var Ua=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},ec=i=>i.L*1.04/2,Zd=.58,Br=i=>i.L>5,Kh=i=>Br(i)?[i.w*ec(i)/2,-i.w*ec(i)/2]:[0],Jd=i=>Ua(i,Kh(i)[0],-Zd),nc=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo";function Qd(i,t,e,n,s,r,a){let o=i.kai;if(!o)return;let l=e.t,c=o.a/1e3,h=o.p[2]/100,g=ec(o),p=R=>r(n*997,R),x=Kh(o),y=0,f=(R,N,w,B=1,V=0,Y=ni,nt=ni,K=.034)=>{let[J,ot]=Ua(o,N,w);s(`kai${n}.${R}${y++}`,R,J,ot,h+K,B,c+V,Y,nt,n,p(y))};if(o.j){let[R,N]=o.j;f("jetty",R/100,N/100+.8,1,0,ni,ni,-.02);for(let w of[-1,1])if(w<0||!a){let[B,V]=Ua(o,R/100+w*.36,N/100+.55+.3*(w>0));s(`kai${n}.b${w}`,l<8?"sailship":"fishing",B,V,0,l<8?.42:.8,c+Math.PI/2*(w>0?1:-1),ni,ni,n,.5)}}if(x.length>1){let[R,N]=Ua(o,x[1],-Zd);s(`moor${n}`,nc(l,p(3*l),e.green),R,N,0,1,c+(p(4)<.5?0:Math.PI),ni,ni,n,.5)}if(t.age<1){o.s.forEach((R,N)=>{let w=Math.max(1.6,R/100+.22),B=Math.ceil(w/1.6);for(let V=0;V<B;V++)f("jetty",x[N],-.12+.8+(B>1?(w-1.6)*V/(B-1):0),1,0,ni,ni,-.02);f("goods",x[N]+.55,R/100+.55,.8)});return}let d=Lv[l<5?0:l<11?1:2],u=l>11&&t.age>2;for(let R=0;R<o.L;R++)for(let N=0;N<o.D;N++)f(N?"apron":"kai",-g+(R+.5)*1.04,N*1.04,1,0,d,ni,0);if(o.g){let[R,N,w,B]=o.g,V=Math.hypot(w-R,B-N)/100,Y=Math.max(1,Math.ceil((V+.1)/.5)),nt=Math.atan2(B-N,w-R)-Math.PI/2;for(let K=0;K<Y;K++){let J=(K+0)/Y;s(`kai${n}.g${K}`,"apron",(R+(w-R)*J)/100,(N+(B-N)*J)/100,h-.004,.52,nt,[.45,.46,.48],ni,n,.5)}}for(let R of u?o.L>6?[-g*.62,0,g*.62]:Br(o)?[-g/2,g/2]:[0]:Br(o)?[-g*.62,0,g*.62]:[-g*.45,g*.45])f(u?"crane2":"crane1",R,.425,u?.85:1.05);let M=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",O=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),L=t.k.sea&&t.k.sea.length&&l>12,U=e.green>0||t.k.efuel||t.k.ammonia,P=[U&&"greentanks",O&&(l<12?"oiltanks":"tanks"),O&&l>11&&o.D>2&&Br(o)&&"tanks"].filter(R=>R),m=o.D>2,_=m?1.36:1.48,b=Math.max(2,Math.floor((2*g+.1)/1.25)),I=[...Array(b)].map((R,N)=>-g+(N+.5)*2*g/b),S=[];for(M&&S.push("coalheap"),L&&o.L>3&&S.push("windparts"),M&&!u&&b>4&&S.push("coalheap");S.length<b;)S.push(u?"boxes":"goods");if(m||(S[b-1]="ware",b>2&&P.length&&(S[b-2]=P[0])),I.forEach((R,N)=>{let w=S[(N*2+(N*2>=b&&b%2===0?1:0))%b];w==="ware"?f(w,R,_,.92,0,Yd[1],Kd[0]):f(w,R,_,w.endsWith("tanks")?.72:w==="boxes"?.96:w==="windparts"?.72:.94,w==="boxes"&&p(N)<.5?Math.PI:0)}),m){let R=Math.max(2,Math.floor(2*g/1.42));for(let N=0;N<R;N++){let w=-g+(N+.5)*2*g/R,B=R-1-N<R-1?P[R-1-N]:0;B?f(B,w,2.52,.76):f("ware",w,2.5,.96,0,Yd[(N+n)%3],Kd[N%2])}}if(l>4)for(let R of Br(o)?[-g+.12,0,g-.12]:[-g+.12,g-.12])f("floodlight",R,.9);f(t.ride>1?"lorry":"cart",I[0]+.62,m?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(p(8)<.5))}function jd(i,t,e,n,s,r){let a=i.kai;if(!a)return[];let o=ec(a),l=Kh(a),c=[],h=a.p[2]/100+(t.age<1?0:.04),g=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],p=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(t.age<1?l.map((y,f)=>[y+.05,(a.s[f]??100)/100+.28]):(Br(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,f],d)=>{if(t.age>0&&a.D<3&&f>1.9)return;let[u,M]=Ua(a,y,f);c.push({m:g[d%3],at:[u,M,h,a.a/1e3+(d%2?.6:-Math.PI/2)+s(e*71+d,3)],phase:9*s(e*71+d,4),c:p[(e+d)%4],k:.97+.1*s(d,5)})}),c}function ep({make:i,box:t,round:e,tube:n,rod:s,quad:r,hue:a,U:o}){let O=a("#c8743c"),L=a("#7b5cc4"),U=(R,N)=>{t(-R,R,-N,N,-.45,.012,8,0,0,120),t(-R+.03,R-.03,-N+.03,N-.03,.012,.02,9)},P=(R,N,w,B=6)=>{for(let V=1;V<R.length;V++)s(R[V-1],R[V],N,w,B)},m=(R,N,w,B,V)=>e(Array.from({length:9},(Y,nt)=>{let K=(nt/8-.5)*3.14159;return[Math.cos(K)*B,Math.sin(K)*B,V]}),{x:R,y:N,z:w,n:14}),_=(R,N,w,B,V,Y,nt)=>{t(R,N,w,B,0,V,Y),t(R-.012,N+.012,w-.012,B+.012,V-.13,V-.07,nt),t(R-.015,N+.015,w-.015,B+.015,V,V+.03,10);let K=Math.round((N-R)/.2);for(let J=0;J<K;J++){let ot=R+(J+.5)*(N-R)/K;for(let Z of[w-.004,B+.004])t(ot-.05,ot+.05,Z-.004,Z+.004,.12,.28,J%3?47:32,J%3?13:0)}for(let J of[R-.004,N+.004])for(let ot of[w+.14,B-.14])t(J-.004,J+.004,ot-.05,ot+.05,.12,.28,47,13)},b=(R,N,w,B,V,Y,nt=24)=>{for(let K=0;K<nt;K+=2){let J=Z=>[Math.cos(Z/nt*6.28319),Math.sin(Z/nt*6.28319)],ot=[J(K),J(K+1),J(K+2)];r([[R,N,w],...ot.map(([Z,ht])=>[R+Z*B,N,w+ht*B])],[0,-1],V,Y,[245,245,245,245]),ot.forEach(([Z,ht],Q)=>{o[o.length-6+2*Q]=Math.round(Z*64),o[o.length-5+2*Q]=Math.round(ht*64)})}},I=(R,N,w,B,V,Y,nt=20)=>{for(let K=0;K<nt;K++){let[J,ot]=[K/nt*6.28319,(K+1)/nt*6.28319],Z=(ht,Q)=>[R+Q*Math.cos(ht),N,w+Q*Math.sin(ht)];r([Z(J,B),Z(J,V),Z(ot,V),Z(ot,B)],[0,-1],Y,0,[235,235,235,235])}},S=R=>{t(R-.42,R+.42,-.27-.18,-.27+.18,0,.09,8),n(1,[R,-.27-.13,.53],.385+.07,.385+.07,.26,10,{n:20,cap:-1}),I(R,-.27-.13,.53,.385,.385+.07,10),n(1,[R,-.27-.13,.53],.385,.385,.1,34,{n:20,cap:-1}),b(R,-.27-.045,.53,.385,0,20);for(let V of[-1,1])s([R+V*.53,-.27-.1,.53],[R+V*.035,-.27-.1,.53],.02,O,6),t(R+V*.5-.045,R+V*.5+.045,-.27-.11,-.27+.11,.06,.53+.07,10),n(2,[R+V*.22,-.27+.01,.53+.385+.14],.115,.115,.19,O,{n:12}),n(2,[R+V*.22,-.27+.01,.53+.385+.225],.119,.119,.02,34,{n:12,cap:-1});t(R-.44,R+.44,-.27-.085,-.27+.105,.53+.385+.045,.53+.385+.15,10),t(R-.36,R+.36,-.27-.085,-.27+.105,.53+.385+.32,.53+.385+.385,10)};i("arc",()=>{U(1.26,.94),_(-1.12,.28,.24,.8,.66,5,10);for(let R of[-.66,.36])S(R);for(let R of[.52,-.04]){n(2,[1.01,R,0],.195,.176,1.44,53,{n:12,cap:9});for(let N of[.22,.62,1.02,1.4])n(2,[1.01,R,N],.206,.206,.03,10,{n:12,cap:-1})}P([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.04,11),P([[1.01,.52,1.42],[1.01,.46,1.6],[1.01,.02,1.6],[1.01,-.04,1.42]],.032,11),e([[.2,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.6,n:9})}),i("pyro",()=>{U(1.24,.94),_(-1.08,-.22,.22,.76,.56,45,L);for(let w of[.4,1.97,3.54,5.11])s([.14+.3*Math.cos(w),.14+.3*Math.sin(w),0],[.14+.23*Math.cos(w),.14+.23*Math.sin(w),1.14],.022,11,5);for(let w of[.44,1.06])n(2,[.14,.14,w],.31,.31,.022,11,{n:16});e([[.05,.14,34],[.17,.37,34],[.19,.37,45],[.19,.56,45]],{x:.14,y:.14,n:16}),e([[.165,.56,0],[.165,.84,0]],{x:.14,y:.14,n:18,k:21});for(let w=0;w<8;w++){let B=w/8*6.28319+.2;s([.14+.178*Math.cos(B),.14+.178*Math.sin(B),.55],[.14+.178*Math.cos(B),.14+.178*Math.sin(B),.85],.02,45,4)}e([[.19,.84,45],[.19,1.14,45],[.15,1.14,10],[.11,1.22,10],[0,1.22,10]],{x:.14,y:.14,n:16});for(let w of[.2,2.3,4.4]){let B=[.14+.15*Math.cos(w),.14+.15*Math.sin(w),1.52];s([.14+.035*Math.cos(w),.14+.035*Math.sin(w),1.14],B,.026,34,6),P([B,[.14-.18,.14+.24,1.3+.03*w],[-.46,.48,.6]],.01,O,4)}m(.88,.46,.5,.27,45);for(let w of[.6,2.2,3.7,5.3])s([.88+.21*Math.cos(w),.46+.21*Math.sin(w),0],[.88+.2*Math.cos(w),.46+.2*Math.sin(w),.34],.016,11,5);P([[.14+.18,.14,.96],[.56,.22,.96],[.78,.38,.72]],.026,30),e([[.29,0,22],[.29,.18,22],[.29,.18,45],[.22,.26,45],[.12,.32,45],[0,.34,45]],{x:-.76,y:-.44,n:16}),P([[-.48,-.42,.14],[-.2,-.2,.14],[-.12,.1,.44],[.14-.18,.14,.47]],.026,22),e([[.38,0,34],[.31,.11,34],[.17,.24,34],[.05,.32,34],[0,.33,34]],{x:.1,y:-.56,n:12,sy:.82});for(let w of[-.24,-.56]){n(0,[.66,w,.15],.105,.105,.44,45,{n:10});for(let B of[.74,1.02])t(B-.02,B+.02,w-.07,w+.07,0,.08,11)}}),i("split",()=>{U(1.24,.94),_(-1.02,.4,.42,.82,.56,45,29);for(let R=0;R<4;R++){let N=-.9+.38*R,w=-.26;n(2,[N,w,.04],.112,.112,.14,11,{n:14}),e([[.085,.18,0],[.085,.9,0]],{x:N,y:w,n:16,k:22});for(let B of[.35,.71])n(2,[N,w,B],.097,.097,.016,11,{n:14,cap:-1});n(2,[N,w,.9],.112,.112,.13,11,{n:14}),s([N,w,1.02],[N,w,1.09],.024,11,6),t(N-.075,N+.075,-.165,.2,.45,.6,O);for(let B of[-1,1])t(N+B*.115-.022,N+B*.115+.022,w-.105,w+.1,.45,.6,O);t(N-.135,N+.135,.19,.39,.02,.7,45),t(N-.138,N+.138,.186,.394,.6,.65,29)}n(0,[-1.06,-.26,.09],.026,.026,1.42,11,{n:7}),n(0,[-1.06,-.26,1.09],.03,.03,1.42,11,{n:7}),P([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.03,11);for(let[R,N,w,B]of[[.7,.32,.115,1.2],[1.02,.5,.09,.94]]){e([[w,0,45],[w,B,45],[w*.6,B+.06,45],[0,B+.07,45]],{x:R,y:N,n:14});for(let V of[.4,B*.78])n(2,[R,N,V],w+.055,w+.055,.022,28,{n:12,cap:11})}P([[.7,.32,1.26],[.86,.4,1.32],[1.02,.5,1]],.022,11),e([[.23,0,45],[.23,.33,45],[.17,.38,45],[0,.4,45]],{x:.86,y:-.4,n:18});for(let R of[.12,.24])n(2,[.86,-.4,R],.234,.234,.014,11,{n:18,cap:-1});P([[1.02,.41,.26],[1,.1,.26],[.92,-.18,.26]],.022,29)})}var Nv="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(i=>[...i].map(Number)),Dv=1.28,tp={split:[2,[-.71,-.3,.54],[.05,-.3,.54]],pyro:[1,[.14,.1,.7]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};function np(i,t,e,n,s,r){let a=Nv[n],o=l=>l!==void 0&&!e.has(l)&&!!t[l];for(let[l,c]of Object.keys(tp).entries()){let h=i[c];if(h)for(let g=0;g<Math.min(h[0],2);g++){let p=a[l+3*g];if(o(p)||(p=a.find(o)),p===void 0)break;e.add(p);let x=h[1]*Dv,y=s(c,c,t,p,x);if(!y)continue;let[f,...d]=tp[c],u=Math.cos(y[3]),M=Math.sin(y[3]);for(let[O,L,U]of d)r.push([y[0]+(O*u-L*M)*x,y[1]+(O*M+L*u)*x,y[2]+U*x,100+20*f+n])}}}var Uv=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},mt=(i,t)=>Uv(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),Fv=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Rn=i=>i.map(Fv),At=[1,1,1],ic=[Rn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Rn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Rn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Rn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Rn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Rn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Rn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],$h=[Rn(["#b5543c"]),Rn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Rn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Rn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Rn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Rn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Rn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],ip=Rn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Zh=Rn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),Ov={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},Bv=[0,.8,.62,.28,.36,.26,.5],sp=[.28,.42,.56,.7,.86,.95,1];var sc=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]],Rs=(i,t)=>Math.max(2,Math.min(i.b.length,Math.round(i.b.length*(.62*sp[t.age]+.38*Math.min(1,Math.sqrt(t.grown)))))),Fa={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Jh(i,t,e){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,h,g,p,x,y=1,f=0,d=At,u=At,M=13,O=0)=>n.push({key:c,m:h,x:g,y:p,z:x,s:y,a:f,A:d,B:u,t:M,seed:O});return o.forEach((c,h)=>{let g=t.areas[h],p=Math.cos(c.a/1e3),x=Math.sin(c.a/1e3),y=Rs(c,g),f=c.b.length,d=g.age,u=h*997,M=(_,b,I)=>[_[0]/100+b*p-I*x,_[1]/100+b*x+I*p,_[2]/100];for(let _=0;_<y;_++){let b=c.b[_],I=b[3],S=b[5]+u,R=b[4]===15,N=0;for(;N<d&&_>=sp[N]*f;)N++;let w=Math.min(N,d);for(let Z=w+1;Z<=d;Z++)(mt(S,Z)<Bv[Z]*(I===1&&Z<6&&Z>3?.45:1)||I===4&&Z>w)&&(w=Z);let B=`p${h}.${_}`;for(let Z=0;Z<4;Z++)if(b[4]>>Z&1){let[ht,Q,_t]=M(b,0,0);s.push({key:B+Z,x:ht,y:Q,z:_t,s:1.525,a:c.a/1e3+[0,1,2,3][Z]*Math.PI/2,age:d,zone:I===5&&!g.rail?2:I,seed:mt(S,40),t:h})}((_&1)===0||f<8)&&a.push([b[0]/100,b[1]/100,b[2]/100+.8,h]);let V=Z=>ic[w][Math.floor(mt(S,60+Z)*ic[w].length)],Y=Z=>$h[w][Math.floor(mt(S,80+Z)*$h[w].length)];if(I===0){let[Z,ht,Q]=M(b,.05,.72);l(B+"c",d>1&&f>14?"church2":"church",Z,ht,Q,.92,c.a/1e3,At,At,h);let[_t,Mt,kt]=M(b,0,-.55);d<4?l(B+"m","market",_t,Mt,kt,1.05,c.a/1e3,At,At,h):l(B+"m","statue",_t,Mt,kt,1.1,0,At,At,h);for(let dt=0;dt<(e?3:6);dt++){let[Ut,te,Ht]=M(b,-1.05+dt*.42,-1.08);l(B+"t"+dt,"tree1",Ut,te,Ht,.62,0,At,At,h,mt(S,dt))}if(t.t>5){let[dt,Ut,te]=M(b,-.88,.06);l(B+"x","fir",dt,Ut,te,1,0,At,At,h,.5)}if(t.t>4)for(let dt=0,Ut=Math.abs(p)>.707;dt<5;dt++){let[te,Ht,ce]=Ut?M(b,.98,-.98+dt*.16):M(b,-.98+dt*.16,-.98);l(B+"y"+dt,dt%2?"bikeb":"bike",te,Ht,ce,.56,c.a/1e3+(Ut?0:-Math.PI/2)+(mt(S,dt+91)-.5)*.3,ip[Math.floor(mt(S,dt+92)*ip.length)],At,h,mt(S,dt))}continue}if(g.ride>3&&I<4&&R&&_%3===1){let[Z,ht,Q]=M(b,1.17,_%2?.58:-.58);l(B+"ch","charger",Z,ht,Q,1.15,c.a/1e3,At,At,h)}if(I===5&&g.rail){let[Z,ht,Q]=M(b,0,.25);l(B+"s","station",Z,ht,Q,1,c.a/1e3,At,At,h);let[_t,Mt,kt]=M(b,-.75,-.75);l(B+"h",d<2?"house1":d<4?"row3":"funkis",_t,Mt,kt,.95,c.a/1e3,V(1),Y(1),h,mt(S,3));let[dt,Ut,te]=M(b,.75,-.72);l(B+"h2",d<2?"house2":d<5?"row2":"office",dt,Ut,te,.95,c.a/1e3,V(2),Y(2),h,mt(S,4));continue}let nt=I===5?2:I,K=Ov[nt][w].split(" "),J=K[Math.floor(mt(S,w*7+1)*K.length)],ot=Math.floor(mt(S,5)*4)*Math.PI/2;if(_===2&&d>1&&nt===1&&R&&f>9){let[Z,ht,Q]=M(b,0,.5);l(B+"th","townhall",Z,ht,Q,1.25,c.a/1e3,At,At,h,mt(S,2));for(let _t=0;_t<4;_t++){let[Mt,kt,dt]=M(b,-.9+_t*.6,-.75);l(B+"t"+_t,"tree2",Mt,kt,dt,.7,0,At,At,h,mt(S,_t))}continue}if(J[0]==="+"&&R){let Z=J.slice(1),[ht,Q,_t]=M(b,0,0),Mt=["factory","hall","hallpv"].includes(Z),kt=c.a/1e3+(Mt?mt(S,9)<.5?0:Math.PI:ot);if(Mt){let[dt,Ut]=M(b,0,.42);l(B+"b",Z,dt,Ut,_t,.98,kt,V(0),Y(0),h,mt(S,3));let[te,Ht]=M(b,-.7,-.95);l(B+"b2",d<3?"workshop":d<6?"tanks":"battery",te,Ht,_t,d<3?.8:.62,c.a/1e3,V(1),Y(1),h,mt(S,4))}else l(B+"b",Z,ht,Q,_t,Z==="farm"?1:.98,kt,V(0),Y(0),h,mt(S,3));if(Z==="block")for(let dt=0;dt<(e?1:3);dt++){let Ut=mt(S,dt+50)*6.3,[te,Ht,ce]=M(b,(.12+.2*dt)*Math.cos(Ut),(.12+.2*dt)*Math.sin(Ut));l(B+"t"+dt,dt===1?"tree2":"tree1",te,Ht,ce,.62+.3*mt(S,dt+53),0,At,At,h,mt(S,dt+56))}if(Fa[Z]&&g.stack>0&&r.push({i:h,m:Z,x:ht,y:Q,z:_t,a:kt,s:.98,p:g.stack*Fa[Z],d:g.stackd,w:[ht,Q]}),Z==="farm")for(let dt=0;dt<2;dt++){let[Ut,te,Ht]=M(b,-1.1+2.2*dt,-1.05+mt(S,dt)*.5);l(B+"t"+dt,"tree1",Ut,te,Ht,1,0,At,At,h,mt(S,dt+20))}continue}if(J[0]==="="&&R){for(let Z=0;Z<2;Z++){let[ht,Q,_t]=M(b,0,Z?.66:-.6);l(B+"b"+Z,J.slice(1),ht,Q,_t,.98,c.a/1e3,V(Z),Y(Z),h,mt(S,Z+3))}for(let Z=0;Z<4;Z++){let[ht,Q,_t]=M(b,-1+Z*.66,.05);l(B+"t"+Z,"tree1",ht,Q,_t,.85,0,At,At,h,mt(S,Z))}continue}if(R&&nt>0&&nt<4&&mt(S,71)<(e?.45:.7)){let[Z,ht,Q]=M(b,(mt(S,72)-.5)*.34,(mt(S,73)-.5)*.34);l(B+"sn","snowman",Z,ht,Q,.8,mt(S,74)*1.6-.8,At,At,h,.5)}for(let Z=0;Z<4;Z++){if(!(b[4]>>Z&1))continue;let ht=K[Math.floor(mt(S,Z*11+w*3+2)*K.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(ht)&&(ht=nt===4?w<3?"workshop":"silo":K.find(te=>!/^[+=.]/.test(te))||"house1");let Q=w===0?.22:.05,[_t,Mt,kt]=M(b,sc[Z][0]+(mt(S,Z+30)-.5)*Q,sc[Z][1]+(mt(S,Z+34)-.5)*Q),dt=w===0?(mt(S,Z+50)-.5)*1.1:0,Ut=c.a/1e3+(Z<2?0:Math.PI)+dt;if(ht==="."){for(let te=0;te<(e?1:3);te++)l(B+Z+"g"+te,mt(S,te+Z*5)<.5?"tree1":"tree2",_t+(mt(S,te+Z*9+90)-.5)*.9,Mt+(mt(S,te+Z*9+95)-.5)*.9,kt,.85+.4*mt(S,te+70),0,At,At,h,mt(S,te+71));continue}if(l(B+Z,ht,_t,Mt,kt,w===0?1.04:.98,Ut,V(Z),Y(Z),h,mt(S,Z+13)),Fa[ht]&&g.stack>0&&r.push({i:h,m:ht,x:_t,y:Mt,z:kt,a:Ut,s:.98,p:g.stack*Fa[ht],d:g.stackd}),Z===0&&g.hearth>0&&w<5&&(_&1)===0&&r.push({i:h,x:_t+.15*p,y:Mt+.15*x,z:kt+[.82,.95,1.45,1.3,1.3][w],r:.055,p:g.hearth,d:g.hearthd}),!e&&(d===0||d>4||Z===1&&nt>1)){let[te,Ht,ce]=M(b,sc[Z][0]*1.86,sc[Z][1]*1.86);l(B+Z+"t",d===0?"tree2":"tree1",te,Ht,ce,.62+.3*mt(S,Z+44),0,At,At,h,mt(S,Z+45))}}}if(d>1){let _=c.b[Math.min(f-1,Math.round(f*.55))];if(_[3]<4&&y>f*.55){let[b,I,S]=M(_,1.36,1.36);l(`w${h}`,"watertower",b,I,S,1.05,0,At,At,h)}}if(d>3&&f>12){let[_,b,I]=M(c.b[Math.min(y,f)-1],-1.3,1.3);l(`tv${h}`,"mast",_,b,I,1.2,.4,At,At,h)}Qd(c,g,t,h,l,mt,e),c.s.H.forEach((_,b)=>{let I=_[0]/100,S=_[1]/100,R=_[2]/100,N=_[3]/1e3;l(`f${h}.${b}`,"farm",I,S,R,.95,N,ic[0][b%3],d>1&&mt(u,b+77)<.18+d*.12?$h[1][b%3?0:1]:At,h,mt(u,b+90)),d>3&&l(`fs${h}.${b}`,"silo",I+1.35,S+.3,R,.6,N,At,At,h);for(let w=0;w<(e?2:4);w++)l(`ft${h}.${b}.${w}`,"tree1",I-1.3+mt(u+b,w)*.4,S-.9+w*.55,R,1.15,0,At,At,h,mt(u+b,w+9))});let O=(_,b)=>{let I=_[b];return I&&[I[0]/100,I[1]/100,(I[2]??0)/100,(I[3]??0)/1e3]},L=(_,b,I,S,R,N=0,w=0)=>{let B=O(I,S);if(B)return l(`${_}${h}.${S}`,b,B[0],B[1],B[2],R,B[3],ic[1][3],At,h,mt(u,S)),N>0&&r.push({i:h,m:b,x:B[0],y:B[1],z:B[2],a:B[3],s:R,p:N,d:w}),B},U=g.k,P=c.s,m=new Set;for(let[_,b]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let I=U[_];if(!I)continue;let[S,R,N]=I;for(let w=0;w<S;w++)m.add(b+4*w)&&L(_,N?"power1":_,P.S,b+4*w,N?R*1.05:R,(g.burn[_]||0)*Fa[_],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[_])}for(let[_,b,I]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let S=U[_];if(S)for(let R=0;R<Math.min(S[0],I?2:1);R++)L(_,_,P.X,b+R*I,S[1])}for(let[_,b]of[["nuclear",P.N],["abroad",P.C],["solheat",P.T],["geo",P.G],["soec",P.Y],["char",P.K]]){let I=U[_];if(!(!I||!b))for(let S=0;S<Math.min(I[0],b.length);S++)L(_,_,b,S,I[1])}np(U,P.S,m,h,L,a);for(let _=0;_<(U.wet||0);_++)L("wet","wet",P.L,_,1);g.net&&L("net",g.net==="hp"?"heatpumps":g.net==="wood"?"woodst":g.net==="gas"?"gasst":"power1",P.X,P.X.length-1,g.net==="hp"?1:.62,g.net==="hp"?0:.35,g.net==="coal"?.6:.15);for(let _=0;_<(U.windmill||0);_++){let b=L("mill","mill",P.M,_,1);b&&l(`mills${h}.${_}`,"sails",b[0]+Math.sin(b[3])*.36,b[1]-Math.cos(b[3])*.36,b[2]+1.62,1,b[3],At,At,h,mt(u,_+5))}for(let _=0;_<(U.watermill||0);_++){let b=L("wm","watermill",P.R,_,1.05);b&&l(`wmw${h}.${_}`,"wheel",b[0]-.63*Math.cos(b[3]),b[1]-.63*Math.sin(b[3]),b[2]+.21,1.05,b[3],At,At,h,mt(u,_+5))}for(let _=0;_<(U.turbine||0);_++)L("hy","hydro",P.R,P.R.length-1-_,1.05);for(let _=0;_<(U.biogas||0);_++)L("bio","biogas",P.B,_,1);for(let _=0;_<(U.sun||0);_++)L("pv","solar",P.P,_,1.05);(U.wind||[]).forEach((_,b)=>{let I=O(P.W,b);if(!I)return;let S=t.yaw+I[3]*.25,R=_<0?"tower0":"tower",N=i.hub[R],w=Math.abs(_);l(`wt${h}.${b}`,R,I[0],I[1],I[2],w,S,At,At,h,mt(u,b)),l(`wb${h}.${b}`,_<0?"vanes":"blades",I[0]-N[1]*-Math.sin(S)*w,I[1]+N[1]*Math.cos(S)*w,I[2]+N[2]*w,w,S,At,At,h,mt(u,b+300))}),(U.sea||[]).forEach((_,b)=>{let I=P.O[b];if(!I)return;let S=t.yaw+(mt(u,b)-.5)*.12,R=i.hub.towersea,N=I[0]/100,w=I[1]/100;l(`ot${h}.${b}`,"towersea",N,w,0,_,S,At,At,13,mt(u,b)),l(`ob${h}.${b}`,"blades",N+R[1]*Math.sin(S)*-_,w+R[1]*Math.cos(S)*_,R[2]*_,_*1.06,S,At,At,13,mt(u,b+300))});for(let _=0;_<(U.forest||0);_++){let b=O(P.F,_);if(!b)continue;let I=e?9:19;for(let S=0;S<I;S++){let R=1.75*Math.sqrt((S+.5)/I),N=S*2.4+_;l(`wo${h}.${_}.${S}`,mt(u+_,S)<.45?"pine":"tree1",b[0]+R*Math.cos(N),b[1]+R*Math.sin(N),b[2],1.05+.5*mt(u+_,S+40),0,At,At,h,mt(u+_,S+60))}}}),t.store&&t.store.forEach((c,h)=>c&&l(`ccs${h}`,"platform",i.ccs[h][0],i.ccs[h][1],0,1.25,.3,At,At,13)),{out:n,plots:s,smoke:r,glow:a}}function rp(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=[],c=t["m.P"].length/3,h=t["m.I"].length,g=b=>Math.round(b/8*32767),p=(b,I,S,R,N)=>{let w=c+e.length/3;for(let[B,V]of b.entries())e.push(g(V[0]),g(V[1]),g(V[2])),n.push(I[0]*127,I[1]*127),s.push(S),r.push(R),a.push(N[B]),o.push(0,0);l.push(w,w+1,w+2,w,w+2,w+3)},x=(b,I,S,R,N,w,B,V=0,Y=0,nt=150)=>{let K=b+Y,J=I-Y,ot=S+Y,Z=R-Y,ht=[nt,nt,245,245];p([[b,S,N],[I,S,N],[J,ot,w],[K,ot,w]],[0,-1],B,V,ht),p([[I,S,N],[I,R,N],[J,Z,w],[J,ot,w]],[1,0],B,V,ht),p([[I,R,N],[b,R,N],[K,Z,w],[J,Z,w]],[0,1],B,V,ht),p([[b,R,N],[b,S,N],[K,ot,w],[K,Z,w]],[-1,0],B,V,ht),p([[K,ot,w],[J,ot,w],[J,Z,w],[K,Z,w]],[0,0],B,V,[255,255,255,255])},y=([b,I,S])=>{let R=Math.abs(b)+Math.abs(I)+Math.abs(S);return b/=R,I/=R,S>=0?[b,I]:[(1-Math.abs(I))*(b<0?-1:1),(1-Math.abs(b))*(I<0?-1:1)]},f=(b,I,S,R)=>{let N=c+e.length/3;for(let w=0;w<2;w++)for(let B=0;B<b;B++){let[V,Y,nt]=I(B,w);e.push(g(V[0]),g(V[1]),g(V[2])),n.push(Y[0]*127,Y[1]*127),s.push(S),r.push(R),a.push(nt),o.push(0,0)}for(let w=0;w<b;w++){let B=(w+1)%b;l.push(N+w,N+B,N+b+B,N+w,N+b+B,N+b+w)}},d=0,u=(b,I)=>{let S=d=h+l.length;I(),i.models[b]={i:[S,h+l.length-S],f:[40,20]}},M=b=>{let I=i.pal.indexOf(b);return I<0?i.pal.push(b)-1:I},O=(b,I,S=0,R=235)=>{let N=b[0],w=b[1],B=b[3],V=[w[0]-N[0],w[1]-N[1],w[2]-N[2]],Y=[B[0]-N[0],B[1]-N[1],B[2]-N[2]];p(b,y([V[1]*Y[2]-V[2]*Y[1],V[2]*Y[0]-V[0]*Y[2],V[0]*Y[1]-V[1]*Y[0]]),I,S,[R,R,R,R])},L=(b,{x:I=0,y:S=0,z:R=0,f:N=1,n:w=12,k:B=0,sx:V=1,sy:Y=1,col:nt}={})=>{let K=b.map((J,ot)=>{let Z=b[Math.max(0,ot-1)],ht=b[Math.min(b.length-1,ot+1)],Q=ht[1]-Z[1],_t=Z[0]-ht[0],Mt=Math.hypot(Q,_t)||1;return[Q/Mt,_t/Mt]});if(!nt){for(let J=0;J<b.length-1;J++)f(w,(ot,Z)=>{let ht=J+Z,Q=ot/w*6.28319;return[[I+N*V*b[ht][0]*Math.cos(Q),S+N*Y*b[ht][0]*Math.sin(Q),R+N*b[ht][1]],y([K[ht][0]*Math.cos(Q)/V,K[ht][0]*Math.sin(Q)/Y,K[ht][1]+1e-4]),R+N*b[ht][1]<.03?170:245]},b[J][2],Array.isArray(B)?B[J]:B);return}for(let J=0;J<b.length-1;J++)for(let ot=0;ot<w;ot++){let Z=[ot/w*6.28319,(ot+1)/w*6.28319],ht=(dt,Ut)=>[I+N*V*b[Ut][0]*Math.cos(dt),S+N*Y*b[Ut][0]*Math.sin(dt),R+N*b[Ut][1]],Q=(dt,Ut)=>y([K[Ut][0]*Math.cos(dt)/V,K[Ut][0]*Math.sin(dt)/Y,K[Ut][1]+1e-4]),_t=nt?nt(J,(Z[0]+Z[1])/2):b[J][2],Mt=c+e.length/3,kt=[[Z[0],J],[Z[1],J],[Z[1],J+1],[Z[0],J+1]];for(let[dt,Ut]of kt){e.push(...ht(dt,Ut).map(g));let te=Q(dt,Ut);n.push(te[0]*127,te[1]*127),s.push(_t),r.push(Array.isArray(B)?B[J]:B),a.push(R+N*b[Ut][1]<.03?170:245),o.push(0,0)}l.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3)}},U=(b,I,S,R,N,w,{n:B=10,k:V=0,cap:Y=w}={})=>{let nt=(ot,Z,ht)=>{let Q=[0,0,0];return Q[b]=ht,Q[(b+1)%3]=Z*Math.cos(ot),Q[(b+2)%3]=Z*Math.sin(ot),[I[0]+Q[0],I[1]+Q[1],I[2]+Q[2]]},K=ot=>{let Z=[0,0,0];return Z[(b+1)%3]=Math.cos(ot),Z[(b+2)%3]=Math.sin(ot),y(Z)},J=ot=>{let Z=[0,0,0];return Z[b]=ot,y(Z)};f(B,(ot,Z)=>{let ht=ot/B*6.28319;return[nt(ht,Z?R:S,Z?N:0),K(ht),225]},w,V);for(let[ot,Z,ht]of[[S,0,-1],[R,N,1]]){if(Y<0||ot<1e-4)continue;let Q=c+e.length/3,_t=J(ht);for(let Mt=0;Mt<B;Mt++)e.push(...nt(Mt/B*6.28319,ot,Z).map(g)),n.push(_t[0]*127,_t[1]*127),s.push(Y),r.push(0),a.push(235),o.push(0,0);for(let Mt=1;Mt<B-1;Mt++)ht>0?l.push(Q,Q+Mt,Q+Mt+1):l.push(Q,Q+Mt+1,Q+Mt)}},P=(b,I,S,R,N=5,w=S,B=0)=>{let V=[I[0]-b[0],I[1]-b[1],I[2]-b[2]],Y=Math.hypot(...V)||1;V.forEach((ht,Q)=>V[Q]=ht/Y);let nt=Math.abs(V[2])<.9?[0,0,1]:[1,0,0],K=(ht,Q)=>[ht[1]*Q[2]-ht[2]*Q[1],ht[2]*Q[0]-ht[0]*Q[2],ht[0]*Q[1]-ht[1]*Q[0]],J=K(nt,V),ot=Math.hypot(...J);J.forEach((ht,Q)=>J[Q]=ht/ot);let Z=K(V,J);f(N,(ht,Q)=>{let _t=ht/N*6.28319,Mt=Math.cos(_t),kt=Math.sin(_t),dt=[0,1,2].map(Ht=>J[Ht]*Mt+Z[Ht]*kt),Ut=Q?I:b,te=Q?w:S;return[dt.map((Ht,ce)=>Ut[ce]+Ht*te),y(dt),235]},R,B)},m=b=>{let I=Math.cos(b),S=Math.sin(b),R=l[d-h]-c,N=1e9;for(let w=R;w<e.length/3;w++){let B=e[3*w],V=e[3*w+2];e[3*w]=Math.round(B*I-V*S),e[3*w+2]=Math.round(B*S+V*I),N=Math.min(N,e[3*w+2]);let Y=n[2*w]/127,nt=n[2*w+1]/127,K=1-Math.abs(Y)-Math.abs(nt);K<0&&([Y,nt]=[(1-Math.abs(nt))*(Y<0?-1:1),(1-Math.abs(Y))*(nt<0?-1:1)]);let J=y([Y*I-K*S,nt,Y*S+K*I]);n[2*w]=J[0]*127,n[2*w+1]=J[1]*127}for(let w=R;w<e.length/3;w++)e[3*w+2]-=N};function _(){if(c+e.length/3>65535)throw new Error("too many corners: "+(c+e.length/3));let b=(I,S,R)=>{let N=new S(t[I].length+R.length);N.set(t[I]),N.set(R,t[I].length),t[I]=N};b("m.P",Int16Array,e),b("m.N",Int8Array,n),b("m.C",Uint8Array,s),b("m.K",Uint8Array,r),b("m.S",Uint8Array,a),b("m.U",Int8Array,o),b("m.I",Uint16Array,l)}return{P:e,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:g,oct:y,quad:p,box:x,face:O,round:L,tube:U,rod:P,make:u,lean:m,hue:M,done:_}}var Qi=0,Js=1,rc=2,Oa=3,ap=4,Cs=5,ac=6,Qh=7;var op=6.2;function lp(i,{mesh:t,own:e,small:n}){let s=i.n,r=i.points,a=new Uint8Array(r.length),o=i.bones.map(M=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[M]||[0,0,0]);a.set(r);for(let M=0;M<s;M++){let O=M*16,L=r[O+14]/255,U=[0,0,0,0,0],P=[0,0,0,0,0],m=0;for(let[b,I]of[[r[O+12],L],[r[O+13],1-L]]){let[S,,R]=o[b];U[S]+=I,P[S]+=R*I,b>0&&b<9&&(m+=I)}let _=0;for(let b=1;b<5;b++)U[b]>(_?U[_]:0)&&(_=b);a[O+12]=_,a[O+13]=255*(_>2?Math.abs(U[3]-U[4]):U[_]),a[O+14]=255*P[_],a[O+15]=255*m}let l=new Ii(new Uint16Array(a.buffer),8),c=new Ii(a,16),h=new jn(l,3,0,!0),g=new Ii(new Int8Array(a.buffer),16),p=new jn(g,2,6,!0),x=new jn(c,4,8,!0),y=new jn(c,4,12,!1),f=new pe(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),d={},u=n?90:150;for(let[M,O,L]of i.chunks){let U=new Zi,P=i.joints[M],m=R=>{let N=new Ss(new Float32Array(u*4),4);return N.setUsage(Ur),U.setAttribute(R,N),N},_=(R,N)=>[(P[R+"R"][1]+P[R+"L"][1])/2,(P[R+"R"][2]+P[R+"L"][2])/2],b=0,I=1e9;for(let R=O;R<O+L;R++)b=Math.max(b,i.idx[R]),I=Math.min(I,i.idx[R]);U.setIndex(new be(new Uint16Array(i.idx.subarray(O,O+L)),1)),U.setAttribute("position",h),U.setAttribute("aO",p),U.setAttribute("aC",x),U.setAttribute("aB",y);let S={c:0,g:U,P:m("iP"),R:m("iR"),A:m("iA")};S.m=t(U,e(vd,Wh,{uL:{value:f},uJ:{value:new pe(..._("S"),..._("E"))},uK:{value:new pe(..._("H"),..._("K"))}}),1),U.instanceCount=0,S.m.visible=!1,d[M]=S}return{has:M=>!!d[M],kinds:Object.keys(d),clear(){for(let M in d)d[M].c=0},add(M,O,L,U,P,m,_=0,b=0,I=[.6,.6,.6],S=13){let R=d[M];if(!R||R.c>=u)return;let N=4*R.c++;R.P.array.set([O,L,U,P/op],N),R.R.array.set([Math.cos(m),Math.sin(m),b%6283.1853,_],N),R.A.array.set([I[0],I[1],I[2],S],N)},flush(){for(let M in d){let O=d[M];if(O.g.instanceCount=O.c,O.m.visible=O.c>0,O.c)for(let L of[O.P,O.R,O.A])L.clearUpdateRanges(),L.addUpdateRange(0,O.c*4),L.needsUpdate=!0}}}}function cp(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let h=new cn,g=s.points,p=new Ii(new Uint16Array(g.buffer,g.byteOffset,g.length/2),8),x=new Ii(g,16),y=new Ii(new Int8Array(g.buffer,g.byteOffset,g.length),16);return h.setAttribute("position",new jn(p,3,0,!0)),h.setAttribute("aO",new jn(y,2,6,!0)),h.setAttribute("aC",new jn(x,4,8,!0)),h.setAttribute("aB",new jn(x,4,12,!1)),h.setIndex(new be(s.idx,1)),h})()),a=new Float32Array(252),o={uL:{value:new pe(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new pe},uTo:{value:new pe}},l=e(_d,yd,o),c=[0,1,2,3,4].map(()=>{let h=t(r,l,1);return h.visible=!1,h});return{P:i,show(h,g,p,x,y,f,d){i.matrices(d).forEach((M,O)=>a.set(M,O*12)),o.uAt.value.set(h,g,p,x/op),o.uTo.value.set(Math.cos(y),Math.sin(y),f,0);let u=i.parts();c.forEach((M,O)=>{M.visible=!!u[O],u[O]&&(M.range=u[O])})},ready(){c.forEach(h=>h.onBeforeRender=()=>{r.setDrawRange(h.range[0],h.range[1])})},hide(){c.forEach(h=>h.visible=!1)},gone(){c.forEach(h=>n.remove(h)),l.dispose()}}}var hp=(i,t,e)=>i<t?t:i>e?e:i;function up({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,h=Math.sin;t([[.8*c(o),.8*h(o),0],[1*c(o),1*h(o),0],[1*c(l),1*h(l),0],[.8*c(l),.8*h(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,h,g,p]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+h,-.012,.012,s+g,s+p,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function eu(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,a=t["m.I"],o=t["m.P"],l=0,c=0;for(let h=s;h<s+r;h++){let g=a[h]*3;l=Math.max(l,o[g+2]),c=Math.max(c,Math.abs(o[g]),Math.abs(o[g+1]))}return n.size=[l/32767*8,c/32767*8]}var oc=3.05,fp=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function zv(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=p=>{let x=p[0]/100-r,y=p[1]/100-a;return[Math.round((x*n+y*s)/oc),Math.round((-x*s+y*n)/oc)]},l=new Map,c=(p,x)=>p*4096+x,h=(p,x,y)=>{let f=c(p,x),d=l.get(f);if(!d){let u=(p-.5)*oc,M=(x-.5)*oc;l.set(f,d={x:r+u*n-M*s,y:a+u*s+M*n,z:y,to:new Set})}return d},g=[];for(let p=0;p<t;p++){let x=i.b[p],[y,f]=o(x),d=x[2]/100,u=[h(y,f,d),h(y+1,f,d),h(y+1,f+1,d),h(y,f+1,d)];for(let M=0;M<4;M++){let O=u[(M+1)%4];e([u[M].x,u[M].y],[O.x,O.y])&&(u[M].to.add(O),O.to.add(u[M]))}g.push({z:x[3],q:u})}return{B:g,all:[...l.values()].filter(p=>p.to.size)}}function kv(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===t)break;for(let o of a.to)e.has(o)||(e.set(o,a),n.push(o))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var jh=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],tu=i=>i<5?0:i<10?1:i<14?2:3,nu=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function dp(i,t,e,n,s=0,r=()=>!0,a=()=>!0){let o=Rs(i,t),l=zv(i,o,a),c=l.B.filter(u=>u.z>0&&u.z<4||u.z===5),h=l.B.filter(u=>u.z===4||u.z===0||u.z===1),g=[],p=fp[t.age<2?0:t.age<4?1:2],x=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(u=>[u[0]/100,u[1]/100,u[2]/100]),y=Math.round((n?46:80)*hp(.35+o/22,.4,1.5));if(!c.length||!h.length)return g;for(let u=0;u<y;u++){let M=c[Math.floor(mt(e*97+u,11)*c.length)],O=M.q[Math.floor(mt(e*97+u,12)*4)],L=mt(e*97+u,13)<(t.age<2?.42:t.age<4?.18:.07)&&x.length,U=null,P=null;if(L){P=x[Math.floor(mt(e*97+u,14)*x.length)];let N=1e9;for(let w of l.all){let B=Math.hypot(w.x-P[0],w.y-P[1]);B<N&&(N=B,U=w)}if(!U||!a([U.x,U.y],P))continue}else U=h[Math.floor(mt(e*97+u,15)*h.length)].q[Math.floor(mt(e*97+u,16)*4)];let m=kv(O,U);if(!m||m.length+(P?1:0)<2)continue;let _=(mt(e*97+u,17)<.5?-1:1)*(.3+.08*mt(e*97+u,37)),b=m.map((N,w)=>{let B=m[Math.min(m.length-1,w+1)],V=m[Math.max(0,w-1)],Y=Math.hypot(B.x-V.x,B.y-V.y)||1;return[N.x-(B.y-V.y)/Y*_,N.y+(B.x-V.x)/Y*_,N.z]});P&&b.push([P[0]+(mt(u,18)-.5)*1.2,P[1]+(mt(u,19)-.5)*1.2,P[2]]);let I=[0];for(let N=1;N<b.length;N++)I.push(I[N-1]+Math.hypot(b[N][0]-b[N-1][0],b[N][1]-b[N-1][1]));let S=I[I.length-1],R=L&&s<5?"farmer":jh[tu(s)][Math.floor(mt(u,20)*6)];g.push({m:R,p:b,L:I,len:S,v:.46+.24*mt(u,21),rest:3+7*mt(u,22),s:0,phase:mt(e*97+u,23)*(2*S/.6+16),c:p[Math.floor(mt(u,24)*p.length)],k:(/girl|boy/.test(R)?.68:.95)+.12*mt(u,25)})}let f=Math.cos(i.a/1e3),d=Math.sin(i.a/1e3);if(l.all.length)for(let u=0;u<(n?7:12);u++){let M=l.all[Math.floor(mt(e*53+u,31)*l.all.length)],O=mt(e*53+u,32)<.5?-1:1,L=mt(e*53+u,38)<.5?-1:1,U=mt(e*53+u,39)<.5,P=I=>{let S=U?L*I:O*.345,R=U?O*.345:L*I;return[M.x+S*f-R*d,M.y+S*d+R*f]},m=P(.62),_=P(1.1);if(!r(...m)||!r(..._))continue;let b=Math.atan2(_[1]-m[1],_[0]-m[0]);for(let I of[1,-1]){let S=I>0?m:_;g.push({m:jh[tu(s)][Math.floor(mt(u*2+(I>0?1:0),33)*5)],at:[S[0],S[1],M.z+.05,b+(I>0?0:Math.PI)],phase:9*mt(u*2+(I>0?1:0),34),c:p[Math.floor(mt(u*2+(I>0?1:0),35)*p.length)],k:.95+.12*mt(u,36)})}}return g}var iu=(i,t,e=0)=>{let n=jh[tu(i)][Math.floor(mt(t,40)*6)],s=fp[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(mt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*mt(t,42),phase:9*mt(t,43)}};function su(i,t){if(i.at)return[...i.at,1,0,Math.sin(t*.37+i.phase*3)>.72?Cs:Qi];let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],h=i.p[l+1],g=o[l+1]-o[l]||1,p=hp((r-o[l])/g,0,1);return[c[0]+(h[0]-c[0])*p,c[1]+(h[1]-c[1])*p,c[2]+(h[2]-c[2])*p+.05,Math.atan2(h[1]-c[1],h[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Js]}var ji=3.05,ii=.145,si=.37,Oi=ji-2*si,ru=(i,t,e)=>i<t?t:i>e?e:i,Gv={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function pp({make:i,box:t,round:e,tube:n,rod:s,hue:r}){let x=r("#2b2d31"),y=r("#f3ead6"),f=r("#c79a5b"),d=r("#5fd08a"),u=(U,P,m,_,b,I=11)=>{n(1,[U,P-b,m],_,_,2*b,x,{n:12});let S=P<0?-1:1;n(1,[U,P+S*b-(S<0?.003:0),m],_*.58,_*.58,.003,I,{n:8})},M=(U,P,m,_)=>{let I=(S,R,N)=>[U+R*Math.cos(S),P+N,m+R*Math.sin(S)];for(let S=0;S<14;S++){let R=S/14*6.28319,N=(S+1)/14*6.28319;s(I(R,_,0),I(N,_,0),.016,x,4)}for(let S=0;S<3;S++){let R=S*1.0472+.3;s(I(R,_,0),I(R+3.14159,_,0),.005,11,3)}s([U,P-.022,m],[U,P+.022,m],.018,11,5)},O=(U,P)=>{s([U,-.105,P],[U,.105,P],.011,11,4);for(let m of[-1,1])s([U-.002,m*.105,P],[U-.045,m*.115,P-.004],.014,x,4)},L=U=>()=>{let P=(m,_,b=.014)=>s(m,_,b,0,5,b,9);M(-.225,0,.15,.15),M(.235,0,.15,.15),P([-.225,.014,.15],[-.03,.014,.14]),P([-.03,0,.14],[-.092,0,.345]),P([-.03,0,.14],[.15,0,.33]),P([-.085,0,.32],[.148,0,.345]),P([-.225,0,.15],[-.088,0,.33],.01),P([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),O(.122,.458),t(-.15,-.03,-.034,.034,.345,.372,46,0,.008),t(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),U&&(t(.205,.335,-.07,.07,.325,.425,f,0,-.012),t(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",L(!1)),i("bikeb",L(!0)),i("boxbike",()=>{let U=(P,m,_=.014)=>s(P,m,_,0,5,_,9);M(-.3,0,.15,.15);for(let P of[-1,1])M(.3,P*.205,.13,.13);U([-.3,.014,.15],[-.11,.014,.14]),U([-.11,0,.14],[-.165,0,.345]),U([-.11,0,.14],[.08,0,.23]),U([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),O(.04,.446),t(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),t(.095,.505,-.165,.165,.105,.3,0,9,-.018),t(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{t(-.1,.096,-.032,.032,.024,.036,34),t(-.104,.026,-.039,.039,.034,.07,0,9,.002),t(.026,.09,-.024,.024,.034,.064,0,9,.004),t(.089,.094,-.021,.021,.03,.062,11,0,.002),t(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let U of[-.094,-.038,.016])for(let P of[-1,1])t(U,U+.006,P<0?-.0385:.034,P<0?-.034:.0385,.07,.098,0,9);t(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let U of[-1,1]){let P=U<0?-.054:.034,m=U<0?-.034:.054;for(let _ of[.06,-.066])t(_-.034,_+.034,P,m,.046,.055,0,9,.004),u(_,U*.045,.025,.025,.006,y);t(-.04,.034,P,m,.026,.031,34),n(0,[.078,U*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{t(-.205,.205,-.052,.052,.026,.072,0,9,.002),t(-.202,.202,-.05,.05,.072,.108,32);for(let U of[-.202,-.137,-.072,-.007,.058,.123,.194])t(U,U+.008,-.0515,.0515,.072,.108,y);t(-.205,.205,-.052,.052,.106,.123,y,0,.007),t(-.206,.206,-.0528,.0528,.068,.0725,y),t(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let U of[-1,1]){t(.2045,.207,U*.036-.008,U*.036+.008,.036,.046,47),t(-.207,-.2045,U*.036-.008,U*.036+.008,.036,.046,27);for(let P of[.128,-.118])u(P,U*.046,.026,.026,.008)}}),i("puff",()=>{let U=[];for(let P=0;P<=6;P++){let m=(P/6-.5)*3.14159;U.push([Math.cos(m),Math.sin(m),0])}e(U,{n:8,k:9})}),i("charger",()=>{t(-.03,.03,-.022,.022,0,.3,y,0,.003),t(.0295,.032,-.014,.014,.205,.265,d),t(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function mp(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(h,g,p)=>{let x=h*4096+g,y=o.get(x);if(!y){let f=(h-.5)*ji,d=(g-.5)*ji;o.set(x,y={x:r+f*n-d*s,y:a+f*s+d*n,z:p,out:[],by:null})}return y};for(let h=0;h<t;h++){let g=i.b[h];if(g[4]!==15)continue;let p=g[0]/100-r,x=g[1]/100-a,y=Math.round((p*n+x*s)/ji),f=Math.round((-p*s+x*n)/ji),d=g[2]/100,u=[c(y,f+1,d),c(y+1,f+1,d),c(y+1,f,d),c(y,f,d)],M=u.map((O,L)=>{let U=u[(L+1)%4],P=[(U.x-O.x)/ji,(U.y-O.y)/ji];return{A:O,B:U,d:P,r:[P[1],-P[0]],z:d,on:[]}});if(M.every(O=>[.1,.5,.9].every(L=>e(O.A.x+O.d[0]*L*ji+O.r[0]*.2,O.A.y+O.d[1]*L*ji+O.r[1]*.2))))for(let O of M)O.A.out.push(O),l.push(O)}return l}function Vv(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*si,2*si]:e<-.5?[3.14159*ii,4*ii]:n>0?[1.5708*(si-ii),1.657*(si-ii)]:[1.5708*(si+ii),1.657*(si+ii)]}function Hv(i,t){let e=i.a,n=i.to;if(t<=Oi){let U=si+t;return[e.A.x+e.d[0]*U+e.r[0]*ii,e.A.y+e.d[1]*U+e.r[1]*ii,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,a=ru((t-Oi)/s,0,1),o=e.B,l=o.x-e.d[0]*si+e.r[0]*ii,c=o.y-e.d[1]*si+e.r[1]*ii,h=o.x+n.d[0]*si+n.r[0]*ii,g=o.y+n.d[1]*si+n.r[1]*ii,p=a*a,x=p*a,y=2*x-3*p+1,f=x-2*p+a,d=3*p-2*x,u=x-p,M=6*p-6*a,O=3*p-4*a+1,L=3*p-2*a;return[y*l+f*r*e.d[0]+d*h+u*r*n.d[0],y*c+f*r*e.d[1]+d*g+u*r*n.d[1],Math.atan2(M*(c-g)+O*r*e.d[1]+L*r*n.d[1],M*(l-h)+O*r*e.d[0]+L*r*n.d[0])]}var Qs=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Ps={old:Qs(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Qs(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Qs(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Qs(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Qs(["#e3a52f"]),newbus:Qs(["#4fb889"]),box:Qs(["#d8543f","#3d7fb5","#e9b949"])};function gp(i,t,e,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?e<8?.24:e<11?.34:.46:e<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let h=mt(t*61+c,71),g=mt(t*61+c,72),p="cart";if(a){let M=e<11?.34:e<16?.24:.36,O=.11,L=e<8?0:.07,U=e<9?.12:0;p=h<M?e>=14&&h<M*.34?"boxbike":g<.5?"bike":"bikeb":h<M+O?"lorry":h<M+O+L?"bus":h<M+O+L+U?"cart":e<11?"oldcar":"car"}else e>=4&&h<(e<5?.3:.62)&&(p=g<.6?"bike":"bikeb");let x=n===5||n===4&&p==="car",y=p==="oldcar"?Ps.old:p==="car"?x?Ps.clean:Ps.petrol:p.startsWith("bike")?Ps.bike:p==="boxbike"?Ps.box:p==="bus"?n===5?Ps.newbus:Ps.bus:Ps.petrol,f=i[Math.floor((c+.15+.7*mt(t*61+c,73))/l*i.length)%i.length],d=Gv[p];if(f.on.some(M=>M.k!==void 0))continue;let u={id:t*61+c,k:p,a:f,s:.3+1.2*g,f:d[2]*(.94+.12*mt(t*61+c,74)),now:0,way:9*g,turns:0,big:0,len:d[1],size:d[0],c:y[Math.floor(mt(t*61+c,75)*y.length)],smoke:a&&!x&&/car|lorry|bus/.test(p),wait:0,hold:0,free:0};xp(u),f.on.push(u),r.push(u)}for(let c of i)c.on.length=0;return r}function xp(i){let t=i.a.B.out,e=t.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=mt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(mt(i.id*7+i.turns,82)*n.length)],i.bend=Vv(i.a,i.to)}function vp(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let g of s.a.on)g!==s&&g.s>s.s&&(l=Math.min(l,g.s-g.len/2-r));if(s.s>Oi-1.6)for(let g of s.to.on)g!==s&&(l=Math.min(l,Oi+a+g.s-g.len/2-r));if(o.out.length>1&&s.s<Oi&&r>Oi-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=t,l=Math.min(l,Oi-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let g=Math.cos(s.p[2]),p=Math.sin(s.p[2]),x=9;for(let y of e){let f=y[1]-s.p[0],d=y[2]-s.p[1],u=f*g+d*p;u>s.len*.35&&u<s.len/2+.55&&Math.abs(d*g-f*p)<.19&&(x=Math.min(x,u-s.len/2-.14))}x<9?(l=Math.min(l,x),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let c=n&&n(s)?0:s.f*(s.s>Oi?.8:1)*ru((l-.1)/.45,0,1);s.now+=ru(c-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let h=s.now*t;s.s+=h,s.way+=h,s.big=Math.min(1,s.big+t*1.5),s.s>=Oi+a&&(s.s-=Oi+a,s.a=s.to,xp(s))}for(let s of i)s.a.on.length=0,s.p=Hv(s,s.s),s.z=s.a.z}function _p({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:a,hue:o}){let u=o("#e7b13c"),M=(m,_,b,I,S,R=34,N=11)=>{n(1,[m,_-S,b],I,I,2*S,R,{n:12});let w=_<0?-1:1;n(1,[m,_+w*S-(w<0?.003:0),b],I*.55,I*.55,.003,N,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let m of[-1,1])t(-.207,.037,m<0?-.055:.048,m<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let m of[-1,1])M(-.12,m*.064,.044,.044,.006,19,21),t(.035,.165,m<0?-.031:.027,m<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let m of[.098,.106,.166,.174])t(m-.006,m+.006,m%.016<.008?-.024:.012,m%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let m of[-1,1])r((_=>m<0?_:_.reverse())([[.094,m*.0515,.086],[.14,m*.0515,.086],[.138,m*.0495,.116],[.096,m*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let m of[-1,1])t(.197,.201,m*.03-.007,m*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let m of[-1,1])t(-.202,.078,m<0?-.058:.052,m<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[m,_]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,m,_],.0135,.0135,.168,31,{n:8,cap:34});for(let m of[.15,-.07,-.146])for(let _ of[-1,1])M(m,_*.05,.03,.03,.009)});let O=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let m of[-1,1]){t(.107,.111,m*.032-.007,m*.032+.007,.04,.05,47),t(-.111,-.107,m*.032-.007,m*.032+.007,.04,.05,27);for(let _ of[.066,-.066])M(_,m*.042,.021,.021,.007)}};i("car",O),i("carup",()=>{O(),a(.62)});let L=(m,_,b,I)=>[[m,_,I],[m,b,I],[m,b,I]];i("plinth",()=>{e([...L(.52,0,.06,53),...L(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,u],[.4,.27,u],[.4,.31,u],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let m=.36,_=.17+m,b=[];for(let R=0;R<=10;R++){let N=(R/10-.5)*3.14159;b.push([Math.cos(N)*m,Math.sin(N)*m,30])}e(b,{z:_,n:18});let I=26,S=.42;for(let[R,N,w]of[[.47,.54,1]])for(let B=0;B<I;B++){let V=(K,J,ot)=>{let Z=J*Math.cos(K),ht=J*Math.sin(K);return[Z*Math.cos(S)-ot*Math.sin(S),ht,_+Z*Math.sin(S)+ot*Math.cos(S)]},Y=B/I*6.28319,nt=(B+1)/I*6.28319;for(let K of[.02,-.02])r((J=>K>0?J:J.reverse())([V(Y,R,K),V(Y,N,K),V(nt,N,K),V(nt,R,K)]),u);r([V(Y,N,-.02),V(nt,N,-.02),V(nt,N,.02),V(Y,N,.02)],u),r([V(nt,R,-.02),V(Y,R,-.02),V(Y,R,.02),V(nt,R,.02)],u)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,u],[.065,1.345,u],[0,1.4,u]],{n:9});let m=7,_=.032,b=[.66,1.27],I=nt=>.085*Math.sin(nt*5.4)*nt,S=nt=>nt>.68?(nt-.68)/.32*.21:0,R=(b[0]+b[1])/2,N=(nt,K,J)=>[.03+nt*.82,I(nt)+J,K-.05*nt*nt],w=()=>b[1],B=()=>b[0],V=nt=>R+S(nt),Y=nt=>R-S(nt);for(let nt=0;nt<m;nt++){let K=nt/m,J=(nt+1)/m;for(let[ot,Z]of[[B,Y],[V,w]]){for(let ht of[_,-_])r([N(K,ot(K),ht),N(J,ot(J),ht),N(J,Z(J),ht),N(K,Z(K),ht)],27);for(let ht of[ot,Z])(ht===B||ht===w||S(J)>0)&&r([N(K,ht(K),-_),N(J,ht(J),-_),N(J,ht(J),_),N(K,ht(K),_)],27);nt===m-1&&r([N(J,ot(J),-_),N(J,Z(J),-_),N(J,Z(J),_),N(J,ot(J),_)],27)}}}),i("wingwheel",()=>{for(let R=0;R<20;R++){let N=R/20*6.28319,w=(R+1)/20*6.28319,B=(V,Y,nt)=>[Y*Math.cos(V),nt,.52+Y*Math.sin(V)];r([B(N,.4,.055),B(w,.4,.055),B(w,.4,-.055),B(N,.4,-.055)],u),r([B(w,.31,.055),B(N,.31,.055),B(N,.31,-.055),B(w,.31,-.055)],u);for(let V of[1,-1])r([B(N,.31,V*.055),B(w,.31,V*.055),B(w,.4,V*.055),B(N,.4,V*.055)],u)}n(1,[0,-.09,.52],.095,.095,.18,u,{n:12});for(let R=0;R<8;R++){let N=R/8*6.28319+.39;s([.08*Math.cos(N),0,.52+.08*Math.sin(N)],[.32*Math.cos(N),0,.52+.32*Math.sin(N)],.026,u,5)}s([0,0,0],[0,0,.14],.1,u,10,.07);for(let R of[-1,1])for(let[N,w,B]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let V=R*.1,Y=.1*(R>0?1:-1)*0;r([[V,.07,.52+.1-N*.07],[V,.07,.52-.02-N*.07],[R*w*.86,.02,.52+B-.1],[R*w,.02,.52+B+.05]],u)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let m of[-1,1])s([.01,m*.035,.92],[0,m*.035,1.15],.014,27,5);e(Array.from({length:7},(m,_)=>{let b=(_/6-.5)*3.14159;return[Math.cos(b)*.105,Math.sin(b)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(m,_)=>{let b=(_/5-.5)*3.14159;return[Math.cos(b)*.052,Math.sin(b)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let U=(m,_,b)=>{for(let I of[-_,_])for(let S=1;S<m.length-1;S+=2)r([m[0],m[S],m[S+1],m[Math.min(S+2,m.length-1)]].map(([R,N])=>[R,I,N]),b);m.forEach(([I,S],R)=>{let[N,w]=m[(R+1)%m.length];r([[I,-_,S],[N,-_,w],[N,_,w],[I,_,S]],b)})},P=(m=.2,_=.1)=>e([[m,0,u],[m,_*.6,u],[m*.45,_,u],[0,_,u]],{n:12});i("sunface",()=>{P(),s([0,0,.08],[0,0,.4],.05,u,8),n(1,[0,-.075,.66],.27,.27,.15,u,{n:18});for(let _=0;_<12;_++){let b=_/12*6.28319+.262,I=(S,R)=>[S*Math.cos(b)-R*Math.sin(b),.66+S*Math.sin(b)+R*Math.cos(b)];U([I(.31,-.075),I(.31,.075),I(_%2?.5:.58,0)],.05,u)}}),i("bolt",()=>{P(.24),U([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,u),U([[-.1,.78],[.29,.78],[-.12,.07]],.085,u)}),i("arrow",()=>{e([[.4,0,u],[.4,.09,u],[.31,.12,u],[.27,.04,34],[0,.04,34]],{n:20}),U([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,u),U([[-.33,.62],[.33,.62],[0,.1]],.1,u)}),i("rotor",()=>{P(),s([0,0,.06],[0,0,.84],.055,u,8,.036),n(1,[0,-.12,.84],.075,.075,.17,u,{n:10});for(let m=0;m<3;m++){let _=1.5708+m*2.0944,b=(I,S)=>[I*Math.cos(_)-S*Math.sin(_),.84+I*Math.sin(_)+S*Math.cos(_)];U([b(.05,-.035),b(.18,-.085),b(.56,-.012),b(.56,.012),b(.05,.045)],.03,u)}}),i("keep",()=>{e([...L(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let m=0;m<8;m++){let _=m/8*6.28319;s([.29*Math.cos(_),.29*Math.sin(_),.99],[.29*Math.cos(_),.29*Math.sin(_),1.13],.062,1,4)}for(let m=0;m<8;m++){let _=m/8*6.28319;t(.29*Math.cos(_)-.04,.29*Math.cos(_)+.04,.29*Math.sin(_)-.04,.29*Math.sin(_)+.04,1.12,1.132,1)}}),i("snowman",()=>{e([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),e([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),e([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),e([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let m of[-.026,.026])t(m-.008,m+.008,-.077,-.062,.462,.478,34);for(let m of[.26,.31])t(-.009,.009,-.113,-.095,m,m+.018,34);for(let m of[-1,1])s([m*.085,0,.31],[m*.235,-.02,.4],.009,19,5),s([m*.19,-.012,.375],[m*.235,-.05,.42],.006,19,4);e([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),t(-.17,.17,-.17,.17,0,.07,20);for(let[m,_,b]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])e([[0,_,39],[m,_,39],[m*.92,_+.035,39],[0,b,39]],{n:13,k:15});for(let[m,_,b]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let I=0;I<b;I++){let S=I/b*6.283+_*5,R=m*.97*Math.cos(S),N=m*.97*Math.sin(S);t(R-.018,R+.018,N-.018,N+.018,_,_+.04,47,13)}e([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let m=(_,b,I)=>{n(2,[_,b,0],.035*I,.03*I,.2*I,19,{n:6});for(let[S,R,N]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,R*I,39],[S*I,R*I,39],[S*I,R*I,39],[0,N*I,39]],{x:_,y:b,n:9})};m(0,.02,1.25),m(.27,-.12,.86),m(-.25,-.1,.95)})}var yp={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var Cn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),zr=[0,0,0,0,0,0,0,0],au=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],Wv=i=>{let t=1;for(;i>au[t][0];)t++;let[e,n]=au[t-1],[s,r]=au[t];return(n+(r-n)*(i-e)/(s-e))%1};function ou(i,t){if(!(i>=0))return zr;i%=1;let e=i;t&&(i=Wv(i));let n=i>.5?Cn(.755,.86,i):1-Cn(0,.045,i),s=i>.5?Cn(.665,.75,i):1-Cn(.015,.085,i);return[Cn(.03,.1,i)*(1-Cn(.19,.3,i)),Cn(.49,.6,i)*(1-Cn(.7,.76,i)),s,n,i>.4?Cn(.455,.55,i):1-Cn(.02,.12,i),Cn(.745,.78,i)*(1-Cn(.93,.97,i)),Cn(.585,.62,i)*(1-Cn(.71,.75,i)),t?e>.5?Cn(.7,.88,e):1-Cn(0,.1,e):0]}var ae=400,ke=387,Sp=-190,Xv=200,qv=-172,Mp=205,lu=(Xv-Sp)/ae,Yv=14,Kv=9;function cu(i,t){let n=Math.max(ae,ke),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(ae*ke),l=t&&new Int32Array(ae*ke),c=(p,x,y)=>{let f=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let d=0;d<p;d++)s[d]=x(d);for(let d=1;d<p;d++){let u;for(;;){let M=r[f];if(u=(s[d]+d*d-(s[M]+M*M))/(2*d-2*M),u<=a[f]&&f>0)f--;else break}u<=a[f]?(r[f]=d,a[f+1]=1e9):(f++,r[f]=d,a[f]=u,a[f+1]=1e9)}f=0;for(let d=0;d<p;d++){for(;a[f+1]<d;)f++;let u=r[f];y(d,(d-u)*(d-u)+s[u],u)}},h=new Float32Array(ae*ke),g=t&&new Int32Array(ae*ke);for(let p=0;p<ae;p++)c(ke,x=>i[x*ae+p]?0:1e7,(x,y,f)=>{h[x*ae+p]=y,g&&(g[x*ae+p]=f*ae+p)});for(let p=0;p<ke;p++)c(ae,x=>h[p*ae+x],(x,y,f)=>{o[p*ae+x]=Math.sqrt(y),l&&(l[p*ae+x]=g[p*ae+f])});return t?[o,l]:o}function bp(i,t,e,n,s){let r=new Uint8Array(ae*ke),a=new Uint8Array(ae*ke);for(let c=0;c<ke;c++)for(let h=0;h<ae;h++)a[c*ae+h]=r[c*ae+h]=i[Math.min(e-1,Math.round((c+.5)/ke*e-.5))*t+Math.min(t-1,Math.round((h+.5)/ae*t-.5))];let o=new Uint8Array(ae*ke),l=450/32767;for(let c=0;c<s.length;c+=3){let h=[0,1,2].map(y=>(n[s[c+y]*3]*l-Sp)/lu),g=[0,1,2].map(y=>(Mp-n[s[c+y]*3+1]*l)/(Mp-qv)*ke),p=Math.max(0,Math.floor(Math.min(...g))),x=Math.min(ke-1,Math.ceil(Math.max(...g)));for(let y=p;y<=x;y++){let f=[];for(let d=0,u=2;d<3;u=d++)g[d]>y+.5!=g[u]>y+.5&&f.push(h[d]+(h[u]-h[d])*(y+.5-g[d])/(g[u]-g[d]));if(f.length>1)for(let d=Math.max(0,Math.floor(Math.min(...f)));d<=Math.min(ae-1,Math.ceil(Math.max(...f)));d++)o[y*ae+d]=1}}{let[c,h]=cu(a.map(x=>x?1:0),!0);for(let x=0;x<r.length;x++)!r[x]&&!o[x]&&c[x]*lu<Kv&&(r[x]=a[h[x]]);let g=new Uint8Array(ae*ke),p=[];for(let x=0;x<ae;x++)p.push(x,(ke-1)*ae+x);for(let x=0;x<ke;x++)p.push(x*ae,x*ae+ae-1);for(let x of p)g[x]=1;for(;p.length;){let x=p.pop(),y=x%ae;for(let f of[y?x-1:-1,y<ae-1?x+1:-1,x-ae,x+ae])f>=0&&f<ae*ke&&!g[f]&&!r[f]&&(g[f]=1,p.push(f))}for(let x=0;x<r.length;x++)!r[x]&&!g[x]&&!o[x]&&(r[x]=a[h[x]])}return function(h){let g=new Uint8Array(ae*ke),p=new Uint8Array(ae*ke);for(let u=0;u<g.length;u++)g[u]=r[u]&&h[r[u]-1]?1:0,p[u]=1-g[u];let x=cu(p),y=cu(g),f=new Float32Array(ae*ke),d=new Float32Array(ae*ke);for(let u=0;u<f.length;u++)f[u]=(g[u]?x[u]-.5:.5-y[u])*lu;for(let u=0;u<2;u++){for(let M=0;M<ke;M++)for(let O=0;O<ae;O++){let L=M*ae+O;d[L]=(f[O?L-1:L]+2*f[L]+f[O<ae-1?L+1:L])/4}for(let M=0;M<ke;M++)for(let O=0;O<ae;O++){let L=M*ae+O;f[L]=(d[M?L-ae:L]+2*d[L]+d[M<ke-1?L+ae:L])/4}}return Uint8Array.from(f,u=>Math.max(0,Math.min(255,127.5+u/Yv*127.5)))}}function hu(i,t){let e=i.ways.map(o=>({a:o.a,b:o.b,L:[t(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=Jd(i.towns[12].kai).map(o=>o*100),a=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of e)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let h=s.map(()=>1e9),g=[],p=new Set([o]);for(h[o]=0;p.size;){let f=-1;for(let d of p)(f<0||h[d]<h[f])&&(f=d);if(p.delete(f),f===l)break;for(let d of e){let u=d.a===f?d.b:d.b===f?d.a:-1;if(u<0)continue;let M=h[f]+d.len;M<h[u]&&(h[u]=M,g[u]=[d,f],p.add(u))}}let x=[];for(let f=l;f!==o&&g[f];f=g[f][1]){let d=g[f][0],u=d.b===g[f][1],M=d.L.map(O=>({p:O,back:u,sea:!!d.sea}));x.unshift(...u?M.reverse():M)}let y={L:x,len:x.reduce((f,d)=>f+d.p.len,0)};return n.set(c,y),y}}var $v=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Zv=.62,Jv=.02,Qv=i=>i<=0?0:Zv*$v(0,.35,i)+Jv*i,wp=64,Tp=62,jv=.1/4;function Ap({R:i,U:t,cam:e,picture:n,texture:s,meshes:r,ask:a}){let o=0,l=0,c=0,h=0,g=null,p=!1,x=null,y=2.6,f=new Uint8Array(wp*Tp),d=new ti(f,wp,Tp,Fn,sn);d.minFilter=d.magFilter=Xe,d.unpackAlignment=1,d.needsUpdate=!0;let u=L=>{let U=L.uniforms;U.uRise=t.uRise,U.uSurge=t.uSurge;let P=new vi({glslVersion:Di,uniforms:U,vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,defines:{...L.defines,RISE:1}});for(let m of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])P[m]=L[m];return P},M=()=>x=x||(async()=>{t.uRise={value:s(await n("rise"))},t.uSurge={value:d};let L=new gi;g=r.map(U=>{let P=u(U.material),m=new dn(U.geometry,P);return m.frustumCulled=!1,L.add(m),P}),await i.compileAsync(L,e)})().catch(L=>{throw x=null,L}),O=L=>{L!==p&&(p=L,r.forEach((U,P)=>{let m=U.material;U.material=g[P],g[P]=m}))};return{async to(L,{at:U,cells:P,quick:m}={}){if(await M(),P){for(let _=0;_<f.length;_++)f[_]=Math.round(Math.min(6.375,P[_])/jv);d.needsUpdate=!0}l=Math.max(0,L),h=U||0,y=m||2.6,(l>0||h>0)&&O(!0),a()},ready:M,get on(){return p},get level(){return o},get storm(){return c},step(L,U){if(!p)return;let P=U?1:1-Math.exp(-L*y),m=(_,b)=>Math.abs(b-_)<.004?b:_+(b-_)*P;o=m(o,l),c=m(c,h),t.uRs.value.set(o,Qv(Math.max(o,c*3)),c,0),o===0&&c===0&&l===0&&h===0&&(t.uRs.value.set(0,0,0,0),O(!1))}}}var Ep=i=>new URL("../../"+i,import.meta.url).href,re=(i,t,e)=>i+(t-i)*e,Be=(i,t,e)=>i<t?t:i>e?e:i,ts=(i,t,e)=>{let n=Be((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function t_(){let i=await fetch(Ep("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,h=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let p=new Uint8Array(t,r,c),x=new Uint8Array(t,r+c,c),y=new Uint8Array(t,r+2*c,c),f=new Uint16Array(c);r+=3*c;let d=0;for(let u=0;u<c;u++){let M=p[u]|x[u]<<8|y[u]<<16;d+=M>>>1^-(M&1),f[u]=d}s[l.n]=f;continue}let g=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let p=0;p<l.c;p++){let x=0,y=p,f=new Uint8Array(t,r,c),d=h===2?new Uint8Array(t,r+c,c):null;r+=c*h;for(let u=0;u<c;u++,y+=l.c){let M=d?f[u]|d[u]<<8:f[u];x+=M>>>1^-(M&1),g[y]=x}}s[l.n]=g}return{H:n,A:s}}async function Ba(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=Ep(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var e_=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},es={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},lc={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},cc=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],hc=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function _2(i,t={}){let e=!!t.small,[{H:n,A:s},r,a,o]=await Promise.all([t_(),Ba("mask"),Ba("base"),Ba("sea")]);{let v=s["m.I"],A=n.models.townhall.i[0]+54;v.fill(v[A],A,A+12);let E=rp(n,s);up(E),_p(E),pp(E),$d(E),ep(E),E.done()}let l=new Jl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Hs,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),h={...n.map,hub:{}};for(let v in n.models)n.models[v].hub&&(h.hub[v]=n.models[v].hub);h.ccs=[[-118,96],[-150,30],[-96,150]];let g=new Float32Array(13),p=new Float32Array(13).fill(1),x=new Float32Array(13).fill(1),y=v=>new st(...v),f={uT:{value:0},uGo:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:y(es.sun).normalize()},uSunC:{value:y(es.sunC)},uSkyC:{value:y(es.sky)},uGndC:{value:y(es.gnd)},uHaze:{value:y(es.haze)},uEye:{value:new st},uFog:{value:new ye(300,900)},uShF:{value:new De},uShN:{value:new De},uShP:{value:new pe(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:hc.map(()=>new pe)},uVP:{value:new De},uLight:{value:new Float32Array(14)},uRight:{value:new st},uUp:{value:new st},uWind:{value:new ye(.94,-.34)},uScale:{value:new st(450,450,8)},uBox:{value:new pe(-190,-172,200,205)},uBoxS:{value:new pe(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new pe},uTown:{value:h.towns.map(v=>new pe(v.c[0]/100,v.c[1]/100,4,0))},uSwell:{value:cc.map(y)},uNear:{value:1},uFrame:{value:new pe(...h.frame.map(v=>v/100))},uWay:{value:Array.from({length:15},()=>new pe)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new pe},uYb:{value:new ye},uFl:{value:new pe(0,0,0,100)},uFk:{value:new ye}},d=(v,A,E,T)=>{let F=new An(v);return F.format=A,F.flipY=!1,F.colorSpace=$n,F.minFilter=E?ei:Xe,F.magFilter=Xe,F.generateMipmaps=!!E,F.anisotropy=e?1:2,F.needsUpdate=!0,F};f.uMask={value:d(r,Fn,!0)},f.uBase={value:d(a,Un,!0)},f.uSea={value:d(o,Fn,!1)};let u=new Float32Array(512);n.pal.forEach((v,A)=>u.set([...e_(v),1],A*4));let M=new ti(u,128,1,Un,Kn);M.needsUpdate=!0,f.uPal={value:M};let O=new $i(new st,1e5),L=new gi,U=new gi,P=(v,A,E={})=>new vi({glslVersion:Di,uniforms:f,vertexShader:v,fragmentShader:A,...E}),m={transparent:!0,depthWrite:!1,blending:al,blendSrc:ol,blendDst:ya},_=(v,A,E=0,T=dn,F=L)=>{v.boundingSphere=O;let G=new T(v,A);return G.frustumCulled=!1,G.renderOrder=E,G.matrixAutoUpdate=!1,F.add(G),G},b=(v,A)=>{let E=new Sn(A,A,{format:Un,type:sn,minFilter:ei,magFilter:Xe,wrapS:Vs,wrapT:Vs,generateMipmaps:!0,depthBuffer:!1});E.texture.anisotropy=e?1:2,E.texture.colorSpace=$n;let T=new cn;T.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let F=new gi;return _(T,P(Yh,v,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,dn,F),l.setRenderTarget(E),l.render(F,S),l.setRenderTarget(null),E.texture},I=(v,A,E)=>P(v,A,{side:gn,uniforms:{...f,...E}}),S=new Nn(27,1,1,4e3);S.up.set(0,0,1),f.uTile={value:b(kd,1024)},f.uWave={value:b(Xd,512)},f.uCrown={value:b(Gd,512)},f.uCoast={value:null},f.uHigh={value:null};let R=512,N=Math.round(512*377/390),w=new Uint8Array(R*N),B=new ti(w,R,N,Fn,sn);B.minFilter=B.magFilter=Xe,B.unpackAlignment=1,B.needsUpdate=!0,f.uSelT={value:B};let V=1024,Y=990,nt=new Uint8Array(V*Y),K=new ti(nt,V,Y,Fn,sn);K.minFilter=K.magFilter=nn,K.unpackAlignment=1,f.uAreaT={value:K};let J=!1,ot=new Uint8Array(ae*ke*2),Z=new ti(ot,ae,ke,Mi,sn);Z.minFilter=Z.magFilter=Xe,Z.unpackAlignment=1,Z.needsUpdate=!0,f.uRealT={value:Z},f.uRealG={value:0},f.uOldT={value:new ti(new Uint8Array(4),1,1)},f.uOldT.value.needsUpdate=!0;function ht(){J||(J=!0,h.areas.forEach((v,A)=>{for(let E of v)for(let T=0;T<Y;T++){let F=205-(T+.5)/Y*377,G=[];for(let k=0,tt=E.length/2,$=tt-1;k<tt;$=k++){let W=E[2*$+1]/10,q=E[2*k+1]/10;W>F!=q>F&&G.push((E[2*$]+(E[2*k]-E[2*$])*(F-W)/(q-W))/10)}G.sort((k,tt)=>k-tt);for(let k=0;k+1<G.length;k+=2)for(let tt=Math.max(0,Math.ceil((G[k]+190)/390*V-.5));tt<=Math.min(V-1,Math.floor((G[k+1]+190)/390*V-.5));tt++)nt[T*V+tt]=A+1}}),K.needsUpdate=!0)}let Q=(v,A)=>new be(v,A,!0),_t=(v,A)=>new be(v,A,!0),Mt=(v,A,E)=>new vi({glslVersion:Di,uniforms:{...f,uVP:kt,...E},vertexShader:A,fragmentShader:Xh,defines:v,side:gn,colorWrite:!1}),kt={value:new De},dt=new gi,Ut=[];for(let[v,A]of[["dk",0],["nb",1]]){let E=new cn;E.setIndex(new be(s[v+".I"],1)),E.setAttribute("position",Q(s[v+".P"],3)),E.setAttribute("aN",_t(s[v+".N"],2)),E.setAttribute("aS",Q(s[v+".S"],1));let T=A?{QUIET:1}:{};{let bt=_(E,P(Da,qh,{defines:T}),1);A||Ut.push(bt)}_(E,P(Vd,Hd,{depthTest:!1,depthWrite:!1,side:gn}),0,dn,dt),A||_(E,Mt({},Da),0,dn,U);let F=s[v+".E"],G=s[v+".P"],k=F.length/2,tt=new Float32Array(k*12),$=new Float32Array(k*12),W=new Uint32Array(k*6),q=[450/32767,450/32767,8/32767];for(let bt=0;bt<k;bt++){let yt=F[2*bt]*3,wt=F[2*bt+1]*3,Ct=G[yt]*q[0],Vt=G[yt+1]*q[1],$t=G[yt+2]*q[2],Qt=G[wt]*q[0],me=G[wt+1]*q[1],ze=G[wt+2]*q[2],Se=Math.hypot(Qt-Ct,me-Vt)||1,en=(me-Vt)/Se,Ve=(Ct-Qt)/Se;tt.set([Ct,Vt,$t,Qt,me,ze,Qt,me,-.3,Ct,Vt,-.3],bt*12);for(let Le=0;Le<4;Le++)$.set([en,Ve,.12],bt*12+Le*3);W.set([bt*4,bt*4+2,bt*4+1,bt*4,bt*4+3,bt*4+2],bt*6)}let et=new cn;et.setIndex(new be(W,1)),et.setAttribute("position",new be(tt,3)),et.setAttribute("aW",new be($,3));let ft={...f,uScale:{value:new st(1,1,1)}},ut=_(et,new vi({glslVersion:Di,uniforms:ft,vertexShader:Da.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:qh,defines:{...T,WALL:1},side:gn}),1);A||Ut.push(ut),A||_(et,new vi({glslVersion:Di,uniforms:{...ft,uVP:kt},vertexShader:Da.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Xh,defines:{WALL:1},side:gn,colorWrite:!1}),0,dn,U)}let te=null,Ht=null,ce=(v,A)=>{let F=f.uBox.value;Ht||(Ht=new Uint8Array(1024*990*4),l.setRenderTarget(te),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,Ht),l.setRenderTarget(null));let G=Math.floor((v-F.x)/(F.z-F.x)*1024),k=Math.floor((F.w-A)/(F.w-F.y)*990);return G>=0&&k>=0&&G<1024&&k<990&&Ht[4*(k*1024+G)]>127},Ue=(v,A)=>{let E=Math.ceil(Math.hypot(A[0]-v[0],A[1]-v[1])/.3);for(let T=0;T<=E;T++)if(!ce(v[0]+(A[0]-v[0])*T/E,v[1]+(A[1]-v[1])*T/E))return!1;return!0};{let v=tt=>{let $=new Sn(1024,990,{format:tt,type:sn,minFilter:Xe,magFilter:Xe,depthBuffer:!1});return $.texture.colorSpace=$n,$},A=v(Mi),E=v(Fn),T=v(Fn),F=new cn;F.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let G={uIn:{value:null},uStep:{value:new ye}},k=new gi;_(F,P(Yh,Wd,{depthTest:!1,depthWrite:!1,uniforms:G}),0,dn,k),l.setClearColor(0,1),l.setRenderTarget(A),l.clear(),l.render(dt,S);for(let[tt,$,W,q]of[[A,T,1/1024,0],[T,E,0,1/990]])G.uIn.value=tt.texture,G.uStep.value.set(W,q),l.setRenderTarget($),l.render(k,S);l.setRenderTarget(null),l.setClearColor(10470614,1),f.uCoast.value=E.texture,f.uHigh.value=A.texture,te=A,T.dispose()}{let v=new cn,A=2600;v.setAttribute("position",new be(new Float32Array([-A,-A,0,A,-A,0,A,A,0,-A,A,0]),3)),v.setIndex([0,1,2,0,2,3]),Ut.push(_(v,P(Md,Sd),2))}let xe=Q(s["m.P"],3),pn=_t(s["m.N"],2),rn=new be(s["m.C"],1),bn=new be(s["m.K"],1),qe=Q(s["m.S"],1),Zn=new be(s["m.U"],2),hn=s["m.I"],Pn={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},In=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),On=new Set(["snowman","fir"]),j={},Bn=(v,A)=>{let E=Pn[v]?v:In.has(v)?"float":On.has(v)?"cold":A?"moves":"solid";return j[E]||(j[E]=[E==="solid"?{}:E==="float"?{FLOATS:1}:E==="cold"?{WINTER:1,MOVES:1}:E==="moves"?{MOVES:1}:{ROTOR:Pn[v],...v==="wheel"?{WHEEL:1}:{}}].map(T=>[P(tc,xd,{defines:T,side:gn}),Mt(T,tc)])[0])},Yt={};function Ie(v,A,E){let T=n.models[v],F=new Zi;F.setIndex(new be(hn.subarray(T.i[0],T.i[0]+T.i[1]),1)),F.setAttribute("position",xe),F.setAttribute("aN",pn),F.setAttribute("aC",rn),F.setAttribute("aK",bn),F.setAttribute("aS",qe),F.setAttribute("aU",Zn);let G=(W,q,et,ft)=>{let ut=new Ss(q,et,ft);return ut.setUsage(Ur),F.setAttribute(W,ut),ut},k={n:v,cap:A,g:F,P:G("iP",new Float32Array(A*4),4),R:G("iR",new Float32Array(A*4),4),A:G("iA",new Uint8Array(A*4),4,!0),B:G("iB",new Uint8Array(A*4),4,!0),c:0},[tt,$]=v==="cloud"?[P(tc,zd,m),null]:Bn(v,E);return k.m=_(F,tt,v==="cloud"?9:0),$&&!In.has(v)&&!E&&(k.d=_(F,$,0,dn,U)),F.instanceCount=0,Yt[v]=k}let Ot=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]),de=(v,A,E,T,F,G,k,tt,$,W,q,et)=>{Ot.has(v.n)&&(q+=32);let ft=v.c++;v.P.array.set([A,E,T,F],ft*4),v.R.array.set([Math.cos(G),Math.sin(G),k,tt],ft*4),v.A.array.set([$[0]*255,$[1]*255,$[2]*255,et*255],ft*4),v.B.array.set([W[0]*255,W[1]*255,W[2]*255,q],ft*4)},ee=["position","aN","aC","aK","aS","aU"],oe=v=>{L.remove(v.m),v.d&&U.remove(v.d),v.g.setIndex(null);for(let A of ee)v.g.deleteAttribute(A);v.g.dispose()},z=v=>{v.g.instanceCount=v.c;for(let A of["P","R","A","B"])v[A].needsUpdate=!0;v.m.visible=v.c>0,v.d&&(v.d.visible=v.c>0)},C=()=>{let v=new Zi;return v.setAttribute("position",new be(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),v.setIndex([0,1,2,0,2,3]),v},it=(v,A,E,T,F)=>{let G=new Ss(F?new Uint8Array(E*T):new Float32Array(E*T),T,!!F);return G.setUsage(Ur),v.setAttribute(A,G),G},St=new Zi;St.setAttribute("position",new be(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),St.setIndex([0,1,2,0,2,3]);let vt=1400,It=it(St,"iP",vt,4),Dt=it(St,"iR",vt,4),pt=it(St,"iA",vt,4,!0);Ut.push(_(St,P(bd,wd,{...m}),3));{let v=[],A=[],E=[];h.ways.forEach((F,G)=>{let k=(q,et)=>{let ft=h.towns[et].c,ut=Math.ceil(Math.hypot(ft[0]-q[0],ft[1]-q[1])/60);return Array.from({length:ut},(bt,yt)=>[re(q[0],ft[0],(yt+1)/ut),re(q[1],ft[1],(yt+1)/ut),q[2],0])},tt=F.p.length,$=k(F.p[0],F.a).reverse(),W=[...$,...F.p,...k(F.p[tt-1],F.b)];for(let[q,et,ft]of[[0,.3,0],[.78,.27,1]]){let ut=ft?W:F.p,bt=Ct=>ft?Ct<=$.length?16*(F.a+1):Ct>=$.length+tt-1?16*(F.b+1):0:0,yt=-1,wt=0;for(let Ct=0;Ct<ut.length;Ct++){let Vt=ut[Math.max(0,Ct-1)],$t=ut[Math.min(ut.length-1,Ct+1)],Qt=ut[Ct],me=$t[0]-Vt[0],ze=$t[1]-Vt[1],Se=Math.hypot(me,ze)||1;me/=Se,ze/=Se,Ct&&(wt+=Math.hypot(Qt[0]-ut[Ct-1][0],Qt[1]-ut[Ct-1][1])/100);let en=Qt[0]/100-ze*q,Ve=Qt[1]/100+me*q,Le=Qt[2]/100+(Qt[3]?.1:.045),tn=v.length/3,Ai=Qt[3]?3:0;v.push(en+ze*et,Ve-me*et,Le,en-ze*et,Ve+me*et,Le),A.push(wt,-1,G+bt(Ct),ft,wt,1,G+bt(Ct),ft),yt>=0&&!(Qt[3]&&ut[Ct-1][3]&&!1)&&E.push(yt,tn,tn+1,yt,tn+1,yt+1),yt=tn}}});let T=new cn;T.setAttribute("position",new be(new Float32Array(v),3)),T.setAttribute("aW",new be(new Float32Array(A),4)),T.setIndex(E),Ut.push(_(T,P(Td,Ad,{...m,side:gn}),4))}let gt=[];{let v=[],A=[],E=[],T=[],F=[];h.cables.forEach((tt,$)=>{let W=0;for(let[q,...et]of tt.s){let ft=q===1,ut=et.map(yt=>[yt[0]/100,yt[1]/100,yt[2]/100]),bt=(yt,wt,Ct,Vt,$t,Qt)=>{let me=wt[0]-yt[0],ze=wt[1]-yt[1],Se=Math.hypot(me,ze)||1,en=ft?.22:.34,Ve=ze/Se*en,Le=-me/Se*en,tn=E.length/3;E.push(yt[0]+Ve,yt[1]+Le,Ct,yt[0]-Ve,yt[1]-Le,Ct,wt[0]+Ve,wt[1]+Le,Vt,wt[0]-Ve,wt[1]-Le,Vt),T.push(W,-1,$,$t,W,1,$,$t,W+Se,-1,$,Qt,W+Se,1,$,Qt),F.push(tn,tn+2,tn+3,tn,tn+3,tn+1),W+=Se};if(ft){ut.forEach((yt,wt)=>{let Ct=ut[Math.max(0,wt-1)],Vt=ut[Math.min(ut.length-1,wt+1)];gt.push([$,yt[0],yt[1],yt[2],Math.atan2(Vt[1]-Ct[1],Vt[0]-Ct[0])+Math.PI/2])});for(let yt=1;yt<ut.length;yt++){let wt=ut[yt-1],Ct=ut[yt],Vt=Ct[0]-wt[0],$t=Ct[1]-wt[1],Qt=Math.hypot(Vt,$t)||1,me=6;for(let ze of[-.34,.34]){let Se=-$t/Qt*ze,en=Vt/Qt*ze;for(let Ve=0;Ve<me;Ve++){let Le=Ve/me,tn=(Ve+1)/me,Ai=ur=>re(wt[2],Ct[2],ur)+.93-4*.3*ur*(1-ur);v.push(wt[0]+Vt*Le+Se,wt[1]+$t*Le+en,Ai(Le),wt[0]+Vt*tn+Se,wt[1]+$t*tn+en,Ai(tn)),A.push($,$)}}for(let ze=0;ze<4;ze++){let Se=ze/4,en=(ze+1)/4,Ve=Ai=>re(wt[2],Ct[2],Ai)+1-4*.3*Ai*(1-Ai),Le=[wt[0]+Vt*Se,wt[1]+$t*Se],tn=[wt[0]+Vt*en,wt[1]+$t*en];bt(Le,tn,Ve(Se),Ve(en),1,1)}}}else{let yt=ut[0],wt=ut[1],Ct=Math.max(1,Math.round(Math.hypot(wt[0]-yt[0],wt[1]-yt[1])/4)),Vt=q===2||tt.e&&tt.s.indexOf(tt.s.find($t=>$t[1]===et[0]))>0;for(let $t=0;$t<Ct;$t++){let Qt=$t/Ct,me=($t+1)/Ct;bt([re(yt[0],wt[0],Qt),re(yt[1],wt[1],Qt)],[re(yt[0],wt[0],me),re(yt[1],wt[1],me)],.06,.06,Vt?1-Qt:1,Vt?1-me:1)}}}});let G=new cn;G.setAttribute("position",new be(new Float32Array(v),3)),G.setAttribute("aL",new be(new Float32Array(A),1)),_(G,P(Ed,Rd,m),5,fa);let k=new cn;k.setAttribute("position",new be(new Float32Array(E),3)),k.setAttribute("aF",new be(new Float32Array(T),4)),k.setIndex(F),_(k,P(Cd,Pd,{...m,side:gn}),6)}let Rt=C(),X=e?1300:3600,xt=it(Rt,"iS",X,4),ct=it(Rt,"iQ",X,4);_(Rt,P(Id,Ld,m),8),Rt.instanceCount=0;let Pt=C(),Et=320,Lt=it(Pt,"iS",Et,4);_(Pt,P(Nd,Dd,m),4.5),Pt.instanceCount=0;let Zt=0,ie=(v,A,E,T)=>{Zt<Et&&Lt.array.set([v,A,E,T],4*Zt++)},Tt=C(),jt=260,fe=it(Tt,"iS",jt,4);_(Tt,P(Od,Bd,{...m,depthTest:!1}),7),Tt.instanceCount=0;let Bt=e?300:520,Pe=C(),an=it(Pe,"iS",Bt,4);for(let v=0;v<Bt;v++)an.array.set([mt(v,61),mt(v,62),mt(v,63),mt(v,64)],v*4);an.needsUpdate=!0,Pe.instanceCount=Bt;let ri=_(Pe,P(Ud,Fd,{...m,depthTest:!1}),10);ri.visible=!1;let ns=h.trees,kr=ns.length/4;for(let[v,A]of["tree1","tree2","pine"].entries()){let E=[];for(let T=0;T<kr;T++)ns[4*T+3]===v&&(!e||T%2===0)&&E.push(T);Ie(("woods"+v in Yt,A),E.length+1500),Yt["w"+v]={m:A,L:E}}let Is=Ie("cloud",hc.length);hc.forEach((v,A)=>de(Is,v[0],v[1],e?17:18,v[2]/4,mt(A,3)*.5-.25,-9,0,At,At,13,mt(A,1))),z(Is);let Gr=v=>{let A=new Sn(v,v,{format:Fn,type:sn,minFilter:nn,magFilter:nn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return A.depthTexture=new xi(v,v,Es),A.depthTexture.compareFunction=Ra,A.depthTexture.minFilter=A.depthTexture.magFilter=Xe,A},Vr=e?2048:4096,ai=2048,js=Gr(Vr),tr=Gr(ai);f.uMapF.value=js.depthTexture,f.uMapN.value=tr.depthTexture;let Bi=new st,Si=new st,bi=new st;function er(v,A,E,T,F,G){bi.copy(f.uSun.value),Bi.crossVectors(new st(0,0,1),bi).normalize(),Si.crossVectors(bi,Bi);let k=new st(A,E,1),tt=T*(T>100?.86:.8),$=new De().set(Bi.x/T,Bi.y/T,Bi.z/T,-k.dot(Bi)/T,Si.x/tt,Si.y/tt,Si.z/tt,-k.dot(Si)/tt,-bi.x/F,-bi.y/F,-bi.z/F,k.dot(bi)/F,0,0,0,1);kt.value.copy($),G.copy(new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply($)),l.setRenderTarget(v),l.clear(),l.render(U,S),l.setRenderTarget(null)}let Mn=null,za=-9,oi=2;er(tr,0,0,40,60,f.uShN.value);function ka(v){(oi>1||v)&&(er(js,-17,18,212,330,f.uShF.value),f.uShP.value.w=424/Vr*1.4,za=f.uT.value);let A=Xt.d<190?{x:Xt.x,y:Xt.y,h:Be(Xt.d*.44,13,62)}:null;A?(v||oi||!Mn||Math.hypot(A.x-Mn.x,A.y-Mn.y)>Mn.h*.16||Math.abs(A.h/Mn.h-1)>.22)&&(Mn=A,er(tr,Mn.x,Mn.y,Mn.h,60,f.uShN.value),f.uShP.value.set(1/ai,Mn.h*2/ai*1.6,.0011,f.uShP.value.w)):(f.uShP.value.y=0,Mn=null),oi=0}let zn=new Map,Ls=new Map,li=[],Hr=[],D=[],H=null,lt=[],rt=new Set,at=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function Ft(v,A=0,E=!1,T=null){let F=f.uT.value,G=Jh(h,v,e),k=new Set,tt=W=>{if(!A)return-9;let q=mt(W.length*31+W.charCodeAt(W.length-1)*7+W.charCodeAt(1)*13+W.charCodeAt(W.length>>1)*17,5),et=v.pace&&at.exec(W);return F+.1+(et&&et[1]!=="ccs"?v.pace[+et[2]]*(.15+.85*q):q)*A};for(let W of G.out){k.add(W.key);let q=zn.get(W.key);if(q&&q.m===W.m&&Math.hypot(q.x-W.x,q.y-W.y)<.02){q.s=W.s,q.a=W.a,q.A=W.A,q.B=W.B,!E&&q.t1<0&&(q.t0=tt(W.key),A||(q.t1=0));continue}if(E&&at.test(W.key)&&!rt.has(W.key)){q&&(q.t1=.001,li.push(q)),zn.set(W.key,{...W,t0:1e9,t1:-(A?F+2:2)});continue}let et=tt(W.key);q&&(q.t1=A?et:.001,li.push(q)),zn.set(W.key,{...W,t0:et,t1:0})}if(E||(rt=new Set(k)),T){for(let W of Jh(h,T,e).out)if(at.test(W.key)&&!k.has(W.key)){k.add(W.key);let q=zn.get(W.key);if(q&&q.t1<0){q.x=W.x,q.y=W.y,q.z=W.z,q.s=W.s;continue}q&&(q.t1=.001,li.push(q)),zn.set(W.key,{...W,t0:1e9,t1:-(A?F+2:2)})}}for(let[W,q]of zn)k.has(W)||(A&&(q.t1<0&&(q.t0=-9),q.t1=q.t1<0||E?F+.02:tt(W),li.push(q)),zn.delete(W));zi=E||A||T?ci():[],li=A?li.filter(W=>W.t1>F-1):[];let $=new Set;for(let W of G.plots){$.add(W.key);let q=Ls.get(W.key);q?Object.assign(q,W):Ls.set(W.key,{...W,t0:A?tt(W.key)*1-.1:-9})}for(let W of Ls.keys())$.has(W)||Ls.delete(W);H=v,Hr=G.smoke,D=G.glow,v.areas.forEach((W,q)=>{g[q]=W.light,f.uLight.value[q]=W.light*p[q];let et=h.towns[q],ft=Math.max(2,Math.round(et.b.length*[.28,.42,.56,.7,.86,.95,1][W.age])),ut=0;for(let bt=0;bt<Math.min(ft,et.b.length);bt++)ut=Math.max(ut,Math.hypot(et.b[bt][0]-et.c[0],et.b[bt][1]-et.c[1])/100);f.uTown.value[q].z=ut+1.5,f.uTown.value[q].w=Be((W.age-1)/3,0,.8)}),f.uLight.value[13]=.7,h.ways.forEach((W,q)=>{let et=v.areas[W.a],ft=v.areas[W.b];f.uWay.value[q].set(et.rail&&ft.rail?1:0,et.cars&&ft.cars?2:1,0,1)});for(let W=0;W<32;W++)f.uLink.value[W]=v.links[W]?1:0,f.uFlow.value[W]=v.flows[W]||0;Nt(),_e(),oi=2,Me()}let Wt=0;function Nt(){let v={};for(let T of zn.values())(v[T.m]=v[T.m]||[]).push(T);for(let T of li)(v[T.m]=v[T.m]||[]).push(T);gt.forEach(([T,F,G,k,tt])=>{H.links[T]&&(v[H.t<8?"pole":"pylon"]=v[H.t<8?"pole":"pylon"]||[]).push({x:F,y:G,z:k,s:H.t<8?1.5:1,a:tt,t0:-9,t1:0,A:At,B:At,t:13,seed:.5})}),["w0","w1","w2"].forEach(T=>{let{m:F,L:G}=Yt[T];v[F]=v[F]||[]});for(let T in v){let F=Yt[T],G=v[T],k=T==="tree1"?Yt.w0.L:T==="tree2"?Yt.w1.L:T==="pine"?Yt.w2.L:null,tt=G.length+(k?k.length:0);if((!F||F.cap<tt)&&(F&&F.g&&oe(F),F=Ie(T,Math.ceil(tt*1.5)+8)),F.c=0,k)for(let $ of k)de(F,ns[4*$]/100,ns[4*$+1]/100,ns[4*$+2]/100-.03,1.25+.75*mt($,2),0,-9,0,At,At,13,mt($,3));for(let $ of G)de(F,$.x,$.y,$.z,$.s,$.a,$.t0,$.t1,$.A,$.B,$.t,$.seed),Wt=Math.max(Wt,$.t0<1e8?$.t0+1.2:-$.t1,$.t1+.6);z(F)}for(let T in Yt){let F=Yt[T];F.g&&!v[T]&&T!=="cloud"&&!F.dyn&&(F.c=0,z(F))}let A=0;for(let T of Ls.values()){if(A>=vt)break;It.array.set([T.x-T.s*0,T.y,T.z,T.s],A*4),Dt.array.set([Math.cos(T.a),Math.sin(T.a),T.t0,0],A*4),pt.array.set([T.age,T.zone,T.seed*255,T.t],A*4),A++}St.instanceCount=A,It.needsUpdate=Dt.needsUpdate=pt.needsUpdate=!0,A=0;let E=e?8:12;for(let T of Hr){let F=T.m?n.models[T.m].smoke||(T.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,T.r]];for(let G of F){let k=Math.cos(T.a||0),tt=Math.sin(T.a||0),$=T.s||1,W=T.x+(G[0]*k-G[1]*tt)*$,q=T.y+(G[0]*tt+G[1]*k)*$,et=T.z+G[2]*$,ft=mt(A,9);for(let ut=0;ut<E&&A<X;ut++)xt.array.set([W,q,et,G[3]*$*1.7],A*4),ct.array.set([Math.min(1,T.p),T.d||0,ut/E,(T.i??13)+Math.min(.999,ft)],A*4),A++}}Rt.instanceCount=A,xt.needsUpdate=ct.needsUpdate=!0,A=0;for(let T of D){if(A>=jt)break;fe.array.set(T,A*4),A++}Tt.instanceCount=A,fe.needsUpdate=!0}let zt=(v,A)=>{let E=[0];for(let T=1;T<v.length;T++)E.push(E[T-1]+Math.hypot(v[T][0]-v[T-1][0],v[T][1]-v[T-1][1])/100);return{Q:v,L:E,len:E[E.length-1],z:A}},Jt=h.lanes.map(v=>zt(v)),he=h.port.map(v=>zt(v.p)),ve=h.ways.map(v=>zt(v.p,1)),qt=(v,A,E=0)=>{let T=v.L;A=Be(A,0,v.len-.001);let F=0,G=T.length-1;for(;G-F>1;){let ft=F+G>>1;T[ft]<=A?F=ft:G=ft}let k=v.Q[F],tt=v.Q[F+1],$=(A-T[F])/(T[F+1]-T[F]||1),W=tt[0]-k[0],q=tt[1]-k[1],et=Math.hypot(W,q)||1;return[(k[0]+W*$)/100-q/et*E,(k[1]+q*$)/100+W/et*E,v.z?re(k[2],tt[2],$)/100+.05:0,Math.atan2(q,W),k[3]]};function _e(){lt=[];let v=H.t,A=T=>nc(v,mt(T*7+v,3),H.green);Jt.forEach((T,F)=>{let G=Math.max(1,Math.round(T.len/(v<3?95:v<10?75:58)));for(let k=0;k<G;k++)lt.push({m:A(F*31+k),p:T,s:T.len*(k+mt(F,k))/G,v:(mt(F,k+50)<.5?1:-1)*(v<3?.9:1.35),k:1.15,o:.9,sea:1})}),he.forEach((T,F)=>{let G=h.towns[h.port[F].t].kai;lt.push({m:v>3&&(F%3===1||v>11&&(F%3===0||G.L<6))?"ferry":nc(v,mt(F*7+v,5),H.green),p:T,s:T.len*mt(F,8)*mt(F,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:G.a/1e3}),F%2===0&&lt.push({m:v<8?"sailship":"fishing",p:T,s:T.len*mt(F,18),v:.7,k:v<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),ve.forEach((T,F)=>{let G=h.ways[F],k=H.areas[G.a],tt=H.areas[G.b];if(k.rail&&tt.rail){let q=k.rail===1||tt.rail===1,et=T.len>60?2:1;for(let ft=0;ft<et;ft++)lt.push({m:q?"loco":"etrain",p:T,s:T.len*(ft+mt(F,4))/et,v:(ft?-1:1)*(q?2.1:3.4),k:1.35,back:1,train:q?4:2,rail:1})}let $=k.cars&&tt.cars,W=Math.round(T.len/($?7.5:17)*(e?.6:1));for(let q=0;q<W;q++){let et=mt(F,q+30)<.5?1:-1;lt.push({m:$?mt(F,q)<.25?"lorry":"car":"cart",p:T,s:T.len*mt(F,q+7),v:et*($?2.2+mt(F,q+9):.42),k:$?1.7:1.9,back:1,o:.78+(et>0?-.12:.12),c:Zh[Math.floor(mt(F,q+2)*8)],road:1})}});let E={};for(let T of lt)E[T.m]=(E[T.m]||0)+(T.train&&T.m!=="etrain"?1:T.train||1),T.m==="loco"&&(E.wagon=(E.wagon||0)+T.train-1);for(let T in E)if(!Yt["$"+T]||Yt["$"+T].cap<E[T]){let F=Yt[T],G=Yt["$"+T];G&&oe(G);let k=Ie(T,E[T]+24,!0);k.dyn=!0,Yt["$"+T]=k,F?Yt[T]=F:delete Yt[T]}}let Je=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],Fe=v=>(v.o||0)*(v.quay?Be((v.s-2)/6,0,1):1);function Oe(v){Zt=0,Ze&&Ze.clear();for(let E in Yt)Yt[E].dyn&&(Yt[E].c=0);let A=Xt.d<150;for(let E of lt){let T=E.p.len,F=E.s0||0;if(E.rest>0?E.rest-=v:E.s+=E.v*v*(E.quay?Be(.16+E.s/5,0,1):1),E.back?(E.s>T&&(E.s=T,E.v=-Math.abs(E.v)),E.s<F&&(E.s=F,E.v=Math.abs(E.v),E.quay&&(E.rest=9+7*mt(E.p.Q.length,1)))):E.s=(E.s+T)%T,E.road&&!A)continue;let G=Yt["$"+E.m];if(!G)continue;let k=E.v<0?-1:1,tt=E.sea&&!E.back?Be(Math.min(E.s,T-E.s)/6,0,1):1,$=qt(E.p,E.s,Fe(E)*(E.road?1:k));if(!($[4]&&E.road)){if(E.sea){let W=E.quay&&k>0&&E.s<4.2?-1:1,q=W*k,et=qt(E.p,E.s+q*1.2>0?E.s+q*1.2:E.s+1.2,Fe(E)*k),ft=E.s+q*1.2>0?Math.atan2(et[1]-$[1],et[0]-$[0]):Math.atan2($[1]-et[1],$[0]-et[0]);E.quay&&E.s<1.4&&E.yaw!==void 0&&(ft=Math.cos(E.yaw-E.lie)<0?E.lie+Math.PI:E.lie),E.yaw=un(E.yaw??ft,ft,v*1.2),de(G,$[0],$[1],0,E.k*tt,E.yaw,-9,0,At,At,13,mt(G.c,1));continue}if(de(G,$[0],$[1],$[2],E.road?E.k*re(1.5,1,ts(34,110,Xt.d)):E.k,$[3]+(k<0?Math.PI:0),-9,0,E.c||At,At,13,.5),E.train){let W=Yt["$"+(E.m==="loco"?"wagon":"etrain")],q=E.m==="loco"?.6:1.2;for(let et=1;et<E.train;et++){let ft=qt(E.p,E.s-k*et*q*E.k,0);W&&de(W,ft[0],ft[1],ft[2],E.k,ft[3]+(k<0?Math.PI:0)+(E.m==="etrain"?Math.PI:0),-9,0,E.m==="loco"?Je[et%4]:At,At,13,.5)}}}}Lp(v),kp(),Gp(),Hp(v),Up(v),Ze&&Ze.flush();for(let E in Yt)Yt[E].dyn&&z(Yt[E]);Pt.instanceCount=Zt,Lt.needsUpdate=!0}let un=(v,A,E)=>{let T=(A-v+Math.PI*3)%(Math.PI*2)-Math.PI;return v+T*Math.min(1,E)},Kt=[],_n="",we=[],wi="",on=1,zi=[],Ze=null,Ti=!1,Te=new Float32Array(13).fill(-9),ln=()=>{Ti||!t.figure||(Ti=!0,t.figure("folk").then(v=>{Ze=lp(v,{mesh:_,own:I,small:e}),Me()}).catch(()=>{}))},Qe=(v,A)=>{let E="$"+v;if(Yt[E])return Yt[E];let T=Yt[v],F=Ie(v,A,!0);return F.dyn=!0,Yt[E]=F,T?Yt[v]=T:delete Yt[v],F},Ge=()=>Be(.6*Xt.d/40,.6,1.15);function je(v,A,E,T,F,G,k,tt=1){if(!Ze)return;let $=nu(H?H.t:0),W=Math.cos(F),q=Math.sin(F),et=.46*T;for(let ft=0;ft<3;ft++){let ut=ft?-.3*T:.18*T,bt=ft?ft===1?-et:et:0,yt=v+ut*W-bt*q,wt=A+ut*q+bt*W;Ze.add($[ft],yt,wt,E,T*(ft===1?.96:1),F+(G===Qi?(ft-1)*.18:0),G,k+ft*1.9),tt&&ie(yt,wt,E,.24*T)}}function ci(){let v=[],A={};for(let[E,T]of zn){if(!(T.t1<0)||T.m==="blades"||T.m==="vanes"||T.m==="sails"||T.m==="wheel")continue;let F=at.exec(E);if(!F||F[1]==="wo"&&!E.endsWith(".0")||F[1]==="ccs"||F[1][0]==="o"&&F[1]!=="oilst")continue;let G=F[1]+F[2];(A[G]=(A[G]||0)+1)>2||v.push({x:T.x,y:T.y,z:T.z,a:+F[2],k:E,tree:F[1]==="wo"||F[1]==="wet",n:v.length})}return v}let He=null,Ga=-1,is=[],uu=(v,A,E)=>{if(!He||He.w!==v||!E)return E;if(A<He.t1){let T=He.q;return[T[0],T[1],T[2],Math.atan2(S.position.y-T[1],S.position.x-T[0]),1,0,A<He.t0+1.5?Cs:Qi]}return v.phase!==void 0&&!v.stay&&(v.phase-=He.t1-He.t0),He=null,v.stay?E:su(v,A)||E};function Rp(v,A){let E=null,T=1;if(Xt.d>70)return E;for(let F of is){let[,G,k,tt,$]=F,[W,q]=Fs.project(G,k,tt+$*.5),et=$/2/(2*Math.tan(S.fov*Math.PI/360)/Ye*Math.hypot(S.position.x-G,S.position.y-k,S.position.z-tt)),ft=Math.max(Math.abs(v-W)/Math.max(15,et*.7),Math.abs(A-q)/Math.max(20,et*1.15));ft<T&&(T=ft,E=F)}return E}function fu(v){let A=f.uT.value,[E,T,F,G]=v;return He&&He.w!==E&&!He.w.stay&&He.w.phase!==void 0&&(He.w.phase-=Math.min(A,He.t1)-He.t0),He={w:E,q:[T,F,G],h:v[4],t0:A,t1:A+7},Me(),{a:Ga,m:E.m,ride:E.ride}}let Vn=null;function Cp(v,A=1){if(!(v>=0)){Vn&&!Vn.t1&&(Vn.t1=f.uT.value),Me();return}if(!H||Vn&&Vn.i===v&&!Vn.t1)return;let E=Yr(v,0),T=h.towns[v],F=T.b.slice(0,Rs(T,H.areas[v])),G=Math.cos(T.a/1e3),k=Math.sin(T.a/1e3),tt=Wa(v).slice(0,4),$=[],W=[],q=[],et=e?18:26,ft=(ut,bt,yt,wt)=>ut.every(Ct=>Math.hypot(Ct[0]-bt,Ct[1]-yt)>wt);for(let ut=0,bt=-3;bt<=4.4;bt+=.38)for(let yt=-4.4;yt<=4.4;yt+=.38,ut++){let wt=E[0]+yt+.2*(mt(ut,51)-.5),Ct=E[1]+bt+.2*(mt(ut,52)-.5),Vt=Math.hypot(wt-E[0],Ct-E[1]);if(Vt<1.05||Vt>4.6||!ce(wt,Ct))continue;let $t=Vt+(bt<0?-1.1*bt:0),Qt=!0;for(let me of F){let ze=wt-me[0]/100,Se=Ct-me[1]/100;if(Math.max(Math.abs(ze*G+Se*k),Math.abs(Se*G-ze*k))<1.24){Qt=!1;break}Math.abs(ze)<1.5&&Se>0&&Se<3.6&&($t+=(3.6-Se)*.7)}Qt&&ft(tt,wt,Ct,.55)&&$.push([wt,Ct,$t])}if($.sort((ut,bt)=>ut[2]-bt[2]),A!==2)for(let[ut,bt]of $){if(q.length>4)break;Math.hypot(ut-E[0],bt-E[1])>1.5&&bt>E[1]-.4&&ft(q,ut,bt,1.35)&&q.push([ut,bt,sr(ut,bt)])}for(let[ut,bt]of $){if(W.length>=et)break;if(!ft(W,ut,bt,.5)||!ft(q,ut,bt,.36))continue;let yt=W.length,wt=Math.atan2(bt-E[1],ut-E[0]);W.push(Object.assign([ut,bt],iu(H.t,yt+37*v,H.areas[v].age),{stay:!0,x:ut,y:bt,z:sr(ut,bt)+.03,a:wt+Math.PI,far:[ut+1.9*Math.cos(wt),bt+1.9*Math.sin(wt)],act:A===2?Qi:[Oa,Cs,Qi,Oa,Cs][yt%5],late:.9*mt(yt,53)}))}Vn={i:v,P:W,F:q,t0:f.uT.value},Me()}function Pp(v,A,E){if(!Vn)return;let T=Vn,F=T.t1?Be((v-T.t1)/1.8,0,1):0;if(F>=1){Vn=null;return}if(T.i!==E)return;for(let k of T.P){let tt=Be((v-T.t0-k.late)/1.7,0,1);if(tt<=0)continue;let $=Ee?1:F?1-F:tt,W=$<1&&$>0,q=[re(k.far[0],k.x,$),re(k.far[1],k.y,$),k.z,k.a+(F?Math.PI:0),1,0,W?Js:k.act];q=uu(k,v,q);let et=A*1.06*k.k*Be($*4,.2,1);is.push([k,q[0],q[1],q[2],et]),Ze.add(k.m,q[0],q[1],q[2],et,q[3],q[6],q[6]===Js?v*7+k.phase:q[6]===Oa?v*6+k.phase:v*4.4+k.phase,k.c,E),ie(q[0],q[1],q[2],.24*et)}let G=A*1.12;T.F.forEach((k,tt)=>{let $=(Ee?1:Be((v-T.t0-.12*tt)/.5,0,1))*(1-F);$>0&&de(Qe("dannebrog",10),k[0],k[1],k[2]-(1-$)*2.8*G,G,.22*Math.sin(v*1.7+tt*1.3)+.1*Math.sin(v*4.1+tt),-9,0,At,At,13,.5)})}let uc=v=>{let A="st$"+v;if(Yt[A])return Yt[A];let E=Yt[v],T=Ie(v,v==="puff"?140:60,!0);return T.dyn=!0,Yt[A]=T,E?Yt[v]=E:delete Yt[v],T};function Ip(v,A,E,T){let F=Vn&&Vn.i===T&&!Vn.t1;if(on=Ee?F?0:1:on+((F?0:1)-on)*(1-Math.exp(-v*2.6)),!we.length)return;vp(we,v,is.filter(k=>k[5]===Js),k=>!!He&&He.w===k.who&&A<He.t1);let G=(1-ts(78,116,Xt.d))*on;if(!(G<.02))for(let k of we){let[tt,$,W]=k.p,q=k.z+.045,et=Math.cos(W),ft=Math.sin(W),ut=G*(Ee?1:k.big),bt=k.who||(k.who=Object.assign(iu(H.t,k.id,H.areas[T].age),{stay:!0,ride:k.k==="bikeb"?"bike":k.k})),yt=E*bt.k*ut;if(k.k.includes("bike")){let Ct=k.k==="boxbike",Vt=Ct?.165:.09;yt=E*(.95+.1*(bt.phase/9))*ut,de(uc(k.k),tt,$,q,yt,W,-9,0,k.c,At,T,.5),Ze.add(bt.m,tt-et*Vt*yt,$-ft*Vt*yt,q,yt,W,Qh,k.way*3.1/yt,bt.c,T),ie(tt,$,q-.02,-.27*yt),is.push([bt,tt,$,q+.1,yt,Qh]),Ct&&Ze.add(k.id%2?"girl0":"boy3",tt+et*.27*yt,$+ft*.27*yt,q+.13*yt,yt*.6,W,ac,0,k.c,T);continue}let wt=k.size*ut;de(uc(k.k),tt,$,q,wt,W,-9,0,k.c,At,T,.5);for(let Ct of k.len>.8?[-.27,.27]:[0])ie(tt+et*Ct*k.len,$+ft*Ct*k.len,q-.02,-(k.len>.8?.3:.32)*ut);if(k.k==="cart"&&(Ze.add(bt.m,tt-et*.062*wt,$-ft*.062*wt,q+.093*wt,yt*.96,W,ac,0,bt.c,T),is.push([bt,tt-et*.062*wt,$-ft*.062*wt,q+.06*wt,yt,ac])),k.smoke&&Xt.d<72)for(let Ct=0;Ct<4;Ct++){let Vt=((Ee?.2:A*.8)+Ct/4+k.id*.37)%1,$t=k.len*.5+.015+Vt*(.06+.2*k.now),Qt=(k.k==="lorry"||k.k==="bus"?.4:.56)+.26*Vt;de(uc("puff"),tt-et*$t+.02*Math.sin(Vt*9+k.id),$-ft*$t+.02*Math.cos(Vt*8+k.id),q+.05+.17*Vt,(.024+.04*Vt)*Math.min(1,(1-Vt)*2.4)*ut,0,-9,0,[Qt,Qt*.985,Qt*.96],At,T,.5)}}}function Lp(v){if(is.length=0,Ga=-1,Xt.d>150||(ln(),!Ze))return;let A=f.uT.value,E=-1,T=1e9;h.towns.forEach((W,q)=>{let et=Math.hypot(Xt.x-W.c[0]/100,Xt.y-W.c[1]/100)/(W.R/100);et<T&&(T=et,E=q)});let F=H.areas[E],G=T<2.2?[E,F.age,H.t,Rs(h.towns[E],F),F.k.coal?1:0].join():"";G!==_n&&(_n=G,Kt=G?[...dp(h.towns[E],F,E,e,H.t,ce,Ue),...jd(h.towns[E],F,E,H.t,mt,e)]:[]);{let W=G?Rs(h.towns[E],F):0,q=G?[E,W,H.t,F.ride||0].join():"";q!==wi&&(wi=q,we=q?gp(mp(h.towns[E],W,ce),E,H.t,F.ride||0,e):[])}let k=Ge();if(Kt.length){let W=A<Te[E];Ga=E;for(let q of Kt){let et=uu(q,A,su(q,A));if(!et)continue;let ft=k*q.k*Be(et[4],.2,1);is.push([q,et[0],et[1],et[2],ft,et[6]]),Ze.add(q.m,et[0],et[1],et[2],ft,et[3],W?Oa:et[6],W?A*7+q.phase:et[6]===Js?et[5]*9.6/k:A*(et[6]===Cs?5:4)+q.phase,q.c,E),ie(et[0],et[1],et[2],.24*ft)}}Ga=E,Ip(v,A,k,E),Pp(A,k,E);let tt=qr&&qr.filter(W=>W.site&&W.state==="work"),$=0;for(let W of zi){if($>8)break;let q=zn.get(W.k);if(!q||q.t0<A||tt&&!tt.some(ut=>W.k.startsWith(ut.site))||Math.hypot(W.x-Xt.x,W.y-Xt.y)>Xt.d*.5)continue;$++;let et=mt(W.n,3)*6.28;W.tree||de(Qe("crane",24),W.x+1.25*Math.cos(et),W.y+1.25*Math.sin(et),W.z,1.15,A*.22+et,-9,0,At,At,13,.5);let ft=nu(H.t);for(let ut=0;ut<5;ut++){let bt=et+.9+ut*1.13+.1*Math.sin(A*.3+ut*2.1),yt=1.05+.28*mt(W.n*7+ut,4),wt=W.x+yt*Math.cos(bt),Ct=W.y+yt*Math.sin(bt);Ze.add(ft[(W.n+ut)%3],wt,Ct,W.z+.02,k*1.05,bt+Math.PI+.25*(mt(ut,W.n)-.5),W.tree||ut%3===2?ap:rc,A*(4.6+mt(ut,5))+ut*2.2),ie(wt,Ct,W.z+.02,.25*k)}}}let Np={flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},mn=null;function Dp(v,A){if(v==="crew")return ln(),mn={P:[],crew:!0,big:1.18,w:1,x:Xt.x,y:Xt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Me(),!0;let E=(v==="wind"?A>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:Np[v]||[[v]]).map(([k,tt=0,$=0,W=0,q=1])=>({m:k,x:tt,y:$,z:W,s:q}));if(E.some(k=>!n.models[k.m]))return mn=null,!1;let T=0,F=0;for(let k of E){let[tt,$]=eu(n,s,k.m);T=Math.max(T,k.z+tt*k.s),F=Math.max(F,Math.hypot(k.x,k.y)+$*k.s)}let G=new Map;for(let k of E)G.set(k.m,(G.get(k.m)||0)+1);for(let[k,tt]of G)if(!Yt["h$"+k]){let $=Yt[k],W=Ie(k,tt+4,!0);W.dyn=!0,Yt["h$"+k]=W,$?Yt[k]=$:delete Yt[k]}return mn={P:E,big:Math.max(T,F*1.25),w:T>F*3?1.45:1,x:Xt.x,y:Xt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Me(),!0}function Up(v){let A=mn;if(!A)return;let E=f.uT.value,T=Ee?1:1-Math.exp(-v*26);A.k+=((A.on?1:0)-A.k)*(Ee?1:1-Math.exp(-v*15)),A.on&&(A.x=re(A.x,A.gx,T),A.y=re(A.y,A.gy,T));let F=.48*Math.hypot(S.position.x-A.x,S.position.y-A.y,S.position.z)/Ye,G=A.yaw+(Ee?0:.22*Math.sin(E*1.4)),k=(e?64:78)*A.w*F/A.big*Math.max(.001,A.k),tt=A.x,$=A.y,W=.7+k*A.big*(Ee?.12:.12+.03*Math.sin(E*5)),q=F*(e?17:21)*A.k;if(A.to){A.p=Math.min(1,(A.p||0)+(Ee?1:v*3.2));let ut=A.p*A.p*(3-2*A.p);if(tt=re(tt,A.to.x,ut),$=re($,A.to.y,ut),W=re(W,A.to.z,A.p*A.p),k=re(k,A.to.s,ut),q*=1-ut,A.p>=1){mn=null;return}}else if(!A.on&&A.k<.02&&A.end){mn=null;return}let et=Math.cos(G),ft=Math.sin(G);for(let ut of A.P){let bt=Yt["h$"+ut.m];bt&&bt.c<bt.cap&&de(bt,tt+(ut.x*et-ut.y*ft)*k,$+(ut.x*ft+ut.y*et)*k,W+ut.z*k,k*ut.s,G,-9,0,At,At,13,.5)}A.crew&&je(tt,$,W,k*1.05,G,Cs,E*5,0),q>.05&&de(Qe("ring",2),tt,$,.95,q,0,-9,0,At,At,13,.5),ie(tt,$,.7,k*A.big*.34)}let fc=null,Wr=0,nr=0,du=null,Xr="",dc=["",null],Va=null,qr=null,pu=v=>Array.from(v,A=>A?1:0).join("");function mu(v){let A=pu(v);return dc[0]!==A&&(ht(),fc=fc||bp(nt,V,Y,s["nb.P"],s["nb.I"]),dc=[A,fc(v)]),dc[1]}function Fp(v,A){if(!v){Wr=nr=0,Xr="",A&&(f.uReal.value=f.uOld.value=0),Me();return}let E=pu(v);if(E===Xr)return;let T=mu(v),F=!Xr||A;f.uRealG.value=[...Xr].some((G,k)=>G==="1"&&E[k]==="0")?1:0,Xr=E;for(let G=0;G<T.length;G++)ot[2*G]=F?T[G]:ot[2*G+1],ot[2*G+1]=T[G];Z.needsUpdate=!0,f.uRealK.value=F?1:0,Wr=1,nr=v.every?.(G=>G)?0:1,A&&(f.uReal.value=1,f.uOld.value=nr),du=du||Ba("old").then(G=>{let k=d(G,Fn,!0);f.uOldT.value.dispose(),f.uOldT.value=k,Me()},()=>{}),Me()}let ir=v=>{let A=h.towns[v].c,E=cc[v],T=f.uFar.value;return[A[0]/100+E[0]*T,A[1]/100+E[1]*T,1+E[2]*T]},gu={},ss=v=>gu[v]=gu[v]||eu(n,s,v),pc=[],xu=v=>{if(pc[v]!==void 0)return pc[v];let A=h.towns[v],E=f.uTown.value[v].z-1.5,T=-1.2,F=-1;for(let G of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let k of[1]){let tt=0;for(let[$,W]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])$r(A.c[0]/100+(E*$+W)*Math.cos(G),A.c[1]/100+(E*$+W)*Math.sin(G))===v&&(tt+=k);tt>F&&(F=tt,T=G)}return pc[v]=T},vu=new Map,sr=(v,A)=>{let E=Math.round(v*2)*2048+Math.round(A*2),T=vu.get(E);if(T===void 0){let F=s["dk.P"],G=v*32767/450,k=A*32767/450,tt=1e18,$=0;for(let W=0;W<F.length;W+=3){let q=(F[W]-G)**2+(F[W+1]-k)**2;q<tt&&(tt=q,$=W)}T=tt<(3*32767/450)**2?F[$+2]*8/32767:0,vu.set(E,T)}return T},mc=[],gc={},Op=[[1,.74,.24],[.72,.79,.9]],Bp=[.24,.15,.07],zp=v=>{if(gc[v]!==void 0)return gc[v];let A=h.towns[v],E=f.uTown.value[v].z-1.5,T=xu(v),F=-2.5,G=-1;for(let k of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(k-T),Math.cos(k-T)))<.75)continue;let tt=0;for(let[$,W]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])$r(A.c[0]/100+cc[v][0]+(E*$+W)*Math.cos(k),A.c[1]/100+cc[v][1]+(E*$+W)*Math.sin(k))===v&&tt++;tt>G&&(G=tt,F=k)}return gc[v]=F};function kp(){if(!mc.length)return;let v=f.uT.value,A={},E=2*Math.tan(S.fov*Math.PI/360)/Ye,T=S.matrixWorld.elements,F=(e?1:1.4)*Be(f.uFar.value*1.6-.4,0,1);for(let G of mc){let k=yp[G.k];if(!k)continue;let tt=A[G.a]=(A[G.a]??-1)+1,$=zp(G.a),W=ir(G.a),q=(f.uTown.value[G.a].z-1.5)*W[2],et=Math.hypot(S.position.x-W[0],S.position.y-W[1],S.position.z),ft=Math.max(1.05,(e?31:47)*E*et/1.76),ut=q*1.06+.9*ft+.7*(1-f.uFar.value),bt=W[0]+ut*Math.cos($)-tt*1.45*ft*Math.sin($),yt=W[1]+ut*Math.sin($)+tt*1.45*ft*Math.cos($),wt=0,Ct=0;for(let[Se,en=0,Ve=0,Le=0]of k){let tn=ss(Se);wt=Math.max(wt,Le+tn[0]),Ct=Math.max(Ct,Math.hypot(en,Ve)+tn[1])}let Vt=sr(bt,yt),$t=Math.min(1.45/wt,.86/Ct),Qt=re(.55,.16,f.uFar.value)+(Ee?0:.3*Math.sin(v*.55+G.a)),me=Math.cos(Qt),ze=Math.sin(Qt);ie(bt,yt,Vt,.78*ft),de(Qe("plinth",16),bt,yt,Vt,ft,0,-9,0,At,At,13,.5);for(let[Se,en=0,Ve=0,Le=0]of k){let tn=bt+(en*me-Ve*ze)*$t*ft,Ai=yt+(en*ze+Ve*me)*$t*ft,ur=Vt+(.31+Le*$t)*ft,wu=$t*ft/(Ot.has(Se)?1+f.uFar.value:1);if(de(Qe(Se,60),tn,Ai,ur,wu,Qt,-9,0,Op[G.first?0:1],At,77,.5),F>0)for(let om of[-1,1])for(let lm of[-1,1]){let cm=F*E*et,hm=.22*ft,Tc=Ac=>cm*(om*T[Ac]+lm*T[4+Ac])-hm*T[8+Ac];de(Qe(Se,60),tn+Tc(0),Ai+Tc(1),ur+Tc(2),wu,Qt,-9,0,Bp,At,205,.5)}}}}function Gp(){if(!qr)return;ln();let v=f.uT.value,A={},E=2*Math.tan(S.fov*Math.PI/360)/Ye;for(let T of qr){if(T.state==="go"&&T.a!==T.b){let wt=(Va=Va||hu(h,zt))(T.a,T.b),Ct=Be(T.f,0,1)*wt.len,Vt=wt.L[wt.L.length-1];for(let Le of wt.L){if(Ct<=Le.p.len){Vt=Le;break}Ct-=Le.p.len}let $t=qt(Vt.p,Vt.back?Vt.p.len-Ct:Ct,0),Qt=Vt.sea||$t[4],me=Qt?H.t<3?"sailship":"steamship":T.kind===2?"lorry":T.kind===1?"loco":"cart",ze=E*Math.hypot(S.position.x-$t[0],S.position.y-$t[1],S.position.z),Se=Math.max(Qt?1:T.kind===1?1.35:1.8,(Qt?e?26:32:T.kind===1?e?17:22:e?25:32)*ze/(2*ss(me)[1]));Qt||ie($t[0],$t[1],$t[2],ss(me)[1]*Se*.95);let en=T.yaw=un(T.yaw??$t[3]+(Vt.back?Math.PI:0),$t[3]+(Vt.back?Math.PI:0),.14);de(Qe(me,40),$t[0],$t[1],Qt?0:$t[2],Se,en,-9,0,me==="lorry"?Zh[6]:At,At,13,.5);let Ve=[$t[0],$t[1],(Qt?.55:.8)*ss(me)[0]*Se+(Qt?0:$t[2])];if(me==="loco"){let Le=qt(Vt.p,(Vt.back?Vt.p.len-Ct:Ct)-(Vt.back?-1:1)*.66*Se,0);de(Qe("wagon",80),Le[0],Le[1],Le[2],Se,en,-9,0,Je[T.id%2],At,13,.5),Ve=[Le[0],Le[1],Le[2]+.8*ss("wagon")[0]*Se]}je(Ve[0],Ve[1],Ve[2],(e?16:20)*ze,-1.45,Qi,v*4+T.id,0);continue}if(T.state==="work"&&T.site&&Xt.d<150&&zi.some(wt=>wt.k.startsWith(T.site)))continue;if(T.state==="work"&&!T.site&&Xt.d<150){let wt=Wa(T.a),Ct=A[T.a+"w"]=(A[T.a+"w"]??0)+1,Vt=wt[Math.min(wt.length-1,Ct+1)];je(Vt[0],Vt[1],Vt[2],Ge()*1.05,2.2,rc,v*4.8+T.id*2);continue}let F=h.towns[T.a],G=A[T.a]=(A[T.a]??-1)+1,k=xu(T.a)+Math.ceil(G/2)*.62*(G%2?-1:1),tt=f.uTown.value[T.a],$=ir(T.a),W=(tt.z-1.5)*$[2]+.6+G*.4,q=$[0]+W*Math.cos(k),et=$[1]+W*Math.sin(k),ft=sr(q,et),ut=E*Math.hypot(S.position.x-q,S.position.y-et,S.position.z);if(T.state==="work"){let wt=ss("crane")[0],Ct=Math.max(1.3,(e?32:42)*ut/wt);ie(q,et,ft,.34*Ct),de(Qe("crane",40),q,et,ft,Ct,v*.45+T.id*2,-9,0,At,At,13,.5)}let bt=Math.max(Ge(),(T.state==="work"?e?27:34:e?22:28)*ut),yt=T.state==="work"?.8*bt:0;je(q+yt,et-yt*.4,ft,bt,-1.45+(T.state==="work"?.9:0),T.state==="work"?rc:Qi,v*(T.state==="work"?4.8:4)+T.id*2)}}let Ha={};function Wa(v){let A=H&&H.areas[v],E=h.towns[v],T=A?Rs(E,A):4,F=T+"";if(Ha[v]&&Ha[v].key===F)return Ha[v].l;let G=E.c,k=E.b.slice(0,T).map(et=>[et[0]/100,et[1]/100]),tt=[],$=G[0]/100,W=G[1]/100;for(let et=-7;et<=5;et+=.45)for(let ft=-7;ft<=7;ft+=.45){let ut=$+ft,bt=W+et,yt=ce(ut,bt)&&ce(ut-.5,bt)&&ce(ut+.5,bt)&&ce(ut,bt-.4),wt=Math.hypot(ft,et*1.15);if(yt){for(let[Ct,Vt]of k){let $t=Math.abs(ut-Ct),Qt=bt-Vt;if(Math.max($t,Math.abs(Qt))<1.62){yt=!1;break}$t<1.7&&Qt>0&&Qt<4.6&&(wt+=(4.6-Qt)*1.1)}yt&&tt.push([wt,ut,bt])}}tt.sort((et,ft)=>et[0]-ft[0]);let q=[];for(let[,et,ft]of tt)if(q.every(ut=>Math.hypot(ut[0]-et,ut[1]-ft)>1.15)&&q.push([et,ft,sr(et,ft)+.03]),q.length>5)break;return q.length||q.push([$,W,G[2]/100]),Ha[v]={key:F,l:q},q}let Yr=(v,A)=>{let E=Wa(v);return E[Math.min(E.length-1,A)]},rr=new Map,Xa=[],Vp=(v,A,E)=>{let T=(Va=Va||hu(h,zt))(v,A),F=Be(E,0,1)*T.len,G=T.L[T.L.length-1];for(let tt of T.L){if(F<=tt.p.len){G=tt;break}F-=tt.p.len}let k=qt(G.p,G.back?G.p.len-F:F,0);return{q:k,yaw:k[3]+(G.back?Math.PI:0),wet:G.sea||k[4]}};function Hp(v){if(!Xa.length)return;let A=f.uT.value,E=2*Math.tan(S.fov*Math.PI/360)/Ye,T=f.uFar.value;for(let F of Xa){let G=rr.get(F.id);(!G||G.P!==F.P)&&(G&&G.gone(),G=cp(F.P,{mesh:_,own:I,scene:L}),G.ready(),rr.set(F.id,G));let k=(e?58:80)*(F.big||1),tt,$,W,q,et,ft=!1,ut=!1,bt=(yt,wt,Ct)=>Math.max(1.22,k*re(1,1.15,T)*E*Math.hypot(S.position.x-yt,S.position.y-wt,S.position.z-Ct));if(F.b!==void 0&&F.b!==F.a){let yt=Vp(F.a,F.b,F.f);[tt,$,W]=yt.q,ft=!!yt.wet,q=yt.yaw,ut=!0,et=bt(tt,$,W);let wt=Yr(F.a,F.k||0),Ct=Yr(F.b,F.k||0),Vt=Be(F.f*14,0,1),$t=Be((1-F.f)*14,0,1);if(Vt<1&&(tt=re(wt[0],tt,Vt),$=re(wt[1],$,Vt),W=re(wt[2],W,Vt)),$t<1&&(tt=re(Ct[0],tt,$t),$=re(Ct[1],$,$t),W=re(Ct[2],W,$t)),ft){let Qt=H.t<3?"sailship":H.t<10?"steamship":"ferry",me=Math.max(1.2,et*.95/ss(Qt)[0]);de(Qe(Qt,40),tt,$,0,me,q,-9,0,At,At,13,.5),W=.42*ss(Qt)[0]*me}}else{let yt=Yr(F.a,F.k||0),wt=[-2.15,-2.75,-1.55,2.7][F.k||0],Ct=ir(F.a),Vt=(f.uTown.value[F.a].z-1.5)*Ct[2];et=bt(yt[0],yt[1],yt[2]);let $t=Ct[0]+(Vt+.35*et)*Math.cos(wt),Qt=Ct[1]+(Vt+.35*et)*Math.sin(wt);tt=re(yt[0],$t,T),$=re(yt[1],Qt,T),W=re(yt[2],sr($t,Qt),T),q=Math.atan2(S.position.y-$,S.position.x-tt)+(F.turn||0)}if(G.yaw=G.yaw===void 0||Ee?q:un(G.yaw,q,v*(ut?4:6)),F.P.walk=ut&&!ft?7.5:0,F.P.run(v,Ee),F.light&&F.light(F.a),G.at=[tt,$,W,et],G.show(tt,$,W,et,G.yaw,F.a,Ee),ft||ie(tt,$,W,.3*et),F.ring){let yt=.42*et;de(Qe("ring",6),tt,$,W+.03,yt*(1+.05*Math.sin(A*3)),0,-9,0,At,At,13,.5)}}}function Wp(v){Xa=v||[];let A=new Set(Xa.map(E=>E.id));for(let[E,T]of rr)A.has(E)||(T.gone(),rr.delete(E));Me()}function _u(v,A){let E=null,T=1;for(let[F,G]of rr){if(!G.at)continue;let[k,tt,$,W]=G.at,[q,et]=Fs.project(k,tt,$+W*.5),ft=W/2/(2*Math.tan(S.fov*Math.PI/360)/Ye*Math.hypot(S.position.x-k,S.position.y-tt,S.position.z-$)),ut=Math.max(Math.abs(v-q)/Math.max(18,ft*.62),Math.abs(A-et)/Math.max(24,ft*1.1));ut<T&&(T=ut,E=F)}return E}let Kr=-1,ar=0,xc=0;function Xp(v){let A=new Float32Array(R*N),E=[-190,-172,200,205];for(let F of h.areas[v])for(let G=0;G<N;G++){let k=E[3]-(G+.5)/N*377,tt=[];for(let $=0,W=F.length/2,q=W-1;$<W;q=$++){let et=F[2*q+1]/10,ft=F[2*$+1]/10;et>k!=ft>k&&tt.push((F[2*q]+(F[2*$]-F[2*q])*(k-et)/(ft-et))/10)}tt.sort(($,W)=>$-W);for(let $=0;$+1<tt.length;$+=2){let W=(tt[$]+190)/390*R,q=(tt[$+1]+190)/390*R;for(let et=Math.max(0,Math.floor(W));et<=Math.min(R-1,Math.floor(q));et++)A[G*R+et]=Math.max(A[G*R+et],Math.min(et+1,q)-Math.max(et,W))}}let T=new Float32Array(R*N);for(let F=0;F<2;F++){for(let G=0;G<N;G++)for(let k=0;k<R;k++){let tt=G*R+k;T[tt]=(A[G*R+Math.max(0,k-1)]+A[tt]*2+A[G*R+Math.min(R-1,k+1)])/4}for(let G=0;G<N;G++)for(let k=0;k<R;k++){let tt=G*R+k;A[tt]=(T[Math.max(0,G-1)*R+k]+T[tt]*2+T[Math.min(N-1,G+1)*R+k])/4}}for(let F=0;F<A.length;F++)w[F]=A[F]*255;B.needsUpdate=!0}let $r=(v,A)=>{v*=10,A*=10;for(let E=0;E<13;E++)for(let T of h.areas[E]){let F=!1;for(let G=0,k=T.length/2,tt=k-1;G<k;tt=G++)T[2*G+1]>A!=T[2*tt+1]>A&&v<(T[2*tt]-T[2*G])*(A-T[2*G+1])/(T[2*tt+1]-T[2*G+1])+T[2*G]&&(F=!F);if(F)return E}return-1};function qp(v,A,E,T=9){let F=$r(v,A);if(F>=0&&(!E||E[F]))return F;let G=-1,k=T*10;v*=10,A*=10;for(let tt=0;tt<13;tt++)if(!(E&&!E[tt])){for(let $ of h.areas[tt])for(let W=0;W<$.length;W+=4){let q=Math.hypot($[W]-v,$[W+1]-A);q<k&&(k=q,G=tt)}for(let $ of h.towns[tt].s.O){let W=Math.hypot($[0]/10-v,$[1]/10-A)*.8;W<k&&(k=W,G=tt)}}return G>=0?G:F}let kn=2,Ye=2,We={l:0,r:0,t:0,b:0},or=[0,0],Yp=[...h.areas.flatMap(v=>v.flatMap(A=>{let E=[];for(let T=0;T<A.length;T+=16)E.push([A[T]/10,A[T+1]/10]);return E})),[f.uFrame.value.x,f.uFrame.value.y],[f.uFrame.value.x,f.uFrame.value.w],[f.uFrame.value.z,f.uFrame.value.y],[f.uFrame.value.z,f.uFrame.value.w]],yu="",vc=null;function _c(){let v=[kn,Ye,We.l,We.r,We.t,We.b].join();if(v===yu)return{...vc};let A=Math.max(120,kn-We.l-We.r)*.965,E=Math.max(120,Ye-We.t-We.b)*.955,T=53,F=Ye/(2*Math.tan(S.fov*Math.PI/360)),G=Math.sin(T*Math.PI/180),k=Math.cos(T*Math.PI/180),tt=-13,$=14,W=700;for(let q=0;q<14;q++){let et=9,ft=-9,ut=9,bt=-9;for(let[yt,wt]of Yp){let Ct=W+k*(wt-$),Vt=(yt-tt)/Ct,$t=G*(wt-$)/Ct;et=Math.min(et,Vt),ft=Math.max(ft,Vt),ut=Math.min(ut,$t),bt=Math.max(bt,$t)}tt+=(et+ft)/2*W,$+=(ut+bt)/2*W/G,W*=Math.max((ft-et)*F/A,(bt-ut)*F/E)}return yu=v,vc={x:tt,y:$,d:W,az:0,el:T},{...vc}}let Xt={x:-13,y:14,d:800,az:0,el:53},ne={...Xt},Kp=null,lr=v=>v<45?re(26,33,ts(22,45,v)):re(33,53,ts(45,330,v));function $p(v){let A=v.flatMap(q=>Array.isArray(q)?[q]:h.areas[q].flatMap(et=>{let ft=[];for(let ut=0;ut<et.length;ut+=16)ft.push([et[ut]/10,et[ut+1]/10]);return ft})),E=Math.max(120,kn-We.l-We.r)*.94,T=Math.max(120,Ye-We.t-We.b)*.9,F=Ye/(2*Math.tan(S.fov*Math.PI/360)),G=0,k=0,tt=300,$=50;for(let[q,et]of A)G+=q/A.length,k+=et/A.length;for(let q=0;q<14;q++){$=lr(tt);let et=Math.sin($*Math.PI/180),ft=Math.cos($*Math.PI/180),ut=9,bt=-9,yt=9,wt=-9;for(let[Ct,Vt]of A){let $t=Math.max(20,tt+ft*(Vt-k)),Qt=(Ct-G)/$t,me=et*(Vt-k)/$t;ut=Math.min(ut,Qt),bt=Math.max(bt,Qt),yt=Math.min(yt,me),wt=Math.max(wt,me)}G+=(ut+bt)/2*tt,k+=(yt+wt)/2*tt/et,tt*=Math.max((bt-ut)*F/E,(wt-yt)*F/T)}let W=_c();return tt>W.d*.96?W:{x:G,y:k,d:Math.max(60,tt),az:0,el:$}}let qa=0,Ns=0,rs=!1,Mu=v=>{rs=!1,Object.assign(ne,_c()),v&&Object.assign(Xt,ne),Kr=-1,ar=0,Me()};function Zp(v,A=1,E=!1,T){rs=!1;let F=h.towns[v],G=Math.max(120,kn-We.l-We.r),k=Math.max(120,Ye-We.t-We.b),tt=Math.tan(S.fov*Math.PI/360),$=Math.max(F.R/100,7)+4,W=Math.max(2.15*$*Ye/(2*tt)/G,2*$*.62*Ye/(2*tt)/k)*A;Object.assign(ne,{x:F.c[0]/100,y:F.c[1]/100,d:W,az:0,el:lr(W)-3},T),E&&Object.assign(Xt,ne),Me()}function Ya(){let v=_c();ne.d=Be(ne.d,16,v.d*1.12);let A=1-Be(ne.d/v.d,0,1);ne.x=Be(ne.x,re(v.x,-185,A**.6),re(v.x,185,A**.6)),ne.y=Be(ne.y,re(v.y,-165,A**.6),re(v.y,195,A**.6))}function Jp(){let v=Xt.az*Math.PI/180,A=Xt.el*Math.PI/180,E=Xt.x-Math.sin(v)*Math.cos(A)*Xt.d,T=Xt.y-Math.cos(v)*Math.cos(A)*Xt.d,F=Math.sin(A)*Xt.d+1;S.position.set(E,T,F),S.up.set(0,0,1),S.lookAt(Xt.x,Xt.y,1),S.near=Math.max(.5,Xt.d*.06),S.far=Xt.d*9+500,f.uNear.value=S.near,S.aspect=kn/Ye,S.setViewOffset(kn,Ye,or[0],or[1],kn,Ye),S.updateProjectionMatrix(),S.updateMatrixWorld(),S.matrixWorldInverse.copy(S.matrixWorld).invert(),f.uVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),f.uEye.value.copy(S.position),f.uFog.value.set(Xt.d*1.25+20,Xt.d*4.2+260);let G=S.matrixWorld.elements;f.uRight.value.set(G[0],G[1],G[2]),f.uUp.value.set(G[4],G[5],G[6])}let Ka=new st;function as(v,A,E=.62){Ka.set(v/kn*2-1,1-A/Ye*2,.5).unproject(S).sub(S.position);let T=(E-S.position.z)/Ka.z;return T>0?[S.position.x+Ka.x*T,S.position.y+Ka.y*T]:null}let hi=new Map,os=0,Qp=null,Ds=!1,$a=v=>{let A=i.getBoundingClientRect();return[v.clientX-A.left,v.clientY-A.top]},jp=v=>{Ds&&(i.setPointerCapture?.(v.pointerId),hi.set(v.pointerId,$a(v)),os=0,Qp=null,Kp=null,Ns=0,i.classList.add("drag"))},tm=v=>{let A=$a(v);if(!hi.has(v.pointerId)){if(v.pointerType==="mouse"&&t.onHover){let T=as(...A);t.onHover(T?$r(...T):-1,...A)}return}let E=hi.get(v.pointerId);if(hi.size===1){let T=A[0]-E[0],F=A[1]-E[1];if(os+=Math.abs(T)+Math.abs(F),os<5&&v.pointerType!=="mouse")return;if(v.buttons&2||v.shiftKey)ne.az=Be(ne.az+T*.25,-70,70),ne.el=Be(ne.el+F*.18,22,74),Xt.az=ne.az,Xt.el=ne.el;else{let G=as(...E),k=as(...A);G&&k&&(ne.x+=G[0]-k[0],ne.y+=G[1]-k[1],Ya(),Xt.x=ne.x,Xt.y=ne.y)}hi.set(v.pointerId,A)}else if(hi.size===2){let T=[...hi].find(([et])=>et!==v.pointerId)[1],F=Math.hypot(A[0]-T[0],A[1]-T[1]),G=Math.hypot(E[0]-T[0],E[1]-T[1])||1,k=Math.atan2(A[1]-T[1],A[0]-T[0]),tt=Math.atan2(E[1]-T[1],E[0]-T[0]);os+=9;let $=[(A[0]+T[0])/2,(A[1]+T[1])/2],W=as(...$);yc(G/F,W,!0);let q=(k-tt)*180/Math.PI;q>180&&(q-=360),q<-180&&(q+=360),ne.az=Be(ne.az+q*.8,-70,70),Xt.az=ne.az,hi.set(v.pointerId,A)}os>=5&&(rs=!0),Me()};function yc(v,A,E){let T=ne.d;ne.d*=v,Ya();let F=1-ne.d/T;A&&F>0&&(ne.x+=(A[0]-ne.x)*F,ne.y+=(A[1]-ne.y)*F),Ya(),Math.abs(ne.az)<71&&(ne.el=lr(ne.d)),E&&Object.assign(Xt,ne),rs=!0,Me()}let em=v=>{if(!hi.has(v.pointerId))return;let A=$a(v);if(hi.delete(v.pointerId),i.classList.remove("drag"),os<6&&Ds&&t.onHero){let E=_u(...A);if(E){t.onHero(E);return}}if(os<6&&Ds&&t.onFolk){let E=Rp(...A);if(E){t.onFolk(fu(E));return}}if(os<6&&Ds&&t.onPick){let E=as(...A);if(E){let T=-1,F=1e9;h.towns.forEach((G,k)=>{let tt=ir(k),$=Math.hypot(E[0]-tt[0],E[1]-tt[1]-1)/(G.R/100);$<F&&(F=$,T=k)}),t.onPick(F<1.15?T:$r(...E),...A)}}},nm=v=>{Ds&&(v.preventDefault(),yc(Math.exp(Be(v.deltaY,-120,120)*(v.ctrlKey?.006:.0016)),as(...$a(v))))};i.addEventListener("pointerdown",jp),i.addEventListener("pointermove",tm),i.addEventListener("pointerup",em),i.addEventListener("pointercancel",v=>{hi.delete(v.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",nm,{passive:!1}),i.addEventListener("contextmenu",v=>Ds&&v.preventDefault());let ui=1,Za=0,ls=0,cr=0,Mc=0,Ja=!0,Ee=!!t.still,cs=t.night?1:0,Us=cs,hr=null,Qa=!1,Sc=1,Su=1,ja=(v,A,E,T)=>T.set(re(v[0],A[0],E),re(v[1],A[1],E),re(v[2],A[2],E));function im(){let v=cs;if(hr){let A=(f.uT.value-hr.t)/hr.d;if(A>=1)hr=null;else{let E=ts(.18,.42,A)*(1-ts(.66,.92,A));v=cs<.5?E*.92:1-E}}if(f.uMix.value=v,ja(es.sunC,lc.sunC,ts(0,.8,v),f.uSunC.value),ja(es.sky,lc.sky,v,f.uSkyC.value),ja(es.gnd,lc.gnd,v,f.uGndC.value),ja(es.haze,lc.haze,v,f.uHaze.value),v>.02&&v<.98){let A=Math.sin(v*Math.PI);f.uSunC.value.multiply(new st(1+.1*A,1-.18*A,1-.42*A)),f.uHaze.value.multiply(new st(1+.3*A,1-.02*A,1-.18*A))}}let hs=zr,us=zr,fs=null,to=!1;function sm(v){if(fs){let et=(f.uT.value-fs.t)/fs.d;us=et<1?ou((.36+et)%1,to):zr,et>=1&&(fs=null)}if(hs!==us){let et=Ee?1:1-Math.exp(-v*(fs?9:2.2)),ft=0;hs=hs.map((ut,bt)=>{let yt=us[bt]-ut;return ft=Math.max(ft,Math.abs(yt)),ut+yt*et}),(ft<.002||Ee)&&(hs=us)}let[A,E,T,F,G,k,tt,$]=hs;if(f.uYa.value.set(A,E,T,F),f.uYb.value.set(G,$),F>0){let et=1-f.uMix.value;f.uSunC.value.multiply(new st(1-.13*F,1-.07*F,1+.03*F)),f.uGndC.value.multiplyScalar(1+.75*F),f.uSkyC.value.multiply(new st(1-.06*F*et,1-.02*F*et,1+.03*F*et))}let W=tt*.3*Be((95-Xt.d)/40,0,1),q=Ee?0:Math.max(k*(Xt.d>200?.7:1),W);ri.visible=q>.01,q>.01&&(f.uFk.value.set(q,k>=W?0:1),f.uFl.value.set(Xt.x,Xt.y,0,Be(Xt.d*1.35,16,470)))}function bu(v){Ns&&(qa+=(Ns-qa)*(1-Math.exp(-v*2.2)),Math.abs(Math.log(ne.d/Xt.d))<.012&&Math.hypot(ne.x-Xt.x,ne.y-Xt.y)<Xt.d*.01&&(Ns=0)),f.uT.value+=v;let A=f.uT.value,E=1-Math.exp(-v*(Ns?qa:4.2));Ee&&(Object.assign(Xt,ne),cs=Us);let T=Ns?.42*Math.hypot(ne.x-Xt.x,ne.y-Xt.y):0;Xt.d*=Math.exp(Math.log((ne.d+T)/Xt.d)*E),Xt.x=re(Xt.x,ne.x,E),Xt.y=re(Xt.y,ne.y,E),Xt.az=re(Xt.az,ne.az,E),Xt.el=re(Xt.el,T>1?lr(ne.d+T):ne.el,E);{let F=Ee?1:E,G=(We.r-We.l)/2,k=(We.b-We.t)/2;or=[re(or[0],G,F),re(or[1],k,F)]}cs=Math.abs(Us-cs)<.004?Us:re(cs,Us,1-Math.exp(-v*3)),f.uSel.value=re(f.uSel.value,ar,Ee?1:1-Math.exp(-v*7)),f.uPaint.value=re(f.uPaint.value,xc,Ee?1:1-Math.exp(-v*11)),f.uPaint.value<.004&&!xc&&(f.uPaint.value=0),wc.step(v,Ee),f.uReal.value=re(f.uReal.value,wc.on?0:Wr,Ee?1:1-Math.exp(-v*2.4)),f.uReal.value<.004&&!Wr&&(f.uReal.value=0),f.uOld.value=re(f.uOld.value,nr,Ee?1:1-Math.exp(-v*(Wr&&!nr?.7:2.4))),f.uOld.value<.004&&!nr&&(f.uOld.value=0),f.uRealK.value=Ee?1:Math.min(1,f.uRealK.value+v/1.7),im(),sm(v),Sc=re(Sc,Su,1-Math.exp(-v*3)),f.uGo.value+=v*(Sc-1);for(let F=0;F<13;F++)if(p[F]!==x[F]){let G=x[F];p[F]=Ee||Math.abs(p[F]-G)<.01?G:re(p[F],G,1-Math.exp(-v*9)),f.uLight.value[F]=g[F]*p[F]}if(hc.forEach((F,G)=>{let k=(F[0]+A*.42*(1+.2*G%3)+230)%470-230;Is.P.array[G*4]=k,f.uCloud.value[G].set(k,F[1],F[2]*1.05,f.uCl.value*(1-f.uMix.value*.6))}),Is.P.needsUpdate=!0,f.uFar.value=.95*ts(150,460,Xt.d),f.uCl.value=ts(170,420,Xt.d)*(H&&H.clouds===0?0:.93),Is.m.visible=f.uCl.value>.01,H&&Oe(Ee?0:v),Jp(),A<Wt&&!Ee)!oi&&(A*30|0)%4===0&&(oi=1),A-za>.35&&(oi=2);else if(Wt&&A>=Wt){Wt=0,oi=2;let F=li.length;li=[],F&&Nt()}ka(),l.render(L,S),t.onFrame&&t.onFrame(Fs)}function ki(v){if(Za=0,Qa||!Ja)return;let A=ls?Math.min(.05,(v-ls)/1e3):.016;if(ls&&!Ee){let E=v-ls;if(E>27?cr++:E<20&&Mc++,cr+Mc>=50){let T=Math.min(devicePixelRatio||1,2);cr>24&&ui>.8?(ui=Math.max(.8,ui*.84),l.setPixelRatio(ui),l.setSize(kn,Ye,!1)):cr>24&&E>90&&(ki.bad=(ki.bad||0)+1)>1?(Ee=!0,hr=null,t.onSlow&&t.onSlow()):cr<3&&ui<T&&!ki.max&&(ui=Math.min(T,ui*1.12),l.setPixelRatio(ui),l.setSize(kn,Ye,!1),ki.n=(ki.n||0)+1,ki.n>4&&(ki.max=1)),cr=Mc=0}}ls=v,bu(Ee?0:A),Ee||(Za=requestAnimationFrame(ki))}function Me(){!Za&&Ja&&!Qa&&!rm&&(Za=requestAnimationFrame(ki))}let rm=!!t.manual,bc=()=>{let v=i.getBoundingClientRect();kn=Math.max(2,Math.round(v.width)),Ye=Math.max(2,Math.round(v.height)),l.setPixelRatio(ui),l.setSize(kn,Ye,!1),Me()};ui=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),bc(),new ResizeObserver(()=>{bc(),Ya()}).observe(i),document.addEventListener("visibilitychange",()=>{Ja=!document.hidden,ls=0,Ja&&Me()}),i.addEventListener("webglcontextlost",v=>{v.preventDefault(),Qa=!0,t.onLost&&t.onLost()});let Gi=new st,wc=Ap({R:l,U:f,cam:S,picture:Ba,texture:v=>d(v,Fn,!0),meshes:Ut,ask:Me}),am=()=>H?H.t>9?8:H.t>4?5:0:0,Fs={map:h,set:Ft,home:Mu,visit:Zp,zoom:yc,cur:Xt,goal:ne,info:()=>l.info.render,get strayed(){return rs},get ratio(){return ui},size:bc,pad(v,A){We={...We,...v},A&&(or=[(We.r-We.l)/2,(We.b-We.t)/2]),Me()},free(v){Ds=v,i.style.touchAction=v?"none":""},still(v){Ee=v,ls=0,Me()},stop(v){Qa=v,ls=0,v||Me()},round(v,A){to=!!A,fs=v&&!Ee?{t:f.uT.value,d:v}:null,fs||(us=zr),Me()},season(v,A,E){fs=null,to=!!E,us=ou(v,to),A&&(hs=us),(hs!==us||A)&&Me()},get year(){return hs},rise:wc,hour(v){Su=v?v.wind:1;for(let A=0;A<13;A++)x[A]=v&&v.lit?v.lit[A]:1;v&&(Us=v.dark),Me()},night(v,A){Us=v?1:0,A&&(cs=Us),Me()},swing(v){hr=v&&!Ee?{t:f.uT.value,d:v}:null},select(v){v>=0?(v!==Kr&&Xp(v),ar=1):ar=0,Kr=v,Me()},clouds(v){f.uCl.value=v},paint(v){v&&(ht(),f.uLev.value.set(v),f.uHov.value=-1),xc=v?1:0,Me()},hover(v){f.uHov.value=v,Me()},at(v,A,E,T){let F=as(v,A);return F?{a:qp(F[0],F[1],E,T),x:F[0],y:F[1]}:{a:-1}},hold:Dp,holdAt(v,A){if(!mn)return;let E=as(v,A);mn.on=!!E,E&&(mn.gx=E[0],mn.gy=E[1],mn.new&&(mn.x=E[0],mn.y=E[1],mn.new=!1)),Me()},letGo(v,A){if(!mn)return;if(mn.end=!0,v===void 0||v<0){mn.on=!1,Me();return}let E=null;if(A){for(let[F,G]of zn)if(F.startsWith(A)&&G.t1<0&&(E=G,!mn.first))break}let T=ir(v);mn.to=E?{x:E.x,y:E.y,z:E.z,s:E.s}:{x:T[0],y:T[1],z:1,s:.4},Me()},heroes:Wp,heroAt(v){let A=rr.get(v);if(!A||!A.at)return null;let[E,T,F,G]=A.at,k=Fs.project(E,T,F),tt=Fs.project(E,T,F+G);return[tt[0],tt[1],k[1]-tt[1],E,T,F,G]},hit:_u,street(v,A=!1,E=0,T){rs=!1,E=E||Be(28*Ye/844,17,31);let F=Yr(v,0);Object.assign(ne,{x:F[0],y:F[1]+1.4,d:E,az:0,el:lr(E)+am()},T),A&&Object.assign(Xt,ne),Kr=-1,ar=0,Me()},spots:Wa,glide(v){qa=0,Ns=v},look(v,A,E,T){rs=!1,Object.assign(ne,{x:v,y:A,d:E,az:0,el:lr(E)},T),Me()},find(v){let A=null;for(let[E,T]of zn)if(E.startsWith(v)&&T.m!=="blades"&&T.m!=="vanes"&&T.m!=="sails"&&T.m!=="wheel"&&(!A||T.t1<0)&&(A=T,T.t1<0))break;return A&&[A.x,A.y,A.z]},realm:Fp,prepare:v=>{mu(v)},crews(v){qr=v,v||Me()},marks(v){mc=v||[],Me()},frame(v,A){rs=!1,Object.assign(ne,$p(v)),A&&Object.assign(Xt,ne),Kr=-1,ar=0,Me()},folkAt(){if(!He||f.uT.value>He.t1)return null;let v=He.q;return Fs.project(v[0],v[1],v[2]+He.h*1.12)},get near(){return is},askFolk:fu,feast:Cp,cheer(v,A=5){Te[v]=f.uT.value+A,Me()},get folk(){return Kt.length},get crowd(){return Ze},get works(){return zi.length},town(v,A){let E=ir(v),T=H?H.areas[v].age:0;return A?Gi.set(E[0],E[1]-3.4-f.uFar.value*(f.uTown.value[v].z-1.5)*.9,.4):Gi.set(E[0],E[1]+2.2+f.uFar.value*(f.uTown.value[v].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][T]*(1+f.uFar.value)),Gi.project(S),[(Gi.x*.5+.5)*kn,(.5-Gi.y*.5)*Ye,Gi.z<1]},project(v,A,E){return Gi.set(v,A,E).project(S),[(Gi.x*.5+.5)*kn,(.5-Gi.y*.5)*Ye]},step(v,A=1){for(let E=0;E<A;E++)bu(v)},get puffs(){return Rt.instanceCount},smS:xt,smQ:ct,renderer:l,U:f};return Mu(!0),Fs}export{_2 as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
