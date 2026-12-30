import {tr as t} from './chapters.js?v=policy2';
import {brands,dossier} from './models.js?v=policy2';

const n=v=>v.toLocaleString('en-US',{maximumFractionDigits:1});
const pct=v=>(v>0?'+':'')+n(v)+'%';
const risk=v=>[t('低','Low'),t('中','Medium'),t('较高','Elevated'),t('高','High')][v];
const channel=a=>a.strategy?t('线上直营','Online'):t('实体门店','Retail');
const potential=r=>[t('先验证留存','Test retention'),t('小范围试点','Limited rollout'),t('可分批扩张','Phased rollout')][r.potential];
const metrics=rows=>'<div class="metrics">'+rows.map(([key,val])=>'<div>'+key+'<b>'+val+'</b></div>').join('')+'</div>';
export function takeaway(i,inputs){
  const [a,b,c,d]=dossier(inputs);
  const name=brands[inputs[0].brand].name;
  switch(i){
    case 0:return t(name+' 的推荐客占比为 '+a.referral+'%，复购率为 '+a.repeat+'%。'+potential(a)+'。推荐能带来新客，复购才说明他们愿意回来。', name+' gets '+a.referral+'% of new buyers through referrals and has '+a.repeat+'% repeat buying. '+potential(a)+'. Recommendations bring customers in. Repeat purchases show who stays.');
    case 1:return t('沿用 '+name+' 的客群，单价 '+inputs[1].price+' 时，收入比原价方案变化 '+pct(b.growth)+'，月经营利润为 '+n(b.profit)+'。'+(b.profit<=0?'受欢迎也可能付不起租金。':'真正能支持扩张的是扣除成本后的余额。'),'With '+name+'’s customers, a price of '+inputs[1].price+' changes sales by '+pct(b.growth)+' versus the original price. Monthly operating profit is '+n(b.profit)+'. '+(b.profit<=0?'Even busy shops can struggle to cover rent.':'Only what remains after costs can fund expansion.'));
    case 2:return t('沿用牛津的定价，'+channel(inputs[2])+'每月税后利润 '+n(c.profit)+'，另一渠道为 '+n(c.strategies[1-inputs[2].strategy].profit)+'。同一家企业，在不同法律约束下会做出不同选择。','At the Oxford price, '+channel(inputs[2])+' nets '+n(c.profit)+' per month versus '+n(c.strategies[1-inputs[2].strategy].profit)+' for the alternative. The rules can change which channel works.');
    case 3:return t('同一渠道下，政策使月销量变化 '+n(d.volumeDelta)+' 件、税后利润变化 '+n(d.delta)+'。按此决定，第三年计入 '+d.locations+' 个新市场经营单元。','With the same channel, policy changes monthly volume by '+n(d.volumeDelta)+' and net profit by '+n(d.delta)+'. The plan now counts '+d.locations+' new operating unit(s) in year three.');
  }
}
export function fieldwork(i,inputs){
  const [a,b,c,d]=dossier(inputs);
  const [gz,ox,hk,pa]=inputs;
  if(i===0){
    const brand=brands[gz.brand];
    return metrics([[t('门店','Stores'),a.stores],[t('复购率','Repeat rate'),a.repeat+'%'],[t('新客来自推荐','Referred buyers'),a.referral+'%'],[t('扩张潜力','Expansion'),potential(a)]])+
      '<div class="history">'+brand.stores.map((v,j)=>`<div class="${j===gz.year?'now':''}"><i style="height:${v*2.7}px"></i>Y${j}</div>`).join('')+'</div>'+
      t('推荐衡量口碑，复购衡量留存。复购低于 28% 时只开一个试点。复购至少 40% 且推荐至少 30% 时，最多可扩至四个经营单元。其余情况上限为两个。','Referrals proxy word of mouth. Below 28% repeat buying, test one pilot only. At least 40% repeat and 30% referrals allow up to four units. Otherwise the limit is two.');
  }
  if(i===1)return metrics([[t('想买 / 可供','Wanted / supply'),n(b.wanted)+' / '+b.supplied],[t('月销量','Units sold'),n(b.units)],[t('月收入','Sales'),n(b.revenue)],[t('经营利润','Operating profit'),n(b.profit)]])+
    t('原价 55，现价下收入变化 '+pct(b.growth)+'。价格提高 1%，预计需求约下降 '+n(b.elasticity)+'%。'+(b.elasticity>1?'顾客对价格敏感。':'回头客让提价更有余地。')+'每件成本 28，每月固定支出 1,400。','Sales change '+pct(b.growth)+' versus a price of 55. A 1% price increase cuts demand by about '+n(b.elasticity)+'%. '+(b.elasticity>1?'Buyers are price-sensitive.':'Loyalty gives room to raise prices.')+' Each item costs 28 plus 1,400 in monthly overhead.')+
    '<details><summary>'+t('客流和销量怎么算？','How does demand work?')+'</summary>'+t('原价客流 =（80 + 推荐百分数 × 0.8）× 需求热度。需求弹性 = 2.05 − 复购百分数 × 0.02。预计需求 = 原价客流 ×（售价 ÷ 55）的负弹性次方，实际销量受供货上限约束。','At 55, orders = (80 + 0.8 × referral percentage points) × demand factor. Elasticity = 2.05 − 0.02 × repeat percentage points. Orders scale with (price / 55) raised to minus elasticity. Capacity caps sales.')+'</details>';
  if(i===2)return '<p>'+t('政策收紧时，门店需要额外许可，线上需加强数据保护。选择同一市场下的经营方式。','Tighter local rules raise licensing costs for stores and data protection costs online. Compare both channels in the same market.')+'</p>'+
    c.strategies.map((s,j)=>'<div class="echo"><b>'+(j===hk.strategy?'✓ ':'')+channel({strategy:j})+'</b><br>'+t('固定成本 '+n(s.fixed)+' · 每件 '+s.unitCost+' · 税额 '+n(s.tax)+'<br>税后利润 '+n(s.profit)+' · 风险 '+risk(s.risk),'Fixed '+n(s.fixed)+' · Unit cost '+s.unitCost+' · Tax '+n(s.tax)+'<br>Net profit '+n(s.profit)+' · Risk '+risk(s.risk))+'</div>').join('')+
    t('线上多触达 15% 的买家，但配送更贵。风险等级综合租金负担、审查强度、市场降温和亏损。','Online reaches 15% more buyers but costs more to fulfil. Risk reflects rent commitments, regulatory scrutiny, a slowing market and losses.');
  const contribution=ox.price+pa.fee*pa.share/100-d.unitCost;
  const minimum=contribution>0?Math.floor(d.fixed/contribution)+1:null;
  const reason=minimum===null?t('每卖一件都无法覆盖变动成本。请提高售价或减少企业承担的环保费。','Sales cannot cover variable costs. Raise prices or cut the fee borne by the business.'):
    minimum>d.capacity?t('即使售罄也无法盈利。试试资助扩产，或回牛津调整售价。','Even selling out leaves a shortfall. Fund capacity or revisit pricing.'):
    d.profit<=0?t('需求不足。试试消费补贴，减税对亏损企业无效。','Demand is short. Try a consumer rebate. Tax relief cannot offset a loss.'):
    d.units>=d.capacity?t('已售罄。继续补贴顾客不会增加销量，可试试扩产。','Sold out. Extra rebates cannot raise sales at this capacity. Try adding supply.'):
    t('已覆盖固定成本。比较政策带来的利润增量与公共成本。','Fixed costs are covered. Compare incremental profit with the public cost.');
  return metrics([[t('政策前月税后利润','Net profit before policy'),n(c.profit)],[t('政策后月税后利润','Net profit after policy'),n(d.profit)],[t('月销量 / 产能','Sales / capacity'),n(d.units)+' / '+d.capacity],[t('顾客实付','Buyer pays'),n(d.price)]])+
    '<div class="echo">'+t('每件贡献 '+n(contribution)+' · 月固定成本 '+n(d.fixed),'Contribution per unit '+n(contribution)+' · Monthly fixed costs '+n(d.fixed))+'<br>'+
    (minimum===null?'':t('每月至少售出 '+minimum+' 件才盈利。','At least '+minimum+' whole units per month for a profit. '))+reason+'</div>'+
    '<p>'+t('每月财政支出 '+n(d.budget)+'，另减免税款 '+n(d.waived)+'。政府按每件产能 5 的月租承担扩产费用，未使用也付费。','Monthly public spending '+n(d.budget)+' plus tax waived '+n(d.waived)+'. Government pays 5 per extra unit of monthly capacity even if unused.')+'</p>'+
    t('按 '+channel(hk)+' 方案，顾客承担费用 '+n(pa.fee*pa.share/100)+'，企业承担 '+n(pa.fee*(1-pa.share/100))+'。政府补贴差价。','Under the '+channel(hk)+' plan buyers absorb '+n(pa.fee*pa.share/100)+' in fees and the business absorbs '+n(pa.fee*(1-pa.share/100))+'. Government covers the rebate.')+
    '<p>'+takeaway(3,inputs)+'</p>'+t('扩张规模受广州的留存和口碑约束。试点若亏损或不盈利，只保留一个试点。','Guangzhou’s retention and referrals cap the rollout. If the pilot earns no profit, only the pilot remains.');
}
export function evidence(inputs){
  return '<div class="dossier">'+[t('广州','Guangzhou'),t('牛津','Oxford'),t('香港','Hong Kong'),t('费城','Philadelphia')].map((city,j)=>'<p><b>'+city+'</b> · '+takeaway(j,inputs)+'</p>').join('')+'</div>';
}
export function analysis(inputs){
  const [obs,shop,hk,policy,lab]=dossier(inputs);
  const [bear,base,bull]=lab.cases;
  const peak=Math.max(1,...lab.cases.map(c=>c.value||0));
  const scale=t('第三年估值 / 三年累计潜在回报','Year 3 value / potential three-year return');
  const chart='<div class="scenarios">'+scale+lab.cases.map((c,j)=>'<div><b>'+[t('悲观 Bear','Bear'),t('基准 Base','Base'),t('乐观 Bull','Bull')][j]+' · '+(c.value===null?t('亏损，市盈率不适用','Loss · P/E unavailable'):n(c.value)+' / '+pct(c.upside))+'</b><i style="width:'+100*(c.value||0)/peak+'%"></i>'+t('增长 ','Growth ')+c.growth+'% · '+t('净利率 ','Margin ')+c.margin+'% · '+c.multiple+'× · '+t('试点销量折损 ','Volume loss ')+c.loss+'%</div>').join('')+'</div>';
  return metrics([[t('存量年收入','Annual sales'),n(lab.annualSales)],[t('假设买入估值','Entry value'),n(lab.entry)]])+chart+
    (policy.revenue<=policy.units*policy.unitCost?t('每件收入无法覆盖变动成本。三种情景都按原订单量履约，减销量反而可减少亏损，因此不应用销量折损。','Unit sales do not cover variable costs. All cases assume orders are fulfilled in full. Volume stress is disabled because selling less would reduce losses.'):'')+
    '<p>'+t('买入估值假设为当前年收入的 1.5 倍。回报 = 第三年估值 ÷ 买入估值 − 1，不计股息、融资或交易费用。','Entry is 1.5× current annual sales. Return = year 3 value / entry − 1, excluding dividends, financing and fees.')+'</p>'+
    '<details><summary>'+t('从单店到估值','From one shop to valuation')+'</summary>'+
    t('存量收入 = '+obs.stores+' 家店 × 每月 '+n(shop.revenue)+' × 12。基准情景下，按你选择的增速和净利率估计第三年存量利润 '+n(base.existing*base.margin/100)+'。新市场另算，沿用香港的渠道和费城的政策，销量受风险折损后，固定成本保持不变，'+base.sites+' 个单元全年合计净利 '+n(base.expansionProfit)+'。合计净利乘市盈率得到估值。','Annual sales = '+obs.stores+' stores × '+n(shop.revenue)+' monthly × 12. Your growth and margin give year 3 core earnings of '+n(base.existing*base.margin/100)+'. Separately, Hong Kong’s channel and the policy trial yield '+n(base.expansionProfit)+' annual profit across '+base.sites+' units after volume stress, with overhead unchanged. Multiply combined earnings by P/E.')+'</details>'+
    '<p><strong>'+t('乐观情景必须兑现','What the bull case requires')+'</strong><br>'+
    t('存量年增长 '+bull.growth+'%，净利率 '+bull.margin+'%，市场仍给 '+bull.multiple+' 倍利润。试点不能损失销量，需每月售出 '+n(policy.units)+' 件，支持 '+bull.sites+' 个经营单元。','Existing sales must grow '+bull.growth+'% annually at a '+bull.margin+'% margin, with a '+bull.multiple+'× exit P/E. New operations must sustain '+n(policy.units)+' monthly units each across '+bull.sites+' territories without a volume shortfall.')+'</p>'+
    '<p><strong>'+t('下行风险','Downside risk')+'</strong><br>'+
    t('如果销量折损 '+bear.loss+'%，新市场全年净利会变为 '+n(bear.expansionProfit)+'。'+(inputs[2].strategy?'配送和数据合规成本将压缩利润。':'需求放缓时租金仍需照付。'),'At a '+bear.loss+'% volume loss, annual new-market profit is '+n(bear.expansionProfit)+'. '+(inputs[2].strategy?'Delivery and data compliance squeeze margins.':'Rent remains due when demand slows.'))+'</p>';
}
export function verdict(inputs){
  const [,,,pilot,lab]=dossier(inputs),[bear,base,bull]=lab.cases;
  const stance=inputs[4].stance, r=base.upside;
  const decision=[t('继续观察','Watch'),t('深入研究','Research further'),t('暂时搁置','Pass for now')][stance];
  const headline=r===null?t('暂无法估值','No P/E valuation'):Math.abs(r)<.05?t('接近持平','Near break-even'):r>0?t('有上涨空间','Potential upside'):t('存在亏损风险','Potential loss');
  const reason=r===null?t('第三年预计净利润不为正，无法用市盈率估算回报。','Projected earnings are not positive, so P/E cannot estimate a return.'):
    t('买入估值 '+n(lab.entry)+' → 第三年估值 '+n(base.value),'Entry '+n(lab.entry)+' → Year 3 value '+n(base.value));
  const pilotNote=pilot.profit<=0?t('试点尚未盈利，扩张仍受限。','The pilot has yet to turn a profit, limiting expansion.'):t('试点已盈利，下一步要验证复购能否持续。','The pilot is profitable. Check whether repeat purchases hold up.');
  const show=c=>c.upside===null?t('无法估值','N/A'):pct(c.upside);
  return '<div class="verdict '+(r===null||r<0?'caution':'')+'"><small>'+t('基准情景 · 三年累计潜在回报','Base case · 3-year total potential return')+'</small>'+
    '<div class="outcome"><strong>'+headline+'</strong><b>'+(r===null?'—':show(base))+'</b></div>'+
    (decision?'<div class="choice">'+t('你的判断 · ','Your view · ')+decision+'</div>':'')+
    '<p>'+reason+'<br>'+pilotNote+'</p><div class="range"><span>'+t('悲观 ','Bear ')+show(bear)+'</span><span>'+t('乐观 ','Bull ')+show(bull)+'</span></div></div>';
}
export function conclusion(inputs){
  const [a,,,d,l]=dossier(inputs),base=l.cases[1];
  const stance=inputs[4].stance;
  if(stance<0)return '';
  const hurdle=d.price+inputs[3].rebate-d.unitCost;
  const threshold=hurdle>0?n(d.fixed/hurdle):null;
  const evidence=threshold===null?t('当前售价连单位成本都无法覆盖，必须先修复毛利。','The price fails to cover variable cost. Unit economics need repair.'):
    t('试点每月需售出超过 '+threshold+' 件才能盈利。','Pilot sales must exceed '+threshold+' units a month to be profitable.');
  return '<b>'+t('什么会改变我的判断？','What would change my view?')+'</b><p>'+evidence+' '+
    (stance===1?t('若连续两个季度复购率低于 '+a.repeat+'%，或实际净利率低于 '+base.margin+'%，我会下调增长或利润假设。','Two quarters below '+a.repeat+'% repeat buying or margins below '+base.margin+'% would make me cut growth or margin forecasts.'):
    t('若连续两个季度复购率高于 '+a.repeat+'%，试点盈利且存量净利率达到 '+base.margin+'%，我会重新评估。','I would reassess after two quarters above '+a.repeat+'% repeat buying, with a profitable pilot and core margins of at least '+base.margin+'%.'))+'</p>';
}
