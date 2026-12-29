import{$D,$P,$Z}from"../../i18n.js";// The wind farm seen from above, for a browser that cannot draw the 3D machine: the same field, the same turbines and wakes in a flat picture, and the same hands.
import {FIELD,WRECK,WAKE,V80} from "./e-farm.js";
const PI=Math.PI,R=V80.D/2;let W=1,H=1,K=1;                                                 // the picture in points, and points for a metre
const X=x=>W*.43+x*K,Y=y=>H*.5-y*K;
export const cam={az:0,el:0};
export function paint(c,S,dpr){
  const r=c.getBoundingClientRect(),a=Math.round(r.width*dpr),b=Math.round(r.height*dpr),g=c.getContext("2d");if(!g)return false;if(!a||!b)return true;if(c.width!==a||c.height!==b){c.width=a;c.height=b}W=a;H=b;K=Math.min(a*.8,b*.94)/1400;
  g.fillStyle="#1f5d78";g.fillRect(0,0,a,b);const t=(270-S.w)*PI/180,x=Math.cos(t),y=Math.sin(t),out=1100;
  // the wakes: as wide and as weak as the equation says
  S.Q.forEach((p,i)=>{for(let k=0;k<22;k++){const d=out*k/22,e=out*(k+1)/22,w=R+WAKE*d,v=R+WAKE*e;g.fillStyle=`rgba(255,255,255,${(.42*(R/w)**2*(S.u[i]/9)).toFixed(3)})`;g.beginPath();for(const[q,s]of[[d,w],[e,v],[e,-v],[d,-w]])g.lineTo(X(p[0]+x*q-y*s),Y(p[1]+y*q+x*s));g.fill()}});
  g.lineWidth=1.6*dpr;g.setLineDash([5*dpr,5*dpr]);g.strokeStyle="#f6eedd";g.beginPath();for(const p of FIELD)g.lineTo(X(p[0]),Y(p[1]));g.closePath();g.stroke();g.strokeStyle="#ffb35e";g.beginPath();g.arc(X(WRECK[0]),Y(WRECK[1]),WRECK[2]*K,0,2*PI);g.stroke();g.setLineDash([]);
  g.textAlign="center";g.textBaseline="middle";g.font=`600 ${11*dpr}px sans-serif`;g.fillStyle="#ffd9a8";g.fillText("wreck",X(WRECK[0]),Y(WRECK[1]));g.fillStyle="#f6eedd";g.fillText("N",X(0),14*dpr);
  S.Q.forEach((p,i)=>{const on=S.held===i||S.pick===i;g.lineWidth=(on?4:2.6)*dpr;g.strokeStyle="#fff8e6";g.beginPath();g.moveTo(X(p[0]-y*R*1.6),Y(p[1]+x*R*1.6));g.lineTo(X(p[0]+y*R*1.6),Y(p[1]-x*R*1.6));g.stroke();g.fillStyle=on?"#e8bd5e":"#14242d";g.beginPath();g.arc(X(p[0]),Y(p[1]),(on?11:9)*dpr,0,2*PI);g.fill();g.fillStyle=on?"#14242d":"#fff8e6";g.fillText($Z($D(String(i+1))),X(p[0]),Y(p[1])+.5*dpr)});
  return true;
}
export function grab(rig,S,u,v){let b=-1,m=(.09*Math.min(W,H*1.4))**2;S.Q.forEach((p,i)=>{const d=(X(p[0])-u*W)**2+(Y(p[1])-v*H)**2;if(d<m){m=d;b=i}});return b}
export const reach=(rig,u,v)=>[(u*W-W*.43)/K,(H*.5-v*H)/K];
/* made by a program from /assets/js/game/lab/plan.js, sha256 9626519c06ddc47b */
