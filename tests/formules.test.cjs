/* Mise en LaTeX du texte ordinaire : les formules sont converties, le français reste intact. */
const test = require("node:test"), assert = require("node:assert/strict");
const { enFormules } = require("../formules.js");
const f = (t, c) => enFormules(t, c).replace(/\\\(/g, "⟦").replace(/\\\)/g, "⟧");
const verifie = cas => { for (const [texte, attendu] of cas) assert.equal(f(texte), attendu, texte); };

test("les formules sont converties d'un seul tenant", () => verifie([
  ["Soit x < y.", "Soit ⟦x < y⟧."],
  ["f est croissante, donc f(x) ≤ f(y).", "⟦f⟧ est croissante, donc ⟦f(x)\\leqslant f(y)⟧."],
  ["Forme exponentielle de 1 + i", "Forme exponentielle de ⟦1+i⟧"],
  ["En déduire la limite de (1 + 1/n)ⁿ.", "En déduire la limite de ⟦(1+1/n)^n⟧."],
  ["Montrer que pour x > 0 : x / (1 + x) < ln(1 + x) < x.", "Montrer que pour ⟦x > 0⟧ : ⟦x/(1+x) < \\ln(1+x) < x⟧."],
  ["Vers f′(0) = cos 0 = 1.", "Vers ⟦f'(0)=\\cos 0=1⟧."],
  ["Étude complète de x ln x − x", "Étude complète de ⟦x\\ln x-x⟧"],
  ["bande |y − ℓ| < ε", "bande ⟦|y-\\ell| < \\varepsilon⟧"],
  ["Approcher √2 avec Python", "Approcher ⟦\\sqrt{2}⟧ avec Python"],
  ["Forme u'/√u", "Forme ⟦u'/\\sqrt{u}⟧"],
  ["Diagonalisation : A = P D P⁻¹", "Diagonalisation : ⟦A=PDP^{-1}⟧"],
  ["det(A − λI) = 0 équivaut à", "⟦\\det(A-\\lambda I)=0⟧ équivaut à"],
  ["sur [0, 1[ ?", "sur ⟦[0\\,;1[⟧ ?"],
  ["Une base de R² et de ℝ³", "Une base de ⟦R^2⟧ et de ⟦\\mathbb{R}^3⟧"],
  ["le défi ε-N", "le défi ⟦\\varepsilon\\text{-}N⟧"],
  ["Croire que u_n→0 suffit à faire converger Σu_n.", "Croire que ⟦u_n\\to 0⟧ suffit à faire converger ⟦\\sum u_n⟧."],
  ["Le point e^{iωt} tourne", "Le point ⟦e^{i\\omega t}⟧ tourne"],
  ["(1 + 1/n)ⁿ et 0,5 ≤ x", "⟦(1+1/n)^n⟧ et ⟦0{,}5\\leqslant x⟧"],
  ["Résoudre y′ = ay + b", "Résoudre ⟦y'=ay+b⟧"],
  ["Déterminant 2 × 2", "Déterminant ⟦2\\times 2⟧"],
  ["n! chemins", "⟦n!⟧ chemins"],
  ["lim(h→0) (f(a+h)−f(a))/h existe", "⟦\\lim_{h\\to 0}(f(a+h)-f(a))/h⟧ existe"]
].map(([a, b]) => [a, b.replace("u_n\\to 0", "u_{n}\\to 0").replace("\\sum u_n", "\\sum u_{n}")])));

test("les variables isolées sont converties", () => verifie([
  ["f est dérivable en a si la limite existe", "⟦f⟧ est dérivable en ⟦a⟧ si la limite existe"],
  ["Remplace x, y et z par leurs expressions en t dans l’équation", "Remplace ⟦x⟧, ⟦y⟧ et ⟦z⟧ par leurs expressions en ⟦t⟧ dans l’équation"],
  ["Saisis trois formules avec les paramètres a et b", "Saisis trois formules avec les paramètres ⟦a⟧ et ⟦b⟧"],
  ["a est racine de P si", "⟦a⟧ est racine de ⟦P⟧ si"],
  ["Lire a et b sur un graphique", "Lire ⟦a⟧ et ⟦b⟧ sur un graphique"],
  ["la probabilité de A sachant B vaut", "la probabilité de ⟦A⟧ sachant ⟦B⟧ vaut"],
  ["un n-uplet et la racine n-ième", "un ⟦n⟧-uplet et la racine ⟦n⟧-ième"],
  ["Précision ε", "Précision ⟦\\varepsilon⟧"],
  ["Comme le jour J", "Comme le jour J"],
  ["Soit J un intervalle", "Soit ⟦J⟧ un intervalle"]
]));

