const CACHE = "mathevo-runtime-f7caabca";
// Formules MathJax : hébergées sur un CDN, mémorisées à part pour que le hors ligne les garde d'une version à l'autre.
const CDN_CACHE = "mathevo-cdn-v1";
const MATHJAX = ["https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js", "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"];
const isMathJax = url => /^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(url.hostname) && /mathjax/i.test(url.pathname);
const CORE = ["./","./index.html","./app.html","./app-notebook.html","./landing.html","./privacy.html","./legal.html","./manifest.webmanifest","./assets/icon.svg","./assets/icon-192.png","./assets/apple-touch-icon.png","./prefs.js?v=2255c972","./style.css?v=f9fa1c63","./onboarding.css?v=a988df83","./design.css?v=fb7c3ba1","./brevet.css?v=5bc3c9b0","./devices.css?v=00489407","./visio.css?v=2ceb2e83","./coaching.css?v=065fec2e","./exercise-pages.css?v=3d4aa723","./cahier.css?v=e2501300","./reperes.css?v=905d95a6","./config.js?v=c285bb07","./data.js?v=7127db79","./curriculum.js?v=6d649cda","./course-revisions.js?v=8833b3f3","./exercise-revisions.js?v=754b250c","./content-extra.js?v=90ceb694","./automatismes.js?v=12e45994","./levels-content.js?v=8454c8a5","./exercise-families.js?v=e845389a","./chains-core.js?v=016cfe1d","./chains-expertes.js?v=0387acef","./chains-prepa.js?v=8315c747","./chains-lycee.js?v=e6b3eacd","./chains-suite.js?v=fa1b0e46","./chains-sup.js?v=efe071d6","./chains-proba.js?v=cc355a52","./chains-proba-spe.js?v=898ac66d","./chains-sup-plus.js?v=a0fca279","./chains-spe-plus.js?v=4151091c","./chains-recurrence.js?v=0ddc91a5","./brevet-nombres.js?v=fc4e4f5b","./brevet-fonctions.js?v=b3af3049","./brevet-geometrie.js?v=e5c0f1bd","./problemes-3eme.js?v=a5d13496","./problemes-seconde-premiere.js?v=a25457d7","./problemes-terminale.js?v=c90eeea9","./problemes-l1.js?v=a8a08de5","./problemes-spe.js?v=e7e0ae6d","./review-extra.js?v=9e0057f9","./corrections.js?v=4a3f3f46","./theme-ui.js?v=19c8479f","./adaptive-engine/params.js?v=0186d531","./adaptive-engine/graph.js?v=0eea7045","./adaptive-engine/engine.js?v=1c8d7528","./adaptive-engine/mathevo-adapter.js?v=6a07bc0d","./adaptive-engine/proof.js?v=55b4cea6","./adaptive-ui.js?v=b80f31b8","./store.js?v=9f1a9517","./icones.js?v=70b279db","./vignettes.js?v=d5e10c24","./lab/math.js?v=fbc148b0","./entrainement.js?v=d81b834d","./entrainement-lycee.js?v=1bef6771","./entrainement-sup.js?v=ed2a0c8b","./tutor.js?v=17d4bd37","./tutor-tools.js?v=4a1707fa","./skills-more.js?v=a8937542","./skills.js?v=c6e14298","./skills-ui.js?v=0a0099bd","./proof-flow.js?v=3d06eb99","./formules.js?v=a07a6258","./math-render.js?v=1ba943c7","./videos.js?v=9a911185","./schemas.js?v=5b952fdf","./schemas-lycee.js?v=e47311b0","./schemas-sup.js?v=257acae9","./figures.js?v=34da1fcc","./figures-lycee.js?v=b150c001","./figures-sup.js?v=7a075ce6","./course-pages.js?v=389a765a","./lab-loader.js?v=b77287b9","./locales.js?v=c3c0617a","./locales-extra.js?v=09e263e6","./i18n.js?v=cacff095","./content-i18n/en.js?v=cf3492d4","./content-i18n/es.js?v=74aa7d22","./content-i18n/pt.js?v=23dd80c5","./content-i18n/de.js?v=4966eebe","./content-i18n/it.js?v=75cc844c","./content-i18n.js?v=60e0b7d8","./plans.js?v=a3883447","./premium-preview.js?v=2ea5bc29","./sujets.js?v=f81aaaba","./sujets-blancs.js?v=fc6701de","./app.js?v=af4ca0f1","./clavier.js?v=e288492c","./entrainement-page.js?v=8489f13b","./accueil.js?v=947544fe","./onboarding.js?v=29148980","./account.js?v=ee25fc1b","./transitions.js?v=40c2aaad","./devices.js?v=30b40416","./visio.js?v=594179e1","./coaching-content.js?v=1556951e","./coaching.js?v=e3f6e4fe","./settings.js?v=a784e4ba","./math-bg.js?v=9d6542bc","./reperes.js?v=02c7c433","./ui-polish.js?v=0b88004e","./plein-ecran.js?v=19adda4c","./lab/plot.js?v=fbc148b0","./lab/shell.js?v=fbc148b0","./lab/analysis.js?v=fbc148b0","./lab/algebra.js?v=fbc148b0","./assets/fonts/inter-latin-wght-normal.woff2","./assets/fonts/katex-main-regular.woff2","./assets/fonts/katex-math-italic.woff2","./assets/fonts/playwrite-fr-moderne-latin-400-normal.woff2"];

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
      const needed = await Promise.all(["./app.html", "./app.js?v=af4ca0f1", "./style.css?v=f9fa1c63"].map(url => cache.match(url)));
      port.postMessage({ ready: needed.every(Boolean), files: keys.length, mathjax: formulas, cache: CACHE });
    } catch (error) { port.postMessage(type === "offline-prepare" ? { ok: false } : { ready: false, files: 0, mathjax: false }); }
  })());
});
