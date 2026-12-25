/* Page « Fiches de révision » : une carte par chapitre (formules, méthode, pièges, schéma), un formulaire où chercher
   n'importe quelle formule, un mode « Me tester » qui les cache, et l'impression d'une fiche ou de toute l'année. */
(function (root) {
"use strict";
const doc = root.document, D = root.MathEvoFichesData, V = root.MathEvoVignettes, B = root.MathEvoChapitres, icon = root.MathEvoIcon;
if (!doc || !D) return;
const App = () => root.MathEvoApp, Rendu = () => root.MathEvoRender;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = t => Rendu().exerciseRichText(String(t).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»")).replace(/^<p>|<\/p>$/g, "");
const topics = () => root.TOPICS || [], topicOf = id => topics().find(t => t.id === id), host = () => doc.getElementById("fichesRoot");
const pluriel = (n, s) => n + " " + s + (n > 1 ? "s" : "");
const suivi = () => { const t = App().training(); if (!t.fiches || typeof t.fiches !== "object" || Array.isArray(t.fiches)) t.fiches = {}; return t.fiches; };
let niveau = "", domaine = "", recherche = "", ouverte = "", test = null;
const niveauVu = () => niveau || App().level();

/* ---------- Liste des fiches et formulaire ---------- */
function liste() {
  ouverte = ""; test = null; doc.getElementById("view-fiches")?.classList.remove("sous-page");
  const box = host(), lv = niveauVu();
  box.innerHTML = '<div class="bib-tete"><div id="fiNiveaux" class="tr-niveau"></div><input type="search" id="fiCherche" placeholder="Chercher une formule…" aria-label="Chercher une formule" autocomplete="off" value="' + esc(recherche) + '"></div><div id="fiGrille" class="bib"></div>';
  B.niveaux(doc.getElementById("fiNiveaux"), { actif: lv, cle: "fiches", choisit: v => { niveau = v === App().level() ? "" : v; domaine = ""; liste(); } });
  let minuterie = 0;
  doc.getElementById("fiCherche").oninput = event => { recherche = event.target.value; clearTimeout(minuterie); minuterie = setTimeout(grille, 160); };
  grille();
}
function grille() {
  const box = doc.getElementById("fiGrille"), lv = niveauVu(); if (!box) return;
  if (recherche.trim() && lv) { formulaire(box, lv); return; }
  const faits = suivi();
  B.grille(box, {
    topics: topics(), niveau: lv, domaine, recherche: "", attribut: "data-fiche",
    info: t => { const n = D.fiches.get(t.id)?.length || 0, f = faits[t.id]; return { etat: f ? f.su + " / " + f.n + (f.su > 1 ? " sues" : " sue") : pluriel(n, "formule"), frise: '<span class="prog-barre" aria-hidden="true"><i style="width:' + (f ? Math.round(100 * f.su / f.n) : 0) + '%"></i></span>' }; },
    choisit: id => ouvre(id), changeDomaine: d => { domaine = d; grille(); },
    suite: '<button type="button" class="bib-examen" data-vers-preuves>' + icon("puzzle") + '<span><b>Les démonstrations à connaître</b><small>Remets leurs étapes dans l’ordre, et repère les intrus</small></span>' + icon("fleche") + '</button>' + (root.MathEvoImpression?.possible() ? '<button type="button" class="bib-examen" data-tout-imprimer>' + icon("imprimante") + '<span><b><span>Imprimer toutes les fiches de</span> <span>' + esc(B.nomNiveau(lv)) + '</span></b><small>Un livret à garder dans son classeur, ou à enregistrer en PDF</small></span>' + root.MathEvoAcces.cadenas() + icon("fleche") + '</button>' : "")
  });
  const vers = box.querySelector("[data-vers-preuves]"); if (vers) vers.onclick = () => root.MathEvoNav.go("preuves");
  const tout = box.querySelector("[data-tout-imprimer]"); if (tout) tout.onclick = () => imprime(B.range(topics(), lv, V.noms).flatMap(([, l]) => l), "Fiches de " + B.nomNiveau(lv));
}
function formulaire(box, lv) {
  const trouves = D.trouve(B.range(topics(), lv, V.noms).flatMap(([, l]) => l), recherche), vus = trouves.slice(0, 40);
  box.innerHTML = trouves.length ? '<p class="bib-total">' + pluriel(trouves.length, "formule") + (trouves.length > 1 ? " trouvées" : " trouvée") + (trouves.length > 40 ? ", les 40 premières sont affichées" : "") + '</p><dl class="fi-formules fi-resultats">' + vus.map(({ t, l }) => ligne(l, '<button type="button" class="fi-ou ' + V.duTheme(t).classe + '" data-fiche="' + esc(t.id) + '">' + esc(t.title) + '</button>')).join("") + '</dl>'
    : '<div class="bib-vide"><p>Aucune formule ne correspond à « ' + esc(recherche.trim()) + ' » en ' + esc(B.nomNiveau(lv)) + '.</p><p class="subtle">Essaie le nom du chapitre, ou un mot comme « dérivée » ou « volume ».</p></div>';
  box.querySelectorAll("[data-fiche]").forEach(b => { b.onclick = () => ouvre(b.dataset.fiche); });
  Rendu().typesetExercise(box);
}

/* ---------- Une fiche ---------- */
const ligne = (l, ou = "", i = -1) => '<div class="fi-ligne"' + (i < 0 ? "" : ' data-i="' + i + '"') + '><dt>' + rich(l.nom) + ou + '</dt><dd><div class="fi-corps">' + rich(l.corps) + '</div>' + (l.condition ? '<small>' + rich(l.condition) + '</small>' : "") + '</dd></div>';
const bloc = (t, cle, titre, classe) => (t[cle] || []).length ? '<section class="' + classe + '"><h3>' + titre + '</h3><ul>' + t[cle].map(x => '<li>' + rich(x) + '</li>').join("") + '</ul></section>' : "";
const schema = id => { const s = (root.MathEvoSchemas?.catalogue.get(id) || [])[0]; return s ? root.MathEvoSchemas.figure(s) : ""; };
const tete = (t, extra = "") => '<header class="fi-tete"><span class="tuile">' + (V.svg(t.id) || V.duTheme(t).symbole) + '</span><div><p>' + esc(t.strand || t.category) + " · " + esc(nomDuNiveau(t)) + '</p><h2>' + esc(t.title) + '</h2></div>' + extra + '</header>';
const nomDuNiveau = t => t.level === "Maths Expertes" ? "Maths expertes" : t.level === "Lycée" ? "Terminale" : t.level === "Prépa" ? "Prépa" : B.nomNiveau(t.level);

function ouvre(id) {
  const t = topicOf(id), lignes = D.fiches.get(id); if (!t || !lignes) return;
  if (!doc.getElementById("view-fiches")?.classList.contains("active")) { ouverte = id; root.MathEvoNav.go("fiches"); return; }
  ouverte = id; test = null; doc.getElementById("view-fiches").classList.add("sous-page");
  const box = host(), lv = niveauVu(), voisins = B.range(topics(), lv, V.noms).flatMap(([, l]) => l), k = voisins.findIndex(x => x.id === id), avant = voisins[k - 1], apres = k >= 0 ? voisins[k + 1] : null;
  box.innerHTML = '<div class="fi-barre"><button type="button" class="course-back" data-retour>← Toutes les fiches</button><span></span><button type="button" class="btn primary" data-tester>' + icon("cible") + ' Me tester</button>' + (root.MathEvoImpression?.possible() ? '<button type="button" class="btn ghost" data-imprimer aria-label="Imprimer la fiche">' + icon("imprimante") + ' <span>Imprimer</span>' + root.MathEvoAcces.cadenas() + '</button>' : "") + '</div>' +
    '<article class="fiche ' + V.duTheme(t).classe + '">' + tete(t) + '<p class="fi-consigne" hidden></p><dl class="fi-formules">' + lignes.map((l, i) => ligne(l, "", i)).join("") + '</dl><div class="fi-bilan" hidden></div>' +
      '<div class="fi-bas">' + bloc(t, "methods", "Les réflexes", "fi-methode") + bloc(t, "commonErrors", "Les pièges", "fi-pieges") + '</div>' + schema(id) + '</article>' +
    '<div class="fi-suite"><button type="button" class="btn ghost" data-cours>' + icon("livre") + ' Voir le cours</button><button type="button" class="btn ghost" data-entraine>' + icon("infini") + ' M’entraîner</button><span></span>' + (avant ? '<button type="button" class="text-btn" data-va="' + esc(avant.id) + '">← ' + esc(avant.title) + '</button>' : "") + (apres ? '<button type="button" class="text-btn" data-va="' + esc(apres.id) + '">' + esc(apres.title) + ' →</button>' : "") + '</div>';
  box.querySelector("[data-retour]").onclick = () => { liste(); root.scrollTo({ top: 0, behavior: "instant" }); };
  box.querySelector("[data-tester]").onclick = () => test ? ouvre(id) : teste(lignes.map((_, i) => i));
  box.querySelector("[data-cours]").onclick = () => App().openCourseTheme(id, "course");
  box.querySelector("[data-entraine]").onclick = () => App().openCourseTheme(id, "skills");
  const p = box.querySelector("[data-imprimer]"); if (p) p.onclick = () => imprime([t], "Fiche " + t.title);
  box.querySelectorAll("[data-va]").forEach(b => { b.onclick = () => ouvre(b.dataset.va); });
  Rendu().typesetExercise(box); root.scrollTo({ top: 0, behavior: "instant" });
}

/* ---------- Me tester : les formules sont cachées, on les retrouve de tête ---------- */
function teste(indices) {
  const box = host(), t = topicOf(ouverte), dl = box.querySelector(".fi-formules"); test = { reste: new Set(indices), su: new Set() };
  box.querySelector(".fiche").classList.add("cachee"); box.querySelector("[data-tester]").lastChild.textContent = " Arrêter le test"; box.querySelector(".fi-bilan").hidden = true;
  const consigne = box.querySelector(".fi-consigne"); consigne.hidden = false; consigne.textContent = "Retrouve chaque formule de tête, puis touche la case pour vérifier.";
  dl.querySelectorAll(".fi-ligne").forEach(l => {
    const i = Number(l.dataset.i), dd = l.querySelector("dd"); l.hidden = !test.reste.has(i); l.classList.remove("vue", "sue", "ratee"); l.querySelectorAll(".fi-cache,.fi-juge").forEach(x => x.remove());
    if (l.hidden) return;
    const cache = doc.createElement("button"); cache.type = "button"; cache.className = "fi-cache"; cache.textContent = "Voir la formule"; dd.prepend(cache);
    cache.onclick = () => {
      l.classList.add("vue"); cache.remove();
      const juge = doc.createElement("div"); juge.className = "fi-juge"; juge.innerHTML = '<button type="button" data-su="0">Oubliée</button><button type="button" data-su="1">Je la savais</button>'; dd.append(juge);
      juge.querySelectorAll("button").forEach(b => { b.onclick = () => { const su = b.dataset.su === "1"; l.classList.add(su ? "sue" : "ratee"); juge.remove(); test.reste.delete(i); if (su) test.su.add(i); App().recall(t.id, "fiche:" + i, su ? 1 : 0); if (!test.reste.size) bilan(t, indices); }; });
      juge.lastChild.focus({ preventScroll: true });
    };
  });
  dl.scrollIntoView({ block: "nearest", behavior: root.MathEvoPrefs.scrollBehavior() });
}
function bilan(t, indices) {
  const box = host().querySelector(".fi-bilan"), su = test.su.size, n = indices.length, total = D.fiches.get(t.id).length, oubliees = indices.filter(i => !test.su.has(i)), avant = suivi()[t.id];
  // Un second passage sur les seules formules oubliées complète le premier.
  const compte = n === total ? su : Math.min(total, (avant?.n === total ? avant.su : 0) + su);
  suivi()[t.id] = { t: Date.now(), su: compte, n: total }; App().save();
  box.hidden = false;
  box.innerHTML = '<p><b>' + su + " / " + n + '</b> ' + (su === n ? "Tout est su. Refais le test dans quelques jours pour que ça reste." : su >= n / 2 ? "Bien. Reprends tout de suite celles qui manquent." : "Relis la fiche une fois, puis recommence.") + '</p><div class="tq-suite">' + (oubliees.length ? '<button type="button" class="btn primary" data-oubliees>Reprendre ' + (oubliees.length > 1 ? "les " + oubliees.length + " oubliées" : "celle que j’ai oubliée") + '</button>' : "") + '<button type="button" class="btn ghost" data-fini>Revoir la fiche</button></div>';
  const o = box.querySelector("[data-oubliees]"); if (o) o.onclick = () => teste(oubliees);
  box.querySelector("[data-fini]").onclick = () => ouvre(t.id);
  box.scrollIntoView({ block: "center", behavior: root.MathEvoPrefs.scrollBehavior() });
}

/* ---------- Impression ---------- */
function imprime(liste, titre) {
  const une = t => '<section class="imp-fiche"><header><h2>' + esc(t.title) + '</h2><span>' + esc(t.strand || t.category) + " · " + esc(nomDuNiveau(t)) + '</span></header><table>' + D.fiches.get(t.id).map(l => '<tr><th>' + rich(l.nom) + '</th><td>' + rich(l.corps) + (l.condition ? '<small>' + rich(l.condition) + '</small>' : "") + '</td></tr>').join("") + '</table><div class="imp-deux">' + bloc(t, "methods", "Les réflexes", "") + bloc(t, "commonErrors", "Les pièges", "") + '</div></section>';
  root.MathEvoImpression.imprime('<article class="imp imp-livret">' + (liste.length > 1 ? '<h1>' + esc(titre) + '</h1>' : "") + liste.filter(t => D.fiches.has(t.id)).map(une).join("") + '<footer>Fiches MathEvo</footer></article>', titre + " MathEvo");
}

root.MathEvoFiches = {
  show: () => { if (ouverte && D.fiches.has(ouverte)) ouvre(ouverte); else liste(); },
  leave: () => { ouverte = ""; test = null; },
  ouvre, cherche: texte => { recherche = texte; ouverte = ""; root.MathEvoNav.go("fiches"); }
};
})(typeof globalThis !== "undefined" ? globalThis : this);
