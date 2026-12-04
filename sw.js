const VERSION='lifepilot-phone-v2';
const CORE=['./','./index.html','./backup.js','./mobile.js','./app.js','./browser-files.js','./tracker-store.js','./planner.js','./chinese-month.js','./competition-store.js','./ai-library.js','./content.js','./scene.js','./style.css','./install.js','./manifest.webmanifest','./InterVariable.ttf','./icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('lifepilot-phone-')&&key!==VERSION).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope)||url.pathname.includes('/api/'))return;
 event.respondWith(fetch(request).then(response=>{
  if(response.ok){const clone=response.clone();event.waitUntil(caches.open(VERSION).then(cache=>cache.put(request,clone)));}
  return response;
 }).catch(async()=>await caches.match(request)||(request.mode==='navigate'?await caches.match('./index.html'):Response.error())));
});
