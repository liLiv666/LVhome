import * as T from 'three';
import {shuttle} from './shuttle.js';
import {Walker,GUEST_LOOKS,SKINS,lookSvg} from './avatar.js';
import {getLang,t,toggleLang} from './i18n.js';
import {CAREER,LOFT,PANELS,PROFILE} from './content.js?v=portraits2';
import {buildIsland} from './archipelago.js?v=rings3';

const $=s=>document.querySelector(s), V=(...a)=>new T.Vector3(...a);
const canvas=$('#space'), dialog=$('dialog'), params=new URLSearchParams(location.search);
const say=(zh,en)=>getLang()==='zh'?zh:en;
const atlas=[
  ['Guangzhou','广州','2013–2016','南武中学','Nanwu Middle School'],
  ['Oxford','牛津','2016–2021','英国寄宿生活','Headington School'],
  ['Hong Kong','香港','2021–2025','香港大学','HKU · Economics'],
  ['Philadelphia','费城','2025–2026','宾夕法尼亚大学','Penn · IMPA'],
  ['Professional Experience','专业经历','2023–2026','实习与个人研究','Work & research']
];
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.1,240);
scene.fog=new T.FogExp2(0x090c1b,.019);
const sun=new T.DirectionalLight(0xffe1bc,2.65);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:45});
sun.shadow.mapSize.set(1536,1536);
sun.shadow.normalBias=.023;
const rim=new T.DirectionalLight(0x93c9ff,1.75);
rim.position.set(2,5,-8);
scene.add(sun,sun.target,rim,new T.HemisphereLight(0xe0efff,0x957979,1.45));

