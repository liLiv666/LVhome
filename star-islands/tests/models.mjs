import assert from 'node:assert/strict';
import {dossier,defaults,brands} from '../assets/js/models.js';
const base=defaults.map(x=>({...x}));
base[0].year=3;
const result=(i,changes)=>dossier(base.map((v,j)=>i===j?{...v,...changes}:v));
const [ob,ox,hk,pa,lab]=dossier(base);
assert.equal(ob.stores,9);
assert.equal(ox.growth,0);
assert.equal(ox.revenue,ox.units*55);
assert.equal(pa.profit,hk.profit);
assert.equal(pa.units,hk.units);
assert.equal(pa.budget,0);
assert.equal(pa.locations,2);
assert.equal(lab.annualSales,ob.stores*12*ox.revenue);
assert.equal(lab.entry,lab.annualSales*1.5);
for(const [island,change] of [[0,{brand:1}],[0,{year:2}],[1,{price:68}],[1,{capacity:90}],[1,{demand:75}],[2,{tax:36}],[2,{strategy:1}],[2,{market:1}],[2,{rules:1}],[3,{rebate:7}],[3,{fee:10}],[3,{rollout:0}],[4,{risk:19}],[4,{margin:16}],[4,{multiple:25}],[4,{growth:18}]]){
 const cases=result(island,change)[4].cases;
 assert.notEqual(cases[1].value,lab.cases[1].value,JSON.stringify(change));
 assert.notEqual(cases[1].upside,lab.cases[1].upside,JSON.stringify(change));
}
assert.equal(result(1,{price:20})[3].locations,1);
assert.ok(result(3,{fee:15,share:100})[3].units<pa.units);
assert.ok(result(3,{fee:15,share:0})[3].profit<pa.profit);
assert.ok(result(3,{rebate:5})[3].units>pa.units);
assert.equal(result(2,{strategy:1})[2].profit,hk.strategies[1].profit);
for(let brand=0;brand<brands.length;brand++)for(let year=1;year<=4;year++)
 for(let price of [20,55,95])for(let strategy of [0,1])for(let rules of [0,1])
  for(let fee of [0,20])for(let rebate of [0,19])for(let share of [0,100])
   for(let risk of [0,30]){
    const f=dossier([{brand,year},{...base[1],price},{...base[2],strategy,rules},{...base[3],fee,rebate,share},{...base[4],risk}]);
    const [bear,central,bull]=f[4].cases;
    for(const c of f[4].cases){
      assert.ok(Number.isFinite(c.earnings));
      assert.equal(c.value,c.earnings>0?c.earnings*c.multiple:null);
      if(c.value===null)assert.equal(c.upside,null);
    }
    assert.ok((bear.value??0)<=(central.value??0)&&(central.value??0)<=(bull.value??0));
   }
console.log('Upstream decisions change value and return. 2,304 operating scenarios checked.');
const pilot=changes=>dossier(defaults.map((v,i)=>({...v,...(i===1?{price:39}:i===3?changes:{})})));
assert.equal(pilot({})[3].profit,-80);
assert.equal(pilot({rebate:10,relief:100})[3].profit,-80);
const expanded=pilot({extra:10});
assert.equal(expanded[3].profit,24);
assert.equal(expanded[3].budget,50);
assert.equal(pilot({extra:10,relief:100})[3].profit,30);
assert.equal(pilot({extra:10,relief:100})[3].waived,6);
assert.ok(expanded[4].cases[1].earnings>pilot({})[4].cases[1].earnings);
console.log('Capacity, tax relief and thesis propagation passed.');
