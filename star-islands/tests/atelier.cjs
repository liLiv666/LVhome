const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{for(const width of [390,1280]){
 const p=await b.newPage({locale:width===390?'zh-CN':'en-US',viewport:{width,height:844},hasTouch:width===390});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(18000);
 const tap=s=>width===390?p.tap(s):p.click(s);
 await p.goto((process.env.BASE||'http://127.0.0.1:8127/star-islands/')+'islands.html?island=1&v=atelier1');
 await tap('.dressPin');await p.waitForSelector('#atelier');
 assert.equal(await p.locator('.piece').count(),15);
 await p.evaluate(()=>Promise.all([...document.querySelectorAll('.piece img')].map(i=>{i.loading='eager';return i.decode()})));
 await p.screenshot({path:'/tmp/gallery'+width+'.png'});
 assert(await p.locator('#atelier').evaluate(e=>e.scrollWidth===e.clientWidth));
 await tap('[data-zone="1"]');await tap('[data-piece="5"]');await tap('[data-zoom]');await p.waitForSelector('.large');
 await tap('[data-next]');await tap('[data-back]');await tap('[data-zone="2"]');await tap('[data-step="1"]');
 await p.waitForFunction(()=>document.querySelector('.strip').scrollLeft>0);
 await tap('.bar [data-exit]');await tap('#beacon');await tap('[data-act=atelier]');await tap('.bar [data-exit]');
 assert(await p.locator('[data-act=try]').isVisible());assert.deepEqual(errors,[]);console.log(width,'ok');await p.close();
 }}finally{await b.close()}
})();
