// Exercise the real two catalogues offline. No player games or network.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { WORLDS } from "../assets/js/game/worlds.js";
import * as E from "../assets/js/game/engine.js";
import { replay, split } from "../assets/js/game/code.js";
import { inventoryPeriods, renderInventory } from "../assets/js/game/lifecycle-view.js";
import { mountScenarios } from "../assets/js/game/scenario-view.js";

const source = name => new URL("../assets/data/game-" + name + ".json",import.meta.url);
const read = name => JSON.parse(readFileSync(source(name),"utf8"));
const early = read("worlds").worlds, robust = read("robust");
const late = [...robust.late.worlds,...robust.later.worlds];
const own = [{world:0,goals:[true,true,false,false],warming:2.34}, ...Array(20).fill({})];

// Only enough DOM to drive the two native change handlers and check their output.
function setup(periods = inventoryPeriods, lang = "en") {
  const fields = {}, history = [];
  const doc = {createElement: tag => ({
    tag,ownerDocument:doc,style:{},children:[],
    set textContent(text) {this.text = text; this.children = [];},
    get textContent() {return (this.text || "") + this.children.map(node => node.textContent).join(" ");},
    focus() {doc.activeElement = this;},
    append(node) {this.children.push(node);},
    get value() {return this.selected ?? this.children[0]?.value;},
    set value(v) {this.selected = v;},
    setAttribute(key,v) {fields[key === "role" ? v : key] = this;},
    addEventListener(key,fn) {this[key] = fn;}
  })};
  const anchor = doc.createElement("div");
  anchor.isConnected = true;
  mountScenarios(anchor, own, periods, r => history.push(r), lang);
  const world = fields["data-scenario-world"], plan = fields["data-scenario-plan"];
  return {anchor, world, plan, history, status:fields.status, results:fields["data-scenario-results"],
    select(index) {world.value = String(index); return world.change();},
    choose(value) {plan.value = value; return plan.change();}};
}
const response = data => ({ok:true,json:async () => data});

test("both published plans in every world reproduce the engine and preserve the active world", async t => {
  const files = new Map([["worlds",read("worlds")],["robust",robust]]);
  const fetcher = t.mock.method(globalThis,"fetch",async (url,options) => {
    assert.equal(options.mode,"same-origin");
    assert.equal(options.credentials,"omit");
    const file = [...files.keys()].find(name => source(name).href === url.href);
    assert.ok(file); return response(files.get(file));
  });
  const before = E.world();
  try {
    const view = setup();
    assert.equal(fetcher.mock.callCount(),0);
    assert.equal(view.world.children.length,15);
    assert.equal(view.plan.children.length,2);
    assert.ok(view.plan.disabled);
    for(const [w,world] of WORLDS.entries()) {
      for(const [key,row] of [["early",early[w]],["late",late[w]]]) {
        const end = replay(row.g), result = E.result(end);
        const active = (w+1)%WORLDS.length;
        E.enter(active);
        assert.equal(split(row.g).world,w);
        if (key === "early") {view.plan.value = key; await view.select(w);}
        else await view.choose(key);
        assert.equal(E.world(),active);
        const choice = view.history.at(-1);
        assert.notEqual(choice,own);
        assert.equal(choice.length,21);
        assert.equal(choice[0].world,w);
        assert.equal(choice[0].warming,end.deg);
        assert.deepEqual(choice[0].goals,result.marks);
        assert.ok(Math.abs(choice[20].annualNet-result.net)<1e-8);
        assert.ok(view.status.textContent.includes(world.name));
        assert.ok(view.results.textContent.includes(world.rule));
        assert.deepEqual(inventoryPeriods(row.g,null,active),[]);
        assert.equal(E.world(),active);
      }
    }
    assert.equal(view.history.length,28);
    assert.equal(fetcher.mock.callCount(),2);
    await view.select("");
    assert.equal(view.history.at(-1),own);
    assert.ok(view.plan.disabled);
  } finally { E.enter(before); }
});

test("switching plans or going back to your game supersedes a pending download", async t => {
  let release;
  const delayed = new Promise(resolve => {release = resolve;});
  t.mock.method(globalThis,"fetch",url => url.href === source("worlds").href ? delayed : Promise.resolve(response(robust)));
  const view = setup();
  const first = view.select(5);
  await view.choose("late");
  const latest = view.history.at(-1);
  assert.equal(latest[0].world,5);
  const again = view.choose("early");
  await view.select("");
  release(response({worlds:early,v:2}));
  await Promise.all([first,again]);
  assert.deepEqual(view.history,[latest,own]);
  assert.equal(view.world.value,"");
  assert.ok(view.plan.disabled);
});

