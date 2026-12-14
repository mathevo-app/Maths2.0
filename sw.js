const CACHE = "mathevo-runtime-v140";
const CORE = ["./","./index.html","./app.html","./app-notebook.html","./landing.html","./privacy.html","./legal.html","./manifest.webmanifest","./assets/icon.svg","./data.js?v=20261208-j2","./curriculum.js","./design.css?v=20261213-b1","./ui-polish.js?v=20261212-a1","./onboarding.css?v=20261211-a1","./onboarding.js?v=20261213-b1","./style.css?v=20261213-b1","./config.js?v=20261212-e1","./course-revisions.js?v=20261201-p3","./exercise-revisions.js?v=20261201-p3","./adaptive-engine/params.js?v=20261201-p5","./adaptive-engine/graph.js?v=20261213-b1","./adaptive-engine/engine.js?v=20261201-p5","./adaptive-engine/mathevo-adapter.js?v=20261213-b1","./adaptive-engine/proof.js?v=20261201-p5","./adaptive-ui.js?v=20261201-p5","./store.js?v=20261201-p5","./tutor.js?v=20261204-s1","./tutor-tools.js?v=20261212-a1","./skills.js?v=20261203-t1","./skills-ui.js?v=20261203-t1","./proof-flow.js?v=20261201-p3","./math-render.js?v=20261213-b1","./videos.js?v=20261213-b1","./lab-loader.js?v=20261212-d1","./prefs.js?v=20261204-t1","./locales.js?v=20261212-a1","./i18n.js?v=20261213-a1","./settings.js?v=20261212-c1","./premium-preview.js?v=20261212-f1","./app.js?v=20261213-b1","./account.js?v=20261212-f1","./lab/math.js?v=20261212-d1","./lab/plot.js?v=20261212-d1","./lab/shell.js?v=20261212-d1","./lab/analysis.js?v=20261212-d1","./lab/algebra.js?v=20261212-d1","./locales-extra.js?v=20261213-a1","./content-i18n.js?v=20261207-n1","./content-i18n/en.js?v=20261204-t3","./content-i18n/es.js?v=20261204-t3","./content-i18n/pt.js?v=20261204-t3","./content-i18n/de.js?v=20261204-t3","./content-i18n/it.js?v=20261204-t3","./assets/icon-192.png","./assets/apple-touch-icon.png","./content-extra.js?v=20261204-t3","./automatismes.js?v=20261204-t3","./course-pages.js?v=20261204-t4","./chains-core.js?v=20261208-g9","./chains-expertes.js?v=20261208-c1","./chains-prepa.js?v=20261208-c1","./chains-lycee.js?v=20261208-f1","./chains-suite.js?v=20261208-k1","./chains-sup.js?v=20261213-b1","./review-extra.js?v=20261213-a1","./skills-more.js?v=20261213-b1","./theme-ui.js?v=20261213-b1","./math-bg.js?v=20261213-a1","./levels-content.js?v=20261207-n1","./exercise-families.js?v=20261207-n1","./transitions.js?v=20261211-a1","./brevet-fonctions.js?v=20261213-b1","./brevet-geometrie.js?v=20261213-b1","./brevet-nombres.js?v=20261213-b1","./brevet.css?v=20261213-b1","./brevet.js?v=20261213-b1","./corrections.js?v=20261213-b1"];

self.addEventListener("install", event => {
  self.skipWaiting();
  // Certains hébergeurs redirigent « page.html » vers « page » : une réponse redirigée ne peut pas servir une navigation,
  // on en garde donc une copie propre.
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(CORE.map(async url => {
    const response = await fetch(url, { cache: "reload" });
    if (!response.ok) throw new Error("Échec du préchargement : " + url);
    await cache.put(url, response.redirected ? new Response(await response.blob(), { status: 200, headers: response.headers }) : response);
  }))));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  // Un fichier versionné (?v=…) ne change pas : réponse immédiate depuis le cache, actualisé en arrière-plan.
  if (request.mode !== "navigate" && !request.headers.has("range") && new URL(request.url).searchParams.has("v")) {
    const fresh = fetch(request, { cache: "no-cache" }).then(async response => {
      if (response && response.ok) await (await caches.open(CACHE)).put(request, response.clone());
      return response;
    });
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || fresh.catch(async error => {
      const fallback = await caches.match(request, { ignoreSearch: true });
      if (fallback) return fallback;
      throw error;
    })));
    return;
  }

  // Pages : toujours vérifier la version publiée en ligne avant d'utiliser le cache.
  event.respondWith((async () => {
    try {
      const response = await fetch(request, { cache: "no-store" });
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;
      if (request.mode === "navigate") {
        // Adresse sans « .html » (hébergeur qui la retire) : la page est mémorisée avec son extension.
        const path = new URL(request.url).pathname;
        const withExtension = /\/[^/.]+$/.test(path) ? await caches.match(new URL(path + ".html", request.url).href) : null;
        return withExtension || caches.match("./index.html");
      }
      throw error;
    }
  })());
});