const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 for(const width of [390,1280]){
 const p=await b.newPage({locale:'en-US',timezoneId:'Asia/Shanghai',viewport:{width,height:width===390?844:800},hasTouch:width===390});
 p.setDefaultTimeout(20000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base=process.env.BASE||'http://127.0.0.1:8127/star-islands/';
 await p.clock.setFixedTime(new Date('2026-06-21T06:30:00+08:00'));
 await p.goto(base+'?v=orbit3');
 await p.getByText(/shopper’s instinct/).waitFor();
 const colors=new Set();
 for(const time of ['06:30','12:00','18:30','23:00']){
 await p.clock.setFixedTime(new Date('2026-06-21T'+time+':00+08:00'));
 colors.add(await p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'));return document.querySelector('canvas').style.background}));
 }
 assert.equal(colors.size,4);
 await p.click('#lang');await p.getByText(/消费者的直觉/).waitFor();
 await p.click('#lang');
 await p.goto(base+'islands.html?island=0&v=orbit3');
 await p.getByTitle('What makes a great business?').click();
 await p.locator('dialog').getByText(/worthwhile investment/).waitFor();
 assert.ok(colors.has(await p.locator('canvas').evaluate(c=>c.style.background)));
 await p.click('#close');await p.click('#lang');
 await p.getByTitle('从喜欢一个品牌，到看懂一家企业').click();
 await p.locator('dialog').getByText(/一笔值得做的投资/).waitFor();
 assert.deepEqual(errors,[]);console.log(width,'ok');await p.close();
 }
 }finally{await b.close()}
})();
