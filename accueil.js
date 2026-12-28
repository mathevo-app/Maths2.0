/* Accueil : où aller d'abord, la question du jour (la même pour tous les élèves du niveau), l'objectif et le prochain
   contrôle, puis le programme rangé par domaine, avec les étapes faites dans chaque chapitre.
   Un domaine garde partout la même couleur et chaque chapitre son dessin (vignettes.js).
   « duJour » est une fonction pure, vérifiée par tests/agenda.test.cjs. */
(function (root) {
"use strict";
/* La question du jour ne dépend que de la date et du niveau. Plus facile en début de semaine, plus relevée le week-end. */
const empreinte = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; return (h ^ (h >>> 13)) >>> 0; };
function duJour(ids, date, niveau) {
  if (!ids.length) return null;
  const l = [...ids].sort(), [a, m, j] = date.split("-").map(Number), jour = (new Date(a, m - 1, j).getDay() + 6) % 7;
  return { id: l[empreinte(date + "|" + niveau) % l.length], seed: 1 + empreinte(niveau + "|" + date + "|graine") % 2147483646, d: jour < 2 ? 1 : jour < 5 ? 2 : 3 };
}
/* Les deux années accompagnées. Dates du calendrier officiel 2027 en métropole (BO spécial n° 2 du 25 août 2026) :
   à remplacer chaque année. Une fois la date passée, le compte à rebours disparaît tout seul. */
const CAPS = {
  "Première": { titre: "Cap sur l’épreuve anticipée de maths", quand: "Lundi 21 juin 2027", date: "2027-06-21", court: "Épreuve anticipée de maths" },
  "Terminale": { titre: "Cap sur le bac de maths", quand: "Épreuves de spécialité du 16 au 18 juin 2027", date: "2027-06-16", court: "Bac de spécialité maths" }
};
/* Le rythme à tenir pour avoir tout vu six semaines avant l'épreuve, gardées pour les sujets complets. */
function rythme(reste, jours) {
  if (!(jours > 0)) return "";
  if (!reste) return "Programme bouclé : place aux sujets complets.";
  const semaines = Math.floor((jours - 42) / 7);
  if (semaines < 1) return "Dernière ligne droite : des sujets complets, puis les chapitres qui te coûtent des points.";
  if (reste > semaines) return Math.ceil(reste / semaines) + " chapitres par semaine pour finir six semaines avant l’épreuve.";
  const toutes = Math.floor(semaines / reste);
  return toutes > 1 ? "Un chapitre toutes les " + toutes + " semaines suffit pour finir six semaines avant l’épreuve." : "Un chapitre par semaine suffit pour finir six semaines avant l’épreuve.";
}
const api = { duJour, rythme, CAPS };
root.MathEvoHome = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document, icon = root.MathEvoIcon;
if (!doc) return;
const NOUVEAU = "2026-12";
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const App = () => root.MathEvoApp, Training = () => root.MathEvoTraining, Agenda = root.MathEvoAgenda, P = root.MathEvoParcours, E = root.MathEvoEntrainement;
const LEVELS = [["3ème", "3ème"], ["Seconde", "Seconde"], ["Première", "Première"], ["Terminale", "Terminale"], ["L1", "Licence 1"], ["Sup", "Prépa Sup"], ["Spé", "Prépa Spé"]];
const GOAL = 10;
const EXAMS = {
  "3ème": { titre: "Le brevet de maths", texte: "2 heures, noté sur 20.", parts: [["Automatismes", "20 minutes, 6 points, sans calculatrice"], ["Raisonnement et problèmes", "1 h 40, 14 points, calculatrice autorisée"]] },
  "Première": { titre: "L’épreuve anticipée de maths", texte: "2 heures, coefficient 2, sans calculatrice.", parts: [["Automatismes", "Des questions à réponses courtes, 6 points"], ["Exercices", "Deux ou trois exercices indépendants, 14 points"]] },
  "Terminale": { titre: "Le bac de spécialité", texte: "4 heures, noté sur 20, coefficient 16.", parts: [["Exercices indépendants", "Analyse, probabilités, géométrie dans l’espace"], ["Rédaction", "Chaque résultat se justifie : les points sont dans le raisonnement"]] }
};
const V = root.MathEvoVignettes, B = root.MathEvoChapitres;
// Au tout premier affichage, l'appareil n'est pas encore reconnu par devices.js : on se fie à la largeur.
const phone = () => (doc.documentElement.dataset.device || (root.innerWidth < 700 ? "phone" : "")) === "phone";
// Domaines du programme : dépliés sur grand écran, repliés sur téléphone ; le choix de l’élève est gardé pendant la visite.
const opened = new Map();
let petit = false; // lu une fois, avant d'écrire dans la page : la largeur demande sinon un calcul de mise en page complet
let question = null, questionLevel = null, answered = false, commune = false, debut = 0;

const dayKey = (shift = 0) => { const d = new Date(); d.setDate(d.getDate() + shift); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const dayCount = key => App().training().days?.[key] || 0;
const language = () => root.MathEvoPrefs?.get().language || "fr";
const pluriel = (n, s, p) => n + " " + (n > 1 ? p || s + "s" : s);

function week() {
  const now = new Date(), monday = -((now.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const shift = monday + i, d = new Date(); d.setDate(now.getDate() + shift);
    const n = dayCount(dayKey(shift)), full = new Intl.DateTimeFormat(language(), { weekday: "long" }).format(d);
    return '<li class="' + (shift === 0 ? "ici " : "") + (n >= GOAL ? "plein" : n ? "entame" : "") + '"><i aria-hidden="true"></i><span aria-hidden="true">' + esc(full[0].toUpperCase()) + '</span><span class="sr">' + esc(full) + " : " + pluriel(n, "bonne réponse", "bonnes réponses") + "</span></li>";
  }).join("");
}
/* À reprendre aujourd'hui : d'abord les erreurs du carnet, sinon les chapitres à revoir. */
function rappel() {
  const erreurs = root.MathEvoCarnet.aReprendre(App().training()).filter(e => E.skills.some(s => s.id === e.id)).length, due = App().due();
  if (erreurs) return '<button type="button" class="ag-carte rappel" data-home-carnet>' + icon("carnet") + '<span><b>' + pluriel(erreurs, "erreur") + ' à reprendre</b><small>Elles reviennent au bon moment</small></span></button>';
  return due ? '<button type="button" class="ag-carte rappel" data-home-due>' + icon("cartes") + '<span><b>' + pluriel(due, "chapitre") + ' à revoir</b><small>Avant de les oublier</small></span></button>' : "";
}
function goal() {
  const n = dayCount(dayKey());
  return '<aside class="jour-but"><h2>' + (n >= GOAL ? "Objectif du jour atteint" : "Tes " + GOAL + " carreaux du jour") + '</h2>' +
    '<div class="carreaux" role="img" aria-label="' + pluriel(Math.min(n, GOAL), "carreau", "carreaux") + " sur " + GOAL + '">' + Array.from({ length: GOAL }, (_, i) => '<i class="' + (i < n ? "plein" : "") + '"></i>').join("") + '</div>' +
    '<p>' + (n >= GOAL ? n + " bonnes réponses aujourd’hui. Tu peux t’arrêter là, ou continuer." : n ? "Encore " + (GOAL - n) + ". Une bonne réponse, un carreau." : "Une bonne réponse colorie un carreau.") + '</p>' +
    '<ul class="semaine" aria-label="Ta semaine">' + week() + '</ul><div class="jour-suite">' + rappel() + (App().level() ? Agenda.carte() : "") + '</div></aside>';
}

const doors = level => [
  ["courses", "livre", "Comprendre un cours"], ["training", "infini", "M’entraîner"], ["exercises", "crayon", "Faire un exercice"],
  ["fiches", "fiche", "Revoir mes fiches"], ["controles", "note", "Passer un contrôle"],
  ["exams", "copie", level === "3ème" ? "Préparer le brevet" : level === "Première" ? "Préparer l’épreuve" : level === "Terminale" ? "Préparer le bac" : level === "Sup" || level === "Spé" ? "Préparer les concours" : "Préparer un examen"]
];
/* Ce qui est arrivé avec la dernière version : montré à ceux qui utilisaient déjà l'application, jusqu'à ce qu'ils le ferment. */
const carnet = () => { root.MathEvoNav.go("training"); Training().showCarnet(); };
const NOUVEAUTES = [
  ["note", "Contrôles blancs", "Un sujet au hasard, noté sur 20 et corrigé au stylo rouge", () => root.MathEvoNav.go("controles")],
  ["fiche", "Fiches de révision", "Toutes tes formules, à cacher pour te tester ou à imprimer", () => root.MathEvoNav.go("fiches")],
  ["puzzle", "Démonstrations", "Des étapes à remettre dans l’ordre, avec des intrus", () => root.MathEvoNav.go("preuves")],
  ["carnet", "Carnet d’erreurs", "Tes erreurs reviennent au bon moment", carnet],
  ["duel", "Défis", "Envoie tes questions à un ami et compare vos scores", () => root.MathEvoNav.go("training")],
  ["loupe", "Recherche", "Un chapitre ou une formule en deux secondes", () => root.MathEvoRecherche.ouvre()]
];
const lu = () => { try { return root.localStorage.getItem("mathevo_nouveautes") === NOUVEAU; } catch (error) { return true; } };
const nouveautes = () => lu() ? "" : '<section class="nouveau" aria-label="Nouveautés"><div class="nouveau-tete"><h2>Nouveau dans MathEvo</h2><button type="button" class="text-btn" data-nouveau-lu>J’ai vu</button></div><div class="nouveau-liste">' + NOUVEAUTES.map(([ico, nom, texte], i) => '<button type="button" data-nouveau="' + i + '">' + icon(ico) + '<span><b>' + nom + '</b><small>' + texte + '</small></span></button>').join("") + '</div></section>';

function firstName() {
  try { const name = String(JSON.parse(root.localStorage.getItem("maths2_profile_v1") || "{}").firstName || "").trim(); return /\p{L}/u.test(name) ? name : ""; } catch (error) { return ""; }
}

// Ces blocs sont réécrits après chaque réponse : les clics sont écoutés une fois pour toutes sur la page.
doc.addEventListener("click", event => {
  const t = event.target.closest?.("[data-home-due],[data-home-carnet],[data-nouveau-lu],[data-nouveau],[data-cap]"); if (!t) return;
  if (t.matches("[data-cap]")) { if (t.dataset.cap === "exams") App().openExams(); else root.MathEvoNav.go("visio"); }
  else if (t.matches("[data-home-due]")) App().openReview();
  else if (t.matches("[data-home-carnet]")) carnet();
  else if (t.matches("[data-nouveau]")) NOUVEAUTES[t.dataset.nouveau][3]();
  else { try { root.localStorage.setItem("mathevo_nouveautes", NOUVEAU); } catch (error) { /* la carte reviendra */ } t.closest(".nouveau").remove(); }
});

/* En Première et en Terminale, l'accueil commence par là : combien de jours, où l'élève en est, à quel rythme avancer. */
const joursAvant = level => CAPS[level] ? Agenda.joursAvant(CAPS[level].date) : null;
function cap(level) {
  const c = CAPS[level], jours = joursAvant(level);
  if (jours === null || jours < 0) return "";
  // L'option Maths expertes n'est pas au programme de l'épreuve.
  const etapes = App().program().filter(t => t.group !== B.EXPERTES).map(t => P.de(t.id)), faits = etapes.filter(e => P.acquis(e)).length;
  return '<section class="cap" aria-label="Ton accompagnement">' +
    '<p class="cap-jours">' + (jours ? '<b>' + jours + '</b><span>' + (jours > 1 ? "jours" : "jour") + '</span>' : '<b>J</b><span>aujourd’hui</span>') + '</p>' +
    '<div class="cap-texte"><p class="cap-sur">Ton accompagnement en ' + level + '</p><h2>' + c.titre + '</h2><p class="cap-quand">' + c.quand + '</p></div>' +
    '<div class="cap-suivi"><p class="cap-rythme">' + rythme(etapes.length - faits, jours) + '</p><span class="prog-barre" aria-hidden="true"><i style="width:' + (etapes.length ? Math.round(100 * faits / etapes.length) : 0) + '%"></i></span><p class="cap-part">Chapitres maîtrisés : ' + faits + " / " + etapes.length + '</p></div>' +
    '<div class="cap-actions"><button type="button" class="btn ghost" data-cap="exams">' + icon("copie") + '<span>Les sujets d’entraînement</span></button>' +
    // La version App Store ne propose aucun service en dehors de l'application.
    (root.MATHEVO_STORE_BUILD === true ? "" : '<button type="button" class="btn ghost" data-cap="visio">' + icon("camera") + '<span>Un cours avec Fabien</span></button>') + '</div></section>';
}
/* Sans niveau connu : Première et Terminale d'abord, les autres niveaux en plus. */
function choixNiveau() {
  const annee = id => { const jours = joursAvant(id); return '<button type="button" data-home-level="' + id + '"><b>' + id + '</b><span>' + CAPS[id].court + '</span>' + (jours > 1 ? '<small>Dans ' + jours + ' jours</small>' : "") + '</button>'; };
  return '<h2 class="feuille-titre">Ton accompagnement</h2><p class="jour-phrase">Tu es en Première ou en Terminale ? MathEvo t’aide à avancer jusqu’au jour de l’épreuve.</p>' +
    '<div class="jour-niveaux cible" role="group" aria-label="Première ou Terminale">' + B.CIBLE.map(annee).join("") + '</div>' +
    '<p class="jour-aussi">Aussi dans MathEvo</p><div class="jour-niveaux" role="group" aria-label="Autres niveaux">' + LEVELS.filter(([id]) => !B.CIBLE.includes(id)).map(([id, label]) => '<button type="button" data-home-level="' + id + '">' + label + '</button>').join("") + '</div>';
}

/* La question du jour, puis autant d'autres questions que l'on veut, choisies d'après les résultats de l'élève. */
const faite = level => { const j = App().training().jour; return j && j.k === dayKey() && j.lv === level ? j : null; };
function tirage(level) {
  if (faite(level)) return null;
  const own = new Set(App().program(level).map(t => t.id)), tous = Training().skillsOf(level), ids = tous.filter(s => own.has(s.topic)).map(s => s.id);
  return duJour(ids.length ? ids : tous.map(s => s.id), dayKey(), level);
}
function renderQuestion(level) {
  const box = doc.getElementById("homeQuestion"); if (!box) return;
  if (!question || questionLevel !== level) { const t = tirage(level); commune = !!t; question = t ? E.question(t.id, t.seed, t.d) : Training().daily(level); questionLevel = level; answered = false; debut = Date.now(); }
  const nom = doc.getElementById("homeQuestionNom"), deja = doc.getElementById("homeQuestionFaite"), title = doc.getElementById("homeQuestionTitle"), j = faite(level), du = commune, q0 = question;
  nom.textContent = du ? "Question du jour" : "Encore une";
  deja.hidden = du || !j; deja.className = "jour-faite" + (j?.ok ? " ok" : ""); deja.innerHTML = j ? icon(j.ok ? "coche" : "croix") + '<span>' + (j.ok ? "Question du jour réussie" : "Question du jour manquée") + '</span>' : "";
  title.innerHTML = root.MathEvoRender.mathText(question.titre); root.MathEvoRender.typesetExercise(title);
  Training().mount(box, question, {
    quiet: true,
    record: (q, ok, autonomous, reponse) => {
      answered = true;
      if (du) App().training().jour = { k: dayKey(), lv: level, ok, s: Math.max(1, Math.min(3600, Math.round((Date.now() - debut) / 1000))) };
      Training().record(q, ok, autonomous, reponse); const side = doc.querySelector("#homeRoot .jour-but"); if (side) side.outerHTML = goal();
    },
    next: () => { question = null; renderQuestion(level); },
    nextLabel: "Une autre question",
    // La même question pour un ami : le lien contient sa graine, pas la réponse.
    partage: du ? ok => root.MathEvoDefis.partage({ items: [{ id: q0.id, seed: q0.seed, d: q0.d }], niveau: level, juste: ok ? 1 : 0, secondes: faite(level)?.s || 1 }) : null
  });
}

function render(force) {
  petit = phone();
  const host = doc.getElementById("homeRoot"); if (!host || !App()) return;
  const level = App().level(), name = firstName(), hour = new Date().getHours(), hello = hour >= 18 || hour < 5 ? "Bonsoir" : "Bonjour";
  const date = new Intl.DateTimeFormat(language(), { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  const signature = [level, name, hello, date, language()].join("|");
  if (host.dataset.signature === signature) {
    const side = host.querySelector(".jour-but"), plan = doc.getElementById("homePlan"), bloc = host.querySelector(".cap"); if (side) side.outerHTML = goal();
    if (bloc) bloc.outerHTML = cap(level);
    if (plan && (force || plan.innerHTML)) plan.innerHTML = Agenda.planche();
    renderProgram(level); return;
  }
  host.dataset.signature = signature; question = null;
  const portes = '<nav class="portes" aria-label="Que veux-tu faire ?">' + doors(level).map(([view, ico, title]) => '<button type="button" class="porte" data-home-go="' + view + '"><span class="porte-ico">' + icon(ico) + '</span><b>' + title + '</b></button>').join("") + '</nav>';
  const suite = doc.getElementById("homeNext");
  if (suite && host.contains(suite)) host.after(suite); // sinon la réécriture de la page l'effacerait
  host.innerHTML = '<header class="jour-tete"><p class="jour-date" id="todayLabel">' + esc(date[0].toUpperCase() + date.slice(1)) + '</p>' +
      '<h1 id="homeGreeting">' + (name ? '<span>' + hello + '</span> ' + esc(name) : hello) + '.</h1></header><button type="button" class="home-cherche" data-recherche>' + icon("loupe") + '<span>Chapitre, formule, exercice…</span></button>' +
    (level ? cap(level) + portes : "") + '<div class="jour"><div class="jour-page">' +
      (level
        ? '<div class="jour-ligne"><h2 class="feuille-titre" id="homeQuestionNom">Question du jour</h2><span id="homeQuestionFaite" hidden></span></div><p class="jour-phrase" id="homeQuestionTitle"></p><div id="homeQuestion"></div>'
        : choixNiveau()) +
    '</div>' + goal() + '</div><div id="homePlan">' + (level ? Agenda.planche() : "") + '</div>' + (level ? '<div id="homeAvis"></div>' + nouveautes() : portes);
  const bloc = host.querySelector(".cap"); if (bloc && suite) bloc.after(suite);
  host.querySelectorAll("[data-home-level]").forEach(b => { b.onclick = () => App().setLevel(b.dataset.homeLevel); });
  const go = { courses: () => App().openCourses(), exercises: () => App().openExercises(), exams: () => App().openExams() };
  host.querySelectorAll("[data-home-go]").forEach(b => { b.onclick = () => { const v = b.dataset.homeGo; if (go[v]) go[v](); else root.MathEvoNav.go(v); }; });
  if (level) renderQuestion(level);
  renderProgram(level);
  root.MathEvoAvis?.invite?.(doc.getElementById("homeAvis"));
}

/* ---------- Programme du niveau ---------- */
function renderProgram(level) {
  const host = doc.getElementById("homeProgram"); if (!host) return;
  const program = level ? App().program().map(t => ({ ...t, etapes: P.de(t.id) })) : [];
  const signature = level + "|" + program.map(t => t.id + t.etapes.map(e => Math.round(e.r * 100)).join(".")).join();
  if (host.dataset.signature === signature) return;
  host.dataset.signature = signature;
  if (!program.length) { host.innerHTML = ""; return; }
  const groups = new Map();
  program.forEach(t => { if (!groups.has(t.group)) groups.set(t.group, []); groups.get(t.group).push(t); });
  const exam = EXAMS[level], maitrises = program.filter(t => P.acquis(t.etapes)).length, begun = program.filter(t => P.part(t.etapes) > 0).length;
  host.innerHTML = '<div class="section-heading"><h2>Ton programme' + (level === "3ème" ? " de 3ème" : level === "L1" ? " de Licence 1" : level === "Sup" || level === "Spé" ? " de Prépa " + level : " de " + level) + '</h2><span class="subtle">' + (maitrises ? "Chapitres maîtrisés : " + maitrises : "Chapitres commencés : " + begun) + " / " + program.length + '</span></div>' +
    [...groups].map(([group, topics]) => { const d = V.domaine(group), all = Math.round(100 * topics.reduce((a, t) => a + P.part(t.etapes), 0) / topics.length); return '<details class="prog-groupe ' + d.classe + '" data-group="' + esc(group) + '"' + (opened.get(group) ?? !petit ? " open" : "") + '><summary><span class="dom-symb" aria-hidden="true">' + d.symbole + '</span><span class="dom-nom"><h3>' + esc(group) + '</h3><small>' + pluriel(topics.length, "chapitre") + '</small></span><span class="dom-part"><b>' + all + ' %</b><span class="prog-barre" aria-hidden="true"><i style="width:' + all + '%"></i></span></span></summary><div class="prog-liste">' + topics.map(t => '<button type="button" class="prog-chapitre" data-topic="' + esc(t.id) + '"><span class="tuile">' + V.svg(t.id) + '</span><span class="prog-titre">' + esc(t.title) + '</span><span class="prog-etat">' + esc(P.etat(t.etapes)) + '</span>' + P.mini(t.etapes) + '</button>').join("") + '</div></details>'; }).join("") +
    (exam ? '<section class="epreuve"><div><h2>' + exam.titre + '</h2><p>' + exam.texte + '</p><button type="button" class="btn ghost" data-epreuve>M’y préparer</button></div><ol>' + exam.parts.map(([a, b]) => '<li><b>' + a + '</b><span>' + b + '</span></li>').join("") + '</ol></section>' : "");
  host.querySelectorAll("details[data-group]>summary").forEach(s => s.addEventListener("click", () => opened.set(s.parentElement.dataset.group, !s.parentElement.open)));
  host.querySelectorAll("[data-topic]").forEach(b => { b.onclick = () => App().openCourseTheme(b.dataset.topic, "course"); });
  const go = host.querySelector("[data-epreuve]"); if (go) go.onclick = () => App().openExams();
}

Object.assign(api, { render, refreshQuestion: () => { if (answered) { question = null; const level = App().level(); if (level) renderQuestion(level); } } });
})(typeof globalThis !== "undefined" ? globalThis : this);
