import {daylight} from './daylight.js';
import {createSurface} from './resolution.js';
import * as T from 'three';
import {shuttle} from './shuttle.js';
import {GUEST_LOOKS,SKINS,lookSvg} from './avatar.js';
import {getLang,t,toggleLang} from './i18n.js';
const $=s=>document.querySelector(s),say=(zh,en)=>getLang()==='zh'?zh:en;
const renderer=new T.WebGLRenderer({canvas:$('#space'),antialias:true,alpha:true});
const fitSurface=createSurface(renderer);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.03,500);
const key=new T.DirectionalLight(0xffeed0,3.1),rim=new T.DirectionalLight(0x76daff,3.6);
key.position.set(6,6,2);rim.position.set(-5,3,-4);
scene.add(key,rim,new T.HemisphereLight(0xd7ecff,0x526fa6,1.65));
const points=[];
for(let i=0;i<10000;i++)points.push((Math.random()-.5)*280,Math.random()*160-50,-Math.random()*150);
const starfield=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),new T.PointsMaterial({size:.105,color:0xcfe8ff}));
scene.add(starfield);
daylight($('#space'),scene,key,starfield.material);
const world=new T.Group();
world.position.set(0,-14,0);scene.add(world);
const loader=new T.TextureLoader();
function layer(radius,mat){
  const m=new T.Mesh(new T.SphereGeometry(radius,128,80),mat);world.add(m);return m;
}
const earth=loader.load('assets/space/earth.jpg');earth.colorSpace=T.SRGBColorSpace;
layer(13,new T.MeshBasicMaterial({map:earth,color:0x93bdf7}));
const clouds=layer(13.076,new T.MeshBasicMaterial({map:loader.load('assets/space/clouds.png'),transparent:true,opacity:.53}));
layer(13.26,new T.ShaderMaterial({
  transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'varying float edge;void main(){vec4 p=modelViewMatrix*vec4(position,1.);edge=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(p.xyz))),4.);gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying float edge;void main(){gl_FragColor=vec4(.18,.56,1.,edge);}'
}));
world.rotation.set(1.23,-.63,.13);
const pad=new T.Group();scene.add(pad);
for(const [radius,y,color] of [[2.2,-.87,0x162336],[2.09,-.78,0x429aa5],[2,-.71,0x20344a],[1.72,-.66,0x86f6ff],[1.68,-.65,0x26334a],[1.28,-.62,0xd49e5f],[1.25,-.61,0x17273e]]){
  const disc=new T.Mesh(new T.CylinderGeometry(radius,radius,.085,100),new T.MeshStandardMaterial({color}));
  disc.position.y=y;pad.add(disc);
}
for(let i=0;i<44;i++){
  const a=i*Math.PI/22;
  const dash=new T.Mesh(new T.BoxGeometry(.032,.026,.16),new T.MeshBasicMaterial({color:i%4?0xa1c0ca:0xffcd93}));
  dash.position.set(1.51*Math.sin(a),-.59,1.51*Math.cos(a));dash.rotation.y=a;pad.add(dash);
}
let craft,start,selected=GUEST_LOOKS[1];
try{selected=GUEST_LOOKS.find(l=>l.id===JSON.parse(localStorage.getItem('livy.atlas.look')))||selected}catch{}
function choose(look){
  selected=look;
  if(craft)scene.remove(craft);
  craft=shuttle({...look,skin:SKINS[1]});scene.add(craft);
  try{localStorage.setItem('livy.atlas.look',JSON.stringify(look.id))}catch{}
  render();
}
function render(){
  $('#intro').textContent=say('我喜欢在品牌走红之前发现它们。看着它们一步步壮大，我开始好奇：消费者的直觉，能成为投资者的优势吗？','I loved discovering brands before they became popular. Watching them grow made me wonder: could a shopper’s instinct become an investor’s edge?');
  $('#resume').textContent=say('履历与联系','Résumé & contact');
  if($('#research'))$('#research').textContent=say('投资研究岛','Investment Lab');
  if($('#research-cta'))$('#research-cta').textContent=say('06 / 直达投资研究岛 ↗','06 / Explore Investment Lab ↗');
  $('#lang').textContent=say('EN','中文');
  $('#launch').textContent=say('起飞 · 引导旅程  ↗','Guided Journey  ↗');
  $('#direct').textContent=say('自由探索','Free exploration');
  $('#skip').textContent=say('跳过','Skip');
  $('#looks').replaceChildren();
  for(const l of GUEST_LOOKS){
    const b=document.createElement('button');b.title=t(l.label);b.setAttribute('aria-label',b.title);
    b.innerHTML=lookSvg({...l,skin:SKINS[1]});b.classList.toggle('active',l===selected);
    b.onclick=()=>choose(l);$('#looks').append(b);
  }
}
choose(selected);
$('#lang').onclick=()=>{toggleLang();render()};
let leaving=false;
function arrive(){
  if(leaving)return;
  leaving=true;location.href='islands.html?look='+selected.id+(start?'&guided=1':'');
}

$('#direct').onclick=$('#skip').onclick=arrive;
$('#launch').onclick=()=>{
  start=performance.now();$('main').hidden=true;$('aside').hidden=false;
};
function resize(){
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
  let lite=false;try{lite=localStorage.getItem('livy.atlas.lite')==='true'}catch{}
  fitSurface(lite);
}
resize();window.onresize=resize;
window.onpageshow=e=>{if(e.persisted)location.reload()};
renderer.setAnimationLoop(ms=>{
  const t=ms*.001,p=start?Math.min(1,(ms-start)/6200):0;
  const q=p*p*(3-2*p),tall=cam.aspect<=1;
  clouds.rotation.y=.004*t;
  const lift=49*q*q;
  craft.position.set(0,.06*Math.sin(t*2)+lift,2*q*q);
  craft.rotation.set(-.14-1.21*Math.sin(q*2.14),-.67+.16*Math.sin(t*.75)-1.19*Math.min(1,q*2),-.08*Math.sin(t*1.6));
  craft.userData.thrust(t,start?1:.14);
  const pitch=.33+1.02*q;
  const radius=(tall?4.65/cam.aspect:6.38)+q*3;
  cam.position.set(0,lift+radius*Math.sin(pitch),craft.position.z+radius*Math.cos(pitch));
  cam.lookAt(0,.26+lift,craft.position.z);
  cam.setViewOffset(innerWidth,innerHeight,tall?0:-innerWidth*.188*(1-q),innerHeight*(tall?.208:.01)*(1-q),innerWidth,innerHeight);
  if(start){
    $('progress').value=p;
    $('#status').textContent=p<.35?say('地球 · 推进器点火','Earth · Ignition'):p<.76?say('穿越大气层','Leaving the atmosphere'):say('正在接近广州岛','Approaching Guangzhou');
    if(p>=1)arrive();
  }
  renderer.render(scene,cam);
});
