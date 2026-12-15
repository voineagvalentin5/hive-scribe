(function(){'use strict';
const status=document.getElementById('offlineStatus'),button=document.getElementById('enableOffline');
const allowed=location.protocol==='https:'&&location.hostname==='kids.codex-hive.com'||['127.0.0.1','localhost'].includes(location.hostname)&&['http:','https:'].includes(location.protocol);
if(!allowed||!('serviceWorker' in navigator)){status.textContent='Offline installation is available only on the dedicated Kids site or local testing.';button.disabled=true;return;}
async function update(){const r=await navigator.serviceWorker.getRegistration('./');if(r?.active){status.textContent='Offline core is ready. Previously viewed artwork may also be available.';button.textContent='Refresh offline setup';}else status.textContent='Enable offline learning on this device.';}
button.addEventListener('click',async()=>{button.disabled=true;status.textContent='Preparing offline learning…';try{const r=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Offline setup timeout')),30000))]);await r.update().catch(()=>{});await update();}catch(e){status.textContent='Offline setup did not finish. Try again while connected.';}finally{button.disabled=false;}});
update().catch(()=>{status.textContent='Offline status unavailable.';});
})();