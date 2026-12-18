/* Terminale, Suites numériques : entraînement au raisonnement par récurrence (initialisation, hérédité, conclusion).
   Chargé après chains-lycee.js. Les exercices s'ajoutent à la chaîne existante sans changer les identifiants déjà publiés. */
(() => {
"use strict";
const R = String.raw;
const TOPIC = "term-sequences";
const topic = window.TOPICS.find(t => t.id === TOPIC);
if (!topic || !window.CHAINS || !window.CHAINS[TOPIC]) return;
const DIFFICULTY = { F: "Facile", I: "Intermédiaire", A: "Avancé" };
const KINDS = { app: "Application", comp: "Compréhension", dem: "Démonstration", meth: "Choix de méthode", piege: "Piège classique", syn: "Synthèse" };

const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "−": "⁻", "-": "⁻", n: "ⁿ", x: "ˣ" };
const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", "+": "₊", "−": "₋", n: "ₙ", k: "ₖ", i: "ᵢ" };
const raise = (mark, table) => (match, braced, single) => {
  const inner = braced ?? single, chars = [...inner];
  return chars.every(c => table[c]) ? chars.map(c => table[c]).join("") : mark + "(" + inner + ")";
};
// Titres et indices sont du texte (hors formules) : « u_n » et « 2^{n+1} » s'écrivent en indices et exposants.
const readable = text => String(text).split("$").map((part, i) => i % 2 ? part : part
  .replace(/\^(?:\{([^}]*)\}|([A-Za-z0-9]))/g, raise("^", SUP))
  .replace(/_(?:\{([^}]*)\}|([0-9nki]))/g, raise("_", SUB))).join("$");

