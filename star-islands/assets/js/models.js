// Each chapter is a separate fictional experiment, not a forecast or a track record.
export const brands=[
  {name:'Luma',color:0xe69b74,stores:[1,2,4,9,15],repeat:[32,39,44,43,41]},
  {name:'Nami',color:0x61c5bb,stores:[1,3,10,17,12],repeat:[35,32,26,19,23]},
  {name:'Vale',color:0xad99e5,stores:[1,1,2,3,4],repeat:[42,48,57,63,71]}
];
export const defaults=[
  {brand:0,year:0},
  {price:55,demand:100,capacity:120},
  {rules:0,tax:20,market:0,strategy:0},
  {rebate:0,fee:0,share:50},
  {growth:12,margin:12,multiple:16,risk:10,stance:-1}
];
export function simulate(i,a){
  if(i===0){
    const b=brands[a.brand];
    return {stores:b.stores[a.year],repeat:b.repeat[a.year]};
  }
  if(i===1){
    const wanted=Math.max(0,Math.round((230-2*a.price)*a.demand/100));
    const supplied=Math.min(a.capacity,Math.max(0,3*a.price-45));
    const units=Math.min(wanted,supplied);
    return {wanted,supplied,units,revenue:units*a.price};
  }
  if(i===2){
    const online=a.strategy===1;
    const units=Math.round([100,75,135][a.market]*(online?1.2:1));
    const sales=units*60;
    const costs=units*(online?40:30)+(online?450:1600)+a.rules*(online?800:300);
    const tax=Math.round(Math.max(0,sales-costs)*a.tax/100);
    return {units,costs,tax,profit:sales-costs-tax,risk:Math.min(3,Number(a.market===1)+Number(!online)+a.rules*(online?2:1))};
  }
  if(i===3){
    const price=60+a.fee*a.share/100-a.rebate;
    const units=Math.round(100+(60-price)*2);
    const profit=Math.round((price+a.rebate-30-a.fee)*units-1400);
    return {price,units,profit,budget:units*a.rebate};
  }
  // Year 0 revenue = 100. Stress a one-off sales shortfall in year 3.
  const cases=[-1,0,1].map(k=>{
    const growth=a.growth+5*k, margin=a.margin+3*k, multiple=a.multiple+3*k;
    const loss=a.risk*(1-k);
    const revenue=100*(1+growth/100)**3*(1-loss/100);
    return {growth,margin,multiple,loss,revenue,value:revenue*margin/100*multiple};
  });
  return {cases};
}
