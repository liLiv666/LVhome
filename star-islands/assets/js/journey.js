import {atelier} from './atelier.js';
import {tr as t,chapters,ending} from './chapters.js?v=research2';
import {defaults,brands,simulate} from './models.js?v=policy2';

import {fieldwork,takeaway,analysis,evidence,conclusion,verdict} from './research.js?v=verdict1';
const $=s=>document.querySelector(s);
const fresh=()=>({cards:Array(5).fill(null),inputs:defaults.map(a=>({...a})),changed:[],guided:false});
const number=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
const button=(action,text,kind='')=>`<button data-act="${action}" class="${kind}">${text}</button>`;
const disclaimer=()=>`<div class="fiction">${t('虚构品牌与模拟数据 · 非个人投资业绩','Fictional business and data · No personal investment results')}</div>`;

export function journey({read,save,index,travel,updateScene,resetViews}){
  const pane=$('#journal');
  // Keep hd1's original save for rollback. Reuse its first four inputs,
  // but an independent fifth calculation cannot serve as a linked thesis.
  let state=read('journey-v2');
  if(!state){
    const old=read('journey-v1');
    state=fresh();
    if(old?.inputs?.length===5){
      for(let i=0;i<4;i++){
        state.inputs[i]={...defaults[i],...old.inputs[i]};
        if(old.cards[i])state.cards[i]={...defaults[i],...old.cards[i]};
        state.changed[i]=!!old.changed[i];
      }
    }
  }
  for(const a of [state.inputs,state.cards])if(a[3])a[3]={...defaults[3],...a[3]};
  // Saved upstream decisions drive previews. Drafts stay local until saved.
  const committed=()=>defaults.map((a,i)=>state.cards[i]||a);
  function trial(i,a){
    const inputs=committed();
    inputs[i]=a;
    return inputs;
  }
  const activeBrand=()=>committed()[0].brand;
  const brandAt=i=>brands[i===0?state.inputs[0].brand:activeBrand()];
  let view='',previous='',confirm=false,record=0;
  const persist=()=>{
    state.last={island:index(),view};
    save('journey-v2',state);
  };
  const last=state.last;
  const unlocked=()=>state.cards.slice(0,4).every(Boolean);
  const missing=()=>state.cards.findIndex(x=>!x);
  const label=i=>[t('广州','Guangzhou'),t('牛津','Oxford'),t('香港','Hong Kong'),t('费城','Philadelphia'),t('专业经历','Career')][i];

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
    updateScene(i,state.inputs[i],simulate(i,state.inputs[i],committed()),brandAt(i),view==='experiment');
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
        '<p>'+t('选一家店，拖动年份比较门店数和复购率。也可以点岛上的店铺。','Pick a shop, then slide through the years. You can also tap a storefront on the island.')+'</p>';
      case 1:return slider('price',t('单价','Price'),20,95)+slider('demand',t('需求热度','Demand'),60,160,'%',5)+slider('capacity',t('每月供货上限','Monthly capacity'),40,220,'',10);
      case 2:return t('经营策略','Strategy')+select(a,'strategy',[t('实体门店','Store'),t('线上直营','Online')])+t('监管政策与法律要求','Regulation & legal obligations')+select(a,'rules',[t('常规','Standard'),t('加强审查','Stricter checks')])+t('市场','Market')+select(a,'market',[t('稳定','Stable'),t('降温','Slowing'),t('旺盛','Booming')])+slider('tax',t('利润税率','Profit tax'),0,40,'%');
      case 3:return slider('rebate',t('每件消费补贴','Rebate per item'),0,Math.min(20,committed()[1].price-1))+slider('fee',t('每件环保费','Eco fee per item'),0,20)+slider('share',t('转给顾客的费用比例','Share of fee passed to buyers'),0,100,'%',5)+slider('extra',t('政府资助的额外月产能','Publicly funded extra capacity'),0,80,'',10)+slider('relief',t('应缴利润税减免比例','Share of profit tax waived'),0,100,'%',10)+t('计划进入的市场单元','Planned operating units')+select(a,'rollout',[t('试点 1','Pilot 1'),t('拓展 2','Grow to 2'),t('扩张 4','Scale to 4')]);
      case 4:return slider('growth',t('存量门店年收入增长','Existing stores · annual growth'),-5,30,'%')+slider('margin',t('存量门店第三年净利率','Existing stores · year 3 net margin'),5,25,'%')+slider('multiple',t('估值倍数 · 每单位利润的价格','Price per unit of earnings'),7,30,'×')+slider('risk',t('新市场销量折损','New market volume loss'),0,30,'%');
    }
  }
  function ticker(i,a){
    const r=simulate(i,a,committed());
    const rows=[
      ()=>[[t('门店','Stores'),r.stores],[t('复购率','Repeat'),r.repeat+'%']],
      ()=>[[t('需求','Demand'),number(r.wanted)],[t('供应','Supply'),r.supplied],[t('月收入','Sales'),number(r.revenue)]],
      ()=>[[t('成本','Cost'),number(r.costs)],[t('净利润','Profit'),number(r.profit)],[t('风险','Risk'),[t('低','Low'),t('中','Medium'),t('较高','Elevated'),t('高','High')][r.risk]]],
      ()=>[[t('实付','Price'),number(r.price)],[t('利润','Profit'),number(r.profit)],[t('销量','Sold'),number(r.units)]],
      ()=>r.cases.map((v,j)=>[[t('悲观','Bear'),t('基准','Base'),t('乐观','Bull')][j],v.upside===null?'N/M':number(v.upside)+'%'])
    ][i]();
    $('#ticker').innerHTML='<small>'+t('模拟','Demo')+'</small>'+rows.map(([key,val])=>'<span>'+key+'<b>'+val+'</b></span>').join('');
  }
  function assumptions(i,a){
    return [
      ()=>t('开店第 '+a.year+' 年','Year '+a.year),
      ()=>t('单价 '+a.price+' · 需求 '+a.demand+'% · 供货上限 '+a.capacity,'Price '+a.price+' · Demand '+a.demand+'% · Capacity '+a.capacity),
      ()=>[a.strategy?t('线上','Online'):t('门店','Store'),[t('市场稳定','Stable'),t('市场降温','Slowing'),t('市场旺盛','Booming')][a.market],a.rules?t('严格审查','Strict checks'):t('常规审查','Standard checks'),t('税率 ','Tax ')+a.tax+'%'].join(' · '),
      ()=>t('补贴 '+a.rebate+' · 环保费 '+a.fee+' · 转嫁 '+a.share+'% · 扩产 '+a.extra+' · 减税 '+a.relief+'% · 计划 '+[1,2,4][a.rollout]+' 个单元','Rebate '+a.rebate+' · Fee '+a.fee+' · Pass-through '+a.share+'% · Capacity grant '+a.extra+' · Tax relief '+a.relief+'% · Plan '+[1,2,4][a.rollout]+' units'),
      ()=>t('年增长 '+a.growth+'% · 净利率 '+a.margin+'% · '+a.multiple+' 倍利润 · 新市场销量折损 '+a.risk+'%','Growth '+a.growth+'% · Margin '+a.margin+'% · '+a.multiple+'× earnings · Volume loss '+a.risk+'%')
    ][i]();
  }
  function results(i,a){
    const inputs=trial(i,a);
    return i===4?verdict(inputs):fieldwork(i,inputs);
  }
  function analysisBody(inputs){return analysis(inputs)+conclusion(inputs)+report(inputs)+'<h4>'+assumptions(4,inputs[4])+'</h4>'}
  function breakdown(inputs){
    return '<details class="breakdown"><summary>'+t('展开投资分析 · 估值、风险与依据','Investment analysis · Valuation, risks and evidence')+'</summary><div id="analysisBody">'+analysisBody(inputs)+'</div></details>';
  }
  function report(inputs){
    return '<h3>'+t('研究档案','Research file')+'</h3>'+
      evidence(inputs)+'<details><summary>'+t('前四岛的假设','Assumptions from the first four islands')+'</summary>'+
      inputs.slice(0,4).map((item,k)=>'<p>'+label(k)+' · '+assumptions(k,item)+'</p>').join('')+'</details>';
  }
  function recap(i){
    if(!i)return '';
    const prev=committed(),incomplete=state.cards.slice(0,i).some(x=>!x);
    const prefix=incomplete?t('前章尚未完成，暂用示例值。','Missing chapters use example settings. '):'';
    return disclaimer()+'<div class="echo"><b>'+brands[prev[0].brand].name+' · '+label(i-1)+'</b><br>'+prefix+takeaway(i-1,prev)+'</div>';
  }
  function book(){
    return heading(t('投资人手账','Investor’s Notebook'))+'<h2>'+brands[activeBrand()].name+' · '+t('研究手账','Research notes')+'</h2>'+disclaimer()+
      chapters().map((c,j)=>`<button class="entry" data-act="entry${j}"><small>0${j+1} &nbsp; ${label(j)}</small><b>${c.name} ${state.cards[j]?'✓':'↗'}</b>${state.cards[j]?(j===4?'Investment Thesis · '+brands[activeBrand()].name:takeaway(j,committed())):t('前往探索','Visit chapter')}</button>`).join('')+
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
      if(i===1)html+=button('atelier','Livy’s Atelier ↗');
      if(i===4&&unlocked())html+=disclaimer()+report(committed());
      else if(i<4)html+=recap(i);
      if(i===4&&!unlocked()){
        html+='<p>'+t('前四张思维卡集齐后，实验室将开放。履历和研究项目随时可读。','Collect the first four cards to open the lab. Résumé and projects are always available.')+'</p>'+button('missing',t('前往','Visit ')+label(missing()),'primary');
      }else html+=button('try',c.object+' →','primary');
    }
    if(view==='experiment'){
      html+='<h2>'+c.object+'</h2>'+disclaimer()+'<h4 id="brand"></h4>'+controls(i,a)+'<div id="results" aria-live="polite"></div>';
      if(i===3)html+='<p>'+t('费城设置会保留，返回后可继续模拟。','Your policy settings will be here when you return.')+'</p>'+button('redo1',t('回牛津调整定价','Revisit Oxford pricing'))+button('redo2',t('回香港调整策略','Revisit Hong Kong strategy'));
      if(i===4)html+=t('你的判断','Your view')+select(a,'stance',[t('观察','Watch'),t('深入研究','Research'),t('搁置','Pass')])+breakdown(trial(i,a));
      if(i<4&&state.cards.slice(i+1).some(Boolean))html+='<p>'+t('保存后，后续卡片按新条件重算，最终判断需重新确认。','Saving recalculates later cards. You will need to confirm your thesis again.')+'</p>';
      html+='<div id="hint"></div>'+button('finish',t('写入手账','Save field note')+'  ↗','primary');
    }
    if(view==='card'||view==='saved'){
      const j=view==='card'?i:record, card=state.cards[j], chapter=chapters()[j];
      const saved=committed();
      html=heading('0'+(j+1)+' / 05 · '+label(j))+'<small>✦ '+t('已收入手账','Saved in notebook')+'</small>'+
        '<h2>'+brands[activeBrand()].name+' · '+(j===4?'Investment Thesis':chapter.name)+'</h2>'+disclaimer()+
        (j===4?verdict(saved)+breakdown(saved):'<p>'+takeaway(j,saved)+'</p><h4>'+assumptions(j,card)+'</h4>'+results(j,card))+
        '<blockquote>'+(j===4?t('再看一眼广州的第一家店，你还会留意什么？','What would you look for in that first shop in Guangzhou now?'):chapter.next)+'</blockquote>';
      if(j===4)html+=button('lab',t('走进真实研究岛 06','Visit Investment Lab 06')+' ↗','primary')+button('home',t('沿星轨回到广州','Trace the orbit home'));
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
    $('#brand').textContent=brandAt(i).name+'  /  '+chapters()[i].question;
    $('#results').innerHTML=results(i,a);
    if(i===4){
      const inputs=trial(i,a);
      $('#analysisBody').innerHTML=analysisBody(inputs);
    }
    pane.querySelector('[data-act=finish]').disabled=!ready;
    $('#hint').textContent=ready?'':i===4?t('调整假设，再选择你的判断。','Adjust an assumption and choose your view.'):i===0?t('把时间轴滑到未来。','Move the timeline forward.'):i===3?t('试试补贴、环保费、扩产或减税。','Try a rebate, fee, capacity grant or tax relief.'):t('试着改变一个条件。','Try changing one condition.');
    sync();
  }
  function change(k,v){
    const i=index(),a=state.inputs[i];
    if(a[k]!==v&&k!=='stance')state.changed[i]=true;
    a[k]=v;
    if(i===0)state.changed[i]=a.year>0;
    if(i===3)state.changed[i]=a.rebate>0||a.fee>0||a.rollout!==1||a.extra>0||a.relief>0;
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
    if(act==='atelier'&&i===1)return atelier();
    if(act==='close')return close();
    if(act==='back'){
      if(view==='book')return show(previous);
      if(view==='saved')return show('book');
      if(view==='experiment')return show('story');
      if(view==='card')return show('experiment');
      return close();
    }
    if(act==='try'&&(i!==4||unlocked()))show('experiment');
    if(act==='finish'&&!b.disabled&&(i!==4||unlocked())){
      const before=state.cards[i];
      const next={...state.inputs[i]};
      state.cards[i]=next;
      if(i<4&&Object.keys(defaults[i]).some(k=>before?.[k]!==next[k])){
        state.cards[4]=null;
        state.inputs[4].stance=-1;
        state.changed[4]=false;
        if(i===1){
          for(const policy of [state.inputs[3],state.cards[3]])
            if(policy)policy.rebate=Math.min(policy.rebate,next.price-1);
        }
      }
      show('card');
    }
    if(act==='notes')notebook();
    if(act==='missing')go(missing());
    if(act.startsWith('continue')||act.startsWith('redo'))go(n);
    if(act.startsWith('entry')){
      if(!state.cards[n])return go(n);
      record=n;show('saved');
    }
    if(act==='lab'){close();state.guided=false;persist();travel(5,false)}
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
      if(['experiment','story'].includes(last.view))show(index()===4&&!unlocked()?'story':last.view);
      if(last.view==='card'&&state.cards[index()])show('card');
      if(last.view==='end'&&state.cards[4])show('end');
    },open:()=>!!view,experiment:()=>view==='experiment',
    arrive:(guided,end)=>{if(end)show('end');else if(guided)show('story');else close()},
    begin:()=>{if(missing()===-1)show('end');else{state.guided=true;go(missing())}}
  };
}
