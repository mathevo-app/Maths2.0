/* Accueil : où aller d'abord (quatre entrées), puis la question du jour, puis le programme du niveau rangé par domaine.
   Chaque partie porte son titre ; un domaine garde partout la même couleur et chaque chapitre son dessin (vignettes.js). */
(function (root) {
"use strict";
const doc = root.document, icon = root.MathEvoIcon;
if (!doc) return;
const STORE = root.MATHEVO_STORE_BUILD === true;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const App = () => root.MathEvoApp, Training = () => root.MathEvoTraining;
const LEVELS = [["3ème", "3ème"], ["Seconde", "Seconde"], ["Première", "Première"], ["Terminale", "Terminale"], ["L1", "Licence 1"], ["Sup", "Prépa Sup"], ["Spé", "Prépa Spé"]];
const GOAL = 10;
const EXAMS = {
  "3ème": { titre: "Le brevet de maths", texte: "2 heures, noté sur 20.", parts: [["Automatismes", "20 minutes, 6 points, sans calculatrice"], ["Raisonnement et problèmes", "1 h 40, 14 points, calculatrice autorisée"]] },
  "Première": { titre: "L’épreuve anticipée de maths", texte: "2 heures, coefficient 2, sans calculatrice.", parts: [["Automatismes", "Un QCM, 6 points"], ["Exercices", "Deux ou trois exercices indépendants, 14 points"]] },
  "Terminale": { titre: "Le bac de spécialité", texte: "4 heures, noté sur 20, coefficient 16.", parts: [["Exercices indépendants", "Analyse, probabilités, géométrie dans l’espace"], ["Rédaction", "Chaque résultat se justifie : les points sont dans le raisonnement"]] }
};
const V = root.MathEvoVignettes, phone = () => doc.documentElement.dataset.device === "phone";
// Domaines du programme : dépliés sur grand écran, repliés sur téléphone ; le choix de l’élève est gardé pendant la visite.
const opened = new Map();
let question = null, questionLevel = null, answered = false;

const dayKey = (shift = 0) => { const d = new Date(); d.setDate(d.getDate() + shift); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const dayCount = key => App().training().days?.[key] || 0;
const language = () => root.MathEvoPrefs?.get().language || "fr";

function week() {
  const now = new Date(), monday = -((now.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const shift = monday + i, d = new Date(); d.setDate(now.getDate() + shift);
    const n = dayCount(dayKey(shift)), full = new Intl.DateTimeFormat(language(), { weekday: "long" }).format(d);
    return '<li class="' + (shift === 0 ? "ici " : "") + (n >= GOAL ? "plein" : n ? "entame" : "") + '"><i aria-hidden="true"></i><span aria-hidden="true">' + esc(full[0].toUpperCase()) + '</span><span class="sr">' + esc(full) + " : " + n + " bonne(s) réponse(s)</span></li>";
  }).join("");
}
function goal() {
  const n = dayCount(dayKey()), due = App().due();
  return '<aside class="jour-but"><h2>' + (n >= GOAL ? "Objectif du jour atteint" : "Tes " + GOAL + " carreaux du jour") + '</h2>' +
    '<div class="carreaux" role="img" aria-label="' + Math.min(n, GOAL) + " carreau(x) sur " + GOAL + '">' + Array.from({ length: GOAL }, (_, i) => '<i class="' + (i < n ? "plein" : "") + '"></i>').join("") + '</div>' +
    '<p>' + (n >= GOAL ? n + " bonnes réponses aujourd’hui. Tu peux t’arrêter là, ou continuer." : n ? "Encore " + (GOAL - n) + ". Une bonne réponse, un carreau." : "Une bonne réponse colorie un carreau.") + '</p>' +
    (due ? '<button type="button" class="btn ghost" data-home-due>Réviser ' + due + (due > 1 ? " notions" : " notion") + '</button>' : "") +
    '<ul class="semaine" aria-label="Ta semaine">' + week() + '</ul></aside>';
}

const doors = level => [
  ["courses", "livre", "Comprendre un cours", "Définitions, exemples et démonstrations expliqués"],
  ["training", "infini", "M’entraîner", "Des questions à l’infini, corrigées tout de suite"],
  ["exercises", "crayon", "Faire un exercice", "Avec des indices et une correction détaillée"],
  ["exams", "copie", level === "3ème" ? "Préparer le brevet" : level === "Première" ? "Préparer l’épreuve anticipée" : level === "Terminale" ? "Préparer le bac" : level === "Sup" || level === "Spé" ? "Préparer les concours" : "Préparer un examen", STORE ? "Sujets complets et annales" : "Sujets complets, annales et copies corrigées"]
];

function firstName() {
  try { const name = String(JSON.parse(root.localStorage.getItem("maths2_profile_v1") || "{}").firstName || "").trim(); return /\p{L}/u.test(name) ? name : ""; } catch (error) { return ""; }
}

// Le bloc de droite est réécrit après chaque réponse : le clic est écouté une fois pour toutes sur la page.
doc.addEventListener("click", event => { if (event.target.closest?.("[data-home-due]")) App().openReview(); });

function renderQuestion(level) {
  const box = doc.getElementById("homeQuestion"); if (!box) return;
  if (!question || questionLevel !== level) { question = Training().daily(level); questionLevel = level; answered = false; }
  const title = doc.getElementById("homeQuestionTitle"); if (title) { title.innerHTML = root.MathEvoRender.mathText(question.titre); root.MathEvoRender.typesetExercise(title); }
  Training().mount(box, question, {
    quiet: true,
    record: (q, ok, autonomous) => { answered = true; Training().record(q, ok, autonomous); const side = doc.querySelector("#homeRoot .jour-but"); if (side) side.outerHTML = goal(); },
    next: () => { question = null; renderQuestion(level); },
    nextLabel: "Une autre question"
  });
}

function render() {
  const host = doc.getElementById("homeRoot"); if (!host || !App()) return;
  const level = App().level(), name = firstName(), hour = new Date().getHours(), hello = hour >= 18 || hour < 5 ? "Bonsoir" : "Bonjour";
  const date = new Intl.DateTimeFormat(language(), { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  const signature = [level, name, hello, date, language()].join("|");
  if (host.dataset.signature === signature) { const side = host.querySelector(".jour-but"); if (side) side.outerHTML = goal(); renderProgram(level); return; }
  host.dataset.signature = signature;
  const portes = '<nav class="portes" aria-label="Que veux-tu faire ?">' + doors(level).map(([view, ico, title, text]) => '<button type="button" class="porte" data-home-go="' + view + '"><span class="porte-ico">' + icon(ico) + '</span><b>' + title + '</b><span>' + text + '</span></button>').join("") + '</nav>';
  host.innerHTML = '<header class="jour-tete"><p class="jour-date" id="todayLabel">' + esc(date[0].toUpperCase() + date.slice(1)) + '</p>' +
      '<h1 id="homeGreeting">' + hello + (name ? " " + esc(name) : "") + '.</h1></header>' +
    (level ? portes : "") + '<div class="jour"><div class="jour-page">' +
      (level
        ? '<h2 class="feuille-titre">Question du jour</h2><p class="jour-phrase" id="homeQuestionTitle"></p><div id="homeQuestion"></div>'
        : '<h2 class="feuille-titre">Ton niveau</h2><p class="jour-phrase">Dis-moi où tu en es, et tout s’adapte à ton programme.</p><div class="jour-niveaux" role="group" aria-label="Ton niveau">' + LEVELS.map(([id, label]) => '<button type="button" data-home-level="' + id + '">' + label + '</button>').join("") + '</div>') +
    '</div>' + goal() + '</div>' + (level ? "" : portes);
  host.querySelectorAll("[data-home-level]").forEach(b => { b.onclick = () => App().setLevel(b.dataset.homeLevel); });
  const go = { courses: () => App().openCourses(), exercises: () => App().openExercises(), exams: () => App().openExams(), training: () => root.MathEvoNav.go("training") };
  host.querySelectorAll("[data-home-go]").forEach(b => { b.onclick = () => go[b.dataset.homeGo](); });
  if (level) renderQuestion(level);
  renderProgram(level);
}

/* ---------- Programme du niveau ---------- */
function renderProgram(level) {
  const host = doc.getElementById("homeProgram"); if (!host) return;
  const program = level ? App().program() : [];
  const signature = level + "|" + program.map(t => t.id + t.done).join();
  if (host.dataset.signature === signature) return;
  host.dataset.signature = signature;
  if (!program.length) { host.innerHTML = ""; return; }
  const groups = new Map();
  program.forEach(t => { if (!groups.has(t.group)) groups.set(t.group, []); groups.get(t.group).push(t); });
  const exam = EXAMS[level], begun = program.filter(t => t.done).length;
  host.innerHTML = '<div class="section-heading"><h2>Ton programme' + (level === "3ème" ? " de 3ème" : level === "L1" ? " de Licence 1" : level === "Sup" || level === "Spé" ? " de Prépa " + level : " de " + level) + '</h2><span class="subtle">Chapitres commencés : ' + begun + " / " + program.length + '</span></div>' +
    [...groups].sort((a, b) => V.noms.indexOf(a[0]) - V.noms.indexOf(b[0])).map(([group, topics]) => { const d = V.domaine(group), sum = key => topics.reduce((a, t) => a + t[key], 0), all = Math.round(100 * sum("done") / (sum("total") || 1)); return '<details class="prog-groupe ' + d.classe + '" data-group="' + esc(group) + '"' + (opened.get(group) ?? !phone() ? " open" : "") + '><summary><span class="dom-symb" aria-hidden="true">' + d.symbole + '</span><span class="dom-nom"><h3>' + esc(group) + '</h3><small>' + topics.length + (topics.length > 1 ? " chapitres" : " chapitre") + '</small></span><span class="dom-part"><b>' + all + ' %</b><span class="prog-barre" aria-hidden="true"><i style="width:' + all + '%"></i></span></span></summary><div class="prog-liste">' + topics.map(t => {
      const percent = t.total ? Math.round(100 * t.done / t.total) : 0;
      return '<button type="button" class="prog-chapitre" data-topic="' + esc(t.id) + '"><span class="tuile">' + V.svg(t.id) + '</span><span class="prog-titre">' + esc(t.title) + '</span><span class="prog-etat">' + (t.done ? t.done + " / " + t.total : t.total + " exercices") + '</span><span class="prog-barre" aria-hidden="true"><i style="width:' + percent + '%"></i></span></button>';
    }).join("") + '</div></details>'; }).join("") +
    (exam ? '<section class="epreuve"><div><h2>' + exam.titre + '</h2><p>' + exam.texte + '</p><button type="button" class="btn ghost" data-epreuve>M’y préparer</button></div><ol>' + exam.parts.map(([a, b]) => '<li><b>' + a + '</b><span>' + b + '</span></li>').join("") + '</ol></section>' : "");
  host.querySelectorAll("details[data-group]>summary").forEach(s => s.addEventListener("click", () => opened.set(s.parentElement.dataset.group, !s.parentElement.open)));
  host.querySelectorAll("[data-topic]").forEach(b => { b.onclick = () => App().openCourseTheme(b.dataset.topic, "course"); });
  const go = host.querySelector("[data-epreuve]"); if (go) go.onclick = () => App().openExams();
}

root.MathEvoHome = { render, refreshQuestion: () => { if (answered) { question = null; const level = App().level(); if (level) renderQuestion(level); } } };
})(typeof globalThis !== "undefined" ? globalThis : this);
