/* Recherche partout : accents, familles de mots, ordre des résultats, niveau de l'élève. */
const test = require("node:test");
const assert = require("node:assert/strict");
const R = require("../recherche.js");

const e = (type, titre, texte = "", niveaux) => ({ type, titre, texte, niveaux });
const base = () => [
  e("chapitre", "Dérivation et étude de fonctions", "tangente convexité", ["Terminale"]), e("chapitre", "Dérivation en Première", "taux de variation", ["Première"]),
  e("formule", "Dérivée", "logarithme", ["Terminale"]), e("formule", "Fonction composée", "Dérivation et étude de fonctions", ["Terminale"]),
  e("competence", "Suite géométrique", "", ["Première"]), e("competence", "Limite d’une suite", "", ["Terminale"]), e("page", "Paramètres", "langue thème nuit")
];
const titres = (q, lv) => R.classe(base(), q, lv).flatMap(g => g.liste.map(x => x.titre));

test("sans accents, sans majuscules, avec les mots de la même famille", () => {
  assert.deepEqual(titres("DERIVEE"), titres("dérivée"));
  assert.ok(titres("dérivée").includes("Dérivation en Première"));
  assert.ok(titres("suites").includes("Suite géométrique"));
  assert.deepEqual(titres("nuit"), ["Paramètres"]);
  assert.deepEqual(titres("limite suite"), ["Limite d’une suite"]);
  assert.deepEqual(titres(""), []); assert.deepEqual(titres("   "), []); assert.deepEqual(titres("xyzxyz"), []);
});

test("le titre exact d'abord, puis le niveau de l'élève", () => {
  const formules = R.classe(base(), "dérivée", "Terminale").find(g => g.type === "formule");
  assert.equal(formules.liste[0].titre, "Dérivée"); assert.equal(formules.total, 2);
  const chapitres = lv => R.classe(base(), "dérivation", lv).find(g => g.type === "chapitre").liste[0].titre;
  assert.equal(chapitres("Première"), "Dérivation en Première"); assert.equal(chapitres("Terminale"), "Dérivation et étude de fonctions");
});

test("au plus cinq résultats par type, avec le total", () => {
  const l = Array.from({ length: 12 }, (_, i) => e("exercice", "Suite numéro " + i)), [g] = R.classe(l, "suite");
  assert.equal(g.liste.length, 5); assert.equal(g.total, 12);
});
