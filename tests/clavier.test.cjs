/* Clavier mathématique : écriture LaTeX de la saisie et gestes d'édition. */
const test = require("node:test"), assert = require("node:assert/strict");
const { enTex, appuie, fonctions, rangee, PAVE } = require("../clavier.js");
const E = require("../entrainement.js");
require("../entrainement-lycee.js"); require("../entrainement-sup.js");
const tex = (text, position) => enTex(text, position).replace(/\s+/g, "");
const tape = (...touches) => touches.reduce(appuie, { value: "", start: 0, end: 0 });

test("la saisie s'écrit comme une vraie formule", () => {
  assert.equal(tex("3/4"), "\\frac{3}{4}");
  assert.equal(tex("-3/4"), "-\\frac{3}{4}");
  assert.equal(tex("(x+1)/(2x)"), "\\frac{x+1}{2x}");
  assert.equal(tex("√(2)/2"), "\\frac{\\sqrt{2}}{2}");
  assert.equal(tex("√2x"), "\\sqrt{2}x");
  assert.equal(tex("3x²-2x+1"), "3{x}^{2}-2x+1");
  assert.equal(tex("e^(2x)"), "{\\mathrm{e}}^{2x}");
  assert.equal(tex("2,5"), "2{,}5");
  assert.equal(tex("2pi/3"), "\\frac{2\\pi}{3}");
  assert.equal(tex("ln(x)"), "\\ln\\left(x\\right)");
  assert.equal(tex("2 ; -3"), "2\\;;\\;-3");
  assert.equal(tex("3-2i"), "3-2i");
  assert.equal(tex("3×(-2)"), "3\\times\\left(-2\\right)");
});

test("les priorités affichées sont celles du correcteur", () => {
  assert.equal(tex("1/2x"), "\\frac{1}{2}x");   // (1/2)·x, pas 1/(2x)
  assert.equal(tex("2x/3"), "\\frac{2x}{3}");
  assert.equal(E.compile("1/2x", ["x"])({ x: 4 }), 2);
});

test("une saisie inachevée montre une case vide", () => {
  assert.equal(tex("3/"), "\\frac{3}{\\square}");
  assert.equal(tex("√()"), "\\sqrt{\\square}");
  assert.equal(tex("()/()"), "\\frac{\\square}{\\square}");
  assert.equal(tex("2+"), "2+\\square");
  assert.equal(tex("ln(x"), "\\ln\\left(x\\right.");
  assert.equal(tex(""), "");
});

test("le curseur suit la position de saisie", () => {
  const c = "\\rule[-.22em]{.075em}{1.1em}";
  assert.equal(tex("√(2)", 3), "\\sqrt{2" + c + "}");
  assert.equal(tex("√(2)", 4), "\\sqrt{2}" + c);
  assert.equal(tex("123/4", 1), "\\frac{1" + c + "23}{4}");
  assert.equal(tex("", 0), c);
  // Une formule bien formée, quelle que soit la position : accolades et délimiteurs équilibrés, un seul curseur.
  for (const text of ["(3x²-2)/(x+1)", "e^(2x)-ln(x+1)", "2 ; −3/4 ; √(5)", "x^(n+1)", "3-2i", "-(x+1)²/4", "|a", "2+", ")(", "x="]) for (let p = 0; p <= text.length; p++) {
    const out = enTex(text, p);
    assert.equal(out.split("\\rule").length - 1, 1, text + " @" + p + " : " + out);
    assert.equal((out.match(/{/g) || []).length, (out.match(/}/g) || []).length, out);
    assert.equal((out.match(/\\left/g) || []).length, (out.match(/\\right/g) || []).length, out);
  }
});

