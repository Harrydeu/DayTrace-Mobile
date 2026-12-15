'use strict';
let installEvent;
const installButton=document.getElementById('installPwa'),state=document.getElementById('pwaState');
function update(){state.textContent=(navigator.onLine?'在线':'离线')+' · 仅本机保存 · 未同步'}
addEventListener('online',update);addEventListener('offline',update);update();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;installButton.hidden=false});
installButton.onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;installButton.hidden=true}};
addEventListener('appinstalled',()=>{installButton.hidden=true});
if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&!navigator.standalone){state.textContent+=' · Safari 分享 → 添加到主屏幕'}
document.getElementById('backupPwa').onclick=()=>{if(!ready)return notify('数据尚未加载');download('DayTrace-backup-'+today()+'.json',JSON.stringify(db,null,2),'application/json')};
if(navigator.storage?.persist)document.getElementById('backupPwa').addEventListener('click',()=>navigator.storage.persist().catch(()=>{}));
if('serviceWorker'in navigator&&isSecureContext){navigator.serviceWorker.register('./sw.js').catch(()=>{state.textContent+=' · 离线资源安装失败'})}else{state.textContent+=' · 需 HTTPS 才能安装离线应用'}
