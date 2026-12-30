const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newContext({locale:'zh-CN',viewport:{width:1280,height:820}});
 const {defaults,dossier}=await import('../assets/js/models.js');
 const base=process.env.BASE||'http://127.0.0.1:8127/star-islands/';
 for(const price of [55,42,20]){
 const cards=structuredClone(defaults);
 cards[1].price=price;
 Object.assign(cards[4],price===55?{stance:1}:{stance:2,growth:-5,margin:5,multiple:7});
 const r=dossier(cards)[4].cases[1].upside;
 const ctx=await p.newPage();
 await ctx.addInitScript(cards=>localStorage.setItem('livy.atlas.journey-v2',JSON.stringify({cards,inputs:cards,changed:cards.map(()=>true),last:{island:4,view:'card'}})),cards);
 await ctx.goto(base+'islands.html?island=4&v=verdict1');
 await ctx.click('#book');await ctx.click('[data-act=entry4]');
 const result=await ctx.locator('.outcome').innerText({timeout:18000});
 console.log(price,r,result);
 assert(result.includes(r===null?'暂无法估值':r<0?'存在亏损风险':'有上涨空间'));
 assert(!await ctx.locator('.scenarios').isVisible());
 await ctx.click('.breakdown>summary');assert(await ctx.locator('.scenarios').isVisible());
 await ctx.close();
 }
 }finally{await b.close()}
})();