const islands=atlas.map((_,i)=>buildIsland(i,V(-17*i,-6*i,-24*i)));
for(const {root} of islands)scene.add(root);
const stars=[];
for(let i=0;i<7500;i++)stars.push(Math.random()*260-165,Math.random()*160-85,Math.random()*240-164);
scene.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stars,3)),new T.PointsMaterial({size:.065,color:0xe1edff,fog:false,transparent:true,opacity:.7})));
const moon=new T.Mesh(new T.SphereGeometry(3,48,32),new T.MeshStandardMaterial({color:0x272839,roughness:.99}));
scene.add(moon);
const debris=new T.InstancedMesh(new T.DodecahedronGeometry(),new T.MeshStandardMaterial({color:0x494752}),310);
const temp=new T.Object3D();
for(let i=0;i<310;i++){
  const a=i*2.4,r=7+Math.random()*11;
  temp.position.copy(islands[i%5].root.position).add(V(Math.sin(a)*r,-2-Math.random()*7,Math.cos(a)*r));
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
const collected=new Set(read('rings')||[]);
let near=false,noticeUntil=0;
const heightAt=z=>.79+1.52*T.MathUtils.smoothstep(1.43-z,0,1.68);
function dress(look){
  const pos=player?.object.position.clone()||landing;
  if(player)player.object.removeFromParent();
  const craft=shuttle({...look,skin});
  craft.position.copy(pos);craft.scale.setScalar(.52);
  player=new Walker(craft,4.35);
  islands[current].root.add(craft);
}
function mission(){
  const gates=islands[current].gates;
  const count=gates.filter(g=>collected.has(g.name)).length;
  const action=count===gates.length?say('重玩本岛','Replay'):say('飞向下一环','Fly to ring');
  $('#mission').textContent='◎  '+count+' / '+gates.length+'   ·   '+action;
  $('#near').textContent=near?say('全景','Overview'):say('跟随飞船','Follow');
  for(const gate of gates){
    const done=collected.has(gate.name);
    gate.userData.core.visible=!done;
    gate.userData.tick.visible=done;
    gate.userData.rim.material.opacity=done?.38:1;
    gate.userData.halo.visible=!done;
  }
}
function notify(text){
  $('#notice').textContent=text;noticeUntil=time+2.6;
}
function seek(gate){
  if(flight||collected.has(gate.name))return;
  navigate(gate.position.x,gate.position.z);
}
$('#mission').onclick=()=>{
  if(flight)return;
  const gates=islands[current].gates;
  const target=gates.find(g=>!collected.has(g.name));
  if(target){
    near=false;zoom=1;tilt=.43;angle=.34;mission();
    seek(target);return;
  }
  player.stop();
  player.object.position.copy(landing);
  for(const g of gates)collected.delete(g.name);
  save('rings',[...collected]);mission();
  notify(say('本岛能量环已重置','This island’s rings have reset'));
};
$('#near').onclick=()=>{if(!flight){near=!near;zoom=1;mission()}};

// Keep the approach from the flight rail clear and avoid the tram and trees.
const ringLocations=[
  [[-1.85,4.32],[2.22,4.23],[1.06,-.52]],
  [[-1.49,4.68],[1.75,4.49],[1.41,-.51]],
  [[-.78,2.08],[2.64,3.89],[2.18,-.49]],
  [[-2.08,4.21],[2.02,4.26],[1.66,-.48]],
  [[-1.86,4.33],[2.17,4.18],[1.54,-.46]]
];
// The rings are world-space navigation markers. Draw above opaque scenery
// and face the camera even while the player is orbiting the island.
function marker(geometry,color,opacity=1){
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({
    color,transparent:true,opacity,depthTest:false,depthWrite:false,fog:false
  }));
  mesh.renderOrder=20;
  return mesh;
}
for(const [i,island] of islands.entries()){
  island.gates=ringLocations[i].map(([x,z],j)=>{
    const gate=new T.Group();
    gate.name=i+'-'+j;
    const [gx,gz]=island.nav.clampToFree(x,z);
    gate.position.set(gx,heightAt(gz)+.13,gz);
    const rim=marker(new T.TorusGeometry(.51,.032,8,48),0x75ffff);
    const halo=marker(new T.TorusGeometry(.51,.088,8,48),0x20eeff,.22);
    const core=marker(new T.OctahedronGeometry(.16),0xb1ffff);
    const tick=new T.Group();
    for(const [dx,dy,length,rotation] of [[-.115,-.05,.23,-.78],[.091,.018,.43,.79]]){
      const stroke=marker(new T.PlaneGeometry(length,.065),0xc0ffef,.85);
      stroke.position.set(dx,dy,0);stroke.rotation.z=rotation;tick.add(stroke);
    }
    gate.add(rim,halo,core,tick);
    gate.userData={rim,halo,core,tick,screen:new T.Vector3()};
    island.root.add(gate);return gate;
  });
}
function projectRings(){
  for(const [i,island] of islands.entries()){
    for(const gate of island.gates){
      gate.visible=!flight&&i===current;
      if(!gate.visible)continue;
      gate.quaternion.copy(camera.quaternion);
      const {screen,core}=gate.userData;
      core.rotation.y=time*3;
      gate.getWorldPosition(screen);
      const pxPerUnit=innerHeight*camera.projectionMatrix.elements[5]/(-2*screen.applyMatrix4(camera.matrixWorldInverse).z);
      const radius=T.MathUtils.clamp(.51*pxPerUnit,13,36);
      gate.scale.setScalar(radius/(.51*pxPerUnit));
      gate.userData.hitRadius=Math.max(23,radius+5);
      screen.applyMatrix4(camera.projectionMatrix);
      screen.x=(1+screen.x)*innerWidth/2;
      screen.y=(1-screen.y)*innerHeight/2;
    }
  }
}
function tappedRing(x,y){
  let closest=null,best=Infinity;
  for(const gate of islands[current].gates){
    if(!gate.visible||collected.has(gate.name))continue;
    const {screen,hitRadius}=gate.userData;
    const dist=Math.hypot(x-screen.x,y-screen.y);
    if(dist<hitRadius&&dist<best){closest=gate;best=dist}
  }
  return closest;
}
function drive(dt){
  const {nav,gates}=islands[current];
  const held=(a,b)=>Number(keys.has(a)||keys.has(b));
  const x=held('d','arrowright')-held('a','arrowleft'),z=held('s','arrowdown')-held('w','arrowup');
  const c=Math.cos(angle),s=Math.sin(angle);
  player.speed=gates.every(g=>collected.has(g.name))?6.8:4.35;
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
  for(const gate of gates){
    if(collected.has(gate.name))continue;
    if(Math.hypot(pos.x-gate.position.x,pos.z-gate.position.z)<.58){
      collected.add(gate.name);save('rings',[...collected]);
      notify(gates.every(g=>collected.has(g.name))?say('光环集齐 · 本岛推进器已升级','All rings · Boost activated'):say('获得能量环  +1','Energy ring  +1'));
      mission();
    }
  }
}
dress(GUEST_LOOKS.find(l=>l.id===(params.get('look')||read('look')))||GUEST_LOOKS[1]);
function resize(){
  renderer.setSize(innerWidth,innerHeight,false);
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize',resize);resize();
function job(id){return CAREER[Number(id.slice(3))]}
function title(id){return t(id.startsWith('job')?job(id).org:id==='tram'?{zh:'叮叮车里的两种视角',en:'Two views from the tram'}:(PANELS[id]||LOFT[id]).title)}
function list(items){return '<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>'}
function details(id){
  if(id==='tram')return '<p>'+t(PANELS['hku-table'].body[0].quote)+'</p><p>'+say('在香港，我一边研究经济与市场，一边从艺术史里学习如何看待图像。','In Hong Kong I studied economics and marketing alongside art history, learning how to read images.')+'</p>';
  if(id.startsWith('job')){
    const entry=job(id);
    return '<strong>'+t(entry.role)+'</strong><p>'+entry.period+' · '+t(entry.place)+'</p><p>'+t(entry.story)+'</p>'+list(t(entry.bullets));
  }
  if(LOFT[id])return Object.values(LOFT).map(item=>'<p>'+t(item.text)+'</p>').join('');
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
$('#cv').onclick=()=>{
  const email=PROFILE.emailParts.join('@');
  open('<h2>'+t(PROFILE.name)+'</h2><a href="mailto:'+email+'">'+say('联系我','Email me')+' ↗</a>'+
    ['gz-desk','ox-library','ox-irise','ox-shop','hku-market','hku-image','hk-green','hk-edelman','penn-desk','job0','job1','job2','job3'].map(id=>'<h3>'+title(id)+'</h3>'+details(id)).join(''));
};
function progress(){
  const {stops}=islands[current],d=atlas[current];
  $('#place').textContent=say(d[3],d[4])+'   ·   '+say('已探索 ','Explored ')+stops.filter(s=>visited.has(s.id)).length+' / '+stops.length;
  stops.forEach(s=>s.button.classList.toggle('seen',visited.has(s.id)));
}
function renderUI(){
  mission();
  const d=atlas[current];
  $('h1').textContent=current===4?say(d[1],d[0]):d[0];
  $('h1').classList.toggle('career',current===4);
  $('#date').textContent='━━  '+d[2]+'   /   '+say(d[1], '0'+(current+1)+'   ·   05');
  $('#closet').textContent=say('换装','Outfit');
  $('#cv').textContent=say('履历','Résumé');
  $('#lang').textContent=say('EN','中文');
  $('#guide').textContent=flight?say('沿光轨飞行中','In flight'):say('点地面驾驶 · 拖动环视 · 点金光读故事','Tap to fly · Drag to orbit · Gold lights tell stories');
  $('#next').textContent=current===4?say('返回广州','Guangzhou'):say('飞往'+atlas[current+1][1],atlas[current+1][0]);
  $('#next').textContent+='  ↗';
  $('nav').replaceChildren();
  atlas.forEach(([name,zh,date],i)=>{
    const b=document.createElement('button');
    b.innerHTML='<span>'+date+'</span>'+say(zh,i===4?'Career':name);
    b.classList.toggle('active',i===current);b.onclick=()=>fly(i);$('nav').append(b);
  });
  $('#pins').replaceChildren();
  for(const s of islands[current].stops){
    const b=s.button=document.createElement('button');
    b.title=title(s.id);b.setAttribute('aria-label',b.title);
    b.onclick=()=>discover(s);$('#pins').append(b);
  }
  $('#pins').hidden=!!flight;
  $('#closet').disabled=!!flight;
  $('#tools').hidden=!!flight;
  if(flight)$('#next').textContent=flight.fast?say('加速中  ×2','Boost  ×2'):say('加速  »','Boost  »');
  progress();
}
$('#lang').onclick=()=>{toggleLang();renderUI()};
$('#next').onclick=()=>{
  if(!flight)return fly((current+1)%5);
  flight.fast=!flight.fast;
  renderUI();
};
function discover(stop){
  if(flight)return;
  stop.start=time;visited.add(stop.id);save('visited',[...visited].join(','));progress();
  const p=stop.group.position;
  navigate(p.x,stop.base?-.44:p.z+.8);
  const period={'ox-irise':'2019–2020','ox-shop':'2020–2023','hk-green':'2022','hk-edelman':'2022'}[stop.id]||atlas[current][2];
  open('<small>'+atlas[current][0]+'   /   '+period+'</small><h2>'+title(stop.id)+'</h2>'+details(stop.id));
  if(stop.id==='ox-band')addJazzPreview();
}
// A short original ii–V–I loop, synthesized locally on demand.
function addJazzPreview(){
  const button=document.createElement('button');
  $('article').append(button);
  let audio;
  const reset=()=>{
    audio?.close();audio=null;
    button.textContent=say('▶  试听爵士小样 · 网站配乐','▶  Play jazz sketch · Site soundtrack');
  };
  reset();
  dialog.addEventListener('close',reset,{once:true});
  button.onclick=()=>{
    if(audio)return reset();
    const ctx=audio=new AudioContext();
    ctx.resume();
    button.textContent=say('■  停止播放','■  Stop');
    function note(midi,beat,duration,bass=false){
      const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+.06+beat*.52;
      osc.type=bass?'triangle':'sine';
      osc.frequency.value=440*2**((midi-69)/12);
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(bass?.13:.048,at+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
      osc.connect(gain).connect(ctx.destination);osc.start(at);osc.stop(at+duration);
      return osc;
    }
    const chords=[[53,60,64,69],[53,59,64,68],[52,59,62,67],[52,57,62,67]];
    chords.forEach((chord,bar)=>{
      for(const beat of [.66,2,3.66])chord.forEach((pitch,i)=>note(pitch,bar*4+beat+i*.018,.51));
    });
    [38,41,45,44,43,47,50,49,48,43,40,38,36,40,43,47,48].forEach((pitch,i)=>{
      const osc=note(pitch,i,i===16?1:.47,true);
      if(i===16)osc.onended=()=>{if(audio===ctx)reset()};
    });
  };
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
  const {root,stops}=islands[current];
  const ring=tappedRing(e.clientX,e.clientY);
  if(ring)return seek(ring);
  const hit=ray.intersectObjects(stops.map(s=>s.group),true)[0];
  if(hit)return discover(stops.find(s=>s.group===hit.object.parent));
  const upper=ray.ray.intersectPlane(new T.Plane(V(0,1,0),-root.position.y-1.52),V());
  if(upper&&upper.sub(root.position).length()<6&&upper.z<-.3)return navigate(upper.x,upper.z);
  const p=ray.ray.intersectPlane(new T.Plane(V(0,1,0),-root.position.y),V());
  if(p&&p.sub(root.position).length()<6.2)navigate(p.x,p.z);
};
canvas.onwheel=e=>{zoom=T.MathUtils.clamp(zoom+e.deltaY*.00065,.65,1.38)};
window.onkeydown=e=>{if(!dialog.open)keys.add(e.key.toLowerCase())};
window.onkeyup=e=>keys.delete(e.key.toLowerCase());
window.onblur=()=>keys.clear();

function fly(dest){
  if(flight||dest===current)return;
  player.stop();pressed=null;near=false;
  const step=Math.sign(dest-current);
  const from=islands[current].root.position;
  const points=[player.object.position.clone().add(from)];
  points.push(from.clone().add(V(player.x,3.35,Math.max(2.6,player.z))),from.clone().add(V(-2.8,2.15,4.2)));
  for(let i=current;i!==dest;i+=step){
    const path=rails[step>0?i:i-1].curve.getSpacedPoints(72);
    if(step<0)path.reverse();
    points.push(...path.slice(i===current?0:1));
  }
  // Finish the approach above the scenery. The rail endpoint can be
  // outside the walkable grid or separated from the plaza by buildings.
  const end=islands[dest].root.position;
  points.push(end.clone().add(V(-3.3,2.44,3.46)),end.clone().add(V(-.74,2.05,2.52)),end.clone().add(landing));
  const curve=new T.CatmullRomCurve3(points);
  flight={curve,dest,last:performance.now(),elapsed:0,fast:false,duration:2600+850*Math.abs(dest-current),angle,tilt,zoom};
  scene.attach(player.object);renderUI();
}
function travel(){
  const {curve,duration,dest}=flight;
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
  if(u===1){
    current=dest;flight=null;islands[current].root.add(player.object);
    player.heading=player.object.rotation.y;
    player.object.position.copy(landing);player.face(.22,5);
    params.set('island',current);history.replaceState(null,'','?'+params);renderUI();
  }
}
let flightZoom=1;
function frame(){
  const dt=Math.min(.08,clock.getDelta());time+=dt;
  if(flight)travel();
  else{
    drive(dt);
    focus.copy(islands[current].root.position);
    if(near)focus.addScaledVector(player.object.position,.78);
  }
  $('#notice').hidden=time>noticeUntil;
  if(!flight)flightZoom=1;
  const wide=camera.aspect>1.15;
  const distance=Math.max(23,22/camera.aspect)*zoom*(near?.59:1)*flightZoom;
  scene.fog.density=.018*21/distance;
  const target=focus.clone().add(V(0,near?.36:1.56,0));
  camera.position.setFromSphericalCoords(distance,Math.PI/2-tilt,angle).add(target);
  camera.lookAt(target);
  camera.setViewOffset(innerWidth,innerHeight,wide&&!near?-innerWidth*.102:0,innerHeight*(wide?.028:.065),innerWidth,innerHeight);
  camera.updateMatrixWorld();
  sun.target.position.copy(focus);sun.position.copy(focus).add(V(-6,12,8));
  moon.position.copy(focus).add(V(7,-4,-31));
  islands.forEach(({root},i)=>root.visible=!!flight||i===current||i===current+1);
  rails.forEach(({group},i)=>{
    group.visible=!!flight||i===current||i===current+1||current===4&&i===3;
    group.children.forEach(m=>m.material.color.set(i===current?0xffdfaa:0x92dfff));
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
  projectRings();
  renderer.render(scene,camera);
  requestAnimationFrame(frame);
}
renderUI();frame();
