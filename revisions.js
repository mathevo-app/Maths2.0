/* Page Révisions : d'abord ce qui est à revoir aujourd'hui (erreurs du carnet, cartes et chapitres programmés), puis les trois
   façons de réviser, tout de suite sur le programme de l'élève. Les séances elles-mêmes sont dans app.js. */
(function (root) {
"use strict";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nb = (n, un, des) => n + " " + (n > 1 ? des : un);
const MODES = [
  ["automatismes", "chrono", "Automatismes", "Questions courtes et réflexes : réponds de tête, puis vérifie.", "question", "questions"],
  ["memorisation", "cartes", "Cartes mémoire", "Définitions, propriétés et formules à retrouver, au bon rythme.", "carte", "cartes"],
  ["comprehension", "cible", "Compréhension", "Choisir la bonne méthode et déjouer les pièges, corrigé tout de suite.", "chapitre", "chapitres"]
];

/* c : { niveau, groupes, portee: { domaine, topic }, erreurs, cartes, chapitres: [chapitre], nombres: { mode: n },
        choisitNiveau, choisitPortee, lance, carnet, cartesDues, ouvre } */
function render(host, c) {
  const icon = root.MathEvoIcon, total = c.groupes.reduce((n, g) => n + g[1].length, 0);
  const lignes = [];
  if (c.erreurs) lignes.push(["carnet", "carnet", nb(c.erreurs, "erreur à refaire", "erreurs à refaire"), "Ton carnet les ressort avec d’autres nombres", "Refaire"]);
  if (c.cartes) lignes.push(["cartes", "cartes", nb(c.cartes, "carte à revoir", "cartes à revoir"), "Juste avant que tu ne les oublies", "Réviser"]);
  c.chapitres.slice(0, 3).forEach(t => lignes.push(["chapitre:" + t.id, "livre", t.title, "Chapitre programmé pour aujourd’hui", "Ouvrir"]));
  const jour = '<section class="rv-jour' + (lignes.length ? "" : " vide") + '"><h2>À revoir aujourd’hui</h2>' + (lignes.length
    ? '<ul>' + lignes.map(([id, i, titre, texte, bouton]) => '<li><span class="rv-icone">' + icon(i) + '</span><span class="rv-texte"><b>' + esc(titre) + '</b><small>' + esc(texte) + '</small></span><button type="button" class="btn ' + (id === lignes[0][0] ? "primary" : "ghost") + '" data-rv="' + esc(id) + '">' + bouton + '</button></li>').join("") + '</ul>' + (c.chapitres.length > 3 ? '<p class="subtle">' + (c.chapitres.length - 3 > 1 ? "Et " + (c.chapitres.length - 3) + " autres chapitres." : "Et un autre chapitre.") + '</p>' : "")
    : '<p>' + icon("coche") + ' Rien à rattraper. Une petite séance reste le meilleur moyen de ne rien oublier.</p>') + '</section>';
  const choix = (valeur, texte) => '<option value="' + esc(valeur) + '"' + ((c.portee.topic ? "t:" + c.portee.topic : c.portee.domaine ? "d:" + c.portee.domaine : "") === valeur ? " selected" : "") + '>' + esc(texte) + '</option>';
  host.innerHTML = '<div id="reviewNiveaux"></div>' + jour + (total ? '<section class="rv-libre"><div class="rv-tete"><h2>Réviser par toi-même</h2><label><span>Sur</span><select id="reviewPortee">' +
    choix("", "Tout le programme") + c.groupes.map(([g, l]) => '<optgroup label="' + esc(g) + '">' + (c.groupes.length > 1 ? choix("d:" + g, "Tout : " + g) : "") + l.map(t => choix("t:" + t.id, t.title)).join("") + '</optgroup>').join("") + '</select></label></div>' +
    '<div class="rv-modes">' + MODES.map(([id, i, titre, texte, un, des]) => '<button type="button" class="rv-mode" data-review-mode="' + id + '"' + (c.nombres[id] ? "" : " disabled") + '><span class="rv-icone">' + icon(i) + '</span><b>' + titre + '</b><span>' + texte + '</span><i>' + (c.nombres[id] ? nb(c.nombres[id], un, des) : "Bientôt pour ce chapitre") + '</i></button>').join("") + '</div></section>' : "");
  root.MathEvoChapitres.niveaux(host.querySelector("#reviewNiveaux"), { actif: c.niveau, cle: "revisions", choisit: c.choisitNiveau });
  const portee = host.querySelector("#reviewPortee"); if (portee) portee.onchange = () => { const v = portee.value; c.choisitPortee(v.startsWith("d:") ? v.slice(2) : "", v.startsWith("t:") ? v.slice(2) : ""); };
  host.querySelectorAll("[data-review-mode]").forEach(b => { b.onclick = () => c.lance(b.dataset.reviewMode); });
  host.querySelectorAll("[data-rv]").forEach(b => { b.onclick = () => b.dataset.rv === "carnet" ? c.carnet() : b.dataset.rv === "cartes" ? c.cartesDues() : c.ouvre(b.dataset.rv.slice(9)); });
}

/* Fin de séance : ce qui est acquis, ce qui ne l'est pas, et de quoi refaire tout de suite ce qui a manqué.
   notes : [1, 2 ou 3] pour chaque question ; libelles : les trois mots de l'autoévaluation. */
function bilan(host, { notes, libelles, refaire, fin }) {
  const n = [1, 2, 3].map(k => notes.filter(x => x === k).length), manque = n[0] + n[1], sur = notes.length;
  host.innerHTML = '<div class="rv-bilan"><h3>Séance terminée</h3><p class="rv-score"><b>' + n[2] + '</b> sur ' + sur + '</p><div class="rv-barre" role="img" aria-label="' + esc(libelles.map((l, i) => l + " : " + n[i]).reverse().join(", ")) + '">' + [2, 1, 0].filter(i => n[i]).map(i => '<i class="n' + (i + 1) + '" style="flex:' + n[i] + '"></i>').join("") + '</div>' +
    '<ul>' + [2, 1, 0].map(i => '<li class="n' + (i + 1) + '"><b>' + n[i] + '</b> ' + esc(libelles[i]) + '</li>').join("") + '</ul>' +
    '<p class="subtle">' + (manque ? "Ce qui a résisté reviendra plus tôt dans tes révisions." : "Tout est su. Tu peux espacer un peu ces révisions.") + '</p>' +
    '<div class="tq-suite">' + (manque ? '<button type="button" class="btn primary" data-refaire>' + (manque > 1 ? "Refaire les " + manque + " manquées" : "Refaire celle qui a manqué") + '</button>' : "") + '<button type="button" class="btn ' + (manque ? "ghost" : "primary") + '" data-review-done>Terminer</button></div></div>';
  const b = host.querySelector("[data-refaire]"); if (b) b.onclick = refaire;
  host.querySelector("[data-review-done]").onclick = fin;
}
root.MathEvoRevisions = Object.freeze({ render, bilan });
})(typeof globalThis !== "undefined" ? globalThis : this);
