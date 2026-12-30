import * as T from 'three';
import {brands} from './models.js?v=policy2';
const ink=0x182e46,cream=0xffe6b4,mint=0x77f5eb,gold=0xe0af71;
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8);
const mats=new Map();
function part(parent,c,x,y,z,w,h,d,geometry=cube){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.6,emissive:c,emissiveIntensity:c===mint?.67:.08}));
  const mesh=new T.Mesh(geometry,mats.get(c));
  mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
}
export function station(i,island){
  const group=new T.Group(),objects=[],bars=[],shops=[];
  group.position.set(0,0,6.28);
  island.root.add(group);
  part(group,ink,0,-.23,0,5.3,.42,1.53);
  part(group,gold,0,-.1,.768,5.3,.044,.035);
  for(let j=-12;j<=12;j++)part(group,0x94705a,j*.21,.013,0,.204,.061,1.51);
  for(const x of [-2.48,2.48]){
    part(group,ink,x,.31,.63,.062,.64,.062);
    part(group,mint,x,.67,.63,.086,.086,.086,sphere);
  }
  if(!i){
    for(let j=0;j<3;j++){
      const shop=new T.Group(),c=brands[j].color;
      group.add(shop);shop.position.x=(j-1)*1.56;
      shops.push(shop);
      const walls=part(shop,c,0,.52,0,1.36,1.03,.84);
      objects.push(walls);
      part(shop,ink,0,.45,.435,1.19,.73,.04);
      for(let k=-3;k<=3;k++){
        part(shop,k%2?cream:c,k*.195,.91,.51,.194,.13,.48).rotation.x=.25;
        part(shop,k%2?cream:c,k*.195,.807,.74,.194,.125,.04);
      }
      for(let k of [-1,1]){
        part(shop,cream,.56*k,.48,.483,.064,.78,.061);
        part(shop,c,.27*k,.41,.5,.27,.28,.06);
        part(shop,c,.27*k,.51,.5,.381,.102,.07);
      }
      const tile=document.createElement('canvas');
      tile.width=256;tile.height=64;
      const pen=tile.getContext('2d');
      pen.fillStyle='#1a2738';pen.fillRect(0,0,256,64);
      pen.font='bold 52px Georgia';pen.fillStyle='#fff2cf';pen.textAlign='center';
      pen.fillText(brands[j].name,128,51);
      const logo=new T.CanvasTexture(tile);logo.colorSpace=T.SRGBColorSpace;logo.anisotropy=4;
      const plate=new T.Mesh(new T.PlaneGeometry(1.12,.27),new T.MeshBasicMaterial({map:logo}));
      plate.position.set(0,1.062,.58);shop.add(plate);
      const lamp=part(shop,mint,0,1.12,0,1.4,.097,.93);
      bars.push(lamp);
      shop.traverse(m=>m.userData.shop=j);
    }
  }else{
    part(group,ink,0,.28,0,3.52,.48,.82);
    part(group,cream,0,.54,0,3.72,.1,.96);
    part(group,ink,0,.98,-.32,3.49,.94,.11);
    if(i===1){
      for(let j=0;j<12;j++)objects.push(part(group,j%2?gold:cream,(j%6-2.5)*.379,.764+Math.floor(j/6)*.32,.08,.343,.291,.33));
      for(let j=-5;j<=5;j++)part(group,j%2?0x29817d:cream,j*.33,1.61,.08,.33,.113,1.03).rotation.x=.18;
    }else{
      if(i===3){
        for(let x of [-1.58,-1.29,1.29,1.58])part(group,cream,x,1.08,.366,.138,1,.134);
        part(group,gold,0,1.65,0,3.7,.12,.95);
      }
      for(const [j,color] of [0xfc9076,mint,0xffce70].entries()){
        const x=(j-1)*.79;
        for(let k=0;k<4;k++)part(group,0x375069,x,.75+k*.21,-.24,.73,.014,.03);
        bars.push(part(group,color,x,1,.061,.51,.8,.343));
      }
    }
  }
  function update(a,r,brand){
    if(i===0){
      shops.forEach((shop,j)=>{
        shop.scale.y=j===a.brand?1+.035*r.stores:.84;
        bars[j].visible=j===a.brand;
      });
    }else if(i===1){
      objects.forEach((m,j)=>m.visible=j<Math.ceil(r.units/18));
    }else{
      const values=i===2?[r.costs,Math.max(0,r.profit),r.tax]:i===3?[r.price*50,Math.max(0,r.profit),r.units*20]:r.cases.map(v=>v.value||0);
      const max=i===4?Math.max(1,...values):[0,0,7200,4500][i];
      bars.forEach((m,j)=>{
        m.scale.y=.06+Math.min(1.65,values[j]/max);
        m.position.y=.596+m.scale.y/2;
      });
    }
    group.children[1].material=mats.get(brand.color)||mats.get(gold);
  }
  return {group,update};
}
