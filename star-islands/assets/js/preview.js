// The hd1 score, rendered once to AAC. Native playback keeps the playhead
// on pause and starts synchronously within the user's tap on mobile Safari.
export function addPreview(article,dialog,say){
  const audio=document.createElement('audio');
  audio.preload='metadata';
  audio.controls=true;
  audio.style.cssText='display:block;width:100%;margin-top:12px';
  const button=document.createElement('button');
  const status=document.createElement('p');
  status.setAttribute('role','status');
  function sync(){
    button.textContent=audio.paused?say('▶ 播放爵士小样','▶ Play jazz sketch'):say('Ⅱ 暂停','Ⅱ Pause');
    button.setAttribute('aria-pressed',String(!audio.paused));
  }
  audio.addEventListener('playing',()=>{sync();status.textContent=''});
  audio.addEventListener('pause',sync);
  audio.addEventListener('ended',sync);
  const error=()=>{sync();status.textContent=say('未能播放，请重试。','Playback unavailable. Tap to retry.')};
  audio.addEventListener('error',error);
  button.onclick=()=>{
    if(!audio.paused){audio.pause();return}
    if(audio.error)audio.load();
    if(audio.ended)audio.currentTime=0;
    audio.play()?.catch(e=>{if(e.name!=='AbortError')error()});
  };
  const pause=()=>audio.pause();
  window.addEventListener('pagehide',pause);
  dialog.addEventListener('close',()=>{
    pause();
    window.removeEventListener('pagehide',pause);
  },{once:true});
  audio.src=new URL('../audio/oxford.m4a',import.meta.url).href;
  article.append(button,audio,status);
  sync();
}
