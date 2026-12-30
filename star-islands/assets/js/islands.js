import {atelier} from './atelier.js';
import {daylight} from './daylight.js';
import {addPreview} from './preview.js';
import {createSurface} from './resolution.js';
import {journey} from './journey.js?v=research2';
import {station} from './stations.js?v=policy2';
import * as T from 'three';
import {shuttle} from './shuttle.js';
import {Walker,GUEST_LOOKS,SKINS,lookSvg} from './avatar.js';
import {getLang,t,toggleLang} from './i18n.js';
import {CAREER,LOFT,PANELS} from './content.js?v=orbit3';
import {buildIsland} from './archipelago.js?v=policy2';
import {buildResearchIsland} from './research-island.js?v=2';

const $=s=>document.querySelector(s), V=(...a)=>new T.Vector3(...a);
const canvas=$('#space'), dialog=$('dialog'), params=new URLSearchParams(location.search);
const say=(zh,en)=>getLang()==='zh'?zh:en;
const atlas=[
  ['Guangzhou','广州','2013–2016','南武中学','Nanwu Middle School'],
  ['Oxford','牛津','2016–2021','英国寄宿生活','Headington School'],
  ['Hong Kong','香港','2021–2025','香港大学','HKU · Economics'],
  ['Philadelphia','费城','2025–2026','宾夕法尼亚大学','Penn · IMPA'],
  ['Professional Experience','专业经历','2023–2026','实习与个人研究','Work & research'],
  ['Investment Lab','投资研究岛','2026–','真实企业 · 持续研究','Real businesses · ongoing research']
];
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
const fitSurface=createSurface(renderer);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.1,240);
scene.fog=new T.Fog(0x090c1b,29,68);
const sun=new T.DirectionalLight(0xffe1bc,2.65);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:45});
sun.shadow.mapSize.set(2048,2048);
sun.shadow.normalBias=.023;
const rim=new T.DirectionalLight(0x93c9ff,1.75);
rim.position.set(2,5,-8);
scene.add(sun,sun.target,rim,new T.HemisphereLight(0xe0efff,0x957979,1.45));

const labIndex=atlas.length-1;
const islands=atlas.map((_,i)=>i===labIndex?buildResearchIsland(V(-17*i,-6*i,-24*i)):buildIsland(i,V(-17*i,-6*i,-24*i)));
for(const {root} of islands)scene.add(root);
const stars=[];
for(let i=0;i<7500;i++)stars.push(Math.random()*260-165,Math.random()*160-85,Math.random()*240-164);
const starfield=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({size:.065,color:0xe1edff,fog:false,transparent:true,opacity:.7}));
scene.add(starfield);
daylight(canvas,scene,sun,starfield.material);
const moon=new T.Mesh(new T.SphereGeometry(3,48,32),new T.MeshStandardMaterial({color:0x272839,roughness:.99}));
scene.add(moon);
const debris=new T.InstancedMesh(new T.DodecahedronGeometry(),new T.MeshStandardMaterial({color:0x494752}),310);
const temp=new T.Object3D();
for(let i=0;i<310;i++){
  const a=i*2.4,r=7+Math.random()*11;
  temp.position.copy(islands[i%atlas.length].root.position).add(V(Math.sin(a)*r,-2-Math.random()*7,Math.cos(a)*r));
  temp.scale.setScalar(.035+Math.random()**3*.34);
  temp.rotation.set(a,a,0);temp.updateMatrix();debris.setMatrixAt(i,temp.matrix);
}
scene.add(debris);

