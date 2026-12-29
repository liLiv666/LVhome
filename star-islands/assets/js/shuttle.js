import * as T from 'three';
import {Avatar} from './avatar.js';

export function shuttle(look){
  const hull=new T.Group();
  const ivory=new T.MeshStandardMaterial({color:0xe5e8e7,metalness:.26,roughness:.29});
  const graphite=new T.MeshStandardMaterial({color:0x19314b,metalness:.43});
  const bronze=new T.MeshStandardMaterial({color:0xdb9253,metalness:.36});
  const blue=new T.MeshBasicMaterial({color:0x70f6ff});
  const sphere=new T.SphereGeometry(1,44,28);
  function part(mat,x,y,z,w,h,d,geo=sphere){
    const m=new T.Mesh(geo,mat);
    m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;hull.add(m);return m;
  }
  const engines=[];
  part(graphite,0,-.04,0,.68,.31,1.13);
  part(ivory,0,.035,.09,.69,.264,1.17);
  part(bronze,0,.21,.04,.58,.115,.84);
  part(graphite,0,.25,.04,.54,.13,.76);
  part(ivory,0,.34,-.36,.39,.45,.16);
  part(graphite,0,.34,-.29,.35,.43,.16);
  part(graphite,0,.33,.54,.39,.12,.18);
  part(blue,0,.418,.52,.24,.025,.08);
  const cockpit=new T.MeshPhysicalMaterial({color:0x88dcff,roughness:.12,transparent:true,opacity:.17,depthWrite:false,clearcoat:1});
  part(cockpit,0,.28,.02,.55,.81,.77,new T.SphereGeometry(1,48,28,0,Math.PI*2,0,Math.PI/2)).castShadow=false;
  const arc=new T.TorusGeometry(1,.026,8,48,Math.PI);
  part(bronze,0,.265,-.18,.54,.79,.55,arc).rotation.x=-.17;
  for(const s of [-1,1]){
    part(ivory,.76*s,-.015,-.15,.76,.068,.34).rotation.y=s*.48;
    part(bronze,s*1.28,.03,-.44,.09,.08,.31);
    part(graphite,s*.76,.02,-.46,.265,.25,.74);
    part(ivory,s*.76,.045,-.32,.254,.247,.67);
    part(bronze,s*.76,.04,-.91,.25,.23,.126);
    part(blue,s*.76,.04,-1,.19,.175,.06);
    engines.push(part(blue,s*.76,.04,-1.09,.12,.12,.25));
    part(blue,s*.395,.094,.97,.11,.047,.055);
    part(ivory,s*.53,.26,-.76,.054,.44,.24).rotation.x=-.49;
    part(bronze,s*.53,.57,-.97,.055,.13,.14).rotation.x=-.49;
    for(let k=0;k<4;k++)part(graphite,s*.85,.265,-.45+k*.09,.08,.014,.02);
  }
  const pilot=new Avatar(look);
  pilot.object.scale.setScalar(.56);pilot.object.position.set(0,.025,.03);
  pilot.legL.rotation.x=pilot.legR.rotation.x=-1.4;
  pilot.armL.rotation.x=pilot.armR.rotation.x=-1.1;
  hull.add(pilot.object);
  hull.userData.thrust=(t,power)=>{
    for(const e of engines)e.scale.z=.19+power*(.51+.08*Math.sin(t*38));
    pilot.head.rotation.y=.12*Math.sin(t*1.8);
  };
  return hull;
}
