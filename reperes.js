/* Repères de navigation. Sur téléphone, la barre du haut dit toujours où l'on est (page, puis niveau ou chapitre) et porte
   une flèche « Retour » dès qu'on est entré dans une sous-page. Les longues pages ont un sommaire. Chargé après app.js. */
(function (root) {
"use strict";
const doc = root.document;
if (!doc) return;
const $ = (s, scope) => (scope || doc).querySelector(s), icon = root.MathEvoIcon;
const ICONS = { home: "maison", courses: "livre", visuals: "labo", training: "infini", exercises: "crayon", review: "cartes", exams: "copie", colles: "bulle", progress: "courbe", tutor: "tuteur", visio: "camera", coach: "boussole", premium: "etoile", settings: "reglages" };
// Boutons « retour » déjà présents dans les pages, du plus profond au plus général : la flèche du haut appuie dessus.
const BACK = ["[data-quit]", ".tr-bilan [data-home]", "#exerciseBack", "#courseBackList", "#labBack", "#reviewBackModes", "#exerciseTopicBack", "#exerciseBackThemes", "#courseBackThemes", "#reviewBackThemes"];
const shown = node => !!node && !node.hidden && node.getClientRects().length > 0;
const levelName = () => { const select = $("#navLevel"); return select?.value ? select.selectedOptions[0].textContent : ""; };

function detail(view) {
  if (view === "training") return root.MathEvoTraining?.inSession() ? $(".tr-ou b")?.textContent : root.MathEvoTraining?.level();
  if (view === "courses" && shown($("#courseDetail"))) return $("#courseDetail h2")?.textContent;
  if (view === "exercises" && $("#exerciseWorkspace")?.classList.contains("exercise-page-open")) return $("#exerciseDetail h2")?.textContent;
  // Le fil d'Ariane contient déjà le niveau et le domaine choisis.
  return ($("#crumb")?.dataset.source || "").split(" · ").slice(1).join(" · ") || (["tutor", "visio", "coach", "premium", "settings", "visuals"].includes(view) ? "" : levelName());
}
const backButton = view => { const page = $("#view-" + view); return BACK.map(s => $(s, page)).find(shown); };
// On n'écrit que ce qui change : la traduction (i18n.js) repasse derrière chaque texte écrit.
const put = (node, text) => { if (node && node.dataset.source !== text) { node.dataset.source = text; node.textContent = text; } };

function sync() {
  const view = ($(".view.active")?.id || "view-home").slice(5), button = $("#lieuRetour"), ico = $("#lieuIcone");
  if (!button) return;
  put($("#lieuTitre"), ($("#crumb")?.dataset.source || "Accueil").split(" · ")[0]);
  put($("#lieuDetail"), (detail(view) || "").replace(/\s+/g, " ").trim());
  const back = !!backButton(view);
  if (button.hidden === back) button.hidden = !back;
  if (ico.hidden !== back) ico.hidden = back;
  // Dans une sous-page, le grand titre de la rubrique s'efface sur téléphone : la barre du haut suffit.
  if ((doc.documentElement.dataset.sousPage === "1") !== back) doc.documentElement.dataset.sousPage = back ? "1" : "0";
  if (ico.dataset.view !== view) { ico.dataset.view = view; ico.innerHTML = icon(ICONS[view] || "maison"); }
  if (SUMMARY[view]) summary(view);
}

/* ---------- Sommaire des longues pages ---------- */
const SUMMARY = {
  progress: [["#homeSummary", "En bref"], ["#adaptiveCockpit", "Mon niveau"], [".progress-grid", "Activité"], [".mastery-panel", "Par chapitre"], [".diagnostic-panel", "Diagnostic"]],
  exams: [["#blancs", "Sujets corrigés"], ["#examsImport", "Importer un sujet"], [".intelligent-exam-panel", "Examen blanc"], [".exam-workspace", "Ma copie"], ["#officialSubjects", "Annales"]]
};
function summary(view) {
  const page = $("#view-" + view), targets = SUMMARY[view].filter(([s]) => shown($(s, page))), key = targets.map(t => t[1]).join("|");
  let nav = $(".sommaire", page);
  if (!nav) { nav = doc.createElement("nav"); nav.className = "sommaire puces"; nav.setAttribute("aria-label", "Sur cette page"); $(".page-intro", page).after(nav); }
  if (nav.dataset.key === key) return;
  nav.dataset.key = key;
  nav.innerHTML = targets.map(([s, label], i) => '<button type="button" data-vers="' + i + '">' + label + "</button>").join("");
  nav.querySelectorAll("[data-vers]").forEach(b => { b.onclick = () => {
    const node = $(targets[b.dataset.vers][0], page); if (node.tagName === "DETAILS") node.open = true;
    const top = node.getBoundingClientRect().top + root.scrollY - ($(".topbar")?.offsetHeight || 0) - nav.offsetHeight - 14;
    root.scrollTo({ top, behavior: root.MathEvoPrefs.scrollBehavior() });
  }; });
}
// La partie visible du sommaire est surlignée pendant le défilement.
let ticking = false;
root.addEventListener("scroll", () => {
  if (ticking) return; ticking = true;
  root.requestAnimationFrame(() => {
    ticking = false;
    const nav = $(".view.active .sommaire"); if (!nav || !shown(nav)) return;
    const view = $(".view.active").id.slice(5), limit = nav.getBoundingClientRect().bottom + 60, page = $("#view-" + view);
    const targets = SUMMARY[view].filter(([s]) => shown($(s, page))); let current = 0;
    targets.forEach(([s], i) => { if ($(s, page).getBoundingClientRect().top <= limit) current = i; });
    if (root.innerHeight + root.scrollY >= doc.documentElement.scrollHeight - 4) current = targets.length - 1;
    [...nav.children].forEach((b, i) => {
      const on = i === current; if (b.classList.contains("active") === on) return;
      b.classList.toggle("active", on);
      if (on) nav.scrollLeft = b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2;
    });
  });
}, { passive: true });

function init() {
  $("#lieuRetour")?.addEventListener("click", () => {
    const button = backButton(($(".view.active")?.id || "view-home").slice(5)); if (!button) return;
    // Le niveau de l'élève étant connu, on saute l'écran « Choisir un niveau » et on revient aux domaines.
    const skip = ["courseBackThemes", "reviewBackThemes"].includes(button.id) && button.textContent.includes("Choisir un niveau") && !!$("#navLevel")?.value;
    button.click(); if (skip) button.click();
    sync(); root.scrollTo({ top: 0, behavior: "instant" });
  });
  let timer = 0;
  const later = () => { if (!timer) timer = setTimeout(() => { timer = 0; sync(); }, 60); };
  new MutationObserver(later).observe($(".main"), { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden", "data-source"] });
  $("#navLevel")?.addEventListener("change", later);
  sync();
}
root.MathEvoReperes = { sync, SUMMARY };
if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})(typeof globalThis !== "undefined" ? globalThis : this);
