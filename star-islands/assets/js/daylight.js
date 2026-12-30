// Local civil time, without location permission. Interpolate across midnight.
const night=[0x050818,0x1b2341,0x090d22,0xffe1bc,1,68,38];
const day=[0x0c254c,0x71c8ed,0x28679d,0xfff4df,.32,70,29];
const frames=[
  [0,night],[5,night],
  [6.5,[0x241f51,0xffbd88,0x955e85,0xffcca1,.64,61,49]],
  [9,day],[15,day],
  [18.5,[0x251541,0xff825b,0x974568,0xffac80,.65,84,48]],
  [21,night],[24,night]
];
export function localSky(date){
  const hour=date.getHours()+date.getMinutes()/60+date.getSeconds()/3600;
  const i=frames.findIndex(([h])=>h>hour);
  const [start,a]=frames[i-1], [end,b]=frames[i];
  const u=(hour-start)/(end-start), t=u*u*(3-2*u);
  const mix=(x,y)=>x+(y-x)*t;
  return a.map((x,j)=>j>=4?mix(x,b[j]):[16,8,0].reduce((c,s)=>c*256+Math.round(mix(x>>s&255,b[j]>>s&255)),0));
}
export function daylight(canvas,scene,key,stars){
  const opacity=stars.opacity;
  stars.transparent=true;
  const css=x=>'#'+x.toString(16).padStart(6,'0');
  function update(){
    const [top,glow,horizon,light,alpha,x,y]=localSky(new Date());
    canvas.style.background=`linear-gradient(90deg,#03091c96,transparent 62%),linear-gradient(transparent 58%,#02071ad9),radial-gradient(ellipse at ${x}% ${y}%,${css(glow)},transparent 59%),linear-gradient(${css(top)},${css(horizon)} 64%,#070d22)`;
    stars.opacity=opacity*alpha;
    key.color.setHex(light);
    scene.fog?.color.setHex(horizon);
  }
  update();
  setInterval(update,15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
}