// [difficulté, nature, titre, énoncé, indice 1, indice 2, [étapes de la correction], vérification]
const ITEMS = [
  ["F", "comp", "Les trois temps d'une récurrence", R`On veut démontrer par récurrence qu'une propriété $P(n)$ est vraie pour tout entier $n\ge0$. Quelles sont les trois étapes de la rédaction, et que doit-on exactement supposer dans la deuxième ?`, "Il y a une étape de départ et une étape de transmission.", "Dans l'hérédité, on part d'un entier n quelconque pour lequel P(n) est vraie.", [
    R`**Initialisation.** On vérifie que $P(0)$ est vraie.`,
    R`**Hérédité.** On suppose que $P(n)$ est vraie pour un entier $n\ge0$ fixé (c'est l'hypothèse de récurrence), et on démontre que $P(n+1)$ est vraie.`,
    R`**Conclusion.** $P(0)$ est vraie et $P$ est héréditaire : d'après le principe de récurrence, $P(n)$ est vraie pour tout entier $n\ge0$.`]],
  ["F", "app", "Somme des premiers entiers impairs", R`Démontrer par récurrence que pour tout entier $n\ge1$ : $1+3+5+\dots+(2n-1)=n^2$.`, "Pour n = 1, la somme se réduit à un seul terme.", "Dans l'hérédité, ajoutez le terme suivant, 2n + 1, aux deux membres.", [
    R`**Initialisation.** Pour $n=1$ : la somme vaut $1$ et $1^2=1$. La propriété est vraie.`,
    R`**Hérédité.** Supposons $1+3+\dots+(2n-1)=n^2$ pour un entier $n\ge1$. Alors $1+3+\dots+(2n-1)+(2n+1)=n^2+2n+1=(n+1)^2$.`,
    R`**Conclusion.** La propriété est vraie pour $n=1$ et héréditaire : pour tout $n\ge1$, $1+3+5+\dots+(2n-1)=n^2$.`]],
  ["F", "app", "Terme général d'une suite arithmétique", R`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=u_n+3$. Démontrer par récurrence que $u_n=3n+2$ pour tout entier $n\ge0$.`, "Calculez 3 × 0 + 2 pour l'initialisation.", "Remplacez u_n par 3n + 2 dans la relation de récurrence.", [
    R`**Initialisation.** $u_0=2$ et $3\times0+2=2$ : la propriété est vraie.`,
    R`**Hérédité.** Supposons $u_n=3n+2$ pour un entier $n\ge0$. Alors $u_{n+1}=u_n+3=3n+2+3=3(n+1)+2$.`,
    R`**Conclusion.** Par récurrence, $u_n=3n+2$ pour tout entier $n\ge0$.`]],
  ["F", "app", "Une suite toujours positive", R`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+1$. Démontrer que $u_n>0$ pour tout entier $n\ge0$.`, "Vérifiez d'abord que u_0 est strictement positif.", "Si u_n > 0, que dire de 2u_n + 1 ?", [
    R`**Initialisation.** $u_0=1>0$.`,
    R`**Hérédité.** Supposons $u_n>0$ pour un entier $n\ge0$. Alors $2u_n>0$, donc $u_{n+1}=2u_n+1>1>0$.`,
    R`**Conclusion.** Par récurrence, $u_n>0$ pour tout entier $n\ge0$.`]],
  ["F", "app", "Une inégalité avec une puissance de 2", R`Démontrer par récurrence que pour tout entier $n\ge0$ : $2^n\ge n+1$.`, "Pour n = 0, comparez 2⁰ et 1.", "Multipliez l'hypothèse de récurrence par 2.", [
    R`**Initialisation.** $2^0=1\ge0+1$. La propriété est vraie.`,
    R`**Hérédité.** Supposons $2^n\ge n+1$ pour un entier $n\ge0$. En multipliant par $2$ : $2^{n+1}\ge2n+2$. Or $2n+2\ge n+2$ car $n\ge0$. Donc $2^{n+1}\ge(n+1)+1$.`,
    R`**Conclusion.** Par récurrence, $2^n\ge n+1$ pour tout entier $n\ge0$.`]],

  ["I", "app", "Formule explicite d'une suite arithmético-géométrique", R`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+1$. Démontrer par récurrence que $u_n=2^{n+1}-1$ pour tout entier $n\ge0$.`, "Vérifiez 2¹ − 1 pour l'initialisation.", "Dans l'hérédité, remplacez u_n par 2^{n+1} − 1 dans 2u_n + 1.", [
    R`**Initialisation.** $u_0=1$ et $2^{0+1}-1=1$ : la propriété est vraie.`,
    R`**Hérédité.** Supposons $u_n=2^{n+1}-1$ pour un entier $n\ge0$. Alors $u_{n+1}=2u_n+1=2\left(2^{n+1}-1\right)+1=2^{n+2}-2+1=2^{n+2}-1$.`,
    R`**Conclusion.** Par récurrence, $u_n=2^{n+1}-1$ pour tout entier $n\ge0$.`]],
  ["I", "app", "Somme des carrés des premiers entiers", R`Démontrer par récurrence que pour tout entier $n\ge1$ : $\sum_{k=1}^{n}k^2=\dfrac{n(n+1)(2n+1)}{6}$.`, "Pour n = 1, les deux membres valent 1.", "Dans l'hérédité, ajoutez (n+1)² et mettez (n+1) en facteur.", [
    R`**Initialisation.** Pour $n=1$ : $\sum_{k=1}^{1}k^2=1$ et $\dfrac{1\times2\times3}{6}=1$.`,
    R`**Hérédité.** Supposons $\sum_{k=1}^{n}k^2=\dfrac{n(n+1)(2n+1)}{6}$ pour un entier $n\ge1$. Alors $\sum_{k=1}^{n+1}k^2=\dfrac{n(n+1)(2n+1)}{6}+(n+1)^2=\dfrac{(n+1)\left[n(2n+1)+6(n+1)\right]}{6}=\dfrac{(n+1)(2n^2+7n+6)}{6}$.`,
    R`**Factorisation.** $2n^2+7n+6=(n+2)(2n+3)$, donc la somme vaut $\dfrac{(n+1)(n+2)(2n+3)}{6}$, soit la formule au rang $n+1$.`,
    R`**Conclusion.** Par récurrence, la formule est vraie pour tout entier $n\ge1$.`]],
  ["I", "app", "Divisibilité par 3", R`Démontrer par récurrence que $4^n-1$ est divisible par $3$ pour tout entier $n\ge0$.`, "Pour n = 0, 4⁰ − 1 vaut 0.", "Écrivez 4^{n+1} − 1 = 4(4^n − 1) + 3.", [
    R`**Initialisation.** $4^0-1=0=3\times0$ : divisible par $3$.`,
    R`**Hérédité.** Supposons $4^n-1=3k$ avec $k$ entier. Alors $4^{n+1}-1=4\left(4^n-1\right)+3=4\times3k+3=3(4k+1)$, qui est un multiple de $3$.`,
    R`**Conclusion.** Par récurrence, $4^n-1$ est divisible par $3$ pour tout entier $n\ge0$.`]],
  ["I", "meth", "Encadrer une suite définie par une racine", R`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\sqrt{6+u_n}$. Démontrer par récurrence que $0\le u_n\le3$ pour tout entier $n\ge0$.`, "Pour l'hérédité, encadrez d'abord 6 + u_n.", "La fonction racine carrée est croissante sur [0 ; +∞[.", [
    R`**Initialisation.** $u_0=0$ et $0\le0\le3$ : la propriété est vraie.`,
    R`**Hérédité.** Supposons $0\le u_n\le3$ pour un entier $n\ge0$. Alors $6\le6+u_n\le9$. La fonction racine carrée est croissante, donc $\sqrt6\le u_{n+1}\le3$, et en particulier $0\le u_{n+1}\le3$.`,
    R`**Conclusion.** Par récurrence, $0\le u_n\le3$ pour tout entier $n\ge0$.`]],
  ["I", "app", "Une suite homographique", R`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n}{1+u_n}$. Démontrer par récurrence que $u_n=\dfrac1{n+1}$ pour tout entier $n\ge0$.`, "Calculez 1/(0+1) pour l'initialisation.", "Remplacez u_n par 1/(n+1) puis mettez au même dénominateur.", [
    R`**Initialisation.** $u_0=1$ et $\dfrac1{0+1}=1$ : la propriété est vraie.`,
    R`**Hérédité.** Supposons $u_n=\dfrac1{n+1}$ pour un entier $n\ge0$. Alors $u_{n+1}=\dfrac{\frac1{n+1}}{1+\frac1{n+1}}=\dfrac{\frac1{n+1}}{\frac{n+2}{n+1}}=\dfrac1{n+2}=\dfrac1{(n+1)+1}$.`,
    R`**Conclusion.** Par récurrence, $u_n=\dfrac1{n+1}$ pour tout entier $n\ge0$.`]],
  ["I", "piege", "Une hérédité qui ne suffit pas", R`On veut démontrer que « $10^n+1$ est divisible par $9$ » pour tout entier $n\ge0$. Montrer que la propriété est héréditaire, puis expliquer pourquoi on ne peut pas conclure.`, "Écrivez 10^{n+1} + 1 = 10(10^n + 1) − 9.", "Testez la propriété pour n = 0.", [
    R`**Hérédité.** Supposons $10^n+1=9k$ avec $k$ entier. Alors $10^{n+1}+1=10\left(10^n+1\right)-9=90k-9=9(10k-1)$ : la propriété passe de $n$ à $n+1$.`,
    R`**Initialisation.** Pour $n=0$ : $10^0+1=2$, qui n'est pas divisible par $9$. La propriété est fausse au premier rang.`,
    R`**Conclusion.** Sans initialisation, l'hérédité ne prouve rien : en réalité $10^n+1$ n'est jamais divisible par $9$, car il est égal à $2$ modulo $9$. Une récurrence a toujours besoin de ses deux étapes.`]],

  ["A", "dem", "Inégalité de Bernoulli", R`Démontrer par récurrence que pour tout réel $a>-1$ et tout entier $n\ge0$ : $(1+a)^n\ge1+na$. En déduire que $q^n\to+\infty$ lorsque $q>1$.`, "Dans l'hérédité, multipliez l'hypothèse de récurrence par 1 + a, qui est positif.", "Pour la limite, posez q = 1 + a avec a > 0.", [
    R`**Initialisation.** Pour $n=0$ : $(1+a)^0=1\ge1+0\times a=1$. La propriété est vraie.`,
    R`**Hérédité.** Supposons $(1+a)^n\ge1+na$. Comme $1+a>0$, on peut multiplier : $(1+a)^{n+1}\ge(1+a)(1+na)=1+(n+1)a+na^2\ge1+(n+1)a$, car $na^2\ge0$.`,
    R`**Conclusion.** Par récurrence, $(1+a)^n\ge1+na$ pour tout entier $n\ge0$.`,
    R`**Limite.** Pour $q>1$, posons $q=1+a$ avec $a>0$ : $q^n\ge1+na$ et $1+na\to+\infty$. Par comparaison, $q^n\to+\infty$.`]],
  ["A", "dem", "Somme des termes d'une suite de Fibonacci", R`Soit $(F_n)$ définie par $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Démontrer par récurrence que $\sum_{k=0}^{n}F_k=F_{n+2}-1$ pour tout entier $n\ge0$.`, "Calculez F_2 pour l'initialisation.", "Dans l'hérédité, ajoutez F_{n+1} aux deux membres et utilisez la relation de récurrence.", [
    R`**Initialisation.** Pour $n=0$ : $\sum_{k=0}^{0}F_k=F_0=0$ et $F_2-1=1-1=0$. La propriété est vraie.`,
    R`**Hérédité.** Supposons $\sum_{k=0}^{n}F_k=F_{n+2}-1$. Alors $\sum_{k=0}^{n+1}F_k=F_{n+2}-1+F_{n+1}=F_{n+3}-1$, car $F_{n+3}=F_{n+2}+F_{n+1}$.`,
    R`**Conclusion.** Par récurrence, $\sum_{k=0}^{n}F_k=F_{n+2}-1$ pour tout entier $n\ge0$.`]],
  ["A", "syn", "Étude complète d'une suite récurrente", R`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\sqrt{6+u_n}$. \n1. Démontrer par récurrence que $0\le u_n\le3$. \n2. Démontrer par récurrence que $(u_n)$ est croissante. \n3. En déduire que $(u_n)$ converge et déterminer sa limite.`, "La fonction x ↦ √(6 + x) est croissante.", "La limite ℓ vérifie ℓ = √(6 + ℓ).", [
    R`**1. Encadrement.** $0\le u_0\le3$. Si $0\le u_n\le3$, alors $6\le6+u_n\le9$ donc $0\le u_{n+1}\le3$. Ainsi $0\le u_n\le3$ pour tout $n$.`,
    R`**2. Croissance.** $u_0=0\le u_1=\sqrt6$. Si $u_n\le u_{n+1}$, alors $6+u_n\le6+u_{n+1}$ et, la racine carrée étant croissante, $u_{n+1}\le u_{n+2}$. Donc $u_n\le u_{n+1}$ pour tout $n$.`,
    R`**3. Convergence.** La suite est croissante et majorée par $3$ : elle converge vers un réel $\ell$ avec $0\le\ell\le3$.`,
    R`**Limite.** Par continuité de la racine carrée, $\ell=\sqrt{6+\ell}$, donc $\ell^2=\ell+6$, soit $\ell^2-\ell-6=0$ ou $(\ell-3)(\ell+2)=0$. Comme $\ell\ge0$, on obtient $\ell=3$.`]],
  ["A", "dem", "Une inégalité qui commence au rang 4", R`Démontrer par récurrence que $2^n\ge n^2$ pour tout entier $n\ge4$.`, "L'initialisation se fait au rang 4, pas au rang 0.", "Montrez que n² ≥ 2n + 1 dès que n ≥ 3.", [
    R`**Initialisation.** Pour $n=4$ : $2^4=16$ et $4^2=16$, donc $2^4\ge4^2$.`,
    R`**Hérédité.** Supposons $2^n\ge n^2$ pour un entier $n\ge4$. Alors $2^{n+1}=2\times2^n\ge2n^2$. Or $n^2\ge2n+1$ dès que $n\ge3$, donc $2n^2=n^2+n^2\ge n^2+2n+1=(n+1)^2$.`,
    R`**Conclusion.** Par récurrence, $2^n\ge n^2$ pour tout entier $n\ge4$.`]],
  ["A", "dem", "Somme des cubes", R`Démontrer par récurrence que pour tout entier $n\ge1$ : $\sum_{k=1}^{n}k^3=\left(\dfrac{n(n+1)}{2}\right)^2$.`, "Pour n = 1, les deux membres valent 1.", "Dans l'hérédité, mettez (n+1)² en facteur après avoir ajouté (n+1)³.", [
    R`**Initialisation.** Pour $n=1$ : $\sum_{k=1}^{1}k^3=1$ et $\left(\dfrac{1\times2}{2}\right)^2=1$.`,
    R`**Hérédité.** Supposons $\sum_{k=1}^{n}k^3=\left(\dfrac{n(n+1)}{2}\right)^2$. Alors $\sum_{k=1}^{n+1}k^3=\dfrac{n^2(n+1)^2}{4}+(n+1)^3=(n+1)^2\left[\dfrac{n^2}{4}+n+1\right]=(n+1)^2\,\dfrac{n^2+4n+4}{4}$.`,
    R`**Factorisation.** $n^2+4n+4=(n+2)^2$, donc la somme vaut $\left(\dfrac{(n+1)(n+2)}{2}\right)^2$, soit la formule au rang $n+1$.`,
    R`**Conclusion.** Par récurrence, la formule est vraie pour tout entier $n\ge1$.`]]
];

const order = Object.values(DIFFICULTY);
const rank = id => order.indexOf(window.EXERCISES.find(e => e.id === id).difficulty);
const slug = n => "c-term-sequences-rec" + (n + 1);
const ids = [];
ITEMS.forEach(([d, kind, title, question, hint1, hint2, steps, check], i) => {
  const id = slug(i);
  if (window.EXERCISES.some(e => e.id === id)) return;
  window.EXERCISES.push({
    id, topic: TOPIC, category: topic.category, level: topic.level, difficulty: DIFFICULTY[d], kind: KINDS[kind],
    title: readable("Récurrence : " + title.charAt(0).toLowerCase() + title.slice(1)), question: question.replace(/ \\n/g, " "), hints: [readable(hint1), readable(hint2)],
    solutionSteps: steps, answer: steps[steps.length - 1],
    check: check || "Vérifiez que les deux étapes sont bien présentes : l'initialisation et l'hérédité.", frOnly: true
  });
  ids.push(id);
});
const data = window.CHAINS[TOPIC];
data.items = [...data.items, ...ids].sort((a, b) => rank(a) - rank(b));
})();