// Each route has two luminous rails and a translucent halo.
const rails=islands.slice(0,-1).map(({root},i)=>{
  const p=root.position,q=islands[i+1].root.position;
  const curve=new T.CatmullRomCurve3([p.clone().add(V(-4.25,.14,3.58)),p.clone().add(V(-12,.5,3)),p.clone().add(V(-16,1,-4)),q.clone().add(V(-5,3,10)),q.clone().add(V(-8,1,5)),q.clone().add(V(-4.25,.14,3.58))]);
  const group=new T.Group();
  for(const [offset,radius,opacity] of [[-.14,.028,1],[.14,.028,1],[0,.018,.9],[0,.21,.14],[0,.32,.055]]){
    const tube=new T.Mesh(new T.TubeGeometry(curve,110,radius,6,false),new T.MeshBasicMaterial({transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
    tube.position.y=offset;group.add(tube);
  }
  scene.add(group);return {curve,group};
});
function read(key){try{return JSON.parse(localStorage.getItem('livy.atlas.'+key))}catch{return null}}
function save(key,value){try{localStorage.setItem('livy.atlas.'+key,JSON.stringify(value))}catch{}}
const visited=new Set((read('visited')||'').split(','));
let current=atlas[+params.get('island')]?+params.get('island'):0;
let player,flight,pressed,angle=.34,tilt=.43,zoom=1,time=0;
const skin=SKINS.find(s=>s===(params.get('skin')||read('skin')))||SKINS[1];
const keys=new Set(),focus=V(),clock=new T.Clock();
const landing=V(.22,.79,2.19);
const stages=islands.slice(0,labIndex).map((island,i)=>station(i,island));
const labMarker=new T.Group();islands[labIndex].root.add(labMarker);stages.push({group:labMarker,update:()=>{}});
let lite=read('lite')===true;
const route=journey({read,save,index:()=>Math.min(current,labIndex-1),travel:fly,
  updateScene:(i,...args)=>stages[i].update(...args),
  resetViews:()=>{visited.clear();save('visited','');progress()}
});
function quality(){
  fitSurface(lite);
  renderer.shadowMap.enabled=!lite;
  debris.visible=!lite;
  $('#lite').textContent=lite?say('画质 · 轻量','Quality · Lite'):say('画质 · 高清','Quality · HD');
  $('#lite').title=lite?say('切换至高清','Switch to HD'):say('切换至轻量模式','Switch to Lite');
  $('#lite').setAttribute('aria-pressed',lite);
}
$('#lite').onclick=()=>{lite=!lite;save('lite',lite);quality()};
$('#near').onclick=()=>{if(!flight){near=!near;zoom=1;renderUI()}};
let near=false;
const heightAt=z=>.79+1.52*T.MathUtils.smoothstep(1.43-z,0,1.68);
function dress(look){
  const pos=player?.object.position.clone()||landing;
  if(player)player.object.removeFromParent();
  const craft=shuttle({...look,skin});
  craft.position.copy(pos);craft.scale.setScalar(.52);
  player=new Walker(craft,4.35);
  islands[current].root.add(craft);
}
function drive(dt){
  const {nav}=islands[current];
  const held=(a,b)=>Number(keys.has(a)||keys.has(b));
  const x=held('d','arrowright')-held('a','arrowleft'),z=held('s','arrowdown')-held('w','arrowup');
  const c=Math.cos(angle),s=Math.sin(angle);
  player.speed=4.35;
  if(x||z){
    player.stop();
    const vx=(x*c+z*s)/Math.hypot(x,z),vz=(z*c-x*s)/Math.hypot(x,z);
    const step=player.speed*dt;
    const pos=player.object.position;
    if(nav.walkable(pos.x+vx*step,pos.z))pos.x+=vx*step;
    if(nav.walkable(pos.x,pos.z+vz*step))pos.z+=vz*step;
    player.turnTowards(Math.atan2(vx,vz),dt);
    player.moving=true;
  }else player.stepPath(dt);
  const pos=player.object.position;
  pos.y=heightAt(pos.z)+.053*Math.sin(time*3);
  player.object.rotation.x=player.moving?.11:0;
  player.object.userData.thrust(time,player.moving?1:.15);
}
dress(GUEST_LOOKS.find(l=>l.id===(params.get('look')||read('look')))||GUEST_LOOKS[1]);
function resize(){
  fitSurface(lite);
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize',resize);resize();
function job(id){return CAREER[Number(id.slice(3))]}
const labTitle=id=>({'lab-archive':say('研究档案','Research archive'),'lab-laopu':say('老铺黄金','Laopu Gold'),'lab-hydrogen':say('海风制氢','Offshore wind-to-hydrogen'),'lab-method':say('研究方法','Research process')})[id];
function title(id){if(id.startsWith('lab-'))return labTitle(id);if(id==='loft-rack')return 'Livy’s Atelier';return t(id.startsWith('job')?job(id).org:id==='tram'?{zh:'叮叮车里的两种视角',en:'Two views from the tram'}:(PANELS[id]||LOFT[id]).title)}
function list(items){return '<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>'}
function details(id){
  if(id.startsWith('lab-')){
    if(id==='lab-hydrogen')return '<p>'+say('从海上风电成本与制氢经济性出发，推导行业空间和产业链公司投资逻辑。','Underwrite offshore wind costs, hydrogen economics and conditional market sizing, then connect the value chain to listed companies.')+'</p><a class="research-link" href="offshore-hydrogen.html">'+say('打开海风制氢互动研究 ↗','Open offshore hydrogen research ↗')+'</a>';
    if(id==='lab-laopu')return '<p>'+say('从商场拓展空间到单店回报、集团盈利与估值，检验投资判断。','Trace retail whitespace, incremental store economics, earnings and valuation in an interactive study.')+'</p><a class="research-link" href="laopu-research.html">'+say('打开老铺黄金互动研究 ↗','Open Laopu Gold research ↗')+'</a>';
    if(id==='lab-method')return '<p>'+say('寻找可验证的问题，拆解驱动因素，反推市场预期，持续追踪反证。','Find a testable question, underwrite the drivers, reverse the market price and update conviction as evidence evolves.')+'</p><a class="research-link" href="research.html#library">'+say('浏览研究档案 ↗','Browse the research archive ↗')+'</a>';
    return '<p>'+say('真实企业的公开资料研究档案：从想法到可以检验的投资判断。后续研究会陆续收入。','A growing archive of research on real businesses, from initial questions to testable investment theses.')+'</p><a class="research-link" href="research.html">'+say('进入研究档案 ↗','Enter the research archive ↗')+'</a>';
  }
  if(id==='tram')return '<p>'+t(PANELS['hku-table'].body[0].quote)+'</p><p>'+say('在香港，我一边研究经济与市场，一边从艺术史里学习如何看待图像。','In Hong Kong I studied economics and marketing alongside art history, learning how to read images.')+'</p>';
  if(id.startsWith('job')){
    const entry=job(id);
    const featured=id==='job3'?'<div style="margin:16px 0;padding:14px;border:1px solid #c6a76c70;border-radius:12px;background:#08203155"><small>'+say('精选研究项目','FEATURED RESEARCH')+'</small><h3 style="margin:6px 0">'+say('老铺黄金 · 从工艺到现金流','Laopu Gold · From craft to cash flow')+'</h3><p>'+say('可交互商场筛选、单店经济模型、估值情景及投资日志。','Interactive whitespace screen, unit economics, valuation scenarios and investment journal.')+'</p><a style="font:600 14px Inter,system-ui,sans-serif;display:inline-block;text-decoration:underline" href="research.html">'+say('探索第六岛研究档案 ↗','Explore the Investment Lab ↗')+'</a></div>':'';
    return '<strong>'+t(entry.role)+'</strong><p>'+entry.period+' · '+t(entry.place)+'</p><p>'+t(entry.story)+'</p>'+featured+list(t(entry.bullets));
  }

  return PANELS[id==='tram'?'hku-table':id].body.map(block=>{
    const [type,value]=Object.entries(block)[0],text=t(value);
    if(type==='list')return list(text);
    const tag=type==='meta'?'strong':type==='h'?'h3':'p';
    return '<'+tag+'>'+text+'</'+tag+'>';
  }).join('');
}
function open(content){
  $('article').innerHTML=content;dialog.showModal();dialog.scrollTop=0;keys.clear();
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#closet').onclick=()=>{
  if(flight)return;
  open('<h2>'+say('换装','Wardrobe')+'</h2>'+GUEST_LOOKS.map(l=>'<button>'+lookSvg({...l,skin})+t(l.label)+'</button>').join(''));
  document.querySelectorAll('article button').forEach((b,i)=>b.onclick=()=>{
    const look=GUEST_LOOKS[i];dress(look);save('look',look.id);
    params.set('look',look.id);history.replaceState(null,'','?'+params);dialog.close();
  });
};
function progress(){
  const {stops}=islands[current],d=atlas[current];
  $('#place').textContent=say(d[3],d[4])+'   ·   '+say('已探索 ','Explored ')+stops.filter(s=>visited.has(s.id)).length+' / '+stops.length;
  stops.forEach(s=>s.button.classList.toggle('seen',visited.has(s.id)));
}
function renderUI(){
  quality();
  if(current!==labIndex)route.paint();
  else {$('#journal').hidden=true;$('#ticker').hidden=true;document.body.classList.remove('reading')}
  $('#near').textContent=near?say('全景','Overview'):say('跟随飞船','Follow');
  const d=atlas[current];
  $('h1').textContent=current>=4?say(d[1],d[0]):d[0];
  $('h1').classList.toggle('career',current>=4);
  document.body.classList.toggle('lab-island',current===labIndex);
  const entry=$('#lab-entry');
  if(entry){entry.hidden=current!==labIndex||!!flight;entry.textContent=say('打开研究档案 ↗','Open research archive ↗')}
  $('#date').textContent='━━  '+d[2]+'   /   '+say(d[1], '0'+(current+1)+'   ·   0'+atlas.length);
  $('#closet').textContent=say('换装','Outfit');
  $('#cv').textContent=say('简历','Résumé');
  $('#lang').textContent=say('EN','中文');
  $('#guide').textContent=flight?say('沿光轨飞行中','In flight'):current===labIndex?say('点地面驾驶 · 拖动环视 · 点蓝光看研究','Tap to fly · Drag to orbit · Blue lights open research'):say('点地面驾驶 · 拖动环视 · 点金光读故事','Tap to fly · Drag to orbit · Gold lights tell stories');
  $('#next').textContent=current===labIndex?say('返回广州','Guangzhou'):say('飞往'+atlas[current+1][1],atlas[current+1][0]);
  $('#next').textContent+='  ↗';
  $('nav').replaceChildren();
  atlas.forEach(([name,zh,date],i)=>{
    const b=document.createElement('button');
    b.innerHTML='<span>'+date+'</span>'+say(i===labIndex?'研究':zh,i===4?'Career':i===labIndex?'Research':name);
    b.classList.toggle('active',i===current);b.onclick=()=>fly(i);$('nav').append(b);
  });
  $('#pins').replaceChildren();
  for(const s of islands[current].stops){
    const b=s.button=document.createElement('button');
    if(s.id==='loft-rack')b.className='dressPin';
    b.title=title(s.id);b.setAttribute('aria-label',b.title);
    b.onclick=()=>discover(s);$('#pins').append(b);
  }
  $('#pins').hidden=!!flight;
  $('#book').disabled=!!flight;
  $('#book').hidden=current===labIndex;
  $('#mission').hidden=current===labIndex;
  $('#beacon').hidden=current===labIndex||!!flight||route.open();
  $('#closet').disabled=!!flight;
  $('#tools').hidden=!!flight;
  if(flight)$('#next').textContent=flight.fast?say('加速中  ×2','Boost  ×2'):say('加速  »','Boost  »');
  progress();
}
$('#lang').onclick=()=>{toggleLang();renderUI()};
$('#next').onclick=()=>{
  if(!flight)return fly((current+1)%atlas.length);
  flight.fast=!flight.fast;
  renderUI();
};
function discover(stop){
  if(flight)return;
  stop.start=time;visited.add(stop.id);save('visited',[...visited].join(','));progress();
  const p=stop.group.position;
  navigate(p.x,stop.base?-.44:p.z+.8);
  if(stop.id==='loft-rack'){keys.clear();return atelier()}
  const period={'ox-irise':'2019–2020','ox-shop':'2020–2023','hk-green':'2022','hk-edelman':'2022'}[stop.id]||atlas[current][2];
  open('<small>'+atlas[current][0]+'   /   '+period+'</small><h2>'+title(stop.id)+'</h2>'+details(stop.id));
  if(stop.id==='ox-band')addPreview($('article'),dialog,say);
}
function navigate(x,z){
  const nav=islands[current].nav;
  player.walk(nav.findPath(player.x,player.z,x,z),()=>player.face(x,z));
}
const ray=new T.Raycaster();
canvas.onpointerdown=e=>{
  if(flight||pressed)return;
  canvas.setPointerCapture(e.pointerId);
  pressed={id:e.pointerId,x:e.clientX,y:e.clientY,angle,tilt};
};
canvas.onpointermove=e=>{
  if(!pressed||pressed.id!==e.pointerId)return;
  const dx=e.clientX-pressed.x,dy=e.clientY-pressed.y;
  if(Math.hypot(dx,dy)>5)pressed.drag=true;
  if(!pressed.drag)return;
  angle=pressed.angle-dx*.007;tilt=T.MathUtils.clamp(pressed.tilt+dy*.005,.14,1.22);
};
canvas.onpointercancel=()=>pressed=null;
canvas.onpointerup=e=>{
  if(!pressed||pressed.id!==e.pointerId)return;
  const {drag}=pressed;pressed=null;if(drag||flight)return;
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);
  camera.updateMatrixWorld();
  const {root,stops}=islands[current];
  const target=ray.intersectObject(stages[current].group,true)[0];
  if(target){
    if(!route.open()||route.experiment())route.interact(route.experiment()?target.object.userData.shop:undefined);
    return;
  }
  if(route.open())return;
  const hit=ray.intersectObjects(stops.map(s=>s.group),true)[0];
  if(hit)return discover(stops.find(s=>s.group===hit.object.parent));
  const upper=ray.ray.intersectPlane(new T.Plane(V(0,1,0),-root.position.y-1.52),V());
  if(upper&&upper.sub(root.position).length()<6&&upper.z<-.3)return navigate(upper.x,upper.z);
  const p=ray.ray.intersectPlane(new T.Plane(V(0,1,0),-root.position.y),V());
  if(p&&p.sub(root.position).length()<6.2)navigate(p.x,p.z);
};
canvas.onwheel=e=>{zoom=T.MathUtils.clamp(zoom+e.deltaY*.00065,.65,1.38)};
window.onkeydown=e=>{
  if(document.querySelector('dialog[open]'))return;
  if(route.open()){if(e.key==='Escape')route.close();return}
  keys.add(e.key.toLowerCase());
};
window.onkeyup=e=>keys.delete(e.key.toLowerCase());
window.onblur=()=>keys.clear();

let returnTrail;
function fly(dest,chapter=false,ending=false){
  if(flight||dest===current)return;
  if(current!==labIndex)route.close();keys.clear();player.stop();pressed=null;near=false;
  const step=Math.sign(dest-current);
  const from=islands[current].root.position;
  const points=[player.object.position.clone().add(from)];
  points.push(from.clone().add(V(player.x,3.35,Math.max(2.6,player.z))),from.clone().add(V(-2.8,2.15,4.2)));
  if(ending){
    const home=islands[0].root.position;
    const link=new T.CatmullRomCurve3([from.clone().add(V(-4,1,4)),from.clone().add(V(-15,7,15)),V(-58,7,-21),V(-19,6,12),home.clone().add(V(-4,1,4))]);
    points.push(...link.getSpacedPoints(200));
    returnTrail=new T.Mesh(new T.TubeGeometry(link,240,.115,8,false),new T.MeshBasicMaterial({color:0xffdb90,transparent:true,opacity:.94}));
    scene.add(returnTrail);
  }else for(let i=current;i!==dest;i+=step){
    const path=rails[step>0?i:i-1].curve.getSpacedPoints(72);
    if(step<0)path.reverse();
    points.push(...path.slice(i===current?0:1));
  }
  // Finish the approach above the scenery. The rail endpoint can be
  // outside the walkable grid or separated from the plaza by buildings.
  const end=islands[dest].root.position;
  points.push(end.clone().add(V(-3.3,2.44,3.46)),end.clone().add(V(-.74,2.05,2.52)),end.clone().add(landing));
  const curve=new T.CatmullRomCurve3(points);
  flight={curve,dest,chapter,ending,last:performance.now(),elapsed:0,fast:false,duration:2600+850*Math.abs(dest-current),angle,tilt,zoom};
  scene.attach(player.object);renderUI();
}
function travel(){
  const {curve,duration,dest,chapter,ending}=flight;
  const now=performance.now();
  flight.elapsed+=(now-flight.last)*(flight.fast?2:1);
  flight.last=now;
  const u=Math.min(1,flight.elapsed/duration),p=u*u*(3-2*u);
  flightZoom=1-.47*Math.sin(Math.PI*p);
  const tangent=curve.getTangentAt(p);
  player.object.rotation.z=.19*Math.sin(p*Math.PI*4);
  player.object.rotation.x=-.22*tangent.y;
  player.object.position.copy(curve.getPointAt(p));player.object.userData.thrust(time,flight.fast?2:1);player.object.position.y+=.57*Math.min(1,p*12,(1-p)*12)+.35*Math.sin(Math.PI*p);
  player.object.rotation.y=Math.atan2(tangent.x,tangent.z);
  angle=T.MathUtils.lerp(flight.angle,.34,p);tilt=T.MathUtils.lerp(flight.tilt,.43,p);zoom=T.MathUtils.lerp(flight.zoom,1,p);
  const origin=islands[current].root.position,end=islands[dest].root.position;
  focus.lerpVectors(origin,end,p).lerp(player.object.position,.94*Math.sin(Math.PI*p));
  if(ending){
    focus.copy(player.object.position).lerp(origin,(1-p)**18).lerp(end,p**18);
    flightZoom=1+1.45*Math.sin(Math.PI*p);
    returnTrail.geometry.setDrawRange(0,Math.ceil(p*240)*48);
  }
  if(u===1){
    if(returnTrail){
      scene.remove(returnTrail);returnTrail.geometry.dispose();returnTrail.material.dispose();returnTrail=null;
    }
    current=dest;flight=null;islands[current].root.add(player.object);
    player.heading=player.object.rotation.y;
    player.object.position.copy(landing);player.face(.22,5);
    params.set('island',current);history.replaceState(null,'','?'+params);renderUI();
    if(current!==labIndex)route.arrive(chapter,ending);
  }
}
let flightZoom=1,inspect=0,detail=0,lastFrame=0;
function frame(ms){
  if(lite&&ms-lastFrame<32){requestAnimationFrame(frame);return}
  lastFrame=ms;
  const dt=Math.min(.08,clock.getDelta());time+=dt;
  if(flight)travel();
  else{
    drive(dt);
    focus.copy(islands[current].root.position);
    if(near)focus.addScaledVector(player.object.position,.78);
  }

  if(!flight)flightZoom=1;
  const wide=camera.aspect>1.15;
  const compact=matchMedia('(max-width:850px) and (orientation:portrait)').matches;
  inspect=T.MathUtils.damp(inspect,route.open()?1:0,7,dt);
  if(route.open()){near=false;keys.clear()}
  detail=T.MathUtils.damp(detail,route.experiment()?1:0,7,dt);
  if(route.open()&&!pressed){
    tilt=T.MathUtils.damp(tilt,.43,5,dt);
    angle=T.MathUtils.damp(angle,.18,5,dt);
    zoom=T.MathUtils.damp(zoom,1,5,dt);
  }
  const normal=Math.max(24.5,22/camera.aspect)*zoom*(near?.59:1)*flightZoom;
  const distance=T.MathUtils.lerp(normal,T.MathUtils.lerp(Math.max(26,23/camera.aspect),Math.max(14,13/camera.aspect),detail),inspect);
  // Preserve local contrast on the active island, soften only the background.
  scene.fog.near=distance+5;
  scene.fog.far=distance+47;
  const target=focus.clone().add(V(0,near?.36:1.56,0));
  target.addScaledVector(V(0,-.34,5.1),detail);
  camera.position.setFromSphericalCoords(distance,Math.PI/2-tilt,angle).add(target);
  camera.lookAt(target);
  const offsetX=T.MathUtils.lerp(wide&&!near?-.102:0,compact?0:-.195,inspect);
  const offsetY=T.MathUtils.lerp(wide?.028:.065,compact?.24:0,inspect);
  camera.setViewOffset(innerWidth,innerHeight,innerWidth*offsetX,innerHeight*offsetY,innerWidth,innerHeight);
  camera.updateMatrixWorld();
  sun.target.position.copy(focus);sun.position.copy(focus).add(V(-6,12,8));
  moon.position.copy(focus).add(V(7,-4,-31));
  islands.forEach(({root},i)=>root.visible=!!flight||i===current||(!lite&&i===current+1));
  rails.forEach(({group},i)=>{
    group.visible=!!flight||i===current||i===current+1||current>=4&&i===current-1;
    group.children.forEach(m=>m.material.color.set(i===current&&i<labIndex-1?0xffdfaa:0x92dfff));
  });
  for(const stop of islands[current].stops){
    const k=(time-stop.start)/.95;
    if(stop.id==='tram')stop.group.position.x=-1.9+(k<1?2.25*Math.sin(k*Math.PI):0);
    if(stop.id==='loft-rack')stop.group.rotation.y=k<1?Math.PI*2*k:0;
    stop.group.position.y=stop.base+(k<1?.23*Math.sin(k*Math.PI):0);
    if(stop.id!=='loft-rack')stop.group.rotation.y=k<1?.1*Math.sin(k*2*Math.PI):0;
    const p=stop.group.localToWorld(V(0,stop.y,0)).project(camera);
    stop.button.hidden=p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>.95;
    stop.button.style.left=(1+p.x)*innerWidth/2+'px';
    stop.button.style.top=(1-p.y)*innerHeight/2+'px';
  }
  const marker=stages[current].group.localToWorld(V(0,.25,.95)).project(camera);
  const beacon=$('#beacon');
  beacon.style.left=T.MathUtils.clamp((1+marker.x)*innerWidth/2,74,innerWidth-74)+'px';
  beacon.style.top=T.MathUtils.clamp((1-marker.y)*innerHeight/2,120,innerHeight-(innerWidth<760?142:109))+'px';
  renderer.render(scene,camera);
  requestAnimationFrame(frame);
}
const guided=params.has('guided'),resume=params.has('resume');
params.delete('guided');params.delete('resume');
if(guided||resume)history.replaceState(null,'','?'+params);
renderUI();
if(resume)location.replace('resume.html');
else if(guided&&current!==labIndex)route.begin();
else if(current!==labIndex&&performance.getEntriesByType('navigation')[0]?.type==='reload')route.restore();
requestAnimationFrame(frame);
