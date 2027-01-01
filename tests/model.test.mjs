import {test} from "node:test";
import assert from "node:assert/strict";
import {tasks,presets,valid,transition,report} from "../site/model.mjs";
const ids=["brief","art","copy","layout","proof","plate"];
const edges=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]];
const oracle=a=>a.every(x=>Number.isInteger(x)&&x>=0&&x<=3)&&
  edges.every(([p,q])=>a[q]===0||a[p]===3);
test("all finite states and proposed adjacent moves",()=>{
  let states=0,moves=0,validCount=0;
  for(let n=0;n<4096;n++){
    const a=ids.map((_,i)=>Math.floor(n/4**i)%4);
    const g=Object.fromEntries(ids.map((k,i)=>[k,a[i]]));
    const expected=oracle(a);assert.equal(valid(g),expected);states++;
    if(expected){
      validCount++;
      const r=report(g);
      assert.deepEqual(r.counts,[0,1,2,3].map(v=>a.filter(x=>x===v).length));
      assert.deepEqual(r.blocked,ids.filter((_,i)=>a[i]===0&&edges.some(([p,q])=>q===i&&a[p]!==3)));
    }
    for(let i=0;i<6;i++)for(const delta of [-1,1]){
      const candidate=a.slice();candidate[i]+=delta;
      const r=transition(g,ids[i],delta),ok=expected&&oracle(candidate);
      assert.equal(r.ok,ok);moves++;
      if(ok)assert.deepEqual(ids.map(k=>r.graph[k]),candidate);
      else assert.ok(r.reason.length>0);
      assert.deepEqual(ids.map(k=>g[k]),a);
    }
  }
  assert.equal(states,4096);assert.equal(moves,49152);assert.ok(validCount>0);
});
test("presets, dependencies and witness",()=>{
  for(const g of Object.values(presets))assert.equal(valid(g),true);
  assert.equal(transition(presets.fresh,"art",1).reason,"Blocked: art needs brief");
  assert.equal(transition(presets.work,"brief",-1).reason,"Blocked: art needs brief; copy needs brief");
  assert.equal(transition(presets.complete,"plate",1).reason,"Stage boundary");
  assert.equal(transition(presets.fresh,"brief",2).ok,false);
  assert.equal(transition(presets.fresh,"unknown",1).ok,false);
  assert.equal(valid({...presets.fresh,art:1.2}),false);
  assert.equal(tasks.length,6);
});