test("les touches écrivent des réponses que le correcteur comprend", () => {
  assert.equal(tape("3", "fraction", "4").value, "3/(4)");
  assert.equal(tape("fraction", "3", "droite", "4").value, "(3)/(4)");
  assert.equal(tape("racine", "2", "droite", "×", "3").value, "√(2)×3");
  assert.equal(tape("x", "puissance", "3", "droite", "+", "1").value, "x^(3)+1");
  assert.equal(tape("5", "carre").value, "5²");
  assert.equal(tape("ln", "x", ")").value, "ln(x)");
  assert.equal(tape("(", "x", "+", "1", ")", "carre").value, "(x+1)²");
  const nombre = rep => ({ type: "nombre", rep, simplifie: true });
  assert.equal(E.corrige(nombre(.75), tape("3", "fraction", "4").value).etat, "juste");
  assert.equal(E.corrige(nombre(.75), tape("fraction", "6", "droite", "8").value).etat, "presque");
  assert.equal(E.corrige(nombre(-Math.SQRT1_2), tape("−", "racine", "2", "droite", "fraction", "2").value).etat, "juste");
});

test("effacer retire une fonction entière, jamais une parenthèse seule", () => {
  assert.equal(tape("racine", "efface").value, "");
  assert.equal(tape("racine", "2", "efface", "efface").value, "");
  const s = tape("racine", "2", "droite", "efface");           // le curseur rentre dans la racine
  assert.deepEqual(s, { value: "√(2)", start: 3, end: 3 });
  assert.equal(tape("3", "fraction", "efface").value, "3");
  assert.equal(tape("ln", "x", "gauche", "efface").value, "x");
  for (let essai = 0; essai < 300; essai++) {
    const r = E.rng(essai + 1), touches = ["3", "x", "fraction", "racine", "puissance", "carre", "ln", "(", ")", "+", "−", "gauche", "droite", "efface"];
    let etat = { value: "", start: 0, end: 0 };
    for (let k = 0; k < 14; k++) { etat = appuie(etat, r.pick(touches)); assert.ok(etat.start >= 0 && etat.start <= etat.value.length); enTex(etat.value, etat.start); }
    for (let k = 0; etat.value && k < 120; k++) etat = appuie({ ...etat, start: k ? etat.start || etat.value.length : etat.value.length, end: undefined }, "efface");
    assert.equal(etat.value, "", "impossible de tout effacer");
  }
});

test("une expression tapée au clavier garde sa forme développée", () => {
  const item = { type: "expr", v: "x", rep: "x^2/2+3*x", forme: "developpee" };
  assert.equal(E.corrige(item, "x²/(2)+3x").etat, "juste");
  assert.equal(E.corrige(item, "x^(2)/(2)+3x").etat, "juste");
  assert.equal(E.corrige(item, "(1)/(2)x²+3x").etat, "juste");
  assert.equal(E.corrige({ type: "nombre", rep: 2 ** 3 * 4 }, "2^(3)×4").etat, "juste");
  assert.equal(E.corrige({ type: "nombre", rep: 24 }, "2^(3)3").etat, "juste");
});

test("toute réponse attendue peut s'écrire avec les touches du clavier", () => {
  const manque = new Map();
  for (const s of E.skills) for (let seed = 1; seed <= 40; seed++) for (const d of [1, 2, 3]) {
    const q = E.question(s.id, seed, d);
    if (q.type === "choix") continue;
    const touches = new Set([...fonctions(q), ...PAVE, "0", ","]);
    const texte = q.type === "liste" ? q.rep.map(String).join(";") : q.type === "complexe" ? q.rep.join("") : String(q.rep);
    const noms = texte.replace(/exp/g, "").match(/sqrt|arctan|[a-z]+/gi) || [];
    for (const nom of noms) {
      const lettres = nom === "sqrt" ? ["racine"] : nom === "pi" ? ["π"] : ["ln", "cos", "sin", "tan", "abs"].includes(nom) ? [nom] : [...nom];
      for (const l of lettres) if (!touches.has(l) && !(l === "e" && touches.has("exp"))) manque.set(s.id + " : " + l, texte);
    }
  }
  assert.deepEqual([...manque], []);
  assert.ok(rangee({ type: "expr", v: "x" }).includes("fraction"));
});
