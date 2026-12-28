/* Entraînement infini : chaque compétence est tirée des centaines de fois. La réponse annoncée est recalculée par un
   autre chemin (« verif »), puis donnée au correcteur comme le ferait un élève. */
const test = require("node:test");
const assert = require("node:assert/strict");
const E = require("../entrainement.js");
require("../entrainement-lycee.js");
require("../entrainement-sup.js");
for (const file of ["3eme", "lycee", "terminale", "sup"]) require("../entrainement-plus-" + file + ".js");
// Commandes LaTeX que MathJax connaît : une commande collée au mot suivant (« \capJ ») serait affichée en rouge.
const COMMANDES = new Set(("alpha approx begin beta big bigcap bigcup bigl bigr binom boxed cap cdot cdots chi circ cos cup dbinom ddots deg Delta delta det dfrac dim displaystyle div dots ell emptyset end equiv exists exp forall frac gamma Gamma ge geqslant hline iff implies in infty int ker Lambda lambda langle ldots left leqslant lim ln log lvert Lvert lVert rVert mapsto mathbb mathcal mathrm mathbf max min mid mu nabla ne neq notin oint operatorname overline overrightarrow parallel partial perp phi pi pm pmod prod quad qquad rangle rho right rvert setminus sigma Sigma sim sin sqrt subset subseteq sum sup inf arcsin arccos arctan tan text textstyle tfrac theta Theta times to top underbrace varepsilon varnothing varphi vdots vec vee wedge widehat xi zeta omega Omega ch sh th gcd nmid longmapsto rightarrow Rightarrow Leftrightarrow cdotp").split(" "));
const math = require("../lab/math.js");
void math;

test("catalogue : identifiants uniques, niveaux et notions connus", () => {
  const ids = E.skills.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 350, ids.length + " compétences");
  for (const s of E.skills) assert.ok(s.niveaux.length && s.niveaux.every(n => E.LEVELS.includes(n)), s.id);
  for (const level of E.LEVELS) assert.ok(E.skills.filter(s => s.niveaux.includes(level)).length >= 8, "trop peu de compétences : " + level);
});

for (const s of E.skills) test("compétence " + s.id, () => {
  for (const d of [1, 2, 3]) for (let k = 1; k <= 120; k++) {
    const q = E.question(s.id, k * 7919 + d, d), where = s.id + " d" + d + " graine " + k + " : " + q.q;
    const text = [q.q, q.tex, q.aide, ...q.etapes, ...(q.choix || []).flatMap(c => [c.texte, c.note])].join(" ");
    assert.ok(!/undefined|NaN|Infinity|\$\{|\[object|--|\+-|\+\s*\+/.test(text), "texte mal formé, " + where);
    assert.equal((text.match(/\$/g) || []).length % 2, 0, "formule non fermée, " + where);
    for (const [, name] of text.replace(/\\\\/g, " ").matchAll(/\\([a-zA-Z]+)/g)) assert.ok(COMMANDES.has(name), "commande LaTeX inconnue \\" + name + ", " + where);
    assert.equal(q.verif(), true, "réponse fausse, " + where);
    if (q.type === "choix") {
      assert.equal(q.choix.filter(c => c.ok).length, 1, where);
      assert.ok(q.choix.length >= 3, where);
      assert.equal(E.corrige(q, q.choix.findIndex(c => c.ok)).etat, "juste", where);
      assert.equal(E.corrige(q, q.choix.findIndex(c => !c.ok)).etat, "faux", where);
      continue;
    }
    const given = q.type === "liste" ? q.rep.join(" ; ") : q.type === "complexe" ? q.rep[0] + (q.rep[1] < 0 ? "" : "+") + q.rep[1] + "i" : String(q.rep);
    assert.equal(E.corrige({ ...q, forme: null }, given).etat, "juste", "réponse attendue refusée, " + where);
    for (const [value] of q.pieges || []) assert.notEqual(E.corrige({ ...q, simplifie: false }, String(value)).etat, "juste", "erreur classique acceptée, " + where);
  }
});

test("lecture des réponses d'élèves", () => {
  const n = (rep, answer, more) => E.corrige({ type: "nombre", rep, ...more }, answer).etat;
  for (const [rep, answer] of [[0.75, "3/4"], [0.75, "0,75"], [Math.SQRT2, "√2"], [2 * Math.sqrt(3), "2√3"], [12000, "12 000 €"], [5, "x = 5"], [-2, "−2"], [2 * Math.PI / 3, "2π/3"], [15, "15 %"], [Math.E - 1, "e-1"]]) assert.equal(n(rep, answer), "juste", answer);
  assert.equal(n(0.75, "6/8", { simplifie: true }), "presque");
  assert.equal(n(Math.SQRT2, "1,41"), "presque");
  assert.equal(n(3, "abc"), "illisible");
  assert.equal(n(3, ""), "illisible");
  assert.equal(n(12.34, "12,3", { arrondi: 1 }), "juste");
  assert.equal(n(12.34, "12,4", { arrondi: 1 }), "faux");
  const e = (rep, answer, forme) => E.corrige({ type: "expr", rep, forme }, answer).etat;
  assert.equal(e("x^2+x-6", "x² + x − 6", "developpee"), "juste");
  assert.equal(e("x^2+x-6", "(x+3)(x-2)", "developpee"), "presque");
  assert.equal(e("(x-3)*(x+3)", "(x+3)(x-3)", "factorisee"), "juste");
  assert.equal(e("(x-3)*(x+3)", "x²-9", "factorisee"), "presque");
  assert.equal(e("(x+1)*exp(x)", "f'(x) = xe^x + e^x"), "juste");
  assert.equal(e("(x+1)*exp(x)", "xe^x"), "faux");
  const l = (rep, answer, ordre) => E.corrige({ type: "liste", rep, ordre }, answer).etat;
  assert.equal(l([2, -3], "-3 ; 2"), "juste");
  assert.equal(l([2, -3], "x = 2 ou x = -3"), "juste");
  // Écritures de copie : ensemble des solutions, virgule suivie d'un espace ou d'un signe moins, « x » pour « fois ».
  for (const answer of ["S = {-3 ; 2}", "S={2;-3}", "2, -3", "2,-3"]) assert.equal(l([2, -3], answer), "juste", answer);
  assert.equal(l([2.5, 1], "2,5 ; 1"), "juste");
  assert.equal(l([2, 5], "2,5"), "faux");
  assert.equal(n(2, "S = {2}"), "juste"); assert.equal(n(-1500, "-1,5 x 10^3"), "juste");
  assert.equal(e("3x^2-2x+1", "3X²-2X+1", "developpee"), "juste"); assert.equal(e("(x+1)*exp(x)", "(X+1)exp(X)"), "juste");
  assert.equal(l([2, -3], "2"), "presque");
  assert.equal(l([2, -3], "2 ; 3"), "faux");
  assert.equal(l([1, 2], "2 ; 1", true), "faux");
  assert.equal(E.corrige({ type: "complexe", rep: [0, -1] }, "-i").etat, "juste");
  assert.equal(E.corrige({ type: "complexe", rep: [3, -2] }, "3 - 2i").etat, "juste");
});