test("le français n'est jamais pris pour des maths", () => {
  for (const phrase of [
    "Il y a deux cas, et l'aire n'est pas nulle.", "Y a-t-il une solution ?", "Une épreuve a deux issues.", "On a donc une contradiction.", "S'il y en a une, c'est la bonne.",
    "Durée : 2 h 30, sans calculatrice.", "Un mur de 30 m de long et 5 m de haut.", "Le train part à 8 h.", "Exercice corrigé en L1 et en L2.", "Le bac dure 4 h ; note sur 20.",
    "J'ai compris ce qu'il faut faire.", "Commencer cet exercice →", "← Retour à la liste", "Du 12-15 mars", "Note : 14/20", "0 notion(s) sur 16", "Elle y arrive.", "Qui a raison ?", "Cela a pour effet de simplifier.",
    "Sup et Spé", "Concours CCINP · MP", "Analyse · Terminale · Limites", "Ton adresse e-mail", "On y pense, puis on y revient.", "Le candidat a 3 essais.", "Environ 25 % des élèves", "Aujourd’hui, c’est l’heure d’y aller."
  ]) assert.equal(f(phrase), phrase);
});

test("couples, matrices, normes, unités et langues", () => {
  verifie([
    ["Le vecteur nul est (0,0).", "Le vecteur nul est ⟦(0,0)⟧."],
    ["v = (1,2) et f(0,5)", "⟦v=(1,2)⟧ et ⟦f(0{,}5)⟧"],
    ["sur [-1,1] seulement", "sur ⟦[-1\\,;1]⟧ seulement"],
    ["P=[[1,1],[0,1]]", "⟦P=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}⟧"],
    ["‖x‖₁ = Σ|xᵢ|", "⟦\\|x\\|_1=\\sum |x_i|⟧"],
    ["1 m³ = 1 000 litres", "1 ⟦\\mathrm{m}^3⟧ ⟦=⟧ 1 000 litres"],
    ["P(A|B)=P(A∩B)/P(B)", "⟦P(A\\mid B)=P(A\\cap B)/P(B)⟧"],
    ["|zw|=|z||w|", "⟦|zw|=|z||w|⟧"],
    ["à 4 m du mur", "à 4 m du mur"],
    ["Comparez √(ab) et (a+b)/2.", "Comparez ⟦\\sqrt{ab}⟧ et ⟦(a+b)/2⟧."],
    ["Il roule à 50 km/h.", "Il roule à 50 ⟦\\mathrm{km/h}⟧."],
    ["AC = AI + IC avec des vecteurs", "⟦AC=AI+IC⟧ avec des vecteurs"],
    ["P = X² + aX + b", "⟦P=X^2+aX+b⟧"],
    ["u·v = xx' + yy'", "⟦u\\cdot v=xx'+yy'⟧"],
    ["Remontez à u0", "Remontez à ⟦u_{0}⟧"],
    ["un angle de 49,8°", "un angle de ⟦49{,}8^{\\circ}⟧"]
  ]);
  assert.equal(enFormules("elif d >= 4 concerne x"), "elif d >= 4 concerne x");
  for (const phrase of ["A família é livre e geradora.", "Es una base y es libre.", "I think so."]) assert.equal(enFormules(phrase, { langue: "pt" }), phrase);
});

test("les unités qui suivent une formule restent du texte", () => {
  assert.equal(f(" m de long", { formuleAvant: true }), " m de long");
  assert.equal(f(" h, soit", { formuleAvant: true }), " h, soit");
  assert.equal(f(" est la limite de f", { formuleAvant: true }), " est la limite de ⟦f⟧");
  // Conversions : l'unité d'arrivée non plus.
  assert.equal(f(" km en m.", { formuleAvant: true }), " km en m.");
  assert.equal(f(" en L.", { formuleAvant: true }), " en L.");
  assert.equal(f("Convertir 8 km en m."), "Convertir 8 km en m.");
  assert.equal(f(" en h", { formuleAvant: true }), " en ⟦h⟧");
});

test("un texte qui contient déjà du LaTeX n'est pas retouché", () => {
  assert.equal(enFormules("Soit \\(x\\) réel et f"), "Soit \\(x\\) réel et f");
});
