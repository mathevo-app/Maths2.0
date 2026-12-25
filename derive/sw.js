// DÉRIVE hors ligne. Ne touche qu'à ses propres fichiers : le reste du site a son propre cache.
const C="derive-47fcd0de69",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("derive-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;const cle=r.mode==="navigate"?"./":u.origin+u.pathname;
  e.respondWith(caches.open(C).then(async c=>{const g=await c.match(cle);if(g)return g;const n=await fetch(r);if(n.ok&&!n.redirected)await c.put(cle,n.clone());return n;}));});
