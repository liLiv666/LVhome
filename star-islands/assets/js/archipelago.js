import * as T from 'three';
import {NavGrid} from './nav.js';

const tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
const brass=0xe1b97d, stone=0xf0d9ac, slate=0x304260, glass=0x254155, light=0xffde97;
const cube=new T.BoxGeometry(), ball=new T.SphereGeometry(1,16,12), rock=new T.DodecahedronGeometry();
const cylinder=new T.CylinderGeometry(1,1,1,32), cone=new T.ConeGeometry(1,1,8);
const neon=[0x65faff,0xf88dff,0x96ffbc];
const solid=new T.MeshStandardMaterial({roughness:.78});
const lit=new T.MeshBasicMaterial();
const random=T.MathUtils.seededRandom;
random(171);
const V=(...args)=>new T.Vector3(...args);

export function buildIsland(index,origin){
  const root=new T.Group(), stops=[], blocks=[];
  root.position.copy(origin);
  let group=root;
  // Batch repeated shapes within each animated landmark.
  function shape(geo,c,x,y,z,w,h,d){
    const m=new T.Mesh(geo,c===light||neon.includes(c)?lit:solid);
    m.position.set(x,y,z);
    m.scale.set(w,h,d);
    m.userData.tint=c;
    group.add(m);
    return m;
  }
  const box=(...a)=>shape(cube,...a);
  const orb=(...a)=>shape(ball,...a);
  const drum=(c,x,y,z,r,h)=>shape(cylinder,c,x,y,z,r,h,r);
  function beam(c,a,b,r){
    const p=a.clone().lerp(b,.5);
    drum(c,...p,r,a.distanceTo(b)).quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
  }
  function stop(id,x,z,y,w,d){
    group=new T.Group();
    const base=z<-.45?1.52:0;
    group.position.set(x,base,z);
    group.userData.id=id;
    root.add(group);
    stops.push({id,group,y,base});
    blocks.push([x-w/2,z-d/2,x+w/2,z+d/2]);
  }
  function sign(words,color,w,h,y,z){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=256;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=color;ctx.fillRect(0,0,512,256);
    ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 112px Georgia';
    ctx.fillText(words,256,166,475);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
    mesh.position.set(0,y,z);group.add(mesh);
  }
  const foliage=[[0x176456,0x439562,0x91ac55],[0x914437,0xc96a2a,0xe6a341],[0x286456,0x468468,0x96ad59],[0x943845,0xbf4d31,0xe2a346],[0x396179,0x509791,0x92cdb9]][index];
  function tree(x,z,s){
    const first=group.children.length;
    drum(0x593d32,x,s*.7,z,s*.09,s*1.4);
    for(let j=0;j<35;j++){
      const a=j*2.4,r=s*Math.sqrt(random())*.71;
      shape(rock,foliage[j%3],x+r*cos(a),s*(1.8-r/s+random()*.3),z+r*sin(a),s*.27,s*.31,s*.29);
    }
    if(z<-.4)for(const part of group.children.slice(first))part.position.y+=1.52;
    blocks.push([x-.13,z-.13,x+.13,z+.13]);
  }
  drum(0x385e51,0,-.23,0,6,.42);
  drum(0x699062,0,-.06,0,5.97,.12);
  drum(0xbaa88d,0,-.03,0,3.3,.09);
  drum(0xdac6a4,0,.012,0,2,.02);
  for(let j=0;j<4;j++){
    const a=j*tau/4;
    box(0xd7bf99,2.8*cos(a),.006,2.8*sin(a),5.8,.02,1.15).rotation.y=-a;
  }
  for(let j=0;j<92;j++){
    const a=j*2.4,r=5.5*Math.sqrt(random()),h=(6-r)*.6+random();
    shape(rock,[0x34394c,0x48455d,0x54546a][j%3],r*cos(a),-.55-h*.95,r*sin(a),1,h,1).rotation.y=a;
    const x=5.8*cos(a),z=5.8*sin(a);
    shape(rock,0x59546a,x,-.78,z,.53,.54+random()*.28,.55);
    if(Math.abs(x)<.75 || Math.abs(z)<.72)continue;
    shape(rock,foliage[j%3],x,.04,z,.45,random()*.4+.2,.48);
    for(let k=0;k<5;k++)shape(rock,k%2?0xffbad1:0xffdb89,x+random()*.5-.24,.33+random()*.22,z+random()*.46-.23,.07,.07,.07);
  }
  for(let j=0;j<56;j++){
    const a=j*tau/56;
    box(brass,6*cos(a),-.22,6*sin(a),.08,.07,.7).rotation.y=-a;
    if(j%7===0){
      const x=5.57*cos(a),z=5.57*sin(a);
      drum(slate,x,.48,z,.04,1);orb(light,x,1,z,.115,.14,.115);
    }
  }
  for(const side of [-1,1]){
    tree(side*4.72,-1.85,1.13);tree(side*3.2,-4.26,1.13);
    tree(side*4.92,1.32,.85);tree(side*3.6,3.9,.68);
  }
  // Loose grass clumps leave clear paths between the four gardens.
  for(let j=0;j<850;j++){
    const a=random()*tau,r=3.4+random()*2.4,x=r*cos(a),z=r*sin(a);
    if(z<0 || Math.min(Math.abs(x),Math.abs(z))<.7 || (index===2&&Math.abs(z-3.53)<.64))continue;
    shape(cone,foliage[j%3],x,.066,z,.024,.09+random()*.21,.024).rotation.z=random()-.5;
  }
  // A curved campus terrace with a stone arcade and a central flight of steps.
  const terrace=1.52;
  const profile=new T.Shape();
  profile.moveTo(-5.74,.32);
  profile.lineTo(5.74,.32);
  for(let i=0;i<=60;i++){
    const a=i*Math.PI/60;
    profile.lineTo(5.74*cos(a),.32+5.41*sin(a));
  }
  profile.closePath();
  for(const [y,depth,color] of [[0,1.42,0x706456],[1.4,.09,stone],[1.49,.03,0x699155]]){
    const geo=new T.ExtrudeGeometry(profile,{depth,bevelEnabled:false});
    shape(geo,color,0,y,0,1,1,1).rotation.x=-Math.PI/2;
  }
  function arch(x,y,z,r,c,thickness=.065){
    for(let i=0;i<14;i++){
      const a=(i+.5)*Math.PI/14;
      box(c,x+r*cos(a),y+r*sin(a),z,thickness,r*.236,.095).rotation.z=a;
    }
  }
  for(let side of [-1,1]){
    for(let i=0;i<5;i++){
      const x=side*(1.39+i*.94);
      box(0x384941,x,.53,-.29,.79,.83,.12);
      drum(glass,x,.91,-.22,.39,.07).rotation.x=Math.PI/2;
      arch(x,.91,-.16,.389,stone,.105);
      for(const s of [-1,1])box(stone,x+s*.39,.49,-.16,.096,.87,.13);
      box(light,x,.71,-.195,.06,.42,.07);
      for(let j=0;j<5;j++){
        const px=x+(j-2)*.18;
        box(stone,px,1.67,-.32,.055,.32,.065);
        shape(rock,foliage[j%3],px,.13,.04,.19,.17,.19);
      }
      box(stone,x,1.84,-.32,.96,.066,.12);
    }
    beam(brass,V(side*.92,1.87,-.3),V(side*.92,.38,1.43),.032);
  }
  for(let i=0;i<13;i++){
    const h=terrace*(13-i)/13;
    box(i%2?0xd4c0a3:0xc8b599,0,h/2,-.26+i*.14,1.86,h,.15);
    if(i%3===0)for(let s of [-1,1])box(stone,s*.92,h+.135,-.26+i*.14,.09,.32,.09);
  }
  // Trim the upper paths with paired lanterns.
  for(const x of [-4.4,-1.06,1.06,4.4]){
    drum(slate,x,2.01,-.55,.028,1);orb(light,x,2.54,-.55,.085,.12,.085);
  }
  function clockFace(x,y,z,r){
    for(const [c,d,offset] of [[brass,1,0],[0xffefd1,.89,.03]]){
      drum(c,x,y,z+offset,r*d,.066).rotation.x=Math.PI/2;
    }
    for(let i=0;i<12;i++){
      const a=i*tau/12;
      box(slate,x+.73*r*cos(a),y+.73*r*sin(a),z+.074,.14*r,.02,.022).rotation.z=a;
    }
    box(slate,x-.17*r,y+.11*r,z+.085,.49*r,.033,.025).rotation.z=-.6;
    box(slate,x+.135*r,y+.26*r,z+.085,.64*r,.03,.025).rotation.z=1.12;
  }
  function pediment(x,y,z,w,h,c){
    const path=new T.Shape();
    path.moveTo(-w/2,0);path.lineTo(w/2,0);path.lineTo(0,h);path.closePath();
    shape(new T.ExtrudeGeometry(path,{depth:.12,bevelEnabled:false}),c,x,y,z,1,1,1);
    box(stone,x,y,z+.11,w+.09,.075,.14);
    for(let s of [-1,1])beam(stone,V(x,y+h,z+.13),V(x+s*w*.51,y,z+.13),.043);
  }
  function hall(c,n,floors){
    const w=n*.79,h=floors*.91+.38;
    box(c,0,h/2,0,w,h,2.25);
    for(let l=0;l<floors;l++){
      box(stone,0,l*.91+.18,0,w+.14,.085,2.42);
      for(let j=0;j<n;j++){
        const x=(j-(n-1)/2)*.79,y=l*.91+.65;
        box(stone,x,y,1.14,.48,.72,.1);
        box(random()>.48?light:glass,x,y,1.2,.37,.59,.04);
        box(slate,x,y,1.23,.028,.6,.03);
        box(slate,x,y+.08,1.23,.38,.03,.03);
        box(stone,x-.36,y,1.19,.085,.91,.18);
      }
    }
    box(stone,0,h,0,w+.28,.16,2.53);
    for(let k of [-1,1])box(index===2?0xb45436:slate,0,h+.34,k*.64,w+.24,.13,1.52).rotation.x=k*.48;
    for(let k of [-1,1]){
      for(let j=0;j<7;j++)
        box(index===2?0x984329:0x24334a,0,h+.646-j*.102,k*(.049+j*.195),w+.25,.026,.042);
      for(let j=0;j<5;j++){
        const z=(j-2)*.425;
        for(let l=0;l<floors;l++){
          box(stone,k*(w/2+.02),.67+l*.91,z,.05,.68,.32);
          box(glass,k*(w/2+.06),.67+l*.91,z,.04,.56,.25);
        }
      }
    }
    for(let x of [-1,1])box(c,x*(w/2-.47),h+.6,0,.28,1,.36);
  }
  function cupola(y,r){
    drum(stone,0,y,0,r,.66);
    for(let i=0;i<18;i++){
      const a=i*tau/18;
      drum(brass,r*cos(a),y,r*sin(a),.05,.7);
    }
    drum(brass,0,y+.33,0,r+.09,.1);
    orb(0x437375,0,y+.37,0,r,r*.82,r);
    drum(brass,0,y+r+.53,0,.04,.55);
    orb(light,0,y+r+.8,0,.09,.09,.09);
  }
  function desk(){
    box(0x925337,0,.8,0,1.65,.13,.85);
    for(const x of [-.7,.7])for(const z of [-.32,.32])box(0x643c2f,x,.4,z,.09,.8,.09);
    for(let j=0;j<4;j++)box([slate,stone,0xb45234,stone][j],-.32,.92+j*.085,0,.62,.08,.45).rotation.y=j*.16;
    drum(brass,.5,1,0,.12,.32);
    for(let i=-1;i<2;i++)box(slate,.5+i*.07,1.22,0,.035,.4,.035).rotation.z=-i*.2;
  }
  function bench(x,z){
    for(let j=0;j<4;j++){
      box(0x965c36,x,.35,z+j*.104,1.42,.062,.088);
      box(0x965c36,x,.48+j*.095,z,1.42,.07,.051);
    }
    for(let side of [-1,1]){
      box(slate,x+side*.58,.38,z,.068,.76,.07);
      box(slate,x+side*.58,.18,z+.31,.068,.36,.07);
    }
    blocks.push([x-.71,z,x+.71,z+.36]);
  }
  if(index===0){
    // Two red kapok trees frame a low riverside pavilion.
    for(let j=0;j<44;j++){
      const a=j*2.41,r=random()*.63;
      orb(j%3?0xe54e24:0xff9752,-3.58+r*cos(a),1.14+random()*.32,3.9+r*sin(a),.102,.079,.105);
    }
    bench(-3.73,2.73);
    for(let side of [-1,1]){
      beam(stone,V(2.45+side*.46,.42,1.08),V(2.45+side*.46,.42,3.45),.026);
      for(let j=0;j<6;j++)drum(0x573831,2.45+side*.46,.22,1.08+j*.47,.038,.46);
    }
    stop('gz-window',-1.2,-2.55,3.55,5.6,2.7);
    hall(0xd4ad81,7,3);
    sign('南武中学','#204840',1.76,.45,2.98,1.36);
    for(let j=-3;j<3;j++)arch((j+.5)*.79,.81,1.5,.38,stone);
    for(let j=-3;j<=3;j++){
      box(stone,j*.79,.66,1.52,.12,1.35,.14);
      box(j%2?0x20847b:stone,j*.79,1.42,1.42,.79,.09,.99).rotation.x=.28;
      box(stone,j*.79,3.29,0,.64,.48,.23);
    }
    stop('gz-landmark',2.75,-2.14,6.12,1.9,1.9);
    drum(slate,0,2.7,0,.21,5.4);
    for(let j=0;j<22;j++){
      const a=j*tau/22;
      beam(j%5?stone:light,V(.92*cos(a),0,.92*sin(a)),V(.56*cos(a+2.45),5.36,.56*sin(a+2.45)),.023);
    }
    for(let j=0;j<27;j++){
      const p=j/26,r=Math.hypot(.92*(1-p)+.56*p*cos(2.45),.56*p*sin(2.45));
      drum(j%4?stone:neon[Math.floor(j/9)],0,p*5.36,0,r,.027);
      if(j<26)for(let i=0;i<18;i++){
        const a=i*tau/18+p*2.45;
        beam(0xb6ccda,V(r*cos(a),p*5.36,r*sin(a)),V(r*cos(a+.25),p*5.36+.206,r*sin(a+.25)),.009);
      }
    }
    drum(glass,0,5.47,0,.61,.23);drum(light,0,5.62,0,.55,.07);drum(stone,0,6.17,0,.045,1.15);
    stop('gz-desk',-2.65,1.92,1.48,1.8,1);desk();
    // Pearl River promenade
    for(let i=0;i<3;i++){
      box(0x457c8a,2.5,.01,1.62+i*.64,3.12,.035,.65);
      for(let j=0;j<8;j++)box(0x9bc9c4,1.2+random()*2.55,.036,1.43+i*.64+random()*.44,.21,.012,.03);
    }

    for(let j=0;j<14;j++)box(0x96654a,2.45,.043,1.22+j*.16,.85,.024,.146);
    blocks.push([.95,1.32,1.95,3.24],[2.98,1.32,4.04,3.24]);
  }else if(index===1){
    // Oxford street furniture
    const red=0xaf2420;
    box(red,3.31,1.08,1.61,.89,2.16,.91);
    orb(red,3.31,2.16,1.61,.632,.226,.63);
    for(let j=0;j<6;j++)for(let k=-1;k<2;k++){
      box(glass,3.31+k*.226,.39+j*.242,2.081,.193,.202,.034);
      box(glass,3.77,.39+j*.242,1.61+k*.226,.03,.202,.193);
    }
    box(stone,3.31,1.94,2.082,.77,.21,.04);
    blocks.push([2.8,1.12,3.83,2.12]);
    const wheel=new T.TorusGeometry(.316,.026,7,28);
    for(let s of [-1,1]){
      shape(wheel,slate,1.86+s*.48,.35,2.44,1,1,1);
      beam(0x254e46,V(1.86+s*.48,.35,2.44),V(1.86,.36,2.44),.03);
      beam(0x254e46,V(1.86+s*.48,.35,2.44),V(1.72,.75,2.44),.027);
    }
    beam(slate,V(2.34,.35,2.44),V(2.2,.97,2.44),.032);
    box(slate,1.72,.78,2.44,.25,.08,.15);
    blocks.push([1.08,2.31,2.74,2.58]);
    stop('ox-library',-1.23,-2.85,3.94,5.5,2.9);
    hall(0xa24c36,7,2);
    for(let x of [-2.16,0,2.16]){
      box(0x9f4836,x,1.23,1,1.17,2.46,.86);
      pediment(x,2.44,1.4,1.28,.65,0xa24c36);
      for(let j=0;j<2;j++)for(let k of [-1,0,1]){
        box(stone,x+k*.29,.68+j,1.45,.275,.79,.09);
        box(glass,x+k*.29,.68+j,1.51,.2,.65,.04);
        box(stone,x+k*.29,.78+j,1.55,.23,.028,.03);
      }
    }
    box(stone,0,3.02,.05,.79,.97,.79);
    clockFace(0,3.18,.46,.27);
    shape(new T.ConeGeometry(1,1,4),slate,0,3.93,.05,.78,.96,.78).rotation.y=.785;
    sign('HEADINGTON','#472336',1.23,.25,2.21,1.59);
    stop('ox-landmark',3.13,-2.15,4.19,2.7,2.7);
    drum(0xbd935b,0,1.2,0,1.22,2.4);
    for(let j=0;j<16;j++){
      const a=j*tau/16;
      drum(stone,1.25*cos(a),1.3,1.25*sin(a),.088,2.35);
      box(j%3?glass:light,1.2*cos(a+.2),1.45,1.2*sin(a+.2),.06,1.34,.24).rotation.y=-a-.2;
    }
    for(let i=0;i<16;i++){
      const a=i*tau/16;
      for(let y of [.27,2.23])drum(stone,1.25*cos(a),y,1.25*sin(a),.131,.145);
    }
    drum(stone,0,2.37,0,1.45,.18);
    cupola(2.67,1.32);
    drum(stone,0,4.17,0,.22,.43);orb(slate,0,4.4,0,.25,.19,.25);
    stop('loft-rack',-2.4,1.84,2.1,1.4,1);
    drum(brass,0,.47,0,.05,.94);drum(slate,0,.08,0,.43,.11);
    shape(cone,0xbb526c,0,.98,0,.61,1.19,.52);
    orb(0xdd8190,0,1.42,0,.35,.46,.25);drum(brass,0,1.86,0,.1,.19);
  }else if(index===2){
    box(0x303339,0,.025,3.53,8.7,.03,1.12);
    for(const z of [3.27,3.79])box(0xa2a195,0,.048,z,8.66,.015,.035);
    stop('tram',-1.9,3.55,1.57,2.26,.81);
    box(0x125649,0,.74,0,2.14,1.23,.73);
    for(let i=0;i<2;i++){
      for(let j=-3;j<=3;j++)box(glass,.285*j,.53+i*.58,0,.235,.32,.76);
      box(stone,0,.3+i*.58,0,2.16,.1,.76);
    }
    for(let x of [-.72,.72])drum(slate,x,.18,0,.16,.79).rotation.x=Math.PI/2;
    box(stone,0,1.39,0,2.21,.12,.81);
    stop('hku-market',0,-2.74,4.69,8.4,3.8);
    const brick=0xac4834,ivory=0xeee1c6,tile=0xb95639,copper=0x36756c;
    box(brick,0,1.21,0,8.18,2.42,2.18);
    for(let level=0;level<2;level++){
      const y=.32+level*1.04;
      box(ivory,0,y-.05,0,8.32,.12,2.37);
      for(let j=-6;j<=6;j++){
        const x=j*.62;
        if(Math.abs(j)<2)continue;
        const pane=(j+level)%3===0?light:glass;
        box(pane,x,y+.31,1.11,.405,.56,.04);
        drum(pane,x,y+.58,1.12,.205,.04).rotation.x=Math.PI/2;
        arch(x,y+.58,1.17,.226,ivory,.06);
        for(let k of [-1,1])box(ivory,x+k*.226,y+.3,1.17,.06,.56,.09);
        box(slate,x,y+.4,1.175,.025,.72,.025);
        box(slate,x,y+.56,1.175,.41,.027,.025);
        box(ivory,x,y+.04,1.19,.52,.05,.15);
      }
    }
    for(let j=0;j<10;j++)box(0x873323,0,.24+j*.215,1.094,8.1,.013,.01);
    box(ivory,0,2.38,0,8.47,.16,2.5);
    for(let s of [-1,1]){
      box(tile,0,2.69,s*.63,8.45,.1,1.45).rotation.x=s*.48;
      for(let j=-41;j<=41;j++)box(j%3?0xcc6946:0x9f4934,j*.101,2.739,s*.63,.025,.025,1.45).rotation.x=s*.48;
      for(let z of [-.86,.86]){
        const x=s*3.93;
        drum(brick,x,1.34,z,.367,2.68);
        for(let h of [.23,1.26,2.43,2.64])drum(ivory,x,h,z,.39,.09);
        orb(copper,x,2.67,z,.37,.34,.37);
        drum(brass,x,3.06,z,.026,.24);
      }
      pediment(s*2.9,2.45,1.18,1.75,.51,brick);
      for(let x of [2.11,3.69])box(ivory,x*s,1.35,1.22,.106,2.1,.13);
    }
    // Projecting Ionic portico, balcony, entrance and clock lantern.
    box(brick,0,1.32,1.14,1.99,2.62,.58);
    box(0x4e2b23,0,.72,1.45,.69,.97,.07);
    arch(0,.89,1.52,.36,stone,.09);
    for(let j=-1;j<=1;j++)box(glass,j*.56,1.94,1.46,.38,.71,.05);
    for(let j=0;j<5;j++)box(ivory,0,.04+j*.073,2.15-j*.11,2.23-j*.054,.09,.22);
    for(let x of [-.95,-.58,.58,.95]){
      for(let y of [.85,2.07]){
        drum(ivory,x,y,1.82,.072,1.12);
        for(const s of [-1,1])drum(stone,x,y+s*.502,1.82,.118,.083);
      }
    }
    for(let y of [1.45,2.64])box(ivory,0,y,1.58,2.29,.145,.88);
    for(let j=-8;j<=8;j++)drum(ivory,j*.124,1.66,2,.027,.27);
    box(ivory,0,1.8,2,2.13,.061,.087);
    pediment(0,2.73,1.82,2.36,.52,brick);
    box(ivory,0,3.32,.68,1.01,1.25,1.08);
    for(const s of [-1,1])box(stone,s*.46,3.47,1.24,.09,.9,.11);
    clockFace(0,3.47,1.25,.365);
    box(stone,0,3.95,.68,1.2,.121,1.27);
    drum(copper,0,4.06,.68,.64,.115);
    orb(copper,0,4.08,.68,.56,.51,.56);
    drum(brass,0,4.62,.68,.033,.32);
    orb(light,0,4.81,.68,.061,.061,.061);
    stop('hku-landmark',-3.15,1.27,1.44,1.6,.55);group.scale.setScalar(.76);
    for(let x of [-.75,.75])drum(slate,x,.78,0,.05,1.56);
    box(glass,0,1.45,0,2,.86,.18);sign('HKU 港大','#19786c',1.95,.82,1.55,.1);
    stop('hku-image',3.1,1.37,1.9,1.7,1);group.scale.setScalar(.72);
    box(brass,0,1.28,0,1.72,2.22,.16);box(slate,0,1.28,.1,1.55,2.05,.08);
    for(const s of [-1,1])for(const r of [-1,1])orb(r>0?0x48add0:0xc590cc,s*.29,1.27+r*.3,.16,.24,.43,.06).rotation.z=-s*r*.59;
  }else if(index===3){
    bench(-3.85,2.93);bench(3.82,2.98);
    for(let j=0;j<24;j++){
      const a=j*tau/24;
      box(0xc3a181,2.75+1.14*cos(a),.22,1.57+1.14*sin(a),.29,.47,.25).rotation.y=-a;
      for(let k=0;k<6;k++){
        const r=.2+k*.12;
        orb(0x95dde9,2.75+r*cos(a),.53+.53*sin(k*.61),1.57+r*sin(a),.028,.049,.028);
      }
    }
    stop('penn-desk',0,-2.69,4.65,7.6,3.36);hall(0x778374,9,3);
    for(let x of [-2.82,0,2.82]){
      const h=x?3.13:3.58,w=x?1.28:2.17;
      box(0x788674,x,h/2,1,w,h,1.13);
      pediment(x,h,1.47,w+.12,x?.89:1.15,0x83907a);
      for(let s of [-1,1]){
        const bx=x+s*w*.455;
        box(0x68735f,bx,h/2,1.599,.155,h+.27,.245);
        shape(cone,slate,bx,h+.3,1.599,.18,.32,.18);
        for(let j=0;j<4;j++)box(0xb8a189,bx,j*.83+.34,1.599,.195,.105,.29);
      }
      for(let level=0;level<2;level++){
        const y=level*1.38+.78,r=w*.314;
        box(0x442e28,x,y,1.59,2*r,1,.084);
        for(let side of [-1,1]){
          box(glass,x+side*r*.48,y,1.644,.81*r,.86,.045);
          beam(0xbf9570,V(x+side*r,y+.49,1.67),V(x,y+.49+r*.82,1.67),.055);
        }
        box(0xb58b6b,x,y+.1,1.68,r*2,.055,.065);
      }
      drum(0x592e26,x,h+.27,1.65,.22,.1).rotation.x=Math.PI/2;
      drum(light,x,h+.27,1.72,.14,.05).rotation.x=Math.PI/2;
    }
    sign('PENN','#152952',1.1,.23,1.53,1.71);
    stop('philly-landmark',-2.7,1.52,2.25,2,1);
    box(stone,0,.16,0,2,.32,1);
    const red=0xd33739;
    for(let [x,y,w,h,a=0] of [[-.74,1.73,.21,.85],[-.46,1.42,.76,.2],[-.63,.81,.2,.94,.38],[-.28,.81,.2,.94,-.38],[.13,.81,.21,.86],[.43,.47,.68,.18],[.43,.82,.68,.16],[.43,1.16,.68,.18]])box(red,x,y,0,w,h,.36).rotation.z=a;
    shape(new T.TorusGeometry(.34,.119,10,32),red,.38,1.77,0,1,1,.98);
    stop('mirror-final',2.75,1.57,1.35,2.1,2.1);
    drum(brass,0,.25,0,1,.5);drum(0x56a6bd,0,.51,0,.94,.05);orb(light,0,1.07,0,.18,.18,.18);
  }else{
    for(let i=0;i<3;i++){
      stop('job'+i,(i-1)*2.55,-2.65,[4,5.3,3.4][i],2,2);
      const n=[9,12,7][i];
      box(glass,0,n*.2,0,1.91,.4*n,1.82);
      for(let j=0;j<n;j++){
        box(0x7990ad,0,j*.4,0,2,.07,1.93);
        for(let k=-2;k<=2;k++)box(random()<.46?light:0x507384,k*.35,j*.4+.19,.92,.24,.21,.02);
      }
      for(const side of [-1,1]){
        box(neon[i],side*.94,n*.2,.94,.047,.4*n,.055);
        box(neon[i],0,n*.4,side*.93,1.94,.055,.045);
      }
      for(let j=0;j<3;j++)box(slate,.33*j-.45,n*.4+.14,0,.25,.28,.56);
      drum(slate,.64,n*.4+.43,-.32,.038,.86);
      orb(neon[i],.64,n*.4+.86,-.32,.07,.07,.07);
      sign(['FSS','GF','Deloitte'][i],'#162941',1.7,.64,n*.4-.33,.98);
    }
    stop('job3',-2,1.64,2.26,2.24,1);desk();
    box(slate,0,1.55,-.32,2.14,1.33,.12);
    box(glass,0,1.55,-.24,2,1.21,.04);
    for(let j=0;j<16;j++){
      const h=.19+j*.04+.19*sin(j*1.35);
      box(neon[j%3],j*.116-.88,1.12+h/2,-.2,.067,h,.025);
    }
    group=root;
    drum(0x19324a,2.61,.13,1.27,1.13,.25);
    drum(neon[0],2.61,.27,1.27,1.08,.035);
    drum(glass,2.61,.32,1.27,1.05,.07);
    for(let i=0;i<4;i++){
      shape(new T.TorusGeometry(.78,.014,6,42),neon[i%3],2.61,1.36,1.27,1,1,1).rotation.set(.36,i*.79,.12);
    }
    orb(light,2.61,1.36,1.27,.24,.24,.24);
    blocks.push([1.64,.31,3.6,2.2]);
  }
  for(const parent of [root,...stops.map(s=>s.group)]){
    const batches=new Map();
    for(const mesh of [...parent.children]){
      if(mesh.userData.tint===undefined)continue;
      const key=mesh.geometry.uuid+mesh.material.uuid;
      if(!batches.has(key))batches.set(key,[]);
      batches.get(key).push(mesh);parent.remove(mesh);
    }
    for(const meshes of batches.values()){
      const batch=new T.InstancedMesh(meshes[0].geometry,meshes[0].material,meshes.length);
      meshes.forEach((m,i)=>{m.updateMatrix();batch.setMatrixAt(i,m.matrix);batch.setColorAt(i,new T.Color(m.userData.tint))});
      batch.castShadow=batch.receiveShadow=true;
      parent.add(batch);
    }
  }
  const nav=new NavGrid({x0:-6,z0:-6,x1:6,z1:6},blocks);
  for(let r=0;r<nav.rows;r++)for(let c=0;c<nav.cols;c++)
    if(Math.hypot(...nav.center(c,r))>5.26)nav.blocked[r*nav.cols+c]=1;
  return {root,nav,stops};
}
