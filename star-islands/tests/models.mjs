import assert from 'node:assert/strict';
import {simulate,defaults,brands} from '../assets/js/models.js';
const run=(i,edits={})=>simulate(i,{...defaults[i],...edits});
for(let brand=0;brand<brands.length;brand++){
  assert.equal(run(0,{brand}).stores,1);
  assert.ok(run(0,{brand,year:4}).stores>1);
  assert.notEqual(run(0,{brand,year:4}).repeat,run(0,{brand}).repeat);
}
assert.equal(run(1).revenue,6600);
assert.equal(run(1,{capacity:50}).units,50);
assert.equal(run(1,{demand:60}).units,72);
assert.equal(run(1,{price:20}).revenue,300);
assert.equal(run(2).profit,1120);
assert.equal(run(2,{strategy:1}).profit,1560);
assert.equal(run(2,{rules:1,strategy:1}).profit,920);
assert.equal(run(2,{market:1,rules:1,strategy:1}).tax,110);
assert.equal(run(2,{tax:0}).profit,1400);
assert.deepEqual(run(3),{price:60,units:100,profit:1600,budget:0});
assert.deepEqual(run(3,{fee:10,rebate:5}),{price:60,units:100,profit:1100,budget:500});
assert.equal(run(3,{fee:10,share:100}).units,80);
assert.equal(run(3,{fee:10,share:0}).units,100);
const base=run(4).cases[1].value;
assert.ok(Math.abs(base-100*1.12**3*.9*.12*16)<1e-8);
for(const key of ['growth','margin','multiple','risk']){
  const next=run(4,{[key]:defaults[4][key]+1}).cases[1].value;
  assert.ok(key==='risk'?next<base:next>base);
}
for(let growth=-5;growth<=30;growth++)
 for(let margin=5;margin<=25;margin++)
  for(let multiple=7;multiple<=30;multiple++)
   for(let risk=0;risk<=30;risk++){
     const [a,b,c]=run(4,{growth,margin,multiple,risk}).cases;
     assert.ok(Number.isFinite(c.value)&&a.value>0&&a.value<b.value&&b.value<c.value);
   }
console.log('Five models passed. Tested all 562,464 lab combinations.');
