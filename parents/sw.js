/* Suivi des parents, hors ligne. Ne touche qu'à ses propres fichiers et à son propre cache : MathEvo et DÉRIVE ont les leurs.
   Le nom du cache et la liste des fichiers sont remplis par scripts/version.cjs. Le résumé de l'élève ne passe jamais par ce cache. */
const CACHE = "parents-89d51e1b", CORE = ["./","parents.css?v=2ba09bf1","../config.js?v=2b1eaceb","../icones.js?v=bff80179","textes.js?v=f38c1a1a","notions.js?v=0b3944b5","parents.js?v=482571c7","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","../assets/fonts/inter-latin-wght-normal.woff2","../assets/fonts/playwrite-fr-moderne-latin-400-normal.woff2"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => Promise.all(CORE.map(async url => {
  const r = await fetch(url, { cache: "reload" }); if (!r.ok) throw new Error("Préchargement impossible : " + url);
  // Une réponse redirigée ne peut pas servir une navigation : on en garde une copie propre.
  await cache.put(url, r.redirected ? new Response(await r.blob(), { status: 200, headers: r.headers }) : r);
}))).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("parents-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  const r = event.request; if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === "navigate") {
    // La page publiée d'abord ; sans réponse en quatre secondes, celle de l'appareil. L'adresse contient le lien secret : elle n'est jamais mise en cache.
    event.respondWith((async () => {
      const locale = () => caches.open(CACHE).then(c => c.match("./"));
      try { const n = await Promise.race([fetch(r, { cache: "no-store" }), new Promise((_, ko) => setTimeout(ko, 4000, new Error("lent")))]); if (n.ok || n.type === "opaqueredirect") return n; return await locale() || n; }
      catch (error) { return await locale() || Response.error(); }
    })());
    return;
  }
  event.respondWith(caches.open(CACHE).then(async c => await c.match(r) || fetch(r)));
});
