/* Fiches de révision : l'essentiel d'un chapitre sur une carte. Les formules sont rédigées dans fiches-*.js, à raison d'une
   ligne « Nom :: formule :: condition » ; la méthode et les pièges viennent du cours, le dessin des schémas du chapitre.
   « lit », « morceaux » et « trouve » sont des fonctions pures, vérifiées par tests/fiches.test.cjs. Page : fiches-page.js. */
(function (root) {
"use strict";
const fiches = new Map();
/* Plusieurs formules sur une ligne, séparées par \quad : elles deviennent des formules distinctes, qui passent à la ligne sur un
   petit écran. On ne coupe jamais à l'intérieur d'accolades ou d'un environnement. */
function morceaux(f) {
  const style = /^\\displaystyle/.test(f) ? "\\displaystyle " : "", out = []; let prof = 0, debut = 0;
  for (let i = 0; i < f.length; i++) {
    if (f.startsWith("\\begin", i)) prof++; else if (f.startsWith("\\end", i)) prof--;
    else if (f[i] === "{" && f[i - 1] !== "\\") prof++; else if (f[i] === "}" && f[i - 1] !== "\\") prof--;
    else if (!prof) { const m = /^\\q?quad(?![a-zA-Z])/.exec(f.slice(i)); if (m) { out.push(f.slice(debut, i)); i += m[0].length - 1; debut = i + 1; } }
  }
  out.push(f.slice(debut));
  return out.map(x => x.trim()).filter(Boolean).map((x, i) => "$" + (i && style && !/^\\displaystyle/.test(x) ? style : "") + x + "$").join(" ");
}
/* Une formule s'écrit sans dollars ; une ligne qui contient déjà des dollars est une phrase. */
function lit(texte) {
  return String(texte).split("\n").map(l => l.trim()).filter(Boolean).map(l => {
    const [nom, corps = "", condition = ""] = l.split("::").map(x => x.trim());
    return { nom, corps: /\$/.test(corps) || /^«/.test(corps) || !corps ? corps.replace(/^«\s*|\s*»$/g, "") : morceaux(corps), condition };
  });
}
const fiche = (id, texte) => { fiches.set(id, lit(texte)); };
const plat = t => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").toLowerCase();
/* Formules dont le nom, la condition ou le chapitre contient tous les mots cherchés ; celles dont le nom convient passent devant. */
function trouve(topics, texte) {
  // « dérivée » trouve aussi « dérivation » : un mot long est cherché par son début.
  // Les petits mots ne comptent pas : « dérivée du logarithme » cherche « dérivée » et « logarithme ».
  const tous = plat(texte).split(/\s+/).filter(Boolean), utiles = tous.filter(m => !/^(?:de|du|des|la|le|les|l|d|un|une|et|en|a|au|aux|sur|dans|pour|par|avec)$/.test(m)), mots = (utiles.length ? utiles : tous).map(m => m.length >= 6 ? m.slice(0, -2) : m); if (!mots.length) return [];
  return topics.flatMap(t => (fiches.get(t.id) || []).map(l => {
    const nom = plat(l.nom), tout = nom + " " + plat(l.condition) + " " + plat(l.corps.replace(/\\[a-zA-Z]+|[${}\\]/g, " ")) + " " + plat(t.title);
    return mots.every(m => tout.includes(m)) ? { t, l, rang: mots.every(m => nom.includes(m)) ? 0 : mots.some(m => nom.includes(m)) ? 1 : 2 } : null;
  })).filter(Boolean).sort((a, b) => a.rang - b.rang);
}
const api = { fiches, lit, morceaux, fiche, trouve, plat };
root.MathEvoFichesData = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
