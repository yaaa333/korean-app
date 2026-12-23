/* 離線快取：頁面檔案在安裝時存好，發音由頁面逐包下載 */
const PAGE='kr-page-e2aacf05',AUDIO='kr-audio-b3cfb5f5';
const FILES=['./','index.html','words.js','audio/index.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(PAGE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kr-')&&x!==PAGE&&x!==AUDIO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(x=>{if(e.request.mode==='navigate')return caches.match('./');throw x})))});
