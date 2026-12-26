// The sounds of the game. No file is loaded: the browser makes every sound from a few tones and some noise. They are off until the visitor switches them on, and the choice is kept.
const KEY="game1-sound",read=()=>{try{return localStorage.getItem(KEY)==="1"}catch(e){return false}},write=x=>{try{localStorage.setItem(KEY,x?"1":"0")}catch(e){}};
// notes by their number (69 = a, 440 Hz)
export const note=n=>440*2**((n-69)/12);
// what is heard: [kind, note or Hz, start in s, length in s, loudness, more]. bell = three partials of a small bell, tone = one soft tone, brass = a horn, hit = noise through a filter
export const SOUNDS={
  tap:[["hit",1900,0,.03,.32],["tone",74,0,.05,.2,62]],
  pick:[["tone",67,0,.09,.32,72]],
  put:[["hit",700,0,.07,.5],["tone",45,0,.13,.5,33],["tone",67,.05,.09,.14]],
  no:[["tone",55,0,.12,.24],["tone",51,.11,.18,.24]],
  heart:[["bell",81,0,.5,.2],["bell",88,.09,.8,.22]],
  coin:[["bell",86,0,.25,.16],["bell",91,.07,.55,.18]],
  learn:[["hit",2600,0,.16,.16],["bell",76,.14,.5,.16],["bell",83,.26,.7,.16]],
  done:[["hit",1500,0,.04,.35],["hit",1500,.13,.04,.35],["bell",72,.26,.5,.2],["bell",79,.36,.9,.2]],
  call:[["bell",79,0,.6,.2],["bell",84,.18,.6,.2],["bell",79,.36,1,.16]],
  moment:[["bell",67,0,1.2,.13],["bell",71,.12,1.2,.13],["bell",74,.24,1.2,.13],["bell",79,.36,1.8,.16],["tone",43,0,1.6,.11]],
  go:[["hit",480,0,.05,.5],["hit",560,.19,.05,.44],["hit",480,.38,.05,.36],["hit",560,.57,.05,.26]],
  horn:[["brass",45,0,.9,.16],["brass",52,.02,.9,.10]],
  burst:[["hit",170,0,.7,.5],["hit",420,.04,1.1,.36],["hit",900,.16,1.3,.18],["tone",38,0,.7,.4,24]],
  star:[["bell",76,0,.4,.15],["bell",80,.09,.4,.15],["bell",83,.18,.4,.15],["bell",88,.27,1.2,.18]],
  gold:[["brass",60,0,.18,.14],["brass",60,.2,.18,.14],["brass",67,.4,.75,.16],["bell",84,.42,1.4,.16],["bell",88,.55,1.4,.12]],
  age:[["brass",48,0,1.9,.12],["brass",55,.14,1.8,.10],["brass",60,.28,1.7,.11],["brass",64,.42,1.6,.10],["bell",79,.6,1.6,.14],["bell",84,.78,2,.14]],
  hands:[["bell",72,0,.4,.13],["bell",76,.08,.4,.13],["bell",79,.16,.4,.13],["bell",84,.24,.4,.13],["bell",88,.32,1.5,.16],["brass",48,.1,1,.08]],
  knock:[["hit",1300,0,.03,.3],["tone",50,0,.05,.2,43]],
  bird:[["tone",98,0,.07,.042,103],["tone",101,.11,.06,.042,96],["tone",99,.21,.09,.037,105]],
  // what drives by: a horse, a bicycle, an engine, a motor
  hoof:[["hit",620,0,.035,.16],["hit",760,.15,.03,.12],["hit",620,.34,.035,.13],["hit",760,.49,.03,.1]],
  ring:[["bell",95,0,.3,.05],["bell",98,.015,.3,.04],["bell",95,.15,.5,.05],["bell",98,.165,.5,.04]],
  engine:[["hit",150,0,.06,.09],["hit",150,.09,.06,.15],["hit",155,.18,.06,.21],["hit",160,.27,.06,.25],["hit",165,.36,.06,.25],["hit",165,.45,.06,.22],["hit",160,.54,.06,.17],["hit",155,.63,.06,.12],["hit",150,.72,.06,.08]],
  motor:[["tone",57,0,1.5,.028,62],["tone",64,.1,1.3,.014,69]]
};
export function createSound(){
  let C=null,out=null,hiss=null,air=null,on=read(),last={},next=0,birds=0,roads=0;
  function start(){
    if(C)return C;const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return null;C=new A;out=C.createGain();out.gain.value=.55;const k=C.createDynamicsCompressor();out.connect(k);k.connect(C.destination);
    // a little of the echo of a square between houses: noise that fades within a second
    const r=C.createConvolver(),w=C.createGain(),b=C.createBuffer(2,C.sampleRate,C.sampleRate);for(const c of[0,1]){const e=b.getChannelData(c);let s=7+c;for(let i=0;i<e.length;i++){s=s*16807%2147483647;e[i]=(s/1073741823.5-1)*Math.exp(-6.5*i/e.length)}}r.buffer=b;w.gain.value=.9;out.connect(w);w.connect(r);r.connect(k);
    hiss=C.createBuffer(1,C.sampleRate,C.sampleRate);const d=hiss.getChannelData(0);let s=1;for(let i=0;i<d.length;i++){s=s*16807%2147483647;d[i]=s/1073741823.5-1}
    document.addEventListener("visibilitychange",()=>{if(document.hidden)C.suspend().catch(()=>{});else if(on)wake()});return C;
  }
  // a phone lets a page be heard only after a touch, and silences it when another app is in front
  const wake=()=>{if(C.state!=="running"&&C.resume)C.resume().catch(()=>{})};
  const env=(t,len,vol,to=out,soft=.004)=>{const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+soft);g.gain.exponentialRampToValueAtTime(.0004,t+len);g.connect(to);return g};
  const osc=(f,t,len,vol,type="sine",f1=0,to=out,soft)=>{const o=C.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+len);o.connect(env(t,len,vol,to,soft));o.start(t);o.stop(t+len+.05)};
  const MAKE={
    tone:([,n,at,len,vol,n1],t)=>osc(note(n),t+at,len,vol,"triangle",n1?note(n1):0),
    bell:([,n,at,len,vol],t)=>{osc(note(n),t+at,len,vol);osc(note(n)*2.76,t+at,len*.45,vol*.28);osc(note(n)*5.4,t+at,len*.2,vol*.12)},
    hit:([,f,at,len,vol],t)=>{const b=C.createBufferSource(),q=C.createBiquadFilter();b.buffer=hiss;q.type="bandpass";q.frequency.value=f;q.Q.value=1.1;b.connect(q);q.connect(env(t+at,len+.03,vol,out,.002));b.start(t+at,.5*Math.random(),len+.1)},
    brass:([,n,at,len,vol],t)=>{const q=C.createBiquadFilter(),u=t+at;q.type="lowpass";q.frequency.setValueAtTime(note(n)*1.5,u);q.frequency.linearRampToValueAtTime(note(n)*5,u+.09);q.frequency.exponentialRampToValueAtTime(note(n)*1.6,u+len);q.connect(out);for(const d of[.997,1.003])osc(note(n)*d,u,len,vol*.6,"sawtooth",0,q,.045)}
  };
  // one sound; the same one not twice within a moment
  function play(name,gap=60){
    if(!on||!SOUNDS[name]||document.hidden||!start())return false;const now=performance.now();if(now-(last[name]||-1e9)<gap)return false;last[name]=now;wake();const t=C.currentTime+.01;for(const x of SOUNDS[name])MAKE[x[0]](x,t);return true;
  }
  // somebody speaks: a few short vowels without words, higher for children and women than for men. pitch in Hz, ms = how long they speak
  const VOWEL=[[730,1090],[530,1840],[300,2200],[570,840],[320,870]];
  function talk(pitch=150,ms=1200){
    if(!on||document.hidden||!start())return false;const now0=performance.now();if(now0-(last.talk||-1e9)<500)return false;last.talk=now0;wake();const t0=C.currentTime+.02,n=Math.max(2,Math.min(16,Math.round(ms/120)));
    for(let i=0;i<n;i++){if(i&&i<n-1&&Math.random()<.16)continue;const t=t0+i*.115+.02*Math.random(),f=pitch*(1.12-.2*i/n+.16*(Math.random()-.5)),v=VOWEL[Math.floor(5*Math.random())],e=env(t,.105,.5,out,.018),o=C.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.93,t+.1);for(const[k,y]of v.entries()){const q=C.createBiquadFilter();q.type="bandpass";q.frequency.value=y*(pitch>200?1.17:1);q.Q.value=k?7:5;o.connect(q);q.connect(e)}o.start(t);o.stop(t+.14)}
    return true;
  }
  // what lies in the air of a town: wind, by day birds, the hammers of the crews at work, and what drives by (ride: how the town travels, t: the decade)
  function near(yes,{night=false,cold=false,work=0,ride=0,t=0}={},now=performance.now()){
    if(!on||!C){return}const want=yes&&!document.hidden?.016:0;if(!air&&want){const b=C.createBufferSource(),q=C.createBiquadFilter(),g=C.createGain(),l=C.createOscillator(),m=C.createGain();b.buffer=hiss;b.loop=true;q.type="lowpass";q.frequency.value=420;g.gain.value=0;l.frequency.value=.11;m.gain.value=150;l.connect(m);m.connect(q.frequency);b.connect(q);q.connect(g);g.connect(out);b.start();l.start();air={g,b,l,v:0}}
    if(air&&air.v!==want){air.v=want;air.g.gain.setTargetAtTime(want,C.currentTime,.7)}if(!want)return;
    if(work&&now>next){next=now+300+420*Math.random()+(Math.random()<.22?1500:0);play("knock",0)}if(!night&&!cold&&now>birds){if(birds)play("bird",0);birds=now+2500+6500*Math.random()}
    if(now>roads){const l=[ride<2?"hoof":ride<4||ride===4&&Math.random()<.4?"engine":"motor",...(t>4?["ring"]:[])];if(roads)play(l[Math.floor(l.length*Math.random())],0);roads=now+2600+(night?9000:4600)*Math.random()}
  }
  // a storm over the map (flood.js), from 0 to 1: noise that howls, higher and louder with its force
  let gust=null;function gale(v){
    if(!gust){if(!v||!on||!start())return;const b=C.createBufferSource(),q=C.createBiquadFilter(),g=C.createGain(),l=C.createOscillator(),m=C.createGain();b.buffer=hiss;b.loop=true;q.type="bandpass";q.Q.value=.9;q.frequency.value=300;g.gain.value=0;l.frequency.value=.23;m.gain.value=120;l.connect(m);m.connect(q.frequency);b.connect(q);q.connect(g);g.connect(out);b.start();l.start();gust={g,q}}
    if(on||!v){if(v)wake();gust.g.gain.setTargetAtTime(on?.15*v:0,C.currentTime,.8);gust.q.frequency.setTargetAtTime(260+260*v,C.currentTime,1.2)}
  }
  const set=x=>{on=!!x;if(!on&&gust)gust.g.gain.setTargetAtTime(0,C.currentTime,.08);write(on);if(on)play("heart",0);else if(air){air.v=0;air.g.gain.setTargetAtTime(0,C.currentTime,.08)}return on};
  return{play,talk,near,gale,set,get on(){return on},can:!!(globalThis.AudioContext||globalThis.webkitAudioContext),quiet(){if(air&&air.v){air.v=0;air.g.gain.setTargetAtTime(0,C.currentTime,.2)}}};
}
export const sound=createSound();
