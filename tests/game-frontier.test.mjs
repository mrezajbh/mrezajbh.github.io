import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createLive} from '../assets/js/game/live.js';
import {start} from '../assets/js/game/begin.js';
import {era,AREA} from '../assets/js/game/state.js';
import {LAND} from '../assets/js/game/land.js';
import {NEED} from '../assets/js/game/names.js';
import {dispatch,priorities,expansion,planner} from '../assets/js/game/dispatch.js';
import {launch} from '../assets/js/game/launch.js';
import {eur,mt,esc} from '../assets/js/game/fmt.js';
const fresh=checkpoint=>createLive({...start({home:8}),age:era,habit:0,checkpoint});
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');

test('ordering a fix recalculates shortages and cannot send the same order twice',()=>{
  const L=fresh(),before=priorities(L);
  const {a,list}=before[0],key=list[0].key;
  assert.ok(key);
  assert.equal(L.orders.length,0);
  assert.equal(dispatch(L,'fix',a,'unavailable'),null);
  const order=dispatch(L,'fix',a,key);
  assert.equal(order.jobs[0].a,a);
  assert.equal(L.orders.length,1);
  assert.equal(dispatch(L,'fix',a,key),null);
  assert.ok(!priorities(L).some(x=>x.a===a));
  assert.equal(L.orders.length,1);
});

test('the planner reuses crew orders, network eligibility and the ordinary live checkpoint',()=>{
  const L=fresh(),room=L.room();
  const owned=expansion(L).find(x=>x.kind==='dig');
  assert.ok(dispatch(L,'dig',owned.a));
  assert.equal(dispatch(L,'dig',owned.a),null);
  assert.equal(dispatch(L,'invite',owned.a),null);
  for(let i=0;i<room;i++){
    const invite=expansion(L).find(x=>x.kind==='invite'&&!x.locked);
    assert.ok(dispatch(L,'invite',invite.a));
    assert.equal(dispatch(L,'invite',invite.a),null);
  }
  assert.equal(L.room(),0);
  assert.ok(expansion(L).every(x=>x.kind!=='invite'||x.locked));
  const other=expansion(L).find(x=>x.locked);
  if(other)assert.equal(dispatch(L,'invite',other.a),null);
  assert.equal(dispatch(L,'dig',-1),null);
  assert.equal(dispatch(L,'fix',NaN,''),null);
  L.tick(.25);
  const next=fresh(JSON.parse(JSON.stringify(L.checkpoint())));
  const jobs=live=>live.orders.map(o=>o.jobs.map(j=>[j.a,j.state,j.p.id]));
  assert.deepEqual(jobs(next),jobs(L));
  assert.equal(next.year,L.year);
  assert.deepEqual(expansion(next),expansion(L));
});

test('the cheapest and lowest-emission options come from different towns when the simulation warrants it',()=>{
  const towns=[{a:0,lag:2},{a:1,lag:3},{a:2,lag:4}];
  const options=[[{ask:1,build:4,net:-6},{ask:3,build:2,net:1}],[{ask:2,build:1,net:-2}],[]];
  const L={lacks:()=>towns,mends:a=>({list:options[a]})};
  const ids=n=>priorities(L,n).map(x=>x.a);
  assert.deepEqual(ids(0),[1,0,2]);
  assert.deepEqual(ids(1),[1,0,2]);
  assert.deepEqual(ids(2),[0,1,2]);
  assert.equal(priorities(L,1)[1].list[0].build,2);
  assert.equal(options[0][0].build,4);
});

for(const [lang,title,heading] of [['en','Power the coast','Town planner'],['da','Giv kysten strøm','Byplanlægning'],['ar','أمدّ الساحل بالكهرباء','تخطيط المدن']]){
  test(lang+' game offers the campaign, localised planner, map styles and shared world',async()=>{
    const folder=lang==='en'?'':lang+'/';
    const html=read(folder+'game.html'),base=folder+'assets/js/game/';
    for(const style of ['game-frontier','game-atlas','game-campaign']){
      assert.ok(html.includes('href="'+(folder?'../':'')+'assets/css/'+style+'.css"'));
    }
    const ui=read(base+'ui.js'),live=read(base+'play.js');
    assert.match(ui,/launch\(app\)/);
    assert.ok(ui.includes('location.hash==="#campaign"'));
    assert.match(live,/quest\(CP.scenario\)/);
    assert.ok(live.includes('!mis?.run?.choice')&&live.includes('if(mis?.run&&(mis.end||mis.run.choice)){api.last=null;'));
    assert.ok(read('assets/js/game/launch.js').includes(title));
    const D={act:(v,x)=>'<button data-v="'+v+'">'+x+'</button>',gem:a=>'#'+a};
    const view=planner({lang,AREA,LAND,D,NEED,piece:x=>x.id,eur,mt,esc});
    const L=fresh(),content=view.show(L);
    assert.ok(content.includes(heading)&&view.button.includes(heading));
    assert.ok(content.includes('dispatch:fix:'));
    view.filter('land');
    const land=view.show(L);
    assert.ok(land.includes('dispatch:invite:')&&land.includes('dispatch:dig:'));
    assert.ok(!land.includes('undefined'));
    const {createWorld}=await import('../'+base+'world.js');
    assert.equal(createWorld,(await import('../assets/js/game/world.js')).createWorld);
  });
}

test('the launcher leaves non-game and incomplete pages alone',()=>{
  assert.equal(launch({querySelector:()=>null}),undefined);
});
