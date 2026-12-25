/* Page « Démonstrations » : la liste de celles du niveau, puis l'atelier où l'on remet les étapes dans l'ordre.
   On touche une bandelette pour la poser sur la copie, on la touche à nouveau pour la reprendre. */
(function (root) {
"use strict";
const doc = root.document, D = root.MathEvoPreuvesData, V = root.MathEvoVignettes, B = root.MathEvoChapitres, icon = root.MathEvoIcon;
if (!doc || !D) return;
const App = () => root.MathEvoApp, Rendu = () => root.MathEvoRender;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = t => Rendu().exerciseRichText(String(t).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»")).replace(/^<p>|<\/p>$/g, "");
const topicOf = id => (root.TOPICS || []).find(t => t.id === id), host = () => doc.getElementById("preuvesRoot"), vue = () => doc.getElementById("view-preuves");
const suivi = () => { const t = App().training(); if (!t.preuves || typeof t.preuves !== "object" || Array.isArray(t.preuves)) t.preuves = {}; return t.preuves; };
const melange = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let niveau = "", ouverte = "", jeu = null, retour = "";
const niveauVu = () => niveau || App().level();
const duNiveau = lv => B.range(root.TOPICS || [], lv, V.noms).flatMap(([, l]) => l).map(t => ({ t, l: D.duTheme(t.id) })).filter(x => x.l.length);

function liste() {
  ouverte = ""; jeu = null; retour = ""; vue()?.classList.remove("sous-page");
  const box = host(), lv = niveauVu(), faites = suivi(), groupes = lv ? duNiveau(lv) : [], total = groupes.reduce((n, g) => n + g.l.length, 0), ok = groupes.reduce((n, g) => n + g.l.filter(p => faites[p.id]?.ok).length, 0);
  box.innerHTML = '<div class="bib-tete"><div id="prNiveaux" class="tr-niveau"></div></div>' + (!lv ? '<div class="bib-vide"><h2>Choisis ton niveau</h2><p>Les démonstrations de ton année s’afficheront ici.</p></div>' : '<p class="bib-total">' + ok + " / " + total + (total > 1 ? " démonstrations reconstituées" : " démonstration reconstituée") + '</p><div class="pv-liste">' +
    groupes.map(({ t, l }) => '<section class="pv-chapitre ' + V.duTheme(t).classe + '"><h2><span class="tuile">' + V.svg(t.id) + '</span>' + esc(t.title) + '</h2>' + l.map(p => '<button type="button" class="pv-carte' + (faites[p.id]?.ok ? " faite" : "") + '" data-preuve="' + esc(p.id) + '"><span><b>' + rich(p.titre) + '</b><small>' + p.etapes.length + ' étapes</small></span>' + (faites[p.id]?.ok ? icon("coche") : icon("fleche")) + '</button>').join("") + '</section>').join("") + '</div>');
  B.niveaux(doc.getElementById("prNiveaux"), { actif: lv, cle: "preuves", choisit: v => { niveau = v === App().level() ? "" : v; liste(); } });
  box.querySelectorAll("[data-preuve]").forEach(b => { b.onclick = () => ouvre(b.dataset.preuve); });
  Rendu().typesetExercise(box);
}

function ouvre(id, depuis) {
  const p = D.trouve(id); if (!p) return;
  if (depuis) retour = depuis;
  if (!vue()?.classList.contains("active")) { ouverte = id; root.MathEvoNav.go("preuves"); return; }
  ouverte = id; vue().classList.add("sous-page");
  jeu = { p, pile: melange(D.bandelettes(p)), copie: [], essais: 0, fini: false };
  const box = host(), t = topicOf(p.theme), autres = duNiveau(niveauVu() || "Première").flatMap(g => g.l), suivante = autres[autres.findIndex(x => x.id === id) + 1];
  box.innerHTML = '<div class="fi-barre"><button type="button" class="course-back" data-retour>← ' + (retour ? "Revenir au chapitre" : "Toutes les démonstrations") + '</button></div>' +
    '<header class="ch-tete ' + V.duTheme(t).classe + '"><span class="tuile">' + V.svg(p.theme) + '</span><div class="ch-nom"><p class="ch-ou">' + esc(t?.title || "") + '</p><h2>' + rich(p.titre) + '</h2></div></header>' +
    '<div class="theorem-card pv-enonce"><b>À démontrer</b><div class="theorem-statement">' + rich(p.enonce) + '</div></div>' +
    '<div class="pv-atelier"><section class="pv-copie feuille" aria-label="Ta démonstration"><p class="feuille-titre">Ta démonstration</p><ol id="pvCopie"></ol><p class="pv-vide" id="pvVide">Touche une étape pour la poser ici, dans l’ordre du raisonnement.</p><div class="pv-verdict" id="pvVerdict" role="status"></div></section>' +
    '<section class="pv-pile" aria-label="Étapes à placer"><h3>Les étapes, en désordre</h3><p class="subtle">' + (p.intrus.length > 1 ? p.intrus.length + " intrus se cachent" : "Un intrus se cache") + ' parmi elles.</p><div id="pvPile"></div></section></div>' +
    '<div class="pv-actions tq-suite"><button type="button" class="btn primary" data-verifier>Vérifier</button><button type="button" class="btn ghost" data-idee>' + icon("ampoule") + ' Une idée</button><button type="button" class="text-btn" data-solution>Voir la démonstration</button></div><div class="hint-box" id="pvIdee" hidden></div><div id="pvFin"></div>';
  box.querySelector("[data-retour]").onclick = () => { if (retour) { const r = retour; retour = ""; ouverte = ""; App().openCourseTheme(r, "course"); } else { liste(); root.scrollTo({ top: 0, behavior: "instant" }); } };
  box.querySelector("[data-verifier]").onclick = verifie;
  box.querySelector("[data-idee]").onclick = event => { const i = doc.getElementById("pvIdee"); i.hidden = false; i.innerHTML = rich(p.idee); event.currentTarget.hidden = true; Rendu().typesetExercise(i); };
  box.querySelector("[data-solution]").onclick = () => termine(false, suivante);
  jeu.suivante = suivante;
  doc.getElementById("pvPile").append(...jeu.pile.map(bande));
  Rendu().typesetExercise(box); compte(); root.scrollTo({ top: 0, behavior: "instant" });
}
/* Une bandelette garde ses formules déjà composées : elle change seulement de place. */
function bande(b) {
  const node = doc.createElement("button"); node.type = "button"; node.className = "pv-bande"; node.dataset.cle = b.cle; node.innerHTML = '<span class="pv-num" aria-hidden="true"></span><span class="pv-texte">' + rich(b.t) + '</span>';
  node.onclick = () => {
    if (jeu.fini) return;
    const pos = jeu.copie.indexOf(b.cle), copie = doc.getElementById("pvCopie");
    if (pos < 0) { jeu.copie.push(b.cle); const li = doc.createElement("li"); li.append(node); copie.append(li); }
    else { jeu.copie.splice(pos, 1); const li = node.parentElement; doc.getElementById("pvPile").append(node); li.remove(); }
    nettoie(); compte(); node.classList.remove("pv-pose"); void node.offsetWidth; node.classList.add("pv-pose"); node.focus({ preventScroll: true });
  };
  return node;
}
const nettoie = () => { host().querySelectorAll(".pv-bande").forEach(n => n.classList.remove("juste", "fausse")); const v = doc.getElementById("pvVerdict"); v.innerHTML = ""; v.className = "pv-verdict"; };
function compte() {
  doc.getElementById("pvVide").hidden = jeu.copie.length > 0;
  [...doc.querySelectorAll("#pvCopie .pv-num")].forEach((n, i) => { n.textContent = i + 1; });
  doc.querySelectorAll("#pvPile .pv-num").forEach(n => { n.textContent = ""; });
  host().querySelector("[data-verifier]").disabled = !jeu.copie.length;
}
function verifie() {
  nettoie(); jeu.essais++;
  const r = D.verifie(jeu.p, jeu.copie), bandes = [...doc.querySelectorAll("#pvCopie .pv-bande")], v = doc.getElementById("pvVerdict");
  bandes.slice(0, r.justes).forEach(n => n.classList.add("juste"));
  if (r.complet) { termine(true, jeu.suivante); return; }
  if (r.erreur >= 0) bandes[r.erreur].classList.add("fausse");
  const debut = r.justes ? "<span>" + (r.justes > 1 ? "Les " + r.justes + " premières étapes sont justes." : "La première étape est juste.") + "</span> " : "";
  v.className = "pv-verdict " + (r.erreur < 0 ? "bon" : "aie");
  v.innerHTML = '<p>' + debut + (r.erreur < 0 ? "<span>Il en manque encore : continue.</span>" : r.type === "intrus" ? "<span>L’étape " + (r.erreur + 1) + " est un intrus.</span> <span>" + rich(r.raison) + "</span>" : "<span>L’étape " + (r.erreur + 1) + " ne peut pas venir ici.</span> <span>" + r.raison + "</span>") + '</p>';
  Rendu().typesetExercise(v); v.scrollIntoView({ block: "nearest", behavior: root.MathEvoPrefs.scrollBehavior() });
}
function termine(reussie, suivante) {
  const p = jeu.p, box = host(), fin = doc.getElementById("pvFin"), avant = suivi()[p.id]; jeu.fini = true;
  if (reussie) { suivi()[p.id] = { t: Date.now(), ok: true, e: jeu.essais }; App().recall(p.theme, "preuve:" + p.id, jeu.essais <= 2 ? 1 : .5); App().save(); }
  else if (!avant) { suivi()[p.id] = { t: Date.now(), ok: false }; App().note(); }
  box.querySelector(".pv-atelier").hidden = true; box.querySelector(".pv-actions").hidden = true; doc.getElementById("pvIdee").hidden = true;
  fin.innerHTML = '<section class="solution-box pv-fin"><div class="solution-heading"><span>' + icon(reussie ? "coche" : "livre") + '</span><div><b>' + (reussie ? "Démonstration complète" : "La démonstration") + '</b><small>' + (reussie ? (jeu.essais === 1 ? "Du premier coup." : jeu.essais + " essais") : "Lis-la, puis essaie de la reconstituer.") + '</small></div></div><ol class="pv-redigee">' + p.etapes.map(e => '<li>' + rich(e.t) + '</li>').join("") + '</ol>' +
    '<div class="pv-pieges"><b>' + (p.intrus.length > 1 ? "Les intrus" : "L’intrus") + '</b>' + p.intrus.map(e => '<p>' + rich(e.t) + ' <span>' + rich(e.raison) + '</span></p>').join("") + '</div></section>' +
    '<p class="subtle pv-conseil">Maintenant, ferme l’écran et réécris-la de mémoire sur une feuille : c’est comme ça qu’elle reste.</p><div class="tq-suite"><button type="button" class="btn ' + (reussie ? "ghost" : "primary") + '" data-refaire>' + (reussie ? "La refaire" : "La reconstituer") + '</button>' + (suivante ? '<button type="button" class="btn ' + (reussie ? "primary" : "ghost") + '" data-suivante>Démonstration suivante →</button>' : "") + '</div>';
  fin.querySelector("[data-refaire]").onclick = () => ouvre(p.id);
  const s = fin.querySelector("[data-suivante]"); if (s) s.onclick = () => ouvre(suivante.id);
  Rendu().typesetExercise(fin); fin.scrollIntoView({ block: "start", behavior: root.MathEvoPrefs.scrollBehavior() });
}

root.MathEvoPreuves = {
  show: () => { if (ouverte && D.trouve(ouverte)) ouvre(ouverte); else liste(); },
  leave: () => { ouverte = ""; jeu = null; retour = ""; },
  ouvre, duTheme: D.duTheme, faite: id => !!suivi()[id]?.ok
};
})(typeof globalThis !== "undefined" ? globalThis : this);
