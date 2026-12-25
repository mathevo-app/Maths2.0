/* Prochain contrôle : l'élève note la date et les chapitres, l'application en déduit quoi faire aujourd'hui à partir du
   parcours de chaque chapitre (parcours.js). Une fois la date passée, il peut noter sa vraie note.
   La date et les chapitres sont ceux des objectifs du profil : les exercices conseillés les suivent aussi.
   « joursAvant » et « plan » sont des fonctions pures, vérifiées par tests/agenda.test.cjs. */
(function (root) {
"use strict";
const DUREES = { course: 20, skills: 15, practice: 25, test: 10 };
/* Nombre de jours entre aujourd'hui et une date « 2027-01-12 », à minuit, heure locale. */
function joursAvant(date, maintenant = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || ""); if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])); if (d.getMonth() !== Number(m[2]) - 1) return null;
  return Math.round((d - new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate())) / 86400000);
}
/* chapitres : [{ id, etapes }] (étapes de parcours.js). Les étapes restantes sont réparties sur les jours qui restent :
   on comprend et on s'entraîne sur tout avant d'approfondir, et les contrôles d'entraînement viennent en dernier. */
function plan(chapitres, jours) {
  const reste = [];
  ["course", "skills", "practice", "test"].forEach((cle, tour) => chapitres.forEach((c, k) => { const e = c.etapes.find(x => x.cle === cle); if (e && !e.ok) reste.push({ id: c.id, cle, nom: e.nom, texte: e.texte, minutes: Math.max(5, Math.round(DUREES[cle] * (1 - e.r) / 5) * 5), ordre: tour < 2 ? k * 2 + tour : 1000 * tour + k }); }));
  reste.sort((a, b) => a.ordre - b.ordre);
  const seances = Math.max(1, jours || 0), nombre = Math.ceil(reste.length / seances);
  return { reste: reste.length, aujourdhui: reste.slice(0, Math.min(4, Math.max(reste.length ? 1 : 0, nombre))), total: chapitres.reduce((n, c) => n + c.etapes.length, 0) };
}
const compte = j => j === 0 ? "aujourd’hui" : j === 1 ? "demain" : "dans " + j + " jours";
const api = { joursAvant, plan, compte };
root.MathEvoAgenda = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const App = () => root.MathEvoApp, P = root.MathEvoParcours, V = root.MathEvoVignettes, B = root.MathEvoChapitres, icon = root.MathEvoIcon;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const topicOf = id => (root.TOPICS || []).find(t => t.id === id), fr = x => String(x).replace(".", ",");
const jourLong = date => { const [a, m, j] = date.split("-").map(Number); return new Intl.DateTimeFormat(root.MathEvoPrefs.get().language, { weekday: "long", day: "numeric", month: "long" }).format(new Date(a, m - 1, j)); };
const vraies = () => { const t = App().training(); if (!Array.isArray(t.vraies)) t.vraies = []; return t.vraies; };

/* Ce qui est prévu, ou null. */
function prevu() {
  const g = App().goals(), j = joursAvant(g.date), ids = g.topics.filter(topicOf); if (j === null) return null;
  return { date: g.date, jours: j, chapitres: ids.map(id => ({ id, etapes: P.de(id) })) };
}
/* Petite carte de la colonne de droite, sur l'accueil. */
function carte() {
  const c = prevu();
  if (!c) return '<button type="button" class="ag-carte vide" data-agenda="ouvre">' + icon("calendrier") + '<span><b>Un contrôle bientôt ?</b><small>Note sa date : je te prépare un plan.</small></span></button>';
  if (c.jours < 0) return '<div class="ag-carte passe">' + icon("calendrier") + '<div><b><span>Ton contrôle du</span> <span>' + esc(jourLong(c.date).replace(/^\S+\s/, "")) + '</span></b><label>Ta note sur 20 <input type="number" min="0" max="20" step="0.25" inputmode="decimal" id="agNote"></label><div class="ag-boutons"><button type="button" class="btn primary" data-agenda="note">Enregistrer</button><button type="button" class="text-btn" data-agenda="efface">Passer</button></div></div></div>';
  return '<button type="button" class="ag-carte" data-agenda="ouvre"><span class="ag-jours" aria-hidden="true">' + (c.jours ? '<b>' + c.jours + '</b><small>' + (c.jours > 1 ? "jours" : "jour") + '</small>' : '<small>jour</small><b>J</b>') + '</span><span><b>' + (c.jours > 1 ? "Prochain contrôle" : "Contrôle " + compte(c.jours)) + '</b><small>' + esc(c.chapitres.map(x => topicOf(x.id).title).join(", ") || jourLong(c.date)) + '</small></span></button>';
}
/* Le plan du jour, sous la question du jour. */
function planche() {
  const c = prevu(); if (!c || c.jours < 0 || !c.chapitres.length) return "";
  const p = plan(c.chapitres, c.jours), total = p.aujourdhui.reduce((n, x) => n + x.minutes, 0);
  return '<section class="ag-plan"><div class="ag-tete"><div><h2><span>Ton contrôle du</span> <span>' + esc(jourLong(c.date)) + '</span></h2><p>' + (p.reste ? "<span>Il reste " + p.reste + (p.reste > 1 ? " étapes" : " étape") + " sur " + p.total + ".</span> <span>Aujourd’hui, environ " + total + " minutes.</span>" : "Tout est fait. Repose-toi, ou refais un contrôle blanc pour le plaisir.") + '</p></div><button type="button" class="text-btn" data-agenda="ouvre">Modifier</button></div>' +
    (p.reste ? '<ol class="ag-jour">' + p.aujourdhui.map(x => { const t = topicOf(x.id); return '<li><button type="button" class="' + V.duTheme(t).classe + '" data-agenda-etape="' + x.cle + '" data-agenda-chapitre="' + esc(x.id) + '"><span class="tuile">' + V.svg(x.id) + '</span><span><b>' + esc(x.nom) + '</b><small>' + esc(t.title) + '</small></span><i>' + x.minutes + ' min</i></button></li>'; }).join("") + '</ol>' : "") +
    '<ul class="ag-chapitres">' + c.chapitres.map(x => '<li><span>' + esc(topicOf(x.id).title) + '</span>' + P.mini(x.etapes) + '</li>').join("") + '</ul></section>';
}

