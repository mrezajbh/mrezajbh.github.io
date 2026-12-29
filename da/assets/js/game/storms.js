// Storm floods that really happened, with the heights of the water that were measured, for the sea on the map (sea.js) and for the game by the clock (play.js).
// at: [place, km to the east and to the north on the 3D map, metres above the normal water]. Positions of the places: GeoNames (CC BY 4.0). Every flood names its sources. see: the towns between which it can be seen.
export const FOOT=.31385;                                         // a Danish foot from 1835 to 1907 (https://lex.dk/fod_-_m%C3%A5leenhed)
const KDI=["Danske højvandsstatistikker 2024","https://mst.dk/media/ikykmzej/hoejvandsstatistikker-2024-05-11-2024.pdf"];
export const STORMS=[
  // the heights of 1872 come from A. Colding, who collected them in feet; Korsør, Faaborg, Assens and Rødby from the same book of the museum
  {id:"1872",y:1872,day:"13. november 1872",m:10.4,see:[6,7,10,11],sea:"Østersøen",x:"En storm driver Østersøen ind over Falster, Lolland og kysterne omkring de sydlige bælter. Næsten 100 mennesker dør på land og mindst 250 på havet. Derefter bygges lange diger.",
    at:[["Sønderborg",-45,-121,10*FOOT],["Assens",-37,-81,10*FOOT],["Kolding",-64,-56,9.5*FOOT],["Marstal",2,-127,9.5*FOOT],["Faaborg",-16,-100,(9+1/12)*FOOT],["Køge",107,-58,8.25*FOOT],["Gedser",94,-156,8*FOOT],["Rødby",56,-148,12*FOOT],["Svendborg",8,-104,7.75*FOOT],["Fredericia",-47,-48,6.75*FOOT],["Nykøbing Falster",90,-135,5.5*FOOT],["Korsør",41,-74,1.55],["Nexø",158,132,6*FOOT],["Gudhjem",147,148,6*FOOT]],
    s:[["Marstal Søfartsmuseum: stormfloden i 1872","https://www.marmus.dk/images/pdf/download/Da%20vandene%20steg.pdf"],["Lex","https://lex.dk/stormfloden_den_13._november_1872"]]},
  {id:"1981",y:1981,day:"24. november 1981",m:10.8,see:[5,7],sea:"Nordsøen",x:"Den højeste vandstand, der nogensinde er målt ved Esbjerg og ved Højer.",at:[["Højer",-114,-114,4.62],["Esbjerg",-129,-58,4.22]],s:[KDI]},
  {id:"1999",y:1999,day:"3. december 1999",m:11.1,see:[5,7],sea:"Nordsøen",x:"Den højeste vandstand, der nogensinde er målt ved Ribe.",at:[["Ribe",-109,-74,5]],s:[KDI]},
  {id:"2023",y:2023,day:"20. oktober 2023",m:9.6,see:[6,7,10,11],sea:"Østersøen",x:"I Aabenraa står vandet 42 cm over mærket for en stormflod, der kommer én gang på hundrede år. Langs mange kyster æder bølgerne digerne.",at:[["Aabenraa",-68,-106,2.16],["Haderslev",-64,-83,2.14],["Sønderborg",-45,-121,2.1],["Rødvig",120,-80,1.69]],s:[["Lex","https://lex.dk/stormfloden_den_20._oktober_2023"]]}
];
// The water between the gauges, on a field of w x h cells over the map (box: west, south, east, north, in km; the first row lies in the north): near a gauge its own height, between gauges a mean in which the nearer one counts more
// (1 over the square of the distance). Beyond 34 km from every measured place the picture ends softly: there nobody measured, and nothing is shown (rule of the picture).
const NEAR=34,FAR=50;
export function field(storm,w,h,[x0,y0,x1,y1]=[-190,-172,200,205]){
  const o=new Float32Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=x0+(i+.5)/w*(x1-x0),y=y1-(j+.5)/h*(y1-y0);let a=0,b=0,n=1e9;for(const[,gx,gy,m]of storm.at){const d=Math.hypot(x-gx,y-gy),k=1/(d*d+4);a+=k*m;b+=k;if(d<n)n=d}
    const t=Math.min(1,Math.max(0,(FAR-n)/(FAR-NEAR)));o[j*w+i]=a/b*t*t*(3-2*t)}
  return o;
}
// How much higher the oceans stand in 2100 than in 1995 to 2014 when the Earth is so much warmer: likely range and median in metres (IPCC 2021, table 9.10). Between the levels a straight line; below 1.5 degrees the report has no level, there the value of 1.5 stands
export const RISE={deg:[1.5,2,3,4,5],m:[[.34,.44,.59],[.4,.51,.69],[.5,.61,.81],[.58,.7,.92],[.69,.81,1.05]],s:["IPCC 2021, tabel 9.10","https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Chapter_09.pdf"]};
export const rise=d=>{const D=RISE.deg,x=Math.min(5,Math.max(1.5,d));let i=0;while(i<D.length-2&&x>D[i+1])i++;const k=(x-D[i])/(D[i+1]-D[i]);return[0,1,2].map(j=>RISE.m[i][j]+(RISE.m[i+1][j]-RISE.m[i][j])*k)};
// The part of the map that a panel leaves free: above it, or beside it where the window is low and wide (a phone on its side). r, b: what the panel takes at the right and below
export const free=(app,e)=>{const W=app.clientWidth,H=app.clientHeight,side=e.offsetWidth<W*.7&&e.offsetHeight>H*.8;return side?{w:e.offsetLeft-2,h:H-4,r:W-e.offsetLeft,b:0}:{w:W,h:e.offsetTop,r:0,b:H-e.offsetTop}};
// the stars for the coasts that the player has held (flood.js), kept in this browser
const KEY="game1-flood",ALL=["1872","2023"];
export const held=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(ALL.filter(k=>[1,2,3].includes(x[k])).map(k=>[k,x[k]]))}catch(e){return{}}};
export const hold=(id,n)=>{const x=held();if(n>(x[id]||0)){x[id]=n;try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}};
/* made by a program from /assets/js/game/storms.js, sha256 93d6cf8fe849e96a */
