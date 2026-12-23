// Opens instantly from the saved copy. The page then asks for a check, and is told if there is a newer version.
const C='flashlight-app',F=['./','manifest.webmanifest','icon-v2-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='check')e.waitUntil((async()=>{
  const x=await fetch('./',{cache:'no-cache'});if(!x.ok)return;
  const c=await caches.open(C),old=await c.match('./');
  if(old&&await old.text()===await x.clone().text())return;
  await c.put('./',x);e.source.postMessage('new-version');
})().catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
