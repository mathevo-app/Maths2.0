/* Modes appareil (téléphone, tablette, ordinateur), plein écran des feuilles manuscrites et mode hors ligne.
   Chargé après app.js, avant settings.js. Aucune donnée envoyée : tout reste dans ce navigateur. */
(function (root) {
  "use strict";
  const KEY = "mathevo_device_v1";
  const MODES = ["auto", "phone", "tablet", "desktop"];
  const LABELS = { phone: "Téléphone", tablet: "Tablette", desktop: "Ordinateur" };

  // Appareil le plus probable d'après la taille de la fenêtre et le type de pointeur.
  function detect(env) {
    const short = Math.min(env.width, env.height);
    if (env.coarse) return short < 600 ? "phone" : "tablet";
    return env.width < 700 ? "phone" : env.width < 1024 ? "tablet" : "desktop";
  }
  const api = { KEY, MODES, LABELS, detect };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!root.document) return;

  const doc = root.document, html = doc.documentElement;
  const $ = (selector, scope) => (scope || doc).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || doc).querySelectorAll(selector));
  const listeners = [];
  const App = () => root.MathEvoNav;

  function load() {
    try {
      const value = JSON.parse(root.localStorage.getItem(KEY) || "{}");
      return { mode: MODES.includes(value.mode) ? value.mode : "auto", offline: value.offline === true };
    } catch (error) { return { mode: "auto", offline: false }; }
  }
  let cfg = load();
  const save = () => { try { root.localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (error) { /* stockage indisponible : réglage gardé en mémoire */ } };
  const environment = () => ({ width: root.innerWidth, height: root.innerHeight, coarse: !!root.matchMedia && root.matchMedia("(pointer: coarse)").matches });
  const detected = () => detect(environment());
  const effective = () => cfg.mode === "auto" ? detected() : cfg.mode;
  const isOffline = () => cfg.offline || root.navigator.onLine === false;

  function toast(message) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    setTimeout(() => node.classList.remove("show"), 3200);
  }
  const make = markup => { const box = doc.createElement("div"); box.innerHTML = markup.trim(); return box.firstElementChild; };

  /* ───────── Mode appareil ───────── */
  function applyDevice() {
    const device = effective();
    html.dataset.device = device;
    html.dataset.deviceMode = cfg.mode;
    $$(".dv-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.dvView === currentView()));
    decorateExercise();
  }
  const currentView = () => ($(".view.active")?.id || "view-home").replace("view-", "");
  function emit() { listeners.forEach(listener => listener({ ...cfg, device: effective() })); }
  function setMode(mode) { if (!MODES.includes(mode)) return; cfg.mode = mode; save(); applyDevice(); emit(); }
  function setOffline(value) {
    cfg.offline = !!value; save(); applyOffline(); emit();
    toast(cfg.offline ? "Mode hors ligne activé : tes cours, exercices, révisions et notes restent disponibles." : "Mode hors ligne désactivé.");
  }

  function buildTabbar() {
    if ($(".dv-tabbar")) return;
    const tabs = [["home", "⌂", "Accueil"], ["review", "⟳", "Réviser"], ["exercises", "⌘", "Exercices"], ["courses", "▤", "Cours"], ["menu", "☰", "Menu"]];
    const bar = make('<nav class="dv-tabbar" aria-label="Navigation rapide">' + tabs.map(([view, glyph, label]) =>
      '<button type="button" class="dv-tab" data-dv-view="' + view + '"><span aria-hidden="true">' + glyph + '</span>' + label + '</button>').join("") + '</nav>');
    bar.addEventListener("click", event => {
      const tab = event.target.closest(".dv-tab");
      if (!tab) return;
      if (tab.dataset.dvView === "menu") $("#mobileMenu")?.click();
      else App()?.go(tab.dataset.dvView);
    });
    doc.body.appendChild(bar);
  }

  // Téléphone : des séances courtes, sans rédaction.
  function buildQuick() {
    const home = $("#view-home");
    if (!home || $("#dvQuick")) return;
    const card = make('<section class="dv-quick panel" id="dvQuick" aria-label="Séance éclair"><div class="eyebrow">SUR TÉLÉPHONE</div><h3>Séance éclair</h3>' +
      '<p class="subtle">Des questions courtes, sans rédaction : parfait pour cinq minutes dans le bus.</p>' +
      '<div class="dv-quick-grid"><button type="button" class="btn primary" data-dv-quick="review">⟳ Révisions éclair</button>' +
      '<button type="button" class="btn ghost" data-dv-quick="exercise">⌘ Un exercice rapide</button>' +
      '<button type="button" class="btn ghost" data-dv-quick="progress">▥ Ma progression</button></div></section>');
    const hero = $(".hero", home);
    if (hero) hero.after(card); else home.prepend(card);
    card.addEventListener("click", event => {
      const button = event.target.closest("[data-dv-quick]");
      if (!button) return;
      const nav = App();
      if (!nav) return;
      if (button.dataset.dvQuick === "review") nav.go("review");
      else if (button.dataset.dvQuick === "progress") nav.go("progress");
      else quickExercise(nav);
    });
  }
  function quickExercise(nav) {
    const solved = new Set(nav.solved());
    const level = $("#navLevel")?.value || "";
    const all = (root.EXERCISES || []).filter(e => e.difficulty === "Facile" && !solved.has(e.id));
    const mine = level ? all.filter(e => nav.exerciseLevelOf(e) === level) : all;
    const pool = mine.length ? mine : all;
    if (!pool.length) { toast("Tu as résolu tous les exercices faciles : passe aux révisions."); nav.go("review"); return; }
    nav.openExercise(pool[Math.floor(Math.random() * pool.length)].id);
    nav.go("exercises");
  }

  // Adapte la page d'un exercice à l'appareil : réponse courte sur téléphone, rédaction sur tablette, raccourcis sur ordinateur.
  function decorateExercise() {
    const detail = $("#exerciseDetail");
    const details = detail && $(".exercise-notebook-details", detail);
    if (!detail || !details) return;
    const device = effective();
    $$(".dv-note, .dv-write-cta, .dv-keys", detail).forEach(node => { if (node.dataset.dvDevice !== device) node.remove(); });
    if (device === "phone" && !$(".dv-note", detail)) {
      const quick = /Facile/.test($(".detail-top .tag", detail)?.textContent || "");
      const note = make('<p class="dv-note" data-dv-device="phone">' + (quick
        ? "Exercice rapide : cherche de tête, puis affiche l'indice ou la correction pour t'évaluer."
        : "Cet exercice demande de la réflexion : lis l'énoncé et les indices ici, puis rédige-le sur tablette ou ordinateur.") + '</p>');
      ($(".detail-top", detail) || detail.firstElementChild).after(note);
    }
    if (device === "tablet" && !$(".dv-write-cta", detail)) {
      if (!details.dataset.dvSeen) { details.dataset.dvSeen = "1"; details.open = true; }
      const cta = make('<button type="button" class="btn primary dv-write-cta" data-dv-device="tablet">✎ Écrire ma démarche en plein écran</button>');
      cta.onclick = () => { details.open = true; const host = $("#exerciseNotebook"); if (host) enter(host); };
      details.before(cta);
    }
    if (device === "desktop" && !$(".dv-keys", detail)) {
      details.before(make('<p class="dv-keys" data-dv-device="desktop">Raccourcis : <kbd>H</kbd> indice · <kbd>S</kbd> correction · <kbd>N</kbd> notes manuscrites · <kbd>F</kbd> plein écran</p>'));
    }
  }

  /* ───────── Plein écran des feuilles manuscrites ───────── */
  let active = null;
  function briefFor(host) {
    let source = null, title = "Énoncé";
    if (host.id === "exerciseNotebook") { const detail = $("#exerciseDetail"); source = detail && $(".question-box", detail); title = $("h2", detail || doc)?.textContent || "Exercice"; }
    else if (host.id === "examNotebook") { source = $("#examSubjectPreview"); title = "Sujet de l'examen"; }
    else if (host.id === "colleNotebook") { source = $("#colleSubject"); title = "Sujet de colle"; }
    if (!source || source.hidden || !source.textContent.trim() && !$("img", source)) return null;
    const copy = source.cloneNode(true);
    $$(".exam-correction", copy).forEach(node => node.remove());
    // Les formules en SVG gardent leurs identifiants (elles s'y réfèrent) ; les autres sont retirés pour éviter les doublons.
    $$("[id]", copy).forEach(node => { if (!node.closest("svg")) node.removeAttribute("id"); });
    return { title, node: copy, long: source.textContent.trim().length > 900 || !!$("img", source) };
  }

  function enter(host) {
    if (active || !host || !$(".notebook-canvas", host)) return;
    const canvas = $(".notebook-canvas", host);
    const marker = doc.createComment("plein-ecran");
    host.before(marker);
    const info = briefFor(host);
    const bar = make('<div class="nb-fs-bar"><b class="nb-fs-title"></b><span class="nb-fs-actions">' +
      (info ? '<button type="button" class="btn ghost" data-fs="brief" aria-expanded="true">Énoncé</button>' : "") +
      '<button type="button" class="btn ghost" data-fs="fit">Largeur</button>' +
      '<button type="button" class="btn primary" data-fs="exit">✕ Quitter</button></span></div>');
    $(".nb-fs-title", bar).textContent = info ? info.title : "Feuille de travail";
    const stage = make('<div class="nb-fs-stage"></div>');
    canvas.before(stage);
    stage.appendChild(canvas);
    host.prepend(bar);
    let brief = null;
    if (info) {
      brief = make('<div class="nb-fs-brief"></div>');
      brief.appendChild(info.node);
      bar.after(brief);
      if (info.long) { brief.hidden = true; $('[data-fs="brief"]', bar).setAttribute("aria-expanded", "false"); }
    }
    host.dataset.fit = root.innerWidth > root.innerHeight ? "width" : "page";
    $('[data-fs="fit"]', bar).textContent = host.dataset.fit === "page" ? "Largeur" : "Page entière";
    host.classList.add("nb-full");
    doc.body.appendChild(host);
    html.classList.add("nb-lock");
    const fit = () => stage.style.setProperty("--nb-h", Math.max(200, stage.clientHeight - 16) + "px");
    const observer = root.ResizeObserver ? new root.ResizeObserver(fit) : null;
    if (observer) observer.observe(stage);
    fit();
    bar.addEventListener("click", event => {
      const button = event.target.closest("[data-fs]");
      if (!button) return;
      if (button.dataset.fs === "exit") exit();
      else if (button.dataset.fs === "fit") {
        host.dataset.fit = host.dataset.fit === "page" ? "width" : "page";
        button.textContent = host.dataset.fit === "page" ? "Largeur" : "Page entière";
        stage.scrollTop = 0; fit();
      } else if (brief) {
        brief.hidden = !brief.hidden;
        button.setAttribute("aria-expanded", String(!brief.hidden));
        fit();
      }
    });
    active = { host, marker, stage, bar, brief, observer, canvas };
    try { const request = host.requestFullscreen?.({ navigationUI: "hide" }); if (request?.catch) request.catch(() => {}); } catch (error) { /* plein écran du navigateur indisponible : la feuille couvre déjà la page */ }
  }

  function exit() {
    if (!active) return;
    const { host, marker, stage, bar, brief, observer, canvas } = active;
    active = null;
    if (observer) observer.disconnect();
    if (stage.isConnected && canvas.isConnected && stage.contains(canvas)) stage.before(canvas);
    stage.remove(); bar.remove(); if (brief) brief.remove();
    host.classList.remove("nb-full"); delete host.dataset.fit;
    html.classList.remove("nb-lock");
    if (marker.isConnected) marker.replaceWith(host); else host.remove();
    if (doc.fullscreenElement) { try { const done = doc.exitFullscreen(); if (done?.catch) done.catch(() => {}); } catch (error) { /* déjà quitté */ } }
  }
  doc.addEventListener("fullscreenchange", () => { if (active && !doc.fullscreenElement) exit(); });

  // Un bouton « Plein écran » dans la barre de chaque feuille manuscrite.
  function decorateNotebooks() {
    $$(".notebook-toolbar:not([data-dv])").forEach(toolbar => {
      toolbar.dataset.dv = "1";
      const button = make('<button type="button" class="btn ghost dv-fs-btn" title="Plein écran (F)">⤢ Plein écran</button>');
      button.onclick = () => enter(toolbar.parentElement);
      toolbar.prepend(button);
    });
  }

  /* ───────── Raccourcis clavier ───────── */
  const typing = target => !!target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable);
  doc.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      if (active && !typing(event.target) && (event.ctrlKey || event.metaKey)) {
        const key = event.key.toLowerCase();
        if (key === "z" && !event.shiftKey) { $("[data-note-undo]", active.host)?.click(); event.preventDefault(); }
        else if (key === "y" || (key === "z" && event.shiftKey)) { $("[data-note-redo]", active.host)?.click(); event.preventDefault(); }
      }
      return;
    }
    if (typing(event.target)) return;
    const key = event.key.toLowerCase();
    if (active) {
      if (event.key === "Escape") { exit(); event.preventDefault(); return; }
      const tools = { p: "pen", h: "highlighter", e: "eraser", r: "ruler" };
      if (tools[key]) { $('[data-note-tool="' + tools[key] + '"]', active.host)?.click(); event.preventDefault(); }
      else if (event.key === "ArrowLeft") $("[data-note-prev]", active.host)?.click();
      else if (event.key === "ArrowRight") $("[data-note-next]", active.host)?.click();
      else if (key === "f") exit();
      return;
    }
    if (effective() !== "desktop" || currentView() !== "exercises" || !$("#exerciseDetail #hintBtn")) return;
    if (key === "h") { $("#hintBtn")?.click(); event.preventDefault(); }
    else if (key === "s") { $("#solutionBtn")?.click(); event.preventDefault(); }
    else if (key === "n") { const details = $("#exerciseDetail .exercise-notebook-details"); if (details) { details.open = !details.open; event.preventDefault(); } }
    else if (key === "f") { const host = $("#exerciseNotebook"); if (host) { const details = host.closest("details"); if (details) details.open = true; enter(host); event.preventDefault(); } }
  });

  /* ───────── Mode hors ligne ───────── */
  const ONLINE_ONLY = "#askTutor,#sendProofReview,#submitIntelligentExam,#submitExamPhoto,#startIntelligentExam,#generateColle,#importExamUrl,[data-note-review],[data-view='tutor'],[data-go='tutor']";
  let banner = null;
  function buildBanner() {
    if (banner) return;
    banner = make('<div class="dv-offline-banner" id="dvOfflineBanner" role="status" hidden><span class="dv-dot" aria-hidden="true"></span><span data-dv-banner-text></span><button type="button" class="btn ghost" data-dv-hub>Ce qui marche</button></div>');
    const top = $(".topbar");
    if (top) top.after(banner); else ($(".main") || doc.body).prepend(banner);
    banner.addEventListener("click", event => { if (event.target.closest("[data-dv-hub]")) openHub(); });
  }
  function applyOffline() {
    buildBanner();
    const off = isOffline();
    html.dataset.offline = off ? "on" : "off";
    banner.hidden = !off;
    $("[data-dv-banner-text]", banner).textContent = cfg.offline ? "Mode hors ligne activé : cours, exercices, révisions et feuilles de notes fonctionnent." : "Pas de connexion : tout ce qui est déjà chargé reste utilisable.";
    $$(ONLINE_ONLY).forEach(node => node.setAttribute("aria-disabled", off ? "true" : "false"));
    $$("[data-dv-net]").forEach(node => { node.textContent = off ? (cfg.offline ? "hors ligne (forcé)" : "hors ligne") : "en ligne"; });
  }
  doc.addEventListener("click", event => {
    if (!isOffline()) return;
    const blocked = event.target.closest?.(ONLINE_ONLY);
    if (!blocked) return;
    event.preventDefault(); event.stopImmediatePropagation();
    toast("Cette fonction a besoin d'une connexion (tuteur IA, correction, génération). Tout le reste marche hors ligne.");
  }, true);
  // Mode forcé : plus aucun appel vers un autre site, pour travailler sans rien envoyer.
  if (root.fetch) {
    const nativeFetch = root.fetch.bind(root);
    root.fetch = function (input, init) {
      if (cfg.offline) {
        try {
          const url = new URL(typeof input === "string" ? input : input.url, root.location.href);
          if (url.origin !== root.location.origin) return Promise.reject(new TypeError("Mode hors ligne activé"));
        } catch (error) { /* adresse illisible : laisser le navigateur répondre */ }
      }
      return nativeFetch(input, init);
    };
  }
  root.addEventListener("online", () => { applyOffline(); if (!cfg.offline) toast("Connexion rétablie."); });
  root.addEventListener("offline", () => { applyOffline(); toast("Tu es hors ligne : tes cours, exercices et notes restent disponibles."); });

  function openHub() {
    if ($("#dvHub")) return;
    const cards = [["courses", "▤", "Cours", "Définitions, théorèmes et démonstrations"], ["exercises", "⌘", "Exercices", "Énoncés, indices et corrections"], ["review", "⟳", "Révisions", "Flashcards et automatismes"], ["sheet", "▢", "Feuille libre", "Écrire au stylet, plein écran"], ["visuals", "◔", "Laboratoire visuel", "Courbes et animations locales"], ["progress", "▥", "Ma progression", "Tout est enregistré sur l'appareil"]];
    const hub = make('<div class="dv-hub" id="dvHub" role="dialog" aria-modal="true" aria-labelledby="dvHubTitle"><div class="dv-hub-card"><div class="eyebrow">MODE HORS LIGNE</div><h2 id="dvHubTitle">Ce que tu peux faire sans connexion</h2>' +
      '<div class="dv-hub-grid">' + cards.map(([view, glyph, title, text]) => '<button type="button" class="dv-hub-item" data-dv-go="' + view + '"><span aria-hidden="true">' + glyph + '</span><b>' + title + '</b><small>' + text + '</small></button>').join("") + '</div>' +
      '<p class="subtle"><b>Demande une connexion :</b> tuteur IA, correction de copies (MathEvo Proof), examens blancs intelligents, colles générées, vidéos et synchronisation du compte. Tes réponses sont conservées et reprendront à la reconnexion.</p>' +
      '<div class="dv-hub-actions"><button type="button" class="btn ghost" data-dv-prepare>Préparer l’utilisation hors ligne</button><button type="button" class="btn primary" data-dv-close>Fermer</button></div><p class="subtle" data-dv-cache></p></div></div>');
    hub.addEventListener("click", event => {
      const go = event.target.closest("[data-dv-go]");
      if (go) { hub.remove(); App()?.go(go.dataset.dvGo); return; }
      if (event.target.closest("[data-dv-close]") || event.target === hub) hub.remove();
      else if (event.target.closest("[data-dv-prepare]")) prepare(hub);
    });
    doc.body.appendChild(hub);
    refreshCache(hub);
  }
  doc.addEventListener("keydown", event => { if (event.key === "Escape") $("#dvHub")?.remove(); });

  // Dialogue avec le service worker : l'application est-elle prête à fonctionner sans réseau ?
  async function worker() {
    if (!("serviceWorker" in root.navigator)) return null;
    try {
      // Juste après la première visite, le service worker s'installe encore : on l'attend quelques secondes.
      const registration = await Promise.race([root.navigator.serviceWorker.ready, new Promise(resolve => setTimeout(() => resolve(null), 8000))]);
      return registration?.active || null;
    } catch (error) { return null; }
  }
  async function ask(message) {
    const active = await worker();
    if (!active) return null;
    return new Promise(resolve => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(null), 20000);
      channel.port1.onmessage = event => { clearTimeout(timer); resolve(event.data); };
      active.postMessage(message, [channel.port2]);
    });
  }
  async function refreshCache(scope) {
    const nodes = $$("[data-dv-cache]", scope || doc);
    if (!nodes.length) return;
    const set = text => nodes.forEach(node => { node.textContent = text; });
    if (!("serviceWorker" in root.navigator)) { set("Ton navigateur ne permet pas l'installation hors ligne."); return; }
    const status = await ask({ type: "offline-status" });
    if (!status) set("Préparation en cours : recharge la page une fois connecté pour terminer l'installation.");
    else if (status.ready) set("Prêt : " + status.files + " fichiers mémorisés" + (status.mathjax ? ", formules comprises." : ". Les formules s'afficheront après une première visite en ligne."));
    else set("Pas encore prêt : ouvre l'application une fois en ligne, puis appuie sur « Préparer ».");
  }
  async function prepare(scope) {
    const nodes = $$("[data-dv-cache]", scope || doc);
    nodes.forEach(node => { node.textContent = "Préparation en cours…"; });
    if (isOffline()) { nodes.forEach(node => { node.textContent = "Connecte-toi pour préparer l'utilisation hors ligne."; }); return; }
    const answer = await ask({ type: "offline-prepare" });
    await refreshCache(scope);
    if (!answer) toast("Préparation impossible pour le moment.");
    else toast(answer.ok ? "Prêt pour le hors ligne." : "Préparation incomplète : réessaie avec une meilleure connexion.");
  }

  /* ───────── Réglages ───────── */
  const settingsHtml = () => {
    const detectedLabel = LABELS[detected()];
    const options = [["auto", "Automatique (" + detectedLabel + ")"], ["phone", "Téléphone"], ["tablet", "Tablette"], ["desktop", "Ordinateur"]]
      .map(([value, text]) => '<option value="' + value + '"' + (cfg.mode === value ? " selected" : "") + '>' + text + '</option>').join("");
    return '<label class="setting-select">Mode d’affichage<select id="dvMode" data-no-i18n>' + options + '</select></label>' +
      '<ul class="dv-modes"><li><b>Téléphone</b> : navigation en bas, séances éclair, exercices courts, sans rédaction longue.</li>' +
      '<li><b>Tablette</b> : rédaction au stylet sur la feuille, en plein écran, avec l’énoncé au-dessus.</li>' +
      '<li><b>Ordinateur</b> : grands écrans, raccourcis clavier (H, S, N, F) et feuille en plein écran.</li></ul>';
  };
  const offlineHtml = () => '<p>État : <b data-dv-net></b></p><p class="subtle" data-dv-cache>Vérification…</p>' +
    '<label class="setting-option dv-force"><input type="checkbox" id="dvForceOffline"' + (cfg.offline ? " checked" : "") + '><span>Forcer le mode hors ligne : aucune requête vers un autre site, seuls tes cours, exercices, révisions et notes restent actifs.</span></label>' +
    '<div class="setting-actions"><button type="button" class="btn ghost" data-dv-prepare>Préparer l’utilisation hors ligne</button><button type="button" class="btn ghost" data-dv-hub>Voir ce qui marche hors ligne</button></div>';
  function bindSettings(scope) {
    $("#dvMode", scope)?.addEventListener("change", event => setMode(event.target.value));
    $("#dvForceOffline", scope)?.addEventListener("change", event => setOffline(event.target.checked));
    $$("[data-dv-prepare]", scope).forEach(node => node.addEventListener("click", () => prepare(scope)));
    $$("[data-dv-hub]", scope).forEach(node => node.addEventListener("click", openHub));
    applyOffline();
    refreshCache(scope);
  }

  Object.assign(api, {
    get: () => ({ ...cfg, device: effective(), detected: detected() }),
    effective, setMode, setOffline, isOffline, settingsHtml, offlineHtml, bindSettings, openHub,
    enterFullscreen: enter, exitFullscreen: exit,
    onChange: listener => listeners.push(listener)
  });
  root.MathEvoDevice = api;

  /* ───────── Démarrage ───────── */
  function init() {
    buildTabbar();
    buildQuick();
    buildBanner();
    applyDevice();
    applyOffline();
    decorateNotebooks();
    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      root.requestAnimationFrame(() => { pending = false; decorateNotebooks(); decorateExercise(); applyOffline(); });
    }).observe(doc.body, { childList: true, subtree: true });
    $$(".view").forEach(view => new MutationObserver(() => applyDevice()).observe(view, { attributes: true, attributeFilter: ["class"] }));
    let timer = null;
    root.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(applyDevice, 150); });
    root.addEventListener("orientationchange", () => setTimeout(applyDevice, 250));
    // Première visite en ligne : on prépare discrètement le hors ligne (formules comprises).
    root.addEventListener("load", () => setTimeout(() => { if (!isOffline() && !cfg.offline) ask({ type: "offline-prepare" }).catch(() => {}); }, 4000));
  }
  applyDevice();
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
