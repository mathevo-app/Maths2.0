/* Parcours d'un chapitre en quatre étapes : comprendre (le cours), s'entraîner (les compétences), approfondir (les
   exercices), se tester (un contrôle). Tout se déduit du travail déjà enregistré : il n'y a rien à cocher.
   « etapes », « part » et « lecture » sont des fonctions pures, vérifiées par tests/parcours.test.cjs. */
(function (root) {
"use strict";
const NOTE = 14, EXERCICES = 5, ATTENTE = 8000;
const borne = (a, b) => b > 0 ? Math.max(0, Math.min(1, a / b)) : 0, fr = x => String(x).replace(".", ",");

/* Les étapes d'un chapitre, d'après ce que l'élève y a fait. Une étape sans contenu n'apparaît pas. */
function etapes({ lues = 0, pages = 0, solides = 0, competences = 0, reussis = 0, exercices = 0, note = -1 } = {}) {
  const but = Math.min(EXERCICES, exercices);
  return [
    { cle: "course", nom: "Comprendre", r: borne(lues, pages), texte: pages && lues >= pages ? "Cours lu" : lues ? lues + " / " + pages + " pages" : "Le cours" },
    competences ? { cle: "skills", nom: "S’entraîner", r: borne(solides, competences), texte: solides + " / " + competences + (competences > 1 ? " solides" : " solide") } : null,
    but ? { cle: "practice", nom: "Approfondir", r: borne(reussis, but), texte: Math.min(reussis, but) + " / " + but + (but > 1 ? " réussis" : " réussi") } : null,
    competences ? { cle: "test", nom: "Se tester", r: note < 0 ? 0 : borne(note, NOTE), texte: note < 0 ? "Note sur 20" : fr(note) + "/20" } : null
  ].filter(Boolean).map(e => ({ ...e, ok: e.r >= 1 }));
}
const part = liste => liste.length ? liste.reduce((s, e) => s + e.r, 0) / liste.length : 0;
const acquis = liste => liste.length > 0 && liste.every(e => e.ok);
const suivante = liste => liste.find(e => !e.ok) || null;

/* Pages de cours lues : { v: numéros vus, n: nombre de pages }. Si le cours a changé de longueur, la part lue est conservée. */
function lecture(ancien, page, total) {
  const vus = new Set(Array.isArray(ancien?.v) ? ancien.v.filter(Number.isInteger) : []);
  if (ancien?.n && ancien.n !== total) { const deja = Math.floor(vus.size / ancien.n * total); vus.clear(); for (let k = 0; k < deja; k++) vus.add(k); }
  if (Number.isInteger(page) && page >= 0 && page < total) vus.add(page);
  return { v: [...vus].filter(k => k < total).sort((a, b) => a - b), n: total };
}

const api = { NOTE, EXERCICES, etapes, part, acquis, suivante, lecture };
root.MathEvoParcours = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const App = () => root.MathEvoApp, icon = root.MathEvoIcon;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lus = () => { const t = App().training(); if (!t.lus || typeof t.lus !== "object" || Array.isArray(t.lus)) t.lus = {}; return t.lus; };

function de(id) {
  const lu = lus()[id], drills = root.MathEvoTraining.forTopic(id), exos = App().exercises(id), solved = new Set(App().solved());
  return etapes({ lues: lu?.v?.length || 0, pages: lu?.n || 0, solides: drills.filter(s => root.MathEvoTraining.solid(s.id)).length, competences: drills.length, exercices: exos.length, reussis: exos.filter(e => solved.has(e.id)).length, note: root.MathEvoControles ? root.MathEvoControles.meilleure(id) : -1 });
}

/* Petite frise pour les cartes de chapitre : une case par étape, remplie à mesure. */
function mini(liste) {
  const faites = liste.filter(e => e.ok).length;
  return '<span class="pc-mini" role="img" aria-label="' + faites + " / " + liste.length + (faites > 1 ? " étapes faites" : " étape faite") + '">' + liste.map(e => '<i class="' + (e.ok ? "ok" : "") + '"><s style="width:' + Math.round(100 * e.r) + '%"></s></i>').join("") + '</span>';
}
/* Ce qu'il reste à faire, en deux mots, sous le titre d'un chapitre. */
function etat(liste) {
  if (acquis(liste)) return "Chapitre maîtrisé";
  if (!part(liste)) return "À commencer";
  const e = suivante(liste);
  return "À suivre : " + e.nom.toLowerCase();
}

/* Onglets de la page d'un chapitre : la frise sert de navigation. */
function onglets(liste, actif) {
  return liste.map((e, i) => '<button type="button" role="tab" data-theme-tab="' + e.cle + '" aria-selected="' + (e.cle === actif) + '" class="' + (e.ok ? "ok" : "") + (e.cle === actif ? " active" : "") + '"><span class="pc-rond" aria-hidden="true">' + (e.ok ? icon("coche") : i + 1) + '</span><span class="pc-nom"><b>' + e.nom + '</b><small>' + esc(e.texte) + '</small></span></button>').join("");
}
const tampon = id => { const t = App().training().tampons?.[id]; return t ? '<span class="pc-tampon" role="img" aria-label="Chapitre maîtrisé"><b>Maîtrisé</b><small>' + new Date(t).toLocaleDateString(root.MathEvoPrefs?.get().language || "fr") + '</small></span>' : ""; };

/* Après un progrès : la page ouverte est remise à jour, et un chapitre terminé reçoit son tampon. */
function rafraichis(id) {
  const liste = de(id), t = App().training();
  if (acquis(liste) && !t.tampons?.[id]) {
    t.tampons = { ...(t.tampons || {}), [id]: Date.now() }; App().note();
    App().toast("Chapitre maîtrisé : " + ((root.TOPICS || []).find(x => x.id === id)?.title || ""));
  }
  const page = doc.querySelector('#courseDetail [data-parcours="' + id + '"]'); if (!page) return;
  liste.forEach((e, i) => {
    const b = page.querySelector('[data-theme-tab="' + e.cle + '"]'); if (!b) return;
    b.classList.toggle("ok", e.ok); b.querySelector("small").textContent = e.texte; b.querySelector(".pc-rond").innerHTML = e.ok ? icon("coche") : i + 1;
  });
  const place = doc.querySelector("#courseDetail .ch-tampon"); if (place && !place.firstChild) place.innerHTML = tampon(id);
}

/* Lecture : une page compte quand on passe à la suivante, ou après quelques secondes à l'écran. */
let garde = 0;
function lis(id, page, total) {
  const avant = lus()[id], apres = lecture(avant, page, total);
  if (avant && avant.n === apres.n && avant.v?.length === apres.v.length) return;
  lus()[id] = apres; App().note(); rafraichis(id);
}
function page(id, i, total) {
  clearTimeout(garde);
  garde = setTimeout(() => { const feuille = doc.querySelector("#view-courses.active #courseDetail .theme-course"); if (feuille && !feuille.hidden && feuille.getClientRects().length && !doc.hidden) lis(id, i, total); }, ATTENTE);
}

Object.assign(api, { de, mini, etat, onglets, tampon, rafraichis, lis, page });
})(typeof globalThis !== "undefined" ? globalThis : this);
