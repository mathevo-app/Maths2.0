/* Recherche partout (Ctrl + K, « / » ou la loupe) : pages, chapitres, formules, compétences, exercices, démonstrations, labo.
   Tout se passe sur l'appareil. « classe » est une fonction pure, vérifiée par tests/recherche.test.cjs. */
(function (root) {
"use strict";
const plat = t => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’'\-–]/g, " ").toLowerCase();
/* « dérivée » trouve « dérivation », « suites » trouve « suite » : on cherche les mots longs par leur début. */
const radical = m => m.length >= 7 ? m.slice(0, -2) : m.length >= 5 ? m.replace(/s$/, "") : m;
/* entrees : { type, titre, texte, niveaux } ; rend les meilleures, par type, celles du niveau de l'élève d'abord. */
function classe(entrees, demande, niveau, parType = 5) {
  // Les petits mots ne comptent pas, sauf s'il n'y a qu'eux.
  const tous = plat(demande).split(/\s+/).filter(Boolean), utiles = tous.filter(m => !/^(?:de|du|des|la|le|les|l|d|un|une|et|en|a|au|aux|sur|dans|pour|par|avec)$/.test(m)), mots = utiles.length ? utiles : tous; if (!mots.length) return [];
  const racines = mots.map(radical), entier = mots.join(" "), groupes = new Map();
  entrees.forEach((e, i) => {
    const titre = e.t || (e.t = plat(e.titre)), tout = e.x || (e.x = titre + " " + plat(e.texte));
    if (!racines.every(m => tout.includes(m))) return;
    const note = (titre === entier ? 0 : titre.startsWith(entier) ? 1 : mots.every(m => titre.includes(m)) ? 2 : racines.every(m => titre.includes(m)) ? 3 : 5) + (!niveau || !e.niveaux || e.niveaux.includes(niveau) ? 0 : 3);
    if (!groupes.has(e.type)) groupes.set(e.type, []);
    groupes.get(e.type).push([note, i, e]);
  });
  return [...groupes].map(([type, l]) => { l.sort((a, b) => a[0] - b[0] || a[1] - b[1]); return { type, total: l.length, meilleur: l[0][0], liste: l.slice(0, parType).map(x => x[2]) }; });
}
const api = { plat, radical, classe };
root.MathEvoRecherche = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const App = () => root.MathEvoApp, icon = root.MathEvoIcon, B = root.MathEvoChapitres, V = root.MathEvoVignettes;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = t => root.MathEvoRender.exerciseRichText(t).replace(/^<p>|<\/p>$/g, "");
const GROUPES = { page: ["Pages", "fleche"], chapitre: ["Chapitres", "livre"], formule: ["Formules", "fiche"], competence: ["Entraînement", "infini"], preuve: ["Démonstrations", "puzzle"], labo: ["Labo", "labo"], exercice: ["Exercices", "crayon"] };
const ORDRE = Object.keys(GROUPES), ferme = root.MATHEVO_STORE_BUILD === true;
let index = null, ouverte = null;

const PAGES = [
  ["courses", "Cours", "lecon chapitre comprendre apprendre", "livre"], ["fiches", "Fiches de révision", "formules formulaire memoriser imprimer", "fiche"], ["preuves", "Démonstrations", "preuves theoremes", "puzzle"],
  ["training", "Entraînement infini", "questions automatismes serie chrono", "infini"], ["exercises", "Exercices", "entrainer probleme", "crayon"], ["review", "Révisions", "flashcards cartes memoire", "cartes"],
  ["controles", "Contrôles blancs", "interro ds devoir note", "note"], ["exams", "Examens", "bac brevet sujet annales concours", "copie"], ["visuals", "Laboratoire visuel", "labo animation courbe experience", "labo"],
  ["progress", "Ma progression", "statistiques suivi niveau notes", "courbe"], ["settings", "Paramètres", "langue theme texte compte sauvegarde nuit", "reglages"],
  ...(ferme ? [] : [["tutor", "Tuteur IA", "aide question intelligence", "tuteur"], ["visio", "Cours en visio", "professeur particulier fabien", "camera"], ["coach", "Coaching", "accompagnement plan", "boussole"], ["suivi", "Suivi parents", "famille mere pere lien partager", "famille"], ["premium", "Abonnements", "prix offre premium", "etoile"]])
];

function construit() {
  const TOPICS = root.TOPICS || [], T = root.MathEvoTraining, E = root.MathEvoEntrainement, F = root.MathEvoFichesData, P = root.MathEvoPreuvesData;
  const niveaux = new Map(TOPICS.map(t => [t.id, B.NIVEAUX.map(n => n[0]).filter(n => B.range([t], n).length)])), topic = new Map(TOPICS.map(t => [t.id, t]));
  const nomNiveau = t => t.level === "Maths Expertes" ? "Maths expertes" : t.level === "Lycée" ? "Terminale" : t.level === "Prépa" ? "Prépa" : B.nomNiveau(t.level);
  const l = PAGES.map(([vue, titre, texte, ico]) => ({ type: "page", titre, texte, ico, sous: "", va: () => vue === "suivi" ? root.MathEvoAcces.demande("suivi") : root.MathEvoNav.go(vue) }));
  if (!ferme) l.push({ type: "page", titre: "DÉRIVE", texte: "jeu jouer 3d surf vecteurs premium", ico: "derive", sous: "", va: () => root.MathEvoAcces.demande("derive") });
  l.push({ type: "page", titre: "Carnet d’erreurs", texte: "fautes reprendre", ico: "carnet", sous: "", va: () => { root.MathEvoNav.go("training"); T.showCarnet(); } });
  TOPICS.forEach(t => {
    l.push({ type: "chapitre", titre: t.title, texte: [t.chapter, t.summary, ...(t.definitions || []).map(d => d[0]), ...(t.theorems || []).map(x => x.title)].join(" "), tuile: t.id, sous: nomNiveau(t), niveaux: niveaux.get(t.id), va: () => App().openCourseTheme(t.id, "course") });
    const labo = App().labo(t.id); if (labo) l.push({ type: "labo", titre: t.title, texte: "labo experience animation courbe", sous: nomNiveau(t), niveaux: niveaux.get(t.id), va: () => App().ouvreLabo(labo) });
    (F?.fiches.get(t.id) || []).forEach(f => l.push({ type: "formule", titre: f.nom, texte: f.condition + " " + t.title, corps: f.corps, sous: t.title, niveaux: niveaux.get(t.id), va: () => root.MathEvoFiches.ouvre(t.id) }));
  });
  E?.skills.forEach(s => { const t = topic.get(s.topic); l.push({ type: "competence", titre: s.titre, texte: t?.title || "", sous: t ? t.title : "", niveaux: s.niveaux, va: () => T.startSkill(s.id) }); });
  P?.preuves.forEach(p => { const t = topic.get(p.theme); l.push({ type: "preuve", titre: p.titre, texte: t?.title || "", sous: t?.title || "", niveaux: niveaux.get(p.theme), va: () => root.MathEvoPreuves.ouvre(p.id) }); });
  (root.EXERCISES || []).forEach(e => { const t = topic.get(e.topic); l.push({ type: "exercice", titre: App().labelOf(e), texte: e.title + " " + String(e.question).replace(/\\[a-zA-Z]+/g, " ") + " " + (t?.title || ""), sous: (t?.title || "") + " · " + e.difficulty, niveaux: niveaux.get(e.topic), va: () => App().openExercise(e.id) }); });
  return l;
}

const entree = (e, n) => '<button type="button" class="rc-item" role="option" id="rc' + n + '" data-n="' + n + '" aria-selected="false">' + (e.tuile ? '<span class="tuile ' + V.duTheme((root.TOPICS || []).find(t => t.id === e.tuile)).classe + '">' + V.svg(e.tuile) + '</span>' : '<span class="rc-ico">' + icon(e.ico || GROUPES[e.type][1]) + '</span>') + '<span class="rc-texte"><b>' + rich(e.titre) + '</b>' + (e.corps ? '<span class="rc-corps">' + rich(e.corps) + '</span>' : "") + (e.sous ? '<small>' + esc(e.sous) + '</small>' : "") + '</span></button>';

function ouvre(texte = "") {
  if (ouverte) { ouverte.querySelector("input").focus(); return; }
  if (!App() || doc.querySelector("#intro")) return;
  index = index || construit();
  const { box, ferme: clos } = root.MathEvoDefis.fenetre('<div class="rc-barre">' + icon("loupe") + '<input type="search" data-focus placeholder="Chapitre, formule, exercice…" aria-label="Rechercher dans MathEvo" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="rcListe" aria-autocomplete="list"></div><div class="rc-liste" id="rcListe" role="listbox" aria-label="Résultats"></div>', "Rechercher", () => { ouverte = null; });
  ouverte = box; box.classList.add("rc-voile");
  const input = box.querySelector("input"), liste = box.querySelector("#rcListe"); let items = [], choisi = 0, minuterie = 0;
  const marque = () => { liste.querySelectorAll(".rc-item").forEach((b, i) => { b.setAttribute("aria-selected", i === choisi); b.classList.toggle("ici", i === choisi); }); input.setAttribute("aria-activedescendant", items.length ? "rc" + choisi : ""); liste.querySelector(".ici")?.scrollIntoView({ block: "nearest" }); };
  const va = n => { const e = items[n]; if (!e) return; clos(); e.va(); };
  const montre = () => {
    const q = input.value.trim(), lv = App().level(); items = []; choisi = 0;
    if (!q) {
      const recents = Object.entries(App().training().skills).filter(([, s]) => s.t).sort((a, b) => b[1].t - a[1].t).slice(0, 3).map(([id]) => index.find(e => e.type === "competence" && root.MathEvoEntrainement.skills.find(s => s.id === id)?.titre === e.titre)).filter(Boolean);
      const pages = index.filter(e => e.type === "page").slice(0, 9); items = [...recents, ...pages];
      liste.innerHTML = (recents.length ? '<h3>Reprendre</h3>' + recents.map((e, i) => entree(e, i)).join("") : "") + '<h3>Aller à</h3><div class="rc-pages">' + pages.map((e, i) => entree(e, recents.length + i)).join("") + '</div>';
    } else {
      const g = classe(index, q, lv).sort((a, b) => (a.meilleur >= 5) - (b.meilleur >= 5) || ORDRE.indexOf(a.type) - ORDRE.indexOf(b.type));
      liste.innerHTML = g.map(x => '<h3>' + GROUPES[x.type][0] + (x.total > x.liste.length ? ' <small>' + x.liste.length + " sur " + x.total + '</small>' : "") + '</h3>' + x.liste.map(e => { items.push(e); return entree(e, items.length - 1); }).join("")).join("") || '<p class="rc-rien">Rien pour « ' + esc(q) + ' ». Essaie un mot plus court.</p>';
    }
    liste.querySelectorAll(".rc-item").forEach(b => { b.onclick = () => va(Number(b.dataset.n)); b.onpointermove = () => { if (choisi !== Number(b.dataset.n)) { choisi = Number(b.dataset.n); liste.querySelectorAll(".rc-item").forEach((x, i) => { x.classList.toggle("ici", i === choisi); x.setAttribute("aria-selected", i === choisi); }); } }; });
    liste.scrollTop = 0; marque(); root.MathEvoRender.typesetExercise(liste);
  };
  input.oninput = () => { clearTimeout(minuterie); minuterie = setTimeout(montre, 110); };
  input.onkeydown = event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); if (items.length) { choisi = (choisi + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; marque(); } }
    else if (event.key === "Enter") { event.preventDefault(); clearTimeout(minuterie); if (input.value.trim() && !items.length) montre(); va(choisi); }
  };
  input.value = texte; montre(); input.focus();
}
doc.addEventListener("keydown", event => {
  const saisie = event.target.closest?.("input,textarea,select,[contenteditable],math-field");
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") { event.preventDefault(); ouvre(); }
  else if (event.key === "/" && !saisie && !event.ctrlKey && !event.metaKey && !event.altKey && !doc.querySelector("[role=dialog]")) { event.preventDefault(); ouvre(); }
});
doc.addEventListener("click", event => { const b = event.target.closest?.("[data-recherche]"); if (b) { doc.body.classList.contains("sidebar-open") && doc.getElementById("sidebarBackdrop")?.click(); ouvre(); } });
doc.addEventListener("maths2:content-language", () => { index = null; });
api.ouvre = ouvre;
})(typeof globalThis !== "undefined" ? globalThis : this);
