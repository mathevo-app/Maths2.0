// DÉRIVE hors ligne. Ne touche qu'à ses propres fichiers : le reste du site a son propre cache.
const C="derive-bec1be338a",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
// Nouvelle version installée : la page ouverte est prévenue. Si elle répond, elle se rechargera d'elle-même à l'écran titre, jamais en pleine partie.
// Sans réponse, c'est une page d'avant cette règle : on la recharge d'ici. Pas d'attente sur navigate : sa requête ne passe qu'une fois l'activation finie.
const previens=async c=>{const su=await new Promise(ok=>{const m=new MessageChannel();m.port1.onmessage=()=>ok(true);setTimeout(()=>ok(false),2500);c.postMessage("maj",[m.port2]);});if(!su)c.navigate(c.url).catch(()=>{});};
self.addEventListener("activate",e=>e.waitUntil((async()=>{const v=(await caches.keys()).filter(x=>x.startsWith("derive-")&&x!==C);await Promise.all(v.map(x=>caches.delete(x)));await self.clients.claim();if(v.length)await Promise.all((await self.clients.matchAll({type:"window"})).map(previens));})()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;const cle=r.mode==="navigate"?"./":u.origin+u.pathname;
  e.respondWith(caches.open(C).then(async c=>{const g=await c.match(cle);if(g)return g;const n=await fetch(r);if(n.ok&&!n.redirected)await c.put(cle,n.clone());return n;}));});
