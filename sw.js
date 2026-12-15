'use strict';
const CACHE='daytrace-pwa-2.0.0-alpha.2-public';
const ASSETS=['./','./index.html','./app.js','./style.css','./local-store.js','./pwa.js','./manifest.webmanifest','./logo.svg','./icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('daytrace-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',self.location.href).pathname))return;if(r.mode==='navigate'){event.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(v=>v||fetch(r)));return}const allowed=ASSETS.some(a=>new URL(a,self.location.href).href===u.href);if(allowed)event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{const c=list.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():clients.openWindow('./')}))});
