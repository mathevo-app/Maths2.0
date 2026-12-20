const CACHE = "mathevo-runtime-v150";
// Formules MathJax : hébergées sur un CDN, mémorisées à part pour que le hors ligne les garde d'une version à l'autre.
const CDN_CACHE = "mathevo-cdn-v1";
const MATHJAX = ["https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js", "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"];
const isMathJax = url => /^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(url.hostname) && /mathjax/i.test(url.pathname);
const CORE = ["./","./index.html","./app.html","./app-notebook.html","./landing.html","./privacy.html","./legal.html","./manifest.webmanifest","./assets/icon.svg","./data.js?v=20261208-j2","./curriculum.js","./design.css?v=20261218-a1","./ui-polish.js?v=20261212-a1","./onboarding.css?v=20261211-a1","./onboarding.js?v=20261213-b1","./style.css?v=20261213-b1","./config.js?v=20261212-e1","./course-revisions.js?v=20261201-p3","./exercise-revisions.js?v=20261201-p3","./adaptive-engine/params.js?v=20261201-p5","./adaptive-engine/graph.js?v=20261213-b1","./adaptive-engine/engine.js?v=20261201-p5","./adaptive-engine/mathevo-adapter.js?v=20261213-b1","./adaptive-engine/proof.js?v=20261201-p5","./adaptive-ui.js?v=20261201-p5","./store.js?v=20261201-p5","./tutor.js?v=20261204-s1","./tutor-tools.js?v=20261212-a1","./skills.js?v=20261203-t1","./skills-ui.js?v=20261203-t1","./proof-flow.js?v=20261201-p3","./math-render.js?v=20261213-b1","./videos.js?v=20261213-b1","./lab-loader.js?v=20261212-d1","./prefs.js?v=20261218-a1","./locales.js?v=20261212-a1","./i18n.js?v=20261213-a1","./devices.js?v=20261216-b1","./devices.css?v=20261216-a1","./visio.js?v=20261216-c1","./visio.css?v=20261216-c1","./exercise-pages.css?v=20261218-b1","./chains-proba.js?v=20261216-a1","./chains-proba-spe.js?v=20261216-c1","./chains-sup-plus.js?v=20261216-c1","./chains-spe-plus.js?v=20261216-c1","./chains-recurrence.js?v=20261218-a1","./settings.js?v=20261216-a1","./plans.js?v=20261218-c1","./premium-preview.js?v=20261218-c1","./coaching.css?v=20261218-c2","./coaching-content.js?v=20261218-c1","./coaching.js?v=20261220-s1","./app.js?v=20261218-c1","./account.js?v=20261218-c2","./lab/math.js?v=20261212-d1","./lab/plot.js?v=20261212-d1","./lab/shell.js?v=20261212-d1","./lab/analysis.js?v=20261212-d1","./lab/algebra.js?v=20261212-d1","./locales-extra.js?v=20261217-a2","./content-i18n.js?v=20261207-n1","./content-i18n/en.js?v=20261204-t3","./content-i18n/es.js?v=20261204-t3","./content-i18n/pt.js?v=20261204-t3","./content-i18n/de.js?v=20261204-t3","./content-i18n/it.js?v=20261204-t3","./assets/icon-192.png","./assets/apple-touch-icon.png","./content-extra.js?v=20261204-t3","./automatismes.js?v=20261204-t3","./course-pages.js?v=20261204-t4","./chains-core.js?v=20261208-g9","./chains-expertes.js?v=20261208-c1","./chains-prepa.js?v=20261208-c1","./chains-lycee.js?v=20261208-f1","./chains-suite.js?v=20261208-k1","./chains-sup.js?v=20261216-c1","./review-extra.js?v=20261213-a1","./skills-more.js?v=20261213-b1","./theme-ui.js?v=20261213-b1","./math-bg.js?v=20261218-a1","./levels-content.js?v=20261207-n1","./exercise-families.js?v=20261207-n1","./transitions.js?v=20261211-a1","./brevet-fonctions.js?v=20261213-b1","./brevet-geometrie.js?v=20261213-b1","./brevet-nombres.js?v=20261213-b1","./brevet.css?v=20261213-b1","./brevet.js?v=20261213-b1","./corrections.js?v=20261213-b1"];

self.addEventListener("install", event => {
  self.skipWaiting();
  // Certains hébergeurs redirigent « page.html » vers « page » : une réponse redirigée ne peut pas servir une navigation,
  // on en garde donc une copie propre. Un fichier secondaire manquant n'empêche plus l'installation hors ligne.
  const ESSENTIAL = /\/(app\.html|index\.html)|app\.js|style\.css|data\.js|sw\.js/;
  event.waitUntil(caches.open(CACHE).then(async cache => {
    const results = await Promise.allSettled(CORE.map(async url => {
      const response = await fetch(url, { cache: "reload" });
      if (!response.ok) throw new Error("Échec du préchargement : " + url);
      await cache.put(url, response.redirected ? new Response(await response.blob(), { status: 200, headers: response.headers }) : response);
    }));
    const missing = results.findIndex((result, i) => result.status === "rejected" && ESSENTIAL.test(CORE[i]));
    if (missing >= 0) throw new Error("Préchargement impossible : " + CORE[missing]);
  }));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE && key !== CDN_CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const requested = new URL(request.url);
  if (requested.origin !== self.location.origin) {
    // MathJax : réponse mémorisée d'abord, réseau sinon (et on la garde pour le hors ligne).
    if (isMathJax(requested)) event.respondWith(caches.open(CDN_CACHE).then(async cache => {
      const hit = await cache.match(request);
      if (hit) return hit;
      const response = await fetch(request);
      if (response && response.ok && response.type !== "opaque") cache.put(request, response.clone());
      return response;
    }));
    return;
  }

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
// Dialogue avec la page : état du hors ligne, et préparation à la demande (formules comprises).
self.addEventListener("message", event => {
  const port = event.ports && event.ports[0], type = event.data && event.data.type;
  if (!port || (type !== "offline-status" && type !== "offline-prepare")) return;
  event.waitUntil((async () => {
    try {
      if (type === "offline-prepare") {
        const cdn = await caches.open(CDN_CACHE), cache = await caches.open(CACHE);
        let ok = true;
        for (const url of MATHJAX) if (!(await cdn.match(url))) {
          try { const response = await fetch(url, { mode: "cors", credentials: "omit" }); if (response.ok) { await cdn.put(url, response); break; } } catch (error) { ok = false; }
        }
        for (const url of CORE) if (!(await cache.match(url))) {
          try { const response = await fetch(url, { cache: "reload" }); if (response.ok) await cache.put(url, response); else ok = false; } catch (error) { ok = false; }
        }
        port.postMessage({ ok });
        return;
      }
      const cache = await caches.open(CACHE), cdn = await caches.open(CDN_CACHE);
      const keys = await cache.keys(), formulas = (await cdn.keys()).length > 0;
      const needed = await Promise.all(["./app.html", "./app.js?v=20261218-c1", "./style.css?v=20261213-b1"].map(url => cache.match(url)));
      port.postMessage({ ready: needed.every(Boolean), files: keys.length, mathjax: formulas, cache: CACHE });
    } catch (error) { port.postMessage(type === "offline-prepare" ? { ok: false } : { ready: false, files: 0, mathjax: false }); }
  })());
});
