// Opens instantly from the saved copy, then refreshes that copy for next time.
const C='flashlight-app',F=['./','manifest.webmanifest','icon-v2-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const fresh=fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok){const y=x.clone();await (await caches.open(C)).put(r,y)}return x});
e.waitUntil(fresh.catch(()=>{}));
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fresh))});
