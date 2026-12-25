/* Page « Ma progression » : l'essentiel en quatre nombres, quoi faire maintenant, l'année scolaire en carreaux, les notes
   (contrôles blancs et notes de classe) et chaque chapitre étape par étape. L'analyse fine reste disponible, repliée.
   Les fonctions de calcul sont pures, vérifiées par tests/progression.test.cjs. */
(function (root) {
"use strict";
const JOUR = 86400000, cle = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const decale = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/* L'année scolaire : du 1er septembre au 5 juillet. En juillet et août, on montre celle qui vient de finir. */
const annee = (maintenant = new Date()) => { const a = maintenant.getMonth() >= 8 ? maintenant.getFullYear() : maintenant.getFullYear() - 1; return { debut: new Date(a, 8, 1), fin: new Date(a + 1, 6, 5), nom: a + "-" + (a + 1) }; };
/* Semaines du lundi au dimanche : { cle, n, etat } ; « hors » : avant ou après l'année, « futur » : pas encore arrivé. */
function calendrier(jours, maintenant = new Date()) {
  const { debut, fin } = annee(maintenant), aujourdhui = cle(maintenant), semaines = [];
  let d = decale(debut, -((debut.getDay() + 6) % 7));
  while (d <= fin) { const s = []; for (let k = 0; k < 7; k++) { const c = cle(d); s.push({ cle: c, date: d, n: Number(jours[c]) || 0, etat: d < debut || d > fin ? "hors" : c === aujourdhui ? "ici" : d > maintenant ? "futur" : "" }); d = decale(d, 1); } semaines.push(s); }
  return semaines;
}
const palier = n => n <= 0 ? 0 : n < 5 ? 1 : n < 10 ? 2 : 3;
/* Jours d'affilée avec au moins une bonne réponse. La série d'hier compte encore ce matin. */
function serie(jours, maintenant = new Date()) {
  const actif = d => (Number(jours[cle(d)]) || 0) > 0; let d = maintenant, n = 0;
  if (!actif(d)) d = decale(d, -1);
  while (actif(d)) { n++; d = decale(d, -1); }
  return n;
}
const moyenne = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length * 10) / 10 : null;
/* Trois actions au plus : les erreurs à reprendre, la compétence la plus fragile, l'étape suivante du chapitre le plus avancé. */
function priorites({ dues = 0, competences = [], chapitres = [] }) {
  const l = [];
  if (dues) l.push({ type: "carnet", n: dues });
  const faible = competences.filter(c => c.n >= 2 && c.r < .7).sort((a, b) => a.r - b.r || b.n - a.n)[0]; if (faible) l.push({ type: "competence", id: faible.id });
  const encours = chapitres.filter(c => c.part > 0 && c.part < 1).sort((a, b) => b.part - a.part)[0] || (l.length ? null : chapitres.find(c => c.part === 0)); if (encours) l.push({ type: "chapitre", id: encours.id, etape: encours.etape });
  return l;
}
const api = { annee, calendrier, palier, serie, moyenne, priorites, cle };
root.MathEvoProgression = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const App = () => root.MathEvoApp, P = root.MathEvoParcours, V = root.MathEvoVignettes, icon = root.MathEvoIcon, E = root.MathEvoEntrainement, T = () => root.MathEvoTraining;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fr = x => String(x).replace(".", ","), langue = () => root.MathEvoPrefs.get().language, topicOf = id => (root.TOPICS || []).find(t => t.id === id);
const pluriel = (n, s, p) => n + " " + (n > 1 ? p || s + "s" : s);
const jourCourt = t => new Date(t).toLocaleDateString(langue(), { day: "numeric", month: "short" });
const titre = t => root.MathEvoRender.mathText(t);

/* ---------- En bref ---------- */
const tuile = (nom, valeur, total, note) => '<div class="pg-tuile"><small>' + nom + '</small><b>' + valeur + (total === undefined ? "" : '<i>/' + total + '</i>') + '</b><span>' + note + '</span></div>';
function bref(programme, competences, jours) {
  const maitrises = programme.filter(c => P.acquis(c.etapes)).length, solides = competences.filter(c => T().solid(c.id)).length, actifs = Object.values(jours).filter(n => n > 0).length, s = serie(jours), total = Object.values(jours).reduce((a, b) => a + (Number(b) || 0), 0), faits = App().solved().length;
  return '<section class="pg-bref" id="pgBref" aria-label="En bref">' + tuile("Chapitres maîtrisés", maitrises, programme.length, maitrises ? "les quatre étapes sont faites" : "quatre étapes chacun") + tuile("Compétences solides", solides, competences.length, "à l’entraînement infini") + tuile("Exercices réussis", faits, undefined, "rédigés et validés") + tuile("Jours de travail", actifs, undefined, s > 1 ? "dont " + s + " d’affilée" : pluriel(total, "bonne réponse", "bonnes réponses")) + '</section>';
}

/* ---------- Maintenant ---------- */
function maintenant(programme, competences) {
  const dues = root.MathEvoCarnet.aReprendre(App().training()).filter(e => E.skills.some(s => s.id === e.id)).length;
  const l = priorites({ dues, competences: competences.map(s => { const x = App().training().skills[s.id], d = x?.last || []; return { id: s.id, n: d.length, r: d.length ? d.reduce((a, b) => a + b, 0) / d.length : 1 }; }), chapitres: programme.map(c => ({ id: c.id, part: P.part(c.etapes), etape: P.suivante(c.etapes)?.cle })) });
  if (!l.length) return "";
  const carte = x => {
    if (x.type === "carnet") return '<button type="button" data-pg="carnet">' + icon("carnet") + '<span><small>Carnet d’erreurs</small><b>Reprendre ' + pluriel(x.n, "erreur") + '</b></span>' + icon("fleche") + '</button>';
    if (x.type === "competence") { const s = E.skills.find(k => k.id === x.id); return '<button type="button" data-pg="competence" data-id="' + esc(x.id) + '">' + icon("cible") + '<span><small>Compétence fragile</small><b>' + titre(s.titre) + '</b></span>' + icon("fleche") + '</button>'; }
    const t = topicOf(x.id), e = P.de(x.id).find(k => k.cle === x.etape); return '<button type="button" data-pg="chapitre" data-id="' + esc(x.id) + '" data-etape="' + esc(x.etape || "course") + '">' + icon("livre") + '<span><small>' + esc(t.title) + '</small><b>' + esc(e?.nom || "Comprendre") + '</b></span>' + icon("fleche") + '</button>';
  };
  return '<section class="pg-maintenant" id="pgMaintenant"><h2>Ce que je ferais à ta place</h2><div>' + l.map(carte).join("") + '</div></section>';
}

/* ---------- L'année en carreaux ---------- */
function anneeMarkup(jours) {
  const now = new Date(), semaines = calendrier(jours, now), mois = new Intl.DateTimeFormat(langue(), { month: "short" }), long = new Intl.DateTimeFormat(langue(), { weekday: "long", day: "numeric", month: "long" }), moisLong = new Intl.DateTimeFormat(langue(), { month: "long" });
  let vu = -1; const noms = semaines.map((s, k) => { const j = s.find(x => x.etat !== "hors"); if (!j || j.date.getMonth() === vu || k > semaines.length - 3) return "<span></span>"; vu = j.date.getMonth(); return "<span>" + esc(mois.format(j.date)) + "</span>"; }).join("");
  const parMois = new Map(); semaines.flat().forEach(x => { if (x.etat === "hors" || x.etat === "futur") return; const k = x.date.getFullYear() * 12 + x.date.getMonth(); if (!parMois.has(k)) parMois.set(k, { nom: moisLong.format(x.date), j: 0, n: 0 }); const m = parMois.get(k); if (x.n) { m.j++; m.n += x.n; } });
  return '<section class="pg-carte pg-annee" id="pgAnnee"><div class="pg-tete"><div><h2>Ton année, carreau par carreau</h2><p>Chaque carreau est un jour de l’année scolaire ' + annee(now).nom + '. Il se colorie avec tes bonnes réponses.</p></div></div>' +
    '<div class="pg-defile" tabindex="0" role="img" aria-label="Calendrier de l’année : ' + pluriel(Object.values(jours).filter(n => n > 0).length, "jour travaillé", "jours travaillés") + '"><div class="pg-mois" aria-hidden="true">' + noms + '</div><div class="pg-cal" aria-hidden="true">' + semaines.map(s => '<div>' + s.map(x => '<i class="p' + palier(x.n) + (x.etat ? " " + x.etat : "") + '"' + (x.etat === "hors" ? "" : ' data-bulle="' + esc((x.etat === "futur" ? "À venir" : pluriel(x.n, "bonne réponse", "bonnes réponses")) + "|" + long.format(x.date)) + '"') + '></i>').join("") + '</div>').join("") + '</div></div>' +
    '<div class="pg-legende"><span>Bonnes réponses :</span><span><i class="p0"></i> 0</span><span><i class="p1"></i> 1 à 4</span><span><i class="p2"></i> 5 à 9</span><span><i class="p3"></i> 10 et plus</span></div>' +
    '<details class="pg-tableau"><summary>Mois par mois</summary><table><thead><tr><th scope="col">Mois</th><th scope="col">Jours travaillés</th><th scope="col">Bonnes réponses</th></tr></thead><tbody>' + [...parMois.values()].map(m => '<tr><th scope="row">' + esc(m.nom[0].toUpperCase() + m.nom.slice(1)) + '</th><td>' + m.j + '</td><td>' + m.n + '</td></tr>').join("") + '</tbody></table></details></section>';
}

/* ---------- Les notes ---------- */
const nomsChapitres = ids => { const n = (ids || []).map(id => topicOf(id)?.title).filter(Boolean); return n.length > 2 ? n.length + " chapitres" : n.join(", "); };
function toutesNotes() {
  const t = App().training(), blancs = (Array.isArray(t.controles) ? t.controles : []).map(c => ({ s: 0, t: c.t, n: c.n, nom: c.nom || "Contrôle", ch: nomsChapitres(c.ch) }));
  const classe = root.MathEvoAgenda.vraies().map((c, k) => ({ s: 1, k, t: /^\d{4}-/.test(c.d || "") ? new Date(c.d + "T12:00:00").getTime() : c.t, n: c.n, nom: "Note de classe", ch: nomsChapitres(c.ch) }));
  return [...blancs, ...classe].filter(x => Number.isFinite(x.t) && Number.isFinite(x.n)).sort((a, b) => a.t - b.t);
}
const SERIES = [["Contrôles blancs", "s0"], ["Notes de classe", "s1"]];
/* Courbe des notes : le temps en abscisse, une seule échelle de 0 à 20, la moyenne en repère. */
function courbe(notes) {
  if (notes.length < 2) return "";
  const W = 760, H = 250, G = 34, D = 66, HT = 14, B = 30, t0 = notes[0].t, t1 = notes[notes.length - 1].t, X = t => G + (t1 === t0 ? .5 : (t - t0) / (t1 - t0)) * (W - G - D), Y = n => HT + (20 - n) / 20 * (H - HT - B), r = v => Math.round(v * 10) / 10;
  const lignes = [0, 5, 10, 15, 20].map(n => '<path class="' + (n === 10 ? "moy" : "axe") + '" d="M' + G + " " + r(Y(n)) + "H" + (W - D) + '"/><text x="' + (G - 8) + '" y="' + r(Y(n) + 4) + '" text-anchor="end">' + n + '</text>').join("") + '<text class="nom" x="' + (W - D + 6) + '" y="' + r(Y(10) + 4) + '">moyenne</text>';
  const n = Math.min(5, notes.length), dates = Array.from({ length: n }, (_, i) => t0 + (t1 - t0) * i / (n - 1)).filter((t, i, a) => !i || jourCourt(t) !== jourCourt(a[i - 1])).map((t, i, a) => '<text x="' + r(X(t)) + '" y="' + (H - 8) + '" text-anchor="' + (!i ? "start" : i === a.length - 1 ? "end" : "middle") + '">' + esc(jourCourt(t)) + '</text>').join("");
  const traces = SERIES.map(([nom, c], s) => {
    const l = notes.filter(x => x.s === s); if (!l.length) return "";
    const fin = l[l.length - 1];
    return (l.length > 1 ? '<path class="trace ' + c + '" d="M' + l.map(x => r(X(x.t)) + " " + r(Y(x.n))).join("L") + '"/>' : "") + l.map(x => '<g class="pt ' + c + '" tabindex="0" role="img" aria-label="' + esc(fr(x.n) + " sur 20, " + nom + ", " + jourCourt(x.t) + (x.ch ? ", " + x.ch : "")) + '" data-bulle="' + esc(fr(x.n) + "/20|" + x.nom + " · " + jourCourt(x.t) + (x.ch ? "|" + x.ch : "")) + '"><circle class="cible" cx="' + r(X(x.t)) + '" cy="' + r(Y(x.n)) + '" r="14"/><circle cx="' + r(X(x.t)) + '" cy="' + r(Y(x.n)) + '" r="5"/></g>').join("") + '<text class="valeur" x="' + r(Math.min(W - 4, X(fin.t) + 11)) + '" y="' + r(Y(fin.n) + (s ? 18 : -8)) + '" text-anchor="' + (X(fin.t) > W - D - 4 ? "start" : "middle") + '">' + fr(fin.n) + '</text>';
  }).join("");
  return '<div class="pg-graphe"><svg viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="Évolution de tes notes sur 20">' + lignes + dates + traces + '</svg></div>';
}
function notesMarkup() {
  const l = toutesNotes(), blancs = l.filter(x => !x.s).map(x => x.n), classe = l.filter(x => x.s).map(x => x.n), mb = moyenne(blancs.slice(-5)), mc = moyenne(classe);
  return '<section class="pg-carte" id="pgNotes"><div class="pg-tete"><div><h2>Tes notes</h2><p>' + (l.length ? [mb === null ? "" : "Moyenne de tes " + (blancs.length > 5 ? "5 derniers contrôles blancs" : "contrôles blancs") + " : " + fr(mb), mc === null ? "" : "en classe : " + fr(mc)].filter(Boolean).join(" · ").replace(/^e/, "E") + "." : "Passe un contrôle blanc ou ajoute une note de classe : tu verras ta courbe se dessiner.") + '</p></div><div class="pg-boutons"><button type="button" class="btn ghost" data-pg="note">Ajouter une note de classe</button><button type="button" class="btn primary" data-pg="controle">Contrôle blanc</button></div></div>' +
    (l.length ? (classe.length && blancs.length && l.length > 1 ? '<div class="pg-legende notes">' + SERIES.map(([n, c]) => '<span><i class="ligne ' + c + '"></i> ' + n + '</span>').join("") + '</div>' : "") + courbe(l) +
      '<details class="pg-tableau"' + (l.length < 2 ? " open" : "") + '><summary>Toutes tes notes</summary><table><thead><tr><th scope="col">Date</th><th scope="col">Note</th><th scope="col">Contrôle</th><th scope="col">Chapitres</th></tr></thead><tbody>' + l.slice().reverse().map(x => '<tr><td>' + esc(jourCourt(x.t)) + '</td><td><b>' + fr(x.n) + '</b>/20</td><td>' + esc(x.nom) + (x.s ? ' <button type="button" class="text-btn" data-pg="retire" data-k="' + x.k + '" aria-label="Retirer cette note">Retirer</button>' : "") + '</td><td>' + esc(x.ch) + '</td></tr>').join("") + '</tbody></table></details>' : "") + '</section>';
}

/* ---------- Chapitre par chapitre ---------- */
function chapitresMarkup(programme) {
  const groupes = new Map(); programme.forEach(c => { if (!groupes.has(c.group)) groupes.set(c.group, []); groupes.get(c.group).push(c); });
  const noms = [["course", "Comprendre"], ["skills", "S’entraîner"], ["practice", "Approfondir"], ["test", "Se tester"]];
  const case_ = (c, [k, nom]) => { const e = c.etapes.find(x => x.cle === k); if (!e) return "<td></td>"; return '<td><button type="button" class="pg-case' + (e.ok ? " ok" : e.r ? " entame" : "") + '" data-pg="chapitre" data-id="' + esc(c.id) + '" data-etape="' + k + '" aria-label="' + esc(c.title + ", " + nom + " : " + e.texte) + '"><s style="width:' + Math.round(100 * e.r) + '%"></s><span>' + (e.ok ? icon("coche") : esc(e.r ? e.texte.replace(/ (pages|solides?|réussis?)$/, "") : "–")) + '</span></button></td>'; };
  return '<section class="pg-carte" id="pgCarte"><div class="pg-tete"><div><h2>Chapitre par chapitre</h2><p>Touche une case pour ouvrir l’étape.</p></div></div><table class="pg-matrice"><thead><tr><th scope="col">Chapitre</th>' + noms.map(([, n]) => '<th scope="col">' + n + '</th>').join("") + '</tr></thead>' +
    [...groupes].map(([g, l]) => { const d = V.domaine(g); return '<tbody class="' + d.classe + '"><tr class="pg-dom"><th colspan="5" scope="rowgroup"><span class="dom-symb" aria-hidden="true">' + d.symbole + '</span>' + esc(g) + '</th></tr>' + l.map(c => '<tr><th scope="row">' + esc(c.title) + '</th>' + noms.map(n => case_(c, n)).join("") + '</tr>').join("") + '</tbody>'; }).join("") + '</table></section>';
}

/* ---------- Bulles au survol ou au clavier ---------- */
let bulle = null;
function montreBulle(cible) {
  const [valeur, ...lignes] = cible.dataset.bulle.split("|"); bulle = bulle || doc.body.appendChild(Object.assign(doc.createElement("div"), { className: "pg-bulle" })); bulle.setAttribute("aria-hidden", "true");
  bulle.replaceChildren(Object.assign(doc.createElement("b"), { textContent: valeur }), ...lignes.map(l => Object.assign(doc.createElement("span"), { textContent: l }))); bulle.hidden = false;
  const c = (cible.querySelector("circle:not(.cible)") || cible).getBoundingClientRect(), b = bulle.getBoundingClientRect(), haut = c.top - b.height - 10;
  bulle.style.left = Math.max(8, Math.min(root.innerWidth - b.width - 8, c.left + c.width / 2 - b.width / 2)) + "px"; bulle.style.top = (haut < 70 ? c.bottom + 10 : haut) + "px";
}
const cache = () => { if (bulle) bulle.hidden = true; };

function ajouteNote() {
  const lv = App().level(), aujourdhui = cle(new Date()), l = lv ? App().program() : [];
  const { box, ferme } = root.MathEvoDefis.fenetre('<h2>Une note de classe</h2><div class="pg-saisie"><label>Note sur 20<input type="number" id="pgNote" min="0" max="20" step="0.25" inputmode="decimal" data-focus></label><label>Date<input type="date" id="pgDate" max="' + aujourdhui + '" value="' + aujourdhui + '"></label></div>' + (l.length ? '<label class="pg-saisie-ch">Chapitre (facultatif)<select id="pgChapitre"><option value="">–</option>' + l.map(t => '<option value="' + esc(t.id) + '">' + esc(t.title) + '</option>').join("") + '</select></label>' : "") + '<p class="df-etat" role="status"></p><div class="tq-suite"><button type="button" class="btn primary" data-ok>Ajouter</button></div>', "Ajouter une note de classe");
  box.querySelector("[data-ok]").onclick = () => {
    const brut = box.querySelector("#pgNote").value, n = Number(brut.replace(",", ".")), d = box.querySelector("#pgDate").value;
    if (brut === "" || !(n >= 0 && n <= 20)) { box.querySelector(".df-etat").textContent = "Écris une note entre 0 et 20."; return; }
    const v = root.MathEvoAgenda.vraies(), ch = box.querySelector("#pgChapitre")?.value; v.push({ t: Date.now(), d: /^\d{4}-/.test(d) ? d : aujourdhui, n, ch: ch ? [ch] : [] }); while (v.length > 60) v.shift();
    App().save(); ferme(); render();
  };
}

function render() {
  const host = doc.getElementById("progressRoot"); if (!host || !App()) return;
  const lv = App().level(), jours = App().training().days || {};
  if (!lv) { host.innerHTML = '<div class="bib-vide"><h2>Choisis ton niveau</h2><p>Ta progression s’affichera ici, chapitre par chapitre.</p></div>'; return; }
  const programme = App().program().map(c => ({ ...c, etapes: P.de(c.id) })), own = new Set(programme.map(c => c.id)), competences = E.skills.filter(s => own.has(s.topic));
  host.innerHTML = bref(programme, competences, jours) + maintenant(programme, competences) + anneeMarkup(jours) + notesMarkup() + chapitresMarkup(programme);
  // Sur un petit écran, le calendrier s'ouvre sur la semaine en cours.
  const defile = host.querySelector(".pg-defile"), ici = host.querySelector(".pg-cal .ici"); if (ici) defile.scrollLeft = Math.max(0, ici.offsetLeft - defile.clientWidth * .75);
  // La courbe, trop large pour un téléphone, s'ouvre sur les notes les plus récentes.
  const graphe = host.querySelector(".pg-graphe"); if (graphe) graphe.scrollLeft = graphe.scrollWidth;
  root.MathEvoRender.typesetExercise(host.querySelector(".pg-maintenant"));
}
doc.addEventListener("click", event => {
  const b = event.target.closest?.("#progressRoot [data-pg]"); if (!b) return; cache();
  const a = b.dataset.pg;
  if (a === "carnet") { root.MathEvoNav.go("training"); T().showCarnet(); }
  else if (a === "competence") T().startSkill(b.dataset.id);
  else if (a === "chapitre") App().openCourseTheme(b.dataset.id, b.dataset.etape);
  else if (a === "controle") root.MathEvoNav.go("controles");
  else if (a === "note") ajouteNote();
  else if (a === "retire" && confirm("Retirer cette note ?")) { root.MathEvoAgenda.vraies().splice(Number(b.dataset.k), 1); App().save(); render(); }
});
for (const [type, f] of [["pointerover", e => { const c = e.target.closest?.("#progressRoot [data-bulle]"); if (c) montreBulle(c); else cache(); }], ["focusin", e => { const c = e.target.closest?.("#progressRoot [data-bulle]"); if (c) montreBulle(c); else cache(); }], ["scroll", cache]]) doc.addEventListener(type, f, { passive: true, capture: type === "scroll" });

Object.assign(api, { render });
})(typeof globalThis !== "undefined" ? globalThis : this);
