const test = require("node:test");
const assert = require("node:assert");
const { speakable, pieces } = require("../voix.js");

test("les formules se lisent en français", () => {
  assert.match(speakable("Calcule $\\frac{x^2}{\\sqrt{x+1}}$."), /x au carré sur racine de x plus 1/);
  assert.match(speakable("$\\lim_{x \\to +\\infty} e^{-x} = 0$"), /la limite quand x tend vers plus l'infini de e puissance moins x égale 0/);
  assert.match(speakable("$\\int_0^1 f(x)\\,dx \\geq 0$"), /l'intégrale de 0 à 1 de f\(x\) dx supérieur ou égal à 0/);
  assert.match(speakable("Pour $x \\in \\mathbb{R}$, $u_{n+1} = 2u_n - 3$."), /x appartient à R, u indice n plus 1 égale 2u indice n moins 3/);
});

test("la mise en forme n'est pas lue, le texte reste intact", () => {
  assert.equal(speakable("## Titre\n- **Très bien** : c'est-à-dire ?"), "Titre\nTrès bien : c'est-à-dire ?");
  assert.doesNotMatch(speakable("$$\\left(a+b\\right)^{2}$$"), /[\\{}$^]/);
});

test("la lecture est découpée en morceaux courts", () => {
  const parts = pieces("Une phrase. " + "mot ".repeat(100) + "fin ?", 60);
  assert.equal(parts[0], "Une phrase.");
  assert.ok(parts.every(p => p.length <= 60));
});
