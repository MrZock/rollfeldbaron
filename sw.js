/* Netz zuerst, sonst der gespeicherte Stand: Updates kommen sofort an, offline bleibt das Spiel spielbar */
const C='rollfeldbaron';
const F=['./','vendor/three.min.js','manifest.webmanifest','icon-192.png','icon-512.png',...['sora-latin-600','sora-latin-700','instrument-sans-latin-400','instrument-sans-latin-600','instrument-sans-latin-700'].map(f=>'fonts/'+f+'-normal.woff2')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));});
