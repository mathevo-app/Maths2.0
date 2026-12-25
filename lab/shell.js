/* Interface du labo : catalogue, contrôles, animation, formules synchronisées. */
(function (root) {
  "use strict";
  const registry = [];
  const register = experience => registry.push(experience);
  /* Petits outils communs aux expériences du collège, du lycée et du supérieur. */
  const { COLORS, format } = root.MathEvoPlot, tx = (v, d = 2) => format(v, d).replace(",", "{,}").replace(/\s/g, "\\,").replace("non défini", "\\text{non défini}"), borne = (v, a, b) => Math.max(a, Math.min(b, v)), exact = (v, d = 2) => Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-6;
  const outils = Object.freeze({
    C: COLORS, R: String.raw, tx, borne, f2: (v, d = 2) => format(v, d),
    // Valeur ramenée au cran le plus proche, entre deux bornes.
    cran: (v, pas, a, b) => borne(Number((Math.round(v / pas) * pas).toFixed(6)), a, b) || 0,
    // « = 5 » si l'arrondi est exact, « ≈ 3,73 » sinon.
    exact, vaut: (v, d = 2) => (exact(v, d) ? "=" : "\\approx ") + tx(v, d), dit: (v, d = 2) => (exact(v, d) ? "= " : "≈ ") + format(v, d),
    // mx + p, écrit comme en classe : « -x + 3 », « 2x », « 5 ».
    affine: (m, p, x = "x") => m === 0 ? tx(p) : (m === 1 ? "" : m === -1 ? "-" : tx(m)) + x + (p === 0 ? "" : (p > 0 ? "+" : "-") + tx(Math.abs(p))),
    plus: v => (v < 0 ? "-" : "+") + tx(Math.abs(v)), entre: v => v < 0 ? "(" + tx(v) + ")" : tx(v),
    vecteur: v => "\\begin{pmatrix}" + tx(v[0]) + "\\\\ " + tx(v[1]) + "\\end{pmatrix}",
    cercle: (centre, r, de = 0, a = 2 * Math.PI, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const t = de + (a - de) * i / n; return [centre[0] + r * Math.cos(t), centre[1] + r * Math.sin(t)]; }),
    // Codage de l'angle droit au sommet S, entre les directions u et v.
    droit(P, S, u, v, t = .35) { const a = Math.hypot(...u) || 1, b = Math.hypot(...v) || 1, p = [u[0] / a * t, u[1] / a * t], q = [v[0] / b * t, v[1] / b * t]; P.polyline([[S[0] + p[0], S[1] + p[1]], [S[0] + p[0] + q[0], S[1] + p[1] + q[1]], [S[0] + q[0], S[1] + q[1]]], { color: COLORS.text, width: 1.6 }); }
  });
  // Réglages utilisés seulement pour les vignettes : un instant parlant de chaque expérience.
  const PREVIEWS = { sequence: { rank: 9 }, integral: { n: 12 }, taylor: { order: 7 }, fourier: { n: 8 }, diagonalization: { step: 2 }, schmidt: { step: 3 }, complex3d: { omega: 2 } };
  const stillness = () => root.document.documentElement.dataset.motion === "off" || root.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function create({ host, esc, typeset, niveau = () => "", chapitres = () => [], ouvreChapitre = () => {} }) {
    const { Plot2D, Plot3D, format, ink } = root.MathEvoPlot;
    let current = null, state = null, plot = null, canvas = null, frame = 0, formulaTimer = 0, animation = null, groupe = "", observer = null, lastWidth = 0, intro = null, thumbs = null;
    const $ = selector => host.querySelector(selector);
    // Libellés, légendes et calculs : les formules sont écrites en LaTeX (formules.js).
    const langue = text => root.MathEvoI18n?.texte?.(text) ?? text;
    const math = text => root.MathEvoRender?.mathText ? root.MathEvoRender.mathText(langue(text)) : esc(langue(text));
    const compose = (...selectors) => selectors.forEach(s => { const element = $(s); if (element) typeset(element); });

    const defaults = experience => {
      const s = {};
      experience.controls.forEach(c => { if (c.key) s[c.key] = Array.isArray(c.value) ? c.value.slice() : c.value; });
      return Object.assign(s, experience.state ? experience.state() : {});
    };

    const GROUPES = [["college", "Collège", ["3ème"]], ["lycee", "Lycée", ["Seconde", "Première", "Terminale", "Maths expertes"]], ["superieur", "Supérieur", ["L1", "L2", "Spé"]]];
    const groupeDe = level => (GROUPES.find(g => g[2].includes(level)) || GROUPES[2])[0];
    const TEINTES = { Analyse: "d-ana", "Algèbre": "d-alg", "Géométrie": "d-geo", "Probabilités": "d-pro" };
    const plat = text => String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const carte = e => '<button type="button" class="lab-card ' + (TEINTES[e.category] || "") + '" data-lab-open="' + e.id + '"><span class="lab-thumb-wrap" aria-hidden="true"><canvas class="lab-thumb" data-thumb="' + e.id + '"></canvas></span><b>' + math(e.title) + '</b><small>' + math(e.desc) + '</small><i>' + esc(e.chapter) + (e.three ? " · 3D" : "") + '</i></button>';
    const section = (titre, list) => '<section class="lab-chapter"><h3>' + esc(titre) + '</h3><div class="lab-cards">' + list.map(carte).join("") + '</div></section>';

    function catalogue() {
      close();
      if (!groupe) groupe = niveau() === "3ème" ? "college" : ["Seconde", "Première", "Terminale"].includes(niveau()) || !niveau() ? "lycee" : "superieur";
      host.innerHTML = '<div class="lab-tabs" role="tablist" aria-label="Niveau des expériences">' + GROUPES.map(([id, nom]) => '<button type="button" role="tab" aria-selected="' + (id === groupe) + '" class="lab-tab' + (id === groupe ? " active" : "") + '" data-lab-groupe="' + id + '">' + nom + ' <small>' + registry.filter(e => groupeDe(e.level) === id).length + '</small></button>').join("") + '</div>' +
        '<input type="search" class="lab-search" placeholder="Rechercher une expérience…" aria-label="Rechercher une expérience"><div class="lab-catalogue"></div>';
      const zone = $(".lab-catalogue"), affiche = wanted => {
        // Un mot long est cherché par son début : « dérivée » trouve aussi « dérivation » et « dérivable ».
        const mots = (root.MathEvoChapitres?.motsDe(wanted) || plat(wanted).split(/\s+/).filter(Boolean)).map(m => m.length >= 6 ? m.slice(0, -2) : m);
        if (mots.length) {
          const list = registry.filter(e => { const texte = plat([e.title, e.desc, e.level, e.chapter, e.category, ...chapitres(e.id).map(c => c.title)].join(" ")); return mots.every(m => texte.includes(m)); });
          zone.innerHTML = list.length ? section(list.length + (list.length > 1 ? " expériences trouvées" : " expérience trouvée"), list) : '<p class="subtle">Aucune expérience ne correspond. Essaie un mot du cours, comme « dérivée » ou « cercle ».</p>';
        } else {
          // Au collège et au lycée, une section par classe, la sienne en premier ; au-delà, une section par domaine.
          const cle = groupe === "superieur" ? e => e.category : e => e.level, list = registry.filter(e => groupeDe(e.level) === groupe), titres = [...new Set(list.map(cle))];
          const ordre = GROUPES.find(g => g[0] === groupe)[2], rang = t => t === niveau() ? -1 : ordre.includes(t) ? ordre.indexOf(t) : 99;
          titres.sort((a, b) => rang(a) - rang(b));
          zone.innerHTML = titres.map(t => section(t, list.filter(e => cle(e) === t))).join("");
        }
        paintThumbs(); compose(".lab-catalogue");
        zone.querySelectorAll("[data-lab-open]").forEach(b => { b.onclick = () => open(b.dataset.labOpen); });
      };
      host.querySelectorAll("[data-lab-groupe]").forEach(b => b.onclick = () => { groupe = b.dataset.labGroupe; catalogue(); });
      $(".lab-search").oninput = event => affiche(event.target.value);
      affiche("");
    }

    // Vignette : la vraie expérience dessinée en petit, sans texte ni gestes.
    function paintThumb(target) {
      const experience = registry.find(e => e.id === target.dataset.thumb);
      if (!experience || !target.isConnected) return;
      try {
        const preview = Object.assign(defaults(experience), PREVIEWS[experience.id]);
        const small = (experience.three ? Plot3D : Plot2D)(target, { changed() {}, handles: () => [] }, { thumb: true });
        if (!experience.three) small.setView(experience.view(preview));
        small.begin(); experience.draw(small, preview); small.destroy(); target.dataset.painted = "1";
        target.style.cursor = ""; target.style.touchAction = "";
      } catch (error) { console.warn("Vignette du labo :", experience.id, error); }
    }
    // Seules les vignettes proches de l'écran sont dessinées.
    // Changement clair / nuit, ou arrivée des caractères mathématiques : tout est redessiné.
    function repaint() {
      host.querySelectorAll("[data-ink]").forEach(i => { i.style.background = ink(i.dataset.ink); });
      if (current) { if (!frame) frame = requestAnimationFrame(draw); } else host.querySelectorAll("canvas.lab-thumb").forEach(target => { if (Number(target.dataset.painted)) paintThumb(target); });
    }
    new MutationObserver(repaint).observe(root.document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    root.document.fonts?.load && Promise.all(['16px "MathEvo Maths"', '16px "MathEvo Maths Italique"'].map(f => root.document.fonts.load(f, "x1"))).then(repaint, () => {});
    function paintThumbs() {
      thumbs?.disconnect(); thumbs = null;
      const targets = [...host.querySelectorAll("canvas.lab-thumb")];
      if (!root.IntersectionObserver) { targets.forEach(paintThumb); return; }
      thumbs = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { thumbs.unobserve(entry.target); paintThumb(entry.target); } }), { rootMargin: "200px" });
      targets.forEach(target => thumbs.observe(target));
    }

    function controlHtml(c) {
      const id = "lab-" + c.key;
      if (c.type === "range") return '<div class="lab-control" data-control="' + c.key + '"><label for="' + id + '">' + math(c.label) + '</label><output data-output="' + c.key + '"></output><input id="' + id + '" type="range" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" data-key="' + c.key + '">' + (c.animate ? '<button type="button" class="lab-play" data-play="' + c.key + '" aria-label="Animer ' + esc(c.label) + '">▶ Animer</button>' : "") + '</div>';
      // Un menu natif ne sait pas afficher de formule : quand il en contient, ses choix deviennent des boutons.
      if (c.type === "select" && c.options.length < 8 && c.options.some(([, label]) => math(label) !== esc(label))) return '<div class="lab-control lab-choix" data-control="' + c.key + '"><label for="' + id + '">' + math(c.label) + '</label><select id="' + id + '" class="sr" tabindex="-1" aria-hidden="true" data-key="' + c.key + '">' + c.options.map(([v, label]) => '<option value="' + esc(v) + '">' + esc(label) + '</option>').join("") + '</select><div role="radiogroup" aria-label="' + esc(c.label) + '">' + c.options.map(([v, label]) => '<button type="button" role="radio" data-choix="' + esc(v) + '" aria-label="' + esc(label) + '">' + math(label) + '</button>').join("") + '</div></div>';
      if (c.type === "select") return '<div class="lab-control" data-control="' + c.key + '"><label for="' + id + '">' + math(c.label) + '</label><select id="' + id + '" data-key="' + c.key + '">' + c.options.map(([v, label]) => '<option value="' + esc(v) + '">' + esc(label) + '</option>').join("") + '</select></div>';
      if (c.type === "toggle") return '<div class="lab-control lab-toggle" data-control="' + c.key + '"><label><input type="checkbox" id="' + id + '" data-key="' + c.key + '"> <span>' + math(c.label) + '</span></label></div>';
      if (c.type === "text") return '<div class="lab-control" data-control="' + c.key + '"><label for="' + id + '">' + math(c.label) + '</label><input id="' + id + '" type="text" maxlength="120" autocomplete="off" spellcheck="false" data-key="' + c.key + '"><small class="lab-error" data-error="' + c.key + '" role="status"></small></div>';
      if (c.type === "matrix") return '<fieldset class="lab-control lab-matrix" data-control="' + c.key + '"><legend>' + math(c.label) + '</legend><div class="lab-matrix-grid">' + [0, 1, 2, 3].map(i => '<input type="number" step="0.5" min="-9" max="9" inputmode="decimal" data-key="' + c.key + '" data-index="' + i + '" aria-label="Coefficient ligne ' + (1 + (i >> 1)) + ', colonne ' + (1 + (i % 2)) + '">').join("") + '</div>' + (c.presets ? '<select data-preset="' + c.key + '" aria-label="Exemples de matrices"><option value="">Exemples…</option>' + c.presets.map((p, i) => '<option value="' + i + '">' + esc(p[0]) + '</option>').join("") + '</select>' : "") + '</fieldset>';
      return "";
    }

    function syncControls(skip) {
      current.controls.forEach(c => {
        if (!c.key) return;
        const box = $('[data-control="' + c.key + '"]');
        if (!box) return;
        box.hidden = !!c.visible && !c.visible(state);
        box.querySelectorAll("[data-key]").forEach(input => {
          if (input === skip) return;
          if (c.type === "toggle") input.checked = !!state[c.key];
          else if (c.type === "matrix") input.value = Math.round(state[c.key][Number(input.dataset.index)] * 100) / 100;
          else input.value = state[c.key];
        });
        box.querySelectorAll("[data-choix]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.choix === String(state[c.key]))));
        const output = box.querySelector("[data-output]");
        if (output) output.textContent = c.format ? c.format(state[c.key], state) : format(Number(state[c.key]), 3);
      });
    }

    const handles = () => current && current.handles ? current.handles(state) : [];

    function draw() {
      frame = 0;
      if (!current || !canvas.isConnected) return;
      const started = performance.now();
      if (intro) {
        intro.start ??= started;
        const progress = Math.min(1, (started - intro.start) / 1100);
        plot.setReveal(1 - Math.pow(1 - progress, 3));
        if (progress === 1) intro = null;
      }
      plot.begin();
      current.draw(plot, state);
      plot.finish();
      if (!current.three) handles().forEach(h => plot.handle(h));
      api.lastDrawTime = performance.now() - started;
      canvas.dataset.draws = String(Number(canvas.dataset.draws || 0) + 1);
      if (intro && !frame) frame = requestAnimationFrame(draw);
    }
    function endIntro() { intro = null; plot?.setReveal(1); }

    // Les formules sont recomposées au plus toutes les 120 ms pendant un geste ou une animation.
    function renderInfo() {
      formulaTimer = 0;
      if (!current) return;
      const info = current.info(state);
      const status = $("#labStatus");
      status.hidden = !info.status;
      if (info.status) { if (status.dataset.texte !== info.status.text) { status.dataset.texte = info.status.text; status.innerHTML = math(info.status.text); typeset(status); } status.dataset.ok = info.status.ok === true ? "1" : info.status.ok === false ? "0" : ""; }
      const target = $("#labInfo");
      const html = '<div class="lab-formulas">' + (info.formulas || []).map(f => '<div class="lab-formula">\\[' + esc(f) + '\\]</div>').join("") + '</div>' +
        '<ol class="lab-calc">' + (info.steps || []).map(s => "<li>" + math(s) + "</li>").join("") + "</ol>";
      if (target.dataset.html === html) return;
      target.dataset.html = html; target.innerHTML = html;
      typeset(target);
    }

    function refresh(fromHandle, skip) {
      if (!current) return;
      if (!frame) frame = requestAnimationFrame(draw);
      if (!formulaTimer) formulaTimer = setTimeout(renderInfo, 120);
      if (fromHandle !== false) syncControls(skip);
    }
    // Rendu immédiat, aussi utilisé par les tests (le navigateur suspend les images d'un onglet masqué).
    function flush() { endIntro(); if (frame) cancelAnimationFrame(frame); clearTimeout(formulaTimer); frame = 0; formulaTimer = 0; syncControls(); draw(); renderInfo(); }

    function set(key, value, source) {
      const control = current.controls.find(c => c.key === key);
      endIntro();
      state[key] = value;
      if (control?.onChange) control.onChange(state);
      if (control?.resetView) applyView();
      refresh(true, source);
    }
    function applyView() { if (!current.three) plot.setView(current.view(state)); }

    function stopAnimation() {
      if (!animation) return;
      cancelAnimationFrame(animation.frame); animation.button.textContent = "▶ Animer"; animation = null;
    }
    // Aller-retour entre les bornes du curseur ; l'élève lance, interrompt et règle la vitesse.
    function toggleAnimation(key, button) {
      if (animation) { const same = animation.key === key; stopAnimation(); if (same) return; }
      const control = current.controls.find(c => c.key === key);
      button.textContent = "⏸ Pause";
      animation = { key, button, direction: 1, previous: null, value: Number(state[key]), frame: 0 };
      const step = now => {
        if (!animation || !canvas.isConnected) return;
        const elapsed = animation.previous === null ? 0 : Math.min(0.05, (now - animation.previous) / 1000);
        animation.previous = now;
        const speed = Number($("#labSpeed").value), span = control.max - control.min;
        animation.value += animation.direction * speed * span / (control.duration || 8) * elapsed;
        if (animation.value >= control.max) { animation.value = control.max; animation.direction = -1; }
        if (animation.value <= control.min) { animation.value = control.min; animation.direction = 1; }
        const snapped = Number((Math.round(animation.value / control.step) * control.step).toFixed(6));
        if (snapped !== state[key]) set(key, snapped);
        animation.frame = requestAnimationFrame(step);
      };
      animation.frame = requestAnimationFrame(step);
    }

    function open(id) {
      const experience = registry.find(e => e.id === id);
      if (!experience) return false;
      close();
      current = experience; groupe = groupeDe(experience.level); state = defaults(experience);
      host.innerHTML = '<button type="button" class="course-back" id="labBack">← Toutes les expériences</button>' +
        '<div class="lab-head"><div><div class="eyebrow">' + esc(experience.category + " · " + experience.level + " · " + experience.chapter) + '</div><h2>' + math(experience.title) + '</h2><p>' + math(experience.desc) + '</p></div></div>' +
        (chapitres(id).length ? '<p class="lab-liens"><span>Dans le cours</span>' + chapitres(id).slice(0, 4).map(c => '<button type="button" data-lab-cours="' + esc(c.id) + '">' + esc(c.title) + '<small>' + esc(c.level) + '</small></button>').join("") + '</p>' : "") +
        '<div class="lab-layout"><div class="lab-stage"><div class="lab-toolbar" aria-label="Affichage"><button type="button" data-view-action="in" aria-label="Zoom avant">＋</button><button type="button" data-view-action="out" aria-label="Zoom arrière">－</button>' +
        (experience.three ? '<button type="button" data-view-action="left" aria-label="Tourner à gauche">⟲</button><button type="button" data-view-action="right" aria-label="Tourner à droite">⟳</button><button type="button" data-view-action="up" aria-label="Voir de plus haut">↑</button><button type="button" data-view-action="down" aria-label="Voir de plus bas">↓</button>' : "") +
        '<button type="button" data-view-action="reset">Recentrer</button></div><div class="lab-canvas-wrap"><canvas class="lab-canvas" id="labGraph" tabindex="0" role="img" aria-label="' + esc("Graphique interactif : " + experience.title) + '"></canvas></div>' +
        '<p class="lab-gesture">' + esc(experience.gesture || (experience.three ? "Glisse pour tourner · molette ou deux doigts pour zoomer" : "Glisse les points cerclés · molette ou deux doigts pour zoomer · glisse le fond pour déplacer")) + '</p>' +
        (experience.legend ? '<ul class="lab-key">' + experience.legend.map(([color, label]) => '<li><i data-ink="' + esc(color) + '" style="background:' + ink(color) + '"></i><span>' + math(label) + '</span></li>').join("") + '</ul>' : "") +
        '<p class="lab-status" id="labStatus" role="status" hidden></p></div>' +
        '<aside class="lab-panel"><div class="lab-controls">' + experience.controls.map(controlHtml).join("") +
        (experience.controls.some(c => c.animate) ? '<div class="lab-control"><label for="labSpeed">Vitesse d’animation</label><select id="labSpeed"><option value="0.4">Lente</option><option value="1" selected>Normale</option><option value="2">Rapide</option></select></div>' : "") +
        '<button type="button" class="btn ghost" id="labReset">Réinitialiser l’expérience</button></div></aside></div>' +
        '<div class="lab-below"><section class="panel"><div class="eyebrow">CALCULS EN DIRECT</div><div id="labInfo"></div></section>' +
        '<section class="panel lab-guide"><div class="eyebrow">À TOI DE CHERCHER</div><p class="lab-question">' + math(experience.question) + '</p><details><summary>Voir l’idée clé</summary><p>' + math(experience.insight) + '</p></details></section></div>' +
        (experience.video ? '<section class="panel lab-video">' + root.MathEvoVideos.markup(experience.video) + '</section>' : "");
      canvas = $("#labGraph");
      const hooks = { changed: fromHandle => { if (fromHandle) refresh(true); else if (!frame) frame = requestAnimationFrame(draw); }, handles };
      plot = experience.three ? Plot3D(canvas, hooks) : Plot2D(canvas, hooks);
      applyView();
      compose(".lab-guide", ".lab-head", ".lab-key", ".lab-controls");
      host.querySelectorAll("[data-choix]").forEach(b => { b.onclick = () => { const select = b.closest(".lab-choix").querySelector("select"); select.value = b.dataset.choix; select.dispatchEvent(new Event("change", { bubbles: true })); }; });
      if ($(".lab-video")) (root.MathEvoRender?.typeset || typeset)($(".lab-video"));
      $("#labBack").onclick = catalogue;
      host.querySelectorAll("[data-lab-cours]").forEach(b => { b.onclick = () => ouvreChapitre(b.dataset.labCours); });
      $("#labReset").onclick = () => open(id);
      host.querySelectorAll("[data-view-action]").forEach(button => button.onclick = () => view(button.dataset.viewAction));
      host.querySelectorAll("[data-key]").forEach(input => {
        const control = current.controls.find(c => c.key === input.dataset.key);
        const event = control.type === "range" || control.type === "text" || control.type === "matrix" ? "input" : "change";
        input.addEventListener(event, () => {
          stopAnimation();
          if (control.type === "matrix") {
            const number = Number(input.value);
            if (input.value === "" || !Number.isFinite(number)) return;
            const next = state[control.key].slice(); next[Number(input.dataset.index)] = Math.max(-9, Math.min(9, number));
            set(control.key, next, input);
          } else if (control.type === "toggle") set(control.key, input.checked, input);
          else if (control.type === "range") set(control.key, Number(input.value), input);
          else set(control.key, input.value, input);
        });
      });
      host.querySelectorAll("[data-preset]").forEach(select => select.onchange = () => {
        const control = current.controls.find(c => c.key === select.dataset.preset);
        if (select.value !== "") set(control.key, control.presets[Number(select.value)][1].slice());
        select.value = "";
      });
      host.querySelectorAll("[data-play]").forEach(button => button.onclick = () => toggleAnimation(button.dataset.play, button));
      // La page peut être redimensionnée ou pivotée : le graphique suit la largeur disponible.
      if (root.ResizeObserver) { lastWidth = 0; observer = new ResizeObserver(() => { const width = canvas.parentElement.clientWidth; if (width && width !== lastWidth) { lastWidth = width; refresh(false); } }); observer.observe(canvas.parentElement); }
      flush();
      // L'apparition part à la prochaine image ; un réglage ou un geste affiche aussitôt le résultat.
      if (!stillness()) { intro = { start: null }; if (!frame) frame = requestAnimationFrame(draw); }
      canvas.addEventListener("pointerdown", endIntro);
      return true;
    }

    function view(action) {
      if (!plot) return;
      if (action === "reset") plot.reset();
      else if (action === "in" || action === "out") plot.zoom(action === "in" ? 1 / 1.25 : 1.25);
      else if (action === "left" || action === "right") plot.rotate(action === "left" ? -0.25 : 0.25, 0);
      else plot.rotate(0, action === "up" ? 0.18 : -0.18);
    }

    function close() {
      stopAnimation();
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(formulaTimer); frame = 0; formulaTimer = 0;
      observer?.disconnect(); observer = null;
      thumbs?.disconnect(); thumbs = null; intro = null;
      plot?.destroy(); plot = null; current = null; state = null;
      host.querySelector("video")?.pause();
    }

    const api = {
      lastDrawTime: 0,
      catalogue, open, close, flush, view, stopAnimation,
      show() { if (current && canvas?.isConnected) flush(); else catalogue(); },
      set: (key, value) => { set(key, value); flush(); },
      get state() { return state; },
      get plot() { return plot; },
      get canvas() { return canvas; },
      get current() { return current; },
      handles,
      animating: () => !!animation,
      list: () => registry.map(e => ({ id: e.id, category: e.category, level: e.level, chapter: e.chapter, title: e.title }))
    };
    return api;
  }

  root.MathEvoLab = Object.freeze({ register, create, outils, experiences: registry });
})(typeof globalThis !== "undefined" ? globalThis : this);
