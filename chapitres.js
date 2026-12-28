/* Bibliothèque des chapitres : la même grille pour les cours, les exercices et les fiches. En haut le niveau, puis les
   domaines, puis tous les chapitres de l'année, chacun avec son dessin et où l'élève en est. Aucun écran intermédiaire.
   « range », « cherche » et « apercu » sont des fonctions pures, vérifiées par tests/parcours.test.cjs. */
(function (root) {
"use strict";
const NIVEAUX = [["3ème", "3ème"], ["Seconde", "Seconde"], ["Première", "Première"], ["Terminale", "Terminale"], ["L1", "Licence 1"], ["Sup", "Prépa Sup"], ["Spé", "Prépa Spé"]];
const EXPERTES = "Option Maths expertes";
/* Les années accompagnées, proposées en premier partout où l'on choisit un niveau. */
const CIBLE = ["Première", "Terminale"];
const CHOIX = [...NIVEAUX.filter(([id]) => CIBLE.includes(id)), ...NIVEAUX.filter(([id]) => !CIBLE.includes(id))];
const nomNiveau = l => (NIVEAUX.find(n => n[0] === l) || [l, l])[1];
const plat = text => String(text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").toLowerCase();

/* Mots d'une recherche : sans accent, et sans les petits mots (« dérivée du logarithme » cherche « derivee » et « logarithme »). */
const VIDES = new Set(["de", "du", "des", "la", "le", "les", "l", "d", "un", "une", "et", "en", "a", "au", "aux", "sur", "dans", "pour", "par", "avec", "qu", "que"]);
const motsDe = texte => { const l = plat(texte).split(/\s+/).filter(Boolean), utiles = l.filter(m => !VIDES.has(m)); return utiles.length ? utiles : l; };

const vu = {
  "3ème": t => t.level === "3ème", Seconde: t => t.level === "Seconde", "Première": t => t.level === "Première",
  Terminale: t => ["Terminale", "Lycée", "Maths Expertes"].includes(t.level), L1: t => t.level === "L1",
  Sup: t => ["L1", "Prépa"].includes(t.level), "Spé": t => ["Spé", "Prépa"].includes(t.level)
};
const groupe = t => t.level === "Maths Expertes" ? EXPERTES : t.strand || t.category;
/* Les chapitres d'un niveau, rangés par domaine : [[domaine, [chapitres]], …], l'option en dernier. */
function range(topics, niveau, noms = []) {
  const groupes = new Map();
  topics.filter(vu[niveau] || (() => true)).forEach(t => { const g = groupe(t); if (!groupes.has(g)) groupes.set(g, []); groupes.get(g).push(t); });
  const rang = g => g === EXPERTES ? 99 : Math.max(0, noms.indexOf(g));
  return [...groupes].sort((a, b) => rang(a[0]) - rang(b[0]));
}
/* Tous les mots cherchés doivent se trouver dans le titre, le résumé ou les notions du chapitre ; un titre passe devant. */
function cherche(topics, texte) {
  const mots = motsDe(texte); if (!mots.length) return [];
  return topics.map(t => {
    const titre = plat(t.title), tout = titre + " " + plat([t.chapter, t.summary, ...(t.definitions || []).map(d => d[0]), ...(t.theorems || []).map(x => x.title)].join(" "));
    return !mots.every(m => tout.includes(m)) ? null : [mots.every(m => titre.includes(m)) ? (titre.startsWith(mots[0]) ? 0 : 1) : 2, t];
  }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

/* Début d'un énoncé, pour l'afficher sur une carte : une formule n'est jamais coupée. */
function apercu(texte, max = 118) {
  const net = String(texte ?? "").replace(/⟦[^⟧]*⟧/g, " ").replace(/\*\*/g, "").replace(/\\displaystyle\s*/g, "").replace(/\s+/g, " ").trim();
  const bout = s => s.replace(/[\s,;:.(]+$/, "") + "…";
  let sortie = "", place = 0;
  for (const [i, m] of net.split(/(\\\(.*?\\\)|\\\[.*?\\\]|\$\$.*?\$\$|\$[^$]*\$)/).entries()) {
    if (i % 2) {
      const f = m.replace(/^\\\[(.*)\\\]$/, "\\($1\\)").replace(/^\$\$(.*)\$\$$/, "$$$1$$"), poids = Math.min(46, f.replace(/\\[a-zA-Z]+/g, "x").replace(/[{}$\\ ]/g, "").length);
      if (place && place + poids > max) return bout(sortie);
      sortie += f; place += poids; continue;
    }
    if (place + m.length > max) { const reste = m.slice(0, Math.max(0, max - place)), fin = reste.lastIndexOf(" "); return bout(sortie + (fin > 0 ? reste.slice(0, fin) : "")); }
    sortie += m; place += m.length;
  }
  return sortie;
}

const api = { NIVEAUX, CIBLE, CHOIX, EXPERTES, nomNiveau, plat, motsDe, groupe, range, cherche, apercu };
root.MathEvoChapitres = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const V = root.MathEvoVignettes, esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pluriel = (n, s) => n + " " + s + (n > 1 ? "s" : "");

/* Choix du niveau : des boutons sur grand écran, une ligne repliée sur téléphone (même forme que l'entraînement). */
let ouvert = "";
function niveaux(host, { actif, choisit, cle }) {
  const on = ouvert === cle || !actif; // sans niveau connu, le choix est déjà déplié
  host.className = "tr-niveau" + (on ? " ouvert" : "");
  host.innerHTML = '<button type="button" class="tr-niveau-actuel" aria-expanded="' + on + '"><span>Niveau :</span> <b>' + esc(actif ? nomNiveau(actif) : "à choisir") + '</b><i>Changer</i></button>' +
    '<div class="tr-niveaux" role="group" aria-label="Niveau">' + CHOIX.map(([id, nom], i) => (i === CIBLE.length ? '<span class="niv-aussi">Aussi</span>' : "") + '<button type="button" data-niveau="' + id + '" aria-pressed="' + (id === actif) + '"' + (id === actif ? ' class="active"' : "") + '>' + nom + '</button>').join("") + '</div>';
  host.querySelector(".tr-niveau-actuel").onclick = event => { ouvert = ouvert === cle ? "" : cle; host.classList.toggle("ouvert", ouvert === cle); event.currentTarget.setAttribute("aria-expanded", ouvert === cle); };
  host.querySelectorAll("[data-niveau]").forEach(b => { b.onclick = () => { ouvert = ""; choisit(b.dataset.niveau); }; });
}

const carte = (t, attribut, info) => '<button type="button" class="prog-chapitre ' + V.duTheme(t).classe + '" ' + attribut + '="' + esc(t.id) + '"><span class="tuile">' + (V.svg(t.id) || V.duTheme(t).symbole) + '</span><span class="prog-titre">' + esc(t.title) + '</span><span class="prog-etat">' + esc(info.etat) + '</span>' + (info.frise || "") + '</button>';

/* La grille. « domaine » filtre ; « recherche » parcourt tous les niveaux et range les résultats par niveau. */
function grille(host, o) {
  const { topics, niveau, domaine, recherche, attribut, info, choisit, changeDomaine, suite = "" } = o;
  const corps = l => '<div class="prog-liste">' + l.map(t => carte(t, attribut, info(t))).join("") + '</div>';
  let html = "", affiche = 0;
  if (recherche.trim()) {
    const trouves = cherche(topics, recherche), par = new Map(); trouves.forEach(t => { const n = t.level === "Maths Expertes" ? "Maths expertes" : t.level === "Lycée" ? "Terminale" : t.level === "Prépa" ? "Prépa Sup et Spé" : nomNiveau(t.level); if (!par.has(n)) par.set(n, []); par.get(n).push(t); });
    affiche = trouves.length;
    html = trouves.length ? '<p class="bib-total">' + pluriel(trouves.length, "chapitre") + (trouves.length > 1 ? " trouvés" : " trouvé") + '</p>' + [...par].map(([nom, l]) => '<section class="bib-groupe"><h2>' + esc(nom) + '</h2>' + corps(l) + '</section>').join("") : '<div class="bib-vide"><p>Aucun chapitre ne correspond à « ' + esc(recherche.trim()) + ' ».</p><p class="subtle">Essaie un mot plus court, comme « dérivée » ou « suite ».</p></div>';
  } else if (!niveau) {
    html = '<div class="bib-vide"><h2>Choisis ton niveau</h2><p>Tous les chapitres de ton année s’afficheront ici.</p></div>';
  } else {
    const groupes = range(topics, niveau, V.noms), noms = groupes.map(g => g[0]), choisi = noms.includes(domaine) ? domaine : "";
    affiche = groupes.length;
    html = (groupes.length > 1 ? '<div class="puces bib-domaines" role="group" aria-label="Domaine"><button type="button" data-dom-choix=""' + (choisi ? "" : ' class="active"') + ' aria-pressed="' + !choisi + '">Tout</button>' + groupes.map(([g]) => { const d = V.domaine(g); return '<button type="button" class="' + d.classe + (g === choisi ? " active" : "") + '" data-dom-choix="' + esc(g) + '" aria-pressed="' + (g === choisi) + '"><i aria-hidden="true">' + d.symbole + '</i><span>' + esc(g === EXPERTES ? "Maths expertes" : g) + '</span></button>'; }).join("") + '</div>' : "") +
      groupes.filter(([g]) => !choisi || g === choisi).map(([g, l]) => { const d = V.domaine(g); return '<section class="bib-groupe ' + d.classe + '"><h2><span class="dom-symb" aria-hidden="true">' + d.symbole + '</span>' + esc(g) + ' <small>' + pluriel(l.length, "chapitre") + '</small></h2>' + corps(l) + '</section>'; }).join("") + suite;
  }
  host.innerHTML = html;
  host.querySelectorAll("[" + attribut + "]").forEach(b => { b.onclick = () => choisit(b.getAttribute(attribut)); });
  host.querySelectorAll("[data-dom-choix]").forEach(b => { b.onclick = () => changeDomaine(b.dataset.domChoix); });
  return affiche;
}
Object.assign(api, { niveaux, grille, carte });
})(typeof globalThis !== "undefined" ? globalThis : this);
