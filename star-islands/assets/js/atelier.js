import {getLang} from './i18n.js';

const works=[
 ['花形与线条','Floral contours'],['双人插画','Double portrait'],['重复与叠印','Repeat and overlay'],['粉色拼贴','Pink collage'],
 ['雕塑立裁习作','Sculptural Draping Study'],['蝶饰、金线与渐变褶裥','Butterfly, gold thread and graduated pleats'],
 ['粉色纤维与珠饰拼接','Rose fibres and beadwork'],['薄纱袖上的蓝黄刺绣','Blue and yellow embroidery on sheer sleeves'],
 ['绯红裙摆与层叠荷叶边','Crimson drape and layered ruffles'],
 ['编织头饰与红绳','Woven headpiece and red cords'],['黑色廓形与垂坠珠链','Black silhouette and beaded chains'],
 ['印花面罩与宽袖','Printed veil and wide sleeves'],['坐姿与印花长袜','Seated pose in printed tights'],
 ['光影下的流苏','Fringe in shadow'],['红光下的头饰','Headpiece in red light']
];
export function atelier(){
 const zh=getLang()==='zh', t=(cn,en)=>zh?cn:en;
 const room=document.createElement('dialog');
 room.id='atelier';room.setAttribute('aria-label','Livy’s Atelier');
 const name=i=>works[i][+!zh],src=i=>'assets/atelier/'+i+'.webp';
 const piece=i=>`<button class="piece" data-piece="${i}"><img loading="${i===0?'eager':'lazy'}" src="${src(i)}" alt="${name(i)}"><span>${i===4?'Sculptural Draping Study':(i<4?'P':i<9?'G':'E')+String(i<4?i+1:i<9?i-4:i-8).padStart(2,'0')+'　'+name(i)} <i>＋</i></span></button>`;
 const titles=['Concept & Experiment','Garment Archive','Fashion Editorial'];
 const heading=i=>`<h2 id="zone${i}"><em>0${i+1}</em> ${titles[i]}</h2>`;
 room.innerHTML=`<div class="bar"><button data-exit>← ${t('返回牛津','Oxford')}</button>${titles.map((v,i)=>`<button data-zone="${i}">0${i+1} ${[t('概念','Concept'),t('成衣','Archive'),t('摄影','Editorial')][i]}</button>`).join('')}</div>
 <div class="wall"><h1>Livy’s <i>Atelier</i></h1>
 <p>${t('我喜欢观察品牌，也试着亲手做衣服。把设计做成衣服时，我开始想，谁会穿它，又愿意为它付多少钱？','I loved watching brands grow, so I tried making clothes myself. Seeing a design take shape made me wonder who would wear the piece and what they would pay for it.')}</p>
 ${heading(0)}<div class="studies">${[0,1,2,3,4].map(piece).join('')}</div>
 ${heading(1)}<p>${t('点选藏品，再轻点面料放大细节。','Select a garment, then tap the fabric to inspect the details.')}</p>
 <div class="collection">${[5,6,7,8].map(piece).join('')}</div></div>
 <div class="wall dark">${heading(2)}<div class="covers">${piece(9)+piece(10)}</div>
 <div class="arrows">${t('左右滑动浏览','Swipe to browse')} <button data-step="-1" aria-label="${t('上一张','Previous')}">←</button><button data-step="1" aria-label="${t('下一张','Next')}">→</button></div>
 <div class="strip">${[11,12,13,14].map(piece).join('')}</div>
 <button data-exit>← ${t('返回牛津','Back to Oxford')}</button></div>`;
 document.body.append(room);
 room.onclose=()=>room.remove();
 room.onclick=e=>{
   const btn=e.target.closest('button');if(!btn)return;
   const d=btn.dataset;
   if('exit' in d)return room.close();
   if('zone' in d)return room.querySelector('#zone'+d.zone).scrollIntoView();
   if('step' in d){
     const strip=room.querySelector('.strip');
     strip.scrollBy({left:d.step*(strip.firstChild.offsetWidth+20),behavior:'smooth'});return;
   }
   if('piece' in d)inspect(+d.piece);
 };
 room.showModal();room.scrollTop=0;
 function inspect(i){
   const viewer=document.createElement('dialog');
   viewer.id='detailView';viewer.setAttribute('aria-label',t('作品细节','Detail view'));
   viewer.innerHTML=`<div class="tools"><button data-back>← ${t('展厅','Atelier')}</button><button data-zoom></button><button data-prev aria-label="${t('上一件','Previous')}">←</button><button data-next aria-label="${t('下一件','Next')}">→</button></div><div class="pan"><img draggable="false"></div><div class="caption" aria-live="polite"></div>`;
   room.append(viewer);
   const pan=viewer.querySelector('.pan'),pic=pan.firstChild,zoom=viewer.querySelector('[data-zoom]');
   function scale(big,x=.5,y=.5){
     pic.classList.toggle('large',big);
     zoom.textContent=big?t('全图','Fit'):t('放大','Zoom +');
     pan.scrollLeft=x*pan.scrollWidth-pan.clientWidth/2;
     pan.scrollTop=y*pan.scrollHeight-pan.clientHeight/2;
   }
   function show(j){
     i=(j+works.length)%works.length;pic.src=src(i);pic.alt=name(i);scale(false);
     viewer.lastChild.textContent=(i+1)+' / 15　'+(i===4?'Sculptural Draping Study':name(i));
   }
   let drag;
   pic.onpointerdown=e=>{
     if(!pic.classList.contains('large')||e.pointerType!=='mouse')return;
     pic.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,pan.scrollLeft,pan.scrollTop];
   };
   pic.onpointermove=e=>{if(drag&&e.buttons){pan.scrollLeft=drag[2]+drag[0]-e.clientX;pan.scrollTop=drag[3]+drag[1]-e.clientY}};
   pic.onclick=e=>{
     const moved=drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>4;drag=null;
     if(!moved)scale(!pic.classList.contains('large'),e.offsetX/pic.width,e.offsetY/pic.height);
   };
   zoom.onclick=()=>scale(!pic.classList.contains('large'));
   viewer.querySelector('[data-back]').onclick=()=>viewer.close();
   viewer.querySelector('[data-prev]').onclick=()=>show(i-1);
   viewer.querySelector('[data-next]').onclick=()=>show(i+1);
   viewer.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(i+(e.key==='ArrowLeft'?-1:1))}};
   viewer.onclose=()=>viewer.remove();
   viewer.showModal();show(i);
 }
}
