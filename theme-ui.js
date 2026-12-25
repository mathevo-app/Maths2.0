/* Page d'un chapitre : la frise de ses quatre étapes sert d'onglets (comprendre, s'entraîner, approfondir, se tester).
   app.js fournit les actions ; ce module ne conserve
   que l'onglet ouvert. */
(function (root) {
  "use strict";
  const RANK = { "Facile": 0, "Intermédiaire": 1, "Avancé": 2 };
  const FULL_CHAIN = 18;
  const openTab = new Map();

  /* Exercice type et chaîne d'un thème. Sans chaîne rédigée, on présente les exercices existants,
     et la page le dit : rien n'est inventé pour atteindre un nombre. */
  function theme(topic, exercises, chains) {
    const written = chains?.[topic.id];
    if (written) return { type: written.type, items: written.items, complete: written.items.length >= FULL_CHAIN };
    const own = exercises.filter(e => e.topic === topic.id && (topic.level === "Maths Expertes" || e.level !== "Maths Expertes"));
    if (!own.length) return null;
    const sorted = own.slice().sort((a, b) => (a.i18n ? 1 : 0) - (b.i18n ? 1 : 0) || RANK[a.difficulty] - RANK[b.difficulty]);
    const type = sorted.find(e => !e.i18n && e.difficulty === "Intermédiaire") || sorted[0];
    const items = sorted.filter(e => e !== type).slice(0, 20).sort((a, b) => RANK[a.difficulty] - RANK[b.difficulty]);
    return { type: type.id, items: items.map(e => e.id), complete: false };
  }

  const locked = (exercise, premium) => exercise.difficulty === "Avancé" && !premium;
  const badge = (exercise, esc) => '<span class="difficulty ' + exercise.difficulty.toLowerCase() + '">' + esc(exercise.difficulty) + '</span>';
  const solutionText = e => (e.solutionSteps?.length ? e.solutionSteps.filter(Boolean).join("\n\n") : e.answer || "");

  /* Étape « Approfondir » : un exercice type corrigé, puis une série progressive. */
  function practiceMarkup(topic, data, type, items, ctx) {
    const { esc } = ctx;
    return '<section class="theme-type"><h3>L’exercice type du chapitre</h3><div class="theme-labels">' + badge(type, esc) + '</div>' +
      '<div class="question-box">' + ctx.richText(type.question) + '</div>' +
      (locked(type, ctx.premium)
        ? '<p class="subtle">Cet exercice avancé et sa correction sont inclus dans l’offre Premium.</p>'
        : '<p class="subtle">Cherche d’abord par toi-même, puis ouvre la correction.</p><div class="exercise-actions">' +
          '<button type="button" class="btn ghost" data-type-solution aria-expanded="false">Voir la correction détaillée</button>' +
          '<button type="button" class="btn primary" data-chain-ex="' + esc(type.id) + '">Rédiger ma réponse</button></div>' +
          '<div class="solution-box theme-solution" hidden></div>') +
      '</section>' +
      '<section class="theme-chain"><h3>' + items.length + ' exercices, du plus simple au plus exigeant</h3>' +
      (data.complete ? '' : '<p class="theme-note">La série complète d’environ 20 exercices progressifs n’est pas encore rédigée pour ce thème.</p>') +
      '<ol class="chain-list">' + items.map((e, i) =>
        '<li><button type="button" data-chain-ex="' + esc(e.id) + '"' + (ctx.solved.includes(e.id) ? ' class="fait"' : '') + '><span class="chain-number">' + (i + 1) + '</span>' + badge(e, esc) +
        '<span class="chain-title"><b>' + ctx.label(e) + '</b>' + (e.kind ? '<small>' + esc(e.kind) + '</small>' : '') + '</span>' +
        '<i>' + (ctx.solved.includes(e.id) ? '✓' : locked(e, ctx.premium) ? 'Premium' : '→') + '</i></button></li>').join("") +
      '</ol><button type="button" class="btn ghost" data-tous-exercices>Voir les ' + ctx.total(topic.id) + ' exercices du chapitre</button></section>';
  }

  /* Transforme la fiche déjà construite en page à étapes : tout ce qui suit le titre devient l'étape « Comprendre ». */
  function decorate(host, topic, ctx) {
    const meta = host.querySelector(".course-meta"), P = root.MathEvoParcours, doc = root.document;
    if (!meta || !P) return;
    const byId = id => ctx.exercises.find(e => e.id === id), data = theme(topic, ctx.exercises, ctx.chains), type = data && byId(data.type);
    const panels = {};
    const panel = (name, label) => { const div = doc.createElement("div"); div.className = "theme-panel theme-" + name; div.setAttribute("role", "tabpanel"); div.setAttribute("aria-label", label); panels[name] = div; return div; };

    const course = panel("course", "Comprendre");
    while (meta.nextSibling) course.append(meta.nextSibling);
    const steps = P.de(topic.id), names = steps.map(s => s.cle).filter(key => key === "course" || (key === "practice" ? !!type : !!ctx.panels[key]));
    names.filter(key => key !== "course").forEach(key => panel(key, steps.find(s => s.cle === key).nom));

    const tabs = doc.createElement("div");
    tabs.className = "theme-tabs pc-frise"; tabs.dataset.parcours = topic.id;
    tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "Étapes du chapitre");
    tabs.innerHTML = P.onglets(steps.filter(s => names.includes(s.cle)), "course");
    host.append(tabs, ...names.map(key => panels[key]));

    if (panels.practice) {
      const practice = panels.practice; practice.innerHTML = practiceMarkup(topic, data, type, data.items.map(byId).filter(Boolean), ctx);
      practice.querySelectorAll("[data-chain-ex]").forEach(button => { button.onclick = () => ctx.open(button.dataset.chainEx); });
      practice.querySelector("[data-tous-exercices]").onclick = () => ctx.all(topic.id);
      const reveal = practice.querySelector("[data-type-solution]");
      if (reveal) reveal.onclick = () => {
        const box = practice.querySelector(".theme-solution"), opening = box.hidden;
        box.hidden = !opening;
        reveal.setAttribute("aria-expanded", String(opening));
        reveal.textContent = opening ? "Masquer la correction" : "Voir la correction détaillée";
        if (opening && !box.innerHTML) {
          ctx.assisted(type.id);
          box.innerHTML = '<div class="solution-narrative">' + ctx.richText(solutionText(type)) + '</div>' + (root.MathEvoFigures?.toutes(type.id) || '') +
            (type.check ? '<div class="check-note">' + ctx.richText(type.check) + '</div>' : '');
          ctx.typeset(box);
        }
      };
    }

    const buttons = [...tabs.querySelectorAll("button")];
    const show = (name, byUser) => {
      openTab.set(topic.id, name);
      names.forEach(key => { panels[key].hidden = key !== name; });
      buttons.forEach(button => {
        const active = button.dataset.themeTab === name;
        button.classList.toggle("active", active); button.setAttribute("aria-selected", String(active)); button.tabIndex = active ? 0 : -1;
      });
      // Les étapes « S'entraîner » et « Se tester » sont redessinées à chaque ouverture : elles suivent les derniers résultats.
      if (ctx.panels[name]) ctx.panels[name](panels[name], topic.id);
      if (name === "practice" && !panels.practice.dataset.pret) { panels.practice.dataset.pret = "1"; ctx.typeset(panels.practice); }
      root.MathEvoRender?.ajuste(panels[name]);
      if (byUser) { panels[name].classList.remove("content-enter"); void panels[name].offsetWidth; panels[name].classList.add("content-enter"); }
    };
    buttons.forEach(button => { button.onclick = () => show(button.dataset.themeTab, true); });
    tabs.addEventListener("keydown", event => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (!step) return;
      const next = buttons[(buttons.indexOf(root.document.activeElement) + step + buttons.length) % buttons.length];
      event.preventDefault(); event.stopPropagation(); next.focus(); next.click();
    });
    const wanted = openTab.get(topic.id);
    show(names.includes(wanted) ? wanted : "course");
  }

  // Ouvre une étape du chapitre affiché (« Passer à l'entraînement », en bas de la dernière page du cours).
  function select(name) {
    const tabs = root.document.querySelector("#courseDetail .theme-tabs"), button = tabs?.querySelector('[data-theme-tab="' + name + '"]');
    if (!button) return false;
    button.click(); tabs.scrollIntoView({ block: "start", behavior: root.MathEvoPrefs?.scrollBehavior() || "auto" }); return true;
  }

  const api = { theme, decorate, select, setTab: (id, name) => openTab.set(id, name), reset: id => openTab.delete(id) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathEvoTheme = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
