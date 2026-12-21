// A cached iframe document can start the newest bundle. No polling or contact data.
(()=>{
 const base=new URL('.',document.currentScript.src);
 const fallback=Number(document.currentScript.dataset.build);
 window.checkPanelRelease=()=>new Promise(resolve=>{
  const tag=document.createElement('script');
  let done=false;
  function finish(){
   if(done)return;done=true;
   clearTimeout(timer);const version=Number(tag.dataset.build);
   tag.remove();
   resolve(Number.isSafeInteger(version)&&version>fallback?version:fallback)
  }
  const timer=setTimeout(finish,2200);
  tag.onload=tag.onerror=finish;
  tag.src=new URL('release.js?t='+Date.now(),base).href;
  document.head.append(tag)
 });
 window.checkPanelRelease().then(version=>{
  const script=document.createElement('script');
  script.src=new URL('panel.js?v='+version,base).href;
  script.onerror=()=>{document.querySelector('main').textContent='面板加载失败，请重新打开飞书页面。'};
  document.body.append(script)
 })
})();