test("closing the game while a plan loads prevents detached replays and updates", async t => {
  const replies = [response({v:2,worlds:early}), {ok:false}];
  t.mock.method(globalThis,"fetch",async () => replies.shift());
  let replays = 0;
  for (let i=0; i<2; i++) {
    const view = setup((...args) => { replays++; return inventoryPeriods(...args); });
    const pending = view.select(0);
    const loading = view.status.textContent;
    view.anchor.isConnected = false;
    await pending;
    assert.equal(replays,0);
    assert.deepEqual(view.history,[]);
    assert.equal(view.status.textContent,loading);
  }
});

test("refreshing impacts keeps the focused summary or citation, without taking focus from outside", () => {
  const doc = {};
  const control = (tagName, textContent, href) => ({
    tagName, textContent, href, focus() {doc.activeElement = this;}
  });
  const period = control("SELECT","Period"), other = control("BUTTON","Close");
  let nodes = [], folds = [];
  const box = {
    ownerDocument:doc,
    contains(node) {return nodes.includes(node);},
    querySelectorAll(selector) {return selector === "details" ? folds : nodes;},
    set innerHTML(html) {
      if (this.contains(doc.activeElement)) doc.activeElement = null;
      folds = [{open:false},{open:false}];
      // The same study is cited in both the inner and outer disclosures.
      nodes = [control("SUMMARY","Power"),control("SUMMARY","Stages"),
        control("A","Study",html),control("A","Study",html)];
    }
  };
  box.innerHTML = "#source";
  folds[0].open = folds[1].open = true;
  for (const index of [1,2,3]) {
    nodes[index].focus();
    renderInventory(box,"#source",period);
    assert.equal(doc.activeElement,nodes[index]);
    assert.ok(folds.every(d => d.open));
  }
  renderInventory(box,"#different-source",period);
  assert.equal(doc.activeElement,period);
  other.focus();
  renderInventory(box,"#source",period);
  assert.equal(doc.activeElement,other);
});

test("a plan arriving while goals are open updates the same focused disclosure", async t => {
  t.mock.method(globalThis,"fetch",async () => response({v:2,worlds:early}));
  const view = setup(() => [{...own[0],warming:early[0].deg,goals:[true,true,true,true]},...own.slice(1)]);
  const pending = view.select(0);
  const goals = () => view.results.children.find(node => node.tag === "details");
  const list = goals(), heading = list.children[0];
  assert.match(heading.textContent,/2\/4/);
  list.open = true;
  heading.focus();
  await pending;
  assert.equal(goals(),list);
  assert.equal(list.open,true);
  assert.equal(list.children[0],heading);
  assert.equal(heading.ownerDocument.activeElement,heading);
  assert.match(heading.textContent,/4\/4/);
  assert.equal(list.children[1].children.length,4);
  assert.doesNotMatch(list.textContent,/Missed/);
});

test("a failed request returns focus to world only if the plan still has focus", async t => {
  t.mock.method(globalThis,"fetch",async () => ({ok:false}));
  const view = setup(), doc = view.anchor.ownerDocument;
  const other = doc.createElement("button");
  view.anchor.append(other);
  for (const target of [view.plan,other]) {
    const pending = view.select(0);
    assert.equal(view.plan.disabled,false);
    view.plan.focus();
    if (target === other) other.focus();
    await pending;
    assert.ok(view.plan.disabled);
    assert.equal(doc.activeElement,target === view.plan ? view.world : other);
  }
});

test("unavailable, stale and wrong-world plans fail closed, then a retry works", async t => {
  const corrupt = {...early[0],g:early[1].g};
  const responses = [{ok:false},response({v:1,worlds:early}),response({v:2,worlds:[corrupt]}),
    response({v:2,worlds:[{...early[0],deg:99}]}),response({v:2,worlds:early})];
  t.mock.method(globalThis,"fetch",async () => responses.shift());
  const view = setup();
  for(let j=0;j<4;j++) {
    await view.select(0);
    assert.equal(view.history.at(-1),own);
    assert.equal(view.world.value,"");
    assert.match(view.status.textContent,/unavailable/);
  }
  await view.select(0);
  assert.notEqual(view.history.at(-1),own);
  assert.equal(view.history.at(-1)[0].world,0);
});

test("the labels, world descriptions and goal list are available in three languages", async t => {
  t.mock.method(globalThis,"fetch",async () => response({v:2,worlds:early}));
  for(const [lang,title] of [["en","Your game"],["da-DK","Dit spil"],["ar","لعبتك"]]){
    const view = setup((code,final,world) => [{...own[0],world,warming:early[world].deg},...own.slice(1)],lang);
    assert.equal(view.world.children[0].textContent,title);
    for(let w=0;w<WORLDS.length;w++){
      await view.select(w);
      assert.equal(view.history.at(-1)[0].world,w);
      assert.doesNotMatch(view.anchor.textContent,/undefined|NaN|Infinity|\[object/);
      assert.match(view.results.textContent,/°C/);
      assert.match(view.results.textContent,/2\/4/);
    }
  }
});
