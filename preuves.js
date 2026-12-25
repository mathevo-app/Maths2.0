/* Démonstrations à reconstituer : les étapes sont mélangées, avec des intrus. Format d'une démonstration (preuves-contenu.js) :
   une étape par ligne, dans l'ordre ; « = » en tête de ligne : l'étape peut s'échanger avec la précédente ;
   « ? » : un intrus, suivi de « :: » et de la raison pour laquelle il est faux.
   Fonctions pures, vérifiées par tests/preuves.test.cjs. Page : preuves-page.js. */
(function (root) {
"use strict";
const preuves = [];
function lit(texte) {
  const etapes = [], intrus = []; let rang = 0;
  String(texte).split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    if (l[0] === "?") { const [t, raison = ""] = l.slice(1).split("::").map(x => x.trim()); intrus.push({ t, raison }); return; }
    const meme = l[0] === "="; if (!meme) rang++;
    etapes.push({ t: meme ? l.slice(1).trim() : l, rang });
  });
  return { etapes, intrus };
}
/* theme : chapitre ; cle : identifiant court ; idee : l'indice donné à la demande. */
function preuve(theme, cle, titre, enonce, idee, texte) { preuves.push({ id: theme + "/" + cle, theme, titre, enonce, idee, ...lit(texte) }); }
/* Les bandelettes à mélanger : étapes numérotées à partir de 0, intrus « x0 », « x1 »… */
const bandelettes = p => [...p.etapes.map((e, i) => ({ cle: String(i), t: e.t })), ...p.intrus.map((e, i) => ({ cle: "x" + i, t: e.t }))];
/* Compare la suite proposée à la démonstration. Rend le nombre d'étapes justes depuis le début et, s'il y en a une, la première erreur. */
function verifie(p, suite) {
  const reste = new Set(p.etapes.keys());
  for (let i = 0; i < suite.length; i++) {
    if (suite[i][0] === "x") return { justes: i, erreur: i, type: "intrus", raison: p.intrus[Number(suite[i].slice(1))].raison, complet: false };
    const k = Number(suite[i]), attendu = Math.min(...[...reste].map(j => p.etapes[j].rang));
    if (!reste.has(k) || p.etapes[k].rang !== attendu) return { justes: i, erreur: i, type: "ordre", raison: "Cette étape s’appuie sur quelque chose qui n’est pas encore établi.", complet: false };
    reste.delete(k);
  }
  return { justes: suite.length, erreur: -1, type: reste.size ? "incomplet" : "", raison: "", complet: !reste.size };
}
const api = { preuves, lit, preuve, bandelettes, verifie, duTheme: id => preuves.filter(p => p.theme === id), trouve: id => preuves.find(p => p.id === id) };
root.MathEvoPreuvesData = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
