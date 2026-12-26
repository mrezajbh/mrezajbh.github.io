// The sounds of the game (assets/js/game/sound.js): off until somebody switches them on, short, and never loud.
import test from "node:test";
import assert from "node:assert/strict";
const kept=new Map;globalThis.localStorage={getItem:k=>kept.has(k)?kept.get(k):null,setItem:(k,v)=>kept.set(k,String(v))};globalThis.document={hidden:false,addEventListener(){}};
const {SOUNDS,note,createSound}=await import("../assets/js/game/sound.js");

test("the notes are those of the scale: 69 is 440 Hz, twelve steps are an octave",()=>{assert.equal(note(69),440);assert.ok(Math.abs(note(81)-880)<1e-9);assert.ok(Math.abs(note(57)-220)<1e-9)});

test("each sound is short and soft",()=>{
  for(const[k,L]of Object.entries(SOUNDS))for(const[kind,n,at,len,vol]of L){
    assert.ok(["tone","bell","brass","hit"].includes(kind),k);assert.ok(at>=0&&len>0&&at+len<=3,k+" is too long");assert.ok(vol>0&&vol<=.5,k+" is too loud");
    const f=kind==="hit"?n:note(n);assert.ok(f>=30&&f<=9000,k+": "+f);
  }
});

// a browser that only counts what it is asked to play
class Fake{constructor(){Fake.made++;this.currentTime=0;this.sampleRate=8000;this.state="suspended";this.destination={}}
  resume(){this.state="running";return Promise.resolve()}suspend(){this.state="suspended";return Promise.resolve()}
  node(){const p=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){Fake.air=v}});return{gain:p(),frequency:p(),Q:p(),connect(){},start(){Fake.started++},stop(){},type:"",buffer:null}}
  createGain(){return this.node()}createDynamicsCompressor(){return this.node()}createConvolver(){return this.node()}createBiquadFilter(){return this.node()}createOscillator(){return this.node()}createBufferSource(){return this.node()}createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}}
Fake.made=Fake.started=0;Fake.air=null;

test("without a browser that can play sound nothing happens",()=>{const s=createSound();assert.equal(s.can,false);assert.equal(s.play("tap"),false);s.set(true);assert.equal(s.play("tap"),false);s.set(false)});

test("off by default: nothing is made until the visitor switches it on, and the choice is kept",()=>{
  globalThis.AudioContext=Fake;kept.clear();const s=createSound();assert.equal(s.can,true);assert.equal(s.on,false);
  for(const k of Object.keys(SOUNDS))assert.equal(s.play(k),false);assert.equal(s.talk(120,900),false);s.near(true,{work:3});assert.equal(Fake.made,0);
  s.set(true);assert.equal(Fake.made,1);assert.ok(Fake.started>0);assert.equal(kept.get("game1-sound"),"1");assert.equal(createSound().on,true);
  s.set(false);assert.equal(kept.get("game1-sound"),"0");assert.equal(s.play("done"),false);assert.equal(createSound().on,false);
});

test("the same sound is not heard twice within a moment, and unknown names are silent",()=>{
  const s=createSound();s.set(true);assert.equal(s.play("done",900),true);assert.equal(s.play("done",900),false);assert.equal(s.play("star",900),true);assert.equal(s.play("nothing"),false);assert.equal(s.play(undefined),false);s.set(false);
});

test("the air of a town is heard only in the near view, and not behind another window",()=>{
  const s=createSound();s.set(true);s.near(true,{work:0});assert.ok(Fake.air>0&&Fake.air<.05);s.near(false);assert.equal(Fake.air,0);s.near(true);document.hidden=true;s.near(true);assert.equal(Fake.air,0);assert.equal(s.play("coin"),false);document.hidden=false;s.set(false);
});
