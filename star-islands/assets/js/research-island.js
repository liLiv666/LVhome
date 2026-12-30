import * as T from 'three';
import {NavGrid} from './nav.js';

// A neutral observatory, with modular project pavilions. Gold belongs to Laopu, not the island.
export function buildResearchIsland(origin){
  const root=new T.Group(),stops=[],blocks=[];
  root.position.copy(origin);
  const V=(...a)=>new T.Vector3(...a), tau=2*Math.PI;
  const base=0x192b43, silver=0xa9c1d5, steel=0x486781, ice=0x9bdcf4, midnight=0x283c58, gold=0xddbd76;
  const boxGeo=new T.BoxGeometry(), sphereGeo=new T.SphereGeometry(1,22,14), cylinderGeo=new T.CylinderGeometry(1,1,1,48), stoneGeo=new T.DodecahedronGeometry();
  const mats=new Map();
  function mat(color){if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65,metalness:color===silver?.5:.1,emissive:color===ice?ice:0x000000,emissiveIntensity:color===ice?.35:0}));return mats.get(color)}
  function mesh(parent,geo,color,x,y,z,sx,sy,sz){const m=new T.Mesh(geo,mat(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
  const box=(p,c,x,y,z,w,h,d)=>mesh(p,boxGeo,c,x,y,z,w,h,d);
  const drum=(p,c,x,y,z,r,h)=>mesh(p,cylinderGeo,c,x,y,z,r,h,r);
  const orb=(p,c,x,y,z,r)=>mesh(p,sphereGeo,c,x,y,z,r,r,r);
  function beam(p,c,a,b,r){const d=b.clone().sub(a),m=drum(p,c,...a.clone().addScaledVector(d,.5),r,d.length());m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m}
  function torus(p,c,x,y,z,r,t,rotation=0){const m=mesh(p,new T.TorusGeometry(r,t,8,48),c,x,y,z,1,1,1);m.rotation.x=rotation;return m}
  function stop(id,x,z,y,w,d){const group=new T.Group(),b=z<-.45?1.52:0;group.position.set(x,b,z);group.userData.id=id;root.add(group);stops.push({id,group,y,base:b,start:-100});blocks.push([x-w/2,z-d/2,x+w/2,z+d/2]);return group}
  function sign(p,text,w,h,y,z,accent=ice){const c=document.createElement('canvas');c.width=640;c.height=160;const ctx=c.getContext('2d');ctx.fillStyle='#101e31';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#'+accent.toString(16).padStart(6,'0');ctx.font='bold 65px system-ui';ctx.textAlign='center';ctx.fillText(text,320,104,590);const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;const s=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}));s.position.set(0,y,z);p.add(s)}
  drum(root,base,0,-.25,0,6,.48);
  drum(root,midnight,0,-.04,0,5.96,.08);
  drum(root,steel,0,.012,0,2.65,.03);
  torus(root,silver,0,.05,0,2.55,.024,Math.PI/2);
  torus(root,ice,0,.05,0,5.8,.024,Math.PI/2);
  for(let i=0;i<5;i++)torus(root,i%2?silver:steel,0,-.26-i*.14,0,5.95-i*.19,.035,Math.PI/2);
  for(let j=0;j<60;j++){const a=j*2.399,r=5.4*Math.sqrt((j+.5)/60),h=.75+(5.5-r)*.6;mesh(root,stoneGeo,[0x27354b,0x38495f,0x40546d][j%3],r*Math.cos(a),-.6-h*.76,r*Math.sin(a),.85,h,.85).rotation.y=a}
  // Silver terrace behind the landing, with real stairs matching the original flight surface.
  const profile=new T.Shape();profile.moveTo(-5.55,.28);profile.lineTo(5.55,.28);
  for(let i=0;i<=60;i++){const a=i*Math.PI/60;profile.lineTo(5.55*Math.cos(a),.28+5.13*Math.sin(a))}profile.closePath();
  const terr=mesh(root,new T.ExtrudeGeometry(profile,{depth:1.52,bevelEnabled:false}),midnight,0,0,0,1,1,1);terr.rotation.x=-Math.PI/2;
  const trim=mesh(root,new T.ExtrudeGeometry(profile,{depth:.06,bevelEnabled:false}),silver,0,1.47,0,1,1,1);trim.rotation.x=-Math.PI/2;
  for(let i=0;i<13;i++){const h=1.52*(13-i)/13;box(root,i%2?steel:silver,0,h/2,-.26+i*.14,1.86,h,.16)}
  for(let s of [-1,1])for(let j=0;j<7;j++){const x=s*(1.12+j*.61);box(root,steel,x,1.58,-.29,.45,.12,.09);box(root,ice,x,1.67,-.28,.07,.08,.09)}
  for(let j=0;j<12;j++){const a=j*tau/12,x=5.5*Math.cos(a),z=5.5*Math.sin(a),y=z<-.45?1.52:0;drum(root,steel,x,y+.34,z,.035,.68);orb(root,ice,x,y+.67,z,.085)}
  // A glass-domed, neutral observatory: the research archive entry.
  const archive=stop('lab-archive',0,-2.45,3.1,2.95,2.5);
  drum(archive,base,0,.20,0,1.43,.39);drum(archive,silver,0,.41,0,1.4,.08);
  const dome=new T.Mesh(new T.SphereGeometry(1.36,32,16,0,tau,0,Math.PI/2),new T.MeshStandardMaterial({color:0x6fa8cf,transparent:true,opacity:.35,roughness:.2,metalness:.1,side:T.DoubleSide}));dome.position.y=.84;dome.scale.y=1.16;archive.add(dome);
  for(let j=0;j<4;j++){const ring=torus(archive,silver,0,.84,0,1.36,.028);ring.rotation.set(0,j*Math.PI/4,0)}
  torus(archive,ice,0,.83,0,1.43,.026,Math.PI/2);
  beam(archive,silver,V(0,.55,0),V(-.51,1.46,0),.08);const scope=beam(archive,steel,V(-.5,1.4,.08),V(.75,2.21,-.13),.25);orb(archive,ice,.75,2.21,-.13,.15);
  box(archive,steel,0,.33,1.29,1.87,.52,.10);sign(archive,'RESEARCH',1.9,.47,.62,1.36);
  // First exhibit: the warm accent belongs only to Laopu's project.
  const laopu=stop('lab-laopu',2.86,-1.70,2.38,2.04,1.85);
  box(laopu,base,0,.73,0,1.94,1.43,1.64);box(laopu,silver,0,1.49,0,2.06,.11,1.75);box(laopu,steel,0,.70,.825,1.75,1.21,.04);
  box(laopu,base,0,.79,.855,1.57,1.04,.05);
  torus(laopu,gold,0,.94,.93,.35,.055);torus(laopu,gold,0,1.35,.93,.105,.028);
  box(laopu,gold,0,.23,.91,1.68,.055,.05);sign(laopu,'LAOPU GOLD',1.78,.35,1.77,.93,gold);
  // Methods station, fully neutral and available as a durable second exhibit.
  const methods=stop('lab-method',-2.92,-1.66,2.3,1.9,1.75);
  box(methods,base,0,.63,0,1.75,1.23,1.48);box(methods,silver,0,1.32,0,1.9,.13,1.63);box(methods,steel,0,.64,.756,1.55,1.07,.035);
  for(let j=0;j<5;j++){const h=.19+j*.12;box(methods,j%2?ice:silver,-.58+j*.29,.18+h/2,.80,.14,h,.05)}
  sign(methods,'METHOD',1.68,.35,1.64,.82);
  // Second research project: wind-to-hydrogen, with marine-blue accents.
  const hydro=stop('lab-hydrogen',2.76,2.74,2.20,1.82,1.52);
  box(hydro,base,0,.15,0,1.77,.30,1.45);box(hydro,steel,0,.32,0,1.66,.07,1.32);
  const teal=0x8ed9df;
  for(const [x,z,h] of [[-.48,-.17,1.6],[.44,.07,1.25]]){
    drum(hydro,silver,x,.37+h/2,z,.048,h);orb(hydro,teal,x,.37+h,z+.055,.087);
    for(let k=0;k<3;k++){const a=k*tau/3+.25;beam(hydro,silver,V(x,.37+h,z+.08),V(x+Math.cos(a)*(.47*h/1.6),.37+h+Math.sin(a)*(.47*h/1.6),z+.08),.033)}
  }
  box(hydro,base,0,.52,.67,1.55,.36,.09);sign(hydro,'WIND / H₂',1.53,.35,.54,.73,teal);
  const nav=new NavGrid({x0:-6,z0:-6,x1:6,z1:6},blocks);
  for(let r=0;r<nav.rows;r++)for(let c=0;c<nav.cols;c++)if(Math.hypot(...nav.center(c,r))>5.28)nav.blocked[r*nav.cols+c]=1;
  return {root,nav,stops};
}
