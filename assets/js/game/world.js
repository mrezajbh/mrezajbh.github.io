var Wf=0,Bh=1,qf=2;var No=1,Xf=2,kr=3,Ts=0,Ln=1,gn=2,Xs=0,zr=1,kh=2,zh=3,Vh=4,Pc=5;var Ys=100,Yf=101,Kf=102,$f=103,Zf=104,Jf=200,Ic=201,jf=202,Qf=203,Gh=204,Do=205,td=206,ed=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,cd=214,Za=0,Ja=1,ja=2,Nr=3,Qa=4,tc=5,ec=6,nc=7,Hh=0,ld=1,hd=2,Ni=0,Wh=1,qh=2,Xh=3,Yh=4,Kh=5,$h=6,Zh=7;var Jh=300,Ks=301,Vr=302,Lc=303,Nc=304,Hs=1e3,Ci=1001,ic=1002,rn=1003,ud=1004;var Uo=1005;var Ze=1006,Dc=1007;var ci=1008;var an=1009,jh=1010,Qh=1011,As=1012,Uc=1013,Mi=1014,ei=1015,Si=1016,Fc=1017,Oc=1018,$s=1020,tu=35902,eu=35899,nu=1021,iu=1022,Nn=1023,Xi=1026,$i=1027,Dn=1028,Bc=1029,bi=1030,kc=1031;var zc=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,Kc=37488,$c=37489,zo=37490,Zc=37491,Jc=37808,jc=37809,Qc=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,cl=37819,ll=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,Vo=36285,gl=36286;var go=2300,sc=2301,Ka=2302,Lh=2303,Nh=2400,Dh=2401,Uh=2402;var fd=3200;var su=0,dd=1,ni="",$n="srgb",Ws="srgb-linear",xo="linear",Oe="srgb";var $a=7680;var pd=519,md=512,gd=513,xd=514,Go=515,vd=516,yd=517,ru=518,ou=519,au=35044,Gr=35048;var li="300 es",ri=2e3,vo=2001;function Nm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=yo("canvas");return i.style.display="block",i}var vf={},Dr=null;function _o(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Md(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=Md(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mo(...i){let t=i.join(" ");t in vf||(vf[t]=!0,oe(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[Za]:Za,[ja]:ec,[Qa]:Qa,[Nr]:tc,[Ja]:Ja,[ec]:ja,[nc]:nc,[tc]:Nr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,rc=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Um(i,t){return(i%t+t)%t}function uh(i,t,e){return(1-e)*i+e*t}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,t){if(t.constructor===Float32Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ad(i,t){if(t.constructor===Float32Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fu=class fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;var xe=fu,Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let l=n[s+0],h=n[s+1],u=n[s+2],x=n[s+3],p=r[o+0],g=r[o+1],y=r[o+2],d=r[o+3];if(x!==d||l!==p||h!==g||u!==y){let f=l*p+h*g+u*y+x*d;f<0&&(p=-p,g=-g,y=-y,d=-d,f=-f);let a=1-c;if(f<.9995){let v=Math.acos(f),_=Math.sin(v);a=Math.sin(a*v)/_,c=Math.sin(c*v)/_,l=l*a+p*c,h=h*a+g*c,u=u*a+y*c,x=x*a+d*c}else{l=l*a+p*c,h=h*a+g*c,u=u*a+y*c,x=x*a+d*c;let v=1/Math.sqrt(l*l+h*h+u*u+x*x);l*=v,h*=v,u*=v,x*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],l=n[s+1],h=n[s+2],u=n[s+3],x=r[o],p=r[o+1],g=r[o+2],y=r[o+3];return t[e]=c*y+u*x+l*g-h*p,t[e+1]=l*y+u*p+h*x-c*g,t[e+2]=h*y+u*g+c*p-l*x,t[e+3]=u*y-c*x-l*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,l=Math.sin,h=c(n/2),u=c(s/2),x=c(r/2),p=l(n/2),g=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=p*u*x+h*g*y,this._y=h*g*x-p*u*y,this._z=h*u*y+p*g*x,this._w=h*u*x-p*g*y;break;case"YXZ":this._x=p*u*x+h*g*y,this._y=h*g*x-p*u*y,this._z=h*u*y-p*g*x,this._w=h*u*x+p*g*y;break;case"ZXY":this._x=p*u*x-h*g*y,this._y=h*g*x+p*u*y,this._z=h*u*y+p*g*x,this._w=h*u*x-p*g*y;break;case"ZYX":this._x=p*u*x-h*g*y,this._y=h*g*x+p*u*y,this._z=h*u*y-p*g*x,this._w=h*u*x+p*g*y;break;case"YZX":this._x=p*u*x+h*g*y,this._y=h*g*x+p*u*y,this._z=h*u*y-p*g*x,this._w=h*u*x-p*g*y;break;case"XZY":this._x=p*u*x-h*g*y,this._y=h*g*x-p*u*y,this._z=h*u*y+p*g*x,this._w=h*u*x+p*g*y;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],l=e[9],h=e[2],u=e[6],x=e[10],p=n+c+x;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>c&&n>x){let g=2*Math.sqrt(1+n-c-x);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(c>x){let g=2*Math.sqrt(1+c-n-x);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+x-n-c);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+o*c+s*h-r*l,this._y=s*u+o*l+r*c-n*h,this._z=r*u+o*h+n*l-s*c,this._w=o*u-n*c-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let l=1-e;if(c<.9995){let h=Math.acos(c),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class du{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,l=t.w,h=2*(o*s-c*n),u=2*(c*e-r*s),x=2*(r*n-o*e);return this.x=e+l*h+o*x-c*u,this.y=n+l*u+c*h-r*x,this.z=s+l*x+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,l=e.z;return this.x=s*l-r*c,this.y=r*o-n*l,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var ot=du,fh=new ot,yf=new Pi,pu=class pu{constructor(t,e,n,s,r,o,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,h)}set(t,e,n,s,r,o,c,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=c,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],l=n[6],h=n[1],u=n[4],x=n[7],p=n[2],g=n[5],y=n[8],d=s[0],f=s[3],a=s[6],v=s[1],_=s[4],E=s[7],C=s[2],w=s[5],m=s[8];return r[0]=o*d+c*v+l*C,r[3]=o*f+c*_+l*w,r[6]=o*a+c*E+l*m,r[1]=h*d+u*v+x*C,r[4]=h*f+u*_+x*w,r[7]=h*a+u*E+x*m,r[2]=p*d+g*v+y*C,r[5]=p*f+g*_+y*w,r[8]=p*a+g*E+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*c*h-n*r*u+n*c*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],u=t[8],x=u*o-c*h,p=c*l-u*r,g=h*r-o*l,y=e*x+n*p+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/y;return t[0]=x*d,t[1]=(s*h-u*n)*d,t[2]=(c*n-s*o)*d,t[3]=p*d,t[4]=(u*e-s*l)*d,t[5]=(s*r-c*e)*d,t[6]=g*d,t[7]=(n*l-h*e)*d,t[8]=(o*e-n*r)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*c)+o+t,-s*h,s*l,-s*(-h*o+l*c)+c+e,0,0,1),this}scale(t,e){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(t,e)),this}rotate(t){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var de=pu,dh=new de,_f=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:_f,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:_f,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}var Re=Fm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=yo("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Om=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Bm=0,mh=new ot,Tn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Ze,o=ci,c=Nn,l=an,h=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Zs(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Jh;Tn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],x=l[8],p=l[1],g=l[5],y=l[9],d=l[2],f=l[6],a=l[10];if(Math.abs(u-p)<.01&&Math.abs(x-d)<.01&&Math.abs(y-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(x+d)<.1&&Math.abs(y+f)<.1&&Math.abs(h+g+a-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,E=(g+1)/2,C=(a+1)/2,w=(u+p)/4,m=(x+d)/4,A=(y+f)/4;return _>E&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=m/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-y)*(f-y)+(x-d)*(x-d)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(f-y)/v,this.y=(x-d)/v,this.z=(p-u)/v,this.w=Math.acos((h+g+a-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var pe=mu,ac=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rc=class Rc{constructor(t,e,n,s,r,o,c,l,h,u,x,p,g,y,d,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,h,u,x,p,g,y,d,f)}set(t,e,n,s,r,o,c,l,h,u,x,p,g,y,d,f){let a=this.elements;return a[0]=t,a[4]=e,a[8]=n,a[12]=s,a[1]=r,a[5]=o,a[9]=c,a[13]=l,a[2]=h,a[6]=u,a[10]=x,a[14]=p,a[3]=g,a[7]=y,a[11]=d,a[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let p=o*u,g=o*x,y=c*u,d=c*x;e[0]=l*u,e[4]=-l*x,e[8]=h,e[1]=g+y*h,e[5]=p-d*h,e[9]=-c*l,e[2]=d-p*h,e[6]=y+g*h,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,g=l*x,y=h*u,d=h*x;e[0]=p+d*c,e[4]=y*c-g,e[8]=o*h,e[1]=o*x,e[5]=o*u,e[9]=-c,e[2]=g*c-y,e[6]=d+p*c,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,g=l*x,y=h*u,d=h*x;e[0]=p-d*c,e[4]=-o*x,e[8]=y+g*c,e[1]=g+y*c,e[5]=o*u,e[9]=d-p*c,e[2]=-o*h,e[6]=c,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,g=o*x,y=c*u,d=c*x;e[0]=l*u,e[4]=y*h-g,e[8]=p*h+d,e[1]=l*x,e[5]=d*h+p,e[9]=g*h-y,e[2]=-h,e[6]=c*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,g=o*h,y=c*l,d=c*h;e[0]=l*u,e[4]=d-p*x,e[8]=y*x+g,e[1]=x,e[5]=o*u,e[9]=-c*u,e[2]=-h*u,e[6]=g*x+y,e[10]=p-d*x}else if(t.order==="XZY"){let p=o*l,g=o*h,y=c*l,d=c*h;e[0]=l*u,e[4]=-x,e[8]=h*u,e[1]=p*x+d,e[5]=o*u,e[9]=g*x-y,e[2]=y*x-g,e[6]=c*u,e[10]=d*x+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,zm)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),fs.crossVectors(n,Yn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),fs.crossVectors(n,Yn)),fs.normalize(),Aa.crossVectors(Yn,fs),s[0]=fs.x,s[4]=Aa.x,s[8]=Yn.x,s[1]=fs.y,s[5]=Aa.y,s[9]=Yn.y,s[2]=fs.z,s[6]=Aa.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],l=n[8],h=n[12],u=n[1],x=n[5],p=n[9],g=n[13],y=n[2],d=n[6],f=n[10],a=n[14],v=n[3],_=n[7],E=n[11],C=n[15],w=s[0],m=s[4],A=s[8],N=s[12],T=s[1],R=s[5],P=s[9],S=s[13],M=s[2],I=s[6],B=s[10],G=s[14],K=s[3],W=s[7],$=s[11],st=s[15];return r[0]=o*w+c*T+l*M+h*K,r[4]=o*m+c*R+l*I+h*W,r[8]=o*A+c*P+l*B+h*$,r[12]=o*N+c*S+l*G+h*st,r[1]=u*w+x*T+p*M+g*K,r[5]=u*m+x*R+p*I+g*W,r[9]=u*A+x*P+p*B+g*$,r[13]=u*N+x*S+p*G+g*st,r[2]=y*w+d*T+f*M+a*K,r[6]=y*m+d*R+f*I+a*W,r[10]=y*A+d*P+f*B+a*$,r[14]=y*N+d*S+f*G+a*st,r[3]=v*w+_*T+E*M+C*K,r[7]=v*m+_*R+E*I+C*W,r[11]=v*A+_*P+E*B+C*$,r[15]=v*N+_*S+E*G+C*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],l=t[9],h=t[13],u=t[2],x=t[6],p=t[10],g=t[14],y=t[3],d=t[7],f=t[11],a=t[15],v=l*g-h*p,_=c*g-h*x,E=c*p-l*x,C=o*g-h*u,w=o*p-l*u,m=o*x-c*u;return e*(d*v-f*_+a*E)-n*(y*v-f*C+a*w)+s*(y*_-d*C+a*m)-r*(y*E-d*w+f*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10];return e*(o*u-c*h)-n*(r*u-c*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],u=t[8],x=t[9],p=t[10],g=t[11],y=t[12],d=t[13],f=t[14],a=t[15],v=e*c-n*o,_=e*l-s*o,E=e*h-r*o,C=n*l-s*c,w=n*h-r*c,m=s*h-r*l,A=u*d-x*y,N=u*f-p*y,T=u*a-g*y,R=x*f-p*d,P=x*a-g*d,S=p*a-g*f,M=v*S-_*P+E*R+C*T-w*N+m*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return t[0]=(c*S-l*P+h*R)*I,t[1]=(s*P-n*S-r*R)*I,t[2]=(d*m-f*w+a*C)*I,t[3]=(p*w-x*m-g*C)*I,t[4]=(l*T-o*S-h*N)*I,t[5]=(e*S-s*T+r*N)*I,t[6]=(f*E-y*m-a*_)*I,t[7]=(u*m-p*E+g*_)*I,t[8]=(o*P-c*T+h*A)*I,t[9]=(n*T-e*P-r*A)*I,t[10]=(y*w-d*E+a*v)*I,t[11]=(x*E-u*w-g*v)*I,t[12]=(c*N-o*R-l*A)*I,t[13]=(e*R-n*N+s*A)*I,t[14]=(d*_-y*C-f*v)*I,t[15]=(u*C-x*_+p*v)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,l=t.z,h=r*o,u=r*c;return this.set(h*o+n,h*c-s*l,h*l+s*c,0,h*c+s*l,u*c+n,u*l-s*o,0,h*l-s*c,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,l=e._w,h=r+r,u=o+o,x=c+c,p=r*h,g=r*u,y=r*x,d=o*u,f=o*x,a=c*x,v=l*h,_=l*u,E=l*x,C=n.x,w=n.y,m=n.z;return s[0]=(1-(d+a))*C,s[1]=(g+E)*C,s[2]=(y-_)*C,s[3]=0,s[4]=(g-E)*w,s[5]=(1-(p+a))*w,s[6]=(f+v)*w,s[7]=0,s[8]=(y+_)*m,s[9]=(f-v)*m,s[10]=(1-(p+d))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),c=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let h=1/o,u=1/c,x=1/l;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=x,xi.elements[9]*=x,xi.elements[10]*=x,e.setFromRotationMatrix(xi),n.x=o,n.y=c,n.z=l,this}makePerspective(t,e,n,s,r,o,c=ri,l=!1){let h=this.elements,u=2*r/(e-t),x=2*r/(n-s),p=(e+t)/(e-t),g=(n+s)/(n-s),y,d;if(l)y=r/(o-r),d=o*r/(o-r);else if(c===ri)y=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(c===vo)y=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=d,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=ri,l=!1){let h=this.elements,u=2/(e-t),x=2/(n-s),p=-(e+t)/(e-t),g=-(n+s)/(n-s),y,d;if(l)y=1/(o-r),d=o/(o-r);else if(c===ri)y=-2/(o-r),d=-(o+r)/(o-r);else if(c===vo)y=-1/(o-r),d=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=y,h[14]=d,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Rc.prototype.isMatrix4=!0;var Ue=Rc,_r=new ot,xi=new Ue,km=new ot(0,0,0),zm=new ot(1,1,1),fs=new ot,Aa=new ot,Yn=new ot,Sf=new Ue,bf=new Pi,vs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],l=s[1],h=s[5],u=s[9],x=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vm=0,wf=new ot,Mr=new Pi,zi=new Ue,Ea=new ot,lo=new ot,Gm=new ot,Hm=new Pi,Tf=new ot(1,0,0),Af=new ot(0,1,0),Ef=new ot(0,0,1),Cf={type:"added"},Wm={type:"removed"},Sr={type:"childadded",child:null},gh={type:"childremoved",child:null},Zn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new vs,n=new Pi,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new de}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Ef,t)}translateOnAxis(t,e){return wf.copy(t).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(lo,Ea,this.up):zi.lookAt(Ea,lo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(zi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let x=l[h];r(t.shapes,x)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(r(t.materials,this.material[l]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(t.animations,l))}}if(e){let c=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),x=o(t.shapes),p=o(t.skeletons),g=o(t.animations),y=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),x.length>0&&(n.shapes=x),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(c){let l=[];for(let h in c){let u=c[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zn.DEFAULT_UP=new ot(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gs=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let d of t.hand.values()){let f=e.getJointPose(d,n),a=this._getHandJoint(h,d);f!==null&&(a.matrix.fromArray(f.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,a.jointRadius=f.radius),a.visible=f!==null}let u=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],p=u.position.distanceTo(x.position),g=.02,y=.005;h.inputState.pinching&&p>g+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Um(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xh(o,r,t+1/3),this.g=xh(o,r,t),this.b=xh(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return Re.workingToColorSpace(wn.copy(this),t),Math.round(Le(wn.r*255,0,255))*65536+Math.round(Le(wn.g*255,0,255))*256+Math.round(Le(wn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),l,h,u=(c+o)/2;if(c===o)l=0,h=0;else{let x=o-c;switch(h=u<=.5?x/(o+c):x/(2-o-c),o){case n:l=(s-r)/x+(s<r?6:0);break;case s:l=(r-n)/x+2;break;case r:l=(n-s)/x+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=$n){Re.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Ca);let n=uh(ds.h,Ca.h,e),s=uh(ds.s,Ca.s,e),r=uh(ds.l,Ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Pe;Pe.NAMES=Ed;var Jn=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new ot,Vi=new ot,vh=new ot,Gi=new ot,br=new ot,wr=new ot,Rf=new ot,yh=new ot,_h=new ot,Mh=new ot,Sh=new pe,bh=new pe,wh=new pe,xs=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),Vi.subVectors(n,e),vh.subVectors(t,e);let o=vi.dot(vi),c=vi.dot(Vi),l=vi.dot(vh),h=Vi.dot(Vi),u=Vi.dot(vh),x=o*h-c*c;if(x===0)return r.set(0,0,0),null;let p=1/x,g=(h*l-c*u)*p,y=(o*u-c*l)*p;return r.set(1-g-y,y,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,o,c,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(c,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sh.setScalar(0),bh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(bh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),Vi.subVectors(t,e),vi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),vi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;br.subVectors(s,n),wr.subVectors(r,n),yh.subVectors(t,n);let l=br.dot(yh),h=wr.dot(yh);if(l<=0&&h<=0)return e.copy(n);_h.subVectors(t,s);let u=br.dot(_h),x=wr.dot(_h);if(u>=0&&x<=u)return e.copy(s);let p=l*x-u*h;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(br,o);Mh.subVectors(t,r);let g=br.dot(Mh),y=wr.dot(Mh);if(y>=0&&g<=y)return e.copy(r);let d=g*h-l*y;if(d<=0&&h>=0&&y<=0)return c=h/(h-y),e.copy(n).addScaledVector(wr,c);let f=u*y-g*x;if(f<=0&&x-u>=0&&g-y>=0)return Rf.subVectors(r,s),c=(x-u)/(x-u+(g-y)),e.copy(s).addScaledVector(Rf,c);let a=1/(f+d+p);return o=d*a,c=p*a,e.copy(n).addScaledVector(br,o).addScaledVector(wr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ho),Pa.subVectors(this.max,ho),Tr.subVectors(t.a,ho),Ar.subVectors(t.b,ho),Er.subVectors(t.c,ho),ps.subVectors(Ar,Tr),ms.subVectors(Er,Ar),Bs.subVectors(Tr,Er);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Bs.z,Bs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Bs.z,0,-Bs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Bs.y,Bs.x,0];return!Th(e,Tr,Ar,Er,Pa)||(e=[1,0,0,0,1,0,0,0,1],!Th(e,Tr,Ar,Er,Pa))?!1:(Ia.crossVectors(ps,ms),e=[Ia.x,Ia.y,Ia.z],Th(e,Tr,Ar,Er,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],yi=new ot,Ra=new ys,Tr=new ot,Ar=new ot,Er=new ot,ps=new ot,ms=new ot,Bs=new ot,ho=new ot,Pa=new ot,Ia=new ot,ks=new ot;function Th(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let c=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),h=e.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>c)return!1}return!0}var fn=new ot,La=new xe,Xm=0,we=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ad(t,this.array)}};var bo=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wo=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vn=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ym=new ys,uo=new ot,Ah=new ot,Yi=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);let e=uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Ah)),this.expandByPoint(uo.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Km=0,si=new Ue,Eh=new Zn,Cr=new ot,Kn=new ys,fo=new ys,_n=new ot,en=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?wo:bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];fo.setFromBufferAttribute(c),this.morphTargetsRelative?(_n.addVectors(Kn.min,fo.min),Kn.expandByPoint(_n),_n.addVectors(Kn.max,fo.max),Kn.expandByPoint(_n)):(Kn.expandByPoint(fo.min),Kn.expandByPoint(fo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],l=this.morphTargetsRelative;for(let h=0,u=c.count;h<u;h++)_n.fromBufferAttribute(c,h),l&&(Cr.fromBufferAttribute(t,h),_n.add(Cr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],h=new Uint8Array(n.count);for(let N=0;N<n.count;N++)c[N]=new ot,l[N]=new ot;let u=new ot,x=new ot,p=new ot,g=new xe,y=new xe,d=new xe,f=new ot,a=new ot;function v(N,T,R){h[N]=h[T]=h[R]=1,u.fromBufferAttribute(n,N),x.fromBufferAttribute(n,T),p.fromBufferAttribute(n,R),g.fromBufferAttribute(r,N),y.fromBufferAttribute(r,T),d.fromBufferAttribute(r,R),x.sub(u),p.sub(u),y.sub(g),d.sub(g);let P=1/(y.x*d.y-d.x*y.y);isFinite(P)&&(f.copy(x).multiplyScalar(d.y).addScaledVector(p,-y.y).multiplyScalar(P),a.copy(p).multiplyScalar(y.x).addScaledVector(x,-d.x).multiplyScalar(P),c[N].add(f),c[T].add(f),c[R].add(f),l[N].add(a),l[T].add(a),l[R].add(a))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,T=_.length;N<T;++N){let R=_[N],P=R.start,S=R.count;for(let M=P,I=P+S;M<I;M+=3)v(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let E=new ot,C=new ot,w=new ot,m=new ot;function A(N){w.fromBufferAttribute(s,N),m.copy(w);let T=c[N];E.copy(T),E.sub(w.multiplyScalar(w.dot(T))).normalize(),C.crossVectors(m,T);let P=C.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,P)}for(let N=0,T=n.count;N<T;++N)h[N]&&A(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new ot,r=new ot,o=new ot,c=new ot,l=new ot,h=new ot,u=new ot,x=new ot;if(t)for(let p=0,g=t.count;p<g;p+=3){let y=t.getX(p+0),d=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,d),o.fromBufferAttribute(e,f),u.subVectors(o,r),x.subVectors(s,r),u.cross(x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,d),h.fromBufferAttribute(n,f),c.add(u),l.add(u),h.add(u),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(f,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),x.subVectors(s,r),u.cross(x),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(c,l){let h=c.array,u=c.itemSize,x=c.normalized,p=new h.constructor(l.length*u),g=0,y=0;for(let d=0,f=l.length;d<f;d++){c.isInterleavedBufferAttribute?g=l[d]*c.data.stride+c.offset:g=l[d]*u;for(let a=0;a<u;a++)p[y++]=h[g++]}return new we(p,u,x)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=t(l,n);e.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let l=[],h=r[c];for(let u=0,x=h.length;u<x;u++){let p=h[u],g=t(p,n);l.push(g)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let x=0,p=h.length;x<p;x++){let g=h[x];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],x=r[h];for(let p=0,g=x.length;p<g;p++)u.push(x[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let x=o[h];this.addGroup(x.start,x.count,x.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new ot,oi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ad(t,this.data.array)}},Ch=new ot,$m=new ot,Zm=new de,_i=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ch.subVectors(n,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jm=0,_s=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=zr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Do,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new ot,Rh=new ot,Na=new ot,Da=new ot,To=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rh.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),c=Da.dot(this.direction),l=-Da.dot(Na),h=Da.lengthSq(),u=Math.abs(1-o*o),x,p,g,y;if(u>0)if(x=o*l-c,p=o*c-l,y=r*u,x>=0)if(p>=-y)if(p<=y){let d=1/u;x*=d,p*=d,g=x*(x+o*p+2*c)+p*(o*x+p+2*l)+h}else p=r,x=Math.max(0,-(o*p+c)),g=-x*x+p*(p+2*l)+h;else p=-r,x=Math.max(0,-(o*p+c)),g=-x*x+p*(p+2*l)+h;else p<=-y?(x=Math.max(0,-(-o*r+c)),p=x>0?-r:Math.min(Math.max(-r,-l),r),g=-x*x+p*(p+2*l)+h):p<=y?(x=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+h):(x=Math.max(0,-(o*r+c)),p=x>0?r:Math.min(Math.max(-r,-l),r),g=-x*x+p*(p+2*l)+h);else p=o>0?-r:r,x=Math.max(0,-(o*p+c)),g=-x*x+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Rh).addScaledVector(Na,p),g}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,l,h=1/this.direction.x,u=1/this.direction.y,x=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),x>=0?(c=(t.min.z-p.z)*x,l=(t.max.z-p.z)*x):(c=(t.max.z-p.z)*x,l=(t.min.z-p.z)*x),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,c=this.direction,l=c.x,h=c.y,u=c.z,x=t.x-o.x,p=t.y-o.y,g=t.z-o.z,y=e.x-o.x,d=e.y-o.y,f=e.z-o.z,a=n.x-o.x,v=n.y-o.y,_=n.z-o.z,E=Math.abs(l),C=Math.abs(h),w=Math.abs(u),m,A,N,T,R,P,S,M,I,B,G,K;if(E>=C&&E>=w?(N=l,P=x,I=y,K=a,l>=0?(m=h,A=u,T=p,R=g,S=d,M=f,B=v,G=_):(m=u,A=h,T=g,R=p,S=f,M=d,B=_,G=v)):C>=w?(N=h,P=p,I=d,K=v,h>=0?(m=u,A=l,T=g,R=x,S=f,M=y,B=_,G=a):(m=l,A=u,T=x,R=g,S=y,M=f,B=a,G=_)):(N=u,P=g,I=f,K=_,u>=0?(m=l,A=h,T=x,R=p,S=y,M=d,B=a,G=v):(m=h,A=l,T=p,R=x,S=d,M=y,B=v,G=a)),N===0)return null;let W=m/N,$=A/N,st=1/N,ft=T-W*P,tt=R-$*P,X=S-W*I,lt=M-$*I,Mt=B-W*K,bt=G-$*K,wt=Mt*lt-bt*X,Tt=ft*bt-tt*Mt,ne=X*tt-lt*ft;if(s){if(wt<0||Tt<0||ne<0)return null}else if((wt<0||Tt<0||ne<0)&&(wt>0||Tt>0||ne>0))return null;let Pt=wt+Tt+ne;if(Pt===0)return null;let ie=st*(wt*P+Tt*I+ne*K);return(Pt>0?ie<0:ie>0)?null:this.at(ie/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lc=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},If=new Ue,zs=new To,Ua=new Yi,Lf=new ot,Fa=new ot,Oa=new ot,Ba=new ot,Ph=new ot,ka=new ot,Nf=new ot,za=new ot,on=class extends Zn{constructor(t=new en,e=new lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){ka.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=c[l],x=r[l];u!==0&&(Ph.fromBufferAttribute(x,t),o?ka.addScaledVector(Ph,u):ka.addScaledVector(Ph.sub(e),u))}e.add(ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Ua.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ua,Lf)===null||zs.origin.distanceToSquared(Lf)>(t.far-t.near)**2))&&(If.copy(r).invert(),zs.copy(t.ray).applyMatrix4(If),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,x=r.attributes.normal,p=r.groups,g=r.drawRange;if(c!==null)if(Array.isArray(o))for(let y=0,d=p.length;y<d;y++){let f=p[y],a=o[f.materialIndex],v=Math.max(f.start,g.start),_=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let E=v,C=_;E<C;E+=3){let w=c.getX(E),m=c.getX(E+1),A=c.getX(E+2);s=Va(this,a,t,n,h,u,x,w,m,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),d=Math.min(c.count,g.start+g.count);for(let f=y,a=d;f<a;f+=3){let v=c.getX(f),_=c.getX(f+1),E=c.getX(f+2);s=Va(this,o,t,n,h,u,x,v,_,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,d=p.length;y<d;y++){let f=p[y],a=o[f.materialIndex],v=Math.max(f.start,g.start),_=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let E=v,C=_;E<C;E+=3){let w=E,m=E+1,A=E+2;s=Va(this,a,t,n,h,u,x,w,m,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,g.start),d=Math.min(l.count,g.start+g.count);for(let f=y,a=d;f<a;f+=3){let v=f,_=f+1,E=f+2;s=Va(this,o,t,n,h,u,x,v,_,E),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function jm(i,t,e,n,s,r,o,c){let l;if(t.side===Ln?l=n.intersectTriangle(o,r,s,!0,c):l=n.intersectTriangle(s,r,o,t.side===Ts,c),l===null)return null;za.copy(c),za.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(za);return h<e.near||h>e.far?null:{distance:h,point:za.clone(),object:i}}function Va(i,t,e,n,s,r,o,c,l,h){i.getVertexPosition(c,Fa),i.getVertexPosition(l,Oa),i.getVertexPosition(h,Ba);let u=jm(i,t,e,n,Fa,Oa,Ba,Nf);if(u){let x=new ot;xs.getBarycoord(Nf,Fa,Oa,Ba,x),s&&(u.uv=xs.getInterpolatedAttribute(s,c,l,h,x,new xe)),r&&(u.uv1=xs.getInterpolatedAttribute(r,c,l,h,x,new xe)),o&&(u.normal=xs.getInterpolatedAttribute(o,c,l,h,x,new ot),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:c,b:l,c:h,normal:new ot,materialIndex:0};xs.getNormal(Fa,Oa,Ba,p.normal),u.face=p,u.barycoord=x}return u}var ai=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,c,l,h=rn,u=rn,x,p){super(null,o,c,l,h,u,s,r,x,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Vs=new Yi,Qm=new xe(.5,.5),Ga=new ot,qs=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],l=r[2],h=r[3],u=r[4],x=r[5],p=r[6],g=r[7],y=r[8],d=r[9],f=r[10],a=r[11],v=r[12],_=r[13],E=r[14],C=r[15];if(s[0].setComponents(h-o,g-u,a-y,C-v).normalize(),s[1].setComponents(h+o,g+u,a+y,C+v).normalize(),s[2].setComponents(h+c,g+x,a+d,C+_).normalize(),s[3].setComponents(h-c,g-x,a-d,C-_).normalize(),n)s[4].setComponents(l,p,f,E).normalize(),s[5].setComponents(h-l,g-p,a-f,C-E).normalize();else if(s[4].setComponents(h-l,g-p,a-f,C-E).normalize(),e===ri)s[5].setComponents(h+l,g+p,a+f,C+E).normalize();else if(e===vo)s[5].setComponents(l,p,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=Qm.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new Ue,hc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var uc=class extends _s{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fc=new ot,dc=new ot,Uf=new Ue,po=new To,Ha=new Yi,Ih=new ot,Ff=new ot,pc=class extends Zn{constructor(t=new en,e=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fc.fromBufferAttribute(e,s-1),dc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fc.distanceTo(dc);t.setAttribute("lineDistance",new Vn(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Uf.copy(s).invert(),po.copy(t.ray).applyMatrix4(Uf);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let g=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let d=g,f=y-1;d<f;d+=h){let a=u.getX(d),v=u.getX(d+1),_=Wa(this,t,po,l,a,v,d);_&&e.push(_)}if(this.isLineLoop){let d=u.getX(y-1),f=u.getX(g),a=Wa(this,t,po,l,d,f,y-1);a&&e.push(a)}}else{let g=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let d=g,f=y-1;d<f;d+=h){let a=Wa(this,t,po,l,d,d+1,d);a&&e.push(a)}if(this.isLineLoop){let d=Wa(this,t,po,l,y-1,g,y-1);d&&e.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Wa(i,t,e,n,s,r,o){let c=i.geometry.attributes.position;if(fc.fromBufferAttribute(c,s),dc.fromBufferAttribute(c,r),e.distanceSqToSegment(fc,dc,Ih,Ff)>n)return;Ih.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ih);if(!(h<t.near||h>t.far))return{distance:h,point:Ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Of=new ot,Bf=new ot,Ao=class extends pc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Of.fromBufferAttribute(e,s),Bf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Of.distanceTo(Bf);t.setAttribute("lineDistance",new Vn(n,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Eo=class extends Tn{constructor(t=[],e=Ks,n,s,r,o,c,l,h,u){super(t,e,n,s,r,o,c,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var jn=class extends Tn{constructor(t,e,n=Mi,s,r,o,c=rn,l=rn,h,u=Xi,x=1){if(u!==Xi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:x};super(p,s,r,o,c,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends jn{constructor(t,e=Mi,n=Ks,s,r,o=rn,c=rn,l,h=Xi){let u={width:t,height:t,depth:1},x=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,c,l,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Or=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],x=[],p=0,g=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vn(h,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(x,2));function y(d,f,a,v,_,E,C,w,m,A,N){let T=E/m,R=C/A,P=E/2,S=C/2,M=w/2,I=m+1,B=A+1,G=0,K=0,W=new ot;for(let $=0;$<B;$++){let st=$*R-S;for(let ft=0;ft<I;ft++){let tt=ft*T-P;W[d]=tt*v,W[f]=st*_,W[a]=M,h.push(W.x,W.y,W.z),W[d]=0,W[f]=0,W[a]=w>0?1:-1,u.push(W.x,W.y,W.z),x.push(ft/m),x.push(1-$/A),G+=1}}for(let $=0;$<A;$++)for(let st=0;st<m;st++){let ft=p+st+I*$,tt=p+st+I*($+1),X=p+(st+1)+I*($+1),lt=p+(st+1)+I*$;l.push(ft,tt,lt),l.push(tt,X,lt),K+=6}c.addGroup(g,K,N),g+=K,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Po=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),l=Math.floor(s),h=c+1,u=l+1,x=t/c,p=e/l,g=[],y=[],d=[],f=[];for(let a=0;a<u;a++){let v=a*p-o;for(let _=0;_<h;_++){let E=_*x-r;y.push(E,-v,0),d.push(0,0,1),f.push(_/c),f.push(1-a/l)}}for(let a=0;a<l;a++)for(let v=0;v<c;v++){let _=v+h*a,E=v+h*(a+1),C=v+1+h*(a+1),w=v+1+h*a;g.push(_,E,w),g.push(E,C,w)}this.setIndex(g),this.setAttribute("position",new Vn(y,3)),this.setAttribute("normal",new Vn(d,3)),this.setAttribute("uv",new Vn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function t1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Cd={clone:Js,merge:An},e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=n1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=t1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qn=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mc=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,c=2*e-n;break;case Uh:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*n-e;break;case Uh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-c),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,u=this._offsetPrev,x=this._offsetNext,p=this._weightPrev,g=this._weightNext,y=(n-e)/(s-e),d=y*y,f=d*y,a=-p*f+2*p*d-p*y,v=(1+p)*f+(-1.5-2*p)*d+(-.5+p)*y+1,_=(-1-g)*f+(1.5+g)*d+.5*y,E=g*f-g*d;for(let C=0;C!==c;++C)r[C]=a*o[u+C]+v*o[h+C]+_*o[l+C]+E*o[x+C];return r}},vc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,u=(n-e)/(s-e),x=1-u;for(let p=0;p!==c;++p)r[p]=o[h+p]*x+o[l+p]*u;return r}},yc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_c=class extends Ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,u=this.inTangents,x=this.outTangents;if(!u||!x){let y=(n-e)/(s-e),d=1-y;for(let f=0;f!==c;++f)r[f]=o[h+f]*d+o[l+f]*y;return r}let p=c*2,g=t-1;for(let y=0;y!==c;++y){let d=o[h+y],f=o[l+y],a=g*p+y*2,v=x[a],_=x[a+1],E=t*p+y*2,C=u[E],w=u[E+1],m=s1(n,e,v,C,s);r[y]=Rd(m,d,_,w,f)}return r}};function Rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function i1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function s1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let c=Rd(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let l=i1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:Rr(t.settings.inTangents,Array),outTangents:Rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case sc:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qa(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,c,l,o),t=!1;break}o=l}if(s!==void 0&&Dm(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){ue("KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let c=1;c<r;++c){let l=!1,h=t[c],u=t[c+1];if(h!==u&&(c!==1||h!==t[0]))if(s)l=!0;else{let x=c*n,p=x-n,g=x+n;for(let y=0;y!==n;++y){let d=e[x+y];if(d!==e[p+y]||d!==e[g+y]){l=!0;break}}}if(l){if(c!==o){t[o]=t[c];let x=c*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[x+g]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[c+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=sc;var bs=class extends ti{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=go;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="color";var Sc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};Sc.prototype.ValueTypeName="number";var bc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-e)/(s-e),h=t*c;for(let u=h+c;h!==u;h+=4)Pi.slerpFlat(r,0,o,h-c,o,h,l);return r}},Io=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ti{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=go;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Tc=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,c),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,x){return h.push(u,x),this},this.removeHandler=function(u){let x=h.indexOf(u);return x!==-1&&h.splice(x,2),this},this.getHandler=function(u){for(let x=0,p=h.length;x<p;x+=2){let g=h[x],y=h[x+1];if(g.global&&(g.lastIndex=0),g.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pd=new Tc,Ac=class{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=new ot,Ya=new Pi,Ei=new ot,Lo=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,Ya,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xa,Ya,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new ot,Gf=new xe,Hf=new xe,Sn=class extends Lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Hf),e.subVectors(Hf,Gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ec=class extends Lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ki=class extends en{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pr=-90,Ir=1,Br=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let c=new Sn(Pr,Ir,t,e);c.layers=this.layers,this.add(c);let l=new Sn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let h=new Sn(Pr,Ir,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,l]=e;for(let h of e)this.remove(h);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,h,u]=this.children,x=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let d=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=d,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(x,p,g),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Cc=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",r1=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",o1="[^"+lu.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",hu),c1=/(WCOD+)?/.source.replace("WCOD",o1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),u1=new RegExp("^"+a1+c1+l1+h1+"$"),f1=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(t){let e=u1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Fh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var gu=class gu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Oh=gu;function uu(i,t,e,n){let s=d1(n);switch(e){case nu:return i*t;case Dn:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Xc:case Kc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case zo:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vo:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(i){switch(i){case an:case jh:return{byteLength:1,components:1};case As:case Qh:case Si:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case Mi:case Uc:case ei:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function m1(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,x=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,l,h){let u=l.array,x=l.updateRanges;if(i.bindBuffer(h,c),x.length===0)i.bufferSubData(h,0,u);else{x.sort((g,y)=>g.start-y.start);let p=0;for(let g=1;g<x.length;g++){let y=x[p],d=x[g];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++p,x[p]=d)}x.length=p+1;for(let g=0,y=x.length;g<y;g++){let d=x[g];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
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
#endif`,b1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,Sx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:v1,alphamap_pars_fragment:y1,alphatest_fragment:_1,alphatest_pars_fragment:M1,aomap_fragment:S1,aomap_pars_fragment:b1,batching_pars_vertex:w1,batching_vertex:T1,begin_vertex:A1,beginnormal_vertex:E1,bsdfs:C1,iridescence_fragment:R1,bumpmap_pars_fragment:P1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:N1,clipping_planes_vertex:D1,color_fragment:U1,color_pars_fragment:F1,color_pars_vertex:O1,color_vertex:B1,common:k1,defaultnormal_vertex:z1,displacementmap_pars_vertex:V1,displacementmap_vertex:G1,emissivemap_fragment:H1,emissivemap_pars_fragment:W1,colorspace_fragment:q1,colorspace_pars_fragment:X1,envmap_fragment:Y1,envmap_common_pars_fragment:K1,envmap_pars_fragment:$1,envmap_pars_vertex:Z1,envmap_physical_pars_fragment:ag,envmap_vertex:J1,fog_vertex:j1,fog_pars_vertex:Q1,fog_fragment:tg,fog_pars_fragment:eg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:lg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:xg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Lg,normal_fragment_begin:Ng,normal_fragment_maps:Dg,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Hg,packing:Wg,premultiplied_alpha_fragment:qg,project_vertex:Xg,dithering_fragment:Yg,dithering_pars_fragment:Kg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:tx,skinbase_vertex:ex,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:vx,cube_vert:yx,cube_frag:_x,depth_vert:Mx,depth_frag:Sx,distance_vert:bx,distance_frag:wx,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Lx,meshmatcap_vert:Nx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Fx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:kx,meshphysical_frag:zx,meshtoon_vert:Vx,meshtoon_frag:Gx,points_vert:Hx,points_frag:Wx,shadow_vert:qx,shadow_frag:Xx,sprite_vert:Yx,sprite_frag:Kx},qt={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ui={basic:{uniforms:An([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:An([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:An([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:An([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:An([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:An([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:An([qt.points,qt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:An([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:An([qt.common,qt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:An([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:An([qt.sprite,qt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:An([qt.common,qt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:An([qt.lights,qt.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ui.physical={uniforms:An([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var vl={r:0,b:0,g:0},$x=new Ue,Qd=new de;Qd.set(-1,0,0,0,1,0,0,0,1);function Zx(i,t,e,n,s,r){let o=new Pe(0),c=s===!0?0:1,l,h,u=null,x=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let E=v.backgroundBlurriness>0;_=t.get(_,E)}return _}function y(v){let _=!1,E=g(v);E===null?f(o,c):E&&E.isColor&&(f(E,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(v,_){let E=g(_);E&&E.isCubeTexture?(h===void 0&&(h=new on(new Or(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Js(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=E,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(_.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Qd),h.material.toneMapped=Re.getTransfer(E.colorSpace)!==Oe,(u!==E||x!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,x=E.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new on(new Po(2,2),new Li({name:"BackgroundMaterial",uniforms:Js(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Re.getTransfer(E.colorSpace)!==Oe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||x!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,x=E.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,_){v.getRGB(vl,cu(i)),e.buffers.color.setClear(vl.r,vl.g,vl.b,_,r)}function a(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(o,c)},render:y,addToRenderList:d,dispose:a}}function Jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function c(R,P,S,M,I){let B=!1,G=x(R,M,S,P);r!==G&&(r=G,h(r.object)),B=g(R,M,S,I),B&&y(R,M,S,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,E(R,P,S,M),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function h(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function x(R,P,S,M){let I=M.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let G=R.isInstancedMesh===!0?R.id:0,K=B[G];K===void 0&&(K={},B[G]=K);let W=K[S.id];W===void 0&&(W={},K[S.id]=W);let $=W[I];return $===void 0&&($=p(l()),W[I]=$),$}function p(R){let P=[],S=[],M=[];for(let I=0;I<e;I++)P[I]=0,S[I]=0,M[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:S,attributeDivisors:M,object:R,attributes:{},index:null}}function g(R,P,S,M){let I=r.attributes,B=P.attributes,G=0,K=S.getAttributes();for(let W in K)if(K[W].location>=0){let st=I[W],ft=B[W];if(ft===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==M}function y(R,P,S,M){let I={},B=P.attributes,G=0,K=S.getAttributes();for(let W in K)if(K[W].location>=0){let st=B[W];st===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),I[W]=ft,G++}r.attributes=I,r.attributesNum=G,r.index=M}function d(){let R=r.newAttributes;for(let P=0,S=R.length;P<S;P++)R[P]=0}function f(R){a(R,0)}function a(R,P){let S=r.newAttributes,M=r.enabledAttributes,I=r.attributeDivisors;S[R]=1,M[R]===0&&(i.enableVertexAttribArray(R),M[R]=1),I[R]!==P&&(i.vertexAttribDivisor(R,P),I[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let S=0,M=P.length;S<M;S++)P[S]!==R[S]&&(i.disableVertexAttribArray(S),P[S]=0)}function _(R,P,S,M,I,B,G){G===!0?i.vertexAttribIPointer(R,P,S,I,B):i.vertexAttribPointer(R,P,S,M,I,B)}function E(R,P,S,M){d();let I=M.attributes,B=S.getAttributes(),G=P.defaultAttributeValues;for(let K in B){let W=B[K];if(W.location>=0){let $=I[K];if($===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let st=$.normalized,ft=$.itemSize,tt=t.get($);if(tt===void 0)continue;let X=tt.buffer,lt=tt.type,Mt=tt.bytesPerElement,bt=lt===i.INT||lt===i.UNSIGNED_INT||$.gpuType===Uc;if($.isInterleavedBufferAttribute){let wt=$.data,Tt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,ne=$.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)a(W.location+Pt,wt.meshPerAttribute);R.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)f(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Pt=0;Pt<W.locationSize;Pt++)_(W.location+Pt,ft/W.locationSize,lt,st,Tt*Mt,(ne+ft/W.locationSize*Pt)*Mt,bt)}else{if($.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)a(W.location+wt,$.meshPerAttribute);R.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<W.locationSize;wt++)f(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let wt=0;wt<W.locationSize;wt++)_(W.location+wt,ft/W.locationSize,lt,st,ft*Mt,ft/W.locationSize*wt*Mt,bt)}}else if(G!==void 0){let st=G[K];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}v()}function C(){N();for(let R in n){let P=n[R];for(let S in P){let M=P[S];for(let I in M){let B=M[I];for(let G in B)u(B[G].object),delete B[G];delete M[I]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let S in P){let M=P[S];for(let I in M){let B=M[I];for(let G in B)u(B[G].object),delete B[G];delete M[I]}}delete n[R.id]}function m(R){for(let P in n){let S=n[P];for(let M in S){let I=S[M];if(I[R.id]===void 0)continue;let B=I[R.id];for(let G in B)u(B[G].object),delete B[G];delete I[R.id]}}}function A(R){for(let P in n){let S=n[P],M=R.isInstancedMesh===!0?R.id:0,I=S[M];if(I!==void 0){for(let B in I){let G=I[B];for(let K in G)u(G[K].object),delete G[K];delete I[B]}delete S[M],Object.keys(S).length===0&&delete n[P]}}}function N(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:N,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:d,enableAttribute:f,disableUnusedAttributes:v}}function jx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function c(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Nn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let A=m===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==an&&m!==ei&&!A&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(oe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),a=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:y,maxTextureSize:d,maxCubemapSize:f,maxAttributes:a,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:E,maxSamples:C,samples:w}}function tv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,c=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(x,p){let g=x.length!==0||p||n!==0||s;return s=p,n=x.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,p){e=u(x,p,0)},this.setState=function(x,p,g){let y=x.clippingPlanes,d=x.clipIntersection,f=x.clipShadows,a=i.get(x);if(!s||y===null||y.length===0||r&&!f)r?u(null):h();else{let v=r?0:n,_=v*4,E=a.clippingState||null;l.value=E,E=u(y,p,_,g);for(let C=0;C!==_;++C)E[C]=e[C];a.clippingState=E,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(x,p,g,y){let d=x!==null?x.length:0,f=null;if(d!==0){if(f=l.value,y!==!0||f===null){let a=g+d*4,v=p.matrixWorldInverse;c.getNormalMatrix(v),(f===null||f.length<a)&&(f=new Float32Array(a));for(let _=0,E=g;_!==d;++_,E+=4)o.copy(x[_]).applyMatrix4(v,c),o.normal.toArray(f,E),f[E+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,f}}var qo=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Xs});r.uniforms.tEquirect.value=e;let o=new on(s,r),c=e.minFilter;return e.minFilter===ci&&(e.minFilter=Ze),new Br(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Id=256,ev=3,nv=20,tp=256,ep=16,iv=3,sv=new ot,rv=new Pe,_l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new on(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:c=sv}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let x=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,d=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,d===null&&(t.background=l.getClearColor(rv));let f=new Br(n,s,u);return f.position.copy(c),f.update(l,t),l.autoClear=x,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=y,t.background=d,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,wd(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===Vr?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ld(t,!1,!1),n=Math.log2(t)-ev;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ld(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ks||t.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=av());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ep);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-iv)r.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let l=c>0?Math.log2(e)+.5*Math.log2(6/(tp*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ld(i,t,e){return new qo(i,{minFilter:ci,generateMipmaps:t,type:Si,colorSpace:Ws,depthBuffer:e})}function Xo(i,t,e){return new Li({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Ln,blending:Xs,depthTest:!1,depthWrite:!1})}function ov(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tp}u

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
	`)}function av(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`)}function cv(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function Nd(){return Xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(){return Xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===Lc||g===Nc)if(t.has(p)){let y=t.get(p).texture;return c(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let d=new qo(y.height);return d.fromEquirectangularTexture(i,p),t.set(p,d),p.addEventListener("dispose",h),c(d.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,y=g===Lc||g===Nc,d=g===Ks||g===Vr;if(y||d){let f=e.get(p),a=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==a)return n===null&&(n=new _l(i)),f=y?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let v=p.image;return y&&v&&v.height>0||d&&v&&l(v)?(n===null&&(n=new _l(i)),f=y?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",u),f.texture):null}}}return p}function c(p,g){return g===Lc?p.mapping=Ks:g===Nc&&(p.mapping=Vr),p}function l(p){let g=0,y=6;for(let d=0;d<y;d++)p[d]!==void 0&&g++;return g===y}function h(p){let g=p.target;g.removeEventListener("dispose",h);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function u(p){let g=p.target;g.removeEventListener("dispose",u);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mo("WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function c(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let f in y.attributes)t.remove(y.attributes[f]);y.removeEventListener("dispose",c),delete s[y.id],o.unregister(y);let d=r.get(y);d&&(t.remove(d),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,d){return s[d.id]!==void 0||(d.addEventListener("dispose",c),s[d.id]=new WeakRef(d),o.register(d,d.id,d),e.memory.geometries++),d}function u(y){let d=y.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function x(y){let d=y.index,f=y.attributes.position,a=0;if(f===void 0)return;let v=d!==null?d.array.length:f.array.length/3-1,_=f.count>=65535?wo:bo,E=new _(Math.ceil(v/3)*6,1),C=E.array;if(d!==null){let m=d.array;a=d.version;for(let A=0,N=0;A<v;A+=3){let T=m[A+0],R=m[A+1],P=m[A+2];C[N++]=T,C[N++]=R,C[N++]=R,C[N++]=P,C[N++]=P,C[N++]=T}}else{a=f.version;for(let m=0,A=0;m<v;m+=3){let N=m+0,T=m+1,R=m+2;C[A++]=N,C[A++]=T,C[A++]=T,C[A++]=R,C[A++]=R,C[A++]=N}}E.version=a;let w=r.get(y);w&&t.remove(w),r.set(y,E)}function p(y){let d=r.get(y);if(d){let f=y.index;f!==null&&d.version<f.version&&x(y)}else x(y);return r.get(y)}function g(){for(let y in s){let d=s[y].deref();d!==void 0&&l(d)}}return{get:h,update:u,getWireframeAttribute:p,dispose:g}}function fv(i,t,e){let n;function s(x){n=x}let r,o;function c(x){r=x.type,o=x.bytesPerElement}function l(x,p){i.drawElements(n,p,r,x*o),e.update(p,n,1)}function h(x,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,x*o,g),e.update(p,n,g))}function u(x,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,x,0,g);let d=0;for(let f=0;f<g;f++)d+=p[f];e.update(d,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function dv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,t,e){let n=new WeakMap,s=new pe;function r(o,c,l){let h=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=u!==void 0?u.length:0,p=n.get(c);if(p===void 0||p.count!==x){let N=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let g=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,d=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],a=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],_=0;g===!0&&(_=1),y===!0&&(_=2),d===!0&&(_=3);let E=c.attributes.position.count*_,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*C*4*x),m=new Mo(w,E,C,x);m.type=ei,m.needsUpdate=!0;let A=_*4;for(let T=0;T<x;T++){let R=f[T],P=a[T],S=v[T],M=E*C*4*T;for(let I=0;I<R.count;I++){let B=I*A;g===!0&&(s.fromBufferAttribute(R,I),w[M+B+0]=s.x,w[M+B+1]=s.y,w[M+B+2]=s.z,w[M+B+3]=0),y===!0&&(s.fromBufferAttribute(P,I),w[M+B+4]=s.x,w[M+B+5]=s.y,w[M+B+6]=s.z,w[M+B+7]=0),d===!0&&(s.fromBufferAttribute(S,I),w[M+B+8]=s.x,w[M+B+9]=s.y,w[M+B+10]=s.z,w[M+B+11]=S.itemSize===4?s.w:1)}}p={count:x,texture:m,size:new xe(E,C)},n.set(c,p),c.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let d=0;d<h.length;d++)g+=h[d];let y=c.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function mv(i,t,e,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,x=h.geometry,p=t.get(h,x);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return p}function c(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:c}}var gv={[Wh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function xv(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,h=null,u=new en;u.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let x=new Qn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new on(u,x),g=new Ec(-1,1,1,-1,0,1),y=null,d=null,f=!1,a,v=null,_=[],E=!1;this.setSize=function(C,w){o.setSize(C,w),c!==null&&c.setSize(C,w),l!==null&&l.setSize(C,w);for(let m=0;m<_.length;m++){let A=_[m];A.setSize&&A.setSize(C,w)}},this.setEffects=function(C){_=C,E=_.length>0&&_[0].isRenderPass===!0;let w=o.width,m=o.height;_.length>0&&c===null&&(c=new ln(w,m,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new ln(w,m,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&_.some(N=>N.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&h===null&&(h=new jn(w,m),r===!0&&(h.format=$i,h.type=$s)),o.dispose(),o.depthTexture=A?h:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let N=0;N<_.length;N++){let T=_[N];T.setSize&&T.setSize(w,m),A&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(h)}},this.begin=function(C,w){if(f||C.toneMapping===Ni&&_.length===0)return!1;if(v=w,w!==null){let m=w.width,A=w.height;(o.width!==m||o.height!==A)&&this.setSize(m,A)}return E===!1&&C.setRenderTarget(o),a=C.toneMapping,C.toneMapping=Ni,!0},this.hasRenderPass=function(){return E},this.end=function(C,w){C.toneMapping=a,f=!0;let m=o,A=c;for(let N=0;N<_.length;N++){let T=_[N];T.enabled!==!1&&(T.render(C,A,m,w),T.needsSwap!==!1&&(m=A,A=A===c?l:c))}if(y!==C.outputColorSpace||d!==C.toneMapping){y=C.outputColorSpace,d=C.toneMapping,x.defines={},Re.getTransfer(y)===Oe&&(x.defines.SRGB_TRANSFER="");let N=gv[d];N&&(x.defines[N]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=m.texture,C.setRenderTarget(v),C.render(p,g),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),x.dispose()}}var np=new Tn,ip=new jn(1,1),sp=new Co(1),rp=new Mo,op=new cc,ap=new Eo,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),vn(e,n)}}function bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),vn(e,n)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),vn(e,n)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(ip):r=np,e.setTexture2D(t||r,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||op,s)}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(sp):r=ap,e.setTextureCube(t||r,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rp,s)}function Ov(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return _v;case 35666:return Mv;case 35674:return Sv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Bv(i,t){i.uniform1fv(this.addr,t)}function kv(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function zv(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vv(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gv(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hv(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wv(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qv(i,t){i.uniform1iv(this.addr,t)}function Xv(i,t){i.uniform2iv(this.addr,t)}function Yv(i,t){i.uniform3iv(this.addr,t)}function Kv(i,t){i.uniform4iv(this.addr,t)}function $v(i,t){i.uniform1uiv(this.addr,t)}function Zv(i,t){i.uniform2uiv(this.addr,t)}function Jv(i,t){i.uniform3uiv(this.addr,t)}function jv(i,t){i.uniform4uiv(this.addr,t)}function Qv(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bl(ip):o=np;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function ty(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||op,r[o])}function ey(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bl(sp):o=ap;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function ny(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rp,r[o])}function iy(i){switch(i){case 5126:return Bv;case 35664:return kv;case 35665:return zv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return Yv;case 35669:case 35673:return Kv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}var yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ov(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function sy(i,t,e){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,c=r[1],l=r[2]==="]",h=r[3];if(l&&(c=c|0),h===void 0||h==="["&&o+2===s){zd(e,h===void 0?new yu(c,i,t):new _u(c,i,t));break}else{let x=e.map[c];x===void 0&&(x=new Mu(c),zd(e,x)),e=x}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),l=t.getUniformLocation(e,c.name);sy(c,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ry=37297,oy=0;function ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var Gd=new de;function cy(i){Re._getMatrix(Gd,Re.workingColorSpace,i);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(t),c)}else return r}function ly(i,t){let e=cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hy={[Wh]:"Linear",[qh]:"Reinhard",[Xh]:"Cineon",[Yh]:"ACESFilmic",[$h]:"AgX",[Zh]:"Neutral",[Kh]:"Custom"};function uy(i,t){let e=hy[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new ot;function fy(){Re.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function py(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function my(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function Wo(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(gy,xy)}function xy(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(vy,yy)}function yy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _y={[No]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function My(i){return _y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sy={[Vr]:"ENVMAP_MODE_REFRACTION"};function by(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function Ty(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ay(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,l=My(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=by(e),x=Ty(e),p=dy(e),g=py(r),y=s.createProgram(),d,f,a=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),f.length>0&&(f+=`
`)):(d=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),f=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ni?uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Su(o),o=Wd(o,e),o=qd(o,e),c=Su(c),c=Wd(c,e),c=qd(c,e),o=Xd(o),c=Xd(c),e.isRawShaderMaterial!==!0&&(a=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",e.glslVersion===li?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===li?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=a+d+o,_=a+f+c,E=Vd(s,s.VERTEX_SHADER,v),C=Vd(s,s.FRAGMENT_SHADER,_);s.attachShader(y,E),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(E)||"",S=s.getShaderInfoLog(C)||"",M=R.trim(),I=P.trim(),B=S.trim(),G=!0,K=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,C);else{let W=Hd(s,E,"vertex"),$=Hd(s,C,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+M+`
`+W+`
`+$)}else M!==""?oe("WebGLProgram: Program Info Log:",M):(I===""||B==="")&&(K=!1);K&&(T.diagnostics={runnable:G,programLog:M,vertexShader:{log:I,prefix:d},fragmentShader:{log:B,prefix:f}})}s.deleteShader(E),s.deleteShader(C),m=new Hr(s,y),A=my(s,y)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(y,ry)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=C,this}var Ey=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=Ey++,this.code=t,this.usedTimes=0}};function Cy(i){return i===bi||i===zo||i===Vo}function Ry(i,t,e,n,s,r){let o=new So,c=new bu,l=new Set,h=[],u=new Map,x=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,A,N,T,R,P){let S=T.fog,M=R.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=t.get(m.envMap||I,B),K=p[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&oe("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let $=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,st=$!==void 0?$.length:0,ft=0;M.morphAttributes.position!==void 0&&(ft=1),M.morphAttributes.normal!==void 0&&(ft=2),M.morphAttributes.color!==void 0&&(ft=3);let tt,X,lt,Mt;if(K){let zt=Ui[K];tt=zt.vertexShader,X=zt.fragmentShader}else{tt=m.vertexShader,X=m.fragmentShader;let zt=c.getVertexShaderStage(m),Ne=c.getFragmentShaderStage(m);c.update(m,zt,Ne),lt=zt.id,Mt=Ne.id}let bt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Tt=R.isInstancedMesh===!0,ne=R.isBatchedMesh===!0,Pt=!!m.map,ie=!!m.matcap,Ee=!!G,me=Ee&&G.isPMREMTexture===!0,qe=!!m.aoMap,Xe=!!m.lightMap,dn=!!m.bumpMap&&m.wireframe===!1,ye=!!m.normalMap,Un=!!m.displacementMap,hn=!!m.emissiveMap,Fn=!!m.metalnessMap,On=!!m.roughnessMap,Bn=m.anisotropy>0,nt=m.clearcoat>0,Rn=m.diffuseRoughness>0,Ye=m.dispersion>0,Ve=m.retroreflectivity>0,kt=m.iridescence>0,Zt=m.sheen>0,Qt=m.transmission>0,he=Bn&&!!m.anisotropyMap,z=nt&&!!m.clearcoatMap,F=nt&&!!m.clearcoatNormalMap,ct=nt&&!!m.clearcoatRoughnessMap,At=Rn&&!!m.diffuseRoughnessMap,yt=kt&&!!m.iridescenceMap,Et=kt&&!!m.iridescenceThicknessMap,Nt=Zt&&!!m.sheenColorMap,pt=Zt&&!!m.sheenRoughnessMap,gt=!!m.specularMap,Ft=!!m.specularColorMap,q=!!m.specularIntensityMap,vt=Qt&&!!m.transmissionMap,dt=Qt&&!!m.thicknessMap,Ut=!!m.gradientMap,Rt=!!m.alphaMap,Dt=m.alphaTest>0,jt=!!m.alphaHash,ve=!!m.extensions,Ct=Ni;m.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let te=me?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,se={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:tt,fragmentShader:X,defines:m.defines,customVertexShaderID:lt,customFragmentShaderID:Mt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:ne,batchingColor:ne&&R._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&R.instanceColor!==null,instancingMorph:Tt&&R.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:ie,envMap:Ee,envMapMode:Ee&&G.mapping,envMapPMREM:me,envMapMaxLod:me?te.length-1:null,envMapSize:me?te[0].width:null,aoMap:qe,lightMap:Xe,bumpMap:dn,normalMap:ye,displacementMap:Un,emissiveMap:hn,normalMapObjectSpace:ye&&m.normalMapType===dd,normalMapTangentSpace:ye&&m.normalMapType===su,packedNormalMap:ye&&m.normalMapType===su&&Cy(m.normalMap.format),metalnessMap:Fn,roughnessMap:On,anisotropy:Bn,anisotropyMap:he,clearcoat:nt,clearcoatMap:z,clearcoatNormalMap:F,clearcoatRoughnessMap:ct,diffuseRoughness:Rn,diffuseRoughnessMap:At,dispersion:Ye,retroreflection:Ve,iridescence:kt,iridescenceMap:yt,iridescenceThicknessMap:Et,sheen:Zt,sheenColorMap:Nt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ft,specularIntensityMap:q,transmission:Qt,transmissionMap:vt,thicknessMap:dt,gradientMap:Ut,opaque:m.transparent===!1&&m.blending===zr&&m.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Dt,alphaHash:jt,combine:m.combine,mapUv:Pt&&g(m.map.channel),aoMapUv:qe&&g(m.aoMap.channel),lightMapUv:Xe&&g(m.lightMap.channel),bumpMapUv:dn&&g(m.bumpMap.channel),normalMapUv:ye&&g(m.normalMap.channel),displacementMapUv:Un&&g(m.displacementMap.channel),emissiveMapUv:hn&&g(m.emissiveMap.channel),metalnessMapUv:Fn&&g(m.metalnessMap.channel),roughnessMapUv:On&&g(m.roughnessMap.channel),anisotropyMapUv:he&&g(m.anisotropyMap.channel),clearcoatMapUv:z&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:F&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(m.sheenRoughnessMap.channel),specularMapUv:gt&&g(m.specularMap.channel),specularColorMapUv:Ft&&g(m.specularColorMap.channel),specularIntensityMapUv:q&&g(m.specularIntensityMap.channel),transmissionMapUv:vt&&g(m.transmissionMap.channel),thicknessMapUv:dt&&g(m.thicknessMap.channel),alphaMapUv:Rt&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(ye||Bn),vertexNormals:!!M.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!M.attributes.uv&&(Pt||Rt),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||M.attributes.normal===void 0&&ye===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:wt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ft,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:P.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&Re.getTransfer(m.map.colorSpace)===Oe,decodeVideoTextureEmissive:hn&&m.emissiveMap.isVideoTexture===!0&&Re.getTransfer(m.emissiveMap.colorSpace)===Oe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===gn,flipSided:m.side===Ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ve&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&m.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function d(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)A.push(N),A.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(f(A,m),a(A,m),A.push(i.outputColorSpace)),A.push(m.customProgramCacheKey),A.join()}function f(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbes),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function a(m,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let A=p[m.type],N;if(A){let T=Ui[A];N=Cd.clone(T.uniforms)}else N=m.uniforms;return N}function _(m,A){let N=u.get(A);return N!==void 0?++N.usedTimes:(N=new Ay(i,A,m,s),h.push(N),u.set(A,N)),N}function E(m){if(--m.usedTimes===0){let A=h.indexOf(m);h[A]=h[h.length-1],h.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){c.remove(m)}function w(){c.dispose()}return{getParameters:y,getProgramCacheKey:d,getUniforms:v,acquireProgram:_,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:w}}function Py(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,l){i.get(o)[c]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function c(p,g,y,d,f,a){let v=i[t];return v===void 0?(v={id:p.id,object:p,geometry:g,material:y,materialVariant:o(p),groupOrder:d,renderOrder:p.renderOrder,z:f,group:a},i[t]=v):(v.id=p.id,v.object=p,v.geometry=g,v.material=y,v.materialVariant=o(p),v.groupOrder=d,v.renderOrder=p.renderOrder,v.z=f,v.group=a),t++,v}function l(p,g,y,d,f,a,v){v.reversedDepth===!0&&(f=-f);let _=c(p,g,y,d,f,a);y.transmission>0?n.push(_):y.transparent===!0?s.push(_):e.push(_)}function h(p,g,y,d,f,a){let v=c(p,g,y,d,f,a);y.transmission>0?n.unshift(v):y.transparent===!0?s.unshift(v):e.unshift(v)}function u(p,g){e.length>1&&e.sort(p||Iy),n.length>1&&n.sort(g||Kd),s.length>1&&s.sort(g||Kd)}function x(){for(let p=t,g=i.length;p<g;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:x,sort:u}}function Ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $d,i.set(n,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new Pe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function Dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uy=0;function Fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Oy(i){let t=new Ny,e=Dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ot);let s=new ot,r=new Ue,o=new Ue;function c(h){let u=0,x=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,y=0,d=0,f=0,a=0,v=0,_=0,E=0,C=0,w=0,m=0,A=0,N=0,T=0;h.sort(Fy);for(let P=0,S=h.length;P<S;P++){let M=h[P],I=M.color,B=M.intensity,G=M.distance,K=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===bi?K=M.shadow.map.texture:K=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)u+=I.r*B,x+=I.g*B,p+=I.b*B;else if(M.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(M.sh.coefficients[W],B);T++}else if(M.isSunLight){let W=t.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let $=M.shadow,st=e.get(M);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[y]=st,n.sunShadowMap[y]=K;let ft=$.getViewportCount();for(let tt=0;tt<ft;tt++)n.sunShadowMatrix[d+tt]=$.getMatrix(tt),n.sunShadowCascade[d+tt]=$._cascadeData[tt];d+=ft,y++}n.sun[g]=W,g++}else if(M.isDirectionalLight){let W=t.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let $=M.shadow,st=e.get(M);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,n.directionalShadow[f]=st,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=M.shadow.matrix,C++}n.directional[f]=W,f++}else if(M.isSpotLight){let W=t.get(M);W.position.setFromMatrixPosition(M.matrixWorld),W.color.copy(I).multiplyScalar(B),W.distance=G,W.coneCos=Math.cos(M.angle),W.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),W.decay=M.decay,n.spot[v]=W;let $=M.shadow;if(M.map&&(n.spotLightMap[A]=M.map,A++,$.updateMatrices(M),M.castShadow&&N++),n.spotLightMatrix[v]=$.matrix,M.castShadow){let st=e.get(M);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=K,m++}v++}else if(M.isRectAreaLight){let W=t.get(M);W.color.copy(I).multiplyScalar(B),W.halfWidth.set(M.width*.5,0,0),W.halfHeight.set(0,M.height*.5,0),n.rectArea[_]=W,_++}else if(M.isPointLight){let W=t.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),W.distance=M.distance,W.decay=M.decay,M.castShadow){let $=M.shadow,st=e.get(M);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,st.shadowCameraNear=$.camera.near,st.shadowCameraFar=$.camera.far,n.pointShadow[a]=st,n.pointShadowMap[a]=K,n.pointShadowMatrix[a]=M.shadow.matrix,w++}n.point[a]=W,a++}else if(M.isHemisphereLight){let W=t.get(M);W.skyColor.copy(M.color).multiplyScalar(B),W.groundColor.copy(M.groundColor).multiplyScalar(B),n.hemi[E]=W,E++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=x,n.ambient[2]=p;let R=n.hash;(R.sunLength!==g||R.directionalLength!==f||R.pointLength!==a||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==E||R.numSunShadows!==y||R.numDirectionalShadows!==C||R.numPointShadows!==w||R.numSpotShadows!==m||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.sun.length=g,n.directional.length=f,n.spot.length=v,n.rectArea.length=_,n.point.length=a,n.hemi.length=E,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=T,R.sunLength=g,R.directionalLength=f,R.pointLength=a,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=E,R.numSunShadows=y,R.numDirectionalShadows=C,R.numPointShadows=w,R.numSpotShadows=m,R.numSpotMaps=A,R.numLightProbes=T,n.version=Uy++)}function l(h,u){let x=0,p=0,g=0,y=0,d=0,f=0,a=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let E=h[v];if(E.isSunLight){let C=n.sun[x];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(a),x++}else if(E.isDirectionalLight){let C=n.directional[p];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(a),p++}else if(E.isSpotLight){let C=n.spot[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(a),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(a),y++}else if(E.isRectAreaLight){let C=n.rectArea[d];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(a),o.identity(),r.copy(E.matrixWorld),r.premultiply(a),o.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),d++}else if(E.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(a),g++}else if(E.isHemisphereLight){let C=n.hemi[f];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(a),f++}}}return{setup:c,setupView:l,state:n}}function Zd(i){let t=new Oy(i),e=[],n=[],s=[];function r(x){u.camera=x,e.length=0,n.length=0,s.length=0}function o(x){x.isLightProbeGrid?s.push(x):e.push(x)}function c(x){n.push(x)}function l(){t.setup(e),s.sort((x,p)=>x.priority-p.priority||x.id-p.id)}function h(x){t.setupView(e,x)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:c}}function By(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new Zd(i),t.set(s,[c])):r>=o.length?(c=new Zd(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],Gy=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Jd=new Ue,Ho=new ot,vu=new ot;function Hy(i,t,e){let n=new qs,s=new xe,r=new xe,o=new pe,c=new mc,l=new gc,h={},u=e.maxTextureSize,x={[Ts]:Ln,[Ln]:Ts,[gn]:gn},p=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:ky,fragmentShader:zy}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let y=new en;y.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new on(y,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let a=this.type;this.render=function(w,m,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Xf&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let N=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let S=a!==this.type;S&&m.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(I=>I.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,I=w.length;M<I;M++){let B=w[M],G=B.shadow;if(G===void 0){oe("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||S===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===kr){if(B.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ln(s.x,s.y,{format:bi,type:Si,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new jn(s.x,s.y,ei),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=rn,G.map.depthTexture.magFilter=rn}else B.isPointLight?(G.map=new qo(s.x),G.map.depthTexture=new Co(s.x,Mi)):(G.map=new ln(s.x,s.y),G.map.depthTexture=new jn(s.x,s.y,Mi)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Xi,this.type===No?(G.map.depthTexture.compareFunction=W?ru:Go,G.map.depthTexture.minFilter=Ze,G.map.depthTexture.magFilter=Ze):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=rn,G.map.depthTexture.magFilter=rn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,A);let st=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:A.layers;for(let ft=0;ft<$;ft++){let tt=G.getCamera(ft);if(B.isPointLight){let X=G.camera,lt=G.matrix,Mt=B.distance||X.far;Mt!==X.far&&(X.far=Mt,X.updateProjectionMatrix()),Ho.setFromMatrixPosition(B.matrixWorld),X.position.copy(Ho),vu.copy(X.position),vu.add(Vy[ft]),X.up.copy(Gy[ft]),X.lookAt(vu),X.updateMatrixWorld(),lt.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Jd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jd,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(ft);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(o)}n=G.getFrustum(ft),E(m,A,tt,B,st,this.type)}G.isPointLightShadow!==!0&&this.type===kr&&v(G,A),G.needsUpdate=!1}a=this.type,f.needsUpdate=!1,i.setRenderTarget(N,T,R)};function v(w,m){let A=t.update(d);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new ln(s.x,s.y,{format:bi,type:Si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,A,p,d,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,A,g,d,null)}function _(w,m,A,N){let T=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)T=R;else if(T=A.isPointLight===!0?l:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let P=T.uuid,S=m.uuid,M=h[P];M===void 0&&(M={},h[P]=M);let I=M[S];I===void 0&&(I=T.clone(),M[S]=I,m.addEventListener("dispose",C)),T=I}if(T.visible=m.visible,T.wireframe=m.wireframe,N===kr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:x[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,A.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=A}return T}function E(w,m,A,N,T,R){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===kr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let M=t.update(w),I=w.material;if(Array.isArray(I)){let B=M.groups;for(let G=0,K=B.length;G<K;G++){let W=B[G],$=I[W.materialIndex];if($&&$.visible){let st=_(w,$,N,R);w.onBeforeShadow(i,w,m,A,M,st,W),i.renderBufferDirect(A,null,M,st,w,W),w.onAfterShadow(i,w,m,A,M,st,W)}}}else if(I.visible){let B=_(w,I,N,R);w.onBeforeShadow(i,w,m,A,M,B,null),i.renderBufferDirect(A,null,M,B,w,null),w.onAfterShadow(i,w,m,A,M,B,null)}}let S=w.children;for(let M=0,I=S.length;M<I;M++)E(S[M],m,A,N,T,R)}function C(w){w.target.removeEventListener("dispose",C);for(let A in h){let N=h[A],T=w.target.uuid;T in N&&(N[T].dispose(),delete N[T])}}}function Wy(i,t){function e(){let q=!1,vt=new pe,dt=null,Ut=new pe(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!q&&(i.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){q=Rt},setClear:function(Rt,Dt,jt,ve,Ct){Ct===!0&&(Rt*=ve,Dt*=ve,jt*=ve),vt.set(Rt,Dt,jt,ve),Ut.equals(vt)===!1&&(i.clearColor(Rt,Dt,jt,ve),Ut.copy(vt))},reset:function(){q=!1,dt=null,Ut.set(-1,0,0,0)}}}function n(){let q=!1,vt=!1,dt=null,Ut=null,Rt=null;return{setReversed:function(Dt){if(vt!==Dt){let jt=t.get("EXT_clip_control");Dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),vt=Dt;let ve=Rt;Rt=null,this.setClear(ve)}},getReversed:function(){return vt},setTest:function(Dt){Dt?wt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Dt){dt!==Dt&&!q&&(i.depthMask(Dt),dt=Dt)},setFunc:function(Dt){if(vt&&(Dt=bd[Dt]),Ut!==Dt){switch(Dt){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case ec:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Dt}},setLocked:function(Dt){q=Dt},setClear:function(Dt){Rt!==Dt&&(Rt=Dt,vt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){q=!1,dt=null,Ut=null,Rt=null,vt=!1}}}function s(){let q=!1,vt=null,dt=null,Ut=null,Rt=null,Dt=null,jt=null,ve=null,Ct=null;return{setTest:function(te){q||(te?wt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(te){vt!==te&&!q&&(i.stencilMask(te),vt=te)},setFunc:function(te,se,zt){(dt!==te||Ut!==se||Rt!==zt)&&(i.stencilFunc(te,se,zt),dt=te,Ut=se,Rt=zt)},setOp:function(te,se,zt){(Dt!==te||jt!==se||ve!==zt)&&(i.stencilOp(te,se,zt),Dt=te,jt=se,ve=zt)},setLocked:function(te){q=te},setClear:function(te){Ct!==te&&(i.clearStencil(te),Ct=te)},reset:function(){q=!1,vt=null,dt=null,Ut=null,Rt=null,Dt=null,jt=null,ve=null,Ct=null}}}let r=new e,o=new n,c=new s,l={},h=new WeakMap,u={},x={},p={},g=new WeakMap,y=[],d=null,f=!1,a=null,v=null,_=null,E=null,C=null,w=null,m=null,A=new Pe(0,0,0),N=0,T=!1,R=null,P=null,S=null,M=null,I=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let $=null,st={},ft=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),X=new pe().fromArray(ft),lt=new pe().fromArray(tt);function Mt(q,vt,dt,Ut){let Rt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(q,Dt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<dt;jt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(vt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Dt}let bt={};bt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),wt(i.DEPTH_TEST),o.setFunc(Nr),dn(!1),ye(Bh),wt(i.CULL_FACE),qe(Xs);function wt(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function Tt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function ne(q,vt){return p[q]!==vt?(i.bindFramebuffer(q,vt),p[q]=vt,q===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=vt),q===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Pt(q,vt){let dt=y,Ut=!1;if(q){dt=g.get(vt),dt===void 0&&(dt=[],g.set(vt,dt));let Rt=q.textures;if(dt.length!==Rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)dt[Dt]=i.COLOR_ATTACHMENT0+Dt;dt.length=Rt.length,Ut=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(dt)}function ie(q){return d!==q?(i.useProgram(q),d=q,!0):!1}let Ee={[Ys]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};Ee[$f]=i.MIN,Ee[Zf]=i.MAX;let me={[Jf]:i.ZERO,[Ic]:i.ONE,[jf]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[td]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(q,vt,dt,Ut,Rt,Dt,jt,ve,Ct,te){if(q===Xs){f===!0&&(Tt(i.BLEND),f=!1);return}if(f===!1&&(wt(i.BLEND),f=!0),q!==Pc){if(q!==a||te!==T){if((v!==Ys||C!==Ys)&&(i.blendEquation(i.FUNC_ADD),v=Ys,C=Ys),te)switch(q){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",q);break}else switch(q){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",q);break}_=null,E=null,w=null,m=null,A.set(0,0,0),N=0,a=q,T=te}return}Rt=Rt||vt,Dt=Dt||dt,jt=jt||Ut,(vt!==v||Rt!==C)&&(i.blendEquationSeparate(Ee[vt],Ee[Rt]),v=vt,C=Rt),(dt!==_||Ut!==E||Dt!==w||jt!==m)&&(i.blendFuncSeparate(me[dt],me[Ut],me[Dt],me[jt]),_=dt,E=Ut,w=Dt,m=jt),(ve.equals(A)===!1||Ct!==N)&&(i.blendColor(ve.r,ve.g,ve.b,Ct),A.copy(ve),N=Ct),a=q,T=!1}function Xe(q,vt){q.side===gn?Tt(i.CULL_FACE):wt(i.CULL_FACE);let dt=q.side===Ln;vt&&(dt=!dt),dn(dt),q.blending===zr&&q.transparent===!1?qe(Xs):qe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ut=q.stencilWrite;c.setTest(Ut),Ut&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),hn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dn(q){R!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),R=q)}function ye(q){q!==Wf?(wt(i.CULL_FACE),q!==P&&(q===Bh?i.cullFace(i.BACK):q===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),P=q}function Un(q){q!==S&&(G&&i.lineWidth(q),S=q)}function hn(q,vt,dt){q?(wt(i.POLYGON_OFFSET_FILL),(M!==vt||I!==dt)&&(M=vt,I=dt,o.getReversed()&&(vt=-vt,dt=-dt),i.polygonOffset(vt,dt))):Tt(i.POLYGON_OFFSET_FILL)}function Fn(q){q?wt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function On(q){q===void 0&&(q=i.TEXTURE0+B-1),$!==q&&(i.activeTexture(q),$=q)}function Bn(q,vt,dt){dt===void 0&&($===null?dt=i.TEXTURE0+B-1:dt=$);let Ut=st[dt];Ut===void 0&&(Ut={type:void 0,texture:void 0},st[dt]=Ut),(Ut.type!==q||Ut.texture!==vt)&&($!==dt&&(i.activeTexture(dt),$=dt),i.bindTexture(q,vt||bt[q]),Ut.type=q,Ut.texture=vt)}function nt(){let q=st[$];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(q){ue("WebGLState:",q)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(q){ue("WebGLState:",q)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(q){ue("WebGLState:",q)}}function kt(){try{i.texSubImage3D(...arguments)}catch(q){ue("WebGLState:",q)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ue("WebGLState:",q)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ue("WebGLState:",q)}}function he(){try{i.texStorage2D(...arguments)}catch(q){ue("WebGLState:",q)}}function z(){try{i.texStorage3D(...arguments)}catch(q){ue("WebGLState:",q)}}function F(){try{i.texImage2D(...arguments)}catch(q){ue("WebGLState:",q)}}function ct(){try{i.texImage3D(...arguments)}catch(q){ue("WebGLState:",q)}}function At(q){return x[q]!==void 0?x[q]:i.getParameter(q)}function yt(q,vt){x[q]!==vt&&(i.pixelStorei(q,vt),x[q]=vt)}function Et(q){X.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),X.copy(q))}function Nt(q){lt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),lt.copy(q))}function pt(q,vt){let dt=h.get(vt);dt===void 0&&(dt=new WeakMap,h.set(vt,dt));let Ut=dt.get(q);Ut===void 0&&(Ut=i.getUniformBlockIndex(vt,q.name),i.uniformBlockBinding(vt,Ut,Ut),dt.set(q,Ut))}function gt(q,vt,dt){let Rt=h.get(vt).get(q);l[Rt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,dt),l[Rt]=dt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},x={},$=null,st={},p={},l={},g=new WeakMap,y=[],d=null,f=!1,a=null,v=null,_=null,E=null,C=null,w=null,m=null,A=new Pe(0,0,0),N=0,T=!1,R=null,P=null,S=null,M=null,I=null,X.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:wt,disable:Tt,bindFramebuffer:ne,drawBuffers:Pt,useProgram:ie,setBlending:qe,setMaterial:Xe,setFlipSided:dn,setCullFace:ye,setLineWidth:Un,setPolygonOffset:hn,setScissorTest:Fn,activeTexture:On,bindTexture:Bn,unbindTexture:nt,compressedTexImage2D:Rn,compressedTexImage3D:Ye,texImage2D:F,texImage3D:ct,pixelStorei:yt,getParameter:At,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:he,texStorage3D:z,texSubImage2D:Ve,texSubImage3D:kt,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Qt,scissor:Et,viewport:Nt,reset:Ft}}function qy(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xe,u=new WeakMap,x=new Set,p,g=new WeakMap,y=new Set,d=new FinalizationRegistry(z=>y.delete(z)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function a(z,F){return f?new OffscreenCanvas(z,F):yo("canvas")}function v(z,F,ct){let At=1,yt=he(z);if((yt.width>ct||yt.height>ct)&&(At=ct/Math.max(yt.width,yt.height)),At<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Et=Math.floor(At*yt.width),Nt=Math.floor(At*yt.height);p===void 0&&(p=a(Et,Nt));let pt=F?a(Et,Nt):p;return pt.width=Et,pt.height=Nt,pt.getContext("2d").drawImage(z,0,0,Et,Nt),oe("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Et+"x"+Nt+")."),pt}else return"data"in z&&oe("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),z;return z}function _(z){return z.generateMipmaps}function E(z){i.generateMipmap(z)}function C(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,F,ct,At,yt,Et=!1){if(z!==null){if(i[z]!==void 0)return i[z];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Nt;At&&(Nt=t.get("EXT_texture_norm16"),Nt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=F;if(F===i.RED&&(ct===i.FLOAT&&(pt=i.R32F),ct===i.HALF_FLOAT&&(pt=i.R16F),ct===i.UNSIGNED_BYTE&&(pt=i.R8),ct===i.UNSIGNED_SHORT&&Nt&&(pt=Nt.R16_EXT),ct===i.SHORT&&Nt&&(pt=Nt.R16_SNORM_EXT)),F===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.R8UI),ct===i.UNSIGNED_SHORT&&(pt=i.R16UI),ct===i.UNSIGNED_INT&&(pt=i.R32UI),ct===i.BYTE&&(pt=i.R8I),ct===i.SHORT&&(pt=i.R16I),ct===i.INT&&(pt=i.R32I)),F===i.RG&&(ct===i.FLOAT&&(pt=i.RG32F),ct===i.HALF_FLOAT&&(pt=i.RG16F),ct===i.UNSIGNED_BYTE&&(pt=i.RG8),ct===i.UNSIGNED_SHORT&&Nt&&(pt=Nt.RG16_EXT),ct===i.SHORT&&Nt&&(pt=Nt.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RG16UI),ct===i.UNSIGNED_INT&&(pt=i.RG32UI),ct===i.BYTE&&(pt=i.RG8I),ct===i.SHORT&&(pt=i.RG16I),ct===i.INT&&(pt=i.RG32I)),F===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),ct===i.UNSIGNED_INT&&(pt=i.RGB32UI),ct===i.BYTE&&(pt=i.RGB8I),ct===i.SHORT&&(pt=i.RGB16I),ct===i.INT&&(pt=i.RGB32I)),F===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(pt=i.RGBA32UI),ct===i.BYTE&&(pt=i.RGBA8I),ct===i.SHORT&&(pt=i.RGBA16I),ct===i.INT&&(pt=i.RGBA32I)),F===i.RGB&&(ct===i.UNSIGNED_SHORT&&Nt&&(pt=Nt.RGB16_EXT),ct===i.SHORT&&Nt&&(pt=Nt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),F===i.RGBA){let gt=Et?xo:Re.getTransfer(yt);ct===i.FLOAT&&(pt=i.RGBA32F),ct===i.HALF_FLOAT&&(pt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(pt=gt===Oe?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Nt&&(pt=Nt.RGBA16_EXT),ct===i.SHORT&&Nt&&(pt=Nt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(z,F){let ct;return z?F===null||F===Mi||F===$s?ct=i.DEPTH24_STENCIL8:F===ei?ct=i.DEPTH32F_STENCIL8:F===As&&(ct=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===Mi||F===$s?ct=i.DEPTH_COMPONENT24:F===ei?ct=i.DEPTH_COMPONENT32F:F===As&&(ct=i.DEPTH_COMPONENT16),ct}function A(z,F){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==rn&&z.minFilter!==Ze?Math.log2(Math.max(F.width,F.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?F.mipmaps.length:1}function N(z){let F=new WeakRef(z);n.get(z).__ref=F,y.add(F),d.register(z,F,F)}function T(z){let F=n.get(z).__ref;F!==void 0&&(y.delete(F),d.unregister(F))}function R(z){S(z.target)}function P(z){M(z.target)}function S(z){z.removeEventListener("dispose",R),T(z),B(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&x.delete(z)}function M(z){z.removeEventListener("dispose",P),T(z),K(z)}function I(){for(let z of y){let F=z.deref();F!==void 0&&(F.isRenderTarget===!0?M(F):S(F))}y.clear(),x.clear()}function B(z){let F=n.get(z);if(F.__webglInit===void 0)return;let ct=z.source,At=g.get(ct);if(At){let yt=At[F.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&G(z),Object.keys(At).length===0&&g.delete(ct)}n.remove(z)}function G(z){let F=n.get(z);i.deleteTexture(F.__webglTexture);let ct=z.source,At=g.get(ct);delete At[F.__cacheKey],o.memory.textures--}function K(z){let F=n.get(z);F.__depthDisposeCallback&&F.__depthDisposeCallback();let ct=z.depthTexture;if(ct&&ct.renderTarget===z&&S(ct),z.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(F.__webglFramebuffer[yt]))for(let Et=0;Et<F.__webglFramebuffer[yt].length;Et++)i.deleteFramebuffer(F.__webglFramebuffer[yt][Et]);else i.deleteFramebuffer(F.__webglFramebuffer[yt]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[yt])}else{if(Array.isArray(F.__webglFramebuffer))for(let yt=0;yt<F.__webglFramebuffer.length;yt++)i.deleteFramebuffer(F.__webglFramebuffer[yt]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let yt=0;yt<F.__webglColorRenderbuffer.length;yt++)F.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[yt]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let At=z.textures;for(let yt=0,Et=At.length;yt<Et;yt++){let Nt=n.get(At[yt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(At[yt])}n.remove(z)}let W=0;function $(){W=0}function st(){return W}function ft(z){W=z}function tt(){let z=W;return z>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,z}function X(z){let F=[];return F.push(z.wrapS),F.push(z.wrapT),F.push(z.wrapR||0),F.push(z.magFilter),F.push(z.minFilter),F.push(z.anisotropy),F.push(z.internalFormat),F.push(z.format),F.push(z.type),F.push(z.generateMipmaps),F.push(z.mipmapsAutoUpdate),F.push(z.premultiplyAlpha),F.push(z.flipY),F.push(z.unpackAlignment),F.push(z.colorSpace),F.join()}function lt(z,F){let ct=n.get(z);if(z.isVideoTexture&&Zt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ct.__version!==z.version){let At=z.image;if(At===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(ct,z,F);return}}else z.isExternalTexture&&(ct.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+F)}function Mt(z,F){let ct=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ct.__version!==z.version){Xe(ct,z,F);return}else z.isExternalTexture&&(ct.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+F)}function bt(z,F){let ct=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ct.__version!==z.version){Xe(ct,z,F);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+F)}function wt(z,F){let ct=n.get(z);if(z.version>0&&ct.__version!==z.version){dn(ct,z,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+F)}let Tt={[Hs]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},ne={[rn]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Dc]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Pt={[md]:i.NEVER,[ou]:i.ALWAYS,[gd]:i.LESS,[Go]:i.LEQUAL,[xd]:i.EQUAL,[ru]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function ie(z,F){if(F.type===ei&&t.has("OES_texture_float_linear")===!1&&(F.magFilter===Ze||F.magFilter===Dc||F.magFilter===Uo||F.magFilter===ci||F.minFilter===Ze||F.minFilter===Dc||F.minFilter===Uo||F.minFilter===ci)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Tt[F.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Tt[F.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Tt[F.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ne[F.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ne[F.minFilter]),F.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Pt[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===rn||F.minFilter!==Uo&&F.minFilter!==ci||F.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function Ee(z,F){let ct=!1;z.__webglInit===void 0&&(z.__webglInit=!0,F.addEventListener("dispose",R),N(F));let At=F.source,yt=g.get(At);yt===void 0&&(yt={},g.set(At,yt));let Et=X(F);if(Et!==z.__cacheKey){yt[Et]===void 0&&(yt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),yt[Et].usedTimes++;let Nt=yt[z.__cacheKey];Nt!==void 0&&(yt[z.__cacheKey].usedTimes--,Nt.usedTimes===0&&G(F)),z.__cacheKey=Et,z.__webglTexture=yt[Et].texture}return ct}function me(z,F,ct){return Math.floor(Math.floor(z/ct)/F)}function qe(z,F,ct,At){let Et=z.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,ct,At,F.data);else{Et.sort((q,vt)=>q.start-vt.start);let Nt=0;for(let q=1;q<Et.length;q++){let vt=Et[Nt],dt=Et[q],Ut=vt.start+vt.count,Rt=me(dt.start,F.width,4),Dt=me(vt.start,F.width,4);dt.start<=Ut+1&&Rt===Dt&&me(dt.start+dt.count-1,F.width,4)===Rt?vt.count=Math.max(vt.count,dt.start+dt.count-vt.start):(++Nt,Et[Nt]=dt)}Et.length=Nt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let q=0,vt=Et.length;q<vt;q++){let dt=Et[q],Ut=Math.floor(dt.start/4),Rt=Math.ceil(dt.count/4),Dt=Ut%F.width,jt=Math.floor(Ut/F.width),ve=Rt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,jt,ve,Ct,ct,At,F.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function Xe(z,F,ct){let At=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(At=i.TEXTURE_3D);let yt=Ee(z,F),Et=F.source;e.bindTexture(At,z.__webglTexture,i.TEXTURE0+ct);let Nt=n.get(Et);if(Et.version!==Nt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Ct=Re.getPrimaries(Re.workingColorSpace),te=F.colorSpace===ni?null:Re.getPrimaries(F.colorSpace),se=F.colorSpace===ni||Ct===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let gt=v(F.image,!1,s.maxTextureSize);gt=Qt(F,gt);let Ft=r.convert(F.format,F.colorSpace),q=r.convert(F.type),vt=w(F.internalFormat,Ft,q,F.normalized,F.colorSpace,F.isVideoTexture);ie(At,F);let dt,Ut=F.mipmaps,Rt=F.isVideoTexture!==!0,Dt=Nt.__version===void 0||yt===!0,jt=Et.dataReady,ve=A(F,gt);if(F.isDepthTexture)vt=m(F.format===$i,F.type),Dt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,vt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,vt,gt.width,gt.height,0,Ft,q,null));else if(F.isDataTexture)if(Ut.length>0){Rt&&Dt&&e.texStorage2D(i.TEXTURE_2D,ve,vt,Ut[0].width,Ut[0].height);for(let Ct=0,te=Ut.length;Ct<te;Ct++)dt=Ut[Ct],Rt?jt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Ft,q,dt.data):e.texImage2D(i.TEXTURE_2D,Ct,vt,dt.width,dt.height,0,Ft,q,dt.data);F.generateMipmaps=!1}else Rt?(Dt&&e.texStorage2D(i.TEXTURE_2D,ve,vt,gt.width,gt.height),jt&&qe(F,gt,Ft,q)):e.texImage2D(i.TEXTURE_2D,0,vt,gt.width,gt.height,0,Ft,q,gt.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Rt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ve,vt,Ut[0].width,Ut[0].height,gt.depth);for(let Ct=0,te=Ut.length;Ct<te;Ct++)if(dt=Ut[Ct],F.format!==Nn)if(Ft!==null)if(Rt){if(jt)if(F.layerUpdates.size>0){let se=uu(dt.width,dt.height,F.format,F.type);for(let zt of F.layerUpdates){let Ne=dt.data.subarray(zt*se/dt.data.BYTES_PER_ELEMENT,(zt+1)*se/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,zt,dt.width,dt.height,1,Ft,Ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,gt.depth,Ft,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,vt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,gt.depth,Ft,q,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,vt,dt.width,dt.height,gt.depth,0,Ft,q,dt.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{Rt&&Dt&&e.texStorage2D(i.TEXTURE_2D,ve,vt,Ut[0].width,Ut[0].height);for(let Ct=0,te=Ut.length;Ct<te;Ct++)dt=Ut[Ct],F.format!==Nn?Ft!==null?Rt?jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,vt,dt.width,dt.height,0,dt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?jt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Ft,q,dt.data):e.texImage2D(i.TEXTURE_2D,Ct,vt,dt.width,dt.height,0,Ft,q,dt.data)}else if(F.isDataArrayTexture)if(Rt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ve,vt,gt.width,gt.height,gt.depth),jt)if(F.layerUpdates.size>0){let Ct=uu(gt.width,gt.height,F.format,F.type);for(let te of F.layerUpdates){let se=gt.data.subarray(te*Ct/gt.data.BYTES_PER_ELEMENT,(te+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,gt.width,gt.height,1,Ft,q,se)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ft,q,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,gt.width,gt.height,gt.depth,0,Ft,q,gt.data);else if(F.isData3DTexture)Rt?(Dt&&e.texStorage3D(i.TEXTURE_3D,ve,vt,gt.width,gt.height,gt.depth),jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ft,q,gt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,gt.width,gt.height,gt.depth,0,Ft,q,gt.data);else if(F.isFramebufferTexture){if(Dt)if(Rt)e.texStorage2D(i.TEXTURE_2D,ve,vt,gt.width,gt.height);else{let Ct=gt.width,te=gt.height;for(let se=0;se<ve;se++)e.texImage2D(i.TEXTURE_2D,se,vt,Ct,te,0,Ft,q,null),Ct>>=1,te>>=1}}else if(F.isHTMLTexture){if("texElementImage2D"in i){let Ct=i.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),gt.parentNode!==Ct){Ct.appendChild(gt),x.add(F),Ct.onpaint=te=>{let se=te.changedElements;for(let zt of x)se.includes(zt.image)&&(zt.needsUpdate=!0)},Ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let se=i.RGBA,zt=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,zt,Ne,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Rt&&Dt){let Ct=he(Ut[0]);e.texStorage2D(i.TEXTURE_2D,ve,vt,Ct.width,Ct.height)}for(let Ct=0,te=Ut.length;Ct<te;Ct++)dt=Ut[Ct],Rt?jt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Ft,q,dt):e.texImage2D(i.TEXTURE_2D,Ct,vt,Ft,q,dt);F.generateMipmaps=!1}else if(Rt){if(Dt){let Ct=he(gt);e.texStorage2D(i.TEXTURE_2D,ve,vt,Ct.width,Ct.height)}jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,q,gt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Ft,q,gt);_(F)&&F.mipmapsAutoUpdate===!0&&E(At),Nt.__version=Et.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version}function dn(z,F,ct){if(F.image.length!==6)return;let At=Ee(z,F),yt=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ct);let Et=n.get(yt);if(yt.version!==Et.__version||At===!0){e.activeTexture(i.TEXTURE0+ct);let Nt=Re.getPrimaries(Re.workingColorSpace),pt=F.colorSpace===ni?null:Re.getPrimaries(F.colorSpace),gt=F.colorSpace===ni||Nt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ft=F.isCompressedTexture||F.image[0].isCompressedTexture,q=F.image[0]&&F.image[0].isDataTexture,vt=[];for(let zt=0;zt<6;zt++)!Ft&&!q?vt[zt]=v(F.image[zt],!0,s.maxCubemapSize):vt[zt]=q?F.image[zt].image:F.image[zt],vt[zt]=Qt(F,vt[zt]);let dt=vt[0],Ut=r.convert(F.format,F.colorSpace),Rt=r.convert(F.type),Dt=w(F.internalFormat,Ut,Rt,F.normalized,F.colorSpace),jt=F.isVideoTexture!==!0,ve=Et.__version===void 0||At===!0,Ct=yt.dataReady,te=A(F,dt);ie(i.TEXTURE_CUBE_MAP,F);let se;if(F.isDepthTexture){if(Dt=m(F.format===$i,F.type),ve)if(jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,dt.width,dt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,dt.width,dt.height,0,Ut,Rt,null)}else if(Ft){jt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Dt,dt.width,dt.height);for(let zt=0;zt<6;zt++){se=vt[zt].mipmaps;for(let Ne=0;Ne<se.length;Ne++){let cn=se[Ne];F.format!==Nn?Ut!==null?jt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne,0,0,cn.width,cn.height,Ut,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne,Dt,cn.width,cn.height,0,cn.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne,0,0,cn.width,cn.height,Ut,Rt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne,Dt,cn.width,cn.height,0,Ut,Rt,cn.data)}}}else{if(se=F.mipmaps,jt&&ve){se.length>0&&te++;let zt=he(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Dt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(q){jt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,vt[zt].width,vt[zt].height,Ut,Rt,vt[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,vt[zt].width,vt[zt].height,0,Ut,Rt,vt[zt].data);for(let Ne=0;Ne<se.length;Ne++){let Hn=se[Ne].image[zt].image;jt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne+1,0,0,Hn.width,Hn.height,Ut,Rt,Hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne+1,Dt,Hn.width,Hn.height,0,Ut,Rt,Hn.data)}}else{jt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Ut,Rt,vt[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,Ut,Rt,vt[zt]);for(let Ne=0;Ne<se.length;Ne++){let cn=se[Ne];jt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne+1,0,0,Ut,Rt,cn.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ne+1,Dt,Ut,Rt,cn.image[zt])}}}_(F)&&F.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Et.__version=yt.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version}function ye(z,F,ct,At,yt,Et){let Nt=r.convert(ct.format,ct.colorSpace),pt=r.convert(ct.type),gt=w(ct.internalFormat,Nt,pt,ct.normalized,ct.colorSpace),Ft=n.get(F),q=n.get(ct);if(q.__renderTarget=F,!Ft.__hasExternalTextures){let vt=Math.max(1,F.width>>Et),dt=Math.max(1,F.height>>Et);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Et,gt,vt,dt,F.depth,0,Nt,pt,null):e.texImage2D(yt,Et,gt,vt,dt,0,Nt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),kt(F)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,yt,q.__webglTexture,0,Ve(F)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,yt,q.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(z,F,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,z),F.depthBuffer){let At=F.depthTexture,yt=At&&At.isDepthTexture?At.type:null,Et=m(F.stencilBuffer,yt),Nt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(F)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(F),Et,F.width,F.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(F),Et,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Et,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,z)}else{let At=F.textures;for(let yt=0;yt<At.length;yt++){let Et=At[yt],Nt=r.convert(Et.format,Et.colorSpace),pt=r.convert(Et.type),gt=w(Et.internalFormat,Nt,pt,Et.normalized,Et.colorSpace);kt(F)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(F),gt,F.width,F.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(F),gt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,gt,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(z,F,ct){let At=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(F.depthTexture);yt.__renderTarget=F;let Et=At?F.depthTexture.image[0]:F.depthTexture.image;(!yt.__webglTexture||Et.width!==F.width||Et.height!==F.height)&&(Et.width=F.width,Et.height=F.height,F.depthTexture.needsUpdate=!0),At?wt(F.depthTexture,0):lt(F.depthTexture,0);let Nt=yt.__webglTexture,pt=Ve(F),gt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Ft=F.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===Xi)kt(F)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,gt,Nt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,gt,Nt,0);else if(F.depthTexture.format===$i)kt(F)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,gt,Nt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,gt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(z){let F=n.get(z),ct=z.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==z.depthTexture){let At=z.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),At){let yt=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,At.removeEventListener("dispose",yt)};At.addEventListener("dispose",yt),F.__depthDisposeCallback=yt}F.__boundDepthTexture=At}if(z.depthTexture&&!F.__autoAllocateDepthBuffer)if(ct)for(let At=0;At<6;At++)hn(F.__webglFramebuffer[At],z,At);else z.texture.mipmaps.length>0?hn(F.__webglFramebuffer[0],z,0):hn(F.__webglFramebuffer,z,0);else if(ct){F.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[At]),F.__webglDepthbuffer[At]===void 0)F.__webglDepthbuffer[At]=i.createRenderbuffer(),Un(F.__webglDepthbuffer[At],z,!1);else{let yt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=F.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Et)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),Un(F.__webglDepthbuffer,z,!1);else{let yt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function On(z,F,ct){let At=n.get(z);F!==void 0&&ye(At.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&Fn(z)}function Bn(z){let F=z.texture,ct=n.get(z),At=n.get(F);z.addEventListener("dispose",P),N(z);let yt=z.textures,Et=z.isWebGLCubeRenderTarget===!0,Nt=yt.length>1;if(Nt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=F.version,o.memory.textures++),Et){ct.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(F.mipmaps.length>0){ct.__webglFramebuffer[pt]=[];for(let gt=0;gt<F.mipmaps.length;gt++)ct.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else ct.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(F.mipmaps.length>0){ct.__webglFramebuffer=[];for(let pt=0;pt<F.mipmaps.length;pt++)ct.__webglFramebuffer[pt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let pt=0,gt=yt.length;pt<gt;pt++){let Ft=n.get(yt[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&kt(z)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];ct.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt]);let Ft=r.convert(gt.format,gt.colorSpace),q=r.convert(gt.type),vt=w(gt.internalFormat,Ft,q,gt.normalized,gt.colorSpace,z.isXRRenderTarget===!0),dt=Ve(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,vt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(ct.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),ie(i.TEXTURE_CUBE_MAP,F);for(let pt=0;pt<6;pt++)if(F.mipmaps.length>0)for(let gt=0;gt<F.mipmaps.length;gt++)ye(ct.__webglFramebuffer[pt][gt],z,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else ye(ct.__webglFramebuffer[pt],z,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(F)?E(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let pt=0,gt=yt.length;pt<gt;pt++){let Ft=yt[pt],q=n.get(Ft),vt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(vt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,q.__webglTexture),ie(vt,Ft),ye(ct.__webglFramebuffer,z,Ft,i.COLOR_ATTACHMENT0+pt,vt,0),_(Ft)&&E(vt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,At.__webglTexture),ie(pt,F),F.mipmaps.length>0)for(let gt=0;gt<F.mipmaps.length;gt++)ye(ct.__webglFramebuffer[gt],z,F,i.COLOR_ATTACHMENT0,pt,gt);else ye(ct.__webglFramebuffer,z,F,i.COLOR_ATTACHMENT0,pt,0);_(F)?E(pt):F.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&Fn(z)}function nt(z){let F=z.textures;for(let ct=0,At=F.length;ct<At;ct++){let yt=F[ct];if(_(yt)&&yt.mipmapsAutoUpdate===!0){let Et=C(z),Nt=n.get(yt).__webglTexture;e.bindTexture(Et,Nt),E(Et),e.unbindTexture()}}}let Rn=[];function Ye(z){if(z.samples>0){if(kt(z)===!1){let F=z.textures,ct=z.width,At=z.height,yt=i.COLOR_BUFFER_BIT,Et=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(z),pt=F.length>1;if(pt)for(let Ft=0;Ft<F.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ft=0;Ft<F.length;Ft++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ft]);let q=n.get(F[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ct,At,0,0,ct,At,yt,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+Ft),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Rn.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ft=0;Ft<F.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ft]);let q=n.get(F[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let F=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Ve(z){return Math.min(s.maxSamples,z.samples)}function kt(z){let F=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Zt(z){let F=o.render.frame;u.get(z)!==F&&(u.set(z,F),z.update())}function Qt(z,F){let ct=z.colorSpace,At=z.format,yt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ct!==Ws&&ct!==ni&&(Re.getTransfer(ct)===Oe?(At!==Nn||yt!==an)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",ct)),F}function he(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=ft,this.setTexture2D=lt,this.setTexture2DArray=Mt,this.setTexture3D=bt,this.setTextureCube=wt,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=kt,this.dispose=I}function Xy(i,t){function e(n,s=ni){let r,o=Re.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Nn)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Dn)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===ko)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc||n===Kc||n===$c||n===zo||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Xc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===Vo||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:Yy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new on(new Po(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",l=1,h=null,u=null,x=null,p=null,g=null,y=null,d=typeof XRWebGLBinding<"u",f=new Tu,a={},v=e.getContextAttributes(),_=null,E=null,C=[],w=[],m=new xe,A=null,N=null,T=new Sn;T.viewport=new pe;let R=new Sn;R.viewport=new pe;let P=[T,R],S=new Cc,M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let lt=C[X];return lt===void 0&&(lt=new Fr,C[X]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(X){let lt=C[X];return lt===void 0&&(lt=new Fr,C[X]=lt),lt.getGripSpace()},this.getHand=function(X){let lt=C[X];return lt===void 0&&(lt=new Fr,C[X]=lt),lt.getHandSpace()};function B(X){let lt=w.indexOf(X.inputSource);if(lt===-1)return;let Mt=C[lt];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,h||o),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let X=0;X<C.length;X++){let lt=w[X];lt!==null&&(w[X]=null,C[X].disconnect(lt))}M=null,I=null,f.reset();for(let X in a)delete a[X];if(t.setRenderTarget(_),g=null,p=null,x=null,s=null,E=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),N!==null){let X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){c=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return x===null&&d&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,bt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?$i:Xi,bt=v.stencil?$s:Mi);let Tt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};x=this.getBinding(),p=x.createProjectionLayer(Tt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new ln(p.textureWidth,p.textureHeight,{format:Nn,type:an,depthTexture:new jn(p.textureWidth,p.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new ln(g.framebufferWidth,g.framebufferHeight,{format:Nn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(c),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(X){for(let lt=0;lt<X.removed.length;lt++){let Mt=X.removed[lt],bt=w.indexOf(Mt);bt>=0&&(w[bt]=null,C[bt].disconnect(Mt))}for(let lt=0;lt<X.added.length;lt++){let Mt=X.added[lt],bt=w.indexOf(Mt);if(bt===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=w.length){w.push(Mt),bt=Tt;break}else if(w[Tt]===null){w[Tt]=Mt,bt=Tt;break}if(bt===-1)break}let wt=C[bt];wt&&wt.connect(Mt)}}function W(X,lt){lt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(lt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let lt=X.near,Mt=X.far;f.texture!==null&&(f.depthNear>0&&(lt=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),S.near=R.near=T.near=lt,S.far=R.far=T.far=Mt,(M!==S.near||I!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),M=S.near,I=S.far),S.layers.mask=X.layers.mask|6,T.layers.mask=S.layers.mask&-5,R.layers.mask=S.layers.mask&-3;let bt=X.parent,wt=S.cameras;W(S,bt);for(let Tt=0;Tt<wt.length;Tt++)W(wt[Tt],bt);S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),$(X,S,bt)};function $(X,lt,Mt){Mt===null?X.matrix.copy(lt.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(lt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(lt.projectionMatrix),X.projectionMatrixInverse.copy(lt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(S)},this.getCameraTexture=function(X){return a[X]};let st=null;function ft(X,lt){if(u=lt.getViewerPose(h||o),y=lt,u!==null){let Mt=u.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let bt=!1;Mt.length!==S.cameras.length&&(S.cameras.length=0,bt=!0);for(let Pt=0;Pt<Mt.length;Pt++){let ie=Mt[Pt],Ee=null;if(g!==null)Ee=g.getViewport(ie);else{let qe=x.getViewSubImage(p,ie);Ee=qe.viewport,Pt===0&&(t.setRenderTargetTextures(E,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(E))}let me=P[Pt];me===void 0&&(me=new Sn,me.layers.enable(Pt),me.viewport=new pe,P[Pt]=me),me.matrix.fromArray(ie.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ie.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Pt===0&&(S.matrix.copy(me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),bt===!0&&S.cameras.push(me)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){x=n.getBinding();let Pt=x.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&f.init(Pt,s.renderState)}if(wt&&wt.includes("camera-access")&&d){t.state.unbindTexture(),x=n.getBinding();for(let Pt=0;Pt<Mt.length;Pt++){let ie=Mt[Pt].camera;if(ie){let Ee=a[ie];Ee||(Ee=new Ro,a[ie]=Ee);let me=x.getCameraImage(ie);Ee.sourceTexture=me}}}}for(let Mt=0;Mt<C.length;Mt++){let bt=w[Mt],wt=C[Mt];bt!==null&&wt!==void 0&&wt.update(bt,lt,h||o)}st&&st(X,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),y=null}let tt=new jd;tt.setAnimationLoop(ft),this.setAnimationLoop=function(X){st=X},this.dispose=function(){}}},$y=new Ue,cp=new de;cp.set(-1,0,0,0,1,0,0,0,1);function Zy(i,t){function e(f,a){f.matrixAutoUpdate===!0&&f.updateMatrix(),a.value.copy(f.matrix)}function n(f,a){a.color.getRGB(f.fogColor.value,cu(i)),a.isFog?(f.fogNear.value=a.near,f.fogFar.value=a.far):a.isFogExp2&&(f.fogDensity.value=a.density)}function s(f,a,v,_,E){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?r(f,a):a.isMeshLambertMaterial?(r(f,a),a.envMap&&(f.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(r(f,a),x(f,a)):a.isMeshPhongMaterial?(r(f,a),u(f,a),a.envMap&&(f.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(r(f,a),p(f,a),a.isMeshPhysicalMaterial&&g(f,a,E)):a.isMeshMatcapMaterial?(r(f,a),y(f,a)):a.isMeshDepthMaterial?r(f,a):a.isMeshDistanceMaterial?(r(f,a),d(f,a)):a.isMeshNormalMaterial?r(f,a):a.isLineBasicMaterial?(o(f,a),a.isLineDashedMaterial&&c(f,a)):a.isPointsMaterial?l(f,a,v,_):a.isSpriteMaterial?h(f,a):a.isShadowMaterial?(f.color.value.copy(a.color),f.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function r(f,a){f.opacity.value=a.opacity,a.color&&f.diffuse.value.copy(a.color),a.emissive&&f.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(f.map.value=a.map,e(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,e(a.alphaMap,f.alphaMapTransform)),a.bumpMap&&(f.bumpMap.value=a.bumpMap,e(a.bumpMap,f.bumpMapTransform),f.bumpScale.value=a.bumpScale,a.side===Ln&&(f.bumpScale.value*=-1)),a.normalMap&&(f.normalMap.value=a.normalMap,e(a.normalMap,f.normalMapTransform),f.normalScale.value.copy(a.normalScale),a.side===Ln&&f.normalScale.value.negate()),a.displacementMap&&(f.displacementMap.value=a.displacementMap,e(a.displacementMap,f.displacementMapTransform),f.displacementScale.value=a.displacementScale,f.displacementBias.value=a.displacementBias),a.emissiveMap&&(f.emissiveMap.value=a.emissiveMap,e(a.emissiveMap,f.emissiveMapTransform)),a.specularMap&&(f.specularMap.value=a.specularMap,e(a.specularMap,f.specularMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest);let v=t.get(a),_=v.envMap,E=v.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(cp),f.reflectivity.value=a.reflectivity,f.ior.value=a.ior,f.refractionRatio.value=a.refractionRatio),a.lightMap&&(f.lightMap.value=a.lightMap,f.lightMapIntensity.value=a.lightMapIntensity,e(a.lightMap,f.lightMapTransform)),a.aoMap&&(f.aoMap.value=a.aoMap,f.aoMapIntensity.value=a.aoMapIntensity,e(a.aoMap,f.aoMapTransform))}function o(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,a.map&&(f.map.value=a.map,e(a.map,f.mapTransform))}function c(f,a){f.dashSize.value=a.dashSize,f.totalSize.value=a.dashSize+a.gapSize,f.scale.value=a.scale}function l(f,a,v,_){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.size.value=a.size*v,f.scale.value=_*.5,a.map&&(f.map.value=a.map,e(a.map,f.uvTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,e(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}function h(f,a){f.diffuse.value.copy(a.color),f.opacity.value=a.opacity,f.rotation.value=a.rotation,a.map&&(f.map.value=a.map,e(a.map,f.mapTransform)),a.alphaMap&&(f.alphaMap.value=a.alphaMap,e(a.alphaMap,f.alphaMapTransform)),a.alphaTest>0&&(f.alphaTest.value=a.alphaTest)}function u(f,a){f.specular.value.copy(a.specular),f.shininess.value=Math.max(a.shininess,1e-4)}function x(f,a){a.gradientMap&&(f.gradientMap.value=a.gradientMap)}function p(f,a){f.metalness.value=a.metalness,a.metalnessMap&&(f.metalnessMap.value=a.metalnessMap,e(a.metalnessMap,f.metalnessMapTransform)),f.roughness.value=a.roughness,a.roughnessMap&&(f.roughnessMap.value=a.roughnessMap,e(a.roughnessMap,f.roughnessMapTransform)),a.envMap&&(f.envMapIntensity.value=a.envMapIntensity)}function g(f,a,v){f.ior.value=a.ior,a.diffuseRoughness>0&&(f.diffuseRoughness.value=a.diffuseRoughness,a.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=a.diffuseRoughnessMap,e(a.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),a.sheen>0&&(f.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),f.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(f.sheenColorMap.value=a.sheenColorMap,e(a.sheenColorMap,f.sheenColorMapTransform)),a.sheenRoughnessMap&&(f.sheenRoughnessMap.value=a.sheenRoughnessMap,e(a.sheenRoughnessMap,f.sheenRoughnessMapTransform))),a.clearcoat>0&&(f.clearcoat.value=a.clearcoat,f.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(f.clearcoatMap.value=a.clearcoatMap,e(a.clearcoatMap,f.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,e(a.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(f.clearcoatNormalMap.value=a.clearcoatNormalMap,e(a.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===Ln&&f.clearcoatNormalScale.value.negate())),a.dispersion>0&&(f.dispersion.value=a.dispersion),a.retroreflectivity>0&&(f.retroreflectivity.value=a.retroreflectivity),a.iridescence>0&&(f.iridescence.value=a.iridescence,f.iridescenceIOR.value=a.iridescenceIOR,f.iridescenceThicknessMinimum.value=a.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=a.iridescenceThicknessMaximum,a.iridescenceMap&&(f.iridescenceMap.value=a.iridescenceMap,e(a.iridescenceMap,f.iridescenceMapTransform)),a.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=a.iridescenceThicknessMap,e(a.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),a.transmission>0&&(f.transmission.value=a.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),a.transmissionMap&&(f.transmissionMap.value=a.transmissionMap,e(a.transmissionMap,f.transmissionMapTransform)),f.thickness.value=a.thickness,a.thicknessMap&&(f.thicknessMap.value=a.thicknessMap,e(a.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=a.attenuationDistance,f.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(f.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(f.anisotropyMap.value=a.anisotropyMap,e(a.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=a.specularIntensity,f.specularColor.value.copy(a.specularColor),a.specularColorMap&&(f.specularColorMap.value=a.specularColorMap,e(a.specularColorMap,f.specularColorMapTransform)),a.specularIntensityMap&&(f.specularIntensityMap.value=a.specularIntensityMap,e(a.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,a){a.matcap&&(f.matcap.value=a.matcap)}function d(f,a){let v=t.get(a).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jy(i,t,e,n){let s={},r={};function o(v,_){let E=_.program;n.uniformBlockBinding(v,E,s[v.id])}function c(v,_){let E=s[v.id];E===void 0&&(y(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",f));let C=_.program;n.updateUBOMapping(v,C);let w=t.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function l(v){let _=i.createBuffer(),E=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function h(v){let _=s[v.id],E=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,m=E.length;w<m;w++){let A=E[w];if(Array.isArray(A))for(let N=0,T=A.length;N<T;N++)u(A[N],w,N,C);else u(A,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,E,C){if(p(v,_,E,C)===!0){let w=v.__offset,m=v.value;if(Array.isArray(m)){let A=0;for(let N=0;N<m.length;N++){let T=m[N],R=d(T,!0);x(T,v.__data,A),A+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else x(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function x(v,_,E){typeof v=="number"||typeof v=="boolean"?_[E]=v:v.isMatrix3?(_[E]=v.elements[0],_[E+1]=v.elements[1],_[E+2]=v.elements[2],_[E+3]=0,_[E+4]=v.elements[3],_[E+5]=v.elements[4],_[E+6]=v.elements[5],_[E+7]=0,_[E+8]=v.elements[6],_[E+9]=v.elements[7],_[E+10]=v.elements[8],_[E+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-E),E):v.toArray(_,E)}function p(v,_,E,C){let w=v.value,m=_+"_"+E;if(Array.isArray(w)){C[m]===void 0&&(C[m]=[]);let A=C[m],N=!1;for(let T=0;T<w.length;T++)g(w[T],A,T)===!0&&(N=!0);return N}return g(w,C,m)}function g(v,_,E){if(_[E]===void 0)return typeof v=="number"||typeof v=="boolean"?_[E]=v:ArrayBuffer.isView(v)?_[E]=v.slice():_[E]=v.clone(),!0;{let C=_[E];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return _[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function y(v){let _=v.uniforms,E=0,C=16;for(let m=0,A=_.length;m<A;m++){let N=Array.isArray(_[m])?_[m]:[_[m]];for(let T=0,R=N.length;T<R;T++){let P=N[T],S=Array.isArray(P.value)?P.value:[P.value],M=Array.isArray(_[m])||Array.isArray(P.value),I=E;for(let G=0,K=S.length;G<K;G++){let W=S[G],$=d(W,M),st=E%C,ft=st%$.boundary,tt=st+ft;E+=ft,tt!==0&&C-tt<$.storage&&(E+=C-tt),G===0&&(I=E),E+=$.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((E-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let w=E%C;return w>0&&(E+=C-w),v.__size=E,v.__cache={},this}function d(v,_){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(v){let _=v.target;_.removeEventListener("dispose",f),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function a(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:c,dispose:a}}var jy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Qy(){return Di===null&&(Di=new ai(jy,16,16,bi,Si),Di.name="DFG_LUT",Di.minFilter=Ze,Di.magFilter=Ze,Di.wrapS=Ci,Di.wrapT=Ci,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ml=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:p=!1,outputBufferType:g=an}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let d=g,f=new Set([zc,kc,Bc]),a=new Set([an,Mi,As,$s,Fc,Oc]),v=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,w=null,m=[],A=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,P=null,S=null,M=null,I=null;this._outputColorSpace=$n;let B=0,G=0,K=null,W=-1,$=null,st=new pe,ft=new pe,tt=null,X=new Pe(0),lt=0,Mt=e.width,bt=e.height,wt=1,Tt=null,ne=null,Pt=new pe(0,0,Mt,bt),ie=new pe(0,0,Mt,bt),Ee=!1,me=new qs,qe=new hc,Xe=!1,dn=!1,ye=new Ue,Un=new ot,hn=new pe,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return K===null?wt:1}let nt=n;function Rn(O,Z){return e.getContext(O,Z)}let Ye,Ve,kt,Zt,Qt,he,z,F,ct,At,yt,Et,Nt,pt,gt,Ft,q,vt,dt,Ut,Rt,Dt,jt;try{let O={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",zt,!1),nt===null){let Z="webgl2";if(nt=Rn(Z,O),nt===null)throw Rn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(O){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ue("WebGLRenderer: "+O.message),O}function ve(){Ye=new hv(nt),Ye.init(),Rt=new Xy(nt,Ye),Ve=new Qx(nt,Ye,t,Rt),kt=new Wy(nt,Ye),Ve.reversedDepthBuffer&&p&&kt.buffers.depth.setReversed(!0),S=nt.createFramebuffer(),M=nt.createFramebuffer(),I=nt.createFramebuffer(),Zt=new dv(nt),Qt=new Py,he=new qy(nt,Ye,kt,Qt,Ve,Rt,Zt),z=new lv(T),F=new m1(nt),Dt=new Jx(nt,F),ct=new uv(nt,F,Zt,Dt),At=new mv(nt,ct,F,Dt,Zt),vt=new pv(nt,Ve,he),gt=new tv(Qt),yt=new Ry(T,z,Ye,Ve,Dt,gt),Et=new Zy(T,Qt),Nt=new Ly,pt=new By(Ye),q=new Zx(T,z,kt,At,y,l),Ft=new Hy(T,At,Ve),jt=new Jy(nt,Zt,Ve,kt),dt=new jx(nt,Ye,Zt),Ut=new fv(nt,Ye,Zt),Zt.programs=yt.programs,T.capabilities=Ve,T.extensions=Ye,T.properties=Qt,T.renderLists=Nt,T.shadowMap=Ft,T.state=kt,T.info=Zt}d!==an&&(N=new xv(d,e.width,e.height,c,s,r));let Ct=new Au(T,nt);this.xr=Ct,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let O=Ye.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ye.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(O){O!==void 0&&(wt=O,this.setSize(Mt,bt,!1))},this.getSize=function(O){return O.set(Mt,bt)},this.setSize=function(O,Z,ht=!0){if(Ct.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=O,bt=Z,e.width=Math.floor(O*wt),e.height=Math.floor(Z*wt),ht===!0&&(e.style.width=O+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,O,Z)},this.getDrawingBufferSize=function(O){return O.set(Mt*wt,bt*wt).floor()},this.setDrawingBufferSize=function(O,Z,ht){Mt=O,bt=Z,wt=ht,e.width=Math.floor(O*ht),e.height=Math.floor(Z*ht),this.setViewport(0,0,O,Z)},this.setEffects=function(O){if(d===an){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let Z=0;Z<O.length;Z++)if(O[Z].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(st)},this.getViewport=function(O){return O.copy(Pt)},this.setViewport=function(O,Z,ht,at){O.isVector4?Pt.set(O.x,O.y,O.z,O.w):Pt.set(O,Z,ht,at),kt.viewport(st.copy(Pt).multiplyScalar(Bn()).round())},this.getScissor=function(O){return O.copy(ie)},this.setScissor=function(O,Z,ht,at){O.isVector4?ie.set(O.x,O.y,O.z,O.w):ie.set(O,Z,ht,at),kt.scissor(ft.copy(ie).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(O){kt.setScissorTest(Ee=O)},this.setOpaqueSort=function(O){Tt=O},this.setTransparentSort=function(O){ne=O},this.getClearColor=function(O){return O.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(O=!0,Z=!0,ht=!0){let at=0;if(O){let rt=!1;if(K!==null){let Ot=K.texture.format;rt=f.has(Ot)}if(rt){let Ot=K.texture.type,Ht=a.has(Ot),Bt=q.getClearColor(),Wt=q.getClearAlpha(),Gt=Bt.r,ae=Bt.g,fe=Bt.b;Ht?(v[0]=Gt,v[1]=ae,v[2]=fe,v[3]=Wt,nt.clearBufferuiv(nt.COLOR,0,v)):(_[0]=Gt,_[1]=ae,_[2]=fe,_[3]=Wt,nt.clearBufferiv(nt.COLOR,0,_))}else at|=nt.COLOR_BUFFER_BIT}Z&&(at|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(at|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&nt.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),q.dispose(),Nt.dispose(),pt.dispose(),he.dispose(),Qt.dispose(),z.dispose(),At.dispose(),ct.dispose(),Dt.dispose(),jt.dispose(),yt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",jr),Ct.removeEventListener("sessionend",Is),di.stop()};function te(O){O.preventDefault(),_o("WebGLRenderer: Context Lost."),R=!0}function se(){_o("WebGLRenderer: Context Restored."),R=!1;let O=Zt.autoReset,Z=Ft.enabled,ht=Ft.autoUpdate,at=Ft.needsUpdate,rt=Ft.type;ve(),Zt.autoReset=O,Ft.enabled=Z,Ft.autoUpdate=ht,Ft.needsUpdate=at,Ft.type=rt}function zt(O){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Ne(O){let Z=O.target;Z.removeEventListener("dispose",Ne),cn(Z)}function cn(O){Hn(O),Qt.remove(O)}function Hn(O){let Z=Qt.get(O).programs;Z!==void 0&&(Z.forEach(function(ht){yt.releaseProgram(ht)}),O.isShaderMaterial&&yt.releaseShaderCache(O))}this.renderBufferDirect=function(O,Z,ht,at,rt,Ot){Z===null&&(Z=Fn);let Ht=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Bt=oa(O,Z,ht,at,rt);kt.setMaterial(at,Ht);let Wt=ht.index,Gt=1;if(at.wireframe===!0){if(Wt=ct.getWireframeAttribute(ht),Wt===void 0)return;Gt=2}let ae=ht.drawRange,fe=ht.attributes.position,Yt=ae.start*Gt,be=(ae.start+ae.count)*Gt;Ot!==null&&(Yt=Math.max(Yt,Ot.start*Gt),be=Math.min(be,(Ot.start+Ot.count)*Gt)),Wt!==null?(Yt=Math.max(Yt,0),be=Math.min(be,Wt.count)):fe!=null&&(Yt=Math.max(Yt,0),be=Math.min(be,fe.count));let Jt=be-Yt;if(Jt<0||Jt===1/0)return;Dt.setup(rt,at,Bt,ht,Wt);let Ie,Fe=dt;if(Wt!==null&&(Ie=F.get(Wt),Fe=Ut,Fe.setIndex(Ie)),rt.isMesh)at.wireframe===!0?(kt.setLineWidth(at.wireframeLinewidth*Bn()),Fe.setMode(nt.LINES)):Fe.setMode(nt.TRIANGLES);else if(rt.isLine){let je=at.linewidth;je===void 0&&(je=1),kt.setLineWidth(je*Bn()),rt.isLineSegments?Fe.setMode(nt.LINES):rt.isLineLoop?Fe.setMode(nt.LINE_LOOP):Fe.setMode(nt.LINE_STRIP)}else rt.isPoints?Fe.setMode(nt.POINTS):rt.isSprite&&Fe.setMode(nt.TRIANGLES);if(rt.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Fe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let je=rt._multiDrawStarts,Kt=rt._multiDrawCounts,Mn=rt._multiDrawCount,Te=Wt?F.get(Wt).bytesPerElement:1,wi=Qt.get(at).currentProgram.getUniforms();for(let nn=0;nn<Mn;nn++)wi.setValue(nt,"_gl_DrawID",nn),Fe.render(je[nn]/Te,Kt[nn])}else if(rt.isInstancedMesh)Fe.renderInstances(Yt,Jt,rt.count);else if(ht.isInstancedBufferGeometry){let je=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Kt=Math.min(ht.instanceCount,je);Fe.renderInstances(Yt,Jt,Kt)}else Fe.render(Yt,Jt)};function Jr(O,Z,ht,at){P!==null&&O.isNodeMaterial&&P.setObject(at,O),Xe===!0&&gt.setState(O,ht,!1),O.transparent===!0&&O.side===gn&&O.forceSinglePass===!1?(O.side=Ln,O.needsUpdate=!0,pi(O,Z,at),O.side=Ts,O.needsUpdate=!0,pi(O,Z,at),O.side=gn):pi(O,Z,at)}this.compile=function(O,Z,ht=null){ht===null&&(ht=O),P!==null&&P.renderStart(O,Z,ht),w=pt.get(ht),w.init(Z),A.push(w),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(w.pushLight(rt),rt.castShadow&&w.pushShadow(rt))}),O!==ht&&O.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(w.pushLight(rt),rt.castShadow&&w.pushShadow(rt))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),dn=this.localClippingEnabled,Xe=gt.init(this.clippingPlanes,dn),Xe===!0&&gt.setGlobalState(this.clippingPlanes,Z),P!==null&&Ft.render(w.state.shadowsArray,ht,Z);let at=new Set;return O.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ot=rt.material;if(Ot)if(Array.isArray(Ot))for(let Ht=0;Ht<Ot.length;Ht++){let Bt=Ot[Ht];Jr(Bt,ht,Z,rt),at.add(Bt)}else Jr(Ot,ht,Z,rt),at.add(Ot)}),w=A.pop(),P!==null&&P.renderEnd(),at},this.compileAsync=function(O,Z,ht=null){let at=this.compile(O,Z,ht);return new Promise(rt=>{function Ot(){if(at.forEach(function(Ht){let Wt=Qt.get(Ht).currentProgram;(Wt===void 0||Wt.isReady())&&at.delete(Ht)}),at.size===0){rt(O);return}setTimeout(Ot,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let ir=null;function ra(O){ir&&ir(O)}function jr(){di.stop()}function Is(){di.start()}let di=new jd;di.setAnimationLoop(ra),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(O){ir=O,Ct.setAnimationLoop(O),O===null?di.stop():di.start()},Ct.addEventListener("sessionstart",jr),Ct.addEventListener("sessionend",Is),this.render=function(O,Z){if(Z!==void 0&&Z.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(O,Z);let ht=Ct.enabled===!0&&Ct.isPresenting===!0,at=N!==null&&(K===null||ht)&&N.begin(T,K);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Z),Z=Ct.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,Z,K),w=pt.get(O,A.length),w.init(Z),w.state.textureUnits=he.getTextureUnits(),A.push(w),ye.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?qe.setFromArrayCamera(Z):me.setFromProjectionMatrix(ye,ri,Z.reversedDepth),dn=this.localClippingEnabled,Xe=gt.init(this.clippingPlanes,dn),C=Nt.get(O,m.length),C.init(),m.push(C),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Ht=T.xr.getDepthSensingMesh();Ht!==null&&sr(Ht,Z,-1/0,T.sortObjects)}sr(O,Z,0,T.sortObjects),C.finish(),P!==null&&P.updateLights(w.state.lightsArray),T.sortObjects===!0&&C.sort(Tt,ne),On=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,On&&q.addToRenderList(C,O),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&gt.beginShadows();let rt=w.state.shadowsArray;if(Ft.render(rt,O,Z),Xe===!0&&gt.endShadows(),(at&&N.hasRenderPass())===!1){let Ht=C.opaque,Bt=C.transmissive;if(w.setupLights(),Z.isArrayCamera){let Wt=Z.cameras;if(Bt.length>0)for(let Gt=0,ae=Wt.length;Gt<ae;Gt++){let fe=Wt[Gt];rr(Ht,Bt,O,fe)}On&&q.render(O);for(let Gt=0,ae=Wt.length;Gt<ae;Gt++){let fe=Wt[Gt];Qr(C,O,fe,fe.viewport)}}else Bt.length>0&&rr(Ht,Bt,O,Z),On&&q.render(O),Qr(C,O,Z)}K!==null&&G===0&&(he.updateMultisampleRenderTarget(K),he.updateRenderTargetMipmap(K)),at&&N.end(T),O.isScene===!0&&O.onAfterRender(T,O,Z),Dt.resetDefaultState(),W=-1,$=null,A.pop(),A.length>0?(w=A[A.length-1],he.setTextureUnits(w.state.textureUnits),Xe===!0&&gt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,P!==null&&P.renderEnd()};function sr(O,Z,ht,at){if(O.visible===!1)return;if(O.layers.test(Z.layers)){if(O.isGroup)ht=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(Z);else if(O.isLight)w.pushLight(O),O.castShadow&&w.pushShadow(O);else if(O.isSprite){let Ht=Z.isArrayCamera?qe:me;if(!O.frustumCulled||O.intersectsFrustum(Ht)){at&&hn.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ye);let Bt=At.update(O),Wt=O.material;Wt.visible&&C.push(O,Bt,Wt,ht,hn.z,null,Z)}}else if(O.isMesh||O.isLine||O.isPoints){let Ht=Z.isArrayCamera?qe:me;if(!O.frustumCulled||O.intersectsFrustum(Ht)){let Bt=At.update(O),Wt=O.material;if(at&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),hn.copy(O.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),hn.copy(Bt.boundingSphere.center)),hn.applyMatrix4(O.matrixWorld).applyMatrix4(ye)),Array.isArray(Wt)){let Gt=Bt.groups;for(let ae=0,fe=Gt.length;ae<fe;ae++){let Yt=Gt[ae],be=Wt[Yt.materialIndex];be&&be.visible&&C.push(O,Bt,be,ht,hn.z,Yt,Z)}}else Wt.visible&&C.push(O,Bt,Wt,ht,hn.z,null,Z)}}}let Ot=O.children;for(let Ht=0,Bt=Ot.length;Ht<Bt;Ht++)sr(Ot[Ht],Z,ht,at)}function Qr(O,Z,ht,at){let{opaque:rt,transmissive:Ot,transparent:Ht}=O;w.setupLightsView(ht),Xe===!0&&gt.setGlobalState(T.clippingPlanes,ht),at&&kt.viewport(st.copy(at)),rt.length>0&&es(rt,Z,ht),Ot.length>0&&es(Ot,Z,ht),Ht.length>0&&es(Ht,Z,ht),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function rr(O,Z,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[at.id]===void 0){let Yt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[at.id]=new ln(1,1,{generateMipmaps:!0,type:Yt?Si:an,minFilter:ci,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Ot=w.state.transmissionRenderTarget[at.id],Ht=at.viewport||st;Ot.setSize(Ht.z*T.transmissionResolutionScale,Ht.w*T.transmissionResolutionScale);let Bt=T.getRenderTarget(),Wt=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(Ot),T.getClearColor(X),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),On&&q.render(ht);let ae=T.toneMapping;T.toneMapping=Ni;let fe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),w.setupLightsView(at),Xe===!0&&gt.setGlobalState(T.clippingPlanes,at),es(O,ht,at),he.updateMultisampleRenderTarget(Ot),he.updateRenderTargetMipmap(Ot),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let be=0,Jt=Z.length;be<Jt;be++){let Ie=Z[be],{object:Fe,geometry:je,material:Kt,group:Mn}=Ie;if(Kt.side===gn&&Fe.layers.test(at.layers)){let Te=Kt.side;Kt.side=Ln,Kt.needsUpdate=!0,to(Fe,ht,at,je,Kt,Mn),Kt.side=Te,Kt.needsUpdate=!0,Yt=!0}}Yt===!0&&(he.updateMultisampleRenderTarget(Ot),he.updateRenderTargetMipmap(Ot))}T.setRenderTarget(Bt,Wt,Gt),T.setClearColor(X,lt),fe!==void 0&&(at.viewport=fe),T.toneMapping=ae}function es(O,Z,ht){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,Ot=O.length;rt<Ot;rt++){let Ht=O[rt],{object:Bt,geometry:Wt,group:Gt}=Ht,ae=Ht.material;ae.allowOverride===!0&&at!==null&&(ae=at),Bt.layers.test(ht.layers)&&to(Bt,Z,ht,Wt,ae,Gt)}}function to(O,Z,ht,at,rt,Ot){P!==null&&rt.isNodeMaterial&&P.setObject(O,rt),O.onBeforeRender(T,Z,ht,at,rt,Ot),O.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),rt.onBeforeRender(T,Z,ht,at,O,Ot),rt.transparent===!0&&rt.side===gn&&rt.forceSinglePass===!1?(rt.side=Ln,rt.needsUpdate=!0,T.renderBufferDirect(ht,Z,at,rt,O,Ot),rt.side=Ts,rt.needsUpdate=!0,T.renderBufferDirect(ht,Z,at,rt,O,Ot),rt.side=gn):T.renderBufferDirect(ht,Z,at,rt,O,Ot),O.onAfterRender(T,Z,ht,at,rt,Ot)}function eo(O){let Z=0;for(let ht of O)ht.texture!==null&&Z++;return Z}function pi(O,Z,ht){Z.isScene!==!0&&(Z=Fn);let at=Qt.get(O),rt=w.state.lights,Ot=w.state.shadowsArray,Ht=rt.state.version,Bt=yt.getParameters(O,rt.state,Ot,Z,ht,w.state.lightProbeGridArray),Wt=yt.getProgramCacheKey(Bt),Gt=at.programs;at.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?Z.environment:null,at.fog=Z.fog;let ae=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;at.envMap=z.get(O.envMap||at.environment,ae),at.envMapRotation=at.environment!==null&&O.envMap===null?Z.environmentRotation:O.envMapRotation,Gt===void 0&&(O.addEventListener("dispose",Ne),Gt=new Map,at.programs=Gt,at.programVariants=new Map);let fe=Gt.get(Wt);if(fe!==void 0){if(at.currentProgram===fe&&at.lightsStateVersion===Ht)return no(O,Bt),fe}else Bt.uniforms=yt.getUniforms(O),P!==null&&O.isNodeMaterial&&P.build(O,ht,Bt),O.onBeforeCompile(Bt,T),fe=yt.acquireProgram(Bt,Wt),Gt.set(Wt,fe),at.uniforms=Bt.uniforms;let Yt=at.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Yt.clippingPlanes=gt.uniform),no(O,Bt),at.needsLights=aa(O),at.lightsStateVersion=Ht,at.needsLights&&(Yt.ambientLightColor.value=rt.state.ambient,Yt.lightProbe.value=rt.state.probe,Yt.sunLights.value=rt.state.sun,Yt.sunLightShadows.value=rt.state.sunShadow,Yt.directionalLights.value=rt.state.directional,Yt.directionalLightShadows.value=rt.state.directionalShadow,Yt.spotLights.value=rt.state.spot,Yt.spotLightShadows.value=rt.state.spotShadow,Yt.rectAreaLights.value=rt.state.rectArea,Yt.ltc_1.value=rt.state.rectAreaLTC1,Yt.ltc_2.value=rt.state.rectAreaLTC2,Yt.pointLights.value=rt.state.point,Yt.pointLightShadows.value=rt.state.pointShadow,Yt.hemisphereLights.value=rt.state.hemi,Yt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Yt.sunShadowCascade.value=rt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=rt.state.spotLightMatrix,Yt.spotLightMap.value=rt.state.spotLightMap,Yt.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=eo(w.state.lightProbeGridArray),at.currentProgram=fe,at.uniformsList=null,fe}function ql(O,Z,ht,at,rt){let Ot=Qt.get(O),Ht=Ot.currentProgram.id+","+at+","+rt,Bt=Ot.programVariants.get(Ht);return Bt===void 0?(Bt=pi(O,Z,ht),Ot.programVariants.set(Ht,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=at,Ot.toneMapping=rt),Bt}function ns(O){if(O.uniformsList===null){let Z=O.currentProgram.getUniforms();O.uniformsList=Hr.seqWithValue(Z.seq,O.uniforms)}return O.uniformsList}function no(O,Z){let ht=Qt.get(O);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function oa(O,Z,ht,at,rt){Z.isScene!==!0&&(Z=Fn),he.resetTextureUnits();let Ot=Z.fog,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Z.environment:null,Bt=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Re.workingColorSpace,Wt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Gt=z.get(at.envMap||Ht,Wt),ae=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,fe=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Yt=!!ht.morphAttributes.position,be=!!ht.morphAttributes.normal,Jt=!!ht.morphAttributes.color,Ie=Ni;at.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Fe=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,je=Fe!==void 0?Fe.length:0,Kt=Qt.get(at),Mn=w.state.lights;if(Xe===!0&&(dn===!0||O!==$)){let Ke=O===$&&at.id===W;gt.setState(at,O,Ke)}let Te=!1,wi=!1;at.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Mn.state.version||rt.isBatchedMesh&&Kt.batching===!1||!rt.isBatchedMesh&&Kt.batching===!0||rt.isBatchedMesh&&Kt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Kt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Kt.instancing===!1||!rt.isInstancedMesh&&Kt.instancing===!0||rt.isSkinnedMesh&&Kt.skinning===!1||!rt.isSkinnedMesh&&Kt.skinning===!0||rt.isInstancedMesh&&Kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Kt.instancingMorph===!1&&rt.morphTexture!==null||Kt.envMap!==Gt||at.fog===!0&&Kt.fog!==Ot||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==ae||Kt.vertexTangents!==fe||Kt.morphTargets!==Yt||Kt.morphNormals!==be||Kt.morphColors!==Jt||Kt.morphTargetsCount!==je||Kt.numLightProbeGrids!==eo(w.state.lightProbeGridArray)?Te=!0:(Kt.outputColorSpace!==Bt||Kt.toneMapping!==Ie)&&(wi=!0):(Te=!0,Kt.__version=at.version);let nn=Kt.currentProgram;(Te===!0||wi===!0)&&(nn=wi===!0?ql(at,Z,rt,Bt,Ie):pi(at,Z,rt),P&&at.isNodeMaterial&&P.onUpdateProgram(at,nn,Kt));let ar=!1,Ti=!1,Bi=!1,_e=nn.getUniforms(),pn=Kt.uniforms;if(kt.useProgram(nn.program)&&(ar=!0,Ti=!0,Bi=!0),at.id!==W&&(W=at.id,Ti=!0),ar||$!==O){kt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),_e.setValue(nt,"projectionMatrix",O.projectionMatrix),_e.setValue(nt,"viewMatrix",O.matrixWorldInverse);let un=_e.map.cameraPosition;un!==void 0&&un.setValue(nt,Un.setFromMatrixPosition(O.matrixWorld)),Ve.logarithmicDepthBuffer&&_e.setValue(nt,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&_e.setValue(nt,"isOrthographic",O.isOrthographicCamera===!0),$!==O&&($=O,Ti=!0,Bi=!0)}if(Kt.needsLights&&(Mn.state.sunShadowMap.length>0&&_e.setValue(nt,"sunShadowMap",Mn.state.sunShadowMap,he),Mn.state.directionalShadowMap.length>0&&_e.setValue(nt,"directionalShadowMap",Mn.state.directionalShadowMap,he),Mn.state.spotShadowMap.length>0&&_e.setValue(nt,"spotShadowMap",Mn.state.spotShadowMap,he),Mn.state.pointShadowMap.length>0&&_e.setValue(nt,"pointShadowMap",Mn.state.pointShadowMap,he)),rt.isSkinnedMesh){_e.setOptional(nt,rt,"bindMatrix"),_e.setOptional(nt,rt,"bindMatrixInverse");let Ke=rt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),_e.setValue(nt,"boneTexture",Ke.boneTexture,he))}rt.isBatchedMesh&&(_e.setOptional(nt,rt,"batchingTexture"),_e.setValue(nt,"batchingTexture",rt._matricesTexture,he),_e.setOptional(nt,rt,"batchingIdTexture"),_e.setValue(nt,"batchingIdTexture",rt._indirectTexture,he),_e.setOptional(nt,rt,"batchingColorTexture"),rt._colorsTexture!==null&&_e.setValue(nt,"batchingColorTexture",rt._colorsTexture,he));let kn=ht.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&vt.update(rt,ht,nn),(Ti||Kt.receiveShadow!==rt.receiveShadow)&&(Kt.receiveShadow=rt.receiveShadow,_e.setValue(nt,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Z.environment!==null&&(pn.envMapIntensity.value=Z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Qy()),Ti){if(_e.setValue(nt,"toneMappingExposure",T.toneMappingExposure),Kt.needsLights&&io(pn,Bi),Ot&&at.fog===!0&&Et.refreshFogUniforms(pn,Ot),Et.refreshMaterialUniforms(pn,at,wt,bt,w.state.transmissionRenderTarget[O.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ke=E,un=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(Ke.textures[un]=Wn.texture,Ke.min[un]=Wn.boundingBox.min,Ke.max[un]=Wn.boundingBox.max,Ke.resolution[un]=Wn.resolution,un++);for(let Wn in Ke)Ke[Wn].length=un;pn.probesSH.value=Ke.textures,pn.probesMin.value=Ke.min,pn.probesMax.value=Ke.max,pn.probesResolution.value=Ke.resolution}Hr.upload(nt,ns(Kt),pn,he)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Hr.upload(nt,ns(Kt),pn,he),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&_e.setValue(nt,"center",rt.center),_e.setValue(nt,"modelViewMatrix",rt.modelViewMatrix),_e.setValue(nt,"normalMatrix",rt.normalMatrix),_e.setValue(nt,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let Ke=at.uniformsGroups;for(let un=0,Wn=Ke.length;un<Wn;un++){let Ls=Ke[un];jt.update(Ls,nn),jt.bind(Ls,nn)}}return nn}function io(O,Z){O.ambientLightColor.needsUpdate=Z,O.lightProbe.needsUpdate=Z,O.sunLights.needsUpdate=Z,O.sunLightShadows.needsUpdate=Z,O.directionalLights.needsUpdate=Z,O.directionalLightShadows.needsUpdate=Z,O.pointLights.needsUpdate=Z,O.pointLightShadows.needsUpdate=Z,O.spotLights.needsUpdate=Z,O.spotLightShadows.needsUpdate=Z,O.rectAreaLights.needsUpdate=Z,O.hemisphereLights.needsUpdate=Z}function aa(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(O,Z,ht){let at=Qt.get(O);at.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Qt.get(O.texture).__webglTexture=Z,Qt.get(O.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ht,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Z){let ht=Qt.get(O);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(O,Z=0,ht=0){K=O,B=Z,G=ht;let at=null,rt=!1,Ot=!1;if(O){let Bt=Qt.get(O);if(Bt.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(nt.FRAMEBUFFER,Bt.__webglFramebuffer),st.copy(O.viewport),ft.copy(O.scissor),tt=O.scissorTest,kt.viewport(st),kt.scissor(ft),kt.setScissorTest(tt),W=-1;return}else if(Bt.__webglFramebuffer===void 0)he.setupRenderTarget(O);else if(Bt.__hasExternalTextures)he.rebindTextures(O,Qt.get(O.texture).__webglTexture,Qt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ae=O.depthTexture;if(Bt.__boundDepthTexture!==ae){if(ae!==null&&Qt.has(ae)&&(O.width!==ae.image.width||O.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(O)}}let Wt=O.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let Gt=Qt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Gt[Z])?at=Gt[Z][ht]:at=Gt[Z],rt=!0):O.samples>0&&he.useMultisampledRTT(O)===!1?at=Qt.get(O).__webglMultisampledFramebuffer:Array.isArray(Gt)?at=Gt[ht]:at=Gt,st.copy(O.viewport),ft.copy(O.scissor),tt=O.scissorTest}else st.copy(Pt).multiplyScalar(wt).floor(),ft.copy(ie).multiplyScalar(wt).floor(),tt=Ee;if(ht!==0&&(at=S),kt.bindFramebuffer(nt.FRAMEBUFFER,at)&&kt.drawBuffers(O,at),kt.viewport(st),kt.scissor(ft),kt.setScissorTest(tt),rt){let Bt=Qt.get(O.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,ht)}else if(Ot){let Bt=Z;for(let Wt=0;Wt<O.textures.length;Wt++){let Gt=Qt.get(O.textures[Wt]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+Wt,Gt.__webglTexture,ht,Bt)}}else if(O!==null&&ht!==0){let Bt=Qt.get(O.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Bt.__webglTexture,ht)}W=-1};function or(O){let Z=Qt.get(O);return(Z.__readFormat!==O.format||Z.__readType!==O.type)&&(Z.__readFormat=O.format,Z.__readType=O.type,Z.__formatReadable=Ve.textureFormatReadable(O.format),Z.__typeReadable=Ve.textureTypeReadable(O.type)),Z}this.readRenderTargetPixels=function(O,Z,ht,at,rt,Ot,Ht,Bt=0){if(!(O&&O.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Qt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){kt.bindFramebuffer(nt.FRAMEBUFFER,Wt);try{let Gt=O.textures[Bt],ae=Gt.format,fe=Gt.type;O.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Bt);let Yt=or(Gt);if(Yt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=O.width-at&&ht>=0&&ht<=O.height-rt&&nt.readPixels(Z,ht,at,rt,Rt.convert(ae),Rt.convert(fe),Ot)}finally{let Gt=K!==null?Qt.get(K).__webglFramebuffer:null;kt.bindFramebuffer(nt.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(O,Z,ht,at,rt,Ot,Ht,Bt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Qt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(Z>=0&&Z<=O.width-at&&ht>=0&&ht<=O.height-rt){kt.bindFramebuffer(nt.FRAMEBUFFER,Wt);let Gt=O.textures[Bt],ae=Gt.format,fe=Gt.type;O.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Bt);let Yt=or(Gt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,be),nt.bufferData(nt.PIXEL_PACK_BUFFER,Ot.byteLength,nt.STREAM_READ),nt.readPixels(Z,ht,at,rt,Rt.convert(ae),Rt.convert(fe),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);let Jt=K!==null?Qt.get(K).__webglFramebuffer:null;kt.bindFramebuffer(nt.FRAMEBUFFER,Jt);let Ie=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await Sd(nt,Ie,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,be),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,Ot),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(be),nt.deleteSync(Ie),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Z=null,ht=0){let at=Math.pow(2,-ht),rt=Math.floor(O.image.width*at),Ot=Math.floor(O.image.height*at),Ht=Z!==null?Z.x:0,Bt=Z!==null?Z.y:0;he.setTexture2D(O,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,ht,0,0,Ht,Bt,rt,Ot),kt.unbindTexture()},this.copyTextureToTexture=function(O,Z,ht=null,at=null,rt=0,Ot=0){let Ht,Bt,Wt,Gt,ae,fe,Yt,be,Jt,Ie=O.isCompressedTexture?O.mipmaps[Ot]:O.image;if(ht!==null)Ht=ht.max.x-ht.min.x,Bt=ht.max.y-ht.min.y,Wt=ht.isBox3?ht.max.z-ht.min.z:1,Gt=ht.min.x,ae=ht.min.y,fe=ht.isBox3?ht.min.z:0;else{let _e=Math.pow(2,-rt);Ht=Math.floor(Ie.width*_e),Bt=Math.floor(Ie.height*_e),O.isDataArrayTexture?Wt=Ie.depth:O.isData3DTexture?Wt=Math.floor(Ie.depth*_e):Wt=1,Gt=0,ae=0,fe=0}at!==null?(Yt=at.x,be=at.y,Jt=at.z):(Yt=0,be=0,Jt=0);let Fe=Rt.convert(Z.format),je=Rt.convert(Z.type),Kt;Z.isData3DTexture?(he.setTexture3D(Z,0),Kt=nt.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(he.setTexture2DArray(Z,0),Kt=nt.TEXTURE_2D_ARRAY):(he.setTexture2D(Z,0),Kt=nt.TEXTURE_2D),kt.activeTexture(nt.TEXTURE0),kt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,Z.flipY),kt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),kt.pixelStorei(nt.UNPACK_ALIGNMENT,Z.unpackAlignment);let Mn=kt.getParameter(nt.UNPACK_ROW_LENGTH),Te=kt.getParameter(nt.UNPACK_IMAGE_HEIGHT),wi=kt.getParameter(nt.UNPACK_SKIP_PIXELS),nn=kt.getParameter(nt.UNPACK_SKIP_ROWS),ar=kt.getParameter(nt.UNPACK_SKIP_IMAGES);kt.pixelStorei(nt.UNPACK_ROW_LENGTH,Ie.width),kt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Ie.height),kt.pixelStorei(nt.UNPACK_SKIP_PIXELS,Gt),kt.pixelStorei(nt.UNPACK_SKIP_ROWS,ae),kt.pixelStorei(nt.UNPACK_SKIP_IMAGES,fe);let Ti=O.isDataArrayTexture||O.isData3DTexture,Bi=Z.isDataArrayTexture||Z.isData3DTexture;if(O.isDepthTexture){let _e=Qt.get(O),pn=Qt.get(Z),kn=Qt.get(_e.__renderTarget),Ke=Qt.get(pn.__renderTarget);kt.bindFramebuffer(nt.READ_FRAMEBUFFER,kn.__webglFramebuffer),kt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let un=0;un<Wt;un++)Ti&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Qt.get(O).__webglTexture,rt,fe+un),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Qt.get(Z).__webglTexture,Ot,Jt+un)),nt.blitFramebuffer(Gt,ae,Gt+Ht,ae+Bt,Yt,be,Yt+Ht,be+Bt,nt.DEPTH_BUFFER_BIT,nt.NEAREST);kt.bindFramebuffer(nt.READ_FRAMEBUFFER,null),kt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(rt!==0||O.isRenderTargetTexture||Qt.has(O)){let _e=Qt.get(O),pn=Qt.get(Z);kt.bindFramebuffer(nt.READ_FRAMEBUFFER,M),kt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,I);for(let kn=0;kn<Wt;kn++)Ti?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,_e.__webglTexture,rt,fe+kn):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,_e.__webglTexture,rt),Bi?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,pn.__webglTexture,Ot,Jt+kn):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,pn.__webglTexture,Ot),rt!==0?nt.blitFramebuffer(Gt,ae,Gt+Ht,ae+Bt,Yt,be,Yt+Ht,be+Bt,nt.COLOR_BUFFER_BIT,nt.NEAREST):Bi?nt.copyTexSubImage3D(Kt,Ot,Yt,be,Jt+kn,Gt,ae,Ht,Bt):nt.copyTexSubImage2D(Kt,Ot,Yt,be,Gt,ae,Ht,Bt);kt.bindFramebuffer(nt.READ_FRAMEBUFFER,null),kt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else Bi?O.isDataTexture||O.isData3DTexture?nt.texSubImage3D(Kt,Ot,Yt,be,Jt,Ht,Bt,Wt,Fe,je,Ie.data):Z.isCompressedArrayTexture?nt.compressedTexSubImage3D(Kt,Ot,Yt,be,Jt,Ht,Bt,Wt,Fe,Ie.data):nt.texSubImage3D(Kt,Ot,Yt,be,Jt,Ht,Bt,Wt,Fe,je,Ie):O.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,Ot,Yt,be,Ht,Bt,Fe,je,Ie.data):O.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,Ot,Yt,be,Ie.width,Ie.height,Fe,Ie.data):nt.texSubImage2D(nt.TEXTURE_2D,Ot,Yt,be,Ht,Bt,Fe,je,Ie);kt.pixelStorei(nt.UNPACK_ROW_LENGTH,Mn),kt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Te),kt.pixelStorei(nt.UNPACK_SKIP_PIXELS,wi),kt.pixelStorei(nt.UNPACK_SKIP_ROWS,nn),kt.pixelStorei(nt.UNPACK_SKIP_IMAGES,ar),Ot===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&nt.generateMipmap(Kt),kt.unbindTexture()},this.initRenderTarget=function(O){Qt.get(O).__webglFramebuffer===void 0&&he.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?he.setTextureCube(O,0):O.isData3DTexture?he.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?he.setTexture2DArray(O,0):he.setTexture2D(O,0),kt.unbindTexture()},this.resetState=function(){B=0,G=0,K=null,kt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Eu=`precision highp float;in vec2 vU;out vec4 o;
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
}`,wl=`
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
}`;var Yo=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var Be=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
`,Ko=`#define TOWNS
${Be}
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
#ifdef ROTOR
 #if defined(WHEEL) || defined(COG)
 float w=uT*ROTOR+iA.w*40.;
 #else
 float w=(uT+uGo)*ROTOR+iA.w*40.;          /* uGo: how far the wind of the hour has turned them more or less than usual */
 #endif
 if(vG>.5)w=0.;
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
}`,lp=`${Be}
${wl}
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
}`,hp=`${Be}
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
 else if(act==8){float r=.5+.5*sin(f*.67+d);leg=.10*d;lean=.08+.21*r;arm=.28+.38*r;elb=1.04-.67*r;}
 if(l>0&&l<3){q.yz=fwd(q.yz,uJ.zw,elb*w2);n.yz=fwd(n.yz,vec2(0.),elb*w2);q.yz=fwd(q.yz,uJ.xy,arm*w1);n.yz=fwd(n.yz,vec2(0.),arm*w1);}
 else if(l>2){q.yz=fwd(q.yz,uK.zw,knee*w2);n.yz=fwd(n.yz,vec2(0.),knee*w2);q.yz=fwd(q.yz,uK.xy,leg*w1);n.yz=fwd(n.yz,vec2(0.),leg*w1);}
 q.yz=fwd(q.yz,uK.xy,lean*w0);n.yz=fwd(n.yz,vec2(0.),lean*w0);
 vec2 a=iR.xy;vP=vec3(iP.xy+iP.w*(-q.y*a+q.x*vec2(-a.y,a.x)),iP.z+iP.w*(q.z+4.96+hop));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);
 vec3 k=aC.rgb*aC.rgb*1.25;vC=aC.a>.5?k*iA.rgb*iA.rgb*1.61:k;vL=uLight[int(iA.w+.5)];vG=0.;gl_Position=uVP*vec4(vP,1.);
}`,up=`${Be}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
void main(){
 vRest=uL.xyz+position*uL.w;vec4 q=vec4(vRest,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Cu=`${Be}
${wl}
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
}`,fp=Cu,Ru="precision highp float;out vec4 o;void main(){o=vec4(1.);}",dp=`precision highp float;
flat in float vG;in float vCut;out vec4 o;
void main(){
 if(vG>.5&&(vCut>0.||vCut<=-90.))discard;
 o=vec4(1.);
}`,$o=`${Be}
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
 gl_Position=uVP*vec4(vP,1.);}`,Pu=`${Be}
${wl}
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
}`,pp=`${Be}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,mp=`${Be}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
uniform sampler2D uMirror;uniform mat4 uMirrorVP;uniform float uMirrorAmount;uniform vec3 uRight;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${Yo.length}]=vec4[${Yo.length}](${Yo.map(i=>`vec4(${i.map(t=>t.toFixed(1))})`)});
float drawn(vec2 q,float px){float a=0.;for(int i=0;i<${Yo.length};i++){vec4 k=INKS[i];vec2 u=(q-k.xy)/k.z;if(max(abs(u.x),abs(u.y))<1.)a=textureLod(uOldT,vec2((abs(k.w)-.5+.5*u.x*sign(k.w))/4.,.5-.5*u.y),max(0.,log2(px*180./k.z)-.35)).r;}return min(1.,a*1.3);}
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
}`,gp=`${Be}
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
}`,xp=`${Be}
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
}`,vp=`#define TOWNS
${Be}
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
}`,yp=`${Be}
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
}`,_p=`#define TOWNS
${Be}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Mp=`${Be}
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
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,Sp=`${Be}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,bp=`${Be}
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
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,wp=`${Be}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Tp=`${Be}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,Ap=`${Be}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Ep=`${Be}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,Cp=`#define TOWNS
${Be}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,Rp=`${Be}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,Pp=`${Be}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,Ip=`${Be}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,Lp=`${Be}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,Np=`${Be}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,Dp=`#define TOWNS
${Be}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out vec4 vL;void main(){vU=position.xy;int w=int(iS.w+.5),c=w>99?(w-100)/20:-1,t=c<0?w:(w-100)%20;vec3 sw=swell(iS.xy,t);vec2 lf=lift(iS.xy,sw.xy,t);
 /* above a town the shine of its windows at night; above a plasma plant that of its flame, by day too */
 vL=c<0?vec4(vec3(1.,.60,.26)*uLight[t]*uMix*(1.+.9*uFar)*.23,2.6*(1.+.8*uFar)):vec4((c==0?vec3(1.,.62,.32):c==1?vec3(1.,.28,.70):vec3(.28,.50,1.))*mix(.34,.62,uMix)*(1.+.08*sin(uT*17.+iS.x*7.)+.06*sin(uT*29.+iS.y*5.))*(1.+.7*uFar),1.25*(1.+3.4*uFar));
 vL.rgb*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*vL.w;gl_Position=uVP*vec4(p,1.);if(vL.r+vL.b<.003)gl_Position=vec4(2.,2.,2.,1.);}`,Up="precision highp float;in vec2 vU;flat in vec4 vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vL.rgb*d*d,0.);}",Fp=`${Be}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Iu="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Op=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,Bp=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,kp="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",zp="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",Vp="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",Gp=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;function qp(i,t){let e=!(i[4]&1),n=t.age>=4;return{narrow:e,modern:n,x:e?.61:n?.33:-.08,y:-.39,s:e?.76:n?.87:1}}function Xp(i,t){let e=i.a/1e3,n=Math.cos(e),s=Math.sin(e);return(r,o)=>[t[0]/100+r*n-o*s,t[1]/100+r*s+o*n,t[2]/100]}var Tl=[[.79,.16,.09],[.11,.4,.39],[.21,.35,.6],[.86,.42,.12]],Wp=[1,1,1];function Yp(i,t,e,n,s,r,o,c,l){let{narrow:h,modern:u,x,y:p,s:g}=qp(t,e),y=Xp(i,t),d=i.a/1e3,f=0;function a(v,_,E,C,w,m=0,A=Wp){o(r+v,_,...y(E,C),w,d+m,A,Wp,s,c(t[5],85+f++))}if(u&&a("m","statue",h?.18:-.7,h?-.94:-.39,h?.62:1.1,-d),a(u?"fair":"m","market",x,p,g,0,Tl[(s+(u?1:0))%Tl.length]),h)n>4&&a("y0","bike",.58,-.97,.5,0,Tl[0]);else if(a("bench","parkseat",-.99,-.42,.8,Math.PI/2),a("t0","tree1",-1.02,-.94,1.31),u||a("t1","tree1",.81,-.44,1.49),n>5&&a("x","fir",-.98,.02,.87),n>4)for(let v=0;v<(l?2:4);v++)a("y"+v,v%2?"bikeb":"bike",-.64+v*.16,-.95,.49,-Math.PI/2+c(s,v)*.19,Tl[v]);a("t2","tree1",.98,-.99,1.14),e.age>0&&a("light","lantern",1.046,.03,.94),!l&&!h&&a("bed","flowers",-.47,.054,1)}function Kp(i,t,e,n){let{x:s,y:r,s:o}=qp(t,e),c=Xp(i,t),l=[];function h(u,x,p,g){let y=c(s+o*u,r+o*x);y[2]+=.047,l.push({at:[...y,i.a/1e3+p],job:g,scale:o})}return h(-.19,.233,-1.47,"serve"),h(-.12,-.29,1.71,"buy"),n||(h(.25,.213,-1.78,"serve"),h(.32,-.32,1.96,"buy")),l}function $p({make:i,decorate:t,box:e,rod:n,tube:s,round:r,face:o}){i("market",()=>{for(let p of[-.54,.54]){for(let g of[-.115,.384])e(p-.018,p+.018,g-.018,g+.018,0,.68,35),n([p,g,.51],[p*.67,g,.67],.012,20);n([p,-.21,.65],[p,.13,.785],.018,35),n([p,.13,.785],[p,.47,.65],.018,35)}for(let p of[-.115,.384])e(-.58,.58,p-.018,p+.018,.659,.685,20);for(let p=0;p<11;p++){let g=(p-5.5)*.117,y=g+.117,d=p%2?0:9;for(let f of[-1,1]){let a=.13+f*.35,v=f<0?g:y,_=f<0?y:g,E=[[v,a,.645],[_,a,.645],[_,.13,.79],[v,.13,.79]];o(E,33,d,255),o(E.reverse(),33,d,175),o([[v,a,.59],[_,a,.59],[_,a,.645],[v,a,.645]],33,d),o([[v,a,.59],[(v+_)/2,a,.565],[(v+_)/2,a,.565],[_,a,.59]],33,d)}}e(-.542,.542,-.101,.097,.012,.217,35),e(-.59,.59,-.119,.12,.207,.23,20);for(let p=0;p<4;p++)e(-.524,.524,-.111,-.098,.041+p*.041,.076+p*.041,p%2?20:21);for(let p of[-.48,0,.48])e(p-.015,p+.015,-.118,-.105,.015,.207,35);for(let[p,g]of[[-.411,27],[-.16,28],[.09,37]]){e(p-.115,p+.115,-.09,.088,.23,.252,19);for(let y of[-.09,.09])e(p-.117,p+.117,y-.007,y+.007,.228,.275,21);for(let y of[-.118,.118])e(p+y-.007,p+y+.007,-.094,.094,.23,.275,20);for(let y of[-.072,0,.072])for(let d of[-.039,.039])r([[.026,.251,g],[.037,.277,g],[.021,.302,g],[0,.306,g]],{x:p+y,y:d,n:6})}e(.3,.46,-.086,.072,.23,.26,34),e(.34,.42,-.038,.027,.26,.312,50),r([[.054,.3,34],[.108,.344,50],[.091,.348,50],[0,.316,34]],{x:.38,n:12}),n([-.38,.114,.76],[-.38,.114,.626],.006,34),r([[.011,.54,47],[.043,.568,47],[.034,.619,34],[.088,.619,34],[.024,.654,34]],{x:-.38,y:.114,k:[13,13,0,0],n:8})}),i("flowers",()=>{e(-.276,.276,-.086,.086,.01,.095,53);for(let p of[-.088,.088])e(-.285,.285,p-.009,p+.009,.092,.121,2);for(let p=0;p<7;p++){let g=(p-3)*.07,y=Math.sin(p*7)*.036,d=.17+.037*Math.cos(p*3);r([[.022,.088,39],[.061,.132,37],[.024,d,37],[.045,d+.008,p%2?27:28],[0,d+.042,0]],{x:g,y,n:5})}});for(let[p,g]of[["row2",-.333],["row3",-.353]])t(p,()=>{for(let y of[-1,1]){let d=y*.355;e(d-.187,d+.187,g-.017,g+.008,.037,.223,33),e(d-.167,d+.167,g-.026,g-.009,.055,.209,25,13),e(d-.009,d+.009,g-.037,g-.022,.049,.218,34),e(d-.187,d+.187,g-.046,g,.038,.058,35);for(let f=0;f<7;f++){let a=d+(f-3.5)*.057,v=a+.057,_=f%2?33:p==="row2"?31:27;o([[a,g-.094,.233],[v,g-.094,.233],[v,g,.296],[a,g,.296]],_),o([[a,g-.094,.203],[v,g-.094,.203],[v,g-.094,.233],[a,g-.094,.233]],_)}n([d-.168,g,.17],[d-.168,g-.089,.228],.007,34),n([d+.168,g,.17],[d+.168,g-.089,.228],.007,34)}});t("office",()=>{for(let p of[-.43,-.23,0,.23,.43])e(p-.011,p+.011,-.417,-.387,.04,2.095,12);e(-.51,.21,-.596,-.4,.344,.375,17);for(let p of[-.482,.182])n([p,-.583,0],[p,-.583,.35],.014,23);for(let p of[-.11,.11])e(p-.249,p-.051,-.562,-.545,.012,.301,32),e(p-.235,p-.065,-.569,-.556,.038,.279,25,13);for(let p=0;p<2;p++){let g=.22+p*.13;e(g-.054,g+.054,.12,.289,2.13,2.213,11);for(let y=0;y<4;y++)e(g-.041,g+.041,.132+.035*y,.15+.035*y,2.212,2.226,17)}}),t("church2",()=>{for(let p of[-1,1]){for(let d of[-.72,-1.05])n([d,.41*p,1.48],[-.884,0,3.23],.012,39,5,.004);let g=(d,f,a)=>s(1,[-.885,p*(.353+d)-.009,.633],f,f,.018,a,{n:16});g(0,.204,50),g(.018,.178,26);let y=p*.386;n([-.885,y,.633],[-.799,y,.691],.012,33),n([-.885,y,.633],[-.974,y,.742],.01,33);for(let d=0;d<12;d++){let f=d*Math.PI/6,a=v=>[-.885+v*Math.cos(f),y,.633+v*Math.sin(f)];n(a(.145),a(.167),.008,50,4)}for(let d=0;d<5;d++){let f=-.38+d*.341,a=.396*p;e(f-.074,f+.074,a-.011,a+.011,.136,.383,25,13);let v=f-p*.074,_=f+p*.074;o([[_,a,.383],[v,a,.383],[f,a,.47],[f,a,.47]],25,13),e(f-.009,f+.009,a-.017,a+.017,.136,.449,33),e(f-.1,f+.1,a-.031,a+.031,.103,.139,53);for(let E of[v,_])n([E,a,.383],[f,a,.47],.011,33)}}e(-1.245,-1.216,-.149,.149,.01,.4,53),e(-1.258,-1.244,-.116,.116,.01,.378,35),e(-1.268,-1.254,-.01,.01,.01,.378,46)}),t("house1",()=>{e(-.068,.068,-.322,-.297,.338,.469,25,13),e(-.007,.007,-.33,-.321,.331,.478,33),e(-.087,.087,-.337,-.3,.314,.341,33),e(-.088,.088,-.312,-.286,.006,.219,33),e(-.071,.071,-.317,-.311,.008,.205,39),e(-.11,.11,-.374,-.295,.002,.033,53);for(let p of[-.39,.39])n([p,-.311,.017],[p,-.311,.255],.014,17);n([-.48,-.359,.223],[.48,-.359,.223],.014,17)})}function Zp({make:i,decorate:t,box:e,tube:n,rod:s,face:r}){let x=(d,f,a,v,_)=>{let E=a>0?f:d,C=a>0?d:f;r([[E,a,v],[C,a,v],[C,a,v+_],[E,a,v+_]],32,17)},p=(d,f,a,v,_)=>{for(let E of[-1,1]){let C=E<0?d:f,w=E*a;r([[C,-w,v],[C,w,v],[C,w,v+_],[C,-w,v+_]],32,17),x(d,f,w,v,_);for(let m of[-.65,-.22,.22,.65])s([C,w*m,v],[C,w*m,v+_],.005,45,4)}},g=(d,f)=>{s([d,0,f],[d,0,f+.2],.011,11,6,.007),s([d,-.087,f+.11],[d,.087,f+.11],.012,45),e(d-.012,d+.012,-.012,.012,f+.19,f+.21,47,13)},y=(d,f,a)=>{for(let v of[-1,1])s([d,0,f],[d+.08,a*v,.17],.004,10,4),s([d,0,f],[d-.08,a*v,.17],.004,10,4)};t("sailship",()=>{y(-.24,.965,.16),y(.26,.99,.16);for(let[d,f]of[[-.24,1],[.26,1.12]]){for(let[a,v]of[[.56,.258],[.86,.2]])s([d+.068,-v,a],[d+.068,v,a],.008,19);e(d-.125,d,-.005,.005,f-.073,f-.018,27)}s([-.65,0,.135],[-.24,0,.96],.005,19),s([-.24,0,.96],[.26,0,1.07],.005,19),s([.26,0,1.07],[.92,0,.3],.005,19),e(-.56,-.34,-.095,.095,.12,.195,19,0,.015),e(-.57,-.33,-.1,.1,.195,.211,2)}),t("steamship",()=>{y(-.62,.8,.14),y(.6,.8,.14),s([-.62,0,.85],[.6,0,.85],.004,10),p(.097,.283,.103,.37,.045);for(let d of[-1,1])for(let f=-.35;f<.3;f+=.108)n(1,[f,d*.132-.004,.25],.022,.022,.008,10,{n:6,cap:47});n(2,[-.048,0,.8],.05,.05,.009,34)}),t("ferry",()=>{p(.117,.283,.143,.511,.048),p(-.363,.303,.173,.389,.053),g(.185,.58);for(let d of[-1,1]){let f=d*.202;for(let a=0;a<9;a++){let v=-.587+.121*a;x(v,v+.093,f,.262,.048)}s([-.38,f,.344],[-.16,f,.344],.034,29,7),s([.025,f,.344],[.245,f,.344],.034,29,7)}e(-.242,-.098,-.062,.062,.64,.675,10)});for(let d of[!1,!0])t(d?"greenship":"cargo",()=>{p(-1.243,-.897,.253,.63,.039),g(-.95,.68);for(let f of[-1,1]){let a=.224*f;s([-1.18,a,.43],[-.94,a,.43],.015,11);for(let v of[.33,.51])for(let _ of[-1.15,-1.05,-.95])x(_-.028,_+.028,a,v,.035);n(0,[-1.16,a,.395],.034,.034,.186,29,{n:7}),e(-.98,-.946,.24*f-.015,.24*f+.015,.68,.709,f===1?27:31)}if(s([1.13,0,.211],[1.13,0,.478],.012,11,6,.007),s([1.13,-.085,.414],[1.13,.085,.414],.009,45),d)for(let f of[-.6,.95])for(let a of[.23,.93])n(2,[f,0,a],.073,.073,.043,31,{n:12,cap:-1});else n(2,[-1.06,0,.819],.056,.056,.02,10,{n:10})});i("trolley",()=>{e(-.302,.302,-.058,.058,0,.052,28),e(-.213,-.12,-.05,.05,-.107,.001,32,17),e(-.221,-.112,-.055,.055,-.126,-.103,45);for(let d of[-.284,.284])e(d-.02,d+.02,-.025,.025,-.027,0,47,13)}),i("hoistCable",()=>s([0,0,0],[0,0,1],.005,10,4)),i("liftBox",()=>{e(-.118,.118,-.068,.068,0,.11,0,9,.001);for(let d of[-1,1])for(let f=0;f<7;f++){let a=-.099+.033*f;s([a,.068*d,.007],[a,.068*d,.102],.0028,0,4,.0028,9)}e(-.107,.107,-.051,.051,.11,.14,28);for(let d of[-.084,.084])e(d-.013,d+.013,-.064,.064,.11,.145,10)})}function qr(i,t,e,n){return i==="car"?t<11?"oldcar":t>=13&&n<.42?"estate":"saloon":i!=="lorry"||t<12?i:(e?.ammonia||e?.efuel)&&n<.75?"tankTruck":e?.sea?.length&&n<.75?"towerTruck":n<.18?"tankTruck":"boxTruck"}function Jp({make:i,box:t,tube:e,rod:n,face:s}){let g=(f,a,v,_,E,C,w=0)=>{let m=a-Math.sign(f)*v/2,A=2*a-m;s([[f,m,_],[f,A,_],[f,A,_+E],[f,m,_+E]],C,w)},y=(f,a,v)=>{for(let _ of[-1,1]){let E=_*v;e(1,[f,E-.008,a],a,a,.016,34,{n:10}),e(1,[f,E+_*.009-.0015,a],a*.55,a*.55,.003,11,{n:7})}},d=(f,a)=>{for(let v of[-1,1])g(f,v*.032,.018,a,.009,47,13),g(-f,v*.032,.019,a,.011,27);g(-f,0,.026,a-.006,.008,45)};for(let f of[!1,!0])i(f?"estate":"saloon",()=>{t(-.108,.108,-.043,.043,.018,.026,34),t(-.11,.11,-.046,.046,.026,.049,0,9,.003),t(-.107,.107,-.043,.043,.049,.056,0,9,.006);let a=f?-.102:-.085,v=f?-.092:-.05,_=f?.087:.081;s([[a,.037,.056],[a,-.037,.056],[v,-.032,_],[v,.032,_]],32,17),s([[.063,-.037,.056],[.063,.037,.056],[.029,.032,_],[.029,-.032,_]],32,17);for(let E of[-1,1]){let C=[[a,.037*E,.056],[.063,.037*E,.056],[.029,.032*E,_],[v,.032*E,_]];s(E<0?C:C.reverse(),32,17);for(let[w,m]of[[a,v],[-.011,-.011],[.063,.029]])n([w,.037*E,.055],[m,.032*E,_],.0026,0,5,.0026,9);f&&n([v,.024*E,_+.006],[.024,.024*E,_+.006],.002,11),t(.037,.048,E*.042-.006,E*.042+.006,.055,.062,34,0,.001)}t(v-.003,.032,-.034,.034,_,_+.006,0,9,.003);for(let E of[-.068,.068])y(E,.02,.041);g(.1105,0,.037,.029,.01,34),d(.1105,.036)});for(let f of["boxTruck","tankTruck","towerTruck"])i(f,()=>{t(-.196,.196,-.041,.041,.028,.052,34);for(let a of[-.15,-.087,.147])y(a,.029,.046);t(.101,.199,-.05,.05,.044,.086,0,9,.003),t(.103,.196,-.046,.046,.086,.121,32,17,.005),t(.1,.193,-.046,.046,.121,.133,0,9,.006),t(.099,.124,-.046,.046,.084,.123,0,9,.003);for(let a of[-1,1])n([.197,.046*a,.083],[.191,.042*a,.122],.004,0,4,.004,9),t(.173,.186,.05*a-.006,.05*a+.006,.092,.11,34);if(g(.2,0,.055,.062,.019,34),g(.201,0,.053,.07,.003,11),t(-.2,.2,-.048,.048,.035,.045,11),d(.201,.047),t(-.198,.083,-.051,.051,.056,.066,11),f==="tankTruck"){e(0,[-.174,0,.11],.047,.047,.232,45,{n:14,cap:-1});for(let a of[-1,1]){let v=a<0?-.174:.058;n([v,0,.11],[v+a*.018,0,.11],.047,45,14,.033),e(0,[v+a*.018-.002,0,.11],.033,.033,.004,45,{n:14});let _=-.058+.085*a;e(0,[_-.008,0,.11],.048,.048,.016,31,{n:14,cap:-1}),e(2,[_,0,.156],.013,.013,.008,11,{n:8}),n([-.172,a*.046,.075],[.061,a*.046,.075],.004,11)}t(-.173,.063,-.01,.01,.155,.16,11)}else if(f==="towerTruck"){e(0,[-.197,0,.112],.046,.042,.28,45,{n:14,cap:-1});for(let a of[-.153,.038])t(a-.011,a+.011,-.052,.052,.065,.09,28),e(0,[a-.005,0,.112],.047,.047,.01,29,{n:14,cap:-1})}else{t(-.198,.081,-.051,.051,.066,.16,49,0,.001);for(let a of[-1,1]){for(let v=-.187;v<.08;v+=.026)n([v,.051*a,.067],[v,.051*a,.157],.002,25,4);g(-.199,a*.024,.042,.072,.082,43),g(-.2,a*.013,.0035,.073,.08,11)}}})}var Nu=1.04,Gn=[1,1,1],t_=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],jp=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Qp=[[.71,.33,.24],[.36,.4,.44]];function t0(i){let{make:t,box:e,round:n,tube:s,rod:r,quad:o,face:c}=i;Zp(i);let l=34,h=19,u=20,x=28,p=31,g=11,y=45,d=()=>{e(-.52,.52,0,1.04,-.72,.03,53,0,0,95),o([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};t("kai",()=>{d(),e(-.52,.52,-.016,.085,-.06,.052,8),e(-.52,.52,.092,.108,.034,.0375,x,0,0,235);for(let f of[.17,.68])e(-.52,.52,f-.028,f+.028,.034,.0365,10,0,0,230),e(-.52,.52,f-.009,f+.009,.036,.046,g,0,0,235);for(let f of[-.36,-.02,.32])s(1,[f,-.062,-.15],.082,.082,.046,l,{n:9}),s(1,[f,-.066,-.15],.036,.036,.004,53,{n:7});for(let f of[-.26,.26])r([f,.035,.05],[f,.035,.105],.026,l,7),r([f,.035,.105],[f,.035,.122],.038,l,7,.034);e(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),t("apron",()=>{d(),e(-.004,.004,0,1.04,.034,.0352,9,0,0,225),e(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),t("coalheap",()=>{for(let[f,a,v,_]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])n([[v,0,l],[v*.86,_*.24,l],[v*.55,_*.62,l],[v*.24,_*.92,l],[0,_,l]],{x:f,y:a,n:7,sy:.92});e(-.6,.6,.33,.365,0,.13,h);for(let f of[-.6,.565])e(f,f+.035,-.3,.365,0,.13,h)}),t("goods",()=>{for(let[f,a,v,_]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])e(f-_/2,f+_/2,a-_/2,a+_/2,v,v+_,u+(v?1:0),0,.004);for(let[f,a]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])n([[.058,0,h],[.07,.075,u],[.07,.085,l],[.058,.16,h],[0,.16,u]],{x:f,y:a,n:9});for(let[f,a,v]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])n([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:f,y:a,z:v,n:8,sx:1.15,sy:.8})}),t("greentanks",()=>{for(let[f,a,v]of[[-.36,.1,.3],[.32,.14,.26]])n([[v*1.12,0,8],[v*1.12,.04,8],[v,.04,y],[v,.3,y],[v,.3,p],[v,.37,p],[v,.37,y],[v*.86,.47,y],[v*.5,.55,y],[0,.58,y]],{x:f,y:a,n:18}),r([f,a,.57],[f,a,.64],.014,g,5);for(let f of[-.24,-.3]){s(0,[-.55,f,.07],.02,.02,1.1,f<-.27?g:p,{n:7});for(let a of[-.4,0,.4])e(a-.012,a+.012,f-.012,f+.012,0,.06,10)}r([-.36,-.2,.07],[-.36,-.24,.07],.02,p,6),r([.32,-.13,.07],[.32,-.24,.07],.02,p,6)}),t("windparts",()=>{for(let[f,a]of[[-.24,.14],[-.09,.14],[.06,.14]])r([-.8,f,a],[-.62,f,a],.034,0,8,.04),r([-.62,f,a],[.2,f,a+.012],.04,0,8,.026),r([.2,f,a+.012],[.82,f,a+.03],.026,0,8,.004);for(let f of[-.66,.1])e(f-.02,f+.02,-.3,.12,0,.105,x);for(let f of[-.44,.3]){s(0,[f-.3,.3,.115],.115,.11,.6,y,{n:14,cap:10});for(let a of[-.2,.2])e(f+a-.02,f+a+.02,.2,.4,0,.03,x)}}),t("motorship",()=>{let f=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],a=[.1,.17,.215,.225,.225,.18,.095,.006],v=_=>.155+.075*Math.max(0,(_-.35)/.77)**2+.03*Math.max(0,(-_-.6)/.5)**2;for(let _=0;_<f.length-1;_++){let[E,C]=[f[_],f[_+1]],[w,m]=[a[_],a[_+1]],A=v(E),N=v(C);for(let[T,R,P,S,M]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let I=R===1,B=I?A:R,G=I?N:R,K=$=>$*P,W=$=>$*S;c([[E,-K(w),T],[C,-K(m),T],[C,-W(m),G],[E,-W(w),B]],M),c([[C,K(m),T],[E,K(w),T],[E,W(w),B],[C,W(m),G]],M)}c([[E,-w,A-.022],[C,-m,N-.022],[C,m,N-.022],[E,w,A-.022]],u)}c([[f[0],a[0]*.86,-.15],[f[0],-a[0]*.86,-.15],[f[0],-a[0],v(f[0])],[f[0],a[0],v(f[0])]],26),e(-.24,.2,-.185,.185,.13,.25,0),e(-.2,.16,-.165,.165,.25,.35,0),e(0,.15,-.2,.2,.35,.43,0),e(.151,.154,-.17,.17,.375,.41,10);for(let _ of[-.187,.187])e(-.2,.16,_-.001,_+.001,.175,.2,10);n([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[_,E]of[[-.62,1],[.52,-1]]){for(let C of[-.17,.17])e(_+C-.115,_+C+.115,-.105,.105,.12,.175,h),e(_+C-.1,_+C+.1,-.09,.09,.175,.188,2);r([_,0,.12],[_,0,.72],.016,7,6,.01),r([_,-.09,.6],[_,.09,.6],.008,7,5);for(let C of[-.3,.3])for(let w of[-.05,.05])r([_+Math.sign(C)*.02,w*.6,.24],[_+C,w*1.5,.52],.008,7,5,.006)}for(let _ of[-.17,.17])n([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:_,z:.355,n:8,sx:1.9,sy:.8})}),t("floodlight",()=>{r([0,0,0],[0,0,1.02],.018,10,6,.012),e(-.13,.13,-.022,.022,1,1.035,10);for(let f of[-.1,0,.1])e(f-.032,f+.032,-.045,-.018,.985,1.045,47,13)})}var Qs=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},Al=i=>i.L*Nu/2,El=.58,js=i=>i.L>5,Cl=i=>js(i)?[i.w*Al(i)/2,-i.w*Al(i)/2]:[0],e0=i=>Qs(i,Cl(i)[0],-El),Zo=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo",n0=(i,t,e,n)=>{let s=Zo(t.t,n(e*997,3*t.t),t.green);return Cl(i)[1]+(n(e*997,4)<.5?1:-1)*(s==="greenship"?.22:-.18)},Lu=i=>i<=0?0:i>=1?1:i*i*(3-2*i),e_=[[.79,.31,.19],[.24,.46,.7],[.26,.55,.42]];function i0(i,t,e,n,s,r,o,c){if(!(t.t<12||n.d>(r?65:95)))for(let l=0;l<i.towns.length;l++){let h=i.towns[l].kai;if(!h||!js(h)||t.areas[l].age<=2||Math.hypot(n.x-h.p[0]/100,n.y-h.p[1]/100)>n.d+10)continue;let u=n0(h,t,l,c),x=h.a/1e3,p=h.p[2]/100+.034,g=s?4:8-Math.abs(8-(e+l*3.71)%16),y=-El+(.425+El)*Lu((g-2.5)/3),d=.4+(p+.46-.4)*Lu((g-.5)/2)-.46*Lu((g-5.5)/2),[f,a]=Qs(h,u,y),v=p+.85*1.2-.05;o("trolley",f,a,v,1,x,Gn,l),o("liftBox",f,a,d,1,x,e_[l%3],l);for(let _ of[-1,1]){let[E,C]=Qs(h,u+_*.084,y);o("hoistCable",E,C,d+.14,v-d-.14,x,Gn,l)}}}function s0(i,t,e,n,s,r,o){let c=i.kai;if(!c)return;let l=e.t,h=c.a/1e3,u=c.p[2]/100,x=Al(c),p=S=>r(n*997,S),g=Cl(c),y=0,d=(S,M,I,B=1,G=0,K=Gn,W=Gn,$=.034)=>{let[st,ft]=Qs(c,M,I);s(`kai${n}.${S}${y++}`,S,st,ft,u+$,B,h+G,K,W,n,p(y))};if(c.j){let[S,M]=c.j;d("jetty",S/100,M/100+.8,1,0,Gn,Gn,-.02);for(let I of[-1,1])if(I<0||!o){let[B,G]=Qs(c,S/100+I*.36,M/100+.55+.3*(I>0));s(`kai${n}.b${I}`,l<8?"sailship":"fishing",B,G,0,l<8?.42:.8,h+Math.PI/2*(I>0?1:-1),Gn,Gn,n,.5)}}if(g.length>1){let[S,M]=Qs(c,g[1],-El);s(`moor${n}`,Zo(l,p(3*l),e.green),S,M,0,1,h+(p(4)<.5?0:Math.PI),Gn,Gn,n,.5)}if(t.age<1){c.s.forEach((S,M)=>{let I=Math.max(1.6,S/100+.22),B=Math.ceil(I/1.6);for(let G=0;G<B;G++)d("jetty",g[M],-.12+.8+(B>1?(I-1.6)*G/(B-1):0),1,0,Gn,Gn,-.02);d("goods",g[M]+.55,S/100+.55,.8)});return}let f=t_[l<5?0:l<11?1:2],a=l>11&&t.age>2;for(let S=0;S<c.L;S++)for(let M=0;M<c.D;M++)d(M?"apron":"kai",-x+(S+.5)*Nu,M*Nu,1,0,f,Gn,0);if(c.g){let[S,M,I,B]=c.g,G=Math.hypot(I-S,B-M)/100,K=Math.max(1,Math.ceil((G+.1)/.5)),W=Math.atan2(B-M,I-S)-Math.PI/2;for(let $=0;$<K;$++){let st=($+0)/K;s(`kai${n}.g${$}`,"apron",(S+(I-S)*st)/100,(M+(B-M)*st)/100,u-.004,.52,W,[.45,.46,.48],Gn,n,.5)}}let v=a?js(c)?[g[0],n0(c,e,n,r)]:[0]:js(c)?[-x*.62,0,x*.62]:[-x*.45,x*.45];a&&c.L>6&&v.push(0);for(let S of v)d(a?"crane2":"crane1",S,.425,a?.85:1.05);let _=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",E=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),C=t.k.sea&&t.k.sea.length&&l>12,w=e.green>0||t.k.efuel||t.k.ammonia,m=[w&&"greentanks",E&&(l<12?"oiltanks":"tanks"),E&&l>11&&c.D>2&&js(c)&&"tanks"].filter(S=>S),A=c.D>2,N=A?1.36:1.48,T=Math.max(2,Math.floor((2*x+.1)/1.25)),R=[...Array(T)].map((S,M)=>-x+(M+.5)*2*x/T),P=[];for(_&&P.push("coalheap"),C&&c.L>3&&P.push("windparts"),_&&!a&&T>4&&P.push("coalheap");P.length<T;)P.push(a?"boxes":"goods");if(A||(P[T-1]="ware",T>2&&m.length&&(P[T-2]=m[0])),R.forEach((S,M)=>{let I=P[(M*2+(M*2>=T&&T%2===0?1:0))%T];I==="ware"?d(I,S,N,.92,0,jp[1],Qp[0]):d(I,S,N,I.endsWith("tanks")?.72:I==="boxes"?.96:I==="windparts"?.72:.94,I==="boxes"&&p(M)<.5?Math.PI:0)}),A){let S=Math.max(2,Math.floor(2*x/1.42));for(let M=0;M<S;M++){let I=-x+(M+.5)*2*x/S,B=S-1-M<S-1?m[S-1-M]:0;B?d(B,I,2.52,.76):d("ware",I,2.5,.96,0,jp[(M+n)%3],Qp[M%2])}}if(l>4)for(let S of js(c)?[-x+.12,0,x-.12]:[-x+.12,x-.12])d("floodlight",S,.9);d(t.ride>1?qr("lorry",l,t.k,p(9)):"cart",R[0]+.62,A?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(p(8)<.5))}function r0(i,t,e,n,s,r){let o=i.kai;if(!o)return[];let c=Al(o),l=Cl(o),h=[],u=o.p[2]/100+(t.age<1?0:.04),x=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],p=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]],g=2,y=8,d=o.D>2?.93:1.04;return(t.age<1?l.map((a,v)=>[a,(o.s[v]??100)/100-.08,g,0]):(js(o)?[[c*.33,.29],[-c*.4,d,y,Math.PI/2],[c*.92,.95],[-c*.9,.3],[-c*.28,.27],[c*.3,1.97]]:[[c*.22,.28],[-c*.86,.3],[c*.84,.94],[-c*.5,d,y,Math.PI/2]]).slice(0,r?4:6)).forEach(([a,v,_,E],C)=>{if(t.age>0&&o.D<3&&v>1.9)return;let[w,m]=Qs(o,a,v),A=E??(C%2?.6:-Math.PI/2)+s(e*71+C,3);h.push({m:x[C%3],at:[w,m,u,o.a/1e3+A],act:_,phase:9*s(e*71+C,4),c:p[(e+C)%4],k:.97+.1*s(C,5)})}),h}function a0({make:i,box:t,round:e,tube:n,rod:s,quad:r,hue:o,U:c}){let _=o("#c8743c"),E=o("#7b5cc4"),C=(P,S)=>{t(-P,P,-S,S,-.45,.012,8,0,0,120),t(-P+.03,P-.03,-S+.03,S-.03,.012,.02,9)},w=(P,S,M,I=6)=>{for(let B=1;B<P.length;B++)s(P[B-1],P[B],S,M,I)},m=(P,S,M,I,B)=>e(Array.from({length:9},(G,K)=>{let W=(K/8-.5)*3.14159;return[Math.cos(W)*I,Math.sin(W)*I,B]}),{x:P,y:S,z:M,n:14}),A=(P,S,M,I,B,G,K)=>{t(P,S,M,I,0,B,G),t(P-.012,S+.012,M-.012,I+.012,B-.13,B-.07,K),t(P-.015,S+.015,M-.015,I+.015,B,B+.03,10);let W=Math.round((S-P)/.2);for(let $=0;$<W;$++){let st=P+($+.5)*(S-P)/W;for(let ft of[M-.004,I+.004])t(st-.05,st+.05,ft-.004,ft+.004,.12,.28,$%3?47:32,$%3?13:0)}for(let $ of[P-.004,S+.004])for(let st of[M+.14,I-.14])t($-.004,$+.004,st-.05,st+.05,.12,.28,47,13)},N=(P,S,M,I,B,G,K=24)=>{for(let W=0;W<K;W+=2){let $=ft=>[Math.cos(ft/K*6.28319),Math.sin(ft/K*6.28319)],st=[$(W),$(W+1),$(W+2)];r([[P,S,M],...st.map(([ft,tt])=>[P+ft*I,S,M+tt*I])],[0,-1],B,G,[245,245,245,245]),st.forEach(([ft,tt],X)=>{c[c.length-6+2*X]=Math.round(ft*64),c[c.length-5+2*X]=Math.round(tt*64)})}},T=(P,S,M,I,B,G,K=20)=>{for(let W=0;W<K;W++){let[$,st]=[W/K*6.28319,(W+1)/K*6.28319],ft=(tt,X)=>[P+X*Math.cos(tt),S,M+X*Math.sin(tt)];r([ft($,I),ft($,B),ft(st,B),ft(st,I)],[0,-1],G,0,[235,235,235,235])}},R=P=>{t(P-.42,P+.42,-.27-.18,-.27+.18,0,.09,8),n(1,[P,-.27-.13,.53],.385+.07,.385+.07,.26,10,{n:20,cap:-1}),T(P,-.27-.13,.53,.385,.385+.07,10),n(1,[P,-.27-.13,.53],.385,.385,.1,34,{n:20,cap:-1}),N(P,-.27-.045,.53,.385,0,20);for(let B of[-1,1])s([P+B*.53,-.27-.1,.53],[P+B*.035,-.27-.1,.53],.02,_,6),t(P+B*.5-.045,P+B*.5+.045,-.27-.11,-.27+.11,.06,.53+.07,10),n(2,[P+B*.22,-.27+.01,.53+.385+.14],.115,.115,.19,_,{n:12}),n(2,[P+B*.22,-.27+.01,.53+.385+.225],.119,.119,.02,34,{n:12,cap:-1});t(P-.44,P+.44,-.27-.085,-.27+.105,.53+.385+.045,.53+.385+.15,10),t(P-.36,P+.36,-.27-.085,-.27+.105,.53+.385+.32,.53+.385+.385,10)};i("arc",()=>{C(1.26,.94),A(-1.12,.28,.24,.8,.66,5,10);for(let P of[-.66,.36])R(P);for(let P of[.52,-.04]){n(2,[1.01,P,0],.195,.176,1.44,53,{n:12,cap:9});for(let S of[.22,.62,1.02,1.4])n(2,[1.01,P,S],.206,.206,.03,10,{n:12,cap:-1})}w([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.04,11),w([[1.01,.52,1.42],[1.01,.46,1.6],[1.01,.02,1.6],[1.01,-.04,1.42]],.032,11),e([[.2,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.6,n:9})}),i("pyro",()=>{C(1.24,.94),A(-1.08,-.22,.22,.76,.56,45,E);for(let M of[.4,1.97,3.54,5.11])s([.14+.3*Math.cos(M),.14+.3*Math.sin(M),0],[.14+.23*Math.cos(M),.14+.23*Math.sin(M),1.14],.022,11,5);for(let M of[.44,1.06])n(2,[.14,.14,M],.31,.31,.022,11,{n:16});e([[.05,.14,34],[.17,.37,34],[.19,.37,45],[.19,.56,45]],{x:.14,y:.14,n:16}),e([[.165,.56,0],[.165,.84,0]],{x:.14,y:.14,n:18,k:21});for(let M=0;M<8;M++){let I=M/8*6.28319+.2;s([.14+.178*Math.cos(I),.14+.178*Math.sin(I),.55],[.14+.178*Math.cos(I),.14+.178*Math.sin(I),.85],.02,45,4)}e([[.19,.84,45],[.19,1.14,45],[.15,1.14,10],[.11,1.22,10],[0,1.22,10]],{x:.14,y:.14,n:16});for(let M of[.2,2.3,4.4]){let I=[.14+.15*Math.cos(M),.14+.15*Math.sin(M),1.52];s([.14+.035*Math.cos(M),.14+.035*Math.sin(M),1.14],I,.026,34,6),w([I,[.14-.18,.14+.24,1.3+.03*M],[-.46,.48,.6]],.01,_,4)}m(.88,.46,.5,.27,45);for(let M of[.6,2.2,3.7,5.3])s([.88+.21*Math.cos(M),.46+.21*Math.sin(M),0],[.88+.2*Math.cos(M),.46+.2*Math.sin(M),.34],.016,11,5);w([[.14+.18,.14,.96],[.56,.22,.96],[.78,.38,.72]],.026,30),e([[.29,0,22],[.29,.18,22],[.29,.18,45],[.22,.26,45],[.12,.32,45],[0,.34,45]],{x:-.76,y:-.44,n:16}),w([[-.48,-.42,.14],[-.2,-.2,.14],[-.12,.1,.44],[.14-.18,.14,.47]],.026,22),e([[.38,0,34],[.31,.11,34],[.17,.24,34],[.05,.32,34],[0,.33,34]],{x:.1,y:-.56,n:12,sy:.82});for(let M of[-.24,-.56]){n(0,[.66,M,.15],.105,.105,.44,45,{n:10});for(let I of[.74,1.02])t(I-.02,I+.02,M-.07,M+.07,0,.08,11)}}),i("split",()=>{C(1.24,.94),A(-1.02,.4,.42,.82,.56,45,29);for(let P=0;P<4;P++){let S=-.9+.38*P,M=-.26;n(2,[S,M,.04],.112,.112,.14,11,{n:14}),e([[.085,.18,0],[.085,.9,0]],{x:S,y:M,n:16,k:22});for(let I of[.35,.71])n(2,[S,M,I],.097,.097,.016,11,{n:14,cap:-1});n(2,[S,M,.9],.112,.112,.13,11,{n:14}),s([S,M,1.02],[S,M,1.09],.024,11,6),t(S-.075,S+.075,-.165,.2,.45,.6,_);for(let I of[-1,1])t(S+I*.115-.022,S+I*.115+.022,M-.105,M+.1,.45,.6,_);t(S-.135,S+.135,.19,.39,.02,.7,45),t(S-.138,S+.138,.186,.394,.6,.65,29)}n(0,[-1.06,-.26,.09],.026,.026,1.42,11,{n:7}),n(0,[-1.06,-.26,1.09],.03,.03,1.42,11,{n:7}),w([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.03,11);for(let[P,S,M,I]of[[.7,.32,.115,1.2],[1.02,.5,.09,.94]]){e([[M,0,45],[M,I,45],[M*.6,I+.06,45],[0,I+.07,45]],{x:P,y:S,n:14});for(let B of[.4,I*.78])n(2,[P,S,B],M+.055,M+.055,.022,28,{n:12,cap:11})}w([[.7,.32,1.26],[.86,.4,1.32],[1.02,.5,1]],.022,11),e([[.23,0,45],[.23,.33,45],[.17,.38,45],[0,.4,45]],{x:.86,y:-.4,n:18});for(let P of[.12,.24])n(2,[.86,-.4,P],.234,.234,.014,11,{n:18,cap:-1});w([[1.02,.41,.26],[1,.1,.26],[.92,-.18,.26]],.022,29)})}var n_="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(i=>[...i].map(Number)),i_=1.28,o0={split:[2,[-.71,-.3,.54],[.05,-.3,.54]],pyro:[1,[.14,.1,.7]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};function c0(i,t,e,n,s,r){let o=n_[n],c=l=>l!==void 0&&!e.has(l)&&!!t[l];for(let[l,h]of Object.keys(o0).entries()){let u=i[h];if(u)for(let x=0;x<Math.min(u[0],2);x++){let p=o[l+3*x];if(c(p)||(p=o.find(c)),p===void 0)break;e.add(p);let g=u[1]*i_,y=s(h,h,t,p,g);if(!y)continue;let[d,...f]=o0[h],a=Math.cos(y[3]),v=Math.sin(y[3]);for(let[_,E,C]of f)r.push([y[0]+(_*a-E*v)*g,y[1]+(_*v+E*a)*g,y[2]+C*g,100+20*d+n])}}}var Rl=3.05,s_=12,r_=["homes","services","parks"];function l0(i,t,e){if(t.core)return;let{b:n}=t,s=t.core=n.length,r=t.a/1e3,o=Math.cos(r),c=Math.sin(r),l=n[0][0]/100,h=n[0][1]/100,u=C=>[Math.round(((C[0]/100-l)*o+(C[1]/100-h)*c)/Rl),Math.round(((C[1]/100-h)*o-(C[0]/100-l)*c)/Rl)],x=new Set(n.map(C=>u(C).join())),p=new Map,g=Object.values(t.s).flat(),y=i.ways.flatMap(C=>C.p),d=i.trees,f=(C,w,m,A)=>m.some(N=>(N[0]-C)**2+(N[1]-w)**2<A*A);function a(C,w){let m=[C,w].join();if(x.has(m)||p.has(m))return;let A=l+(C*o-w*c)*Rl,N=h+(C*c+w*o)*Rl,T=Math.round(100*A),R=Math.round(100*N);if(f(T,R,g,215)||f(T,R,y,195)||t.kai&&f(T,R,[t.kai.p],420))return;for(let I=0;I<d.length;I+=4)if((d[I]-T)**2+(d[I+1]-R)**2<200**2)return;let P=1/0,S=0;for(let I of[-1.24,0,1.24])for(let B of[-1.24,0,1.24]){let G=e(A+o*I-c*B,N+c*I+o*B);if(!(G>0))return;P=Math.min(P,G),S=Math.max(S,G)}if(S-P>(t.id==="ronne"?1.5:.85))return;let M=(C+15)*311+(w+15)*127+n[0][5]&65535;p.set(m,{i:C,j:w,score:Math.hypot(C,w)+3*(S-P),lot:[T,R,Math.round(100*S),3,15,M,S-P]})}function v(C,w){a(C-1,w),a(C+1,w),a(C,w-1),a(C,w+1)}for(n.forEach(C=>v(...u(C)));p.size&&n.length<s+s_;){let C=[...p.values()].sort((m,A)=>m.score-A.score)[0],w=[C.i,C.j].join();p.delete(w),x.add(w),n.push(C.lot),v(C.i,C.j)}let _=n.map((C,w)=>w).filter(C=>C>=3&&n[C][4]===15&&n[C][3]<4),E=Math.max(3,Math.floor(.3*s));t.addresses=[..._.filter(C=>C>=E),..._.filter(C=>C<E)];for(let C=1;C<n.length&&t.addresses.length<6;C++)!t.addresses.includes(C)&&n[C][4]===15&&n[C][3]!==5&&!(C===2&&s>9)&&t.addresses.push(C);t.addresses=t.addresses.slice(0,6).sort((C,w)=>C-w)}var Du=i=>i.a/1e3-Math.round(i.a/1e3/(Math.PI/2))*Math.PI/2;function Pl(i,t){let e=new Map,n={homes:0,services:0,parks:0};return!t.districts||!i.addresses||t.districts.forEach((s,r)=>{let o=i.addresses[r];o!==void 0&&r_.includes(s)&&e.set(o,{type:s,no:++n[s]})}),e}function h0(i,t,e,n,s,r,o,c){let l="district"+n+"."+e.type+e.no,h=Du(i),u=Math.cos(h),x=Math.sin(h),p=t[2]/100,g=[[.85,.49,.28],[.98,.85,.58],[.9,.73,.6]],y=[[.67,.22,.13],[.28,.34,.39],[.66,.25,.16]];function d(f,a,v,_,E=1,C=0,w=[1,1,1],m=[1,1,1]){r(f?"trim"+l+f:l,a,t[0]/100+v*u-_*x,t[1]/100+v*x+_*u,p,E,h+C,w,m,n,o(t[5],f.length+e.no))}if(e.type==="homes"){let f=(e.no+n)%3;d("","court",0,-.55,1,0,g[f],y[f]),d("a",s.age>=5?"ecohouse":s.age>=3?"villa":"cottage2",-.61,.65,.9,0,g[(f+1)%3],y[0]),d("b",s.age>=5?"eco":s.age>=2?"row2":"house1",.62,.65,.91,0,g[(f+2)%3],y[1]),d("street","lantern",1.19,-1.12,1),d("garden","tree1",-1.13,-.1,.7)}else if(e.type==="services")d("","infirmary",0,.36,1,0,[.84,.42,.29],[.31,.51,.47]),d("flag","dannebrog",-1.02,-.88,.55),d("young","tree2",.98,-.75,.9),d("seat","parkseat",.48,-.77,1),d("street","lantern",-.6,-.81,1);else{d("","garden",0,0);for(let f of[-1,1]){d("seat"+f,"parkseat",f*.85,-.06,1,f*Math.PI/2),d("street"+f,"lantern",f*1.12,-.38,.97);for(let a of[-1,1])d("tree"+f+a,a<0?"tree1":"tree2",f*.89,a*.93,a<0?.85:1.12),c||d("hedge"+f+a,"bush",f*.62,a*.56,.86)}}s.ride>3&&e.type!=="parks"&&d("charge","charger",1.18,1.04,.94),s.age>=2&&!c&&d("cycle","bike",-.69,-1.13,.58,0,[.74,.19,.12])}function u0(i){$p(i);let{make:t,decorate:e,box:n,face:s,rod:r,tube:o,round:c,hue:l}=i,h=l("#aa4831"),u=l("#ffecbd"),x=l("#f4e3bf"),p=l("#4f9788"),g=l("#2a635f"),y=l("#3a4855"),d=l("#25343b"),f=l("#b8aa97"),a=l("#e5ad51"),v=l("#63b7c8"),_=l("#86aa5b"),E=l("#984f27"),C=l("#8e6439"),w=l("#303f39");function m(S,M){n(S-.071,S+.071,M-.018,M+.004,.043,.169,u),n(S-.061,S+.061,M-.023,M-.016,.055,.159,25,13),n(S-.005,S+.005,M-.03,M-.021,.05,.16,x),n(S-.078,S+.078,M-.043,M,.039,.051,h)}function A(S){n(.005,.145,S-.022,S+.002,.005,.208,x),n(.018,.132,S-.03,S-.02,.012,.191,g),n(.031,.119,S-.035,S-.02,.124,.171,24,13),n(-.029,.184,S-.085,S,.007,.034,f)}e("cottage1",()=>{A(-.25);for(let S of[-.359,-.138,.32])m(S,-.25);for(let S of[-.51,-.246,-.027,.179,.5])n(S-.011,S+.011,-.268,.256,.01,.216,19);for(let S of[-1,1])n(.52*S-.018,.52*S+.018,-.249,.249,.172,.203,19),n(.52*S-.022,.52*S+.022,-.057,.057,.27,.39,25,13);n(.092,.231,-.07,.07,.815,.847,h),n(.124,.199,-.035,.035,.843,.854,y)}),e("cottage2",()=>{A(.02),m(.291,.02),m(-.319,-.48);for(let S of[-.507,-.13])n(S-.012,S+.012,-.494,.433,.008,.201,19);for(let S of[-.356,-.113,.124,.337])n(-.54,-.514,S-.059,S+.059,.042,.163,x),n(-.545,-.525,S-.049,S+.049,.055,.151,25,13);n(-.535,-.51,-.479,.453,.161,.192,19),n(.055,.185,.169,.31,.772,.814,h),n(.089,.154,.203,.27,.808,.821,y)}),e("church",()=>{for(let S of[-1,1]){let M=(B,G,K,W)=>{let $=S*(.29+K);o(1,[B,$-.011,.616],G,G,.022,W,{n:14})};M(-.725,.184,.01,C),M(-.725,.157,.028,y),M(-.725,.134,.046,u);let I=S*.352;r([-.725,I,.616],[-.773,I,.669],.012,w),r([-.725,I,.616],[-.664,I,.703],.01,w);for(let B of[-.867,-.585])n(B-.017,B+.017,S*.302-.013,S*.302+.013,.02,1.108,f);n(-.966,-.478,S*.301-.012,S*.301+.012,.788,.818,f)}n(-1.026,-.998,-.116,.116,.01,.389,h),n(-1.033,-1.013,-.092,.092,.012,.358,E),r([-.997,0,1.62],[-.997,0,1.89],.015,C,8),r([-.997,-.079,1.8],[-.997,.079,1.8],.012,C,8)}),t("retainingwall",()=>{n(-1.51,1.51,-1.51,1.51,-1.69,-.04,f),n(-1.522,1.522,-1.522,1.522,-.12,-.008,8);for(let S of[-.38,-.74,-1.1,-1.46])n(-1.515,1.515,-1.515,1.515,S,S+.034,9)});function N(S,M,I,B,G,K,W=0,$=10,st=16){let ft=[S-B,M-G,I],tt=[S+B,M-G,I],X=[S+B,M+G,I],lt=[S-B,M+G,I],Mt=[S-B+W,M,I+K],bt=[S+B-W,M,I+K];s([ft,tt,bt,Mt],st,$),s([X,lt,Mt,bt],st,$),s([tt,X,bt,bt],W?st:u,W?$:0),s([lt,ft,Mt,Mt],W?st:u,W?$:0),n(S-B+W-.012,S+B-W+.012,M-.018,M+.018,I+K-.012,I+K+.023,st,$)}function T(S,M,I,B=.136,G=.23){n(S-B*.5-.018,S+B*.5+.018,M-.022,M+.008,I-.018,I+G+.018,x),n(S-B*.5,S+B*.5,M-.027,M-.021,I,I+G,25,13),n(S-.008,S+.008,M-.038,M-.026,I,I+G,u),n(S-B*.5,S+B*.5,M-.038,M-.026,I+G*.6,I+G*.6+.013,u),n(S-B*.5-.032,S+B*.5+.032,M-.058,M,I-.03,I-.012,f)}function R(S,M,I){n(S-.055,S+.055,M-.067,M+.067,I,I+.38,h),n(S-.069,S+.069,M-.084,M+.084,I+.32,I+.37,u),n(S-.041,S+.041,M-.05,M+.05,I+.38,I+.39,d)}t("lantern",()=>{c([[.078,0,w],[.078,.075,w],[.055,.1,w],[.041,.17,w],[.021,.66,w],[.036,.685,C],[.036,.708,C],[.087,.728,w]],{n:10}),c([[.054,.72,u],[.089,.903,u]],{n:6,k:13}),c([[.115,.9,w],[.116,.919,w],[.038,.971,w],[.009,1.016,C]],{n:8});for(let S=0;S<6;S++){let M=S*Math.PI/3,I=Math.cos(M),B=Math.sin(M);r([I*.061,B*.061,.72],[I*.094,B*.094,.909],.009,w,5)}});function P(S,M,I){for(let B of[-1,1]){let G=S*B;n(G-.011,G+.011,M-.106,M+.106,I-.145,I+.145,u),n(G-.018,G+.018,M-.086,M+.086,I-.121,I+.121,25,13),n(G-.031,G+.031,M-.01,M+.01,I-.133,I+.133,x),n(G-.031,G+.031,M-.105,M+.105,I+.018,I+.035,x),n(G-.052,G+.052,M-.119,M+.119,I-.167,I-.136,f)}}t("court",()=>{n(-1.15,1.15,-.52,.51,-.17,.07,f);for(let S=0;S<3;S++){let M=(S-1)*.745,I=S===1?1.13:.93;n(M-.37,M+.37,-.42,.43,.06,I,[a,h,u][S],S===0?9:0),n(M-.37,M+.37,-.44,.45,I-.05,I,u),n(M-.37,M+.37,-.439,.439,.51,.535,x),N(M,0,I,.388,.48,.36),R(M+.21,.13,I+.16);for(let B of[-1,1])T(M+B*.185,-.42,.6,.145,.215);T(M+.14,-.42,.185,.21,.23),n(M-.29,M-.072,-.45,-.415,.065,.445,x),n(M-.269,M-.09,-.46,-.446,.065,.427,S===1?g:y),n(M-.25,M-.11,-.472,-.45,.329,.407,24,13),n(M-.323,M-.048,-.513,-.438,.063,.103,8),o(1,[M-.113,-.492,.217],.014,.014,.033,28,{n:8}),n(M-.1,M+.1,-.31,-.06,I+.11,I+.32,u),N(M,-.185,I+.32,.125,.16,.09,0,6,y),n(M-.062,M+.062,-.323,-.308,I+.14,I+.27,d),n(M+.035,M+.245,-.51,-.43,.123,.179,E);for(let B=0;B<3;B++)n(M+.036+B*.073,M+.094+B*.073,-.492,-.445,.177,.222,B===1?28:27);for(let B of[-1,1])n(M+B*.181-.075,M+B*.181+.075,.43,.451,.64,.84,25,13);for(let B=1;B<7;B++){let G=B/7;r([M-.386,-.481*(1-G),I+.36*G],[M+.386,-.481*(1-G),I+.36*G],.009,16,5,.009,10)}o(0,[M-.385,-.477,I-.01],.021,.021,.77,y,{n:7}),o(2,[M+.332,-.456,.09],.018,.018,I-.09,y,{n:7})}for(let S of[-.205,.205])for(let M of[.32,.727])P(1.116,S,M);P(1.119,0,1.07)}),t("infirmary",()=>{n(-1.09,1.09,-.62,.65,-.19,.095,f),n(-1.04,1.04,-.55,.55,.09,1.19,h);for(let S of[.12,.64,1.14])n(-1.055,1.055,-.567,.56,S,S+.047,u);N(0,0,1.19,1.11,.63,.4,.48);for(let S of[-1,1]){for(let M of[.225,.76]){for(let I of[.48,.84])T(S*I,-.55,M,.191,.286);for(let I of[.24,.74])n(S*I-.105,S*I+.105,.55,.572,M,M+.27,24,13)}R(S*.82,.17,1.32),o(2,[S*.985,-.585,.12],.02,.02,1.06,g,{n:6}),r([S*.395,-.634,1.19],[S*.541,0,1.59],.015,p);for(let M=0;M<7;M++){let I=S*(.357+M*.097);n(I-.021,I+.021,-.602,-.556,1.091,1.14,u)}}for(let S of[-.32,0,.32])for(let M of[.36,.9])P(1.045,S,M);n(-.3,.3,-.76,.05,.09,1.56,u),n(-.173,.173,-.784,-.754,.095,.57,g),n(-.013,.013,-.798,-.78,.095,.57,x),n(-.25,.25,-.89,-.735,.58,.64,p);for(let S of[0,1,2])n(-.26,.26,-1.03+S*.09,-.76,.012,.05+S*.046,f);n(-.206,.206,-.776,-.755,.842,.965,g),n(-.063,.063,-.776,-.755,.705,1.098,g),n(-.323,.323,-.79,.09,1.155,1.21,f);for(let S of[-.142,0,.142])n(S-.043,S+.043,-.778,-.756,1.286,1.49,d);N(0,-.35,1.56,.357,.45,.28,.32,6,p),o(2,[0,-.35,1.83],.022,.013,.26,a,{n:8}),n(-.13,.14,-.362,-.344,2,2.035,a),s([[.109,-.37,1.959],[.215,-.37,2.016],[.215,-.37,2.016],[.109,-.37,2.073]],a);for(let S of[-1,1]){let M=S*.09;n(M-.057,M+.057,-.794,-.78,.354,.531,24,13),n(M-.054,M+.054,-.797,-.789,.155,.296,p),o(1,[S*.039,-.811,.326],.012,.012,.038,a,{n:8}),n(S*.23-.036,S*.23+.036,-.833,-.777,.418,.522,u,13),n(S*.23-.042,S*.23+.042,-.84,-.768,.522,.549,d)}}),t("garden",()=>{n(-1.18,1.18,-1.18,1.18,-.18,.068,_),n(-1.18,1.18,-.143,.143,.065,.076,2),n(-.143,.143,-1.18,1.18,.065,.079,2);for(let S of[-1,1])for(let M of[-.78,.78]){n(S*.389-.1,S*.389+.1,M-.205,M+.205,.04,.092,f);for(let I=-2;I<=2;I++)n(S*.389-.079,S*.389+.079,M+I*.071-.029,M+I*.071+.029,.09,.131,I%2===0?28:27)}c([[.53,.045,f],[.52,.087,f],[.425,.09,8],[.415,.22,8],[.44,.23,u],[.44,.253,u],[.364,.253,u],[.352,.204,v],[0,.204,v]],{n:32}),c([[.13,.2,g],[.11,.284,g],[.058,.362,p],[.045,.5,p],[.21,.54,p],[.215,.586,p],[0,.586,v]],{n:24}),c([[.059,.58,C],[.097,.63,p],[.088,.69,p],[.062,.727,p],[0,.74,C]],{n:16});for(let S=0;S<8;S++){let M=S*Math.PI/4,I=Math.cos(M),B=Math.sin(M),G=K=>[I*K*.31,B*K*.31,.586+.51*K-.9*K*K];for(let K=0;K<8;K++)r(G(K/8),G((K+1)/8),.012,v,6)}}),t("parkseat",()=>{for(let S of[-.2,.2])n(S-.019,S+.019,-.074,.092,0,.16,d),n(S-.019,S+.019,.072,.1,.15,.37,d),r([S,.07,.29],[S,-.08,.29],.014,w,6),r([S,-.08,.29],[S,-.08,.18],.014,w,6);for(let S=0;S<3;S++)n(-.26,.26,-.09+S*.06,-.038+S*.06,.155,.187,E),n(-.26,.26,.048,.077,.218+S*.059,.265+S*.059,E)})}var o_=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},mt=(i,t)=>o_(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),a_=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],En=i=>i.map(a_),Lt=[1,1,1],Il=[En(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),En(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),En(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),En(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),En(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),En(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),En(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],Uu=[En(["#b5543c"]),En(["#b5543c","#b9543a","#5c6670","#a94c37"]),En(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),En(["#ad5039","#5c6670","#a94c37","#b9543a"]),En(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),En(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),En(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],US=En(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Fu=En(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),c_={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},l_=[0,.8,.62,.28,.36,.26,.5],f0=[.28,.42,.56,.7,.86,.95,1];var Ll=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]];function Zi(i,t){let e=i.core||i.b.length,n=Math.max(2,Math.min(e,Math.round(e*(.62*f0[t.age]+.38*Math.min(1,Math.sqrt(t.grown))))));if(!t.districts?.length)return n;let s=Math.max(0,...(i.addresses||[]).slice(0,t.districts.length));return Math.min(i.b.length,Math.max(n+2*t.districts.length,s+1))}var Jo={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Ou(i,t,e){let n=[],s=[],r=[],o=[],c=i.towns,l=(h,u,x,p,g,y=1,d=0,f=Lt,a=Lt,v=13,_=0)=>n.push({key:h,m:u,x,y:p,z:g,s:y,a:d,A:f,B:a,t:v,seed:_});return c.forEach((h,u)=>{let x=t.areas[u],p=Math.cos(h.a/1e3),g=Math.sin(h.a/1e3),y=Zi(h,x),d=h.core||h.b.length,f=x.age,a=u*997,v=Pl(h,x),_=(N,T,R)=>[N[0]/100+T*p-R*g,N[1]/100+T*g+R*p,N[2]/100];for(let N=0;N<y;N++){let T=h.b[N],R=T[3],P=T[5]+a,S=T[4]===15,M=0;for(;M<f&&N>=f0[M]*d;)M++;let I=Math.min(M,f);for(let tt=I+1;tt<=f;tt++)(mt(P,tt)<l_[tt]*(R===1&&tt<6&&tt>3?.45:1)||R===4&&tt>I)&&(I=tt);let B=`p${u}.${N}`;N>=d&&l(B+"foundation","retainingwall",..._(T,0,0),1,h.a/1e3,Lt,Lt,u);for(let tt=0;tt<4;tt++)if(T[4]>>tt&1){let[X,lt,Mt]=_(T,0,0);s.push({key:B+tt,x:X,y:lt,z:Mt,s:1.525,a:h.a/1e3+[0,1,2,3][tt]*Math.PI/2,age:f,zone:R===5&&!x.rail?2:R,seed:mt(P,40),t:u})}if(((N&1)===0||d<8)&&o.push([T[0]/100,T[1]/100,T[2]/100+.8,u]),v.has(N)){h0(h,T,v.get(N),u,x,l,mt,e),N&1&&d>=8&&o.push([T[0]/100,T[1]/100,T[2]/100+.8,u]);continue}let G=tt=>Il[I][Math.floor(mt(P,60+tt)*Il[I].length)],K=tt=>Uu[I][Math.floor(mt(P,80+tt)*Uu[I].length)];if(R===0){let[tt,X,lt]=_(T,.05,.72);l(B+"c",f>1&&d>14?"church2":"church",tt,X,lt,.92,h.a/1e3,Lt,Lt,u),Yp(h,T,x,t.t,u,B,l,mt,e);continue}if(x.ride>3&&R<4&&S&&N%3===1){let[tt,X,lt]=_(T,1.17,N%2?.58:-.58);l(B+"ch","charger",tt,X,lt,1.15,h.a/1e3,Lt,Lt,u)}if(R===5&&x.rail){let[tt,X,lt]=_(T,0,.25);l(B+"s","station",tt,X,lt,1,h.a/1e3,Lt,Lt,u);let[Mt,bt,wt]=_(T,-.75,-.75);l(B+"h",f<2?"house1":f<4?"row3":"funkis",Mt,bt,wt,.95,h.a/1e3,G(1),K(1),u,mt(P,3));let[Tt,ne,Pt]=_(T,.75,-.72);l(B+"h2",f<2?"house2":f<5?"row2":"office",Tt,ne,Pt,.95,h.a/1e3,G(2),K(2),u,mt(P,4));continue}let W=R===5?2:R,$=c_[W][I].split(" "),st=$[Math.floor(mt(P,I*7+1)*$.length)],ft=Math.floor(mt(P,5)*4)*Math.PI/2;if(N===2&&f>1&&W===1&&S&&d>9){let[tt,X,lt]=_(T,0,.5);l(B+"th","townhall",tt,X,lt,1.25,h.a/1e3,Lt,Lt,u,mt(P,2));for(let Mt=0;Mt<4;Mt++){let[bt,wt,Tt]=_(T,-.9+Mt*.6,-.75);l(B+"t"+Mt,"tree2",bt,wt,Tt,.7,0,Lt,Lt,u,mt(P,Mt))}continue}if(st[0]==="+"&&S){let tt=st.slice(1),[X,lt,Mt]=_(T,0,0),bt=["factory","hall","hallpv"].includes(tt),wt=h.a/1e3+(bt?mt(P,9)<.5?0:Math.PI:ft);if(bt){let[Tt,ne]=_(T,0,.42);l(B+"b",tt,Tt,ne,Mt,.98,wt,G(0),K(0),u,mt(P,3));let[Pt,ie]=_(T,-.7,-.95);l(B+"b2",f<3?"workshop":f<6?"tanks":"battery",Pt,ie,Mt,f<3?.8:.62,h.a/1e3,G(1),K(1),u,mt(P,4))}else l(B+"b",tt,X,lt,Mt,tt==="farm"?1:.98,wt,G(0),K(0),u,mt(P,3));if(tt==="block")for(let Tt=0;Tt<(e?1:3);Tt++){let ne=mt(P,Tt+50)*6.3,[Pt,ie,Ee]=_(T,(.12+.2*Tt)*Math.cos(ne),(.12+.2*Tt)*Math.sin(ne));l(B+"t"+Tt,Tt===1?"tree2":"tree1",Pt,ie,Ee,.62+.3*mt(P,Tt+53),0,Lt,Lt,u,mt(P,Tt+56))}if(Jo[tt]&&x.stack>0&&r.push({i:u,m:tt,x:X,y:lt,z:Mt,a:wt,s:.98,p:x.stack*Jo[tt],d:x.stackd,w:[X,lt]}),tt==="farm")for(let Tt=0;Tt<2;Tt++){let[ne,Pt,ie]=_(T,-1.1+2.2*Tt,-1.05+mt(P,Tt)*.5);l(B+"t"+Tt,"tree1",ne,Pt,ie,1,0,Lt,Lt,u,mt(P,Tt+20))}continue}if(st[0]==="="&&S){for(let tt=0;tt<2;tt++){let[X,lt,Mt]=_(T,0,tt?.66:-.6);l(B+"b"+tt,st.slice(1),X,lt,Mt,.98,h.a/1e3,G(tt),K(tt),u,mt(P,tt+3))}for(let tt=0;tt<4;tt++){let[X,lt,Mt]=_(T,-1+tt*.66,.05);l(B+"t"+tt,"tree1",X,lt,Mt,.85,0,Lt,Lt,u,mt(P,tt))}continue}if(S&&W>0&&W<4&&mt(P,71)<(e?.45:.7)){let[tt,X,lt]=_(T,(mt(P,72)-.5)*.34,(mt(P,73)-.5)*.34);l(B+"sn","snowman",tt,X,lt,.8,mt(P,74)*1.6-.8,Lt,Lt,u,.5)}for(let tt=0;tt<4;tt++){if(!(T[4]>>tt&1))continue;let X=$[Math.floor(mt(P,tt*11+I*3+2)*$.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(X)&&(X=W===4?I<3?"workshop":"silo":$.find(Pt=>!/^[+=.]/.test(Pt))||"house1");let lt=I===0?.22:.05,[Mt,bt,wt]=_(T,Ll[tt][0]+(mt(P,tt+30)-.5)*lt,Ll[tt][1]+(mt(P,tt+34)-.5)*lt),Tt=I===0?(mt(P,tt+50)-.5)*1.1:0,ne=h.a/1e3+(tt<2?0:Math.PI)+Tt;if(X==="."){for(let Pt=0;Pt<(e?1:3);Pt++)l(B+tt+"g"+Pt,mt(P,Pt+tt*5)<.5?"tree1":"tree2",Mt+(mt(P,Pt+tt*9+90)-.5)*.9,bt+(mt(P,Pt+tt*9+95)-.5)*.9,wt,.85+.4*mt(P,Pt+70),0,Lt,Lt,u,mt(P,Pt+71));continue}if(l(B+tt,X,Mt,bt,wt,I===0?1.04:.98,ne,G(tt),K(tt),u,mt(P,tt+13)),Jo[X]&&x.stack>0&&r.push({i:u,m:X,x:Mt,y:bt,z:wt,a:ne,s:.98,p:x.stack*Jo[X],d:x.stackd}),tt===0&&x.hearth>0&&I<5&&(N&1)===0&&r.push({i:u,x:Mt+.15*p,y:bt+.15*g,z:wt+[.82,.95,1.45,1.3,1.3][I],r:.055,p:x.hearth,d:x.hearthd}),!e&&(f===0||f>4||tt===1&&W>1)){let[Pt,ie,Ee]=_(T,Ll[tt][0]*1.86,Ll[tt][1]*1.86);l(B+tt+"t",f===0?"tree2":"tree1",Pt,ie,Ee,.62+.3*mt(P,tt+44),0,Lt,Lt,u,mt(P,tt+45))}}}if(f>1){let N=h.b[Math.min(d-1,Math.round(d*.55))];if(N[3]<4&&y>d*.55){let[T,R,P]=_(N,1.36,1.36);l(`w${u}`,"watertower",T,R,P,1.05,0,Lt,Lt,u)}}if(f>3&&d>12){let[N,T,R]=_(h.b[Math.min(y,d)-1],-1.3,1.3);l(`tv${u}`,"mast",N,T,R,1.2,.4,Lt,Lt,u)}s0(h,x,t,u,l,mt,e),h.s.H.forEach((N,T)=>{let R=N[0]/100,P=N[1]/100,S=N[2]/100,M=N[3]/1e3;l(`f${u}.${T}`,"farm",R,P,S,.95,M,Il[0][T%3],f>1&&mt(a,T+77)<.18+f*.12?Uu[1][T%3?0:1]:Lt,u,mt(a,T+90)),f>3&&l(`fs${u}.${T}`,"silo",R+1.35,P+.3,S,.6,M,Lt,Lt,u);for(let I=0;I<(e?2:4);I++)l(`ft${u}.${T}.${I}`,"tree1",R-1.3+mt(a+T,I)*.4,P-.9+I*.55,S,1.15,0,Lt,Lt,u,mt(a+T,I+9))});let E=(N,T)=>{let R=N[T];return R&&[R[0]/100,R[1]/100,(R[2]??0)/100,(R[3]??0)/1e3]},C=(N,T,R,P,S,M=0,I=0)=>{let B=E(R,P);if(B)return l(`${N}${u}.${P}`,T,B[0],B[1],B[2],S,B[3],Il[1][3],Lt,u,mt(a,P)),M>0&&r.push({i:u,m:T,x:B[0],y:B[1],z:B[2],a:B[3],s:S,p:M,d:I}),B},w=x.k,m=h.s,A=new Set;for(let[N,T]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let R=w[N];if(!R)continue;let[P,S,M]=R;for(let I=0;I<P;I++)A.add(T+4*I)&&C(N,M?"power1":N,m.S,T+4*I,M?S*1.05:S,(x.burn[N]||0)*Jo[N],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[N])}for(let[N,T,R]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let P=w[N];if(P)for(let S=0;S<Math.min(P[0],R?2:1);S++)C(N,N,m.X,T+S*R,P[1])}for(let[N,T]of[["nuclear",m.N],["abroad",m.C],["solheat",m.T],["geo",m.G],["soec",m.Y],["char",m.K]]){let R=w[N];if(!(!R||!T))for(let P=0;P<Math.min(R[0],T.length);P++)C(N,N,T,P,R[1])}c0(w,m.S,A,u,C,o);for(let N=0;N<(w.wet||0);N++)C("wet","wet",m.L,N,1);x.net&&C("net",x.net==="hp"?"heatpumps":x.net==="wood"?"woodst":x.net==="gas"?"gasst":"power1",m.X,m.X.length-1,x.net==="hp"?1:.62,x.net==="hp"?0:.35,x.net==="coal"?.6:.15);for(let N=0;N<(w.windmill||0);N++){let T=C("mill","mill",m.M,N,1);T&&l(`mills${u}.${N}`,"sails",T[0]+Math.sin(T[3])*.36,T[1]-Math.cos(T[3])*.36,T[2]+1.62,1,T[3],Lt,Lt,u,mt(a,N+5))}for(let N=0;N<(w.watermill||0);N++){let T=C("wm","watermill",m.R,N,1.05);T&&l(`wmw${u}.${N}`,"wheel",T[0]-.63*Math.cos(T[3]),T[1]-.63*Math.sin(T[3]),T[2]+.21,1.05,T[3],Lt,Lt,u,mt(a,N+5))}for(let N=0;N<(w.turbine||0);N++)C("hy","hydro",m.R,m.R.length-1-N,1.05);for(let N=0;N<(w.biogas||0);N++)C("bio","biogas",m.B,N,1);for(let N=0;N<(w.sun||0);N++)C("pv","solar",m.P,N,1.05);(w.wind||[]).forEach((N,T)=>{let R=E(m.W,T);if(!R)return;let P=t.yaw+R[3]*.25,S=N<0?"tower0":"tower",M=i.hub[S],I=Math.abs(N);l(`wt${u}.${T}`,S,R[0],R[1],R[2],I,P,Lt,Lt,u,mt(a,T)),l(`wb${u}.${T}`,N<0?"vanes":"blades",R[0]-M[1]*-Math.sin(P)*I,R[1]+M[1]*Math.cos(P)*I,R[2]+M[2]*I,I,P,Lt,Lt,u,mt(a,T+300))}),(w.sea||[]).forEach((N,T)=>{let R=m.O[T];if(!R)return;let P=t.yaw+(mt(a,T)-.5)*.12,S=i.hub.towersea,M=R[0]/100,I=R[1]/100;l(`ot${u}.${T}`,"towersea",M,I,0,N,P,Lt,Lt,13,mt(a,T)),l(`ob${u}.${T}`,"blades",M+S[1]*Math.sin(P)*-N,I+S[1]*Math.cos(P)*N,S[2]*N,N*1.06,P,Lt,Lt,13,mt(a,T+300))});for(let N=0;N<(w.forest||0);N++){let T=E(m.F,N);if(!T)continue;let R=e?9:19;for(let P=0;P<R;P++){let S=1.75*Math.sqrt((P+.5)/R),M=P*2.4+N;l(`wo${u}.${N}.${P}`,mt(a+N,P)<.45?"pine":"tree1",T[0]+S*Math.cos(M),T[1]+S*Math.sin(M),T[2],1.05+.5*mt(a+N,P+40),0,Lt,Lt,u,mt(a+N,P+60))}}}),t.store&&t.store.forEach((h,u)=>h&&l(`ccs${u}`,"platform",i.ccs[u][0],i.ccs[u][1],0,1.25,.3,Lt,Lt,13)),{out:n,plots:s,smoke:r,glow:o}}function d0(i,t){let e=[],n=[],s=[],r=[],o=[],c=[],l=[],h=t["m.P"].length/3,u=t["m.I"].length,x=T=>Math.round(T/8*32767),p=(T,R,P,S,M)=>{let I=h+e.length/3;for(let[B,G]of T.entries())e.push(x(G[0]),x(G[1]),x(G[2])),n.push(R[0]*127,R[1]*127),s.push(P),r.push(S),o.push(M[B]),c.push(0,0);l.push(I,I+1,I+2,I,I+2,I+3)},g=(T,R,P,S,M,I,B,G=0,K=0,W=150)=>{let $=T+K,st=R-K,ft=P+K,tt=S-K,X=[W,W,245,245];p([[T,P,M],[R,P,M],[st,ft,I],[$,ft,I]],[0,-1],B,G,X),p([[R,P,M],[R,S,M],[st,tt,I],[st,ft,I]],[1,0],B,G,X),p([[R,S,M],[T,S,M],[$,tt,I],[st,tt,I]],[0,1],B,G,X),p([[T,S,M],[T,P,M],[$,ft,I],[$,tt,I]],[-1,0],B,G,X),p([[$,ft,I],[st,ft,I],[st,tt,I],[$,tt,I]],[0,0],B,G,[255,255,255,255])},y=([T,R,P])=>{let S=Math.abs(T)+Math.abs(R)+Math.abs(P);return T/=S,R/=S,P>=0?[T,R]:[(1-Math.abs(R))*(T<0?-1:1),(1-Math.abs(T))*(R<0?-1:1)]},d=(T,R,P,S)=>{let M=h+e.length/3;for(let I=0;I<2;I++)for(let B=0;B<T;B++){let[G,K,W]=R(B,I);e.push(x(G[0]),x(G[1]),x(G[2])),n.push(K[0]*127,K[1]*127),s.push(P),r.push(S),o.push(W),c.push(0,0)}for(let I=0;I<T;I++){let B=(I+1)%T;l.push(M+I,M+B,M+T+B,M+I,M+T+B,M+T+I)}},f=0,a=(T,R)=>{let P=f=u+l.length;R(),i.models[T]={i:[P,u+l.length-P],f:[40,20]}},v=(T,R)=>{let P=i.models[T],[S,M]=P.i,I=u+l.length;for(let B=S;B<S+M;B++)l.push(t["m.I"][B]);R(),P.i=[I,u+l.length-I]},_=T=>{let R=i.pal.indexOf(T);return R<0?i.pal.push(T)-1:R},E=(T,R,P=0,S=235)=>{let M=T[0],I=T[1],B=T[3],G=[I[0]-M[0],I[1]-M[1],I[2]-M[2]],K=[B[0]-M[0],B[1]-M[1],B[2]-M[2]];p(T,y([G[1]*K[2]-G[2]*K[1],G[2]*K[0]-G[0]*K[2],G[0]*K[1]-G[1]*K[0]]),R,P,[S,S,S,S])},C=(T,{x:R=0,y:P=0,z:S=0,f:M=1,n:I=12,k:B=0,sx:G=1,sy:K=1,col:W}={})=>{let $=T.map((st,ft)=>{let tt=T[Math.max(0,ft-1)],X=T[Math.min(T.length-1,ft+1)],lt=X[1]-tt[1],Mt=tt[0]-X[0],bt=Math.hypot(lt,Mt)||1;return[lt/bt,Mt/bt]});if(!W){for(let st=0;st<T.length-1;st++)d(I,(ft,tt)=>{let X=st+tt,lt=ft/I*6.28319;return[[R+M*G*T[X][0]*Math.cos(lt),P+M*K*T[X][0]*Math.sin(lt),S+M*T[X][1]],y([$[X][0]*Math.cos(lt)/G,$[X][0]*Math.sin(lt)/K,$[X][1]+1e-4]),S+M*T[X][1]<.03?170:245]},T[st][2],Array.isArray(B)?B[st]:B);return}for(let st=0;st<T.length-1;st++)for(let ft=0;ft<I;ft++){let tt=[ft/I*6.28319,(ft+1)/I*6.28319],X=(Tt,ne)=>[R+M*G*T[ne][0]*Math.cos(Tt),P+M*K*T[ne][0]*Math.sin(Tt),S+M*T[ne][1]],lt=(Tt,ne)=>y([$[ne][0]*Math.cos(Tt)/G,$[ne][0]*Math.sin(Tt)/K,$[ne][1]+1e-4]),Mt=W?W(st,(tt[0]+tt[1])/2):T[st][2],bt=h+e.length/3,wt=[[tt[0],st],[tt[1],st],[tt[1],st+1],[tt[0],st+1]];for(let[Tt,ne]of wt){e.push(...X(Tt,ne).map(x));let Pt=lt(Tt,ne);n.push(Pt[0]*127,Pt[1]*127),s.push(Mt),r.push(Array.isArray(B)?B[st]:B),o.push(S+M*T[ne][1]<.03?170:245),c.push(0,0)}l.push(bt,bt+1,bt+2,bt,bt+2,bt+3)}},w=(T,R,P,S,M,I,{n:B=10,k:G=0,cap:K=I}={})=>{let W=(ft,tt,X)=>{let lt=[0,0,0];return lt[T]=X,lt[(T+1)%3]=tt*Math.cos(ft),lt[(T+2)%3]=tt*Math.sin(ft),[R[0]+lt[0],R[1]+lt[1],R[2]+lt[2]]},$=ft=>{let tt=[0,0,0];return tt[(T+1)%3]=Math.cos(ft),tt[(T+2)%3]=Math.sin(ft),y(tt)},st=ft=>{let tt=[0,0,0];return tt[T]=ft,y(tt)};d(B,(ft,tt)=>{let X=ft/B*6.28319;return[W(X,tt?S:P,tt?M:0),$(X),225]},I,G);for(let[ft,tt,X]of[[P,0,-1],[S,M,1]]){if(K<0||ft<1e-4)continue;let lt=h+e.length/3,Mt=st(X);for(let bt=0;bt<B;bt++)e.push(...W(bt/B*6.28319,ft,tt).map(x)),n.push(Mt[0]*127,Mt[1]*127),s.push(K),r.push(0),o.push(235),c.push(0,0);for(let bt=1;bt<B-1;bt++)X>0?l.push(lt,lt+bt,lt+bt+1):l.push(lt,lt+bt+1,lt+bt)}},m=(T,R,P,S,M=5,I=P,B=0)=>{let G=[R[0]-T[0],R[1]-T[1],R[2]-T[2]],K=Math.hypot(...G)||1;G.forEach((X,lt)=>G[lt]=X/K);let W=Math.abs(G[2])<.9?[0,0,1]:[1,0,0],$=(X,lt)=>[X[1]*lt[2]-X[2]*lt[1],X[2]*lt[0]-X[0]*lt[2],X[0]*lt[1]-X[1]*lt[0]],st=$(W,G),ft=Math.hypot(...st);st.forEach((X,lt)=>st[lt]=X/ft);let tt=$(G,st);d(M,(X,lt)=>{let Mt=X/M*6.28319,bt=Math.cos(Mt),wt=Math.sin(Mt),Tt=[0,1,2].map(ie=>st[ie]*bt+tt[ie]*wt),ne=lt?R:T,Pt=lt?I:P;return[Tt.map((ie,Ee)=>ne[Ee]+ie*Pt),y(Tt),235]},S,B)},A=T=>{let R=Math.cos(T),P=Math.sin(T),S=l[f-u]-h,M=1e9;for(let I=S;I<e.length/3;I++){let B=e[3*I],G=e[3*I+2];e[3*I]=Math.round(B*R-G*P),e[3*I+2]=Math.round(B*P+G*R),M=Math.min(M,e[3*I+2]);let K=n[2*I]/127,W=n[2*I+1]/127,$=1-Math.abs(K)-Math.abs(W);$<0&&([K,W]=[(1-Math.abs(W))*(K<0?-1:1),(1-Math.abs(K))*(W<0?-1:1)]);let st=y([K*R-$*P,W,K*P+$*R]);n[2*I]=st[0]*127,n[2*I+1]=st[1]*127}for(let I=S;I<e.length/3;I++)e[3*I+2]-=M};function N(){let T=h+e.length/3>65535?Uint32Array:Uint16Array,R=(P,S,M)=>{let I=new S(t[P].length+M.length);I.set(t[P]),I.set(M,t[P].length),t[P]=I};R("m.P",Int16Array,e),R("m.N",Int8Array,n),R("m.C",Uint8Array,s),R("m.K",Uint8Array,r),R("m.S",Uint8Array,o),R("m.U",Int8Array,c),R("m.I",T,l)}return{P:e,N:n,C:s,K:r,S:o,U:c,I:l,v0:h,q:x,oct:y,quad:p,box:g,face:E,round:C,tube:w,rod:m,make:a,decorate:v,lean:A,hue:_,done:N}}var ii=0,Ji=1,tr=2,Xr=3,Ul=4,Es=5,ta=6,Fl=7,p0=8,m0=(i,t,e)=>i<t?t:i>e?e:i;function g0({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let o=0;o<28;o++){let c=o/28*6.28319,l=(o+1)/28*6.28319,h=Math.cos,u=Math.sin;t([[.8*h(c),.8*u(c),0],[1*h(c),1*u(c),0],[1*h(l),1*u(l),0],[.8*h(l),.8*u(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,o=.71,c=.3,l=.12;for(let[h,u,x,p]of[[0,c,0,(o-l)/2],[0,c,(o+l)/2,o],[c+l,r,0,(o-l)/2],[c+l,r,(o+l)/2,o]])i(n+h,n+u,-.012,.012,s+x,s+p,27,0,0,235);i(n+c,n+c+l,-.014,.014,s,s+o,0,0,0,240),i(n,n+r,-.013,.013,s+(o-l)/2,s+(o+l)/2,0,0,0,240)})}function Bu(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,o=t["m.I"],c=t["m.P"],l=0,h=0;for(let u=s;u<s+r;u++){let x=o[u]*3;l=Math.max(l,c[x+2]),h=Math.max(h,Math.abs(c[x]),Math.abs(c[x+1]))}return n.size=[l/32767*8,h/32767*8]}var jo=3.05,x0=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function h_(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,o=i.b[0][1]/100,c=p=>{let g=p[0]/100-r,y=p[1]/100-o;return[Math.round((g*n+y*s)/jo),Math.round((-g*s+y*n)/jo)]},l=new Map,h=(p,g)=>p*4096+g,u=(p,g,y)=>{let d=h(p,g),f=l.get(d);if(!f){let a=(p-.5)*jo,v=(g-.5)*jo;l.set(d,f={x:r+a*n-v*s,y:o+a*s+v*n,z:y,to:new Set})}return f},x=[];for(let p=0;p<t;p++){let g=i.b[p],[y,d]=c(g),f=g[2]/100,a=[u(y,d,f),u(y+1,d,f),u(y+1,d+1,f),u(y,d+1,f)];for(let v=0;v<4;v++){let _=a[(v+1)%4];e([a[v].x,a[v].y],[_.x,_.y])&&(a[v].to.add(_),_.to.add(a[v]))}x.push({z:g[3],q:a})}return{B:x,all:[...l.values()].filter(p=>p.to.size)}}function u_(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let o=n[r];if(o===t)break;for(let c of o.to)e.has(c)||(e.set(c,o),n.push(c))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var Nl=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],Dl=i=>i<5?0:i<10?1:i<14?2:3,ea=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function v0(i,t,e,n,s=0,r=()=>!0,o=()=>!0){let c=Zi(i,t),l=h_(i,c,o),h=l.B.filter(a=>a.z>0&&a.z<4||a.z===5),u=l.B.filter(a=>a.z===4||a.z===0||a.z===1),x=[],p=x0[t.age<2?0:t.age<4?1:2],g=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(a=>[a[0]/100,a[1]/100,a[2]/100]);for(let a=0;a<c;a++){let v=i.b[a];if(v[3]===0)for(let[_,E]of Kp(i,v,t,n).entries()){if(!r(E.at[0],E.at[1]))continue;let C=Qo(s,v[5]+_,t.age);E.job==="serve"&&(C.m=Nl[Dl(s)][_===0?2:1]),C.k=E.scale*(/girl|boy/.test(C.m)?.63:.9),x.push({...C,at:E.at,job:E.job})}}let y=Math.round((n?46:80)*m0(.35+c/22,.4,1.5));if(!h.length||!u.length)return x;for(let a=0;a<y;a++){let v=h[Math.floor(mt(e*97+a,11)*h.length)],_=v.q[Math.floor(mt(e*97+a,12)*4)],E=mt(e*97+a,13)<(t.age<2?.42:t.age<4?.18:.07)&&g.length,C=null,w=null;if(E){w=g[Math.floor(mt(e*97+a,14)*g.length)];let S=1e9;for(let M of l.all){let I=Math.hypot(M.x-w[0],M.y-w[1]);I<S&&(S=I,C=M)}if(!C||!o([C.x,C.y],w))continue}else C=u[Math.floor(mt(e*97+a,15)*u.length)].q[Math.floor(mt(e*97+a,16)*4)];let m=u_(_,C);if(!m||m.length+(w?1:0)<2)continue;let A=(mt(e*97+a,17)<.5?-1:1)*(.3+.08*mt(e*97+a,37)),N=m.map((S,M)=>{let I=m[Math.min(m.length-1,M+1)],B=m[Math.max(0,M-1)],G=Math.hypot(I.x-B.x,I.y-B.y)||1;return[S.x-(I.y-B.y)/G*A,S.y+(I.x-B.x)/G*A,S.z]});w&&N.push([w[0]+(mt(a,18)-.5)*1.2,w[1]+(mt(a,19)-.5)*1.2,w[2]]);let T=[0];for(let S=1;S<N.length;S++)T.push(T[S-1]+Math.hypot(N[S][0]-N[S-1][0],N[S][1]-N[S-1][1]));let R=T[T.length-1],P=E&&s<5?"farmer":Nl[Dl(s)][Math.floor(mt(a,20)*6)];x.push({m:P,p:N,L:T,len:R,v:.46+.24*mt(a,21),rest:3+7*mt(a,22),s:0,phase:mt(e*97+a,23)*(2*R/.6+16),c:p[Math.floor(mt(a,24)*p.length)],k:(/girl|boy/.test(P)?.68:.95)+.12*mt(a,25)})}let d=Math.cos(i.a/1e3),f=Math.sin(i.a/1e3);for(let[a,{type:v}]of Pl(i,t)){let _=i.b[a],E=v==="parks"?.05:v==="services"?-.39:.82,C=v==="parks"?-.87:v==="services"?-1.1:-1.19,w=Du(i),m=Math.cos(w),A=Math.sin(w);for(let N of[-1,1]){let T=E+N*.185,R=w+(N>0?Math.PI:0),P=Qo(s,e*97+a*2+N,t.age);x.push({...P,at:[_[0]/100+T*m-C*A,_[1]/100+T*A+C*m,_[2]/100+.07,R]})}}if(l.all.length)for(let a=0;a<(n?7:12);a++){let v=l.all[Math.floor(mt(e*53+a,31)*l.all.length)],_=mt(e*53+a,32)<.5?-1:1,E=mt(e*53+a,38)<.5?-1:1,C=mt(e*53+a,39)<.5,w=T=>{let R=C?E*T:_*.345,P=C?_*.345:E*T;return[v.x+R*d-P*f,v.y+R*f+P*d]},m=w(.62),A=w(1.1);if(!r(...m)||!r(...A))continue;let N=Math.atan2(A[1]-m[1],A[0]-m[0]);for(let T of[1,-1]){let R=T>0?m:A;x.push({m:Nl[Dl(s)][Math.floor(mt(a*2+(T>0?1:0),33)*5)],at:[R[0],R[1],v.z+.05,N+(T>0?0:Math.PI)],phase:9*mt(a*2+(T>0?1:0),34),c:p[Math.floor(mt(a*2+(T>0?1:0),35)*p.length)],k:.95+.12*mt(a,36)})}}if(c>i.core){let a=i.b.slice(i.core,c),v=(_,E,C)=>{let w=-1/0;for(let m of a){let A=_-m[0]/100,N=E-m[1]/100,T=Math.max(Math.abs(A*d+N*f),Math.abs(N*d-A*f))-jo*.5;if(T>=.3)continue;let R=m[2]/100+.05;T<=0?w=Math.max(w,R):R>C&&(w=Math.max(w,C+(R-C)*(1-T/.3)))}return w===-1/0?C:w};for(let _ of x)_.at?_.at[2]=v(_.at[0],_.at[1],_.at[2]):_.pavement=v}return x}var Qo=(i,t,e=0)=>{let n=Nl[Dl(i)][Math.floor(mt(t,40)*6)],s=x0[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(mt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*mt(t,42),phase:9*mt(t,43)}};function ku(i,t){if(i.job){let[_,E,C,w]=i.at,m=i.job==="serve",A=Math.sin(t*.82+i.phase);return[_,E,C,w+.18*A,1,0,m||A>.64?p0:ii]}if(i.at){let[_,E,C,w]=i.at,m=i.phase||0,A=Math.sin(t*.43+m*3)>.941,N=i.act!==void 0?Math.sin(t*.59+m)>.84?ii:i.act:A?Es:ii;return[_,E,C,w+(N===ii?.17:.06)*Math.sin(t*.72+m),1,0,N]}let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,o=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,o=!0}let c=i.L,l=0;for(;l<c.length-2&&c[l+1]<r;)l++;let h=i.p[l],u=i.p[l+1],x=c[l+1]-c[l]||1,p=m0((r-c[l])/x,0,1),g=u[0]-h[0],y=u[1]-h[1],d=h[0]+g*p,f=h[1]+y*p,a=h[2]+(u[2]-h[2])*p+.05,v=p<.5?l:l+1;if(v>0&&v<c.length-1){let _=c[v]-c[v-1],E=c[v+1]-c[v],C=Math.min(.29,_*.49,E*.49);if(Math.abs(r-c[v])<C){let w=i.p[v],m=i.p[v-1],A=i.p[v+1],N=.5+.5*(r-c[v])/C,T=1-N,R=(w[0]-m[0])/_,P=(w[1]-m[1])/_,S=(A[0]-w[0])/E,M=(A[1]-w[1])/E;d=w[0]+C*(N*N*S-T*T*R),f=w[1]+C*(N*N*M-T*T*P),g=T*R+N*S,y=T*P+N*M}}return[d,f,i.pavement?i.pavement(d,f,a):a,Math.atan2(y,g)+(o?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),o?i.len-r:r,Ji]}function zu(i,t=!1){let{idx:e,n}=i,s=new Uint8Array((n+e.length)*16);s.set(i.points);let r=new Int8Array(s.buffer),o=new Uint16Array(s.buffer),c=new Float32Array(3*n);for(let v=0;v<n;v++){let _=r[v*16+6]/127,E=r[v*16+7]/127,C=1-Math.abs(_)-Math.abs(E);if(C<0){let m=_;_=(1-Math.abs(E))*(m<0?-1:1),E=(1-Math.abs(m))*(E<0?-1:1)}let w=1/Math.hypot(_,E,C);c[3*v]=_*w,c[3*v+1]=E*w,c[3*v+2]=C*w}let l=new Map,h=new Uint32Array(e.length*4),u=((t?.046:.072)*8191/i.span)**2,x=n,p=0;function g(v,_){let E=v<_?v*n+_:_*n+v,C=l.get(E);if(C!==void 0)return C;let w=16*v,m=16*_,A=8*v,N=8*_,T=o[N]-o[A],R=o[N+1]-o[A+1],P=o[N+2]-o[A+2];if(T*T+R*R+P*P<u)return-1;let S=v*3,M=_*3,I=c[S],B=c[S+1],G=c[S+2],K=c[M],W=c[M+1],$=c[M+2],st=I*K+B*W+G*$;if(st<.4||st>.99975)return-1;let ft=s[w+12],tt=s[w+13],X=s[m+12],lt=s[m+13],Mt=ft,bt=tt,wt=s[w+14],Tt=s[m+14];if(ft===tt||wt===255)if(wt=255,ft===X)bt=lt;else if(ft===lt)bt=X,Tt=255-Tt;else if(X===lt||Tt===255)bt=X,Tt=0;else return-1;else if(X===lt||Tt===255){if(X!==ft&&X!==tt)return-1;Tt=X===ft?255:0}else if(X===tt&&lt===ft)Tt=255-Tt;else if(X!==ft||lt!==tt)return-1;let ne=x++,Pt=ne*16,ie=(I*T+B*R+G*P)*.125,Ee=(K*T+W*R+$*P)*.125;for(let ye=0;ye<3;ye++){let Un=(o[A+ye]+o[N+ye])*.5-ie*c[S+ye]+Ee*c[M+ye];o[8*ne+ye]=Math.max(0,Math.round(Un))}let me=I+K,qe=B+W,Xe=G+$,dn=Math.abs(me)+Math.abs(qe)+Math.abs(Xe);if(me/=dn,qe/=dn,Xe<0){let ye=me;me=(1-Math.abs(qe))*(ye<0?-1:1),qe=(1-Math.abs(ye))*(qe<0?-1:1)}r[Pt+6]=Math.round(127*me),r[Pt+7]=Math.round(127*qe);for(let ye=8;ye<12;ye++)s[Pt+ye]=Math.round((s[w+ye]+s[m+ye])*.5);return s[Pt+12]=Mt,s[Pt+13]=bt,s[Pt+14]=Math.round((wt+Tt)*.5),l.set(E,ne),ne}function y(v,_,E){h[p++]=v,h[p++]=_,h[p++]=E}function d(v,_,E,C){y(v,C,E),y(C,_,E)}function f(v,_,E,C,w){y(C,_,w),y(v,C,E),y(C,w,E)}let a=new Map;for(let[v,_,E]of i.chunks){let C=p;for(let w=_;w<_+E;w+=3){let m=e[w],A=e[w+1],N=e[w+2],T=g(m,A),R=g(A,N),P=g(N,m);T>=0&&R>=0&&P>=0?(y(m,T,P),y(T,A,R),y(P,R,N),y(T,R,P)):T>=0&&R>=0?f(m,A,N,T,R):R>=0&&P>=0?f(A,N,m,R,P):P>=0&&T>=0?f(N,m,A,P,T):T>=0?d(m,A,N,T):R>=0?d(A,N,m,R):P>=0?d(N,m,A,P):y(m,A,N)}a.set(_,[C,p-C])}return{points:s.slice(0,16*x),idx:h.slice(0,p),ranges:a,n:x}}var Ol=6.2;function y0(i,{mesh:t,own:e,small:n}){let s=zu(i,!0),r=s.n,o=s.points,c=new Uint8Array(o.length),l=i.bones.map(_=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[_]||[0,0,0]);c.set(o);for(let _=0;_<r;_++){let E=_*16,C=o[E+14]/255,w=[0,0,0,0,0],m=[0,0,0,0,0],A=0;for(let[T,R]of[[o[E+12],C],[o[E+13],1-C]]){let[P,,S]=l[T];w[P]+=R,m[P]+=S*R,T>0&&T<9&&(A+=R)}let N=0;for(let T=1;T<5;T++)w[T]>(N?w[N]:0)&&(N=T);c[E+12]=N,c[E+13]=255*(N>2?Math.abs(w[3]-w[4]):w[N]),c[E+14]=255*m[N],c[E+15]=255*A}let h=new Ii(new Uint16Array(c.buffer),8),u=new Ii(c,16),x=new oi(h,3,0,!0),p=new Ii(new Int8Array(c.buffer),16),g=new oi(p,2,6,!0),y=new oi(u,4,8,!0),d=new oi(u,4,12,!1),f=new pe(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),a={},v=n?90:150;for(let[_,E,C]of i.chunks){let w=new Ki,m=i.joints[_],A=M=>{let I=new Ms(new Float32Array(v*4),4);return I.setUsage(Gr),w.setAttribute(M,I),I},N=(M,I)=>[(m[M+"R"][1]+m[M+"L"][1])/2,(m[M+"R"][2]+m[M+"L"][2])/2],[T,R]=s.ranges.get(E),P=new(s.n>65535?Uint32Array:Uint16Array)(C+R);P.set(i.idx.subarray(E,E+C)),P.set(s.idx.subarray(T,T+R),C),w.setIndex(new we(P,1)),w.setAttribute("position",x),w.setAttribute("aO",g),w.setAttribute("aC",y),w.setAttribute("aB",d);let S={c:0,g:w,P:A("iP"),R:A("iR"),A:A("iA")};S.m=t(w,e(hp,Cu,{uL:{value:f},uJ:{value:new pe(...N("S"),...N("E"))},uK:{value:new pe(...N("H"),...N("K"))}}),1),w.instanceCount=0,S.m.visible=!1,a[_]=S,S.m.onBeforeRender=(M,I,B)=>{let G=S.P.array,K=B.position,W=M.domElement.height*B.projectionMatrix.elements[5]*Ol/(n?104:80),$=!1;for(let st=0;st<4*S.c;st+=4)if((K.x-G[st])**2+(K.y-G[st+1])**2+(K.z-G[st+2])**2<(G[st+3]*W)**2){$=!0;break}w.setDrawRange($?C:0,$?R:C)}}return{has:_=>!!a[_],kinds:Object.keys(a),clear(){for(let _ in a)a[_].c=0},add(_,E,C,w,m,A,N=0,T=0,R=[.6,.6,.6],P=13){let S=a[_];if(!S||S.c>=v)return;let M=4*S.c++;S.P.array.set([E,C,w,m/Ol],M),S.R.array.set([Math.cos(A),Math.sin(A),T%6283.1853,N],M),S.A.array.set([R[0],R[1],R[2],P],M)},flush(){for(let _ in a){let E=a[_];if(E.g.instanceCount=E.c,E.m.visible=E.c>0,E.c)for(let C of[E.P,E.R,E.A])C.clearUpdateRanges(),C.addUpdateRange(0,E.c*4),C.needsUpdate=!0}}}}function _0(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let u=zu(s),x=new en,p=u.points,g=new Ii(new Uint16Array(p.buffer,p.byteOffset,p.length/2),8),y=new Ii(p,16),d=new Ii(new Int8Array(p.buffer,p.byteOffset,p.length),16),f=new Uint32Array(s.idx.length+u.idx.length);return f.set(s.idx),f.set(u.idx,s.idx.length),x.userData.ranges=u.ranges,x.setAttribute("position",new oi(g,3,0,!0)),x.setAttribute("aO",new oi(d,2,6,!0)),x.setAttribute("aC",new oi(y,4,8,!0)),x.setAttribute("aB",new oi(y,4,12,!1)),x.setIndex(new we(f,1)),x})()),o=new Float32Array(252),c={uL:{value:new pe(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:o},uAt:{value:new pe},uTo:{value:new pe}},l=e(up,fp,c),h=[0,1,2,3,4].map(()=>{let u=t(r,l,1);return u.visible=!1,u});return{P:i,show(u,x,p,g,y,d,f){i.matrices(f).forEach((v,_)=>o.set(v,_*12)),c.uAt.value.set(u,x,p,g/Ol),c.uTo.value.set(Math.cos(y),Math.sin(y),d,0);let a=i.parts();h.forEach((v,_)=>{v.visible=!!a[_],a[_]&&(v.range=a[_])})},ready(){h.forEach(u=>u.onBeforeRender=(x,p,g)=>{let[y,d]=u.range,f=g.position,a=c.uAt.value;if(x.domElement.height*g.projectionMatrix.elements[5]*a.w*Ol>220*Math.hypot(f.x-a.x,f.y-a.y,f.z-a.z)){let[_,E]=r.userData.ranges.get(y);r.setDrawRange(s.idx.length+_,E)}else r.setDrawRange(y,d)})},hide(){h.forEach(u=>u.visible=!1)},gone(){h.forEach(u=>n.remove(u)),l.dispose()}}}var ji=3.05,hi=.145,ui=.37,Fi=ji-2*ui,Vu=(i,t,e)=>i<t?t:i>e?e:i,f_={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function M0(i){let{make:t,box:e,round:n,tube:s,rod:r,hue:o}=i;Jp(i);let c=34,l=46,h=32,u=47,x=11,p=3,g=27,y=o("#2b2d31"),d=o("#f3ead6"),f=o("#c79a5b"),a=o("#5fd08a"),v=(w,m,A,N,T,R=x)=>{s(1,[w,m-T,A],N,N,2*T,y,{n:12});let P=m<0?-1:1;s(1,[w,m+P*T-(P<0?.003:0),A],N*.58,N*.58,.003,R,{n:8})},_=(w,m,A,N)=>{let R=(P,S,M)=>[w+S*Math.cos(P),m+M,A+S*Math.sin(P)];for(let P=0;P<14;P++){let S=P/14*6.28319,M=(P+1)/14*6.28319;r(R(S,N,0),R(M,N,0),.016,y,4)}for(let P=0;P<3;P++){let S=P*1.0472+.3;r(R(S,N,0),R(S+3.14159,N,0),.005,x,3)}r([w,m-.022,A],[w,m+.022,A],.018,x,5)},E=(w,m)=>{r([w,-.105,m],[w,.105,m],.011,x,4);for(let A of[-1,1])r([w-.002,A*.105,m],[w-.045,A*.115,m-.004],.014,y,4)},C=w=>()=>{let m=(A,N,T=.014)=>r(A,N,T,0,5,T,9);_(-.225,0,.15,.15),_(.235,0,.15,.15),m([-.225,.014,.15],[-.03,.014,.14]),m([-.03,0,.14],[-.092,0,.345]),m([-.03,0,.14],[.15,0,.33]),m([-.085,0,.32],[.148,0,.345]),m([-.225,0,.15],[-.088,0,.33],.01),m([.143,0,.405],[.235,0,.15],.015),r([.143,0,.4],[.128,0,.455],.011,x,4),E(.122,.458),e(-.15,-.03,-.034,.034,.345,.372,l,0,.008),e(-.33,-.13,-.03,.03,.312,.322,c),s(1,[-.03,-.028,.14],.036,.036,.056,c,{n:8}),w&&(e(.205,.335,-.07,.07,.325,.425,f,0,-.012),e(.211,.329,-.064,.064,.4255,.4265,l))};t("bike",C(!1)),t("bikeb",C(!0)),t("boxbike",()=>{let w=(m,A,N=.014)=>r(m,A,N,0,5,N,9);_(-.3,0,.15,.15);for(let m of[-1,1])_(.3,m*.205,.13,.13);w([-.3,.014,.15],[-.11,.014,.14]),w([-.11,0,.14],[-.165,0,.345]),w([-.11,0,.14],[.08,0,.23]),w([-.3,0,.15],[-.16,0,.33],.01),r([.08,0,.23],[.045,0,.44],.013,x,4),E(.04,.446),e(-.225,-.105,-.034,.034,.345,.372,l,0,.008),s(1,[-.11,-.028,.14],.036,.036,.056,c,{n:8}),e(.095,.505,-.165,.165,.105,.3,0,9,-.018),e(.112,.488,-.15,.15,.3005,.3015,l),r([.3,-.185,.13],[.3,.185,.13],.012,c,4)}),t("oldcar",()=>{e(-.1,.096,-.032,.032,.024,.036,c),e(-.104,.026,-.039,.039,.034,.07,0,9,.002),e(.026,.09,-.024,.024,.034,.064,0,9,.004),e(.089,.094,-.021,.021,.03,.062,x,0,.002),e(-.094,.02,-.036,.036,.07,.098,h,0,.003);for(let w of[-.094,-.038,.016])for(let m of[-1,1])e(w,w+.006,m<0?-.0385:.034,m<0?-.034:.0385,.07,.098,0,9);e(-.101,.028,-.04,.04,.098,.107,l,0,.006);for(let w of[-1,1]){let m=w<0?-.054:.034,A=w<0?-.034:.054;for(let N of[.06,-.066])e(N-.034,N+.034,m,A,.046,.055,0,9,.004),v(N,w*.045,.025,.025,.006,d);e(-.04,.034,m,A,.026,.031,c),s(0,[.078,w*.031,.06],.0085,.01,.014,x,{n:8,cap:u})}s(0,[-.112,0,.056],.021,.021,.008,y,{n:12}),s(0,[-.114,0,.056],.012,.012,.003,d,{n:8})}),t("bus",()=>{e(-.205,.205,-.052,.052,.026,.072,0,9,.002),e(-.202,.202,-.05,.05,.072,.108,h);for(let w of[-.202,-.137,-.072,-.007,.058,.123,.194])e(w,w+.008,-.0515,.0515,.072,.108,d);e(-.205,.205,-.052,.052,.106,.123,d,0,.007),e(-.206,.206,-.0528,.0528,.068,.0725,d),e(.2045,.2065,-.03,.03,.109,.118,u,0,.001);for(let w of[-1,1]){e(.2045,.207,w*.036-.008,w*.036+.008,.036,.046,u),e(-.207,-.2045,w*.036-.008,w*.036+.008,.036,.046,g);for(let m of[.128,-.118])v(m,w*.046,.026,.026,.008)}}),t("puff",()=>{let w=[];for(let m=0;m<=6;m++){let A=(m/6-.5)*3.14159;w.push([Math.cos(A),Math.sin(A),0])}n(w,{n:8,k:9})}),t("charger",()=>{e(-.03,.03,-.022,.022,0,.3,d,0,.003),e(.0295,.032,-.014,.014,.205,.265,a),e(-.034,.034,-.026,.026,.3,.314,c),r([.028,0,.15],[.07,.012,.055],.008,c,4),r([.07,.012,.055],[.03,.03,.12],.008,c,4)})}function S0(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,o=i.b[0][1]/100,c=new Map,l=[],h=(u,x,p)=>{let g=u*4096+x,y=c.get(g);if(!y){let d=(u-.5)*ji,f=(x-.5)*ji;c.set(g,y={x:r+d*n-f*s,y:o+d*s+f*n,z:p,out:[],by:null})}return y};for(let u=0;u<t;u++){let x=i.b[u];if(x[4]!==15)continue;let p=x[0]/100-r,g=x[1]/100-o,y=Math.round((p*n+g*s)/ji),d=Math.round((-p*s+g*n)/ji),f=x[2]/100,a=[h(y,d+1,f),h(y+1,d+1,f),h(y+1,d,f),h(y,d,f)],v=a.map((_,E)=>{let C=a[(E+1)%4],w=[(C.x-_.x)/ji,(C.y-_.y)/ji];return{A:_,B:C,d:w,r:[w[1],-w[0]],z:f,on:[]}});if(v.every(_=>[.1,.5,.9].every(E=>e(_.A.x+_.d[0]*E*ji+_.r[0]*.2,_.A.y+_.d[1]*E*ji+_.r[1]*.2))))for(let _ of v)_.A.out.push(_),l.push(_)}return l}function d_(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*ui,2*ui]:e<-.5?[3.14159*hi,4*hi]:n>0?[1.5708*(ui-hi),1.657*(ui-hi)]:[1.5708*(ui+hi),1.657*(ui+hi)]}function p_(i,t){let e=i.a,n=i.to;if(t<=Fi){let C=ui+t;return[e.A.x+e.d[0]*C+e.r[0]*hi,e.A.y+e.d[1]*C+e.r[1]*hi,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,o=Vu((t-Fi)/s,0,1),c=e.B,l=c.x-e.d[0]*ui+e.r[0]*hi,h=c.y-e.d[1]*ui+e.r[1]*hi,u=c.x+n.d[0]*ui+n.r[0]*hi,x=c.y+n.d[1]*ui+n.r[1]*hi,p=o*o,g=p*o,y=2*g-3*p+1,d=g-2*p+o,f=3*p-2*g,a=g-p,v=6*p-6*o,_=3*p-4*o+1,E=3*p-2*o;return[y*l+d*r*e.d[0]+f*u+a*r*n.d[0],y*h+d*r*e.d[1]+f*x+a*r*n.d[1],Math.atan2(v*(h-x)+_*r*e.d[1]+E*r*n.d[1],v*(l-u)+_*r*e.d[0]+E*r*n.d[0])]}var er=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Cs={old:er(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:er(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:er(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:er(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:er(["#e3a52f"]),newbus:er(["#4fb889"]),box:er(["#d8543f","#3d7fb5","#e9b949"])};function b0(i,t,e,n,s,r){let o=[];if(i.length<4)return o;let c=n>1,l=c?e<8?.24:e<11?.34:.46:e<4?.2:.34,h=Math.min(s?34:52,Math.max(2,Math.round(i.length*l)));for(let u=0;u<h;u++){let x=mt(t*61+u,71),p=mt(t*61+u,72),g="cart";if(c){let _=e<11?.34:e<16?.24:.36,E=.11,C=e<8?0:.07,w=e<9?.12:0;g=x<_?e>=14&&x<_*.34?"boxbike":p<.5?"bike":"bikeb":x<_+E?"lorry":x<_+E+C?"bus":x<_+E+C+w?"cart":e<11?"oldcar":"car"}else e>=4&&x<(e<5?.3:.62)&&(g=p<.6?"bike":"bikeb");let y=n===5||n===4&&g==="car",d=g==="oldcar"?Cs.old:g==="car"?y?Cs.clean:Cs.petrol:g.startsWith("bike")?Cs.bike:g==="boxbike"?Cs.box:g==="bus"?n===5?Cs.newbus:Cs.bus:Cs.petrol,f=i[Math.floor((u+.15+.7*mt(t*61+u,73))/h*i.length)%i.length],a=f_[g];if(f.on.some(_=>_.k!==void 0))continue;let v={id:t*61+u,k:g,a:f,s:.3+1.2*p,f:a[2]*(.94+.12*mt(t*61+u,74)),now:0,way:9*p,turns:0,big:0,len:a[1],size:a[0],c:d[Math.floor(mt(t*61+u,75)*d.length)],smoke:c&&!y&&/car|lorry|bus/.test(g),wait:0,hold:0,free:0};v.model=qr(g,e,r?.k,mt(v.id,76)),w0(v),f.on.push(v),o.push(v)}for(let u of i)u.on.length=0;return o}function w0(i){let t=i.a.B.out,e=t.filter(o=>o.d[0]*i.a.d[0]+o.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(o=>o.d[0]*i.a.d[0]+o.d[1]*i.a.d[1]>.5),r=mt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(mt(i.id*7+i.turns,82)*n.length)],i.bend=d_(i.a,i.to)}function T0(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,o=s.bend[0],c=s.a.B,l=9;for(let x of s.a.on)x!==s&&x.s>s.s&&(l=Math.min(l,x.s-x.len/2-r));if(s.s>Fi-1.6)for(let x of s.to.on)x!==s&&(l=Math.min(l,Fi+o+x.s-x.len/2-r));if(c.out.length>1&&s.s<Fi&&r>Fi-.55&&c.by!==s&&(!c.by||s.hold>4.5?(c.by=s,s.at=c,s.hold=0):(s.hold+=t,l=Math.min(l,Fi-.06-r))),s.at&&s.at!==c&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let x=Math.cos(s.p[2]),p=Math.sin(s.p[2]),g=9;for(let y of e){let d=y[1]-s.p[0],f=y[2]-s.p[1],a=d*x+f*p;a>s.len*.35&&a<s.len/2+.55&&Math.abs(f*x-d*p)<.19&&(g=Math.min(g,a-s.len/2-.14))}g<9?(l=Math.min(l,g),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let h=n&&n(s)?0:s.f*(s.s>Fi?.8:1)*Vu((l-.1)/.45,0,1);s.now+=Vu(h-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let u=s.now*t;s.s+=u,s.way+=u,s.big=Math.min(1,s.big+t*1.5),s.s>=Fi+o&&(s.s-=Fi+o,s.a=s.to,w0(s))}for(let s of i)s.a.on.length=0,s.p=p_(s,s.s),s.z=s.a.z}var Gu=[1,1,1],Vl=2*Math.PI,Bl=34,fi=10,Rs=11,Oi=12,m_=32,g_=30,x_=26,na=27,Yr=33,Hu=28,Kr=17,nr=20,kl=19,v_=9,A0=.137,zl=[-.73,-.193,.403],qu=[-.895,0,.543];function E0(i){let{make:t,box:e,tube:n,rod:s,round:r,face:o,hue:c}=i,l=c("#c8743c"),h=c("#4f9788"),u=c("#5fd08a"),x=(a,v,..._)=>{for(let E=1;E<_.length;E++){let C=_[E-1],w=_[E];s(C,w,v,a,7),E+1<_.length&&n(2,[w[0],w[1],w[2]-v],v*1.04,v*1.04,v*2,a,{n:7})}},p=(a,v,_)=>{n(2,[a,v,.046],.025,.016,_,fi,{n:6}),s([a,v,_],[a,v-.16,_],.017,fi),e(a-.056,a+.056,v-.205,v-.115,_-.034,_+.014,fi),e(a-.036,a+.036,v-.19,v-.126,_-.046,_-.035,47,13)};function g(a,v,_){n(1,[a,v,_],.065,.065,.044,fi,{n:10,cap:Yr}),s([a,v-.006,_],[a+.024,v-.006,_+.032],.006,na,4),s([a,v+.018,_-.135],[a,v+.018,_-.04],.012,Rs)}function y(a){if(e(-1.36,1.36,-.715,.35,-.21,.045,a?v_:kl),a){for(let v of[-.685,-.31])e(-1.31,1.31,v,v+.026,.046,.048,Hu);for(let v=0;v<7;v++){let _=-1.24+v*.085;o([[_,-.266,.049],[_+.035,-.266,.049],[_+.102,-.2,.049],[_+.067,-.2,.049]],Bl)}}else for(let v=0;v<8;v++){let _=-1.346+v*.337;e(_,_+.331,-.714,.34,.045,.055,v%3===0?21:nr)}}t("indProcess",()=>{y(!0),e(-1.235,-.555,-.265,.265,.046,.481,h);for(let a=0;a<5;a++)e(-1.16,-.63,-.286,-.264,.13+a*.055,.154+a*.055,fi);n(2,[qu[0],0,.469],.261,.261,.049,Bl,{n:16}),n(2,[qu[0],0,.475],.268,.268,.096,Rs,{n:16,cap:-1});for(let a of[-.43,.44]){for(let v of[-.1,.137])e(a-.022,a+.022,v-.022,v+.022,.049,.714,fi);for(let v of[.286,.682])e(a-.024,a+.024,-.174,.2,v,v+.034,Rs)}s([-.43,.15,.13],[.44,.15,.546],.021,Kr),s([-.43,.15,.546],[.44,.15,.13],.021,Kr);for(let[a,v,_]of[[.352,-.1,g_],[.362,.088,Oi],[.758,.095,l],[.762,-.092,Yr]]){x(_,.039,[-.62,v,a],[.79,v,a]);for(let E of[-.28,.235])n(0,[E,v,a],.059,.059,.046,Kr,{n:8,cap:-1});a>.6&&x(_,.039,[-.62,v,a],[-.62,v,.46])}r([[.17,.055,fi],[.17,.126,Oi],[.215,.2,Oi],[.215,.787,h],[.215,.861,Oi],[.19,.94,Oi],[.11,1.013,Oi],[.005,1.036,Oi]],{x:.906,n:14});for(let a of[.307,.701])n(2,[.906,0,a],.223,.223,.026,Kr,{n:14,cap:-1});x(Rs,.033,[.91,0,.98],[.91,0,1.175],[.91,.54,1.175],[.91,.54,.11]);for(let a of[1.149,1.276])s([a,-.052,.05],[a,-.052,1.05],.013,Hu);for(let a=0;a<8;a++)s([1.145,-.052,.136+a*.11],[1.28,-.052,.136+a*.11],.011,Hu,4);e(-.213,.167,-.243,-.154,.121,.398,Kr),e(-.191,.147,-.252,-.242,.216,.375,x_),e(-.166,.026,-.258,-.253,.244,.347,43,13);for(let a of[-.132,-.018,.092])n(1,[a,-.258,.167],.023,.023,.02,a<0?u:na,{n:6});g(.893,-.237,.594),p(-1.26,.187,1.05)}),t("indFan",()=>{n(2,[0,0,-.045],.065,.05,.083,Rs,{n:10});let a=(v,_,E)=>[_*Math.cos(v),_*Math.sin(v),E];for(let v=0;v<6;v++){let _=v/6*Vl;o([a(_,.048,-.018),a(_+.084,.24,-.018),a(_+.39,.228,.017),a(_+.56,.049,.01)],Oi)}}),t("indPower",()=>{y(!0);for(let a of[-.88,.88]){e(a-.31,a+.31,-.259,.234,.05,.454,25);for(let v=0;v<7;v++)e(a-.26+v*.082,a-.23+v*.082,-.3,-.24,.118,.41,Rs);for(let v of[-.204,0,.204])r([[.045,.452,fi],[.035,.488,Yr],[.054,.552,Yr],[.035,.567,Yr],[.054,.627,Yr],[.019,.64,l],[.019,.738,l]],{x:a+v,n:6}),s([a+v,0,.709],[a+v,.562,.457],.012,Bl,4)}e(-.28,.28,-.227,.194,.046,.625,Rs),e(-.255,.255,-.246,-.227,.08,.56,45),e(-.166,.166,-.25,-.246,.315,.497,m_);for(let a of[-.11,0,.11])e(a-.032,a+.032,-.258,-.251,.363,.451,a===0?28:u,13);e(-.301,.301,-.25,.214,.59,.65,na),p(-1.265,.174,.973)}),t("indSteam",()=>{y(!1);for(let a of[-.745,-.283,.182])e(a-.08,a+.08,-.185,.177,.055,.398,fi);n(1,[-.73,-.234,.403],.052,.052,.506,Rs,{n:8}),n(0,[-.284,-.195,.403],.127,.127,.573,h,{n:12});for(let a of[-.28,.224])n(0,[a,-.195,.403],.147,.147,.05,l,{n:12});e(.406,1.188,-.263,.29,.055,.275,5),n(0,[.409,.018,.485],.241,.241,.782,fi,{n:14});for(let a of[.426,.78,1.105])n(0,[a,.018,.485],.25,.25,.053,l,{n:14,cap:-1});n(2,[.924,0,.64],.1,.079,.52,Bl,{n:10}),n(2,[.924,0,1.124],.115,.115,.063,l,{n:10}),x(l,.039,[.591,0,.639],[.591,0,.906],[.046,0,.906],[.046,-.195,.906],[.046,-.195,.447]),g(.719,-.248,.554);for(let a of[-1.207,-.37,.337,1.23])s([a,-.362,.05],[a,-.362,.312],.016,Kr);s([-1.207,-.362,.31],[1.23,-.362,.31],.016,l)});let d=i.I.length;t("indWheel",()=>{n(1,[0,-.067,0],.073,.073,.15,l,{n:10});for(let a=0;a<18;a++){let v=a*Vl/18,_=(a+1)*Vl/18,E=(C,w)=>[C*Math.cos(w),0,C*Math.sin(w)];s(E(.316,v),E(.316,_),.039,na,6),a%3===0&&s(E(.046,v),E(.315,v),.022,na,6)}n(1,[A0,-.132,0],.032,.032,.144,Oi,{n:8})});let f=i.I.slice(d);t("indStop",()=>i.I.push(...f)),t("indYoke",()=>{for(let a of[-.052,.052])e(a-.017,a+.017,-.103,-.063,-.188,.188,l);for(let a of[-.182,.182])e(-.074,.074,-.103,-.063,a-.016,a+.016,l);n(0,[.058,-.081,0],.029,.029,.595,Oi,{n:8})}),t("indMill",()=>{y(!1);for(let a of[-1.218,-.285])e(a-.038,a+.038,.061,.14,.05,.947,kl),s([a,.11,.584],[a,-.292,.875],.028,kl,4);for(let a=0;a<7;a++){let v=-1.337+a*.168;o([[v,-.344,.85],[v+.164,-.344,.85],[v+.164,.316,1.01],[v,.316,1.01]],a%2?20:35)}for(let[a,v,_]of[[-1.026,-.109,0],[-.68,-.103,0],[-.348,-.118,0],[-.86,-.119,.303]])r([[.1,.055,2],[.159,.134,2],[.14,.291,2],[.033,.352,19],[.04,.38,2],[.072,.41,2],[0,.43,2]],{x:a,y:v,z:_,n:7});for(let a of[.311,.749])r([[.151,.056,nr],[.172,.108,fi],[.181,.14,nr],[.18,.307,fi],[.171,.346,nr],[.157,.405,nr],[.001,.406,nr]],{x:a,y:-.069,n:10});for(let a of[.894,1.205])s([a,-.14,.35],[a,.564,.927],.043,kl,4);o([[.895,-.15,.297],[1.205,-.15,.297],[1.205,.564,.884],[.895,.564,.884]],nr)})}var y_={mill:["indMill",.65,.53],watermill:["indMill",.72,.56],power1:["indSteam",.57,.82],coal:["indProcess",.88,1],woodst:["indProcess",.45,.82],oilst:["indProcess",.49,.84],gasst:["indProcess",.79,.75],electro:["indProcess",.86,.88],efuel:["indProcess",.55,.94],ammonia:["indProcess",.62,.91],h2st:["indProcess",.48,.76],capture:["indProcess",.51,.55],dac:["indProcess",.51,.72],nuclear:["indProcess",1.14,1],solheat:["indProcess",1.05,.9],geo:["indProcess",.76,.61],soec:["indProcess",.62,.82],char:["indProcess",.59,.72],arc:["indProcess",.94,.79],pyro:["indProcess",.94,.79],split:["indProcess",.94,.79],biogas:["indProcess",.65,.7],heatpumps:["indProcess",.44,.62],battery:["indPower",.43,.55],solar:["indPower",.86,.76],tower:["indPower",.2,.38],tower0:["indPower",.2,.36],hydro:["indPower",.7,.43],abroad:["indPower",.92,.85]},Wu=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function C0({HANDS:i,STAND:t,WALK:e,WORK:n}){let s=[],r=[],o;function c(h,u){s.length=0,o=i(u.t);for(let[x,p]of h){let g=y_[p.m];if(!g||p.t>=13||p.t0>=1e8||p.t1>0||p.s<=0||/^p\d/.test(x))continue;let[y,d,f]=g,a=Math.cos(p.a),v=Math.sin(p.a),_=p.s*f,E=-d*p.s-.3*_,C=p.x-v*E,w=p.y+a*E,m=x.split(/[0-9]/,1)[0],A=u.areas[p.t],N=/^(coal|gasst|woodst|oilst)$/.test(m),T=N&&u.t<10?"indSteam":y,R=N?A.burn[m]>0:T==="indMill"||m==="net"||A.light>0;s.push({p,model:T,s:_,c:a,u:v,x:C,y:w,z:p.z+.02,on:R,d:0})}}function l({cur:h,T:u,small:x,still:p,high:g,crowd:y,blob:d,emit:f}){if(h.d>96||!s.length)return;let a=h.d*.65+3,v=g?x?5:9:3;r.length=0;for(let _ of s)u<_.p.t0+.8||(_.d=(h.x-_.x)**2+(h.y-_.y)**2,_.d<a*a&&r.push(_));r.sort((_,E)=>_.d-E.d);for(let _=0;_<Math.min(r.length,v);_++){let{p:E,model:C,s:w,c:m,u:A,x:N,y:T,z:R,on:P}=r[_],S=P&&!p,M=(tt,X=0,lt=0,Mt=0,bt=0,wt=0)=>f(tt,N+w*(X*m-lt*A),T+w*(X*A+lt*m),R+w*Mt,w,E.a+bt,-9,0,Gu,Gu,E.t,wt);if(M(C),C==="indSteam"){let tt=Math.floor(E.seed*255)/255,X=S?u*2.75+tt*40:0;M(S?"indWheel":"indStop",...zl,0,tt),M("indYoke",zl[0]+A0*Math.cos(X),zl[1],zl[2])}else C==="indProcess"&&M("indFan",...qu,S?u*4.3+E.seed*Vl:0);if(!y||h.d>68)continue;let I=C==="indMill"||C==="indSteam"?.055:.045,B=(tt,X,lt,Mt,bt)=>{let Tt=(tt?.413:.44)*w,ne=N+w*(m*X-A*-.496),Pt=T+w*(A*X+m*-.496),ie=R+w*I;y.add(o[tt],ne,Pt,ie,Tt,E.a+lt,Mt,bt,Gu,E.t),d(ne,Pt,ie,.24*Tt)},G=p?0:(u+E.seed*10)%10,K=G>=5,W=G%5,$=1.55*Wu((W-.3)/3.7),st=Wu(W/.45)*(1-Wu((W-3.85)/.45)),ft=W>.3&&W<4;B(0,K?.62-$:$-.93,Math.PI*.5*(1+(K?st:-st)),ft?e:P?n:t,ft?$*9.6/.44:p?1:u*4+E.seed),g&&_<3&&h.d<38&&w>.48&&B(1,1.035,1.79,P?n:t,p?0:u*3.6+1.9)}}return{set:c,draw:l}}var Ps=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/,$r=(i,t,e)=>Math.max(t,Math.min(e,i));function R0(i,t,e,n,s){let r=0,o=0;for(let[c,l]of i){if(r*4>=n.length)break;if(l.t0<e-1.2||l.t1>0)continue;let h=Ps.exec(c);if(!h||/^(mills|wb|ob|wmw)$/.test(h[1]))continue;let u=h[1]==="wo";if(u&&!c.endsWith(".0"))continue;let x=u?2.15:$r(.42+t(l.m)[1]*l.s,1.05,3.8);n.set([l.x,l.y,l.z,x],r*4),s.set([l.t0,l.t,l.t0>=1e8?1:0,l.seed],r*4),o=Math.max(o,l.t0+1.2),r++}return{count:r,end:o}}function P0(i,t,e,n,s,r){if(i.rest>0||e<=0||!i.v)return;let{s:o,v:c,p:l,quay:h,k:u}=i,x=Math.sign(c),p=Math.abs(c)*(h?$r(.16+o/5,0,1):1),g=x>0?o-(i.s0||0):l.len-o,y=n*u*(1+s)*e,d=Math.min(g,y*(3.25+2.6*p));if(d<y*.62||y<=0)return;let f=h&&x>0&&o<4.2?-1:1,a=Math.cos(i.yaw)*f,v=Math.sin(i.yaw)*f,_=o-x*d,E=(i.o||0)*x*(h?$r((_-2)/6,0,1):1),C=r(l,_,E),w=$r(((C[1]-t[1])*a-(C[0]-t[0])*v)/d,-.38,.38),m=$r(p,0,1)*e*$r(d/y-.62,0,1);return{x:a,y:v,hull:y,span:d,bend:w,strength:m}}var I0={mill:"mills",wm:"wmw",ot:"ob",wt:"wb"},__={mill:"windmill",wm:"watermill",hy:"turbine",pv:"sun",wt:"wind",ot:"sea",bio:"biogas",wo:"forest"},ia=(i,t,e)=>Math.max(t,Math.min(i,e)),L0=[1,1,1];function N0({box:i,make:t,rod:e,tube:n}){t("siteMast",()=>{i(-.31,.31,-.31,.31,0,.13,53);for(let h of[-1,1])for(let u of[-1,1]){let x=h*.112,p=u*.112;e([x,p,.11],[x,p,3.05],.022,28);for(let g=0;g<8;g++){let y=.14+g*.36,d=g%2?1:-1;h===1?e([x*d,p,y],[-x*d,p,y+.36],.014,28,4):e([p,d*x,y],[p,-d*x,y+.36],.014,28,4)}}n(2,[0,0,2.95],.26,.26,.12,11)}),t("siteBoom",()=>{i(-.82,2.2,-.08,.08,.04,.13,28),i(-.84,-.46,-.2,.2,-.13,.14,53),i(.02,.36,-.22,.04,-.3,.04,11,4),i(.02,.36,-.225,.05,-.3,-.22,28);for(let h of[-.08,.08])e([-.78,h,.14],[0,0,.62],.016,34),e([0,0,.62],[1.87,h,.15],.012,34),e([0,h,.1],[0,0,.63],.021,28);e([0,0,.27],[2.2,0,.15],.017,28);for(let h=0;h<10;h++)e([.22*h,0,.27-.012*h],[.22*h+.11,0,.12],.013,28,4);i(1.38,1.58,-.095,.095,-.08,.04,34)}),t("siteWire",()=>e([0,0,-1],[0,0,0],.006,34,5)),t("siteLoad",()=>{for(let h of[-.16,.16])e([-.33,h,-.35],[0,0,0],.011,11,4);for(let h of[-.16,.16])e([.33,h,-.35],[0,0,0],.011,11,4);for(let h=0;h<3;h++)i(-.38,.38,-.16,.16,-.48+h*.055,-.44+h*.055,20);for(let h of[-.24,.24])i(h-.022,h+.022,-.164,.164,-.484,-.317,11)}),t("siteSpool",()=>{n(2,[0,0,-.69],.16,.145,.42,0,{n:12});for(let h of[-.7,-.29])n(2,[0,0,h],.177,.177,.034,11,{n:12});for(let h=0;h<3;h++){let u=h*Math.PI*2/3;e([.15*Math.sin(u),.15*Math.cos(u),-.26],[0,0,0],.011,34)}}),t("siteStage",()=>{for(let h of[-.69,0,.69])for(let u of[-.17,.17])e([h,u,0],[h,u,1.02],.021,19);for(let h of[.32,.68,.96])e([-.69,-.17,h],[.69,-.17,h],.016,20);for(let h of[-.69,0])e([h,-.17,.01],[h+.69,-.17,.65],.016,19);for(let h=0;h<3;h++)i(-.75,.75,-.19+.13*h,-.07+.13*h,.59,.65,20)}),t("siteBarge",()=>{i(-1.28,1.28,-.48,.48,-.22,.16,34),i(-1.25,1.25,-.46,.46,.16,.2,11);for(let h of[-1.17,1.17])for(let u of[-.4,.4])n(2,[h,u,-.37],.055,.055,.91,28);for(let h=-5;h<=5;h++)i(.19*h-.05,.19*h+.05,-.495,-.477,.063,.133,28)}),t("siteStock",()=>{for(let h=0;h<4;h++)i(-.36,.36,-.2,.2,h*.065,.055+h*.065,20);for(let h of[-.26,.26])i(h-.024,h+.024,-.208,.208,0,.27,19)})}function D0(i,t,e=new Map){let n=[];for(let[s,r]of i){let o=Ps.exec(s);if(!o||/^(mills|wb|ob|wmw|ccs)$/.test(o[1]))continue;let c=o[1],l=+o[2],h=c+l+".";if(c==="wo"&&!s.endsWith(".0"))continue;let[u,x]=t(r.m),p=I0[c]&&i.get(I0[c]+s.slice(c.length)),g=p?Math.max(u*r.s,p.z-r.z+Math.max(...t(p.m))*p.s):u*r.s,y;if(c==="wo"){let d=s.slice(0,-1);y=[...i.values()].filter(f=>f!==r&&f.key.startsWith(d));for(let f of y)g=Math.max(g,f.z-r.z+t(f.m)[0]*f.s)}n.push({key:s,id:h,town:l,kind:__[c]||c,plant:r,rot:p,parts:y,sea:c==="ot",field:c==="wo"||c==="wet",height:Math.max(g,.24),r:ia(x*r.s,.62,1.85)})}for(let[s,{project:r,town:o,kind:c}]of e){let l=i.get(s);if(!l)continue;let h=[...i.values()].filter(x=>x.key.startsWith("trim"+s)),u=Math.max(...[l,...h].map(x=>x.z-l.z+t(x.m)[0]*x.s));n.push({key:s,id:s,town:o,kind:c,plant:l,parts:h,field:c==="parks",height:u,r:1.04,local:{get progress(){return r.work}}})}for(let s of n)s.meshes=s.parts?[s.plant,...s.parts]:s.rot?[s.plant,s.rot]:[s.plant];return n}function Yu(i,t){for(let e of i)e.job=e.local||null;if(t)for(let e of t){if(e.state!=="work"||!e.site)continue;let n=i.find(s=>!s.job&&s.id===e.site&&s.plant.t0>=1e8)||i.find(s=>!s.job&&s.id===e.site);n&&(n.job=e)}}function U0(i){if(!i.job||i.plant.t0<1e8)return 0;let t=ia(i.job.progress,0,1);return Math.max(.001,i.plant.z+i.height*(.04+t*.96))}function F0({sites:i,cur:t,T:e,era:n,emit:s,worker:r,small:o,still:c}){if(t.d>=150)return;let l=o?3:6,h=0;for(let u of i){if(!u.job)continue;let{x,y:p,z:g}=u.plant;if(Math.hypot(x-t.x,p-t.y)>t.d*.52)continue;if(h++>=l)break;let y=u.plant.a,d=Math.cos(y),f=Math.sin(y),a=u.r,v=(T,R)=>[x+T*d-R*f,p+R*d+T*f],_=(T,R,P,S,M=1,I=0)=>s(T,...v(R,P),S,M,y+I,-9,0,L0,L0,u.sea?13:u.town,.5),E=ia(u.job.progress,0,1),C=c?0:e,w=u.sea?.2:g,m=t.d<72;if(u.sea&&_("siteBarge",0,-a-.48,0),!u.field){let T=-a-(u.sea?.48:.35);if(n>=9){let R=ia((u.height+.55)/2.93,.84,u.sea?1.67:1.26),P=u.sea?-.82:-a-.25,S=(u.sea?.4:.72)+.46*Math.sin(C*.61+h);_("siteMast",P,T,w,R);let M=w+3.06*R;_("siteBoom",P,T,M,R,S);let I=(.52+.72*(1+Math.sin(C*1.16+h)))*R,B=P+1.48*R*Math.cos(S),G=T+1.48*R*Math.sin(S);_("siteWire",B,G,M,I),_(u.sea||u.kind==="wind"?"siteSpool":"siteLoad",B,G,M-I,R)}u.sea||_("siteStage",0,-a-.09,g,1),_("siteStock",u.sea?.89:a+.28,T,w,.93)}if(!m)continue;let A=Math.sin(C*.93+h),N=u.sea?-a-.58:-a-.66;r(...v(.4,N),w,y+1.56,"work",C*4.6+h),r(...v(-.36,N),w,y+1.3,u.field||E<.26?"dig":"work",C*4.2),!u.field&&!u.sea&&r(...v(.18,-a-.09),w+.65,y+1.62,"work",C*3.1),(!o||t.d<36)&&r(...v(.6*A,N-(u.sea?.18:.45)),w,y+(Math.cos(C*.93+h)<0?Math.PI:0),"walk",A*10)}}var Xu=i=>Math.atan2(-Math.sin(i),Math.cos(i))*180/Math.PI;function O0(i,t,e,n,s){let r=[];Yu(e,n);for(let c of e){let l=c.plant,h=!!c.job,u=l.t0>=1e8,x=c.height+(h?.86:0);r.push({town:c.town,kind:c.kind,key:c.key,x:l.x,y:l.y,z:l.z+x*(h?.42:.34),d:ia(Math.max(11,4.2*x,5.7*c.r)+(h?3:0),11,36),az:Xu(l.a)+15,el:c.field?45:h?33:29,state:h?"building":u?"planned":"built",progress:h?c.job.progress:0})}for(let c of t.values()){let l=c.m==="market",h=c.key.startsWith("district");!l&&!h||c.t0>=1e8||r.push({town:c.t,kind:l?"market":c.key.split(".")[1].replace(/\d+$/,""),key:c.key,x:c.x,y:c.y,z:c.z+.55,d:l?9.8:12,az:Xu(c.a)-12,el:32,state:"built"})}let o={};for(let c of n||[]){if(c.state!=="work"||e.some(p=>p.job===c))continue;let l=o[c.a]=(o[c.a]||0)+1,[h,u,x]=s(c.a,l);r.push({town:c.a,kind:"crew",key:"crew"+c.id,x:h,y:u,z:x+.36,d:10,az:8,el:30,state:"building",progress:c.progress})}return i.towns.forEach(({kai:c},l)=>{if(!c)return;let[h,u,x]=c.p;r.push({town:l,kind:"harbour",key:"kai"+l,x:h/100,y:u/100,z:x/100+.62,d:16,az:Xu(c.a/1e3)-16,el:28,state:"built"})}),r}function B0({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:o,hue:c}){let a=c("#e7b13c"),v=(m,A,N,T,R,P=34,S=11)=>{n(1,[m,A-R,N],T,T,2*R,P,{n:12});let M=A<0?-1:1;n(1,[m,A+M*R-(M<0?.003:0),N],T*.55,T*.55,.003,S,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let m of[-1,1])t(-.207,.037,m<0?-.055:.048,m<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let m of[-1,1])v(-.12,m*.064,.044,.044,.006,19,21),t(.035,.165,m<0?-.031:.027,m<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let m of[.098,.106,.166,.174])t(m-.006,m+.006,m%.016<.008?-.024:.012,m%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let m of[-1,1])r((A=>m<0?A:A.reverse())([[.094,m*.0515,.086],[.14,m*.0515,.086],[.138,m*.0495,.116],[.096,m*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let m of[-1,1])t(.197,.201,m*.03-.007,m*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let m of[-1,1])t(-.202,.078,m<0?-.058:.052,m<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[m,A]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,m,A],.0135,.0135,.168,31,{n:8,cap:34});for(let m of[.15,-.07,-.146])for(let A of[-1,1])v(m,A*.05,.03,.03,.009)});let _=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let m of[-1,1]){t(.107,.111,m*.032-.007,m*.032+.007,.04,.05,47),t(-.111,-.107,m*.032-.007,m*.032+.007,.04,.05,27);for(let A of[.066,-.066])v(A,m*.042,.021,.021,.007)}};i("car",_),i("carup",()=>{_(),o(.62)});let E=(m,A,N,T)=>[[m,A,T],[m,N,T],[m,N,T]];i("plinth",()=>{e([...E(.52,0,.06,53),...E(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,a],[.4,.27,a],[.4,.31,a],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let m=.36,A=.17+m,N=[];for(let P=0;P<=10;P++){let S=(P/10-.5)*3.14159;N.push([Math.cos(S)*m,Math.sin(S)*m,30])}e(N,{z:A,n:18});let T=26,R=.42;for(let[P,S,M]of[[.47,.54,1]])for(let I=0;I<T;I++){let B=(W,$,st)=>{let ft=$*Math.cos(W),tt=$*Math.sin(W);return[ft*Math.cos(R)-st*Math.sin(R),tt,A+ft*Math.sin(R)+st*Math.cos(R)]},G=I/T*6.28319,K=(I+1)/T*6.28319;for(let W of[.02,-.02])r(($=>W>0?$:$.reverse())([B(G,P,W),B(G,S,W),B(K,S,W),B(K,P,W)]),a);r([B(G,S,-.02),B(K,S,-.02),B(K,S,.02),B(G,S,.02)],a),r([B(K,P,-.02),B(G,P,-.02),B(G,P,.02),B(K,P,.02)],a)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,a],[.065,1.345,a],[0,1.4,a]],{n:9});let m=7,A=.032,N=[.66,1.27],T=K=>.085*Math.sin(K*5.4)*K,R=K=>K>.68?(K-.68)/.32*.21:0,P=(N[0]+N[1])/2,S=(K,W,$)=>[.03+K*.82,T(K)+$,W-.05*K*K],M=()=>N[1],I=()=>N[0],B=K=>P+R(K),G=K=>P-R(K);for(let K=0;K<m;K++){let W=K/m,$=(K+1)/m;for(let[st,ft]of[[I,G],[B,M]]){for(let tt of[A,-A])r([S(W,st(W),tt),S($,st($),tt),S($,ft($),tt),S(W,ft(W),tt)],27);for(let tt of[st,ft])(tt===I||tt===M||R($)>0)&&r([S(W,tt(W),-A),S($,tt($),-A),S($,tt($),A),S(W,tt(W),A)],27);K===m-1&&r([S($,st($),-A),S($,ft($),-A),S($,ft($),A),S($,st($),A)],27)}}}),i("wingwheel",()=>{for(let P=0;P<20;P++){let S=P/20*6.28319,M=(P+1)/20*6.28319,I=(B,G,K)=>[G*Math.cos(B),K,.52+G*Math.sin(B)];r([I(S,.4,.055),I(M,.4,.055),I(M,.4,-.055),I(S,.4,-.055)],a),r([I(M,.31,.055),I(S,.31,.055),I(S,.31,-.055),I(M,.31,-.055)],a);for(let B of[1,-1])r([I(S,.31,B*.055),I(M,.31,B*.055),I(M,.4,B*.055),I(S,.4,B*.055)],a)}n(1,[0,-.09,.52],.095,.095,.18,a,{n:12});for(let P=0;P<8;P++){let S=P/8*6.28319+.39;s([.08*Math.cos(S),0,.52+.08*Math.sin(S)],[.32*Math.cos(S),0,.52+.32*Math.sin(S)],.026,a,5)}s([0,0,0],[0,0,.14],.1,a,10,.07);for(let P of[-1,1])for(let[S,M,I]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let B=P*.1,G=.1*(P>0?1:-1)*0;r([[B,.07,.52+.1-S*.07],[B,.07,.52-.02-S*.07],[P*M*.86,.02,.52+I-.1],[P*M,.02,.52+I+.05]],a)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let m of[-1,1])s([.01,m*.035,.92],[0,m*.035,1.15],.014,27,5);e(Array.from({length:7},(m,A)=>{let N=(A/6-.5)*3.14159;return[Math.cos(N)*.105,Math.sin(N)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(m,A)=>{let N=(A/5-.5)*3.14159;return[Math.cos(N)*.052,Math.sin(N)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let C=(m,A,N)=>{for(let T of[-A,A])for(let R=1;R<m.length-1;R+=2)r([m[0],m[R],m[R+1],m[Math.min(R+2,m.length-1)]].map(([P,S])=>[P,T,S]),N);m.forEach(([T,R],P)=>{let[S,M]=m[(P+1)%m.length];r([[T,-A,R],[S,-A,M],[S,A,M],[T,A,R]],N)})},w=(m=.2,A=.1)=>e([[m,0,a],[m,A*.6,a],[m*.45,A,a],[0,A,a]],{n:12});i("sunface",()=>{w(),s([0,0,.08],[0,0,.4],.05,a,8),n(1,[0,-.075,.66],.27,.27,.15,a,{n:18});for(let A=0;A<12;A++){let N=A/12*6.28319+.262,T=(R,P)=>[R*Math.cos(N)-P*Math.sin(N),.66+R*Math.sin(N)+P*Math.cos(N)];C([T(.31,-.075),T(.31,.075),T(A%2?.5:.58,0)],.05,a)}}),i("bolt",()=>{w(.24),C([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,a),C([[-.1,.78],[.29,.78],[-.12,.07]],.085,a)}),i("arrow",()=>{e([[.4,0,a],[.4,.09,a],[.31,.12,a],[.27,.04,34],[0,.04,34]],{n:20}),C([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,a),C([[-.33,.62],[.33,.62],[0,.1]],.1,a)}),i("rotor",()=>{w(),s([0,0,.06],[0,0,.84],.055,a,8,.036),n(1,[0,-.12,.84],.075,.075,.17,a,{n:10});for(let m=0;m<3;m++){let A=1.5708+m*2.0944,N=(T,R)=>[T*Math.cos(A)-R*Math.sin(A),.84+T*Math.sin(A)+R*Math.cos(A)];C([N(.05,-.035),N(.18,-.085),N(.56,-.012),N(.56,.012),N(.05,.045)],.03,a)}}),i("keep",()=>{e([...E(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let m=0;m<8;m++){let A=m/8*6.28319;s([.29*Math.cos(A),.29*Math.sin(A),.99],[.29*Math.cos(A),.29*Math.sin(A),1.13],.062,1,4)}for(let m=0;m<8;m++){let A=m/8*6.28319;t(.29*Math.cos(A)-.04,.29*Math.cos(A)+.04,.29*Math.sin(A)-.04,.29*Math.sin(A)+.04,1.12,1.132,1)}}),i("snowman",()=>{e([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),e([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),e([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),e([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let m of[-.026,.026])t(m-.008,m+.008,-.077,-.062,.462,.478,34);for(let m of[.26,.31])t(-.009,.009,-.113,-.095,m,m+.018,34);for(let m of[-1,1])s([m*.085,0,.31],[m*.235,-.02,.4],.009,19,5),s([m*.19,-.012,.375],[m*.235,-.05,.42],.006,19,4);e([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),t(-.17,.17,-.17,.17,0,.07,20);for(let[m,A,N]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])e([[0,A,39],[m,A,39],[m*.92,A+.035,39],[0,N,39]],{n:13,k:15});for(let[m,A,N]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let T=0;T<N;T++){let R=T/N*6.283+A*5,P=m*.97*Math.cos(R),S=m*.97*Math.sin(R);t(P-.018,P+.018,S-.018,S+.018,A,A+.04,47,13)}e([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let m=(A,N,T)=>{n(2,[A,N,0],.035*T,.03*T,.2*T,19,{n:6});for(let[R,P,S]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,P*T,39],[R*T,P*T,39],[R*T,P*T,39],[0,S*T,39]],{x:A,y:N,n:9})};m(0,.02,1.25),m(.27,-.12,.86),m(-.25,-.1,.95)})}var k0={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var Cn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Zr=[0,0,0,0,0,0,0,0],Ku=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],M_=i=>{let t=1;for(;i>Ku[t][0];)t++;let[e,n]=Ku[t-1],[s,r]=Ku[t];return(n+(r-n)*(i-e)/(s-e))%1};function $u(i,t){if(!(i>=0))return Zr;i%=1;let e=i;t&&(i=M_(i));let n=i>.5?Cn(.755,.86,i):1-Cn(0,.045,i),s=i>.5?Cn(.665,.75,i):1-Cn(.015,.085,i);return[Cn(.03,.1,i)*(1-Cn(.19,.3,i)),Cn(.49,.6,i)*(1-Cn(.7,.76,i)),s,n,i>.4?Cn(.455,.55,i):1-Cn(.02,.12,i),Cn(.745,.78,i)*(1-Cn(.93,.97,i)),Cn(.585,.62,i)*(1-Cn(.71,.75,i)),t?e>.5?Cn(.7,.88,e):1-Cn(0,.1,e):0]}var ce=400,ze=387,V0=-190,S_=200,b_=-172,z0=205,Zu=(S_-V0)/ce,w_=14,T_=9;function Ju(i,t){let n=Math.max(ce,ze),s=new Float32Array(n),r=new Int32Array(n),o=new Float32Array(n+1),c=new Float32Array(ce*ze),l=t&&new Int32Array(ce*ze),h=(p,g,y)=>{let d=0;r[0]=0,o[0]=-1e9,o[1]=1e9;for(let f=0;f<p;f++)s[f]=g(f);for(let f=1;f<p;f++){let a;for(;;){let v=r[d];if(a=(s[f]+f*f-(s[v]+v*v))/(2*f-2*v),a<=o[d]&&d>0)d--;else break}a<=o[d]?(r[d]=f,o[d+1]=1e9):(d++,r[d]=f,o[d]=a,o[d+1]=1e9)}d=0;for(let f=0;f<p;f++){for(;o[d+1]<f;)d++;let a=r[d];y(f,(f-a)*(f-a)+s[a],a)}},u=new Float32Array(ce*ze),x=t&&new Int32Array(ce*ze);for(let p=0;p<ce;p++)h(ze,g=>i[g*ce+p]?0:1e7,(g,y,d)=>{u[g*ce+p]=y,x&&(x[g*ce+p]=d*ce+p)});for(let p=0;p<ze;p++)h(ce,g=>u[p*ce+g],(g,y,d)=>{c[p*ce+g]=Math.sqrt(y),l&&(l[p*ce+g]=x[p*ce+d])});return t?[c,l]:c}function G0(i,t,e,n,s){let r=new Uint8Array(ce*ze),o=new Uint8Array(ce*ze);for(let h=0;h<ze;h++)for(let u=0;u<ce;u++)o[h*ce+u]=r[h*ce+u]=i[Math.min(e-1,Math.round((h+.5)/ze*e-.5))*t+Math.min(t-1,Math.round((u+.5)/ce*t-.5))];let c=new Uint8Array(ce*ze),l=450/32767;for(let h=0;h<s.length;h+=3){let u=[0,1,2].map(y=>(n[s[h+y]*3]*l-V0)/Zu),x=[0,1,2].map(y=>(z0-n[s[h+y]*3+1]*l)/(z0-b_)*ze),p=Math.max(0,Math.floor(Math.min(...x))),g=Math.min(ze-1,Math.ceil(Math.max(...x)));for(let y=p;y<=g;y++){let d=[];for(let f=0,a=2;f<3;a=f++)x[f]>y+.5!=x[a]>y+.5&&d.push(u[f]+(u[a]-u[f])*(y+.5-x[f])/(x[a]-x[f]));if(d.length>1)for(let f=Math.max(0,Math.floor(Math.min(...d)));f<=Math.min(ce-1,Math.ceil(Math.max(...d)));f++)c[y*ce+f]=1}}{let[h,u]=Ju(o.map(g=>g?1:0),!0);for(let g=0;g<r.length;g++)!r[g]&&!c[g]&&h[g]*Zu<T_&&(r[g]=o[u[g]]);let x=new Uint8Array(ce*ze),p=[];for(let g=0;g<ce;g++)p.push(g,(ze-1)*ce+g);for(let g=0;g<ze;g++)p.push(g*ce,g*ce+ce-1);for(let g of p)x[g]=1;for(;p.length;){let g=p.pop(),y=g%ce;for(let d of[y?g-1:-1,y<ce-1?g+1:-1,g-ce,g+ce])d>=0&&d<ce*ze&&!x[d]&&!r[d]&&(x[d]=1,p.push(d))}for(let g=0;g<r.length;g++)!r[g]&&!x[g]&&!c[g]&&(r[g]=o[u[g]])}return function(u){let x=new Uint8Array(ce*ze),p=new Uint8Array(ce*ze);for(let a=0;a<x.length;a++)x[a]=r[a]&&u[r[a]-1]?1:0,p[a]=1-x[a];let g=Ju(p),y=Ju(x),d=new Float32Array(ce*ze),f=new Float32Array(ce*ze);for(let a=0;a<d.length;a++)d[a]=(x[a]?g[a]-.5:.5-y[a])*Zu;for(let a=0;a<2;a++){for(let v=0;v<ze;v++)for(let _=0;_<ce;_++){let E=v*ce+_;f[E]=(d[_?E-1:E]+2*d[E]+d[_<ce-1?E+1:E])/4}for(let v=0;v<ze;v++)for(let _=0;_<ce;_++){let E=v*ce+_;d[E]=(f[v?E-ce:E]+2*f[E]+f[v<ze-1?E+ce:E])/4}}return Uint8Array.from(d,a=>Math.max(0,Math.min(255,127.5+a/w_*127.5)))}}function ju(i,t){let e=i.ways.map(c=>({a:c.a,b:c.b,L:[t(c.p,1)]})),n=new Map,s=i.towns.map(c=>[c.c[0],c.c[1],c.c[2]]),r=e0(i.towns[12].kai).map(c=>c*100),o=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[o[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let c of e)c.len=c.L.reduce((l,h)=>l+h.len,0);return(c,l)=>{let h=c*16+l;if(n.has(h))return n.get(h);let u=s.map(()=>1e9),x=[],p=new Set([c]);for(u[c]=0;p.size;){let d=-1;for(let f of p)(d<0||u[f]<u[d])&&(d=f);if(p.delete(d),d===l)break;for(let f of e){let a=f.a===d?f.b:f.b===d?f.a:-1;if(a<0)continue;let v=u[d]+f.len;v<u[a]&&(u[a]=v,x[a]=[f,d],p.add(a))}}let g=[];for(let d=l;d!==c&&x[d];d=x[d][1]){let f=x[d][0],a=f.b===x[d][1],v=f.L.map(_=>({p:_,back:a,sea:!!f.sea}));g.unshift(...a?v.reverse():v)}let y={L:g,len:g.reduce((d,f)=>d+f.p.len,0)};return n.set(h,y),y}}var A_=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},E_=.62,C_=.02,R_=i=>i<=0?0:E_*A_(0,.35,i)+C_*i,H0=64,W0=62,P_=.1/4;function q0({R:i,U:t,cam:e,picture:n,texture:s,meshes:r,ask:o}){let c=0,l=0,h=0,u=0,x=null,p=!1,g=null,y=2.6,d=new Uint8Array(H0*W0),f=new ai(d,H0,W0,Dn,an);f.minFilter=f.magFilter=Ze,f.unpackAlignment=1,f.needsUpdate=!0;let a=E=>{let C=E.uniforms;C.uRise=t.uRise,C.uSurge=t.uSurge;let w=new Qn({glslVersion:li,uniforms:C,vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,defines:{...E.defines,RISE:1}});for(let m of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])w[m]=E[m];return w},v=()=>g=g||(async()=>{t.uRise={value:s(await n("rise"))},t.uSurge={value:f};let E=new Jn;x=r.map(C=>{let w=a(C.material),m=new on(C.geometry,w);return m.frustumCulled=!1,E.add(m),w}),await i.compileAsync(E,e)})().catch(E=>{throw g=null,E}),_=E=>{E!==p&&(p=E,r.forEach((C,w)=>{let m=C.material;C.material=x[w],x[w]=m}))};return{async to(E,{at:C,cells:w,quick:m}={}){if(await v(),w){for(let A=0;A<d.length;A++)d[A]=Math.round(Math.min(6.375,w[A])/P_);f.needsUpdate=!0}l=Math.max(0,E),u=C||0,y=m||2.6,(l>0||u>0)&&_(!0),o()},ready:v,get on(){return p},get level(){return c},get storm(){return h},step(E,C){if(!p)return;let w=C?1:1-Math.exp(-E*y),m=(A,N)=>Math.abs(N-A)<.004?N:A+(N-A)*w;c=m(c,l),h=m(h,u),t.uRs.value.set(c,R_(Math.max(c,h*3)),h,0),c===0&&h===0&&l===0&&u===0&&(t.uRs.value.set(0,0,0,0),_(!1))}}}var I_=`precision highp float;precision highp sampler2D;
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
}`;function X0(i,t){let e={colour:{value:null},depth:{value:null},pixel:{value:new xe},planes:{value:new xe},proj:{value:new pe},strength:{value:1}},n=new en,s=new Jn,r=new xe;n.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new on(n,new Qn({glslVersion:li,uniforms:e,defines:{TAPS:t?8:14},depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position,1.);}",fragmentShader:I_}));o.frustumCulled=!1,s.add(o);let c;return function(h,u,x,p){i.getDrawingBufferSize(r);let{x:g,y}=r,d=g*y;if(!p||x>115||d>(t?22e5:62e5)){!p&&c&&(c.dispose(),c=null,e.colour.value=e.depth.value=null),i.render(h,u);return}let f=d>34e5?0:t||d>21e5?2:4;(!c||c.samples!==f)&&(c?.dispose(),c=new ln(g,y,{depthTexture:new jn(g,y),samples:f})),c.setSize(g,y);let a=u.projectionMatrix.elements;e.colour.value=c.texture,e.depth.value=c.depthTexture,e.pixel.value.set(1/g,1/y),e.planes.value.set(u.near,1-u.near/u.far),e.proj.value.set(1/a[0],1/a[5],a[8],a[9]),e.strength.value=Math.min(1,(115-x)/25);let v=i.getRenderTarget();try{i.setRenderTarget(c),i.render(h,u)}finally{i.setRenderTarget(v)}let _={...i.info.render};i.render(s,u),Object.assign(i.info.render,_)}}function Y0(i,t,e){let n={uMirror:{value:null},uMirrorVP:{value:new Ue},uMirrorAmount:{value:0}},s=new Sn,r=n.uMirrorVP.value,o=new ot(1,-1,1),c=new pe,l=new pe,h=new xe,u=new Pe,x=new ot,p=[];s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1;let g=null,y=-1/0,d=!1;function f(v,_){let E=s.matrixWorld.makeScale(1,1,-1).setPosition(0,0,2*_).multiply(v.matrixWorld).scale(o);s.position.setFromMatrixPosition(E),s.matrixWorldInverse.copy(E).invert();let C=s.projectionMatrix.copy(v.projectionMatrix),w=C.elements,m=E.elements;w[9]*=-1,c.set(m[2],m[6],m[10],m[14]-_-.001),l.set(Math.sign(c.x),Math.sign(c.y),1,1).applyMatrix4(s.projectionMatrixInverse.copy(C).invert());let A=c.dot(l);return A<1e-5?!1:(c.multiplyScalar(2/A),w[2]=c.x,w[6]=c.y,w[10]=c.z+1,w[14]=c.w,s.projectionMatrixInverse.copy(C).invert(),r.multiplyMatrices(C,s.matrixWorldInverse),!0)}function a(v,_,E,C,w){if(d)return;let m=t.uRs.value.y,A=t.uT.value,N=e?105:180;if(n.uMirrorAmount.value=0,!t.uQuality.value||!E.visible||C>=N||_.position.z<=m+.01){y=-1/0,!t.uQuality.value&&g&&(g.dispose(),g=null,n.uMirror.value=null);return}i.getDrawingBufferSize(h);let T=Math.min(e?.36:.5,(e?420:768)/Math.max(h.x,h.y)),R=Math.max(1,Math.round(h.x*T)),P=Math.max(1,Math.round(h.y*T));if(g||(g=new ln(R,P)),(R!==g.width||P!==g.height)&&(g.setSize(R,P),y=-1/0),w||A-y>=(e?.15:.083)||x.distanceToSquared(_.position)>.01*C*C){if(!f(_,m))return;let S=i.getRenderTarget(),M=i.getClearAlpha(),I=t.uVP.value,B=t.uEye.value;i.getClearColor(u),d=!0;try{for(let G of v.children)G.visible&&(G===E||G.material?.transparent)&&(p.push(G),G.visible=!1);t.uVP.value=r,t.uEye.value=s.position,i.setRenderTarget(g),i.setClearColor(0,0),i.render(v,s),n.uMirror.value=g.texture,y=A,x.copy(_.position)}finally{t.uVP.value=I,t.uEye.value=B;for(let G of p)G.visible=!0;p.length=0,d=!1,i.setRenderTarget(S),i.setClearColor(u,M)}}n.uMirrorAmount.value=Math.min(1,(N-C)/(.4*N))}return{uniforms:n,render:a}}var K0=i=>new URL("../../"+i,import.meta.url).href,le=(i,t,e)=>i+(t-i)*e,We=(i,t,e)=>i<t?t:i>e?e:i,Qi=(i,t,e)=>{let n=We((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function L_(){let i=await fetch(K0("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,o=performance.now(),c=async()=>{performance.now()-o>9&&(await new Promise(l=>setTimeout(l)),o=performance.now())};for(let l of n.arrays){await c();let h=l.len,u=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let p=new Uint8Array(t,r,h),g=new Uint8Array(t,r+h,h),y=new Uint8Array(t,r+2*h,h),d=new Uint16Array(h);r+=3*h;let f=0;for(let a=0;a<h;a++){let v=p[a]|g[a]<<8|y[a]<<16;f+=v>>>1^-(v&1),d[a]=f}s[l.n]=d;continue}let x=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(h*l.c);for(let p=0;p<l.c;p++){let g=0,y=p,d=new Uint8Array(t,r,h),f=u===2?new Uint8Array(t,r+h,h):null;r+=h*u;for(let a=0;a<h;a++,y+=l.c){let v=f?d[a]|f[a]<<8:d[a];g+=v>>>1^-(v&1),x[y]=g}}s[l.n]=x}return{H:n,A:s}}async function sa(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=K0(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var N_=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},ts={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},Gl={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},Hl=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],Wl=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function Pb(i,t={}){let e=!!t.small,[{H:n,A:s},r,o,c]=await Promise.all([L_(),sa("mask"),sa("base"),sa("sea")]);{let b=s["m.I"],D=n.models.townhall.i[0]+54;b.fill(b[D],D,D+12);let k=d0(n,s);g0(k),B0(k),M0(k),t0(k),a0(k),u0(k),E0(k),N0(k),k.done()}let l=new Ml({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Ws,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let h=l.getContext(),u={...n.map,hub:{}};for(let b in n.models)n.models[b].hub&&(u.hub[b]=n.models[b].hub);u.ccs=[[-118,96],[-150,30],[-96,150]];let x=new Float32Array(13),p=new Float32Array(13).fill(1),g=new Float32Array(13).fill(1),y=b=>new ot(...b),d={uQuality:{value:t.high===!1?0:1},uT:{value:0},uGo:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:y(ts.sun).normalize()},uSunC:{value:y(ts.sunC)},uSkyC:{value:y(ts.sky)},uGndC:{value:y(ts.gnd)},uHaze:{value:y(ts.haze)},uEye:{value:new ot},uFog:{value:new xe(300,900)},uShF:{value:new Ue},uShN:{value:new Ue},uShP:{value:new pe(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:Wl.map(()=>new pe)},uVP:{value:new Ue},uLight:{value:new Float32Array(14)},uRight:{value:new ot},uUp:{value:new ot},uWind:{value:new xe(.94,-.34)},uScale:{value:new ot(450,450,8)},uBox:{value:new pe(-190,-172,200,205)},uBoxS:{value:new pe(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new pe},uTown:{value:u.towns.map(b=>new pe(b.c[0]/100,b.c[1]/100,4,0))},uSwell:{value:Hl.map(y)},uNear:{value:1},uFrame:{value:new pe(...u.frame.map(b=>b/100))},uWay:{value:Array.from({length:15},()=>new pe)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new pe},uYb:{value:new xe},uFl:{value:new pe(0,0,0,100)},uFk:{value:new xe}};d.uStill={value:t.still?1:0};let f=(b,D,k,L)=>{let U=new Tn(b);return U.format=D,U.flipY=!1,U.colorSpace=ni,U.minFilter=k?ci:Ze,U.magFilter=Ze,U.generateMipmaps=!!k,U.anisotropy=e?1:2,U.needsUpdate=!0,U};d.uMask={value:f(r,Dn,!0)},d.uBase={value:f(o,Nn,!0)},d.uSea={value:f(c,Dn,!1)};let a=new Float32Array(512);n.pal.forEach((b,D)=>a.set([...N_(b),1],D*4));let v=new ai(a,128,1,Nn,ei);v.needsUpdate=!0,d.uPal={value:v};let _=new Yi(new ot,1e5),E=new Jn,C=new Jn,w=(b,D,k={})=>new Qn({glslVersion:li,uniforms:d,vertexShader:b,fragmentShader:D,...k}),m={transparent:!0,depthWrite:!1,blending:Pc,blendSrc:Ic,blendDst:Do},A=(b,D,k=0,L=on,U=E)=>{b.boundingSphere=_;let H=new L(b,D);return H.frustumCulled=!1,H.renderOrder=k,H.matrixAutoUpdate=!1,U.add(H),H},N=(b,D)=>{let k=new ln(D,D,{format:Nn,type:an,minFilter:ci,magFilter:Ze,wrapS:Hs,wrapT:Hs,generateMipmaps:!0,depthBuffer:!1});k.texture.anisotropy=e?1:2,k.texture.colorSpace=ni;let L=new en;L.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let U=new Jn;return A(L,w(Iu,b,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,on,U),l.setRenderTarget(k),l.render(U,R),l.setRenderTarget(null),k.texture},T=(b,D,k)=>w(b,D,{side:gn,uniforms:{...d,...k}}),R=new Sn(27,1,1,4e3);R.up.set(0,0,1),d.uSurface={value:N(Eu,512)},d.uTile={value:N(Op,1024)},d.uWave={value:N(Gp,512)},d.uCrown={value:N(Bp,512)},d.uCoast={value:null},d.uHigh={value:null};let P=512,S=Math.round(512*377/390),M=new Uint8Array(P*S),I=new ai(M,P,S,Dn,an);I.minFilter=I.magFilter=Ze,I.unpackAlignment=1,I.needsUpdate=!0,d.uSelT={value:I};let B=1024,G=990,K=new Uint8Array(B*G),W=new ai(K,B,G,Dn,an);W.minFilter=W.magFilter=rn,W.unpackAlignment=1,d.uAreaT={value:W};let $=!1,st=new Uint8Array(ce*ze*2),ft=new ai(st,ce,ze,bi,an);ft.minFilter=ft.magFilter=Ze,ft.unpackAlignment=1,ft.needsUpdate=!0,d.uRealT={value:ft},d.uRealG={value:0},d.uOldT={value:new ai(new Uint8Array(4),1,1)},d.uOldT.value.needsUpdate=!0;function tt(){$||($=!0,u.areas.forEach((b,D)=>{for(let k of b)for(let L=0;L<G;L++){let U=205-(L+.5)/G*377,H=[];for(let V=0,j=k.length/2,J=j-1;V<j;J=V++){let Q=k[2*J+1]/10,it=k[2*V+1]/10;Q>U!=it>U&&H.push((k[2*J]+(k[2*V]-k[2*J])*(U-Q)/(it-Q))/10)}H.sort((V,j)=>V-j);for(let V=0;V+1<H.length;V+=2)for(let j=Math.max(0,Math.ceil((H[V]+190)/390*B-.5));j<=Math.min(B-1,Math.floor((H[V+1]+190)/390*B-.5));j++)K[L*B+j]=D+1}}),W.needsUpdate=!0)}let X=(b,D)=>new we(b,D,!0),lt=(b,D)=>new we(b,D,!0),Mt=(b,D,k)=>new Qn({glslVersion:li,uniforms:{...d,uVP:bt,...k},vertexShader:D,fragmentShader:D===Ko?dp:Ru,defines:b,side:gn,colorWrite:!1}),bt={value:new Ue},wt=new Jn,Tt=[];for(let[b,D]of[["dk",0],["nb",1]]){let k=new en;k.setIndex(new we(s[b+".I"],1)),k.setAttribute("position",X(s[b+".P"],3)),k.setAttribute("aN",lt(s[b+".N"],2)),k.setAttribute("aS",X(s[b+".S"],1));let L=D?{QUIET:1}:{};{let xt=A(k,w($o,Pu,{defines:L}),1);D||Tt.push(xt)}A(k,w(kp,zp,{depthTest:!1,depthWrite:!1,side:gn}),0,on,wt),D||A(k,Mt({},$o),0,on,C);let U=s[b+".E"],H=s[b+".P"],V=U.length/2,j=new Float32Array(V*12),J=new Float32Array(V*12),Q=new Uint32Array(V*6),it=[450/32767,450/32767,8/32767];for(let xt=0;xt<V;xt++){let _t=U[2*xt]*3,St=U[2*xt+1]*3,It=H[_t]*it[0],Xt=H[_t+1]*it[1],$t=H[_t+2]*it[2],ee=H[St]*it[0],Me=H[St+1]*it[1],ke=H[St+2]*it[2],Ce=Math.hypot(ee-It,Me-Xt)||1,sn=(Me-Xt)/Ce,He=(It-ee)/Ce;j.set([It,Xt,$t,ee,Me,ke,ee,Me,-.3,It,Xt,-.3],xt*12);for(let De=0;De<4;De++)J.set([sn,He,.12],xt*12+De*3);Q.set([xt*4,xt*4+2,xt*4+1,xt*4,xt*4+3,xt*4+2],xt*6)}let Y=new en;Y.setIndex(new we(Q,1)),Y.setAttribute("position",new we(j,3)),Y.setAttribute("aW",new we(J,3));let et={...d,uScale:{value:new ot(1,1,1)}},ut=A(Y,new Qn({glslVersion:li,uniforms:et,vertexShader:$o.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Pu,defines:{...L,WALL:1},side:gn}),1);D||Tt.push(ut),D||A(Y,new Qn({glslVersion:li,uniforms:{...et,uVP:bt},vertexShader:$o.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Ru,defines:{WALL:1},side:gn,colorWrite:!1}),0,on,C)}let ne=null,Pt=null,ie=(b,D)=>{let U=d.uBox.value;Pt||(Pt=new Uint8Array(1024*990*4),l.setRenderTarget(ne),h.readPixels(0,0,1024,990,h.RGBA,h.UNSIGNED_BYTE,Pt),l.setRenderTarget(null));let H=Math.floor((b-U.x)/(U.z-U.x)*1024),V=Math.floor((U.w-D)/(U.w-U.y)*990);return H>=0&&V>=0&&H<1024&&V<990&&Pt[4*(V*1024+H)]>127},Ee=(b,D)=>{let k=Math.ceil(Math.hypot(D[0]-b[0],D[1]-b[1])/.3);for(let L=0;L<=k;L++)if(!ie(b[0]+(D[0]-b[0])*L/k,b[1]+(D[1]-b[1])*L/k))return!1;return!0};{let b=j=>{let J=new ln(1024,990,{format:j,type:an,minFilter:Ze,magFilter:Ze,depthBuffer:!1});return J.texture.colorSpace=ni,J},D=b(bi),k=b(Dn),L=b(Dn),U=new en;U.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let H={uIn:{value:null},uStep:{value:new xe}},V=new Jn;A(U,w(Iu,Vp,{depthTest:!1,depthWrite:!1,uniforms:H}),0,on,V),l.setClearColor(0,1),l.setRenderTarget(D),l.clear(),l.render(wt,R);for(let[j,J,Q,it]of[[D,L,1/1024,0],[L,k,0,1/990]])H.uIn.value=j.texture,H.uStep.value.set(Q,it),l.setRenderTarget(J),l.render(V,R);l.setRenderTarget(null),l.setClearColor(10470614,1),d.uCoast.value=k.texture,d.uHigh.value=D.texture,ne=D,L.dispose()}let me=Y0(l,d,e),qe=X0(l,e),Xe;{let b=new en,D=2600;b.setAttribute("position",new we(new Float32Array([-D,-D,0,D,-D,0,D,D,0,-D,D,0]),3)),b.setIndex([0,1,2,0,2,3]),Xe=A(b,w(pp,mp,{uniforms:{...d,...me.uniforms}}),2),Tt.push(Xe)}let dn=X(s["m.P"],3),ye=lt(s["m.N"],2),Un=new we(s["m.C"],1),hn=new we(s["m.K"],1),Fn=X(s["m.S"],1),On=new we(s["m.U"],2),Bn=s["m.I"],nt={indWheel:"2.75",sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},Rn=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),Ye=new Set(["snowman","fir"]),Ve={},kt=(b,D)=>{let k=nt[b]?b:Rn.has(b)?"float":Ye.has(b)?"cold":D?"moves":"solid";return Ve[k]||(Ve[k]=[k==="solid"?{}:k==="float"?{FLOATS:1}:k==="cold"?{WINTER:1,MOVES:1}:k==="moves"?{MOVES:1}:{ROTOR:nt[b],...b==="wheel"?{WHEEL:1}:b==="indWheel"?{COG:1}:{}}].map(L=>[w(Ko,lp,{defines:L,side:gn}),Mt(L,Ko)])[0])},Zt={};function Qt(b,D,k){let L=n.models[b],U=new Ki;U.setIndex(new we(Bn.subarray(L.i[0],L.i[0]+L.i[1]),1)),U.setAttribute("position",dn),U.setAttribute("aN",ye),U.setAttribute("aC",Un),U.setAttribute("aK",hn),U.setAttribute("aS",Fn),U.setAttribute("aU",On);let H=(Q,it,Y,et)=>{let ut=new Ms(it,Y,et);return ut.setUsage(Gr),U.setAttribute(Q,ut),ut},V={n:b,cap:D,g:U,cut:H("iBuild",new Float32Array(D),1),P:H("iP",new Float32Array(D*4),4),R:H("iR",new Float32Array(D*4),4),A:H("iA",new Uint8Array(D*4),4,!0),B:H("iB",new Uint8Array(D*4),4,!0),c:0},[j,J]=b==="cloud"?[w(Ko,Fp,m),null]:kt(b,k);return V.m=A(U,j,b==="cloud"?9:0),J&&!Rn.has(b)&&!k&&(V.d=A(U,J,0,on,C)),U.instanceCount=0,Zt[b]=V}let he=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]),z=(b,D,k,L,U,H,V,j,J,Q,it,Y)=>{if(b.c>=b.cap)return;he.has(b.n)&&(it+=32);let et=b.c++;b.P.array.set([D,k,L,U],et*4),b.R.array.set([Math.cos(H),Math.sin(H),V,j],et*4),b.A.array.set([J[0]*255,J[1]*255,J[2]*255,Y*255],et*4),b.B.array.set([Q[0]*255,Q[1]*255,Q[2]*255,it],et*4)},F=["position","aN","aC","aK","aS","aU"],ct=b=>{E.remove(b.m),b.d&&C.remove(b.d),b.g.setIndex(null);for(let D of F)b.g.deleteAttribute(D);b.g.dispose()},At=b=>{b.g.instanceCount=b.c;for(let D of["P","R","A","B"])b[D].needsUpdate=!0;b.m.visible=b.c>0,b.d&&(b.d.visible=b.c>0)},yt=()=>{let b=new Ki;return b.setAttribute("position",new we(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),b.setIndex([0,1,2,0,2,3]),b},Et=(b,D,k,L,U)=>{let H=new Ms(U?new Uint8Array(k*L):new Float32Array(k*L),L,!!U);return H.setUsage(Gr),b.setAttribute(D,H),H},Nt=new Ki;Nt.setAttribute("position",new we(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Nt.setIndex([0,1,2,0,2,3]);let pt=1800,gt=Et(Nt,"iP",pt,4),Ft=Et(Nt,"iR",pt,4),q=Et(Nt,"iA",pt,4,!0);Tt.push(A(Nt,w(_p,Mp,{...m}),3));{let b=[],D=[],k=[];u.ways.forEach((U,H)=>{let V=(it,Y)=>{let et=u.towns[Y].c,ut=Math.ceil(Math.hypot(et[0]-it[0],et[1]-it[1])/60);return Array.from({length:ut},(xt,_t)=>[le(it[0],et[0],(_t+1)/ut),le(it[1],et[1],(_t+1)/ut),it[2],0])},j=U.p.length,J=V(U.p[0],U.a).reverse(),Q=[...J,...U.p,...V(U.p[j-1],U.b)];for(let[it,Y,et]of[[0,.3,0],[.78,.27,1]]){let ut=et?Q:U.p,xt=It=>et?It<=J.length?16*(U.a+1):It>=J.length+j-1?16*(U.b+1):0:0,_t=-1,St=0;for(let It=0;It<ut.length;It++){let Xt=ut[Math.max(0,It-1)],$t=ut[Math.min(ut.length-1,It+1)],ee=ut[It],Me=$t[0]-Xt[0],ke=$t[1]-Xt[1],Ce=Math.hypot(Me,ke)||1;Me/=Ce,ke/=Ce,It&&(St+=Math.hypot(ee[0]-ut[It-1][0],ee[1]-ut[It-1][1])/100);let sn=ee[0]/100-ke*it,He=ee[1]/100+Me*it,De=ee[2]/100+(ee[3]?.1:.045),tn=b.length/3,Ai=ee[3]?3:0;b.push(sn+ke*Y,He-Me*Y,De,sn-ke*Y,He+Me*Y,De),D.push(St,-1,H+xt(It),et,St,1,H+xt(It),et),_t>=0&&!(ee[3]&&ut[It-1][3]&&!1)&&k.push(_t,tn,tn+1,_t,tn+1,_t+1),_t=tn}}});let L=new en;L.setAttribute("position",new we(new Float32Array(b),3)),L.setAttribute("aW",new we(new Float32Array(D),4)),L.setIndex(k),Tt.push(A(L,w(Sp,bp,{...m,side:gn}),4))}let vt=[];{let b=[],D=[],k=[],L=[],U=[];u.cables.forEach((j,J)=>{let Q=0;for(let[it,...Y]of j.s){let et=it===1,ut=Y.map(_t=>[_t[0]/100,_t[1]/100,_t[2]/100]),xt=(_t,St,It,Xt,$t,ee)=>{let Me=St[0]-_t[0],ke=St[1]-_t[1],Ce=Math.hypot(Me,ke)||1,sn=et?.22:.34,He=ke/Ce*sn,De=-Me/Ce*sn,tn=k.length/3;k.push(_t[0]+He,_t[1]+De,It,_t[0]-He,_t[1]-De,It,St[0]+He,St[1]+De,Xt,St[0]-He,St[1]-De,Xt),L.push(Q,-1,J,$t,Q,1,J,$t,Q+Ce,-1,J,ee,Q+Ce,1,J,ee),U.push(tn,tn+2,tn+3,tn,tn+3,tn+1),Q+=Ce};if(et){ut.forEach((_t,St)=>{let It=ut[Math.max(0,St-1)],Xt=ut[Math.min(ut.length-1,St+1)];vt.push([J,_t[0],_t[1],_t[2],Math.atan2(Xt[1]-It[1],Xt[0]-It[0])+Math.PI/2])});for(let _t=1;_t<ut.length;_t++){let St=ut[_t-1],It=ut[_t],Xt=It[0]-St[0],$t=It[1]-St[1],ee=Math.hypot(Xt,$t)||1,Me=6;for(let ke of[-.34,.34]){let Ce=-$t/ee*ke,sn=Xt/ee*ke;for(let He=0;He<Me;He++){let De=He/Me,tn=(He+1)/Me,Ai=vr=>le(St[2],It[2],vr)+.93-4*.3*vr*(1-vr);b.push(St[0]+Xt*De+Ce,St[1]+$t*De+sn,Ai(De),St[0]+Xt*tn+Ce,St[1]+$t*tn+sn,Ai(tn)),D.push(J,J)}}for(let ke=0;ke<4;ke++){let Ce=ke/4,sn=(ke+1)/4,He=Ai=>le(St[2],It[2],Ai)+1-4*.3*Ai*(1-Ai),De=[St[0]+Xt*Ce,St[1]+$t*Ce],tn=[St[0]+Xt*sn,St[1]+$t*sn];xt(De,tn,He(Ce),He(sn),1,1)}}}else{let _t=ut[0],St=ut[1],It=Math.max(1,Math.round(Math.hypot(St[0]-_t[0],St[1]-_t[1])/4)),Xt=it===2||j.e&&j.s.indexOf(j.s.find($t=>$t[1]===Y[0]))>0;for(let $t=0;$t<It;$t++){let ee=$t/It,Me=($t+1)/It;xt([le(_t[0],St[0],ee),le(_t[1],St[1],ee)],[le(_t[0],St[0],Me),le(_t[1],St[1],Me)],.06,.06,Xt?1-ee:1,Xt?1-Me:1)}}}});let H=new en;H.setAttribute("position",new we(new Float32Array(b),3)),H.setAttribute("aL",new we(new Float32Array(D),1)),A(H,w(wp,Tp,m),5,Ao);let V=new en;V.setAttribute("position",new we(new Float32Array(k),3)),V.setAttribute("aF",new we(new Float32Array(L),4)),V.setIndex(U),A(V,w(Ap,Ep,{...m,side:gn}),6)}let dt=yt(),Ut=e?1300:3600,Rt=Et(dt,"iS",Ut,4),Dt=Et(dt,"iQ",Ut,4);A(dt,w(Cp,Rp,m),8),dt.instanceCount=0;let jt=yt(),ve=320,Ct=Et(jt,"iS",ve,4);A(jt,w(Pp,Ip,m),4.5),jt.instanceCount=0;let te=0,se=(b,D,k,L)=>{te<ve&&Ct.array.set([b,D,k,L],4*te++)},zt=yt(),Ne=420,cn=Et(zt,"iS",Ne,4);A(zt,w(Dp,Up,{...m,depthTest:!1}),7),zt.instanceCount=0;let Hn=yt(),Jr=Et(Hn,"iS",160,4),ir=Et(Hn,"iQ",160,4),ra=A(Hn,w(vp,yp,m),6.5),jr=0,Is=yt(),di=Et(Is,"iS",64,4),sr=Et(Is,"iQ",64,4),Qr=A(Is,w(gp,xp,m),2.5);ra.visible=Qr.visible=!1;let rr=e?300:520,es=yt(),to=Et(es,"iS",rr,4);for(let b=0;b<rr;b++)to.array.set([mt(b,61),mt(b,62),mt(b,63),mt(b,64)],b*4);to.needsUpdate=!0,es.instanceCount=rr;let eo=A(es,w(Lp,Np,{...m,depthTest:!1}),10);eo.visible=!1;let pi=u.trees,ql=pi.length/4;for(let[b,D]of["tree1","tree2","pine"].entries()){let k=[];for(let L=0;L<ql;L++)pi[4*L+3]===b&&(!e||L%2===0)&&k.push(L);Qt(("woods"+b in Zt,D),k.length+1500),Zt["w"+b]={m:D,L:k}}let ns=Qt("cloud",Wl.length);Wl.forEach((b,D)=>z(ns,b[0],b[1],e?17:18,b[2]/4,mt(D,3)*.5-.25,-9,0,Lt,Lt,13,mt(D,1))),At(ns);let no=b=>{let D=new ln(b,b,{format:Dn,type:an,minFilter:rn,magFilter:rn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return D.depthTexture=new jn(b,b,As),D.depthTexture.compareFunction=Go,D.depthTexture.minFilter=D.depthTexture.magFilter=Ze,D},oa=e?2048:4096,io=2048,aa=no(oa),or=no(io);d.uMapF.value=aa.depthTexture,d.uMapN.value=or.depthTexture;let O=new ot,Z=new ot,ht=new ot;function at(b,D,k,L,U,H){ht.copy(d.uSun.value),O.crossVectors(new ot(0,0,1),ht).normalize(),Z.crossVectors(ht,O);let V=new ot(D,k,1),j=L*(L>100?.86:.8),J=new Ue().set(O.x/L,O.y/L,O.z/L,-V.dot(O)/L,Z.x/j,Z.y/j,Z.z/j,-V.dot(Z)/j,-ht.x/U,-ht.y/U,-ht.z/U,V.dot(ht)/U,0,0,0,1);bt.value.copy(J),H.copy(new Ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(J)),l.setRenderTarget(b),l.clear(),l.render(C,R),l.setRenderTarget(null)}let rt=null,Ot=-9,Ht=2,Bt=-1;at(or,0,0,40,60,d.uShN.value);function Wt(b){(Ht>1||b)&&(at(aa,-17,18,212,330,d.uShF.value),d.uShP.value.w=424/oa*1.4,Ot=d.uT.value);let D=Vt.d<190?{x:Vt.x,y:Vt.y,h:We(Vt.d*.44,13,62)}:null;D?(b||Ht||!rt||Math.hypot(D.x-rt.x,D.y-rt.y)>rt.h*.16||Math.abs(D.h/rt.h-1)>.22)&&(rt=D,at(or,rt.x,rt.y,rt.h,60,d.uShN.value),d.uShP.value.set(1/io,rt.h*2/io*1.6,.0011,d.uShP.value.w)):(d.uShP.value.y=0,rt=null),Ht=0}let Gt=new Map,ae=new Map,fe=[],Yt=[],be=[],Jt=null,Ie=[],Fe=new Set,je=[],Kt=C0({HANDS:ea,STAND:ii,WALK:Ji,WORK:tr});function Mn(b,D=0,k=!1,L=null,U=[]){let H=new Map;for(let{town:Y,kind:et,project:ut}of U){let xt=b.areas[Y],_t=xt.districts||[];xt.districts=[..._t,et];let St=xt.districts.filter(It=>It===et).length;H.set("district"+Y+"."+et+St,{town:Y,kind:et,project:ut})}b.areas.forEach((Y,et)=>{!Y.districts?.length||u.towns[et].core||l0(u,u.towns[et],(ut,xt)=>{if(!ie(ut,xt))return 0;let _t=d.uBox.value,St=Math.floor((ut-_t.x)/(_t.z-_t.x)*1024),It=Math.floor((_t.w-xt)/(_t.w-_t.y)*990);return Pt[4*(It*1024+St)+1]*8/255})});let V=d.uT.value,j=Ou(u,b,e),J=new Set,Q=Y=>{if(!D)return-9;let et=mt(Y.length*31+Y.charCodeAt(Y.length-1)*7+Y.charCodeAt(1)*13+Y.charCodeAt(Y.length>>1)*17,5),ut=b.pace&&Ps.exec(Y);return V+.1+(ut&&ut[1]!=="ccs"?b.pace[+ut[2]]*(.15+.85*et):et)*D};for(let Y of j.out){J.add(Y.key);let et=Gt.get(Y.key);if(H.size&&/^(?:trim)?district/.test(Y.key)&&[...H.keys()].some(xt=>Y.key.startsWith(xt)||Y.key.startsWith("trim"+xt))){Gt.set(Y.key,{...Y,t0:1e9,t1:-2});continue}if(et&&et.m===Y.m&&Math.hypot(et.x-Y.x,et.y-Y.y)<.02){if(et.s=Y.s,et.a=Y.a,et.A=Y.A,et.B=Y.B,!k&&et.t1<0){let xt=et.cut&&et.cut.attr.array[et.cut.at]>0;et.t0=xt?V-.75:Q(Y.key),(xt||!D)&&(et.t1=0)}continue}if(k&&Ps.test(Y.key)&&!Fe.has(Y.key)){et&&(et.t1=.001,fe.push(et)),Gt.set(Y.key,{...Y,t0:1e9,t1:-(D?V+2:2)});continue}let ut=Q(Y.key);et&&(et.t1=D?ut:.001,fe.push(et)),Gt.set(Y.key,{...Y,t0:ut,t1:0})}if(k||(Fe=new Set(J)),L){for(let Y of Ou(u,L,e).out)if(Ps.test(Y.key)&&!J.has(Y.key)){J.add(Y.key);let et=Gt.get(Y.key);if(et&&et.t1<0){et.x=Y.x,et.y=Y.y,et.z=Y.z,et.s=Y.s;continue}et&&(et.t1=.001,fe.push(et)),Gt.set(Y.key,{...Y,t0:1e9,t1:-(D?V+2:2)})}}for(let[Y,et]of Gt)J.has(Y)||(D&&(et.t1<0&&(et.t0=-9),et.t1=et.t1<0||k?V+.02:Q(Y),fe.push(et)),Gt.delete(Y));Xl=k||D||L?$0():[],fe=D?fe.filter(Y=>Y.t1>V-1):[];let it=new Set;for(let Y of j.plots){it.add(Y.key);let et=ae.get(Y.key);et?Object.assign(et,Y):ae.set(Y.key,{...Y,t0:D?Q(Y.key)*1-.1:-9})}for(let Y of ae.keys())it.has(Y)||ae.delete(Y);Jt=b,Yt=j.smoke,be=j.glow,b.areas.forEach((Y,et)=>{x[et]=Y.light,d.uLight.value[et]=Y.light*p[et];let ut=u.towns[et],xt=Y.districts?.length?Zi(ut,Y):Math.max(2,Math.round((ut.core||ut.b.length)*[.28,.42,.56,.7,.86,.95,1][Y.age])),_t=0;for(let St=0;St<Math.min(xt,ut.b.length);St++)_t=Math.max(_t,Math.hypot(ut.b[St][0]-ut.c[0],ut.b[St][1]-ut.c[1])/100);d.uTown.value[et].z=_t+1.5,d.uTown.value[et].w=We((Y.age-1)/3,0,.8)}),d.uLight.value[13]=.7,u.ways.forEach((Y,et)=>{let ut=b.areas[Y.a],xt=b.areas[Y.b];d.uWay.value[et].set(ut.rail&&xt.rail?1:0,ut.cars&&xt.cars?2:1,0,1)});for(let Y=0;Y<32;Y++)d.uLink.value[Y]=b.links[Y]?1:0,d.uFlow.value[Y]=b.flows[Y]||0;je=D0(Gt,mi,H),Kt.set(Gt,b),wi(),pn(),Ht=2,Ae()}let Te=0;function wi(){let b={};for(let U of Gt.values())(b[U.m]=b[U.m]||[]).push(U);for(let U of fe)(b[U.m]=b[U.m]||[]).push(U);vt.forEach(([U,H,V,j,J])=>{Jt.links[U]&&(b[Jt.t<8?"pole":"pylon"]=b[Jt.t<8?"pole":"pylon"]||[]).push({x:H,y:V,z:j,s:Jt.t<8?1.5:1,a:J,t0:-9,t1:0,A:Lt,B:Lt,t:13,seed:.5})}),["w0","w1","w2"].forEach(U=>{let{m:H,L:V}=Zt[U];b[H]=b[H]||[]});for(let U in b){let H=Zt[U],V=b[U],j=U==="tree1"?Zt.w0.L:U==="tree2"?Zt.w1.L:U==="pine"?Zt.w2.L:null,J=V.length+(j?j.length:0);if((!H||H.cap<J)&&(H&&H.g&&ct(H),H=Qt(U,Math.ceil(J*1.5)+8)),H.c=0,j)for(let Q of j)z(H,pi[4*Q]/100,pi[4*Q+1]/100,pi[4*Q+2]/100-.03,1.25+.75*mt(Q,2),0,-9,0,Lt,Lt,13,mt(Q,3));for(let Q of V)Q.t0>=1e8&&(Q.cut={attr:H.cut,at:H.c},H.cut.array[H.c]=0,H.cut.needsUpdate=!0),z(H,Q.x,Q.y,Q.z,Q.s,Q.a,Q.t0,Q.t1,Q.A,Q.B,Q.t,Q.seed),Te=Math.max(Te,Q.t0<1e8?Q.t0+1.2:-Q.t1,Q.t1+.6);At(H)}for(let U in Zt){let H=Zt[U];H.g&&!b[U]&&U!=="cloud"&&!H.dyn&&(H.c=0,At(H))}let D=0;for(let U of ae.values()){if(D>=pt)break;gt.array.set([U.x-U.s*0,U.y,U.z,U.s],D*4),Ft.array.set([Math.cos(U.a),Math.sin(U.a),U.t0,0],D*4),q.array.set([U.age,U.zone,U.seed*255,U.t],D*4),D++}Nt.instanceCount=D,gt.needsUpdate=Ft.needsUpdate=q.needsUpdate=!0,D=0;let k=e?8:12;for(let U of Yt){let H=U.m?n.models[U.m].smoke||(U.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,U.r]];for(let V of H){let j=Math.cos(U.a||0),J=Math.sin(U.a||0),Q=U.s||1,it=U.x+(V[0]*j-V[1]*J)*Q,Y=U.y+(V[0]*J+V[1]*j)*Q,et=U.z+V[2]*Q,ut=mt(D,9);for(let xt=0;xt<k&&D<Ut;xt++)Rt.array.set([it,Y,et,V[3]*Q*1.7],D*4),Dt.array.set([Math.min(1,U.p),U.d||0,xt/k,(U.i??13)+Math.min(.999,ut)],D*4),D++}}dt.instanceCount=D,Rt.needsUpdate=Dt.needsUpdate=!0,D=0;for(let U of be){if(D>=Ne)break;cn.array.set(U,D*4),D++}zt.instanceCount=D,cn.needsUpdate=!0;let L=R0(Gt,mi,d.uT.value,Jr.array,ir.array);jr=L.end,Hn.instanceCount=L.count,L.count&&(Jr.needsUpdate=ir.needsUpdate=!0)}let nn=(b,D)=>{let k=[0];for(let L=1;L<b.length;L++)k.push(k[L-1]+Math.hypot(b[L][0]-b[L-1][0],b[L][1]-b[L-1][1])/100);return{Q:b,L:k,len:k[k.length-1],z:D}},ar=u.lanes.map(b=>nn(b)),Ti=u.port.map(b=>nn(b.p)),Bi=u.ways.map(b=>nn(b.p,1)),_e=(b,D,k=0)=>{let L=b.L;D=We(D,0,b.len-.001);let U=0,H=L.length-1;for(;H-U>1;){let et=U+H>>1;L[et]<=D?U=et:H=et}let V=b.Q[U],j=b.Q[U+1],J=(D-L[U])/(L[U+1]-L[U]||1),Q=j[0]-V[0],it=j[1]-V[1],Y=Math.hypot(Q,it)||1;return[(V[0]+Q*J)/100-it/Y*k,(V[1]+it*J)/100+Q/Y*k,b.z?le(V[2],j[2],J)/100+.05:0,Math.atan2(it,Q),V[3]]};function pn(){Ie=[];let b=Jt.t,D=L=>Zo(b,mt(L*7+b,3),Jt.green);ar.forEach((L,U)=>{let H=Math.max(1,Math.round(L.len/(b<3?95:b<10?75:58)));for(let V=0;V<H;V++)Ie.push({m:D(U*31+V),p:L,s:L.len*(V+mt(U,V))/H,v:(mt(U,V+50)<.5?1:-1)*(b<3?.9:1.35),k:1.15,o:.9,sea:1})}),Ti.forEach((L,U)=>{let H=u.towns[u.port[U].t].kai;Ie.push({m:b>3&&(U%3===1||b>11&&(U%3===0||H.L<6))?"ferry":Zo(b,mt(U*7+b,5),Jt.green),p:L,s:L.len*mt(U,8)*mt(U,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:H.a/1e3}),U%2===0&&Ie.push({m:b<8?"sailship":"fishing",p:L,s:L.len*mt(U,18),v:.7,k:b<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),Bi.forEach((L,U)=>{let H=u.ways[U],V=Jt.areas[H.a],j=Jt.areas[H.b];if(V.rail&&j.rail){let it=V.rail===1||j.rail===1,Y=L.len>60?2:1;for(let et=0;et<Y;et++)Ie.push({m:it?"loco":"etrain",p:L,s:L.len*(et+mt(U,4))/Y,v:(et?-1:1)*(it?2.1:3.4),k:1.35,back:1,train:it?4:2,rail:1})}let J=V.cars&&j.cars,Q=Math.round(L.len/(J?7.5:17)*(e?.6:1));for(let it=0;it<Q;it++){let Y=mt(U,it+30)<.5?1:-1;Ie.push({m:J?qr(mt(U,it)<.25?"lorry":"car",Jt.t,V.k,mt(U,it+21)):"cart",p:L,s:L.len*mt(U,it+7),v:Y*(J?2.2+mt(U,it+9):.42),k:J?1.7:1.9,back:1,o:.78+(Y>0?-.12:.12),c:Fu[Math.floor(mt(U,it+2)*8)],road:1})}});let k={};for(let L of Ie)k[L.m]=(k[L.m]||0)+(L.train&&L.m!=="etrain"?1:L.train||1),L.m==="loco"&&(k.wagon=(k.wagon||0)+L.train-1);for(let L in k)if(!Zt["$"+L]||Zt["$"+L].cap<k[L]){let U=Zt[L],H=Zt["$"+L];H&&ct(H);let V=Qt(L,k[L]+24,!0);V.dyn=!0,Zt["$"+L]=V,U?Zt[L]=U:delete Zt[L]}}let kn=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],Ke=b=>(b.o||0)*(b.quay?We((b.s-2)/6,0,1):1);function un(b){te=0,yn&&yn.clear();for(let L in Zt)Zt[L].dyn&&(Zt[L].c=0);let D=Vt.d<150,k=0;ra.visible=d.uT.value<jr;for(let L of Ie){let U=L.p.len,H=L.s0||0;if(L.rest>0?L.rest-=b:L.s+=L.v*b*(L.quay?We(.16+L.s/5,0,1):1),L.back?(L.s>U&&(L.s=U,L.v=-Math.abs(L.v)),L.s<H&&(L.s=H,L.v=Math.abs(L.v),L.quay&&(L.rest=9+7*mt(L.p.Q.length,1)))):L.s=(L.s+U)%U,L.road&&!D)continue;let V=Zt["$"+L.m];if(!V)continue;let j=L.v<0?-1:1,J=L.sea&&!L.back?We(Math.min(L.s,U-L.s)/6,0,1):1,Q=_e(L.p,L.s,Ke(L)*(L.road?1:j));if(!(Q[4]&&L.road)){if(L.sea){let it=L.quay&&j>0&&L.s<4.2?-1:1,Y=it*j,et=_e(L.p,L.s+Y*1.2>0?L.s+Y*1.2:L.s+1.2,Ke(L)*j),ut=L.s+Y*1.2>0?Math.atan2(et[1]-Q[1],et[0]-Q[0]):Math.atan2(Q[1]-et[1],Q[0]-et[0]);if(L.quay&&L.s<1.4&&L.yaw!==void 0&&(ut=Math.cos(L.yaw-L.lie)<0?L.lie+Math.PI:L.lie),L.yaw=Wn(L.yaw??ut,ut,b*1.2),z(V,Q[0],Q[1],0,L.k*J,L.yaw,-9,0,Lt,Lt,13,mt(V.c,1)),!ge&&d.uQuality.value&&k<di.count){let xt=P0(L,Q,J,mi(L.m)[1],d.uFar.value,_e);xt&&(di.array.set([Q[0],Q[1],xt.x,xt.y],k*4),sr.array.set([xt.hull,xt.span,xt.bend,xt.strength],k*4),k++)}continue}if(z(V,Q[0],Q[1],Q[2],L.road?L.k*le(1.5,1,Qi(34,110,Vt.d)):L.k,Q[3]+(j<0?Math.PI:0),-9,0,L.c||Lt,Lt,13,.5),L.train){let it=Zt["$"+(L.m==="loco"?"wagon":"etrain")],Y=L.m==="loco"?.6:1.2;for(let et=1;et<L.train;et++){let ut=_e(L.p,L.s-j*et*Y*L.k,0);it&&z(it,ut[0],ut[1],ut[2],L.k,ut[3]+(j<0?Math.PI:0)+(L.m==="etrain"?Math.PI:0),-9,0,L.m==="loco"?kn[et%4]:Lt,Lt,13,.5)}}}}Is.instanceCount=k,Qr.visible=k>0,k&&(di.needsUpdate=sr.needsUpdate=!0),Vt.d<95&&i0(u,Jt,d.uT.value,Vt,ge,e,(L,U,H,V,j,J,Q,it)=>z(qn(L,32),U,H,V,j,J,-9,0,Q,Lt,it,.5),mt),Yu(je,lr);for(let L of je){let U=U0(L);for(let H of L.meshes)if(H.cut&&H.t0>=1e8){let{attr:V,at:j}=H.cut;(Math.abs(V.array[j]-U)>.001||U===0&&V.array[j]!==0)&&(V.array[j]=U,V.needsUpdate=!0,(ge||d.uT.value-Bt>.28)&&(Bt=d.uT.value,Ht=Math.max(Ht,d.uT.value-Ot>1||ge?2:1)))}}if(Vt.d<150){ha();let L=ea(Jt.t),U=(H,...V)=>z(qn(H,48),...V);F0({sites:je,cur:Vt,T:d.uT.value,era:Jt.t,emit:U,small:e,still:ge,worker:(H,V,j,J,Q,it)=>{if(!yn)return;let Y=Q==="work"?0:Q==="dig"?1:2;yn.add(L[Y],H,V,j+.016,.46,J,[tr,Ul,Ji][Y],it),se(H,V,j+.02,.13)}}),Kt.draw({cur:Vt,T:d.uT.value,small:e,still:ge,high:d.uQuality.value,crowd:yn,blob:se,emit:U})}tm(b),cm(),lm(),um(b),im(b),yn&&yn.flush();for(let L in Zt)Zt[L].dyn&&At(Zt[L]);jt.instanceCount=te,Ct.needsUpdate=!0}let Wn=(b,D,k)=>{let L=(D-b+Math.PI*3)%(Math.PI*2)-Math.PI;return b+L*Math.min(1,k)},Ls=[],Qu="",ca=[],tf="",la=1,Xl=[],yn=null,ef=!1,nf=new Float32Array(13).fill(-9),ha=()=>{ef||!t.figure||(ef=!0,t.figure("folk").then(b=>{yn=y0(b,{mesh:A,own:T,small:e}),Ae()}).catch(()=>{}))},qn=(b,D)=>{let k="$"+b;if(Zt[k])return Zt[k];let L=Zt[b],U=Qt(b,D,!0);return U.dyn=!0,Zt[k]=U,L?Zt[b]=L:delete Zt[b],U},Yl=()=>We(.6*Vt.d/40,.5,1.15);function ua(b,D,k,L,U,H,V,j=1){if(!yn)return;let J=ea(Jt?Jt.t:0),Q=Math.cos(U),it=Math.sin(U),Y=.46*L;for(let et=0;et<3;et++){let ut=et?-.3*L:.18*L,xt=et?et===1?-Y:Y:0,_t=b+ut*Q-xt*it,St=D+ut*it+xt*Q;yn.add(J[et],_t,St,k,L*(et===1?.96:1),U+(H===ii?(et-1)*.18:0),H,V+et*1.9),j&&se(_t,St,k,.24*L)}}function $0(){let b=[],D={};for(let[k,L]of Gt){if(!(L.t1<0)||L.m==="blades"||L.m==="vanes"||L.m==="sails"||L.m==="wheel")continue;let U=Ps.exec(k);if(!U||U[1]==="wo"&&!k.endsWith(".0")||U[1]==="ccs"||U[1][0]==="o"&&U[1]!=="oilst")continue;let H=U[1]+U[2];(D[H]=(D[H]||0)+1)>2||b.push({x:L.x,y:L.y,z:L.z,a:+U[2],k,tree:U[1]==="wo"||U[1]==="wet",n:b.length})}return b}let Qe=null,fa=-1,is=[],sf=(b,D,k)=>{if(!Qe||Qe.w!==b||!k)return k;if(D<Qe.t1){let L=Qe.q;return[L[0],L[1],L[2],Math.atan2(R.position.y-L[1],R.position.x-L[0]),1,0,D<Qe.t0+1.5?Es:ii]}return b.phase!==void 0&&!b.stay&&(b.phase-=Qe.t1-Qe.t0),Qe=null,b.stay?k:ku(b,D)||k};function Z0(b,D){let k=null,L=1;if(Vt.d>70)return k;for(let U of is){let[,H,V,j,J]=U,[Q,it]=Os.project(H,V,j+J*.5),Y=J/2/(2*Math.tan(R.fov*Math.PI/360)/Ge*Math.hypot(R.position.x-H,R.position.y-V,R.position.z-j)),et=Math.max(Math.abs(b-Q)/Math.max(15,Y*.7),Math.abs(D-it)/Math.max(20,Y*1.15));et<L&&(L=et,k=U)}return k}function rf(b){let D=d.uT.value,[k,L,U,H]=b;return Qe&&Qe.w!==k&&!Qe.w.stay&&Qe.w.phase!==void 0&&(Qe.w.phase-=Math.min(D,Qe.t1)-Qe.t0),Qe={w:k,q:[L,U,H],h:b[4],t0:D,t1:D+7},Ae(),{a:fa,m:k.m,ride:k.ride}}let Xn=null;function J0(b,D=1){if(!(b>=0)){Xn&&!Xn.t1&&(Xn.t1=d.uT.value),Ae();return}if(!Jt||Xn&&Xn.i===b&&!Xn.t1)return;let k=fr(b,0),L=u.towns[b],U=L.b.slice(0,Zi(L,Jt.areas[b])),H=Math.cos(L.a/1e3),V=Math.sin(L.a/1e3),j=ma(b).slice(0,4),J=[],Q=[],it=[],Y=e?18:26,et=(ut,xt,_t,St)=>ut.every(It=>Math.hypot(It[0]-xt,It[1]-_t)>St);for(let ut=0,xt=-3;xt<=4.4;xt+=.38)for(let _t=-4.4;_t<=4.4;_t+=.38,ut++){let St=k[0]+_t+.2*(mt(ut,51)-.5),It=k[1]+xt+.2*(mt(ut,52)-.5),Xt=Math.hypot(St-k[0],It-k[1]);if(Xt<1.05||Xt>4.6||!ie(St,It))continue;let $t=Xt+(xt<0?-1.1*xt:0),ee=!0;for(let Me of U){let ke=St-Me[0]/100,Ce=It-Me[1]/100;if(Math.max(Math.abs(ke*H+Ce*V),Math.abs(Ce*H-ke*V))<1.24){ee=!1;break}Math.abs(ke)<1.5&&Ce>0&&Ce<3.6&&($t+=(3.6-Ce)*.7)}ee&&et(j,St,It,.55)&&J.push([St,It,$t])}if(J.sort((ut,xt)=>ut[2]-xt[2]),D!==2)for(let[ut,xt]of J){if(it.length>4)break;Math.hypot(ut-k[0],xt-k[1])>1.5&&xt>k[1]-.4&&et(it,ut,xt,1.35)&&it.push([ut,xt,ur(ut,xt)])}for(let[ut,xt]of J){if(Q.length>=Y)break;if(!et(Q,ut,xt,.5)||!et(it,ut,xt,.36))continue;let _t=Q.length,St=Math.atan2(xt-k[1],ut-k[0]);Q.push(Object.assign([ut,xt],Qo(Jt.t,_t+37*b,Jt.areas[b].age),{stay:!0,x:ut,y:xt,z:ur(ut,xt)+.03,a:St+Math.PI,far:[ut+1.9*Math.cos(St),xt+1.9*Math.sin(St)],act:D===2?ii:[Xr,Es,ii,Xr,Es][_t%5],late:.9*mt(_t,53)}))}Xn={i:b,P:Q,F:it,t0:d.uT.value},Ae()}function j0(b,D,k){if(!Xn)return;let L=Xn,U=L.t1?We((b-L.t1)/1.8,0,1):0;if(U>=1){Xn=null;return}if(L.i!==k)return;for(let V of L.P){let j=We((b-L.t0-V.late)/1.7,0,1);if(j<=0)continue;let J=ge?1:U?1-U:j,Q=J<1&&J>0,it=[le(V.far[0],V.x,J),le(V.far[1],V.y,J),V.z,V.a+(U?Math.PI:0),1,0,Q?Ji:V.act];it=sf(V,b,it);let Y=D*1.06*V.k*We(J*4,.2,1);is.push([V,it[0],it[1],it[2],Y]),yn.add(V.m,it[0],it[1],it[2],Y,it[3],it[6],it[6]===Ji?b*7+V.phase:it[6]===Xr?b*6+V.phase:b*4.4+V.phase,V.c,k),se(it[0],it[1],it[2],.24*Y)}let H=D*1.12;L.F.forEach((V,j)=>{let J=(ge?1:We((b-L.t0-.12*j)/.5,0,1))*(1-U);J>0&&z(qn("dannebrog",10),V[0],V[1],V[2]-(1-J)*2.8*H,H,.22*Math.sin(b*1.7+j*1.3)+.1*Math.sin(b*4.1+j),-9,0,Lt,Lt,13,.5)})}let Kl=b=>{let D="st$"+b;if(Zt[D])return Zt[D];let k=Zt[b],L=Qt(b,b==="puff"?208:60,!0);return L.dyn=!0,Zt[D]=L,k?Zt[b]=k:delete Zt[b],L};function Q0(b,D,k,L){let U=Xn&&Xn.i===L&&!Xn.t1;if(la=ge?U?0:1:la+((U?0:1)-la)*(1-Math.exp(-b*2.6)),!ca.length)return;T0(ca,ge?0:b,is.filter(V=>V[5]===Ji),V=>!!Qe&&Qe.w===V.who&&D<Qe.t1);let H=(1-Qi(78,116,Vt.d))*la;if(!(H<.02))for(let V of ca){let[j,J,Q]=V.p,it=V.z+.045,Y=Math.cos(Q),et=Math.sin(Q),ut=H*(ge?1:V.big),xt=V.who||(V.who=Object.assign(Qo(Jt.t,V.id,Jt.areas[L].age),{stay:!0,ride:V.k==="bikeb"?"bike":V.k})),_t=k*xt.k*ut;if(V.k.includes("bike")){let It=V.k==="boxbike",Xt=It?.165:.09;_t=k*(.95+.1*(xt.phase/9))*ut,z(Kl(V.k),j,J,it,_t,Q,-9,0,V.c,Lt,L,.5),yn.add(xt.m,j-Y*Xt*_t,J-et*Xt*_t,it,_t,Q,Fl,V.way*3.1/_t,xt.c,L),se(j,J,it-.02,-.27*_t),is.push([xt,j,J,it+.1,_t,Fl]),It&&yn.add(V.id%2?"girl0":"boy3",j+Y*.27*_t,J+et*.27*_t,it+.13*_t,_t*.6,Q,ta,0,V.c,L);continue}let St=V.size*ut;z(Kl(V.model||V.k),j,J,it,St,Q,-9,0,V.c,Lt,L,.5);for(let It of V.len>.8?[-.27,.27]:[0])se(j+Y*It*V.len,J+et*It*V.len,it-.02,-(V.len>.8?.3:.32)*ut);if(V.k==="cart"&&(yn.add(xt.m,j-Y*.062*St,J-et*.062*St,it+.093*St,_t*.96,Q,ta,0,xt.c,L),is.push([xt,j-Y*.062*St,J-et*.062*St,it+.06*St,_t,ta])),V.smoke&&Vt.d<72)for(let It=0;It<4;It++){let Xt=((ge?.2:D*.8)+It/4+V.id*.37)%1,$t=V.len*.5+.015+Xt*(.06+.2*V.now),ee=(V.k==="lorry"||V.k==="bus"?.4:.56)+.26*Xt;z(Kl("puff"),j-Y*$t+.02*Math.sin(Xt*9+V.id),J-et*$t+.02*Math.cos(Xt*8+V.id),it+.05+.17*Xt,(.024+.04*Xt)*Math.min(1,(1-Xt)*2.4)*ut,0,-9,0,[ee,ee*.985,ee*.96],Lt,L,.5)}}}function tm(b){if(is.length=0,fa=-1,Vt.d>150||(ha(),!yn))return;let D=d.uT.value,k=-1,L=1e9;u.towns.forEach((J,Q)=>{let it=Math.hypot(Vt.x-J.c[0]/100,Vt.y-J.c[1]/100)/(J.R/100);it<L&&(L=it,k=Q)});let U=Jt.areas[k],H=L<2.2?[k,U.age,Jt.t,Zi(u.towns[k],U),U.k.coal?1:0,U.districts].join():"";H!==Qu&&(Qu=H,Ls=H?[...v0(u.towns[k],U,k,e,Jt.t,ie,Ee),...r0(u.towns[k],U,k,Jt.t,mt,e)]:[]);{let J=H?Zi(u.towns[k],U):0,Q=H?[k,J,Jt.t,U.ride||0,!!U.k.ammonia,!!U.k.efuel,!!U.k.sea].join():"";Q!==tf&&(tf=Q,ca=Q?b0(S0(u.towns[k],J,ie),k,Jt.t,U.ride||0,e,U):[])}let V=Yl();if(Ls.length){let J=D<nf[k];fa=k;for(let Q of Ls){let it=sf(Q,D,ku(Q,D));if(!it)continue;let Y=(Q.job?Math.min(V,.53):V)*Q.k*We(it[4],.2,1);is.push([Q,it[0],it[1],it[2],Y,it[6]]),yn.add(Q.m,it[0],it[1],it[2],Y,it[3],J?Xr:it[6],J?D*7+Q.phase:it[6]===Ji?it[5]*9.6/V:D*(it[6]===Es?5:4)+Q.phase,Q.c,k),se(it[0],it[1],it[2],.24*Y)}}if(fa=k,Q0(b,D,V,k),j0(D,V,k),lr)return;let j=0;for(let J of Xl){if(j>8)break;let Q=Gt.get(J.k);if(!Q||Q.t0<D||Math.hypot(J.x-Vt.x,J.y-Vt.y)>Vt.d*.5)continue;j++;let it=mt(J.n,3)*6.28;J.tree||z(qn("crane",24),J.x+1.25*Math.cos(it),J.y+1.25*Math.sin(it),J.z,1.15,D*.22+it,-9,0,Lt,Lt,13,.5);let Y=ea(Jt.t);for(let et=0;et<5;et++){let ut=it+.9+et*1.13+.1*Math.sin(D*.3+et*2.1),xt=1.05+.28*mt(J.n*7+et,4),_t=J.x+xt*Math.cos(ut),St=J.y+xt*Math.sin(ut);yn.add(Y[(J.n+et)%3],_t,St,J.z+.02,V*1.05,ut+Math.PI+.25*(mt(et,J.n)-.5),J.tree||et%3===2?Ul:tr,D*(4.6+mt(et,5))+et*2.2),se(_t,St,J.z+.02,.25*V)}}}let em={u0:[["court"]],u1:[["infirmary"]],u2:[["garden"],["tree1",-.82,.88,.06,1.32],["tree1",.82,.88,.06,1.32],["tree2",.82,-.88,.06,.8],["tree2",-.82,-.88,.06,.8]],flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},mn=null;function nm(b,D){if(b==="crew")return ha(),mn={P:[],crew:!0,big:1.18,w:1,x:Vt.x,y:Vt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Ae(),!0;let k=(b==="wind"?D>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:em[b]||[[b]]).map(([V,j=0,J=0,Q=0,it=1])=>({m:V,x:j,y:J,z:Q,s:it}));if(k.some(V=>!n.models[V.m]))return mn=null,!1;let L=0,U=0;for(let V of k){let[j,J]=Bu(n,s,V.m);L=Math.max(L,V.z+j*V.s),U=Math.max(U,Math.hypot(V.x,V.y)+J*V.s)}let H=new Map;for(let V of k)H.set(V.m,(H.get(V.m)||0)+1);for(let[V,j]of H)if(!Zt["h$"+V]){let J=Zt[V],Q=Qt(V,j+4,!0);Q.dyn=!0,Zt["h$"+V]=Q,J?Zt[V]=J:delete Zt[V]}return mn={P:k,big:Math.max(L,U*1.25),w:L>U*3?1.45:1,x:Vt.x,y:Vt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Ae(),!0}function im(b){let D=mn;if(!D)return;let k=d.uT.value,L=ge?1:1-Math.exp(-b*26);D.k+=((D.on?1:0)-D.k)*(ge?1:1-Math.exp(-b*15)),D.on&&(D.x=le(D.x,D.gx,L),D.y=le(D.y,D.gy,L));let U=.48*Math.hypot(R.position.x-D.x,R.position.y-D.y,R.position.z)/Ge,H=D.yaw+(ge?0:.22*Math.sin(k*1.4)),V=(e?64:78)*D.w*U/D.big*Math.max(.001,D.k),j=D.x,J=D.y,Q=.7+V*D.big*(ge?.12:.12+.03*Math.sin(k*5)),it=U*(e?17:21)*D.k;if(D.to){D.p=Math.min(1,(D.p||0)+(ge?1:b*3.2));let ut=D.p*D.p*(3-2*D.p);if(j=le(j,D.to.x,ut),J=le(J,D.to.y,ut),Q=le(Q,D.to.z,D.p*D.p),V=le(V,D.to.s,ut),it*=1-ut,D.p>=1){mn=null;return}}else if(!D.on&&D.k<.02&&D.end){mn=null;return}let Y=Math.cos(H),et=Math.sin(H);for(let ut of D.P){let xt=Zt["h$"+ut.m];xt&&xt.c<xt.cap&&z(xt,j+(ut.x*Y-ut.y*et)*V,J+(ut.x*et+ut.y*Y)*V,Q+ut.z*V,V*ut.s,H,-9,0,Lt,Lt,13,.5)}D.crew&&ua(j,J,Q,V*1.05,H,Es,k*5,0),it>.05&&z(qn("ring",2),j,J,.95,it,0,-9,0,Lt,Lt,13,.5),se(j,J,.7,V*D.big*.34)}let $l=null,so=0,cr=0,of=null,ro="",Zl=["",null],da=null,lr=null,af=b=>Array.from(b,D=>D?1:0).join("");function cf(b){let D=af(b);return Zl[0]!==D&&(tt(),$l=$l||G0(K,B,G,s["nb.P"],s["nb.I"]),Zl=[D,$l(b)]),Zl[1]}function sm(b,D){if(!b){so=cr=0,ro="",D&&(d.uReal.value=d.uOld.value=0),Ae();return}let k=af(b);if(k===ro)return;let L=cf(b),U=!ro||D;d.uRealG.value=[...ro].some((H,V)=>H==="1"&&k[V]==="0")?1:0,ro=k;for(let H=0;H<L.length;H++)st[2*H]=U?L[H]:st[2*H+1],st[2*H+1]=L[H];ft.needsUpdate=!0,d.uRealK.value=U?1:0,so=1,cr=b.every?.(H=>H)?0:1,D&&(d.uReal.value=1,d.uOld.value=cr),of=of||sa("old").then(H=>{let V=f(H,Dn,!0);d.uOldT.value.dispose(),d.uOldT.value=V,Ae()},()=>{}),Ae()}let hr=b=>{let D=u.towns[b].c,k=Hl[b],L=d.uFar.value;return[D[0]/100+k[0]*L,D[1]/100+k[1]*L,1+k[2]*L]},lf={},mi=b=>lf[b]=lf[b]||Bu(n,s,b),Jl=[],hf=b=>{if(Jl[b]!==void 0)return Jl[b];let D=u.towns[b],k=d.uTown.value[b].z-1.5,L=-1.2,U=-1;for(let H of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let V of[1]){let j=0;for(let[J,Q]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])ao(D.c[0]/100+(k*J+Q)*Math.cos(H),D.c[1]/100+(k*J+Q)*Math.sin(H))===b&&(j+=V);j>U&&(U=j,L=H)}return Jl[b]=L},uf=new Map,ur=(b,D)=>{let k=Math.round(b*2)*2048+Math.round(D*2),L=uf.get(k);if(L===void 0){let U=s["dk.P"],H=b*32767/450,V=D*32767/450,j=1e18,J=0;for(let Q=0;Q<U.length;Q+=3){let it=(U[Q]-H)**2+(U[Q+1]-V)**2;it<j&&(j=it,J=Q)}L=j<(3*32767/450)**2?U[J+2]*8/32767:0,uf.set(k,L)}return L},jl=[],Ql={},rm=[[1,.74,.24],[.72,.79,.9]],om=[.24,.15,.07],am=b=>{if(Ql[b]!==void 0)return Ql[b];let D=u.towns[b],k=d.uTown.value[b].z-1.5,L=hf(b),U=-2.5,H=-1;for(let V of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(V-L),Math.cos(V-L)))<.75)continue;let j=0;for(let[J,Q]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])ao(D.c[0]/100+Hl[b][0]+(k*J+Q)*Math.cos(V),D.c[1]/100+Hl[b][1]+(k*J+Q)*Math.sin(V))===b&&j++;j>H&&(H=j,U=V)}return Ql[b]=U};function cm(){if(!jl.length)return;let b=d.uT.value,D={},k=2*Math.tan(R.fov*Math.PI/360)/Ge,L=R.matrixWorld.elements,U=(e?1:1.4)*We(d.uFar.value*1.6-.4,0,1);for(let H of jl){let V=k0[H.k];if(!V)continue;let j=D[H.a]=(D[H.a]??-1)+1,J=am(H.a),Q=hr(H.a),it=(d.uTown.value[H.a].z-1.5)*Q[2],Y=Math.hypot(R.position.x-Q[0],R.position.y-Q[1],R.position.z),et=Math.max(1.05,(e?31:47)*k*Y/1.76),ut=it*1.06+.9*et+.7*(1-d.uFar.value),xt=Q[0]+ut*Math.cos(J)-j*1.45*et*Math.sin(J),_t=Q[1]+ut*Math.sin(J)+j*1.45*et*Math.cos(J),St=0,It=0;for(let[Ce,sn=0,He=0,De=0]of V){let tn=mi(Ce);St=Math.max(St,De+tn[0]),It=Math.max(It,Math.hypot(sn,He)+tn[1])}let Xt=ur(xt,_t),$t=Math.min(1.45/St,.86/It),ee=le(.55,.16,d.uFar.value)+(ge?0:.3*Math.sin(b*.55+H.a)),Me=Math.cos(ee),ke=Math.sin(ee);se(xt,_t,Xt,.78*et),z(qn("plinth",16),xt,_t,Xt,et,0,-9,0,Lt,Lt,13,.5);for(let[Ce,sn=0,He=0,De=0]of V){let tn=xt+(sn*Me-He*ke)*$t*et,Ai=_t+(sn*ke+He*Me)*$t*et,vr=Xt+(.31+De*$t)*et,xf=$t*et/(he.has(Ce)?1+d.uFar.value:1);if(z(qn(Ce,60),tn,Ai,vr,xf,ee,-9,0,rm[H.first?0:1],Lt,77,.5),U>0)for(let Rm of[-1,1])for(let Pm of[-1,1]){let Im=U*k*Y,Lm=.22*et,ch=lh=>Im*(Rm*L[lh]+Pm*L[4+lh])-Lm*L[8+lh];z(qn(Ce,60),tn+ch(0),Ai+ch(1),vr+ch(2),xf,ee,-9,0,om,Lt,205,.5)}}}}function lm(){if(!lr)return;ha();let b=d.uT.value,D={},k=2*Math.tan(R.fov*Math.PI/360)/Ge;for(let L of lr){if(L.state==="go"&&L.a!==L.b){let St=(da=da||ju(u,nn))(L.a,L.b),It=We(L.f,0,1)*St.len,Xt=St.L[St.L.length-1];for(let De of St.L){if(It<=De.p.len){Xt=De;break}It-=De.p.len}let $t=_e(Xt.p,Xt.back?Xt.p.len-It:It,0),ee=Xt.sea||$t[4],Me=ee?Jt.t<3?"sailship":"steamship":L.kind===2?"lorry":L.kind===1?"loco":"cart",ke=k*Math.hypot(R.position.x-$t[0],R.position.y-$t[1],R.position.z),Ce=Math.max(ee?1:L.kind===1?1.35:1.8,(ee?e?26:32:L.kind===1?e?17:22:e?25:32)*ke/(2*mi(Me)[1]));ee||se($t[0],$t[1],$t[2],mi(Me)[1]*Ce*.95);let sn=L.yaw=Wn(L.yaw??$t[3]+(Xt.back?Math.PI:0),$t[3]+(Xt.back?Math.PI:0),.14);z(qn(Me,40),$t[0],$t[1],ee?0:$t[2],Ce,sn,-9,0,Me==="lorry"?Fu[6]:Lt,Lt,13,.5);let He=[$t[0],$t[1],(ee?.55:.8)*mi(Me)[0]*Ce+(ee?0:$t[2])];if(Me==="loco"){let De=_e(Xt.p,(Xt.back?Xt.p.len-It:It)-(Xt.back?-1:1)*.66*Ce,0);z(qn("wagon",80),De[0],De[1],De[2],Ce,sn,-9,0,kn[L.id%2],Lt,13,.5),He=[De[0],De[1],De[2]+.8*mi("wagon")[0]*Ce]}ua(He[0],He[1],He[2],(e?16:20)*ke,-1.45,ii,b*4+L.id,0);continue}if(L.state==="work"&&L.site&&Vt.d<150&&je.some(St=>St.job===L))continue;if(L.state==="work"&&Vt.d<150){let St=ma(L.a),It=D[L.a+"w"]=(D[L.a+"w"]??0)+1,Xt=St[Math.min(St.length-1,It+1)];ua(Xt[0],Xt[1],Xt[2],Yl()*1.05,2.2,tr,b*4.8+L.id*2);continue}let U=u.towns[L.a],H=D[L.a]=(D[L.a]??-1)+1,V=hf(L.a)+Math.ceil(H/2)*.62*(H%2?-1:1),j=d.uTown.value[L.a],J=hr(L.a),Q=(j.z-1.5)*J[2]+.6+H*.4,it=J[0]+Q*Math.cos(V),Y=J[1]+Q*Math.sin(V),et=ur(it,Y),ut=k*Math.hypot(R.position.x-it,R.position.y-Y,R.position.z);if(L.state==="work"){let St=mi("crane")[0],It=Math.max(1.3,(e?32:42)*ut/St);se(it,Y,et,.34*It),z(qn("crane",40),it,Y,et,It,b*.45+L.id*2,-9,0,Lt,Lt,13,.5)}let xt=Math.max(Yl(),(L.state==="work"?e?27:34:e?22:28)*ut),_t=L.state==="work"?.8*xt:0;ua(it+_t,Y-_t*.4,et,xt,-1.45+(L.state==="work"?.9:0),L.state==="work"?tr:ii,b*(L.state==="work"?4.8:4)+L.id*2)}}let pa={};function ma(b){let D=Jt&&Jt.areas[b],k=u.towns[b],L=D?Zi(k,D):4,U=L+"";if(pa[b]&&pa[b].key===U)return pa[b].l;let H=k.c,V=k.b.slice(0,L).map(Y=>[Y[0]/100,Y[1]/100]),j=[],J=H[0]/100,Q=H[1]/100;for(let Y=-7;Y<=5;Y+=.45)for(let et=-7;et<=7;et+=.45){let ut=J+et,xt=Q+Y,_t=ie(ut,xt)&&ie(ut-.5,xt)&&ie(ut+.5,xt)&&ie(ut,xt-.4),St=Math.hypot(et,Y*1.15);if(_t){for(let[It,Xt]of V){let $t=Math.abs(ut-It),ee=xt-Xt;if(Math.max($t,Math.abs(ee))<1.62){_t=!1;break}$t<1.7&&ee>0&&ee<4.6&&(St+=(4.6-ee)*1.1)}_t&&j.push([St,ut,xt])}}j.sort((Y,et)=>Y[0]-et[0]);let it=[];for(let[,Y,et]of j)if(it.every(ut=>Math.hypot(ut[0]-Y,ut[1]-et)>1.15)&&it.push([Y,et,ur(Y,et)+.03]),it.length>5)break;return it.length||it.push([J,Q,H[2]/100]),pa[b]={key:U,l:it},it}let fr=(b,D)=>{let k=ma(b);return k[Math.min(k.length-1,D)]},dr=new Map,ga=[],hm=(b,D,k)=>{let L=(da=da||ju(u,nn))(b,D),U=We(k,0,1)*L.len,H=L.L[L.L.length-1];for(let j of L.L){if(U<=j.p.len){H=j;break}U-=j.p.len}let V=_e(H.p,H.back?H.p.len-U:U,0);return{q:V,yaw:V[3]+(H.back?Math.PI:0),wet:H.sea||V[4]}};function um(b){if(!ga.length)return;let D=d.uT.value,k=2*Math.tan(R.fov*Math.PI/360)/Ge,L=d.uFar.value;for(let U of ga){let H=dr.get(U.id);(!H||H.P!==U.P)&&(H&&H.gone(),H=_0(U.P,{mesh:A,own:T,scene:E}),H.ready(),dr.set(U.id,H));let V=(e?58:80)*(U.big||1),j,J,Q,it,Y,et=!1,ut=!1,xt=(_t,St,It)=>Math.max(1.22,V*le(1,1.15,L)*k*Math.hypot(R.position.x-_t,R.position.y-St,R.position.z-It));if(U.b!==void 0&&U.b!==U.a){let _t=hm(U.a,U.b,U.f);[j,J,Q]=_t.q,et=!!_t.wet,it=_t.yaw,ut=!0,Y=xt(j,J,Q);let St=fr(U.a,U.k||0),It=fr(U.b,U.k||0),Xt=We(U.f*14,0,1),$t=We((1-U.f)*14,0,1);if(Xt<1&&(j=le(St[0],j,Xt),J=le(St[1],J,Xt),Q=le(St[2],Q,Xt)),$t<1&&(j=le(It[0],j,$t),J=le(It[1],J,$t),Q=le(It[2],Q,$t)),et){let ee=Jt.t<3?"sailship":Jt.t<10?"steamship":"ferry",Me=Math.max(1.2,Y*.95/mi(ee)[0]);z(qn(ee,40),j,J,0,Me,it,-9,0,Lt,Lt,13,.5),Q=.42*mi(ee)[0]*Me}}else{let _t=fr(U.a,U.k||0),St=[-2.15,-2.75,-1.55,2.7][U.k||0],It=hr(U.a),Xt=(d.uTown.value[U.a].z-1.5)*It[2];Y=xt(_t[0],_t[1],_t[2]);let $t=It[0]+(Xt+.35*Y)*Math.cos(St),ee=It[1]+(Xt+.35*Y)*Math.sin(St);j=le(_t[0],$t,L),J=le(_t[1],ee,L),Q=le(_t[2],ur($t,ee),L),it=Math.atan2(R.position.y-J,R.position.x-j)+(U.turn||0)}if(H.yaw=H.yaw===void 0||ge?it:Wn(H.yaw,it,b*(ut?4:6)),U.P.walk=ut&&!et?7.5:0,U.P.run(b,ge),U.light&&U.light(U.a),H.at=[j,J,Q,Y],H.show(j,J,Q,Y,H.yaw,U.a,ge),et||se(j,J,Q,.3*Y),U.ring){let _t=.42*Y;z(qn("ring",6),j,J,Q+.03,_t*(1+.05*Math.sin(D*3)),0,-9,0,Lt,Lt,13,.5)}}}function fm(b){ga=b||[];let D=new Set(ga.map(k=>k.id));for(let[k,L]of dr)D.has(k)||(L.gone(),dr.delete(k));Ae()}function ff(b,D){let k=null,L=1;for(let[U,H]of dr){if(!H.at)continue;let[V,j,J,Q]=H.at,[it,Y]=Os.project(V,j,J+Q*.5),et=Q/2/(2*Math.tan(R.fov*Math.PI/360)/Ge*Math.hypot(R.position.x-V,R.position.y-j,R.position.z-J)),ut=Math.max(Math.abs(b-it)/Math.max(18,et*.62),Math.abs(D-Y)/Math.max(24,et*1.1));ut<L&&(L=ut,k=U)}return k}let oo=-1,pr=0,th=0;function dm(b){let D=new Float32Array(P*S),k=[-190,-172,200,205];for(let U of u.areas[b])for(let H=0;H<S;H++){let V=k[3]-(H+.5)/S*377,j=[];for(let J=0,Q=U.length/2,it=Q-1;J<Q;it=J++){let Y=U[2*it+1]/10,et=U[2*J+1]/10;Y>V!=et>V&&j.push((U[2*it]+(U[2*J]-U[2*it])*(V-Y)/(et-Y))/10)}j.sort((J,Q)=>J-Q);for(let J=0;J+1<j.length;J+=2){let Q=(j[J]+190)/390*P,it=(j[J+1]+190)/390*P;for(let Y=Math.max(0,Math.floor(Q));Y<=Math.min(P-1,Math.floor(it));Y++)D[H*P+Y]=Math.max(D[H*P+Y],Math.min(Y+1,it)-Math.max(Y,Q))}}let L=new Float32Array(P*S);for(let U=0;U<2;U++){for(let H=0;H<S;H++)for(let V=0;V<P;V++){let j=H*P+V;L[j]=(D[H*P+Math.max(0,V-1)]+D[j]*2+D[H*P+Math.min(P-1,V+1)])/4}for(let H=0;H<S;H++)for(let V=0;V<P;V++){let j=H*P+V;D[j]=(L[Math.max(0,H-1)*P+V]+L[j]*2+L[Math.min(S-1,H+1)*P+V])/4}}for(let U=0;U<D.length;U++)M[U]=D[U]*255;I.needsUpdate=!0}let ao=(b,D)=>{b*=10,D*=10;for(let k=0;k<13;k++)for(let L of u.areas[k]){let U=!1;for(let H=0,V=L.length/2,j=V-1;H<V;j=H++)L[2*H+1]>D!=L[2*j+1]>D&&b<(L[2*j]-L[2*H])*(D-L[2*H+1])/(L[2*j+1]-L[2*H+1])+L[2*H]&&(U=!U);if(U)return k}return-1};function pm(b,D,k,L=9){let U=ao(b,D);if(U>=0&&(!k||k[U]))return U;let H=-1,V=L*10;b*=10,D*=10;for(let j=0;j<13;j++)if(!(k&&!k[j])){for(let J of u.areas[j])for(let Q=0;Q<J.length;Q+=4){let it=Math.hypot(J[Q]-b,J[Q+1]-D);it<V&&(V=it,H=j)}for(let J of u.towns[j].s.O){let Q=Math.hypot(J[0]/10-b,J[1]/10-D)*.8;Q<V&&(V=Q,H=j)}}return H>=0?H:U}let Pn=2,Ge=2,$e={l:0,r:0,t:0,b:0},mr=[0,0],mm=[...u.areas.flatMap(b=>b.flatMap(D=>{let k=[];for(let L=0;L<D.length;L+=16)k.push([D[L]/10,D[L+1]/10]);return k})),[d.uFrame.value.x,d.uFrame.value.y],[d.uFrame.value.x,d.uFrame.value.w],[d.uFrame.value.z,d.uFrame.value.y],[d.uFrame.value.z,d.uFrame.value.w]],df="",eh=null;function nh(){let b=[Pn,Ge,$e.l,$e.r,$e.t,$e.b].join();if(b===df)return{...eh};let D=Math.max(120,Pn-$e.l-$e.r)*.965,k=Math.max(120,Ge-$e.t-$e.b)*.955,L=53,U=Ge/(2*Math.tan(R.fov*Math.PI/360)),H=Math.sin(L*Math.PI/180),V=Math.cos(L*Math.PI/180),j=-13,J=14,Q=700;for(let it=0;it<14;it++){let Y=9,et=-9,ut=9,xt=-9;for(let[_t,St]of mm){let It=Q+V*(St-J),Xt=(_t-j)/It,$t=H*(St-J)/It;Y=Math.min(Y,Xt),et=Math.max(et,Xt),ut=Math.min(ut,$t),xt=Math.max(xt,$t)}j+=(Y+et)/2*Q,J+=(ut+xt)/2*Q/H,Q*=Math.max((et-Y)*U/D,(xt-ut)*U/k)}return df=b,eh={x:j,y:J,d:Q,az:0,el:L},{...eh}}let Vt={x:-13,y:14,d:800,az:0,el:53},re={...Vt},gm=null,gr=b=>b<45?le(26,33,Qi(22,45,b)):le(33,53,Qi(45,330,b));function xm(b){let D=b.flatMap(it=>Array.isArray(it)?[it]:u.areas[it].flatMap(Y=>{let et=[];for(let ut=0;ut<Y.length;ut+=16)et.push([Y[ut]/10,Y[ut+1]/10]);return et})),k=Math.max(120,Pn-$e.l-$e.r)*.94,L=Math.max(120,Ge-$e.t-$e.b)*.9,U=Ge/(2*Math.tan(R.fov*Math.PI/360)),H=0,V=0,j=300,J=50;for(let[it,Y]of D)H+=it/D.length,V+=Y/D.length;for(let it=0;it<14;it++){J=gr(j);let Y=Math.sin(J*Math.PI/180),et=Math.cos(J*Math.PI/180),ut=9,xt=-9,_t=9,St=-9;for(let[It,Xt]of D){let $t=Math.max(20,j+et*(Xt-V)),ee=(It-H)/$t,Me=Y*(Xt-V)/$t;ut=Math.min(ut,ee),xt=Math.max(xt,ee),_t=Math.min(_t,Me),St=Math.max(St,Me)}H+=(ut+xt)/2*j,V+=(_t+St)/2*j/Y,j*=Math.max((xt-ut)*U/k,(St-_t)*U/L)}let Q=nh();return j>Q.d*.96?Q:{x:H,y:V,d:Math.max(60,j),az:0,el:J}}let xa=0,Ns=0,ss=!1,pf=b=>{ss=!1,Object.assign(re,nh()),b&&Object.assign(Vt,re),oo=-1,pr=0,Ae()};function vm(b,D=1,k=!1,L){ss=!1;let U=u.towns[b],H=Math.max(120,Pn-$e.l-$e.r),V=Math.max(120,Ge-$e.t-$e.b),j=Math.tan(R.fov*Math.PI/360),J=Math.max(U.R/100,7)+4,Q=Math.max(2.15*J*Ge/(2*j)/H,2*J*.62*Ge/(2*j)/V)*D;Object.assign(re,{x:U.c[0]/100,y:U.c[1]/100,d:Q,az:0,el:gr(Q)-3},L),k&&Object.assign(Vt,re),Ae()}function va(){let b=nh();re.d=We(re.d,8.5,b.d*1.12);let D=1-We(re.d/b.d,0,1);re.x=We(re.x,le(b.x,-185,D**.6),le(b.x,185,D**.6)),re.y=We(re.y,le(b.y,-165,D**.6),le(b.y,195,D**.6))}function ym(){let b=Vt.az*Math.PI/180,D=Vt.el*Math.PI/180,k=Vt.x-Math.sin(b)*Math.cos(D)*Vt.d,L=Vt.y-Math.cos(b)*Math.cos(D)*Vt.d,U=Math.sin(D)*Vt.d+1;R.position.set(k,L,U),R.up.set(0,0,1),R.lookAt(Vt.x,Vt.y,1),R.near=Math.max(.5,Vt.d*.06),R.far=Vt.d*9+500,d.uNear.value=R.near,R.aspect=Pn/Ge,R.setViewOffset(Pn,Ge,mr[0],mr[1],Pn,Ge),R.updateProjectionMatrix(),R.updateMatrixWorld(),R.matrixWorldInverse.copy(R.matrixWorld).invert(),d.uVP.value.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),d.uEye.value.copy(R.position),d.uFog.value.set(Vt.d*1.25+20,Vt.d*4.2+260);let H=R.matrixWorld.elements;d.uRight.value.set(H[0],H[1],H[2]),d.uUp.value.set(H[4],H[5],H[6])}let ya=new ot;function rs(b,D,k=.62){ya.set(b/Pn*2-1,1-D/Ge*2,.5).unproject(R).sub(R.position);let L=(k-R.position.z)/ya.z;return L>0?[R.position.x+ya.x*L,R.position.y+ya.y*L]:null}let gi=new Map,os=0,_m=null,Ds=!1,_a=b=>{let D=i.getBoundingClientRect();return[b.clientX-D.left,b.clientY-D.top]},Mm=b=>{Ds&&(i.setPointerCapture?.(b.pointerId),gi.set(b.pointerId,_a(b)),os=0,_m=null,gm=null,Ns=0,i.classList.add("drag"))},Sm=b=>{let D=_a(b);if(!gi.has(b.pointerId)){if(b.pointerType==="mouse"&&t.onHover){let L=rs(...D);t.onHover(L?ao(...L):-1,...D)}return}let k=gi.get(b.pointerId);if(gi.size===1){let L=D[0]-k[0],U=D[1]-k[1];if(os+=Math.abs(L)+Math.abs(U),os<5&&b.pointerType!=="mouse")return;if(b.buttons&2||b.shiftKey)re.az+=L*.25,re.el=We(re.el+U*.18,22,74),Vt.az=re.az,Vt.el=re.el;else{let H=rs(...k),V=rs(...D);H&&V&&(re.x+=H[0]-V[0],re.y+=H[1]-V[1],va(),Vt.x=re.x,Vt.y=re.y)}gi.set(b.pointerId,D)}else if(gi.size===2){let L=[...gi].find(([Y])=>Y!==b.pointerId)[1],U=Math.hypot(D[0]-L[0],D[1]-L[1]),H=Math.hypot(k[0]-L[0],k[1]-L[1])||1,V=Math.atan2(D[1]-L[1],D[0]-L[0]),j=Math.atan2(k[1]-L[1],k[0]-L[0]);os+=9;let J=[(D[0]+L[0])/2,(D[1]+L[1])/2],Q=rs(...J);ih(H/U,Q,!0);let it=(V-j)*180/Math.PI;it>180&&(it-=360),it<-180&&(it+=360),re.az+=it*.8,Vt.az=re.az,gi.set(b.pointerId,D)}os>=5&&(ss=!0),Ae()};function ih(b,D,k){let L=re.d;re.d*=b,va();let U=1-re.d/L;D&&U>0&&(re.x+=(D[0]-re.x)*U,re.y+=(D[1]-re.y)*U),va(),re.el=gr(re.d),k&&Object.assign(Vt,re),ss=!0,Ae()}let bm=b=>{if(!gi.has(b.pointerId))return;let D=_a(b);if(gi.delete(b.pointerId),i.classList.remove("drag"),os<6&&Ds&&t.onHero){let k=ff(...D);if(k){t.onHero(k);return}}if(os<6&&Ds&&t.onFolk){let k=Z0(...D);if(k){t.onFolk(rf(k));return}}if(os<6&&Ds&&t.onPick){let k=rs(...D);if(k){let L=-1,U=1e9;u.towns.forEach((H,V)=>{let j=hr(V),J=Math.hypot(k[0]-j[0],k[1]-j[1]-1)/(H.R/100);J<U&&(U=J,L=V)}),t.onPick(U<1.15?L:ao(...k),...D)}}},wm=b=>{Ds&&(b.preventDefault(),ih(Math.exp(We(b.deltaY,-120,120)*(b.ctrlKey?.006:.0016)),rs(..._a(b))))};i.addEventListener("pointerdown",Mm),i.addEventListener("pointermove",Sm),i.addEventListener("pointerup",bm),i.addEventListener("pointercancel",b=>{gi.delete(b.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",wm,{passive:!1}),i.addEventListener("contextmenu",b=>Ds&&b.preventDefault());let zn=1,Ma=0,as=0,xr=0,sh=0,Sa=!0,ge=!!t.still,cs=t.night?1:0,Us=cs,co=null,ba=!1,rh=1,mf=1,wa=(b,D,k,L)=>L.set(le(b[0],D[0],k),le(b[1],D[1],k),le(b[2],D[2],k));function Tm(){let b=cs;if(co){let D=(d.uT.value-co.t)/co.d;if(D>=1)co=null;else{let k=Qi(.18,.42,D)*(1-Qi(.66,.92,D));b=cs<.5?k*.92:1-k}}if(d.uMix.value=b,wa(ts.sunC,Gl.sunC,Qi(0,.8,b),d.uSunC.value),wa(ts.sky,Gl.sky,b,d.uSkyC.value),wa(ts.gnd,Gl.gnd,b,d.uGndC.value),wa(ts.haze,Gl.haze,b,d.uHaze.value),b>.02&&b<.98){let D=Math.sin(b*Math.PI);d.uSunC.value.multiply(new ot(1+.1*D,1-.18*D,1-.42*D)),d.uHaze.value.multiply(new ot(1+.3*D,1-.02*D,1-.18*D))}}let ls=Zr,hs=Zr,us=null,Ta=!1;function Am(b){if(us){let Y=(d.uT.value-us.t)/us.d;hs=Y<1?$u((.36+Y)%1,Ta):Zr,Y>=1&&(us=null)}if(ls!==hs){let Y=ge?1:1-Math.exp(-b*(us?9:2.2)),et=0;ls=ls.map((ut,xt)=>{let _t=hs[xt]-ut;return et=Math.max(et,Math.abs(_t)),ut+_t*Y}),(et<.002||ge)&&(ls=hs)}let[D,k,L,U,H,V,j,J]=ls;if(d.uYa.value.set(D,k,L,U),d.uYb.value.set(H,J),U>0){let Y=1-d.uMix.value;d.uSunC.value.multiply(new ot(1-.13*U,1-.07*U,1+.03*U)),d.uGndC.value.multiplyScalar(1+.75*U),d.uSkyC.value.multiply(new ot(1-.06*U*Y,1-.02*U*Y,1+.03*U*Y))}let Q=j*.3*We((95-Vt.d)/40,0,1),it=ge?0:Math.max(V*(Vt.d>200?.7:1),Q);eo.visible=it>.01,it>.01&&(d.uFk.value.set(it,V>=Q?0:1),d.uFl.value.set(Vt.x,Vt.y,0,We(Vt.d*1.35,16,470)))}function gf(b){d.uStill.value=ge?1:0,d.uPx.value=2*Math.tan(R.fov*Math.PI/360)/Ge,Ns&&(xa+=(Ns-xa)*(1-Math.exp(-b*2.2)),Math.abs(Math.log(re.d/Vt.d))<.012&&Math.hypot(re.x-Vt.x,re.y-Vt.y)<Vt.d*.01&&(Ns=0)),d.uT.value+=b;let D=d.uT.value,k=1-Math.exp(-b*(Ns?xa:4.2));ge&&(Object.assign(Vt,re),cs=Us);let L=Ns?.42*Math.hypot(re.x-Vt.x,re.y-Vt.y):0;Vt.d*=Math.exp(Math.log((re.d+L)/Vt.d)*k),Vt.x=le(Vt.x,re.x,k),Vt.y=le(Vt.y,re.y,k),Vt.az=re.az+(1-k)*Math.atan2(Math.sin((Vt.az-re.az)*Math.PI/180),Math.cos((Vt.az-re.az)*Math.PI/180))*180/Math.PI,Vt.el=le(Vt.el,L>1?gr(re.d+L):re.el,k);{let U=ge?1:k,H=($e.r-$e.l)/2,V=($e.b-$e.t)/2;mr=[le(mr[0],H,U),le(mr[1],V,U)]}cs=Math.abs(Us-cs)<.004?Us:le(cs,Us,1-Math.exp(-b*3)),d.uSel.value=le(d.uSel.value,pr,ge?1:1-Math.exp(-b*7)),d.uPaint.value=le(d.uPaint.value,th,ge?1:1-Math.exp(-b*11)),d.uPaint.value<.004&&!th&&(d.uPaint.value=0),ah.step(b,ge),d.uReal.value=le(d.uReal.value,ah.on?0:so,ge?1:1-Math.exp(-b*2.4)),d.uReal.value<.004&&!so&&(d.uReal.value=0),d.uOld.value=le(d.uOld.value,cr,ge?1:1-Math.exp(-b*(so&&!cr?.7:2.4))),d.uOld.value<.004&&!cr&&(d.uOld.value=0),d.uRealK.value=ge?1:Math.min(1,d.uRealK.value+b/1.7),Tm(),Am(b),rh=le(rh,mf,1-Math.exp(-b*3)),d.uGo.value+=b*(rh-1);for(let U=0;U<13;U++)if(p[U]!==g[U]){let H=g[U];p[U]=ge||Math.abs(p[U]-H)<.01?H:le(p[U],H,1-Math.exp(-b*9)),d.uLight.value[U]=x[U]*p[U]}if(Wl.forEach((U,H)=>{let V=(U[0]+D*.42*(1+.2*H%3)+230)%470-230;ns.P.array[H*4]=V,d.uCloud.value[H].set(V,U[1],U[2]*1.05,d.uCl.value*(1-d.uMix.value*.6))}),ns.P.needsUpdate=!0,d.uFar.value=.95*Qi(150,460,Vt.d),d.uCl.value=Qi(170,420,Vt.d)*(Jt&&Jt.clouds===0?0:.93),ns.m.visible=d.uCl.value>.01,Jt&&un(ge?0:b),ym(),D<Te&&!ge)!Ht&&(D*30|0)%4===0&&(Ht=1),D-Ot>.35&&(Ht=2);else if(Te&&D>=Te){Te=0,Ht=2;let U=fe.length;fe=[],U&&wi()}Wt(),me.render(E,R,Xe,Vt.d,ge||!b),qe(E,R,Vt.d,d.uQuality.value),t.onFrame&&t.onFrame(Os)}function Fs(b){if(Ma=0,ba||!Sa)return;let D=as?Math.min(.05,(b-as)/1e3):.016;if(as&&!ge){let k=b-as;if(k>27?xr++:k<20&&sh++,xr+sh>=50){let L=Math.min(devicePixelRatio||1,2);xr>24&&zn>.8?(zn=Math.max(.8,zn*.84),l.setPixelRatio(zn),l.setSize(Pn,Ge,!1)):xr>24&&k>75?d.uQuality.value?(d.uQuality.value=0,Ht=2):zn>.65&&(zn=.65,l.setPixelRatio(zn),l.setSize(Pn,Ge,!1)):xr<3&&zn<L&&!Fs.max&&(zn=Math.min(L,zn*1.12),l.setPixelRatio(zn),l.setSize(Pn,Ge,!1),Fs.n=(Fs.n||0)+1,Fs.n>4&&(Fs.max=1)),xr=sh=0}}as=b,gf(ge?0:D),ge||(Ma=requestAnimationFrame(Fs))}function Ae(){!Ma&&Sa&&!ba&&!Em&&(Ma=requestAnimationFrame(Fs))}let Em=!!t.manual,oh=()=>{let b=i.getBoundingClientRect();Pn=Math.max(2,Math.round(b.width)),Ge=Math.max(2,Math.round(b.height)),l.setPixelRatio(zn),l.setSize(Pn,Ge,!1),Ae()};zn=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),oh(),new ResizeObserver(()=>{oh(),va()}).observe(i),document.addEventListener("visibilitychange",()=>{Sa=!document.hidden,as=0,Sa&&Ae()}),i.addEventListener("webglcontextlost",b=>{b.preventDefault(),ba=!0,t.onLost&&t.onLost()});let ki=new ot,ah=q0({R:l,U:d,cam:R,picture:sa,texture:b=>f(b,Dn,!0),meshes:Tt,ask:Ae}),Cm=()=>Jt?Jt.t>9?8:Jt.t>4?5:0:0,Os={map:u,get high(){return!!d.uQuality.value},quality(b){d.uQuality.value=b?1:0,Ht=2,Ae()},set:Mn,home:pf,visit:vm,zoom:ih,cur:Vt,goal:re,info:()=>l.info.render,get strayed(){return ss},get ratio(){return zn},size:oh,pad(b,D){$e={...$e,...b},D&&(mr=[($e.r-$e.l)/2,($e.b-$e.t)/2]),Ae()},free(b){Ds=b,i.style.touchAction=b?"none":""},still(b){ge=b,as=0,Ae()},stop(b){ba=b,as=0,b||Ae()},round(b,D){Ta=!!D,us=b&&!ge?{t:d.uT.value,d:b}:null,us||(hs=Zr),Ae()},season(b,D,k){us=null,Ta=!!k,hs=$u(b,Ta),D&&(ls=hs),(ls!==hs||D)&&Ae()},get year(){return ls},rise:ah,hour(b){mf=b?b.wind:1;for(let D=0;D<13;D++)g[D]=b&&b.lit?b.lit[D]:1;b&&(Us=b.dark),Ae()},night(b,D){Us=b?1:0,D&&(cs=Us),Ae()},swing(b){co=b&&!ge?{t:d.uT.value,d:b}:null},select(b){b>=0?(b!==oo&&dm(b),pr=1):pr=0,oo=b,Ae()},clouds(b){d.uCl.value=b},paint(b){b&&(tt(),d.uLev.value.set(b),d.uHov.value=-1),th=b?1:0,Ae()},hover(b){d.uHov.value=b,Ae()},at(b,D,k,L){let U=rs(b,D);return U?{a:pm(U[0],U[1],k,L),x:U[0],y:U[1]}:{a:-1}},hold:nm,holdAt(b,D){if(!mn)return;let k=rs(b,D);mn.on=!!k,k&&(mn.gx=k[0],mn.gy=k[1],mn.new&&(mn.x=k[0],mn.y=k[1],mn.new=!1)),Ae()},letGo(b,D){if(!mn)return;if(mn.end=!0,b===void 0||b<0){mn.on=!1,Ae();return}let k=null;if(D){for(let[U,H]of Gt)if(U.startsWith(D)&&H.t1<0&&(k=H,!mn.first))break}let L=hr(b);mn.to=k?{x:k.x,y:k.y,z:k.z,s:k.s}:{x:L[0],y:L[1],z:1,s:.4},Ae()},heroes:fm,heroAt(b){let D=dr.get(b);if(!D||!D.at)return null;let[k,L,U,H]=D.at,V=Os.project(k,L,U),j=Os.project(k,L,U+H);return[j[0],j[1],V[1]-j[1],k,L,U,H]},hit:ff,street(b,D=!1,k=0,L){ss=!1,k=k||We(28*Ge/844,17,31);let U=fr(b,0);Object.assign(re,{x:U[0],y:U[1]+1.4,d:k,az:0,el:gr(k)+Cm()},L),D&&Object.assign(Vt,re),oo=-1,pr=0,Ae()},spots:ma,glide(b){xa=0,Ns=b},look(b,D,k,L){ss=!1,Object.assign(re,{x:b,y:D,d:k,az:0,el:gr(k)},L),Ae()},find(b){let D=null;for(let[k,L]of Gt)if(k.startsWith(b)&&L.m!=="blades"&&L.m!=="vanes"&&L.m!=="sails"&&L.m!=="wheel"&&(!D||L.t1<0)&&(D=L,L.t1<0))break;return D&&[D.x,D.y,D.z]},locations:()=>O0(u,Gt,je,lr,fr),realm:sm,prepare:b=>{cf(b)},crews(b){lr=b,(!b||ge)&&Ae()},marks(b){jl=b||[],Ae()},frame(b,D){ss=!1,Object.assign(re,xm(b)),D&&Object.assign(Vt,re),oo=-1,pr=0,Ae()},folkAt(){if(!Qe||d.uT.value>Qe.t1)return null;let b=Qe.q;return Os.project(b[0],b[1],b[2]+Qe.h*1.12)},get near(){return is},askFolk:rf,feast:J0,cheer(b,D=5){nf[b]=d.uT.value+D,Ae()},get folk(){return Ls.length},get crowd(){return yn},get works(){return Xl.length},town(b,D){let k=hr(b),L=Jt?Jt.areas[b].age:0;return D?ki.set(k[0],k[1]-3.4-d.uFar.value*(d.uTown.value[b].z-1.5)*.9,.4):ki.set(k[0],k[1]+2.2+d.uFar.value*(d.uTown.value[b].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][L]*(1+d.uFar.value)),ki.project(R),[(ki.x*.5+.5)*Pn,(.5-ki.y*.5)*Ge,ki.z<1]},project(b,D,k){return ki.set(b,D,k).project(R),[(ki.x*.5+.5)*Pn,(.5-ki.y*.5)*Ge]},step(b,D=1){for(let k=0;k<D;k++)gf(b)},get puffs(){return dt.instanceCount},smS:Rt,smQ:Dt,renderer:l,U:d};return pf(!0),Os}export{Pb as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
