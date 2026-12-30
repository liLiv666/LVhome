const assert=require('node:assert/strict');
const type=process.argv[2]||'chromium', engine=require('playwright')[type];
(async()=>{
 const b=await engine.launch(type==='webkit'?{}:{channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage(process.argv[3]==="desktop"?{hasTouch:true}:{hasTouch:true,isMobile:true,locale:'zh-CN',viewport:{width:390,height:844},deviceScaleFactor:2});
 p.setDefaultTimeout(18000);
 p.on('pageerror',err=>console.log(err.message));
 p.on('response',r=>{if(r.url().includes('m4a'))console.log('audio',r.status(),r.headers()['content-type'])});
 const home=process.env.BASE||'http://localhost:8080/';
 await p.goto(home+'islands.html?island=1&v=thesis');
 await p.locator('#pins button').nth(2).tap();
 const audio=p.locator('audio'),play=p.locator('article button');
 await audio.waitFor();
 assert(await audio.evaluate(a=>a.paused&&a.currentTime===0&&!a.autoplay));
 await play.tap();await p.waitForFunction(()=>document.querySelector('audio').currentTime>.23);
 await play.tap();const at=await audio.evaluate(a=>a.currentTime);
 await p.waitForTimeout(420);
 assert(await audio.evaluate((a,at)=>a.paused&&Math.abs(a.currentTime-at)<.08,at));
 await play.tap();await p.waitForFunction(at=>document.querySelector('audio').currentTime>at+.23,at);
 await p.tap('#close');await p.waitForFunction(()=>document.querySelector('audio').paused);assert(await audio.evaluate(a=>a.paused));
 console.log(type,'play / pause / resume / close ok');
 }finally{await b.close()}
})()
