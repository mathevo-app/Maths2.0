/* Page d'accueil des élèves de 3ème : objectif brevet, actions principales, épreuve et thèmes.
   Affichée à la place de l'accueil général quand le niveau choisi est « 3ème ». */
(() => {
"use strict";
const COLLEGE = "3ème";
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ICONS = {
  "b3-arithmetique": "7", "b3-calcul": "±", "b3-puissances": "10ⁿ", "b3-litteral": "x", "b3-equations": "=",
  "b3-fonctions": "f(x)", "b3-affines": "ax+b", "b3-proportion": "%", "b3-statistiques": "x̄", "b3-probabilites": "⚂",
  "b3-pythagore": "◺", "b3-thales": "∥", "b3-trigo": "cos", "b3-transformations": "↻", "b3-espace": "⬡", "b3-algorithmique": "{ }"
};
const STRANDS = {
  "Nombres et calculs": ["nombres", "Calculer sans se tromper"],
  "Fonctions et données": ["fonctions", "Relier, comparer, prévoir"],
  "Géométrie": ["geometrie", "Voir, construire, démontrer"],
  "Algorithmique": ["algo", "Penser comme un programme"]
};
const ADVICE = [
  "Dix minutes d’automatismes par jour valent mieux qu’une heure le dimanche soir.",
  "Écris la propriété que tu utilises avant de remplacer les lettres par les nombres.",
  "Un résultat sans unité ni phrase de conclusion perd des points : termine toujours par une réponse.",
  "Au brevet, une recherche même inachevée se note : écris tes essais.",
  "Refais demain l’exercice que tu as raté aujourd’hui, sans regarder la correction."
];

const profile = () => { try { return JSON.parse(localStorage.getItem("maths2_profile_v1") || "{}"); } catch (error) { return {}; } };

function render() {
  const host = document.getElementById("brevetHome");
  if (!host) return;
  const college = document.documentElement.dataset.level === COLLEGE;
  host.hidden = !college;
  if (!college) { host.innerHTML = ""; host.dataset.signature = ""; return; }
  const app = window.MathEvoApp;
  const topics = window.TOPICS.filter(t => t.level === COLLEGE);
  const solved = new Set(app?.solved?.() || []);
  const exercises = window.EXERCISES.filter(e => e.level === COLLEGE);
  const done = exercises.filter(e => solved.has(e.id)).length;
  const name = String(profile().firstName || "").trim();
  const hello = /\p{L}/u.test(name) ? "Salut " + esc(name) + " !" : "Salut !";
  const store = window.MATHEVO_STORE_BUILD === true;
  const signature = [name, done, topics.length].join("|");
  if (host.dataset.signature === signature) return;
  host.dataset.signature = signature;

  const action = (key, icon, title, text) =>
    '<button type="button" class="brevet-action brevet-' + key + '" data-brevet="' + key + '"><span aria-hidden="true">' + icon + '</span><b>' + title + '</b><small>' + text + '</small></button>';
  const card = t => {
    const own = exercises.filter(e => e.topic === t.id), ok = own.filter(e => solved.has(e.id)).length;
    const percent = own.length ? Math.round(100 * ok / own.length) : 0;
    return '<button type="button" class="brevet-theme" data-brevet-theme="' + esc(t.id) + '">' +
      '<span class="brevet-theme-icon" aria-hidden="true">' + (ICONS[t.id] || "∑") + '</span>' +
      '<span class="brevet-theme-text"><b>' + esc(t.title) + '</b><small>' + (ok ? ok + " / " + own.length + " exercices réussis" : own.length + " exercices") + '</small>' +
      '<span class="brevet-bar" aria-hidden="true"><i style="width:' + percent + '%"></i></span></span></button>';
  };
  const strands = Object.entries(STRANDS).map(([strand, [key, line]]) => {
    const list = topics.filter(t => t.strand === strand);
    return '<section class="brevet-strand-block brevet-' + key + '"><header><h3>' + esc(strand) + '</h3><p>' + line + '</p></header>' +
      '<div class="brevet-themes">' + list.map(card).join("") + '</div></section>';
  }).join("");

  host.innerHTML =
    '<div class="brevet-hero">' +
      '<div class="brevet-hero-text"><p class="brevet-kicker">3ème · Objectif brevet</p>' +
      '<h1>' + hello + '<br><em>Le brevet, on le prépare ensemble.</em></h1>' +
      '<p>Pas besoin de tout savoir d’un coup. Choisis un thème ou une petite séance : chaque exercice est corrigé étape par étape.</p>' +
      '<p class="brevet-count"><b>' + done + '</b> exercice' + (done > 1 ? "s" : "") + ' réussi' + (done > 1 ? "s" : "") + ' sur ' + exercises.length + '</p></div>' +
      '<div class="brevet-hero-art" aria-hidden="true"><span>π</span><span>√2</span><span>x²</span><span>%</span><span>◺</span><strong>20<small>/20</small></strong></div>' +
    '</div>' +
    '<div class="brevet-actions">' +
      action("auto", "⚡", "Automatismes", "Questions courtes, comme la partie 1") +
      action("cartes", "🃏", "Flashcards", "Les formules à connaître par cœur") +
      action("exercices", "✏️", "Exercices", exercises.length + " exercices, par thème") +
      action("sujet", "📝", "Brevet blanc", store ? "Annales et sujets importés" : "Annales et sujets inédits") +
      action("cours", "📖", "Les cours", topics.length + " chapitres expliqués") +
      action("quiz", "✓", "Compréhension", "Repère les pièges classiques") +
    '</div>' +
    '<section class="brevet-exam"><header><h3>L’épreuve de maths en un coup d’œil</h3><p>2 heures, notée sur 20.</p></header>' +
      '<div class="brevet-parts">' +
        '<article><span>Partie 1</span><b>Automatismes</b><p>20 minutes · 6 points</p><p>Sans calculatrice.</p></article>' +
        '<article><span>Partie 2</span><b>Raisonnement et problèmes</b><p>1 h 40 · 14 points</p><p>Calculatrice autorisée ; 2 points récompensent la clarté de la rédaction.</p></article>' +
      '</div></section>' +
    '<p class="brevet-advice"><span aria-hidden="true">💡</span> ' + ADVICE[new Date().getDate() % ADVICE.length] + '</p>' +
    strands;

  const actions = {
    auto: () => app.openReview("automatismes"),
    cartes: () => app.openReview("memorisation"),
    quiz: () => app.openReview("comprehension"),
    exercices: () => app.openExercises(),
    sujet: () => app.openExams(),
    cours: () => app.openCourses()
  };
  host.querySelectorAll("[data-brevet]").forEach(button => { button.onclick = () => actions[button.dataset.brevet](); });
  host.querySelectorAll("[data-brevet-theme]").forEach(button => { button.onclick = () => app.openCourseTheme(button.dataset.brevetTheme, "course"); });
}

document.addEventListener("DOMContentLoaded", () => {
  // Le niveau est posé sur <html> par l'application ; l'accueil est redessiné quand on y revient.
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["data-level"] });
  const home = document.getElementById("view-home");
  if (home) new MutationObserver(render).observe(home, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("maths2:profile-updated", render);
  render();
});
})();
