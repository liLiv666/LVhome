// Fictional apparel business. Money uses the same illustrative currency on every island.
// One unit of operation is one shop or one online territory for one month.
export const brands=[
  {name:'Luma',color:0xe69b74,stores:[1,2,4,9,15],repeat:[32,39,44,43,41],referral:[15,23,36,46,50]},
  {name:'Nami',color:0x61c5bb,stores:[1,3,10,17,12],repeat:[35,32,26,19,23],referral:[22,43,63,58,31]},
  {name:'Vale',color:0xad99e5,stores:[1,1,2,3,4],repeat:[42,48,57,63,71],referral:[12,16,21,24,32]}
];
export const defaults=[
  {brand:0,year:0},
  {price:55,demand:100,capacity:120},
  {rules:0,tax:20,market:0,strategy:0},
  {rebate:0,fee:0,share:75,relief:0,extra:0,rollout:1},
  {growth:12,margin:12,multiple:16,risk:10,stance:-1}
];
export function observe(a){
  const b=brands[a.brand],j=a.year;
  const repeat=b.repeat[j],referral=b.referral[j],stores=b.stores[j];
  // A 10 point increase in referral share adds 8 enquiries; loyalty reduces sensitivity.
  const reach=80+.8*referral,elasticity=2.05-repeat*.02;
  const potential=repeat>=40&&referral>=30?2:repeat<28?0:1;
  return {stores,repeat,referral,potential,reach,elasticity};
}
function demand(obs,shop,price,factor=1){
  return obs.reach*shop.demand/100*factor*Math.pow(price/55,-obs.elasticity);
}
function economics(obs,a){
  const wanted=demand(obs,a,a.price),supplied=a.capacity;
  const units=Math.min(wanted,supplied),revenue=units*a.price;
  const reference=Math.min(demand(obs,a,55),supplied)*55;
  return {wanted,supplied,units,revenue,reference,growth:(revenue/reference-1)*100,
    profit:revenue-28*units-1400,elasticity:obs.elasticity};
}
function operate(obs,shop,hk,policy,volume=1){
  const online=hk.strategy===1;
  const market=[1,.76,1.29][hk.market];
  const surcharge=policy.fee*policy.share/100;
  const price=Math.max(1,shop.price+surcharge-policy.rebate);
  const capacity=shop.capacity+(policy.extra??0);
  const units=Math.min(capacity,demand(obs,shop,price,market*(online?1.15:1)))*volume;
  const revenue=(shop.price+surcharge)*units;
  const fixed=(online?450:1400)+hk.rules*(online?800:300);
  const unitCost=(online?38:28)+policy.fee;
  const costs=fixed+units*unitCost;
  const taxDue=Math.max(0,revenue-costs)*hk.tax/100;
  const waived=taxDue*(policy.relief??0)/100;
  const tax=taxDue-waived;
  // Government leases extra capacity at 5 per reserved unit per month.
  const budget=units*policy.rebate+5*(policy.extra??0);
  const profit=revenue-costs-tax;
  const exposure=Number(hk.market===1)+Number(!online)+hk.rules*(online?2:1);
  const risk=Math.min(3,Math.max(profit<=0?2:0,exposure));
  return {units,price,revenue,fixed,unitCost,costs,tax,profit,risk,capacity,budget,waived};
}
export function dossier(inputs){
  const [gz,ox,hk,pa,lab]=inputs;
  const observation=observe(gz), shop=economics(observation,ox);
  const strategies=[0,1].map(strategy=>operate(observation,ox,{...hk,strategy},defaults[3]));
  const market={...strategies[hk.strategy],strategies};
  const test=operate(observation,ox,hk,pa);
  // A pilot always exists. Optional replication is constrained by demonstrated
  // loyalty and the chosen rollout. Loss-making pilots halt replication.
  const planned=[1,2,4][pa.rollout];
  const locations=test.profit<=0?1:Math.min(planned,[1,2,4][observation.potential]);
  const policy={...test,locations,delta:test.profit-market.profit,volumeDelta:test.units-market.units};
  const annualSales=12*observation.stores*shop.revenue;
  const entry=annualSales*1.5;
  const cases=[-1,0,1].map(k=>{
    const growth=lab.growth+5*k,margin=lab.margin+3*k,multiple=lab.multiple+3*k;
    // Hold contracted loss-making orders flat. Lower volume would reduce losses.
    const loss=test.revenue<=test.unitCost*test.units?0:lab.risk*(1-k);
    const pilot=operate(observation,ox,hk,pa,1-loss/100);
    const sites=pilot.profit<=0?1:locations;
    // Apply growth/margin only to existing stores. The new territory P&L
    // already includes local regulation, tax and demand. Do not apply them twice.
    const existing=annualSales*(1+growth/100)**3;
    const expansionProfit=12*sites*pilot.profit;
    const earnings=existing*margin/100+expansionProfit;
    const value=earnings>0?earnings*multiple:null;
    const upside=value===null?null:100*(value/entry-1);
    return {growth,margin,multiple,loss,sites,existing,expansionProfit,earnings,value,upside};
  });
  return [observation,shop,market,policy,{annualSales,entry,cases}];
}
export function simulate(i,a,context=defaults){
  const inputs=context.map((item,j)=>({...defaults[j],...item}));
  inputs[i]={...defaults[i],...a};
  return dossier(inputs)[i];
}
