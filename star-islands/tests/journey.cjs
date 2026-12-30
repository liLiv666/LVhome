const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const touch=process.argv[2]==='m',tag=touch?'m':'d';
const p=await b.newPage({locale:touch?'en-US':'zh-CN',hasTouch:touch,viewport:touch?{width:390,height:844}:{width:1200,height:780}});
let errors=[];
p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.setDefaultTimeout(17000);
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))});
const base=process.env.BASE||'http://localhost:8080/';
const shot=async n=>{await p.waitForTimeout(950);await p.screenshot({path:'/tmp/story'+tag+n+'.png'})};
const tap=async sel=>touch?p.tap(sel):p.click(sel);
const act=s=>tap('[data-act="'+s+'"]');
const input=async key=>{
 const el=p.locator('input[data-key='+key+']');
 await el.scrollIntoViewIfNeeded();await p.waitForTimeout(350);
 const {x,y,width,height}=await el.boundingBox();
 if(touch)await p.touchscreen.tap(x+width*.72,y+height/2);else await p.mouse.click(x+width*.72,y+height/2);
};
try{
await p.goto(base+'islands.html?island=4&v=verdict1');
await tap('#beacon');await p.waitForSelector('[data-act=missing]');console.log('locked');
const [cv]=await Promise.all([p.waitForEvent('popup'),tap('#cv')]);
await cv.waitForSelector('a[href^="mailto"]');
assert.equal(await cv.getByText('LinkedIn').getAttribute('href'),'https://www.linkedin.com/in/livy-li-qiyuan/');
assert.equal(await cv.locator('li').count(),19);
assert.equal(await cv.locator('section').count(),5);
assert.equal(await cv.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
await cv.screenshot({path:'/tmp/cv'+tag+'.png'});
await cv.close();
await act('close');await tap('#lite');await tap('#mission');
for(let i=0;i<5;i++){
 await p.waitForSelector('[data-act=try]');console.log('arrived',i,await p.locator('#journal h2').innerText());
 if(i===0)await shot('story');
 await act('try');await p.waitForSelector('#results');
 if(i===2) { await tap('[data-key=rules][data-value="1"]');await p.reload();await p.waitForSelector('[data-act=finish]');assert.equal(await p.locator('[data-key=rules][data-value="1"]').getAttribute('aria-pressed'),'true'); }

 if(i!==2)assert(await p.locator('[data-act=finish]').isDisabled());
 const before=await p.locator('#results').innerText();
 if(i===0)await tap('[data-key=brand][data-value="1"]');
 if(i===2)await tap('[data-key=strategy][data-value="1"]');
 if(i===3){await input('fee');await input('extra');await input('relief');assert.equal(await p.locator('[data-act=redo1],[data-act=redo2]').count(),2)}
 for(const key of [['year'],['price','demand','capacity'],['tax'],['rebate','share'],['growth','margin','multiple','risk']][i])await input(key);
 assert.notEqual(await p.locator('#results').innerText(),before);
 assert.match(await p.locator('#brand').innerText(),/Nami/);
 if(i===4)await tap('[data-key=stance][data-value="1"]');
 await shot(i);
 assert.equal(await p.locator('#journal').evaluate(n=>n.scrollWidth===n.clientWidth),true);
 await act('finish');console.log('card',await p.locator('#book').innerText());
 if(i===1){
  await tap('#lang');await tap('#book');await p.waitForSelector('[data-act=entry1]');await act('back');
  await p.reload();await p.waitForSelector('[data-act=continue2]');await act('continue2');
 }else if(i<4)await act('continue'+(i+1));
}
assert.match(await p.locator('#journal').innerText(),/Nami · Investment Thesis/);
assert.equal(await p.locator('.dossier p').count(),4);
assert.equal(await p.locator('.scenarios i').count(),3);
assert(await p.locator('.verdict .choice').isVisible());
assert(!await p.locator('.scenarios').isVisible());
await tap('.breakdown>summary');assert(await p.locator('.scenarios').isVisible());
await tap('.breakdown>summary');
await act('home');await p.waitForSelector('[data-act=notes]');await shot('end');
assert.match(await p.locator('#journal').innerText(),/what is worth investing in|什么值得投资/);
await act('notes');await act('entry4');await act('back');await act('reset');await act('erase');
assert.match(await p.locator('#book').innerText(),/0\/5/);assert.deepEqual(errors,[]);console.log('reset ok');
} catch(e){console.log(e.message.slice(0,600));await shot('error');process.exitCode=1}
finally{await b.close()}
})()
