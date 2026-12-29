// Size the drawing buffer in physical pixels without changing the CSS viewport.
// Cap total pixels and each dimension to keep large displays within GPU limits.
export function createSurface(renderer){
  const gl=renderer.getContext();
  const limit=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  const canvas=renderer.domElement;
  return function fit(lite=false){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
    const target=lite?Math.min(devicePixelRatio,1.5):Math.max(1.5,Math.min(devicePixelRatio,3));
    const budget=lite?1_800_000:5_400_000;
    const scale=Math.min(target,Math.sqrt(budget/(w*h)),limit/w,limit/h);
    if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale)||renderer.getPixelRatio()!==scale){
      renderer.setDrawingBufferSize(w,h,scale);
    }
  };
}