/* Fenêtre : la date et les chapitres. */
function ouvre() {
  const g = App().goals(), lv = App().level(), j = joursAvant(g.date), choix = new Set(j !== null && j >= 0 ? g.topics : []), demain = new Date(Date.now() + 86400000), iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (!lv) { App().toast("Choisis d’abord ton niveau."); return; }
  const groupes = B.range(root.TOPICS || [], lv, V.noms);
  const { box, ferme } = root.MathEvoDefis.fenetre('<h2>Ton prochain contrôle</h2><label class="ag-date">Quand ?<input type="date" id="agDate" min="' + iso(new Date()) + '" value="' + esc(j !== null && j >= 0 ? g.date : iso(demain)) + '"></label><p class="ag-sur">Sur quoi ? <small>5 chapitres au plus</small></p><div class="ag-liste">' + groupes.flatMap(([, l]) => l).map(t => '<button type="button" class="' + V.duTheme(t).classe + '" data-chap="' + esc(t.id) + '" aria-pressed="' + choix.has(t.id) + '">' + esc(t.title) + '</button>').join("") + '</div><p class="df-etat" role="status"></p><div class="tq-suite"><button type="button" class="btn primary" data-ok>Préparer mon plan</button>' + (g.date ? '<button type="button" class="btn ghost" data-retire>Retirer ce contrôle</button>' : "") + '</div>', "Ton prochain contrôle");
  box.classList.add("ag-fenetre");
  const etat = box.querySelector(".df-etat");
  box.querySelectorAll("[data-chap]").forEach(b => { b.onclick = () => { const id = b.dataset.chap; if (choix.has(id)) choix.delete(id); else if (choix.size >= 5) { etat.textContent = "Cinq chapitres au plus : retires-en un d’abord."; return; } else choix.add(id); etat.textContent = ""; b.setAttribute("aria-pressed", choix.has(id)); }; });
  box.querySelector("[data-ok]").onclick = () => {
    const date = box.querySelector("#agDate").value, n = joursAvant(date);
    if (n === null || n < 0) { etat.textContent = "Choisis une date à venir."; return; }
    if (!choix.size) { etat.textContent = "Choisis au moins un chapitre."; return; }
    App().setGoals({ topics: [...choix], date }); ferme(); root.MathEvoHome.render(true);
    doc.querySelector(".ag-plan")?.scrollIntoView({ block: "center", behavior: root.MathEvoPrefs.scrollBehavior() });
  };
  const r = box.querySelector("[data-retire]"); if (r) r.onclick = () => { App().setGoals({ topics: [], date: "" }); ferme(); root.MathEvoHome.render(true); };
}
doc.addEventListener("click", event => {
  const b = event.target.closest?.("[data-agenda]"), e = event.target.closest?.("[data-agenda-etape]");
  if (e) { App().openCourseTheme(e.dataset.agendaChapitre, e.dataset.agendaEtape); return; }
  if (!b) return;
  if (b.dataset.agenda === "ouvre") { ouvre(); return; }
  const g = App().goals();
  if (b.dataset.agenda === "note") {
    const n = Number(String(doc.getElementById("agNote").value).replace(",", "."));
    if (!(n >= 0 && n <= 20) || doc.getElementById("agNote").value === "") { App().toast("Écris une note entre 0 et 20."); return; }
    vraies().push({ t: Date.now(), d: g.date, n, ch: g.topics.slice(0, 5) }); while (vraies().length > 60) vraies().shift();
    App().toast(n >= 14 ? "Bravo pour ce " + fr(n) + " !" : "C’est noté. On prépare le prochain.");
  }
  App().setGoals({ topics: [], date: "" }); root.MathEvoHome.render(true);
});
Object.assign(api, { prevu, carte, planche, ouvre, vraies });
})(typeof globalThis !== "undefined" ? globalThis : this);
