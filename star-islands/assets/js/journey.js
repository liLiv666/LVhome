import {tr as t,chapters,ending} from './chapters.js';
import {defaults,brands,simulate} from './models.js';

const $=s=>document.querySelector(s);
const fresh=()=>({cards:Array(5).fill(null),inputs:defaults.map(a=>({...a})),changed:[],guided:false});
const number=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
const button=(action,text,kind='')=>`<button data-act="${action}" class="${kind}">${text}</button>`;
const disclaimer=()=>`<div class="fiction">${t('虚构品牌与模拟数据 · 非个人投资业绩','Fictional business and data · No personal investment results')}</div>`;

export function journey({read,save,index,travel,updateScene,resetViews}){
  const pane=$('#journal');
  let state=read('journey-v1')||fresh();
  let view='',previous='',confirm=false,record=0;
  const persist=()=>{
    state.last={island:index(),view};
    save('journey-v1',state);
  };
  const last=state.last;
  const unlocked=()=>state.cards.slice(0,4).every(Boolean);
  const missing=()=>state.cards.findIndex(x=>!x);
  const label=i=>[t('广州','Guangzhou'),t('牛津','Oxford'),t('香港','Hong Kong'),t('费城','Philadelphia'),t('专业经历','Career')][i];
  const brand=()=>brands[state.inputs[0].brand];
  function sync(){
    const i=index(),c=chapters()[i];
    $('#book').textContent=t('手账','Notebook')+' '+state.cards.filter(Boolean).length+'/5';
    $('#book').title=t('投资人手账','Investor’s Notebook');
    $('#mission').textContent=state.guided?t('继续旅程','Resume journey'):t('引导旅程','Guided Journey');
    $('#ticker').hidden=view!=='experiment';
    $('#beacon').textContent=(state.cards[i]?'✓ ':'✦ ')+c.object;
    $('#beacon').title=c.question;
    $('#beacon').hidden=!!view;
    document.body.classList.toggle('reading',!!view);
    updateScene(i,state.inputs[i],simulate(i,state.inputs[i]),brand(),view==='experiment');
    persist();
  }
  function show(mode){
    view=mode;confirm=false;
    paint();pane.scrollTop=0;
  }
  function close(){show('')}
  function go(i){
    close();
    if(i===index())show('story');
    else travel(i,true);
  }
  function heading(text){
    return `<div class="paperhead">${button('back','← '+t('返回','Back'))}<small>${text}</small>${button('close','×','dismiss')}</div>`;
  }
  function select(a,k,labels){
    return `<div class="options">${labels.map((s,n)=>`<button data-key="${k}" data-value="${n}" aria-pressed="${n===a[k]}">${s}</button>`).join('')}</div>`;
  }
  function controls(i,a){
    function slider(key,name,min,max,unit='',step=1){
      return `<label>${name}<output id="out-${key}">${a[key]}${unit}</output><input type="range" data-unit="${unit}" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${a[key]}"></label>`;
    }
    switch(i){
      case 0:return select(a,'brand',brands.map(b=>b.name))+slider('year',t('开店后的年数','Years since opening'),0,4)+
        '<p>'+t('选一家店，拖动年份比较门店数和回购率。也可以点岛上的店铺。','Pick a shop, then slide through the years. You can also tap a storefront on the island.')+'</p>';
      case 1:return slider('price',t('单价','Price'),20,95)+slider('demand',t('需求热度','Demand'),60,160,'%',5)+slider('capacity',t('每月供货上限','Monthly capacity'),40,220,'',10);
      case 2:return t('经营策略','Strategy')+select(a,'strategy',[t('实体门店','Store'),t('线上直营','Online')])+t('合规要求','Compliance')+select(a,'rules',[t('常规','Standard'),t('加强审查','Stricter checks')])+t('市场','Market')+select(a,'market',[t('稳定','Stable'),t('降温','Slowing'),t('旺盛','Booming')])+slider('tax',t('利润税率','Profit tax'),0,40,'%');
      case 3:return slider('rebate',t('每件消费补贴','Rebate per item'),0,20)+slider('fee',t('每件环保费','Eco fee per item'),0,20)+slider('share',t('转给顾客的费用比例','Share of fee passed to buyers'),0,100,'%',5);
      case 4:return slider('growth',t('年收入增长','Annual sales growth'),-5,30,'%')+slider('margin',t('第三年净利率','Year 3 net margin'),5,25,'%')+slider('multiple',t('估值倍数 · 每单位利润的价格','Price per unit of earnings'),7,30,'×')+slider('risk',t('扩张失利造成的收入折损','Sales lost to expansion risk'),0,30,'%');
    }
  }
  function ticker(i,a){
    const r=simulate(i,a);
    const rows=[
      ()=>[[t('门店','Stores'),r.stores],[t('回购率','Repeat'),r.repeat+'%']],
      ()=>[[t('需求','Demand'),r.wanted],[t('供应','Supply'),r.supplied],[t('月收入','Sales'),number(r.revenue)]],
      ()=>[[t('成本','Cost'),number(r.costs)],[t('净利润','Profit'),number(r.profit)],[t('风险','Risk'),[t('低','Low'),t('中','Medium'),t('较高','Elevated'),t('高','High')][r.risk]]],
      ()=>[[t('实付','Price'),number(r.price)],[t('利润','Profit'),number(r.profit)],[t('销量','Sold'),r.units]],
      ()=>r.cases.map((v,j)=>[[t('悲观','Bear'),t('基准','Base'),t('乐观','Bull')][j],number(v.value)])
    ][i]();
    $('#ticker').innerHTML='<small>'+t('模拟','Demo')+'</small>'+rows.map(([key,val])=>'<span>'+key+'<b>'+val+'</b></span>').join('');
  }
  function assumptions(i,a){
    return [
      ()=>t('开店第 '+a.year+' 年','Year '+a.year),
      ()=>t('单价 '+a.price+' · 需求 '+a.demand+'% · 供货上限 '+a.capacity,'Price '+a.price+' · Demand '+a.demand+'% · Capacity '+a.capacity),
      ()=>[a.strategy?t('线上','Online'):t('门店','Store'),[t('市场稳定','Stable'),t('市场降温','Slowing'),t('市场旺盛','Booming')][a.market],a.rules?t('严格审查','Strict checks'):t('常规审查','Standard checks'),t('税率 ','Tax ')+a.tax+'%'].join(' · '),
      ()=>t('补贴 '+a.rebate+' · 环保费 '+a.fee+' · 转嫁 '+a.share+'%','Rebate '+a.rebate+' · Fee '+a.fee+' · Pass-through '+a.share+'%'),
      ()=>t('年增长 '+a.growth+'% · 净利率 '+a.margin+'% · '+a.multiple+' 倍利润 · 收入折损 '+a.risk+'%','Growth '+a.growth+'% · Margin '+a.margin+'% · '+a.multiple+'× earnings · Sales loss '+a.risk+'%')
    ][i]();
  }
  function evidence(){
    const a=state.cards[0];
    if(!a)return '';
    const observation=simulate(0,a);
    const name=brands[a.brand].name;
    return '<p class="echo">'+t('广州手账 · '+name+' 的 '+observation.stores+' 家门店，回购率 '+observation.repeat+'%。如果继续开店，老顾客还会回来吗？','Guangzhou notes · '+name+' had '+observation.stores+' stores and '+observation.repeat+'% repeat buying. Would customers stay as the chain expands?')+'</p>';
  }
  function results(i,a){
    const r=simulate(i,a);
    const metrics=rows=>'<div class="metrics">'+rows.map(([name,value])=>`<div>${name}<b>${value}</b></div>`).join('')+'</div>';
    if(i===0){
      const b=brands[a.brand];
      return metrics([[t('门店','Stores'),r.stores],[t('回购率','Repeat buyers'),r.repeat+'%']])+
        '<div class="history">'+b.stores.map((n,j)=>`<div class="${j===a.year?'now':''}"><i style="height:${n*2.7}px"></i>Y${j}</div>`).join('')+'</div>'+
        t('第 '+a.year+' 年 · '+(a.year?['门店增长后，回购率仍高于开店时。','门店扩张很快，回购率却下降了。','门店不多，老顾客却越来越愿意回来。'][a.brand]:'三家店都从一间铺面开始。'),'Year '+a.year+' · '+(a.year?['Repeat buying remains above opening levels.','Expansion came with declining repeat purchases.','Small footprint, increasingly loyal customers.'][a.brand]:'All three began with one storefront.'));
    }
    if(i===1)return metrics([[t('想买','Wanted'),r.wanted],[t('可供','Supply'),r.supplied],[t('月销量','Sold'),r.units],[t('月收入','Sales'),number(r.revenue)]])+
      t('价格越高，店家越愿意备货，想买的人越少。','Higher prices encourage supply but deter buyers. ')+(r.wanted>r.supplied?t('现在缺货，试试提高供货上限或价格。','Stock is short. Try raising capacity or price.'):t('目前销量受需求限制，试试降价。','Demand limits sales. Try a lower price.'));
    if(i===2)return metrics([[t('月销量','Sold'),r.units],[t('经营成本','Cost'),number(r.costs)],[t('税额','Tax'),r.tax],[t('税后利润','Net profit'),number(r.profit)]])+
      t('经营风险','Operating risk')+' · '+[t('低','Low'),t('中','Moderate'),t('较高','Elevated'),t('高','High')][r.risk]+'<p>'+
      (a.strategy?t('线上省租金，但每件配送更贵，严审时数据合规支出更高。','Online saves rent but adds fulfilment and extra data compliance costs under stricter rules.'):t('门店每月固定支出 1,600，市场降温时仍要付租金。','Stores carry 1,600 in fixed costs even when demand slows.'))+
      t('每件售价 60。风险等级按固定负担、市场降温和审查强度估算。',' Price is 60. Risk reflects fixed commitments, weak demand and regulatory exposure.')+'</p>';
    if(i===3)return metrics([[t('顾客实付','Buyer pays'),number(r.price)],[t('市场销量','Market units'),r.units],[t('企业利润','Firm profit'),number(r.profit)],[t('补贴支出','Subsidy cost'),number(r.budget)]])+
      t('原价 60，每降价 1，市场多买 2 件。每件费用中，企业承担 '+number(a.fee*(1-a.share/100))+'。补贴前、无费用时企业利润为 1,600。','Starting at 60, each unit of price relief adds two sales. The firm absorbs '+number(a.fee*(1-a.share/100))+' per item. Profit before either policy was 1,600.');
    const [bear,base,bull]=r.cases;
    return '<div class="scenarios">'+r.cases.map((v,j)=>`<div><b>${[t('悲观 Bear','Bear'),t('基准 Base','Base'),t('乐观 Bull','Bull')][j]} · ${number(v.value)}</b><i style="width:${100*v.value/bull.value}%"></i></div>`).join('')+'</div>'+
      '<p>'+t('以今年收入 100 为起点，第三年估值 = 扣除风险后的收入 × 净利率 × 估值倍数。','Starting revenue is 100. Year 3 value = risk-adjusted sales × net margin × earnings multiple.')+'</p>'+
      t('基准情景下，收入为 '+number(base.revenue)+'。若增长和利润率分别低 5 和 3 个百分点、倍数低 3 倍且折损翻倍，估值降至 '+number(bear.value)+'。','Base sales reach '+number(base.revenue)+'. With 5 points less growth, 3 points less margin, a multiple 3 turns lower and twice the sales loss, value falls to '+number(bear.value)+'.')+
      '<p><strong>'+t('乐观情景需要什么？','What must go right?')+'</strong> '+
      t('顾客持续回购，支撑年增长 '+bull.growth+'%；扩张不损失收入，净利率达到 '+bull.margin+'%；市场仍愿给 '+bull.multiple+' 倍利润。','Repeat demand supports '+bull.growth+'% growth, expansion loses no sales, net margin reaches '+bull.margin+'%, and buyers still pay '+bull.multiple+'× earnings.')+'</p>';
  }
  function thesis(a){
    return [t('继续观察，等新店也能留住老顾客。','Watch until new shops prove they can retain buyers.'),t('深入研究，核实增长能否带来持续利润。','Investigate whether growth can sustain profits.'),t('暂时搁置，扩张风险和估值压力让我犹豫。','Pass for now given expansion and valuation risks.')][a.stance];
  }
  function book(){
    return heading(t('投资人手账','Investor’s Notebook'))+'<h2>'+t('我的五张思维卡','My five field notes')+'</h2>'+
      chapters().map((c,j)=>`<button class="entry" data-act="entry${j}"><small>0${j+1} &nbsp; ${label(j)}</small><b>${c.name} ${state.cards[j]?'✓':'↗'}</b>${state.cards[j]?c.insight:t('前往探索','Visit chapter')}</button>`).join('')+
      (confirm?'<p>'+t('清空所有卡片、模拟设置和探索记录？','Clear all cards, scenario settings and visits?')+'</p>'+button('erase',t('确认重置','Confirm reset'))+button('cancel',t('取消','Cancel')):button('reset',t('重置探索进度','Reset progress')));
  }
  function paint(){
    sync();
    pane.hidden=!view;
    if(!view)return;
    const i=index(),c=chapters()[i],a=state.inputs[i];
    let html=heading('0'+(i+1)+' / 05 · '+c.name);
    if(view==='book')html=book();
    if(view==='story'){
      html+='<h2>'+label(i)+'</h2><p>'+c.story+'</p><blockquote>'+c.question+'</blockquote>';
      if(i===4&&unlocked())html+=disclaimer()+evidence();
      if(i===4&&!unlocked()){
        html+='<p>'+t('前四张思维卡集齐后，实验室将开放。履历和研究项目随时可读。','Collect the first four cards to open the lab. Résumé and projects are always available.')+'</p>'+button('missing',t('前往','Visit ')+label(missing()),'primary');
      }else html+=button('try',c.object+' →','primary');
    }
    if(view==='experiment'){
      html+='<h2>'+c.object+'</h2>'+disclaimer()+'<h4 id="brand"></h4>'+controls(i,a)+'<div id="results" aria-live="polite"></div>';
      if(i===4)html+=t('你的判断','Your view')+select(a,'stance',[t('观察','Watch'),t('深入研究','Research'),t('搁置','Pass')])+'<p id="thesis"></p>';
      html+='<div id="hint"></div>'+button('finish',t('写入手账','Save field note')+'  ↗','primary');
    }
    if(view==='card'||view==='saved'){
      const j=view==='card'?i:record, card=state.cards[j], chapter=chapters()[j];
      html=heading('0'+(j+1)+' / 05 · '+label(j))+'<small>✦ '+t('已收入手账','Saved in notebook')+'</small><h2>'+chapter.name+'</h2><p>'+chapter.insight+'</p>'+disclaimer()+'<h4>'+brands[card.brand].name+'</h4><p>'+assumptions(j,card)+'</p>'+results(j,card)+
        (j===4?'<strong>'+thesis(card)+'</strong>':'')+'<blockquote>'+(j===4?t('再看一眼广州的第一家店，你还会留意什么？','What would you look for in that first shop in Guangzhou now?'):chapter.next)+'</blockquote>';
      if(j===4)html+=button('home',t('沿星轨回到广州','Trace the orbit home'),'primary');
      else html+=button('continue'+(j+1),t('飞往','Fly to ')+label(j+1)+' ↗','primary');
      if(view==='saved')html+=button('redo'+j,t('重新探索','Revisit'));
    }
    if(view==='end')html=heading('05 → 01')+'<h2>'+t('回到广州','Back in Guangzhou')+' &nbsp; ✦</h2><blockquote>'+t(...ending)+'</blockquote>'+button('notes',t('翻阅手账','Read notebook'),'primary');
    pane.innerHTML=html;
    if(view==='experiment')refresh();
  }
  function refresh(){
    const i=index(),a=state.inputs[i],ready=state.changed[i]&&(i!==4||a.stance!==-1);
    ticker(i,a);
    $('#brand').textContent=brand().name+'  /  '+chapters()[i].question;
    $('#results').innerHTML=results(i,a);
    if(i===4)$('#thesis').textContent=thesis(a)||'';
    pane.querySelector('[data-act=finish]').disabled=!ready;
    $('#hint').textContent=ready?'':i===4?t('调整假设，再选择你的判断。','Adjust an assumption and choose your view.'):i===0?t('把时间轴滑到未来。','Move the timeline forward.'):i===3?t('试试设置消费补贴或环保费。','Set a rebate or an eco fee.'):t('试着改变一个条件。','Try changing one condition.');
    sync();
  }
  function change(k,v){
    const i=index(),a=state.inputs[i];
    if(a[k]!==v&&k!=='stance')state.changed[i]=true;
    a[k]=v;
    if(i===0)state.changed[i]=a.year>0;
    if(i===3)state.changed[i]=a.rebate>0||a.fee>0;
    for(const el of pane.querySelectorAll('button[data-key="'+k+'"]'))el.setAttribute('aria-pressed',+el.dataset.value===v);
    refresh();
  }
  pane.oninput=e=>{
    const {key,unit}=e.target.dataset;
    if(!key)return;
    $('#out-'+key).textContent=e.target.value+unit;
    change(key,+e.target.value);
  };
  function notebook(){
    if(view==='book')return show(previous);
    previous=view==='saved'?'':view;
    show('book');
  }
  pane.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const {act,key,value}=b.dataset;
    if(key)return change(key,+value);
    const i=index(),n=Number(act.at(-1));
    if(act==='close')return close();
    if(act==='back'){
      if(view==='book')return show(previous);
      if(view==='saved')return show('book');
      if(view==='experiment')return show('story');
      if(view==='card')return show('experiment');
      return close();
    }
    if(act==='try'&&(i!==4||unlocked()))show('experiment');
    if(act==='finish'&&!b.disabled){
      state.cards[i]={...state.inputs[i],brand:state.inputs[0].brand};
      show('card');
    }
    if(act==='notes')notebook();
    if(act==='missing')go(missing());
    if(act.startsWith('continue')||act.startsWith('redo'))go(n);
    if(act.startsWith('entry')){
      if(!state.cards[n])return go(n);
      record=n;show('saved');
    }
    if(act==='home'){
      close();state.guided=false;persist();
      if(i===0)show('end');
      else travel(0,false,true);
    }
    if(act==='reset'){confirm=true;paint();pane.scrollTop=pane.scrollHeight}
    if(act==='cancel'){confirm=false;paint()}
    if(act==='erase'){state=fresh();previous='';resetViews();close()}
  };
  $('#book').onclick=notebook;
  $('#mission').onclick=()=>{
    state.guided=true;persist();
    if(missing()===-1){state.guided=false;notebook()}else go(missing());
  };
  function interact(shop){
    if(view==='experiment'&&!(index()===0&&Number.isInteger(shop)))return;
    if(index()===0&&Number.isInteger(shop)){
      if(view!=='experiment')show('experiment');
      change('brand',shop);
    }else show('story');
  }
  $('#beacon').onclick=()=>interact();
  return {sync,close,paint,interact,
    restore(){
      if(last?.island!==index())return;
      if(['experiment','story'].includes(last.view))show(last.view);
      if(last.view==='card'&&state.cards[index()])show('card');
      if(last.view==='end'&&state.cards[4])show('end');
    },open:()=>!!view,experiment:()=>view==='experiment',
    arrive:(guided,end)=>{if(end)show('end');else if(guided)show('story');else close()},
    begin:()=>{if(missing()===-1)show('end');else{state.guided=true;go(missing())}}
  };
}
