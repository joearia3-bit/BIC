// FIX 4: v2 forces Chrome to forget old cached version
self.addEventListener('install',e=>{e.waitUntil(caches.open('bic-v2').then(c=>c.addAll(['./','./index.html','./manifest.json'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>{ if(k!=='bic-v2') return caches.delete(k); }))))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))))});
