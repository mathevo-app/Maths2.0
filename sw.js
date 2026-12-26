const CACHE = "mathevo-runtime-44086611";
// Formules MathJax : hébergées sur un CDN, mémorisées à part pour que le hors ligne les garde d'une version à l'autre.
const CDN_CACHE = "mathevo-cdn-v1";
const MATHJAX = ["https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js", "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"];
// Le jeu DÉRIVE et l'application des parents ont leur propre service worker et leur propre cache, sur la même adresse : on n'y touche pas.
const VOISINS = ["derive", "parents"];
const isVoisin = url => VOISINS.some(nom => url.pathname.startsWith(new URL(nom + "/", self.location.href).pathname));
const isMathJax = url => /^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(url.hostname) && /mathjax/i.test(url.pathname);
const CORE = ["./","./index.html","./app.html","./app-notebook.html","./landing.html","./privacy.html","./legal.html","./manifest.webmanifest","./assets/icon.svg","./assets/icon-192.png","./assets/apple-touch-icon.png","./assets/derive.jpg?v=1","./prefs.js?v=2255c972","./style.css?v=34bcadf4","./onboarding.css?v=e0b4529a","./design.css?v=fb7c3ba1","./brevet.css?v=5c7c14ff","./devices.css?v=564155ab","./visio.css?v=6887caf7","./coaching.css?v=6e9b759e","./exercise-pages.css?v=f824bfc9","./cahier.css?v=a769f120","./reperes.css?v=64144691","./atelier.css?v=ad683129","./suivi.css?v=4dc81c73","./config.js?v=2b1eaceb","./data.js?v=d7508b90","./curriculum.js?v=6d649cda","./course-revisions.js?v=8833b3f3","./exercise-revisions.js?v=696fd89a","./content-extra.js?v=fbd64fd0","./automatismes.js?v=12e45994","./levels-content.js?v=8454c8a5","./exercise-families.js?v=dcd4a8e5","./chains-core.js?v=dd351141","./chains-expertes.js?v=fecd88f0","./chains-prepa.js?v=b4efab84","./chains-lycee.js?v=77997ec6","./chains-suite.js?v=b7b1a986","./chains-sup.js?v=b729db00","./chains-proba.js?v=26dcf335","./chains-proba-spe.js?v=5ccad507","./chains-sup-plus.js?v=18344427","./chains-spe-plus.js?v=41e0a51b","./chains-recurrence.js?v=586f306f","./brevet-nombres.js?v=8cf85575","./brevet-fonctions.js?v=d6a71592","./brevet-geometrie.js?v=3c868c8b","./problemes-3eme.js?v=a5d13496","./problemes-seconde-premiere.js?v=a25457d7","./problemes-terminale.js?v=c90eeea9","./problemes-l1.js?v=a8a08de5","./problemes-spe.js?v=e7e0ae6d","./review-extra.js?v=9e0057f9","./corrections.js?v=4a3f3f46","./theme-ui.js?v=5d7838cc","./adaptive-engine/params.js?v=0186d531","./adaptive-engine/graph.js?v=0eea7045","./adaptive-engine/engine.js?v=4080cf22","./adaptive-engine/mathevo-adapter.js?v=6ca5e741","./adaptive-engine/proof.js?v=662403e2","./adaptive-ui.js?v=95984366","./store.js?v=87e0f1e6","./icones.js?v=bff80179","./vignettes.js?v=d5e10c24","./chapitres.js?v=f14c43d1","./parcours.js?v=41125681","./fiches.js?v=04e796a1","./fiches-college.js?v=af4eb391","./fiches-lycee.js?v=380c490e","./fiches-sup.js?v=a5307b28","./preuves.js?v=c93323b6","./preuves-contenu.js?v=47ce35ed","./lab/math.js?v=b30141e9","./entrainement.js?v=d81b834d","./entrainement-lycee.js?v=b70840a1","./entrainement-sup.js?v=e2fa8177","./entrainement-plus-3eme.js?v=2de0d81d","./entrainement-plus-lycee.js?v=1ab54f88","./entrainement-plus-terminale.js?v=fe68e9b6","./entrainement-plus-sup.js?v=051d572b","./tutor.js?v=17d4bd37","./tutor-tools.js?v=4a1707fa","./skills-more.js?v=a8937542","./skills.js?v=c6e14298","./skills-ui.js?v=0a0099bd","./proof-flow.js?v=3d06eb99","./formules.js?v=57a37998","./lignes.js?v=12d2fc4f","./math-render.js?v=4bf86b49","./videos.js?v=9a911185","./schemas.js?v=5b952fdf","./schemas-lycee.js?v=e47311b0","./schemas-sup.js?v=257acae9","./figures.js?v=13979357","./figures-lycee.js?v=b150c001","./figures-sup.js?v=7a075ce6","./course-pages.js?v=7a05614c","./lab-loader.js?v=6bfa4565","./locales.js?v=955da5a0","./locales-extra.js?v=c3eafd47","./locales-atelier.js?v=fc3deb9a","./i18n.js?v=9b49e61f","./content-i18n/en.js?v=cf3492d4","./content-i18n/es.js?v=74aa7d22","./content-i18n/pt.js?v=23dd80c5","./content-i18n/de.js?v=4966eebe","./content-i18n/it.js?v=75cc844c","./content-i18n.js?v=60e0b7d8","./plans.js?v=acf528ef","./premium-preview.js?v=960ba3a0","./sujets.js?v=942c91f9","./sujets-blancs.js?v=235e8ddb","./sujets-blancs-2.js?v=11a441b6","./app.js?v=5f8e0792","./carnet.js?v=5b4706e8","./acces.js?v=5202bf0a","./impression.js?v=0234fa65","./clavier.js?v=e288492c","./entrainement-page.js?v=1f4d3ea3","./controles.js?v=033c95ec","./fiches-page.js?v=c2e8fc0f","./preuves-page.js?v=d8a930f4","./defis.js?v=cb23b6e2","./recherche.js?v=98b4a89e","./agenda.js?v=4d10e886","./accueil.js?v=64ceaa24","./revisions.js?v=f4d2fabd","./progression.js?v=df1331e2","./onboarding.js?v=2a1c226c","./account.js?v=8f106839","./transitions.js?v=40c2aaad","./devices.js?v=f1c1243e","./visio.js?v=594179e1","./coaching-content.js?v=1556951e","./coaching.js?v=430f7ced","./suivi.js?v=2f6d9cb7","./settings.js?v=a784e4ba","./math-bg.js?v=d5323845","./reperes.js?v=5ee6c148","./ui-polish.js?v=0b88004e","./plein-ecran.js?v=19adda4c","./lab/plot.js?v=b30141e9","./lab/shell.js?v=b30141e9","./lab/college.js?v=b30141e9","./lab/lycee.js?v=b30141e9","./lab/analysis.js?v=b30141e9","./lab/algebra.js?v=b30141e9","./lab/sup.js?v=b30141e9","./assets/fonts/inter-latin-wght-normal.woff2","./assets/fonts/katex-main-regular.woff2","./assets/fonts/katex-math-italic.woff2","./assets/fonts/playwrite-fr-moderne-latin-400-normal.woff2"];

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
    await Promise.all(keys.filter(key => key !== CACHE && key !== CDN_CACHE && !VOISINS.some(nom => key.startsWith(nom + "-"))).map(key => caches.delete(key)));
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
  // Première visite du jeu ou du suivi des parents : le navigateur s'en charge, sans copie ici (le jeu pèse 2,7 Mo).
  if (isVoisin(requested)) return;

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
      const needed = await Promise.all(["./app.html", "./app.js?v=5f8e0792", "./style.css?v=34bcadf4"].map(url => cache.match(url)));
      port.postMessage({ ready: needed.every(Boolean), files: keys.length, mathjax: formulas, cache: CACHE });
    } catch (error) { port.postMessage(type === "offline-prepare" ? { ok: false } : { ready: false, files: 0, mathjax: false }); }
  })());
});
