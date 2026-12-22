/* Page d'un thème : onglet « Cours », onglet « Exercice type et entraînement », et navigation d'un exercice
   de la chaîne à l'autre. app.js fournit les actions ; ce module ne conserve que l'onglet ouvert. */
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

  /* Transforme la fiche de cours déjà construite en deux onglets. */
  function decorate(host, topic, ctx) {
    const data = theme(topic, ctx.exercises, ctx.chains);
    const meta = host.querySelector(".course-meta");
    if (!data || !meta) return;
    const { esc } = ctx;
    const byId = id => ctx.exercises.find(e => e.id === id);
    const type = byId(data.type);
    if (!type) return;
    const doc = root.document;

    const coursePanel = doc.createElement("div");
    coursePanel.className = "theme-panel theme-course";
    while (meta.nextSibling) coursePanel.append(meta.nextSibling);

    const items = data.items.map(byId).filter(Boolean);
    const practice = doc.createElement("div");
    practice.className = "theme-panel theme-practice";
    practice.innerHTML =
      '<section class="theme-type"><div class="eyebrow">EXERCICE TYPE CORRIGÉ</div>' +
      '<div class="theme-labels"><span class="tag">' + esc(ctx.level) + ' · ' + esc(topic.title) + '</span>' + badge(type, esc) + '</div>' +
      '<div class="question-box">' + ctx.richText(type.question) + '</div>' +
      (locked(type, ctx.premium)
        ? '<p class="subtle">Cet exercice avancé et sa correction sont inclus dans l’offre Premium.</p>'
        : '<p class="subtle">Cherche d’abord par toi-même, puis ouvre la correction.</p><div class="exercise-actions">' +
          '<button type="button" class="btn ghost" data-type-solution aria-expanded="false">Voir la correction détaillée</button>' +
          '<button type="button" class="btn primary" data-chain-ex="' + esc(type.id) + '">Rédiger ma réponse</button></div>' +
          '<div class="solution-box theme-solution" hidden></div>') +
      '</section>' +
      '<section class="theme-chain"><div class="eyebrow">ENTRAÎNEMENT EN CHAÎNE</div>' +
      '<h3>' + items.length + ' exercices, du plus simple au plus exigeant</h3>' +
      (data.complete ? '' : '<p class="theme-note">La série complète d’environ 20 exercices progressifs n’est pas encore rédigée pour ce thème.</p>') +
      '<ol class="chain-list">' + items.map((e, i) =>
        '<li><button type="button" data-chain-ex="' + esc(e.id) + '"><span class="chain-number">' + (i + 1) + '</span>' + badge(e, esc) +
        '<span class="chain-title"><b>' + esc(e.title) + '</b>' + (e.kind ? '<small>' + esc(e.kind) + '</small>' : '') + '</span>' +
        '<i>' + (ctx.solved.includes(e.id) ? '✓' : locked(e, ctx.premium) ? 'Premium' : '→') + '</i></button></li>').join("") +
      '</ol></section>';

    const tabs = doc.createElement("div");
    tabs.className = "theme-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.innerHTML = '<button type="button" role="tab" data-theme-tab="course">Cours</button>' +
      '<button type="button" role="tab" data-theme-tab="practice">Exercice type et entraînement</button>';
    host.append(tabs, coursePanel, practice);

    const show = name => {
      openTab.set(topic.id, name);
      coursePanel.hidden = name !== "course";
      practice.hidden = name !== "practice";
      tabs.querySelectorAll("button").forEach(button => {
        const active = button.dataset.themeTab === name;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
      });
    };
    tabs.querySelectorAll("button").forEach(button => { button.onclick = () => show(button.dataset.themeTab); });
    practice.querySelectorAll("[data-chain-ex]").forEach(button => { button.onclick = () => ctx.open(button.dataset.chainEx); });
    const reveal = practice.querySelector("[data-type-solution]");
    if (reveal) reveal.onclick = () => {
      const box = practice.querySelector(".theme-solution");
      const opening = box.hidden;
      box.hidden = !opening;
      reveal.setAttribute("aria-expanded", String(opening));
      reveal.textContent = opening ? "Masquer la correction" : "Voir la correction détaillée";
      if (opening && !box.innerHTML) {
        ctx.assisted(type.id);
        box.innerHTML = '<div class="solution-narrative">' + ctx.richText(solutionText(type)) + '</div>' + (window.MathEvoFigures?.toutes(type.id) || '') +
          (type.check ? '<div class="check-note">' + ctx.richText(type.check) + '</div>' : '');
        ctx.typeset(box);
      }
    };
    show(openTab.get(topic.id) || "course");
    ctx.typeset(practice.querySelector(".question-box"));
  }

  /* Barre « précédent / suivant » au-dessus d'un exercice qui appartient à la chaîne de son thème. */
  function navigation(host, exercise, topic, ctx) {
    const data = theme(topic, ctx.exercises, ctx.chains);
    if (!data) return;
    const sequence = [data.type, ...data.items];
    const position = sequence.indexOf(exercise.id);
    if (position < 0) return;
    const reachable = (from, step) => {
      for (let i = from + step; i >= 0 && i < sequence.length; i += step) {
        const candidate = ctx.exercises.find(e => e.id === sequence[i]);
        if (candidate && !locked(candidate, ctx.premium)) return candidate.id;
      }
      return null;
    };
    const previous = reachable(position, -1), next = reachable(position, 1);
    const bar = root.document.createElement("nav");
    bar.className = "chain-nav";
    bar.setAttribute("aria-label", "Navigation dans la chaîne d’exercices");
    bar.innerHTML =
      '<div class="chain-nav-place"><b>' + (position === 0 ? 'Exercice type' : 'Exercice ' + position + ' / ' + data.items.length) + '</b>' +
      '<small>' + ctx.esc(ctx.level) + ' · ' + ctx.esc(topic.title) + (exercise.kind ? ' · ' + ctx.esc(exercise.kind) : '') + '</small></div>' +
      '<div class="chain-nav-actions"><button type="button" class="btn ghost" data-nav="previous"' + (previous ? '' : ' disabled') + '>Précédent</button>' +
      '<button type="button" class="btn ghost" data-nav="theme">Voir le cours</button>' +
      '<button type="button" class="btn primary" data-nav="next"' + (next ? '' : ' disabled') + '>Suivant</button></div>';
    bar.querySelector('[data-nav="previous"]').onclick = () => previous && ctx.open(previous);
    bar.querySelector('[data-nav="next"]').onclick = () => next && ctx.open(next);
    bar.querySelector('[data-nav="theme"]').onclick = () => ctx.theme(topic.id);
    const back = host.querySelector("#exerciseBack");
    if (back) back.after(bar); else host.prepend(bar);
  }

  const levelTabs = active => '<div class="level-tabs" role="tablist" aria-label="Parcours de Terminale">' +
    [["Terminale", "Spécialité"], ["Maths Expertes", "Maths Expertes"]].map(([value, label]) =>
      '<button type="button" role="tab" data-level-tab="' + value + '" aria-selected="' + (active === value) + '"' + (active === value ? ' class="active"' : '') + '>' + label + '</button>').join("") + '</div>';

  const api = { theme, decorate, navigation, levelTabs, setTab: (id, name) => openTab.set(id, name), reset: id => openTab.delete(id) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathEvoTheme = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
