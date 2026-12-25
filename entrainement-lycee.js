/* Entraînement infini, de la 3ème à la Première. Chaque compétence fabrique une question, sa réponse et sa correction.
   « verif » recalcule la réponse par un autre chemin : elle n'est appelée que par les tests. */
(function (root) {
"use strict";
const E = root.MathEvoEntrainement || require("./entrainement.js");
const { skill, choix } = E, { gcd, reduce, F, dec, pm, par, sum, poly, val, fact, close, slope, vec } = E.outils;
const R = String.raw, C = "3ème", S = "Seconde", P = "Première", T = "Terminale";
const near = (a, b, t) => close(a, b, t || 1e-6);
// Coefficient devant une lettre ou une parenthèse : 1 et -1 ne s'écrivent pas.
const k1 = c => c === 1 ? "" : c === -1 ? "-" : c;

/* ───────── 3ème ───────── */
skill("fractions-somme", [C, S], "b3-calcul", "Additionner des fractions", (r, d) => {
  const b = r.int(2, 4 + 2 * d), e = r.until(() => r.int(2, 5 + 2 * d), v => v !== b), a = r.until(() => r.nz(-9, 9), v => gcd(v, b) === 1), c = r.until(() => r.nz(-9, 9), v => gcd(v, e) === 1), m = b * e / gcd(b, e);
  const [n, q] = reduce(a * m / b + c * m / e, m);
  return { q: R`Calculer, sous forme de fraction irréductible : $${F(a, b)}${c < 0 ? "-" : "+"}${F(Math.abs(c), e)}$.`, type: "nombre", rep: n / q, tex: F(n, q), simplifie: true,
    aide: "Mets les deux fractions sur le même dénominateur avant d’additionner.",
    etapes: [R`Un dénominateur commun est $${m}$.`, R`$\dfrac{${a * m / b}}{${m}}${pm(c * m / e).replace(/\d+/, x => R`\dfrac{${x}}{${m}}`)}=\dfrac{${a * m / b + c * m / e}}{${m}}$.`, R`On simplifie : le résultat est $${F(n, q)}$.`],
    pieges: [[(a + c) / (b + e), "On n’additionne jamais les dénominateurs : il faut d’abord le même dénominateur."]], verif: () => near(a / b + c / e, n / q) };
});
skill("fractions-produit", [C, S], "b3-calcul", "Multiplier et diviser des fractions", (r, d) => {
  const b = r.int(2, 9), a = r.until(() => r.nz(-9, 9), v => gcd(v, b) === 1), e = r.int(2, 9), c = r.until(() => r.int(2, 9), v => gcd(v, e) === 1), div = r.next() < .5;
  const [n, q] = div ? reduce(a * e, b * c) : reduce(a * c, b * e);
  return { q: R`Calculer, sous forme irréductible : $${F(a, b)}${div ? R`\div` : R`\times`}${F(c, e)}$.`, type: "nombre", rep: n / q, tex: F(n, q), simplifie: true,
    aide: div ? "Diviser par une fraction, c’est multiplier par son inverse." : "On multiplie les numérateurs entre eux et les dénominateurs entre eux.",
    etapes: [...(div ? [R`Diviser par $${F(c, e)}$ revient à multiplier par son inverse $${F(e, c)}$.`] : []), R`On multiplie en ligne, puis on simplifie : on trouve $${F(n, q)}$.`],
    pieges: div ? [[a * c / (b * e), "Tu as multiplié sans prendre l’inverse de la seconde fraction."]] : [], verif: () => near(div ? (a / b) / (c / e) : (a / b) * (c / e), n / q) };
});
skill("priorites", C, "b3-calcul", "Respecter les priorités avec des relatifs", (r, d) => {
  const a = r.nz(-9, 9), b = r.int(2, 7), e = r.int(1, 8), c = r.until(() => r.nz(-6, 6), x => Math.abs(x - e) > 1), v = a - b * (c - e);
  return { q: R`Calculer $${a}-${b}\times(${c}-${e})$.`, type: "nombre", rep: v, tex: String(v), aide: "D’abord la parenthèse, puis la multiplication, enfin la soustraction.",
    etapes: [R`Parenthèse : $${c}-${e}=${c - e}$.`, R`Multiplication : $${b}\times${par(c - e)}=${b * (c - e)}$.`, R`Soustraction : $${a}-${par(b * (c - e))}=${v}$.`],
    pieges: [[(a - b) * (c - e), "La multiplication est prioritaire : on ne commence pas par la soustraction de gauche."], [a + b * (c - e), "Attention au signe : on soustrait un produit négatif."]], verif: () => v === a - b * c + b * e };
});
skill("puissances", [C, S, P], "b3-puissances", "Calculer avec les puissances", (r, d) => {
  const base = r.pick([2, 3, 5, 7, 10]), net = v => v !== 0 && v !== 1, m = r.until(() => r.int(-4 - d, 7), net), n = r.until(() => r.int(-5, 7), net), p = r.until(() => r.int(-4, 6), net), k = m + n - p;
  return { q: R`Écrire $\dfrac{${base}^{${m}}\times${base}^{${n}}}{${base}^{${p}}}$ sous la forme $${base}^{k}$. Que vaut $k$ ?`, type: "nombre", rep: k, tex: String(k), aide: "Au numérateur on ajoute les exposants ; pour un quotient on les soustrait.",
    etapes: [R`Numérateur : $${base}^{${m}}\times${base}^{${n}}=${base}^{${m + n}}$.`, R`Quotient : $k=${m + n}-${par(p)}=${k}$.`], pieges: [[m * n - p, "Dans un produit de puissances d’un même nombre, on ajoute les exposants, on ne les multiplie pas."], [m + n + p, "Diviser par une puissance, c’est soustraire son exposant."]],
    verif: () => near(base ** m * base ** n / base ** p, base ** k) };
});
skill("notation-scientifique", [C, S], "b3-puissances", "Passer en notation scientifique", (r, d) => {
  const a = r.int(11, 99) / 10, k = r.pick([-6, -5, -4, -3, 3, 4, 5, 6, 7]), digits = (k < 0 ? (a * 10 ** k).toFixed(1 - k) : String(Math.round(a * 10 ** k))).replace(".", "{,}").replace(/\B(?=(\d{3})+(?!\d))(?<!\{,\}\d*)/g, R`\,`);
  return { q: R`On écrit $${digits}$ en notation scientifique : $${dec(a)}\times10^{n}$. Que vaut $n$ ?`, type: "nombre", rep: k, tex: String(k), aide: "Compte de combien de rangs la virgule se déplace, et dans quel sens.",
    etapes: [R`La virgule se déplace de $${Math.abs(k)}$ rangs vers la ${k > 0 ? "gauche : l’exposant est positif" : "droite : l’exposant est négatif"}.`, R`Donc $n=${k}$.`], pieges: [[-k, "Bon nombre de rangs, mais le signe de l’exposant est inversé."]], verif: () => near(Number(digits.replace("{,}", ".").replace(/\\,/g, "")), a * 10 ** k, 1e-9) };
});
skill("pgcd-probleme", C, "b3-arithmetique", "Partager en parts identiques", (r, d) => {
  const g = r.int(4, 8 + 4 * d), x = r.int(3, 9), y = r.until(() => r.int(2, 9), v => gcd(v, x) === 1 && v !== x), a = g * x, b = g * y;
  return { q: R`On dispose de $${a}$ stylos et de $${b}$ cahiers. On veut faire le plus grand nombre de lots identiques en utilisant tout. Combien de lots ?`, type: "nombre", rep: g, tex: String(g), aide: "Cherche le plus grand nombre qui divise à la fois les deux quantités.",
    etapes: [R`Le nombre de lots doit diviser $${a}$ et $${b}$ ; on cherche leur plus grand diviseur commun.`, R`$${a}=${g}\times${x}$ et $${b}=${g}\times${y}$, et $${x}$ et $${y}$ n’ont que $1$ comme diviseur commun.`, R`On fait donc $${g}$ lots, de $${x}$ stylos et $${y}$ cahiers chacun.`], verif: () => gcd(a, b) === g };
});
skill("facteurs-premiers", [C, S], "b3-arithmetique", "Décomposer en facteurs premiers", (r, d) => {
  const ps = r.pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [2, 11]]), i = r.int(1, 2 + d), j = r.int(1, 2), n = ps[0] ** i * ps[1] ** j;
  return { q: R`$${n}=${ps[0]}^{a}\times${ps[1]}^{b}$. Que vaut $a$ ?`, type: "nombre", rep: i, tex: String(i), aide: R`Divise par $${ps[0]}$ autant de fois que possible.`,
    etapes: [R`On divise $${n}$ par $${ps[0]}$ tant que c’est possible : on peut le faire $${i}$ fois, et il reste $${ps[1] ** j}$.`, R`$${n}=${ps[0]}^{${i}}\times${ps[1]}^{${j}}$, donc $a=${i}$.`], verif: () => n % ps[0] ** i === 0 && n / ps[0] ** i % ps[0] !== 0 };
});
skill("developper", [C, S, P], "b3-litteral", "Développer et réduire", (r, d) => {
  const a = d === 1 ? 1 : r.int(2, 4), b = r.nz(-9, 9), c = d === 3 ? r.nz(-3, 3) : 1, e = r.nz(-9, 9), co = [a * c, a * e + b * c, b * e];
  return { q: R`Développer et réduire $(${poly([a, b])})(${poly([c, e])})$.`, type: "expr", rep: "(" + co[0] + ")*x^2+(" + co[1] + ")*x+(" + co[2] + ")", tex: poly(co), forme: "developpee", aide: "Chaque terme de la première parenthèse multiplie chaque terme de la seconde : quatre produits.",
    etapes: [R`Quatre produits : $${sum([[a * c, "x^2"], [a * e, "x"], [b * c, "x"], [b * e, ""]])}$.`, R`On réunit les termes en $x$ : $${poly(co)}$.`], verif: () => [2, -3, .5].every(x => near((a * x + b) * (c * x + e), val(co, x))) };
});
skill("factoriser-carres", [C, S, P], "b3-litteral", "Factoriser une différence de carrés", (r, d) => {
  const a = d === 1 ? 1 : r.int(2, 5), b = r.int(2, 10), A = a === 1 ? "x" : a + "x";
  return { q: R`Factoriser $${poly([a * a, 0, -b * b])}$.`, type: "expr", rep: "(" + a + "*x-" + b + ")*(" + a + "*x+" + b + ")", tex: R`(${A}-${b})(${A}+${b})`, forme: "factorisee", aide: R`Reconnais $u^2-v^2=(u-v)(u+v)$.`,
    etapes: [R`$${poly([a * a, 0, -b * b])}=(${A})^2-${b}^2$.`, R`Avec $u^2-v^2=(u-v)(u+v)$ : $(${A}-${b})(${A}+${b})$.`], verif: () => near((a * 2 - b) * (a * 2 + b), a * a * 4 - b * b) };
});
skill("facteur-commun", [C, S], "b3-litteral", "Factoriser avec un facteur commun", (r, d) => {
  const k = r.int(2, 9), a = r.int(1, 5), b = r.until(() => r.nz(-7, 7), v => gcd(v, a) === 1), withX = d > 1;
  const tex = withX ? poly([k * a, k * b, 0]) : poly([k * a, k * b]), out = withX ? k + "x(" + poly([a, b]) + ")" : k + "(" + poly([a, b]) + ")";
  return { q: R`Factoriser au maximum $${tex}$.`, type: "expr", rep: (withX ? k + "*x" : k) + "*(" + a + "*x+(" + b + "))", tex: out, forme: "factorisee", aide: "Cherche ce qui divise tous les termes à la fois.",
    etapes: [R`Chaque terme contient le facteur $${withX ? k + "x" : k}$.`, R`$${tex}=${out}$.`], verif: () => near(val(withX ? [k * a, k * b, 0] : [k * a, k * b], 3), (withX ? 3 * k : k) * (3 * a + b)) };
});
skill("valeur-expression", [C, S, P], "b3-litteral", "Remplacer x par un nombre négatif", (r, d) => {
  const a = r.nz(-4, 4), b = r.nz(-6, 6), c = r.int(-9, 9), x = -r.int(1, 5), v = a * x * x + b * x + c;
  return { q: R`Calculer $${poly([a, b, c])}$ pour $x=${x}$.`, type: "nombre", rep: v, tex: String(v), aide: R`Mets des parenthèses autour de $${x}$ : $(${x})^2=${x * x}$.`,
    etapes: [R`$${a}\times(${x})^2=${a * x * x}$ et $${b}\times(${x})=${b * x}$.`, R`Total : $${sum([[a * x * x, ""], [b * x, ""], [c, ""]])}=${v}$.`], pieges: [[-a * x * x + b * x + c, "Le carré d’un nombre négatif est positif."]], verif: () => v === val([a, b, c], x) };
});
skill("equation-lineaire", [C, S], "b3-equations", "Résoudre une équation du premier degré", (r, d) => {
  const x = r.int(-8, 8), a = r.int(2, 9), c = r.until(() => r.nz(-6, 6), v => v !== a), b = r.nz(-12, 12), e = (a - c) * x + b;
  return { q: R`Résoudre $${poly([a, b])}=${poly([c, e])}$.`, type: "nombre", rep: x, tex: String(x), aide: "Regroupe les x d’un côté et les nombres de l’autre.",
    etapes: [R`On regroupe : $${sum([[a - c, "x"]])}=${e - b}$.`, R`On divise par $${a - c}$ : $x=${x}$.`, R`Vérification : les deux membres valent $${a * x + b}$.`], verif: () => a * x + b === c * x + e };
});
skill("produit-nul", [C, S, P], "b3-equations", "Résoudre une équation produit nul", (r, d) => {
  const p = r.nz(-8, 8), b = r.int(2, 5), c = r.until(() => r.nz(-9, 9), v => -v / b !== p);
  return { fig: ["signes2", p, b, c], q: R`Résoudre $(${poly([1, -p])})(${poly([b, c])})=0$. Donne les deux solutions séparées par « ; ».`, type: "liste", rep: [p, -c / b], tex: R`${p}\ \text{et}\ ${F(-c, b)}`, aide: "Un produit est nul quand l’un de ses facteurs est nul.",
    etapes: [R`$${poly([1, -p])}=0$ donne $x=${p}$.`, R`$${poly([b, c])}=0$ donne $x=${F(-c, b)}$.`], verif: () => [p, -c / b].every(x => near((x - p) * (b * x + c), 0)) };
});
skill("image", [C, S], "b3-fonctions", "Calculer une image", (r, d) => {
  const a = r.nz(-5, 5), b = r.nz(-7, 7), x = r.nz(-6, 6), sq = d > 1, v = sq ? a * x * x + b : a * x + b;
  return { q: R`Soit $f(x)=${sq ? poly([a, 0, b]) : poly([a, b])}$. Quelle est l’image de $${x}$ par $f$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`Remplace $x$ par $${par(x)}$.`,
    etapes: [R`$f(${x})=${a}\times${sq ? par(x) + "^2" : par(x)}${pm(b)}=${v}$.`], verif: () => v === (sq ? a * x ** 2 : a * x) + b };
});
skill("antecedent-affine", [C, S], "b3-affines", "Trouver un antécédent", (r, d) => {
  const a = r.until(() => r.nz(-6, 6), v => Math.abs(v) > 1), x = r.int(-7, 7), b = r.nz(-9, 9), y = a * x + b;
  return { q: R`Soit $f(x)=${poly([a, b])}$. Quel est l’antécédent de $${y}$ par $f$ ?`, type: "nombre", rep: x, tex: String(x), aide: R`Résous l’équation $f(x)=${y}$.`,
    etapes: [R`On résout $${poly([a, b])}=${y}$, soit $${a}x=${y - b}$.`, R`$x=${x}$.`], pieges: [[a * y + b, "Tu as calculé l’image de ce nombre, pas son antécédent."]], verif: () => a * x + b === y };
});
skill("coefficient-directeur", [C, S, P], "b3-affines", "Calculer une pente avec deux points", (r, d) => {
  const x1 = r.int(-5, 3), dx = r.int(1, 5), x2 = x1 + dx, y1 = r.int(-6, 6), dy = r.until(() => r.nz(-9, 9), v => d > 1 || v % dx === 0);
  return { fig: ["pente", x1, y1, x2, y1 + dy], q: R`Une droite passe par $A(${x1}\,;\,${y1})$ et $B(${x2}\,;\,${y1 + dy})$. Quel est son coefficient directeur ?`, type: "nombre", rep: dy / dx, tex: F(dy, dx), aide: "Différence des ordonnées divisée par différence des abscisses, dans le même ordre.",
    etapes: [R`$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{${y1 + dy}-${par(y1)}}{${x2}-${par(x1)}}=${F(dy, dx)}$.`], pieges: [[dx / dy, "Tu as inversé : les ordonnées vont au numérateur."]], verif: () => near(y1 + dy / dx * dx, y1 + dy) };
});
skill("pourcentage-evolution", [C, S, P], "b3-proportion", "Appliquer une hausse ou une baisse", (r, d) => {
  const t = r.pick(d === 1 ? [10, 20, 25, 50] : [5, 8, 12, 15, 30, 35, 40]), up = r.next() < .5, base = r.int(2, 30) * 20, v = base * (100 + (up ? t : -t)) / 100;
  return { q: R`Un article coûte $${base}$ €. Son prix ${up ? "augmente" : "baisse"} de $${t}\,\%$. Quel est le nouveau prix, en euros ?`, type: "nombre", rep: v, tex: dec(v), aide: R`${up ? "Augmenter" : "Baisser"} de $${t}\,\%$, c’est multiplier par $${dec(1 + (up ? t : -t) / 100)}$.`,
    etapes: [R`Le coefficient multiplicateur est $1${up ? "+" : "-"}\dfrac{${t}}{100}=${dec(1 + (up ? t : -t) / 100)}$.`, R`$${base}\times${dec(1 + (up ? t : -t) / 100)}=${dec(v)}$ €.`], pieges: [[base * t / 100, "C’est le montant de la variation, pas le nouveau prix."]], verif: () => near(v, base + (up ? 1 : -1) * base * t / 100) };
});
skill("prix-initial", [C, S, P], "b3-proportion", "Retrouver la valeur de départ", (r, d) => {
  const t = r.pick([10, 20, 25, 30, 40, 50]), base = r.int(2, 20) * 20, v = base * (100 - t) / 100;
  return { q: R`Après une baisse de $${t}\,\%$, un article coûte $${dec(v)}$ €. Quel était son prix avant la baisse, en euros ?`, type: "nombre", rep: base, tex: String(base), aide: "Le prix de départ a été multiplié par un coefficient : divise par ce coefficient.",
    etapes: [R`Baisser de $${t}\,\%$, c’est multiplier par $${dec(1 - t / 100)}$.`, R`Prix de départ : $${dec(v)}\div${dec(1 - t / 100)}=${base}$ €.`], pieges: [[v * (100 + t) / 100, "Ajouter le même pourcentage ne ramène pas au prix de départ : il s’applique à une autre valeur."]], verif: () => near(base - base * t / 100, v) };
});
skill("vitesse", C, "b3-proportion", "Calculer une vitesse moyenne", (r, d) => {
  const v = r.int(6, 24) * 5, min = r.pick([12, 24, 30, 36, 45, 48, 80, 90]), km = v * min / 60;
  return { q: R`Une voiture parcourt $${dec(km)}$ km en $${min}$ minutes. Quelle est sa vitesse moyenne, en km/h ?`, type: "nombre", rep: v, tex: String(v), aide: R`Ramène la durée à une heure, c’est-à-dire $60$ minutes.`,
    etapes: [R`En une minute : $${dec(km)}\div${min}$ km. En $60$ minutes : $${dec(km)}\times60\div${min}=${v}$ km.`, R`La vitesse moyenne est $${v}$ km/h.`], pieges: [[km / min, "C’est une vitesse en km par minute : multiplie par 60."]], verif: () => near(km / (min / 60), v) };
});
skill("moyenne", [C, S], "b3-statistiques", "Calculer une moyenne pondérée", (r, d) => {
  const vals = r.shuffle([6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18]).slice(0, 3).sort((a, b) => a - b), eff = r.until(() => [r.int(1, 6), r.int(1, 6), r.int(1, 6)], e => { const n = e[0] + e[1] + e[2]; return (vals[0] * e[0] + vals[1] * e[1] + vals[2] * e[2]) * 10 % n === 0; }), n = eff[0] + eff[1] + eff[2], s = vals.reduce((t, v, i) => t + v * eff[i], 0);
  return { q: R`Notes obtenues : $${vals[0]}$ (${eff[0]} fois), $${vals[1]}$ (${eff[1]} fois), $${vals[2]}$ (${eff[2]} fois). Quelle est la moyenne ?`, type: "nombre", rep: s / n, tex: dec(s / n), aide: "Chaque note compte autant de fois que son effectif.",
    etapes: [R`Effectif total : $${n}$.`, R`Somme : $${vals.map((v, i) => v + R`\times` + eff[i]).join("+")}=${s}$.`, R`Moyenne : $${s}\div${n}=${dec(s / n)}$.`], pieges: [[(vals[0] + vals[1] + vals[2]) / 3, "Tu as oublié les effectifs."]], verif: () => { const all = vals.flatMap((v, i) => Array(eff[i]).fill(v)); return near(all.reduce((a, b) => a + b, 0) / all.length, s / n); } };
});
skill("mediane", [C, S], "b3-statistiques", "Trouver une médiane", (r, d) => {
  const n = r.pick(d === 1 ? [5, 7] : [6, 7, 8, 9]), list = Array.from({ length: n }, () => r.int(1, 30)), sorted = list.slice().sort((a, b) => a - b), m = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  return { fig: ["serie", list], q: R`Quelle est la médiane de la série $${list.join(R`\,;\,`)}$ ?`, type: "nombre", rep: m, tex: dec(m), aide: "Range d’abord les valeurs dans l’ordre croissant.",
    etapes: [R`Série rangée : $${sorted.join(R`\,;\,`)}$.`, n % 2 ? R`Il y a $${n}$ valeurs : la médiane est la $${(n + 1) / 2}^{\text{e}}$, soit $${m}$.` : R`Il y a $${n}$ valeurs : la médiane est la moyenne de la $${n / 2}^{\text{e}}$ et de la $${n / 2 + 1}^{\text{e}}$, soit $${dec(m)}$.`], pieges: n % 2 ? [[list[(n - 1) / 2], "C’est la valeur du milieu, mais la série n’était pas rangée."]].filter(([v]) => v !== m) : [], verif: () => sorted.filter(v => v <= m).length >= n / 2 && sorted.filter(v => v >= m).length >= n / 2 };
});
skill("proba-urne", [C, S], "b3-probabilites", "Calculer une probabilité simple", (r, d) => {
  const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, 8), n = a + b + c, not = d > 1 && r.next() < .6, k = not ? n - a : a;
  return { fig: ["urne", [["\\text{rouges}", a, "red"], ["\\text{vertes}", b, "green"], ["\\text{bleues}", c, "blue"]]], q: R`Un sac contient $${a}$ boules rouges, $${b}$ vertes et $${c}$ bleues, indiscernables au toucher. On en tire une au hasard. Quelle est la probabilité qu’elle ${not ? "ne soit pas" : "soit"} rouge ?`, type: "nombre", rep: k / n, tex: F(k, n), aide: "Nombre d’issues favorables sur nombre total d’issues.",
    etapes: [R`Il y a $${n}$ boules, toutes aussi probables.`, not ? R`$1-\dfrac{${a}}{${n}}=${F(k, n)}$.` : R`$${a}$ issues sont favorables : $${F(k, n)}$.`], pieges: [[a / (b + c), "Le dénominateur est le nombre total de boules, rouges comprises."]].filter(([v]) => !near(v, k / n)), verif: () => near((not ? b + c : a) / (a + b + c), k / n) };
});
skill("proba-deux-tirages", [C, S], "b3-probabilites", "Deux tirages avec remise", (r, d) => {
  const a = r.int(1, 5), b = r.int(1, 6), n = a + b, same = r.next() < .5, num = same ? a * a : 2 * a * b;
  return { fig: ["tirages", a, b, same], q: R`Une urne contient $${a}$ boules noires et $${b}$ blanches. On tire une boule, on la remet, puis on en tire une seconde. Quelle est la probabilité d’obtenir ${same ? "deux boules noires" : "deux boules de couleurs différentes"} ?`, type: "nombre", rep: num / (n * n), tex: F(num, n * n), aide: "Dessine un arbre : on multiplie le long d’un chemin, on additionne les chemins.",
    etapes: same ? [R`À chaque tirage, la probabilité d’une noire est $${F(a, n)}$.`, R`$${F(a, n)}\times${F(a, n)}=${F(num, n * n)}$.`] : [R`Chemin noire puis blanche : $${F(a, n)}\times${F(b, n)}$. Chemin blanche puis noire : le même produit.`, R`Total : $2\times${F(a * b, n * n)}=${F(num, n * n)}$.`], pieges: same ? [] : [[a * b / (n * n), "Il y a deux ordres possibles : noire puis blanche, et blanche puis noire."]],
    verif: () => { let k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (same ? i < a && j < a : (i < a) !== (j < a)) k++; return near(k / (n * n), num / (n * n)); } };
});
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
skill("pythagore", C, "b3-pythagore", "Calculer une longueur avec Pythagore", (r, d) => {
  const [a, b, c] = r.pick(TRIPLES), k = r.int(1, d === 1 ? 2 : 4) * (d === 3 ? .5 : 1), hyp = r.next() < .5;
  const [A, B, H] = [a * k, b * k, c * k];
  return { fig: ["pythagore", A, B, [dec(A), dec(B), dec(H)], hyp ? 2 : 1], q: hyp ? R`Le triangle $ABC$ est rectangle en $A$ avec $AB=${dec(A)}$ cm et $AC=${dec(B)}$ cm. Calculer $BC$, en cm.` : R`Le triangle $ABC$ est rectangle en $A$ avec $BC=${dec(H)}$ cm et $AB=${dec(A)}$ cm. Calculer $AC$, en cm.`, type: "nombre", rep: hyp ? H : B, tex: dec(hyp ? H : B), aide: R`L’hypoténuse est $[BC]$, en face de l’angle droit : $BC^2=AB^2+AC^2$.`,
    etapes: hyp ? [R`$BC^2=AB^2+AC^2=${dec(A * A)}+${dec(B * B)}=${dec(H * H)}$.`, R`$BC=\sqrt{${dec(H * H)}}=${dec(H)}$ cm.`] : [R`$AC^2=BC^2-AB^2=${dec(H * H)}-${dec(A * A)}=${dec(B * B)}$.`, R`$AC=\sqrt{${dec(B * B)}}=${dec(B)}$ cm.`], pieges: hyp ? [[A + B, "On additionne les carrés, pas les longueurs."]] : [], verif: () => near(A * A + B * B, H * H) };
});
skill("reciproque-pythagore", C, "b3-pythagore", "Triangle rectangle ou non ?", (r, d) => {
  const k = r.int(1, 4), [a, b, c] = r.pick(TRIPLES).map(v => v * k), right = r.next() < .5, x = right ? c : c + r.pick([-1, 1]), ok = a * a + b * b === x * x;
  return { q: R`Un triangle a pour côtés $${a}$ cm, $${b}$ cm et $${x}$ cm. Est-il rectangle ?`, type: "choix", tex: ok ? R`\text{oui}` : R`\text{non}`,
    choix: choix(r, ok ? [R`Oui, car $${a}^2+${b}^2=${x}^2$`] : [R`Non, car $${a}^2+${b}^2\neq${x}^2$`], ok ? [[R`Non, car $${a}+${b}\neq${x}$`, "On compare des carrés, pas les longueurs."], ["On ne peut pas savoir sans mesurer un angle", "Avec les trois longueurs, l’égalité de Pythagore suffit pour conclure."]] : [[R`Oui, car $${a}^2+${b}^2=${x}^2$`, R`Calcule : $${a * a}+${b * b}=${a * a + b * b}$ et $${x}^2=${x * x}$.`], ["On ne peut pas savoir sans mesurer un angle", "Avec les trois longueurs, l’égalité de Pythagore suffit pour conclure."]]),
    aide: "Compare le carré du plus grand côté à la somme des carrés des deux autres.", etapes: [R`Plus grand côté : $${x}^2=${x * x}$. Somme des carrés des deux autres : $${a * a}+${b * b}=${a * a + b * b}$.`, ok ? "Il y a égalité : d’après la réciproque de Pythagore, le triangle est rectangle." : "Il n’y a pas égalité : d’après la contraposée de Pythagore, le triangle n’est pas rectangle."], verif: () => ok === right };
});
skill("thales", C, "b3-thales", "Calculer une longueur avec Thalès", (r, d) => {
  const [p, q] = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [1, 4]]), u = r.int(2, 5), w = r.int(2, 6), AM = p * u, AB = q * u, MN = p * w, BC = q * w;
  return { fig: ["thales", { AM, AB, MN, BC }, "MN"], q: R`Les points $A,M,B$ et $A,N,C$ sont alignés dans cet ordre et $(MN)\parallel(BC)$. On a $AM=${AM}$, $AB=${AB}$ et $MN=${MN}$. Calculer $BC$.`, type: "nombre", rep: BC, tex: String(BC), aide: R`$\dfrac{AM}{AB}=\dfrac{MN}{BC}$ : les petites longueurs en haut, les grandes en bas.`,
    etapes: [R`Les droites $(MN)$ et $(BC)$ sont parallèles : d’après le théorème de Thalès, $\dfrac{AM}{AB}=\dfrac{MN}{BC}$.`, R`$\dfrac{${AM}}{${AB}}=\dfrac{${MN}}{BC}$, donc $BC=\dfrac{${MN}\times${AB}}{${AM}}=${BC}$.`], pieges: [[MN * AM / AB, "Tu as échangé petite et grande longueurs : BC doit être plus grand que MN."]], verif: () => near(AM / AB, MN / BC) };
});
skill("trigo-longueur", C, "b3-trigo", "Calculer un côté avec un angle", (r, d) => {
  const angle = r.int(20, 70), h = r.int(5, 20), f = r.pick(["cos", "sin", "tan"]), v = h * Math[f](angle * Math.PI / 180);
  const data = { cos: ["BC", "AB", "hypoténuse", "côté adjacent"], sin: ["BC", "AC", "hypoténuse", "côté opposé"], tan: ["AB", "AC", "côté adjacent", "côté opposé"] }[f];
  return { fig: ["trigo", angle, { cos: [R`\approx${dec(Math.round(v * 10) / 10)}`, "", String(h)], sin: ["", R`\approx${dec(Math.round(v * 10) / 10)}`, String(h)], tan: [String(h), R`\approx${dec(Math.round(v * 10) / 10)}`, ""] }[f], f === "cos" ? 0 : 1, angle + R`^\circ`], q: R`Le triangle $ABC$ est rectangle en $A$, avec $${data[0]}=${h}$ cm et $\widehat{ABC}=${angle}^\circ$. Calculer $${data[1]}$, arrondi au dixième de cm.`, type: "nombre", rep: v, arrondi: 1, tex: dec(Math.round(v * 10) / 10), aide: R`Pour l’angle $\widehat{ABC}$ : $[BC]$ est l’hypoténuse, $[AB]$ le côté adjacent, $[AC]$ le côté opposé.`,
    etapes: [R`On connaît ${data[2] === "hypoténuse" ? "l’hypoténuse" : "le côté adjacent"} et on cherche le ${data[3]} : on utilise ${f === "cos" ? "le cosinus" : f === "sin" ? "le sinus" : "la tangente"}.`, R`$\${f}(${angle}^\circ)=\dfrac{${data[1]}}{${data[0]}}$, donc $${data[1]}=${h}\times\${f}(${angle}^\circ)\approx${dec(Math.round(v * 10) / 10)}$ cm.`.replace(/\\\$\{f\}/g, "\\" + f)], verif: () => near(v / h, Math[f](angle * Math.PI / 180)) };
});
skill("trigo-angle", C, "b3-trigo", "Calculer un angle", (r, d) => {
  const h = r.int(6, 15), a = r.int(2, h - 1), f = r.pick(["cos", "sin"]), v = Math[f === "cos" ? "acos" : "asin"](a / h) * 180 / Math.PI, side = f === "cos" ? "AB" : "AC";
  return { fig: ["trigo", v, [f === "cos" ? String(a) : "", f === "sin" ? String(a) : "", String(h)], undefined, R`\approx${Math.round(v)}^\circ`], q: R`Le triangle $ABC$ est rectangle en $A$, avec $BC=${h}$ cm et $${side}=${a}$ cm. Calculer $\widehat{ABC}$, arrondi au degré.`, type: "nombre", rep: v, arrondi: 0, tex: Math.round(v) + "^\\circ", aide: R`Écris $\${f}(\widehat{ABC})$ comme un quotient, puis utilise la touche inverse de la calculatrice.`.replace(/\\\$\{f\}/g, "\\" + f),
    etapes: [R`$\${f}(\widehat{ABC})=\dfrac{${side}}{BC}=\dfrac{${a}}{${h}}$.`.replace(/\\\$\{f\}/g, "\\" + f), R`Avec la calculatrice, $\widehat{ABC}\approx${Math.round(v)}^\circ$.`], verif: () => near(Math[f](v * Math.PI / 180), a / h) };
});
skill("agrandissement", C, "b3-espace", "Agrandir une aire ou un volume", (r, d) => {
  const k = r.pick([2, 3, 4, 5, .5]), vol = r.next() < .5, base = r.int(2, 12) * (k === .5 ? 8 : 1), v = base * k ** (vol ? 3 : 2);
  return { q: R`Un solide a ${vol ? "un volume" : "une aire totale"} de $${base}$ cm$^${vol ? 3 : 2}$. On multiplie toutes ses longueurs par $${dec(k)}$. ${vol ? "Quel est son nouveau volume" : "Quelle est sa nouvelle aire"}, en cm$^${vol ? 3 : 2}$ ?`, type: "nombre", rep: v, tex: dec(v), aide: "Si les longueurs sont multipliées par k, les aires le sont par k² et les volumes par k³.",
    etapes: [R`Le coefficient est $${dec(k)}^${vol ? 3 : 2}=${dec(k ** (vol ? 3 : 2))}$.`, R`$${base}\times${dec(k ** (vol ? 3 : 2))}=${dec(v)}$ cm$^${vol ? 3 : 2}$.`], pieges: [[base * k, "Le coefficient k ne s’applique tel quel qu’aux longueurs."]], verif: () => near(v / base, vol ? k * k * k : k * k) };
});
skill("volume", C, "b3-espace", "Calculer le volume d’un solide", (r, d) => {
  const rad = r.int(2, 9), h = r.int(3, 15), kind = r.pick(["cylindre", "cône", "boule"]), v = kind === "cylindre" ? Math.PI * rad ** 2 * h : kind === "cône" ? Math.PI * rad ** 2 * h / 3 : 4 / 3 * Math.PI * rad ** 3;
  return { q: R`Calculer le volume ${kind === "boule" ? "d’une boule de rayon" : "d’un " + kind + " de rayon"} $${rad}$ cm${kind === "boule" ? "" : R` et de hauteur $${h}$ cm`}, arrondi au cm$^3$.`, type: "nombre", rep: v, arrondi: 0, tex: String(Math.round(v)), aide: { cylindre: R`$V=\pi r^2h$.`, "cône": R`$V=\dfrac13\pi r^2h$.`, boule: R`$V=\dfrac43\pi r^3$.` }[kind],
    etapes: [{ cylindre: R`$V=\pi\times${rad}^2\times${h}=${rad * rad * h}\pi$.`, "cône": R`$V=\dfrac{\pi\times${rad}^2\times${h}}{3}=${F(rad * rad * h, 3)}\pi$.`, boule: R`$V=\dfrac43\times\pi\times${rad}^3=${F(4 * rad ** 3, 3)}\pi$.` }[kind], R`$V\approx${Math.round(v)}$ cm$^3$.`], verif: () => kind === "boule" ? near(v, E.outils.simpson(x => Math.PI * (rad * rad - x * x), -rad, rad), 1e-6) : kind === "cône" ? near(v, E.outils.simpson(x => Math.PI * (rad * x / h) ** 2, 0, h), 1e-6) : near(v / h, Math.PI * rad * rad) };
});
skill("programme-calcul", C, "b3-algorithmique", "Suivre un programme de calcul", (r, d) => {
  const n = r.int(-6, 9), a = r.nz(-5, 8), k = r.int(2, 5), back = d > 1, v = (n + a) * k - n;
  return { q: back ? R`Programme : choisir un nombre ; ajouter $${a}$ ; multiplier par $${k}$. Avec quel nombre de départ obtient-on $${(n + a) * k}$ ?`.replace("ajouter $-", "retirer $") : R`Programme : choisir un nombre ; ajouter $${a}$ ; multiplier par $${k}$ ; soustraire le nombre de départ. Qu’obtient-on avec $${n}$ ?`.replace("ajouter $-", "retirer $"), type: "nombre", rep: back ? n : v, tex: String(back ? n : v), aide: back ? "Remonte le programme : fais les opérations inverses, de la dernière à la première." : "Effectue les étapes dans l’ordre, une par une.",
    etapes: back ? [R`On remonte : $${(n + a) * k}\div${k}=${n + a}$.`, R`Puis $${n + a}-${par(a)}=${n}$.`] : [R`$${n}${pm(a)}=${n + a}$, puis $${n + a}\times${k}=${(n + a) * k}$.`, R`Enfin $${(n + a) * k}-${par(n)}=${v}$.`], verif: () => v === k * n + k * a - n };
});

/* ───────── Seconde ───────── */
skill("racine-simplifier", [S, P], "sec-numbers", "Simplifier une racine carrée", (r, d) => {
  const b = r.pick([2, 3, 5, 6, 7]), a = r.int(2, 5 + 2 * d), n = a * a * b;
  return { q: R`Écrire $\sqrt{${n}}$ sous la forme $a\sqrt{${b}}$. Que vaut $a$ ?`, type: "nombre", rep: a, tex: String(a), aide: R`Écris $${n}$ comme un carré parfait multiplié par $${b}$.`,
    etapes: [R`$${n}=${a * a}\times${b}$.`, R`$\sqrt{${n}}=\sqrt{${a * a}}\times\sqrt{${b}}=${a}\sqrt{${b}}$.`], pieges: [[a * a, R`$\sqrt{${a * a}}=${a}$ : il faut prendre la racine du carré.`]], verif: () => near(Math.sqrt(n), a * Math.sqrt(b)) };
});
skill("valeur-absolue", S, "sec-numbers", "Résoudre |x − a| = r", (r, d) => {
  const a = r.nz(-9, 9), k = r.int(1, 9);
  return { fig: ["axe", [[a - k, a - k], [a + k, a + k]], "Les deux solutions sont à la même distance de $" + a + "$."], q: R`Résoudre $|x${pm(-a)}|=${k}$. Donne les deux solutions séparées par « ; ».`, type: "liste", rep: [a - k, a + k], tex: R`${a - k}\ \text{et}\ ${a + k}`, aide: R`$|x${pm(-a)}|$ est la distance entre $x$ et $${a}$ sur la droite graduée.`,
    etapes: [R`On cherche les nombres situés à la distance $${k}$ de $${a}$.`, R`$x=${a}-${k}=${a - k}$ ou $x=${a}+${k}=${a + k}$.`], verif: () => [a - k, a + k].every(x => Math.abs(x - a) === k) };
});
skill("carre-remarquable", [S, P], "sec-calcul", "Développer un carré", (r, d) => {
  const a = d === 1 ? 1 : r.int(2, 6), b = r.nz(-9, 9), co = [a * a, 2 * a * b, b * b];
  return { q: R`Développer $(${poly([a, b])})^2$.`, type: "expr", rep: co[0] + "*x^2+(" + co[1] + ")*x+" + co[2], tex: poly(co), forme: "developpee", aide: "N’oublie pas le double produit.",
    etapes: [R`$(u+v)^2=u^2+2uv+v^2$ avec $u=${a === 1 ? "" : a}x$ et $v=${b}$.`, R`$2uv=${co[1]}x$ : on obtient $${poly(co)}$.`], verif: () => near((a * 3 + b) ** 2, val(co, 3)) };
});
skill("inequation", S, "sec-equations", "Résoudre une inéquation", (r, d) => {
  const x0 = r.int(-7, 7), a = r.until(() => r.nz(-7, 7), v => Math.abs(v) > 1), b = r.nz(-9, 9), c = a * x0 + b, neg = a < 0, good = neg ? ["]" + x0 + R`\,;\,+\infty[`] : R`]-\infty\,;\,${x0}[`, right = neg ? R`]${x0}\,;\,+\infty[` : R`]-\infty\,;\,${x0}[`, wrong = neg ? R`]-\infty\,;\,${x0}[` : R`]${x0}\,;\,+\infty[`;
  return { fig: ["axe", neg ? [[x0, Infinity, false, false]] : [[-Infinity, x0, false, false]]], q: R`Résoudre $${poly([a, b])}<${c}$.`, type: "choix", tex: right, choix: choix(r, ["$" + right + "$"], [["$" + wrong + "$", neg ? "On divise par un nombre négatif : le sens de l’inégalité change." : "On divise par un nombre positif : le sens de l’inégalité ne change pas."], ["$" + (neg ? R`]${-x0 || 1}\,;\,+\infty[` : R`]-\infty\,;\,${-x0 || 1}[`) + "$", "Vérifie le signe de la borne."], ["$" + (neg ? R`[${x0}\,;\,+\infty[` : R`]-\infty\,;\,${x0}]`) + "$", "L’inégalité est stricte : la borne est exclue."]]),
    aide: "Si tu divises par un nombre négatif, l’inégalité change de sens.", etapes: [R`$${a}x<${c - b}$.`, neg ? R`On divise par $${a}<0$, l’inégalité change de sens : $x>${x0}$.` : R`On divise par $${a}>0$ : $x<${x0}$.`, R`L’ensemble des solutions est $${right}$.`], verif: () => { const t = neg ? x0 + 1 : x0 - 1, u = neg ? x0 - 1 : x0 + 1; return a * t + b < c && !(a * u + b < c); } };
});
skill("systeme", [S, P], "sec-equations", "Résoudre un système de deux équations", (r, d) => {
  const x = r.int(-6, 6), y = r.int(-6, 6), [a, b, c, e] = r.until(() => [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], m => m[0] * m[3] - m[1] * m[2] !== 0), D = a * e - b * c, u = a * x + b * y, v = c * x + e * y;
  return { q: R`Résoudre $\begin{cases}${sum([[a, "x"], [b, "y"]])}=${u}\\${sum([[c, "x"], [e, "y"]])}=${v}\end{cases}$. Écris $x$ puis $y$, séparés par « ; ».`, type: "liste", ordre: true, rep: [x, y], tex: R`(${x}\,;\,${y})`, aide: "Multiplie les équations pour éliminer une inconnue, puis additionne.",
    etapes: [R`Pour éliminer $y$ : on multiplie la première équation par $${e}$, la seconde par $${b}$, et on soustrait : $${sum([[D, "x"]])}=${u * e - v * b}$${D === 1 ? "." : ", donc $x=" + x + "$."}`, R`On remplace dans la première équation : $${sum([[b, "y"]])}=${u - a * x}$${b === 1 ? "." : ", donc $y=" + y + "$."}`], verif: () => a * x + b * y === u && c * x + e * y === v && D * x === u * e - v * b };
});
skill("vecteur-coordonnees", S, "sec-vectors", "Coordonnées d’un vecteur", (r, d) => {
  const A = [r.int(-7, 7), r.int(-7, 7)], B = r.until(() => [r.int(-7, 7), r.int(-7, 7)], b => b[0] !== A[0] || b[1] !== A[1]), v = [B[0] - A[0], B[1] - A[1]];
  return { q: R`On donne $A(${A[0]}\,;\,${A[1]})$ et $B(${B[0]}\,;\,${B[1]})$. Quelles sont les coordonnées de $\overrightarrow{AB}$ ? Écris $x$ puis $y$, séparés par « ; ».`, type: "liste", ordre: true, rep: v, tex: vec(...v), aide: "Arrivée moins départ.",
    etapes: [R`$\overrightarrow{AB}\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}=\begin{pmatrix}${B[0]}-${par(A[0])}\\${B[1]}-${par(A[1])}\end{pmatrix}=${vec(...v)}$.`], verif: () => A[0] + v[0] === B[0] && A[1] + v[1] === B[1] };
});
skill("distance-points", [S, P], "sec-vectors", "Distance entre deux points", (r, d) => {
  const [a, b, c] = r.pick(TRIPLES.slice(0, 3)), k = d > 1 ? r.int(1, 2) : 1, sx = r.pick([-1, 1]), sy = r.pick([-1, 1]), A = [r.int(-5, 5), r.int(-5, 5)], B = [A[0] + sx * a * k, A[1] + sy * b * k];
  return { fig: ["distance", A, B], q: R`Dans un repère orthonormé, $A(${A[0]}\,;\,${A[1]})$ et $B(${B[0]}\,;\,${B[1]})$. Calculer $AB$.`, type: "nombre", rep: c * k, tex: String(c * k), aide: R`$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`,
    etapes: [R`$AB=\sqrt{${par(B[0] - A[0])}^2+${par(B[1] - A[1])}^2}=\sqrt{${(a * k) ** 2 + (b * k) ** 2}}=${c * k}$.`], verif: () => near(Math.hypot(B[0] - A[0], B[1] - A[1]), c * k) };
});
skill("colineaires", S, "sec-vectors", "Rendre deux vecteurs colinéaires", (r, d) => {
  const a = r.nz(-6, 6), b = r.nz(-6, 6), k = r.until(() => r.nz(-4, 4), v => v !== 1), c = k * a;
  return { q: R`Pour quelle valeur de $m$ les vecteurs $\vec u${vec(a, b)}$ et $\vec v${vec(c, "m")}$ sont-ils colinéaires ?`, type: "nombre", rep: k * b, tex: String(k * b), aide: "Leur déterminant doit être nul.",
    etapes: [R`Déterminant : $${sum([[a, "m"]])}-${par(b)}\times${par(c)}=0$.`, a === 1 ? R`Donc $m=${k * b}$.` : R`$${sum([[a, "m"]])}=${b * c}$, donc $m=${k * b}$.`], pieges: [[-a * c / b, "Ce calcul rend les vecteurs orthogonaux, pas colinéaires."]].filter(([v]) => !near(v, k * b)), verif: () => a * (k * b) - b * c === 0 };
});
skill("milieu", S, "sec-vectors", "Coordonnées du milieu", (r, d) => {
  const A = [r.int(-9, 9), r.int(-9, 9)], B = [r.int(-9, 9), r.int(-9, 9)], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  return { fig: ["milieu", A, B], q: R`On donne $A(${A[0]}\,;\,${A[1]})$ et $B(${B[0]}\,;\,${B[1]})$. Quelles sont les coordonnées du milieu de $[AB]$ ? Sépare-les par « ; ».`, type: "liste", ordre: true, rep: M, tex: R`\left(${dec(M[0])}\,;\,${dec(M[1])}\right)`, aide: "Le milieu a pour coordonnées les moyennes des coordonnées.",
    etapes: [R`$x=\dfrac{${A[0]}+${par(B[0])}}{2}=${dec(M[0])}$ et $y=\dfrac{${A[1]}+${par(B[1])}}{2}=${dec(M[1])}$.`], verif: () => near(M[0] - A[0], B[0] - M[0]) && near(M[1] - A[1], B[1] - M[1]) };
});
skill("equation-droite", [S, P], "sec-vectors", "Ordonnée à l’origine d’une droite", (r, d) => {
  const m = r.nz(-5, 5), x = r.nz(-5, 5), p = r.int(-9, 9), y = m * x + p;
  return { fig: ["droite", m, p, x], q: R`Une droite de coefficient directeur $${m}$ passe par $A(${x}\,;\,${y})$. Quelle est son ordonnée à l’origine ?`, type: "nombre", rep: p, tex: String(p), aide: R`L’équation est $y=${sum([[m, "x"]])}+p$ : remplace par les coordonnées de $A$.`,
    etapes: [R`$${y}=${m}\times${par(x)}+p$.`, R`$p=${y}-${par(m * x)}=${p}$.`], verif: () => m * x + p === y };
});
skill("carre-antecedents", S, "sec-functions", "Résoudre x² = k", (r, d) => {
  const a = d === 1 ? 1 : r.int(2, 5), n = r.int(2, 9), k = a * n * n;
  return { q: R`Résoudre $${poly([a, 0, 0])}=${k}$. Donne les solutions séparées par « ; ».`, type: "liste", rep: [-n, n], tex: R`-${n}\ \text{et}\ ${n}`, aide: "Un nombre positif a deux « racines » opposées.",
    etapes: [...(a > 1 ? [R`$x^2=${n * n}$.`] : []), R`$x=${n}$ ou $x=-${n}$.`], verif: () => a * n * n === k };
});
skill("inverse-equation", S, "sec-functions", "Résoudre a/x = b", (r, d) => {
  const x = r.nz(-9, 9), b = r.nz(-8, 8), a = b * x;
  return { q: R`Résoudre $\dfrac{${a}}{x}=${b}$.`, type: "nombre", rep: x, tex: String(x), aide: R`Multiplie les deux membres par $x$, qui n’est pas nul.`, etapes: b === 1 ? [R`Pour $x\neq0$, on obtient directement $x=${x}$.`] : [R`Pour $x\neq0$ : $${a}=${sum([[b, "x"]])}$.`, R`$x=${x}$.`], pieges: [[b / a, "Tu as inversé le quotient."]].filter(([v]) => !near(v, x)), verif: () => near(a / x, b) };
});
skill("evolutions-successives", [S, P], "sec-probability", "Taux global de deux évolutions", (r, d) => {
  const a = r.pick([10, 20, 25, 30, 40, 50, -10, -20, -25, -50]), b = r.pick([10, 20, -10, -20, 50, -50]), t = ((1 + a / 100) * (1 + b / 100) - 1) * 100, say = v => (v > 0 ? "une hausse" : "une baisse") + R` de $${Math.abs(v)}\,\%$`;
  return { q: R`Une quantité subit ${say(a)}, puis ${say(b)}. Quel est le taux d’évolution global, en % ? (négatif pour une baisse)`, type: "nombre", rep: t, tex: dec(t) + R`\,\%`, aide: "On multiplie les coefficients multiplicateurs ; on n’additionne pas les taux.",
    etapes: [R`Coefficient global : $${dec(1 + a / 100)}\times${dec(1 + b / 100)}=${dec(1 + t / 100)}$.`, R`Taux global : $${dec(1 + t / 100)}-1=${dec(t / 100)}$, soit $${dec(t)}\,\%$.`], pieges: [[a + b, "Les taux ne s’additionnent pas : le second s’applique à une valeur déjà modifiée."]], verif: () => { const v = 1000 * (1 + a / 100); return near((v + v * b / 100 - 1000) / 10, t); } };
});
skill("taux-reciproque", [S, P], "sec-probability", "Taux d’évolution réciproque", (r, d) => {
  const net = d === 1 || r.next() < .35, a = net ? r.pick([25, -20, 100, -50, 60, -60, -75, 300, -36, 150, -37.5, 400, -80]) : r.pick([5, 8, 10, 12, 15, 22, 30, 35, 40, 45, 70]) * r.pick([1, -1]);
  const inv = 1 / (1 + a / 100), t = Math.round((inv - 1) * 1e8) / 1e6, vu = net ? t : Math.round(t * 10) / 10, c5 = dec(Math.round(inv * 1e5) / 1e5);
  return { q: R`Un prix ${a > 0 ? "augmente" : "baisse"} de $${dec(Math.abs(a))}\,\%$. Quel taux, en %, le ramène à sa valeur de départ ? (négatif pour une baisse${net ? "" : ", arrondi au dixième"})`, type: "nombre", rep: t, ...(net ? {} : { arrondi: 1 }), tex: dec(vu) + R`\,\%`, aide: "Le coefficient réciproque est l’inverse du coefficient multiplicateur.",
    etapes: [R`Coefficient : $${dec(1 + a / 100)}$. Coefficient réciproque : $\dfrac{1}{${dec(1 + a / 100)}}${net ? "=" : R`\approx`}${c5}$.`, R`Taux réciproque : $${c5}-1$, soit ${net ? "" : "environ "}$${dec(vu)}\,\%$.`], pieges: [[-a, "Le même pourcentage en sens inverse ne ramène pas au départ : il s’applique à une autre valeur."]].filter(([v]) => Math.abs(v - t) > .06), verif: () => near((1 + a / 100) * (1 + t / 100), 1, 1e-6) };
});
skill("proportion-de-proportion", [S, P], "sec-probability", "Proportion d’une proportion", (r, d) => {
  const a = r.pick([20, 25, 30, 40, 50, 60, 80]), b = r.pick([10, 15, 20, 30, 40, 50, 75]), t = a * b / 100;
  return { q: R`Dans un lycée, $${a}\,\%$ des élèves sont en Première, et $${b}\,\%$ des élèves de Première font du latin. Quel pourcentage des élèves du lycée sont des latinistes de Première ?`, type: "nombre", rep: t, tex: dec(t) + R`\,\%`, aide: "Le second pourcentage porte sur une partie : multiplie les deux proportions.",
    etapes: [R`$${dec(a / 100)}\times${dec(b / 100)}=${dec(t / 100)}$.`, R`Cela représente $${dec(t)}\,\%$ des élèves du lycée.`], pieges: [[a + b, "Ces pourcentages n’ont pas la même population de référence : on ne les additionne pas."]], verif: () => near(10000 * a / 100 * b / 100 / 10000 * 100, t) };
});
skill("union", S, "sec-probability", "Probabilité d’une réunion", (r, d) => {
  const i = r.int(1, 4), a = i + r.int(1, 4), b = i + r.int(1, 4), u = a + b - i;
  if (u > 10) return skillRetry("union", r, d);
  return { q: R`On sait que $P(A)=${dec(a / 10)}$, $P(B)=${dec(b / 10)}$ et $P(A\cap B)=${dec(i / 10)}$. Calculer $P(A\cup B)$.`, type: "nombre", rep: u / 10, tex: dec(u / 10), aide: R`Dans $P(A)+P(B)$, l’intersection est comptée deux fois.`,
    etapes: [R`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=${dec(a / 10)}+${dec(b / 10)}-${dec(i / 10)}=${dec(u / 10)}$.`], pieges: [[(a + b) / 10, "Tu as compté deux fois l’intersection."]], verif: () => near((a - i + b - i + i) / 10, u / 10) };
});
const skillRetry = (id, r, d) => E.skills.find(s => s.id === id).make(r, d);

/* ───────── Première ───────── */
skill("discriminant", [P, T], "pre-quadratic", "Calculer un discriminant", (r, d) => {
  const a = r.nz(-4, 4), b = r.nz(-9, 9), c = r.nz(-6, 6), D = b * b - 4 * a * c;
  return { q: R`Calculer le discriminant de $${poly([a, b, c])}$.`, type: "nombre", rep: D, tex: String(D), aide: R`$\Delta=b^2-4ac$ : attention aux signes.`, etapes: [R`$\Delta=${par(b)}^2-4\times${par(a)}\times${par(c)}=${b * b}${pm(-4 * a * c)}=${D}$.`], pieges: [[b * b + 4 * a * c, "Erreur de signe dans −4ac."], [-b * b - 4 * a * c, "b² est toujours positif, même si b est négatif."]], verif: () => near(D / (a * a), (() => { const s = -b / a, p = c / a; return s * s - 4 * p; })()) };
});
skill("racines-trinome", [P, T], "pre-quadratic", "Trouver les racines d’un trinôme", (r, d) => {
  const x1 = r.int(-7, 7), x2 = r.until(() => r.int(-7, 7), v => v !== x1), a = d === 1 ? 1 : r.nz(-3, 3), co = [a, -a * (x1 + x2), a * x1 * x2];
  return { fig: ["racines", co], q: R`Résoudre $${poly(co)}=0$. Donne les deux solutions séparées par « ; ».`, type: "liste", rep: [x1, x2], tex: R`${Math.min(x1, x2)}\ \text{et}\ ${Math.max(x1, x2)}`, aide: "Calcule le discriminant, ou cherche deux nombres dont tu connais la somme et le produit.",
    etapes: [R`$\Delta=${co[1] ** 2 - 4 * co[0] * co[2]}=${Math.abs(a * (x1 - x2))}^2>0$ : deux racines.`, R`$x=\dfrac{${-co[1]}\pm${Math.abs(a * (x1 - x2))}}{${2 * a}}$, soit $x=${x1}$ ou $x=${x2}$.`], verif: () => val(co, x1) === 0 && val(co, x2) === 0 };
});
skill("sommet", P, "pre-quadratic", "Sommet d’une parabole", (r, d) => {
  const a = r.nz(-3, 3), u = r.nz(-5, 5), v = r.int(-9, 9), co = [a, -2 * a * u, a * u * u + v];
  return { fig: ["sommet", co], q: R`Donner les coordonnées du sommet de la parabole d’équation $y=${poly(co)}$, séparées par « ; ».`, type: "liste", ordre: true, rep: [u, v], tex: R`(${u}\,;\,${v})`, aide: R`L’abscisse du sommet est $-\dfrac{b}{2a}$.`,
    etapes: [R`$\alpha=-\dfrac{b}{2a}=-\dfrac{${co[1]}}{${2 * a}}=${u}$.`, R`$\beta=f(${u})=${v}$.`], verif: () => near(slope(x => val(co, x), u), 0, 1e-5) && val(co, u) === v };
});
skill("signe-trinome", P, "pre-quadratic", "Signe d’un trinôme", (r, d) => {
  const x1 = r.int(-6, 3), x2 = x1 + r.int(1, 6), a = r.pick([-2, -1, 1, 2]), co = [a, -a * (x1 + x2), a * x1 * x2], inside = R`]${x1}\,;\,${x2}[`, outside = R`]-\infty\,;\,${x1}[\,\cup\,]${x2}\,;\,+\infty[`, good = a > 0 ? outside : inside, bad = a > 0 ? inside : outside;
  return { fig: ["signe", co], q: R`Les racines de $f(x)=${poly(co)}$ sont $${x1}$ et $${x2}$. Sur quel ensemble a-t-on $f(x)>0$ ?`, type: "choix", tex: good, choix: choix(r, ["$" + good + "$"], [["$" + bad + "$", R`Le trinôme est du signe de $a=${a}$ à l’extérieur des racines.`], [R`$[${x1}\,;\,${x2}]$`, "Aux racines, le trinôme est nul : elles sont exclues."], [R`$\mathbb R$`, "Un trinôme qui a deux racines change de signe."]]),
    aide: "Un trinôme est du signe de a, sauf entre ses racines.", etapes: [R`$a=${a}${a > 0 ? ">" : "<"}0$ : $f$ est ${a > 0 ? "positive" : "négative"} à l’extérieur des racines, ${a > 0 ? "négative" : "positive"} entre elles.`, R`$f(x)>0$ sur $${good}$.`], verif: () => { const mid = (x1 + x2) / 2; return (val(co, mid) > 0) === (good === inside) && (val(co, x2 + 1) > 0) === (good === outside); } };
});
skill("autre-racine", P, "pre-quadratic", "Trouver la seconde racine", (r, d) => {
  const x1 = r.pick([1, -1, 2, -2, 3]), x2 = r.until(() => r.nz(-9, 9), v => v !== x1), a = r.int(1, 3), co = [a, -a * (x1 + x2), a * x1 * x2];
  return { q: R`$${x1}$ est racine de $${poly(co)}$. Quelle est l’autre racine ?`, type: "nombre", rep: x2, tex: String(x2), aide: R`Le produit des racines vaut $\dfrac{c}{a}$.`, etapes: [R`Le produit des racines est $\dfrac{c}{a}=${F(co[2], a)}$.`, R`L’autre racine est $${F(co[2], a)}\div${par(x1)}=${x2}$.`], verif: () => val(co, x2) === 0 };
});
skill("suite-arithmetique", [P, T], "pre-sequences", "Terme d’une suite arithmétique", (r, d) => {
  const u0 = r.int(-10, 20), q = r.nz(-7, 9), n = r.int(8, 40), v = u0 + n * q, first = d > 1 ? 1 : 0, w = u0 + (n - first) * q;
  return { q: R`$(u_n)$ est arithmétique de raison $${q}$ et $u_{${first}}=${u0}$. Calculer $u_{${n}}$.`, type: "nombre", rep: w, tex: String(w), aide: R`Compte combien de fois on ajoute la raison entre $u_{${first}}$ et $u_{${n}}$.`,
    etapes: [R`$u_{${n}}=u_{${first}}+${n - first}\times${par(q)}=${u0}${pm((n - first) * q)}=${w}$.`], pieges: first ? [[v, "Entre u₁ et uₙ, on ajoute la raison n − 1 fois."]] : [], verif: () => { let u = u0; for (let k = first; k < n; k++) u += q; return u === w; } };
});
skill("suite-geometrique", [P, T], "pre-sequences", "Terme d’une suite géométrique", (r, d) => {
  const q = r.pick([2, 3, -2, -3, 5]), u0 = r.nz(-5, 6), n = r.int(3, Math.abs(q) === 2 ? 8 : 5), v = u0 * q ** n;
  return { q: R`$(u_n)$ est géométrique de raison $${q}$ et $u_0=${u0}$. Calculer $u_{${n}}$.`, type: "nombre", rep: v, tex: String(v), aide: R`$u_n=u_0\times q^n$.`, etapes: [R`$u_{${n}}=${u0}\times${par(q)}^{${n}}=${u0}\times${par(q ** n)}=${v}$.`], pieges: [[u0 * q * n, "On élève la raison à la puissance n, on ne la multiplie pas par n."], [(u0 * q) ** n, "Seule la raison est élevée à la puissance n."]], verif: () => { let u = u0; for (let k = 0; k < n; k++) u *= q; return u === v; } };
});
skill("raison", P, "pre-sequences", "Retrouver une raison", (r, d) => {
  const q = r.nz(-6, 8), i = r.int(1, 5), k = r.int(3, 9), ui = r.int(-9, 15), uj = ui + k * q;
  return { q: R`$(u_n)$ est arithmétique, $u_{${i}}=${ui}$ et $u_{${i + k}}=${uj}$. Quelle est sa raison ?`, type: "nombre", rep: q, tex: String(q), aide: R`De $u_{${i}}$ à $u_{${i + k}}$, on ajoute la raison $${k}$ fois.`, etapes: [R`$u_{${i + k}}-u_{${i}}=${k}r$, donc $r=\dfrac{${uj}-${par(ui)}}{${k}}=${q}$.`], pieges: [[uj - ui, "C’est l’écart total : divise-le par le nombre d’étapes."]], verif: () => ui + k * q === uj };
});
skill("somme-arithmetique", [P, T], "pre-sequences", "Somme de termes d’une suite arithmétique", (r, d) => {
  const u0 = r.int(-3, 10), q = r.int(1, 6), n = r.int(9, 30), un = u0 + n * q, s = (n + 1) * (u0 + un) / 2;
  return { q: R`Soit $u_n=${sum([[q, "n"], [u0, ""]])}$. Calculer $u_0+u_1+\dots+u_{${n}}$.`, type: "nombre", rep: s, tex: String(s), aide: "Nombre de termes × (premier + dernier) ÷ 2.", etapes: [R`De $u_0$ à $u_{${n}}$, il y a $${n + 1}$ termes. $u_0=${u0}$ et $u_{${n}}=${un}$.`, R`Somme : $${n + 1}\times\dfrac{${u0}+${un}}{2}=${s}$.`], pieges: [[n * (u0 + un) / 2, "Attention au nombre de termes : de 0 à n, il y en a n + 1."]], verif: () => { let t = 0; for (let k = 0; k <= n; k++) t += u0 + k * q; return t === s; } };
});
skill("somme-geometrique", [P, T], "pre-sequences", "Somme de termes d’une suite géométrique", (r, d) => {
  const q = r.pick([2, 3, 4, 5]), n = r.int(4, q === 2 ? 10 : 6), u = r.int(1, 5), s = u * (q ** (n + 1) - 1) / (q - 1);
  return { q: R`Calculer $${u === 1 ? "" : u + R`\times\left(`}1+${q}+${q}^2+\dots+${q}^{${n}}${u === 1 ? "" : R`\right)`}$.`, type: "nombre", rep: s, tex: String(s), aide: R`$1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`, etapes: [R`$1+${q}+\dots+${q}^{${n}}=\dfrac{${q}^{${n + 1}}-1}{${q}-1}=${(q ** (n + 1) - 1) / (q - 1)}$.`, ...(u === 1 ? [] : [R`On multiplie par $${u}$ : $${s}$.`])], pieges: [[u * (q ** n - 1) / (q - 1), "L’exposant est le nombre de termes : n + 1."]], verif: () => { let t = 0; for (let k = 0; k <= n; k++) t += u * q ** k; return t === s; } };
});
skill("suite-recurrente", [P, T], "pre-sequences", "Calculer des termes par récurrence", (r, d) => {
  const a = r.pick([2, 3, -2, -1]), b = r.nz(-7, 7), u0 = r.int(-3, 5), u = [u0]; for (let i = 0; i < 3; i++) u.push(a * u[i] + b);
  return { q: R`$u_0=${u0}$ et $u_{n+1}=${sum([[a, "u_n"], [b, ""]])}$. Calculer $u_3$.`, type: "nombre", rep: u[3], tex: String(u[3]), aide: R`Calcule $u_1$, puis $u_2$, puis $u_3$.`, etapes: [R`$u_1=${u[1]}$, $u_2=${u[2]}$, $u_3=${u[3]}$.`], pieges: [[u[2], "C’est u₂ : il reste une étape."]].filter(([v]) => v !== u[3]), verif: () => u[3] === a ** 3 * u0 + b * (a * a + a + 1) };
});
skill("deriver-polynome", [P, T], "pre-derivative", "Dériver un polynôme", (r, d) => {
  const co = (d === 1 ? [r.nz(-5, 5), r.nz(-9, 9), r.int(-9, 9)] : [r.nz(-4, 4), r.nz(-6, 6), r.nz(-9, 9), r.int(-9, 9)]), n = co.length - 1, der = co.slice(0, -1).map((c, i) => c * (n - i));
  return { q: R`Dériver $f(x)=${poly(co)}$.`, type: "expr", rep: der.map((c, i) => "(" + c + ")*x^" + (n - 1 - i)).join("+"), tex: poly(der), aide: R`La dérivée de $x^n$ est $nx^{n-1}$ ; celle d’une constante est $0$.`, etapes: [R`On dérive terme à terme : $f'(x)=${poly(der)}$.`], verif: () => [1.3, -.7].every(x => near(slope(t => val(co, t), x), val(der, x), 1e-5)) };
});
skill("deriver-quotient", [P, T], "pre-derivative", "Dériver un quotient", (r, d) => {
  const a = r.nz(-4, 5), b = r.nz(-6, 6), c = r.pick([1, 1, 2, 3]), e = r.until(() => r.nz(-6, 6), v => a * v - b * c !== 0), D = a * e - b * c;
  return { q: R`Dériver $f(x)=\dfrac{${poly([a, b])}}{${poly([c, e])}}$.`, type: "expr", rep: D + "/(" + c + "*x+(" + e + "))^2", tex: R`\dfrac{${D}}{(${poly([c, e])})^2}`, aide: R`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`,
    etapes: [R`$u'=${a}$ et $v'=${c}$.`, R`Numérateur : $${a}(${poly([c, e])})-${par(c)}(${poly([a, b])})=${D}$.`, R`$f'(x)=\dfrac{${D}}{(${poly([c, e])})^2}$.`], verif: () => [1.37, 7.3].every(x => Math.abs(c * x + e) < .2 || near(slope(t => (a * t + b) / (c * t + e), x), D / (c * x + e) ** 2, 1e-4)) };
});
skill("nombre-derive", P, "pre-derivative", "Coefficient directeur d’une tangente", (r, d) => {
  const a = r.nz(-3, 3), b = r.nz(-6, 6), c = r.int(-5, 5), x = r.nz(-4, 4), v = 2 * a * x + b;
  return { q: R`Quel est le coefficient directeur de la tangente à la courbe de $f(x)=${poly([a, b, c])}$ au point d’abscisse $${x}$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`C’est le nombre dérivé $f'(${x})$.`, etapes: [R`$f'(x)=${poly([2 * a, b])}$.`, R`$f'(${x})=${v}$.`], pieges: [[val([a, b, c], x), "C’est l’ordonnée du point f(x), pas la pente f′(x)."]].filter(([w]) => w !== v), verif: () => near(slope(t => val([a, b, c], t), x), v, 1e-5) };
});
skill("tangente", [P, T], "pre-derivative", "Équation d’une tangente", (r, d) => {
  const a = r.nz(-3, 3), b = r.nz(-5, 5), c = r.int(-5, 5), x = r.nz(-3, 3), m = 2 * a * x + b, y = val([a, b, c], x), p = y - m * x;
  return { fig: ["tangente", [a, b, c], x], q: R`Donner l’équation réduite de la tangente à la courbe de $f(x)=${poly([a, b, c])}$ au point d’abscisse $${x}$, sous la forme $y=\dots$`, type: "expr", rep: "(" + m + ")*x+(" + p + ")", tex: "y=" + poly([m, p]), aide: R`$y=f'(a)(x-a)+f(a)$.`, etapes: [R`$f(${x})=${y}$ et $f'(x)=${poly([2 * a, b])}$, donc $f'(${x})=${m}$.`, m ? R`$y=${k1(m)}(x${pm(-x)})${y ? pm(y) : ""}=${poly([m, p])}$.` : R`La pente est nulle : la tangente est horizontale, $y=${p}$.`], verif: () => near(m * x + p, y) && near(slope(t => val([a, b, c], t), x), m, 1e-5) };
});
skill("extremum", P, "pre-derivative", "Où est l’extremum ?", (r, d) => {
  const x1 = r.int(-4, 2), x2 = x1 + r.int(1, 5) * 2, co = [2, -3 * (x1 + x2), 6 * x1 * x2, r.int(-5, 5)], max = r.next() < .5;
  return { fig: ["extremum", co], q: R`Soit $f(x)=${poly(co)}$. En quelle valeur de $x$ la fonction admet-elle un ${max ? "maximum" : "minimum"} local ?`, type: "nombre", rep: max ? x1 : x2, tex: String(max ? x1 : x2), aide: R`Cherche où $f'$ s’annule en changeant de signe.`, etapes: [R`$f'(x)=${poly([6, -6 * (x1 + x2), 6 * x1 * x2])}=6${fact(x1)}${fact(x2)}$.`, R`$f'$ est positive, puis négative entre $${x1}$ et $${x2}$, puis positive.`, R`Le ${max ? "maximum" : "minimum"} local est atteint en $${max ? x1 : x2}$.`], pieges: [[max ? x2 : x1, max ? "Ici f′ passe de négatif à positif : c’est un minimum." : "Ici f′ passe de positif à négatif : c’est un maximum."]], verif: () => { const p = max ? x1 : x2, s = max ? 1 : -1; return [-.1, .1].every(h => s * (val(co, p) - val(co, p + h)) > 0); } };
});
skill("exp-exposants", [P, T], "pre-exponential", "Simplifier des exponentielles", (r, d) => {
  const a = r.nz(-4, 5), b = r.nz(-6, 6), c = r.nz(-4, 5), e = r.nz(-6, 6);
  return { q: R`Écrire $\dfrac{e^{${poly([a, b])}}}{e^{${poly([c, e])}}}$ sous la forme $e^{A(x)}$. Donner $A(x)$.`, type: "expr", rep: "(" + (a - c) + ")*x+(" + (b - e) + ")", tex: poly([a - c, b - e]), aide: R`$\dfrac{e^u}{e^v}=e^{u-v}$ : garde les parenthèses autour de $v$.`, etapes: [R`$A(x)=${poly([a, b])}-(${poly([c, e])})=${poly([a - c, b - e])}$.`], verif: () => near(Math.exp(a * .3 + b - c * .3 - e), Math.exp((a - c) * .3 + b - e)) };
});
skill("exp-equation", [P, T], "pre-exponential", "Résoudre une équation avec exp", (r, d) => {
  const x = r.int(-6, 6), a = r.nz(-5, 5), b = r.nz(-7, 7), c = r.until(() => r.nz(-5, 5), v => v !== a), e = (a - c) * x + b, one = d === 1;
  const B = one ? -a * x : b;
  return { q: one ? R`Résoudre $e^{${poly([a, B])}}=1$.` : R`Résoudre $e^{${poly([a, b])}}=e^{${poly([c, e])}}$.`, type: "nombre", rep: x, tex: String(x), aide: one ? R`$1=e^0$.` : R`$e^u=e^v$ équivaut à $u=v$.`, etapes: [one ? R`$1=e^0$, donc $${poly([a, B])}=0$.` : R`$${poly([a, b])}=${poly([c, e])}$.`, R`$x=${x}$.`], verif: () => one ? a * x + B === 0 : a * x + b === c * x + e };
});
skill("exp-derivee", [P, T], "pre-exponential", "Dériver un produit avec exp", (r, d) => {
  const a = r.nz(-4, 4), b = r.nz(-7, 7), k = d === 1 ? 1 : r.nz(-3, 3), e = k === 1 ? "e^x" : R`e^{${poly([k, 0])}}`;
  return { q: R`Dériver $f(x)=(${poly([a, b])})${e}$.`, type: "expr", rep: "((" + a * k + ")*x+(" + (a + b * k) + "))*exp((" + k + ")*x)", tex: R`(${poly([a * k, a + b * k])})${e}`, aide: R`$(uv)'=u'v+uv'$, et $e^{kx}$ a pour dérivée $ke^{kx}$.`, etapes: [R`$u=${poly([a, b])}$, $u'=${a}$, $v=${e}$, $v'=${k === 1 ? "" : k === -1 ? "-" : k}${e}$.`, R`$f'(x)=${k1(a)}${e}${k < 0 ? "-" : "+"}${Math.abs(k) === 1 ? "" : Math.abs(k)}(${poly([a, b])})${e}=(${poly([a * k, a + b * k])})${e}$.`], verif: () => [.4, -.9].every(x => near(slope(t => (a * t + b) * Math.exp(k * t), x), (a * k * x + a + b * k) * Math.exp(k * x), 1e-5)) };
});
const ANGLES = [[0, 1, "0", "1", "0"], [1, 6, R`\dfrac{\pi}{6}`, R`\dfrac{\sqrt3}{2}`, R`\dfrac12`], [1, 4, R`\dfrac{\pi}{4}`, R`\dfrac{\sqrt2}{2}`, R`\dfrac{\sqrt2}{2}`], [1, 3, R`\dfrac{\pi}{3}`, R`\dfrac12`, R`\dfrac{\sqrt3}{2}`], [1, 2, R`\dfrac{\pi}{2}`, "0", "1"], [2, 3, R`\dfrac{2\pi}{3}`, R`-\dfrac12`, R`\dfrac{\sqrt3}{2}`], [3, 4, R`\dfrac{3\pi}{4}`, R`-\dfrac{\sqrt2}{2}`, R`\dfrac{\sqrt2}{2}`], [5, 6, R`\dfrac{5\pi}{6}`, R`-\dfrac{\sqrt3}{2}`, R`\dfrac12`], [1, 1, R`\pi`, "-1", "0"], [-1, 3, R`-\dfrac{\pi}{3}`, R`\dfrac12`, R`-\dfrac{\sqrt3}{2}`], [-1, 6, R`-\dfrac{\pi}{6}`, R`\dfrac{\sqrt3}{2}`, R`-\dfrac12`], [-1, 4, R`-\dfrac{\pi}{4}`, R`\dfrac{\sqrt2}{2}`, R`-\dfrac{\sqrt2}{2}`]];
skill("trigo-valeurs", [P, T], "trigonometry", "Valeurs exactes de cos et sin", (r, d) => {
  const [n, q, tex, c, s] = r.pick(d === 1 ? ANGLES.slice(0, 5) : ANGLES), cos = r.next() < .5, v = Math[cos ? "cos" : "sin"](n * Math.PI / q);
  return { fig: ["angle", n * 180 / q, tex, [Math.cos(n * Math.PI / q), cos ? c : ""], [Math.sin(n * Math.PI / q), cos ? "" : s]], q: R`Donner la valeur exacte de $\${f}\left(${tex}\right)$.`.replace("\\${f}", cos ? "\\cos" : "\\sin"), type: "nombre", rep: Math.abs(v) < 1e-12 ? 0 : v, tex: cos ? c : s, aide: "Place l’angle sur le cercle : le cosinus est l’abscisse, le sinus l’ordonnée.", etapes: [R`Sur le cercle trigonométrique, le point associé à $${tex}$ a pour coordonnées $\left(${c}\,;\,${s}\right)$.`, R`La valeur cherchée est $${cos ? c : s}$.`], verif: () => { const read = t => { const m = t.replace(/\\dfrac\{([^}]*\d?)\}\{(\d)\}/, "($1)/$2").replace(/\\dfrac12/, "1/2").replace(/\\sqrt(\d)/, "sqrt($1)"); return E.compile(m)({ x: 0 }); }; return near(read(cos ? c : s), v, 1e-9); } };
});
skill("radians", [P, T], "trigonometry", "Passer des degrés aux radians", (r, d) => {
  const deg = r.pick([15, 18, 20, 30, 36, 40, 45, 60, 72, 75, 90, 105, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]) * (d === 3 && r.next() < .4 ? -1 : 1), [n, q] = reduce(deg, 180), tex = q === 1 ? k1(n) + R`\pi` : (n < 0 ? "-" : "") + R`\dfrac{${k1(Math.abs(n))}\pi}{${q}}`;
  if (r.next() < .4) return { q: R`Convertir $${tex}$ radians en degrés.`, type: "nombre", rep: deg, tex: deg + R`^\circ`, aide: R`$\pi$ radians correspondent à $180^\circ$ : remplace $\pi$ par $180$.`, etapes: [R`On remplace $\pi$ par $180$ : $${n < 0 ? "-" : ""}\dfrac{${Math.abs(n) === 1 ? "" : Math.abs(n) + R`\times`}180}{${q}}=${deg}^\circ$.`], pieges: [[-deg, "Vérifie le signe de l’angle."]], verif: () => near(n / q * 180, deg) };
  return { q: R`Convertir $${deg}^\circ$ en radians (valeur exacte, écris pi pour $\pi$).`, type: "nombre", rep: deg * Math.PI / 180, tex, aide: R`$180^\circ$ correspond à $\pi$ radians.`, etapes: [R`$${deg}\times\dfrac{\pi}{180}=${tex}$.`], verif: () => near(n / q * 180, deg) };
});
skill("produit-scalaire", [P, T], "pre-scalar", "Produit scalaire avec des coordonnées", (r, d) => {
  const u = [r.nz(-7, 7), r.nz(-7, 7)], v = [r.nz(-7, 7), r.nz(-7, 7)], s = u[0] * v[0] + u[1] * v[1];
  return { fig: ["vecteurs", u, v], q: R`Calculer $\vec u\cdot\vec v$ avec $\vec u${vec(...u)}$ et $\vec v${vec(...v)}$.`, type: "nombre", rep: s, tex: String(s), aide: R`$\vec u\cdot\vec v=xx'+yy'$.`, etapes: [R`$${u[0]}\times${par(v[0])}+${par(u[1])}\times${par(v[1])}=${s}$.`], pieges: [[u[0] * v[1] - u[1] * v[0], "C’est le déterminant, pas le produit scalaire."]].filter(([w]) => w !== s), verif: () => near(((u[0] + v[0]) ** 2 + (u[1] + v[1]) ** 2 - u[0] ** 2 - u[1] ** 2 - v[0] ** 2 - v[1] ** 2) / 2, s) };
});
skill("orthogonaux", P, "pre-scalar", "Rendre deux vecteurs orthogonaux", (r, d) => {
  const b = r.nz(-5, 5), m = r.nz(-6, 6), c = r.nz(-5, 5), a = -b * m; // a·1… : (a ; b·c) et (c ; m)
  return { fig: ["vecteurs", [a, b * c], [c, m], "Avec la valeur trouvée, les deux vecteurs forment un angle droit."], q: R`Pour quelle valeur de $m$ les vecteurs $\vec u${vec(a, b * c)}$ et $\vec v${vec(c, "m")}$ sont-ils orthogonaux ?`, type: "nombre", rep: m, tex: String(m), aide: "Leur produit scalaire doit être nul.", etapes: [R`$\vec u\cdot\vec v=${sum([[a * c, ""], [b * c, "m"]])}=0$.`, R`$m=${m}$.`], verif: () => a * c + b * c * m === 0 };
});
skill("al-kashi", P, "pre-scalar", "Utiliser la formule d’Al-Kashi", (r, d) => {
  if (d > 1) {
    const b = r.int(3, 12), c = r.until(() => r.int(3, 12), v => v !== b), ang = r.pick([25, 35, 40, 50, 55, 65, 70, 80, 100, 110, 130, 140]), carre = b * b + c * c - 2 * b * c * Math.cos(ang * Math.PI / 180), a = Math.sqrt(carre), a1 = Math.round(a * 10) / 10;
    return { fig: ["alkashi", c, b, ang, dec(a1)], q: R`Dans le triangle $ABC$, $AB=${b}$, $AC=${c}$ et $\widehat{BAC}=${ang}^\circ$. Calculer $BC$, arrondi au dixième.`, type: "nombre", arrondi: 1, rep: a, tex: dec(a1), aide: R`$BC^2=AB^2+AC^2-2\,AB\times AC\cos\widehat{BAC}$.`, etapes: [R`$BC^2=${b * b}+${c * c}-${2 * b * c}\cos${ang}^\circ\approx${dec(Math.round(carre * 100) / 100)}$.`, R`$BC\approx${dec(a1)}$.`], pieges: [[Math.sqrt(b * b + c * c), "Tu as oublié le terme en cosinus : Pythagore ne vaut que pour un angle droit."]].filter(([v]) => Math.abs(v - a) > .06), verif: () => { const x = c * Math.cos(ang * Math.PI / 180) - b, y = c * Math.sin(ang * Math.PI / 180); return near(Math.hypot(x, y), a); } };
  }
  const [b, c, a, ang] = r.pick([[3, 8, 7, 60], [5, 8, 7, 60], [7, 15, 13, 60], [8, 15, 13, 60], [5, 21, 19, 60], [16, 21, 19, 60], [3, 5, 7, 120], [7, 8, 13, 120], [5, 16, 19, 120], [7, 33, 37, 120]]);
  return { fig: ["alkashi", c, b, ang], q: R`Dans le triangle $ABC$, $AB=${b}$, $AC=${c}$ et $\widehat{BAC}=${ang}^\circ$. Calculer $BC$.`, type: "nombre", rep: a, tex: String(a), aide: R`$BC^2=AB^2+AC^2-2\,AB\times AC\cos\widehat{BAC}$.`, etapes: [R`$\cos${ang}^\circ=${ang === 60 ? R`\dfrac12` : R`-\dfrac12`}$, donc $BC^2=${b * b}+${c * c}${ang === 60 ? "-" : "+"}${b * c}=${a * a}$.`, R`$BC=${a}$.`], verif: () => near(b * b + c * c - 2 * b * c * Math.cos(ang * Math.PI / 180), a * a) };
});
skill("cercle", P, "pre-geometry", "Centre et rayon d’un cercle", (r, d) => {
  const a = r.nz(-6, 6), b = r.nz(-6, 6), k = r.int(1, 8), c = a * a + b * b - k * k;
  return { fig: ["cercle", a, b, k], q: R`Le cercle d’équation $x^2+y^2${pm(-2 * a)}x${pm(-2 * b)}y${c ? pm(c) : ""}=0$ a pour rayon :`, type: "nombre", rep: k, tex: String(k), aide: R`Fais apparaître $(x${pm(-a)})^2+(y${pm(-b)})^2$.`, etapes: [R`$(x${pm(-a)})^2-${a * a}+(y${pm(-b)})^2-${b * b}${c ? pm(c) : ""}=0$.`, R`$(x${pm(-a)})^2+(y${pm(-b)})^2=${k * k}$ : centre $(${a}\,;\,${b})$, rayon $${k}$.`], pieges: k > 1 ? [[k * k, "C’est le carré du rayon."]] : [], verif: () => { const x = a + k * .6, y = b + k * .8; return near(x * x + y * y - 2 * a * x - 2 * b * y + c, 0, 1e-9); } };
});
skill("droite-normale", P, "pre-geometry", "Droite de vecteur normal donné", (r, d) => {
  const n = [r.nz(-6, 6), r.nz(-6, 6)], A = [r.nz(-5, 5), r.nz(-5, 5)], c = -(n[0] * A[0] + n[1] * A[1]);
  return { q: R`La droite passant par $A(${A[0]}\,;\,${A[1]})$ et de vecteur normal $\vec n${vec(...n)}$ a pour équation $${sum([[n[0], "x"], [n[1], "y"]])}+c=0$. Que vaut $c$ ?`, type: "nombre", rep: c, tex: String(c), aide: R`Les coordonnées de $A$ vérifient l’équation.`, etapes: [R`$${n[0]}\times${par(A[0])}+${par(n[1])}\times${par(A[1])}+c=0$.`, R`$c=${c}$.`], pieges: c ? [[-c, "Erreur de signe : c est l’opposé du produit scalaire."]] : [], verif: () => n[0] * A[0] + n[1] * A[1] + c === 0 };
});
skill("proba-totales", [P, T], "pre-probability", "Probabilités totales", (r, d) => {
  const a = r.int(2, 8), b = r.int(1, 9), c = r.until(() => r.int(1, 9), v => v !== b), v = (a * b + (10 - a) * c) / 100;
  return { fig: ["arbre", "0." + a, "0." + b, "0." + c], q: R`On donne $P(A)=${dec(a / 10)}$, $P_A(B)=${dec(b / 10)}$ et $P_{\overline A}(B)=${dec(c / 10)}$. Calculer $P(B)$.`, type: "nombre", rep: v, tex: dec(v), aide: "Dans l’arbre, deux chemins mènent à B : additionne-les.", etapes: [R`$P(A\cap B)=${dec(a / 10)}\times${dec(b / 10)}=${dec(a * b / 100)}$ et $P(\overline A\cap B)=${dec(1 - a / 10)}\times${dec(c / 10)}=${dec((10 - a) * c / 100)}$.`, R`$P(B)=${dec(a * b / 100)}+${dec((10 - a) * c / 100)}=${dec(v)}$.`], pieges: [[(b + c) / 10, "Chaque probabilité conditionnelle doit être pondérée par sa branche."]].filter(([w]) => !near(w, v)), verif: () => near((a * 10 * b + (100 - a * 10) * c) / 1000, v) };
});
skill("proba-inverse", [P, T], "pre-probability", "Remonter l’arbre", (r, d) => {
  const a = r.int(2, 8), b = r.int(2, 9), c = r.int(1, 8), num = a * b, den = a * b + (10 - a) * c;
  return { fig: ["arbre", "0." + a, "0." + b, "0." + c], q: R`On donne $P(A)=${dec(a / 10)}$, $P_A(B)=${dec(b / 10)}$ et $P_{\overline A}(B)=${dec(c / 10)}$. Calculer $P_B(A)$ (fraction exacte).`, type: "nombre", rep: num / den, tex: F(num, den), aide: R`$P_B(A)=\dfrac{P(A\cap B)}{P(B)}$.`, etapes: [R`$P(A\cap B)=${dec(num / 100)}$ et $P(B)=${dec(num / 100)}+${dec((den - num) / 100)}=${dec(den / 100)}$.`, R`$P_B(A)=\dfrac{${dec(num / 100)}}{${dec(den / 100)}}=${F(num, den)}$.`], pieges: [[b / 10, "C’est P_A(B) : attention à ne pas échanger la condition."]].filter(([w]) => !near(w, num / den)), verif: () => near(num / den * den / 100, a / 10 * b / 10) };
});
skill("esperance", [P, T], "pre-probability", "Espérance d’un gain", (r, d) => {
  const g = [r.int(5, 20), r.int(1, 4), -r.int(1, 5)], p = r.pick([[1, 3, 6], [2, 3, 5], [1, 4, 5], [2, 2, 6], [1, 2, 7]]), e = g.reduce((s, x, i) => s + x * p[i], 0) / 10;
  return { q: R`Un jeu rapporte $${g[0]}$ € avec probabilité $${dec(p[0] / 10)}$, $${g[1]}$ € avec probabilité $${dec(p[1] / 10)}$ et fait perdre $${-g[2]}$ € avec probabilité $${dec(p[2] / 10)}$. Quelle est l’espérance du gain, en euros ?`, type: "nombre", rep: e, tex: dec(e), aide: "Multiplie chaque gain par sa probabilité, puis additionne. Une perte est un gain négatif.", etapes: [R`$E(G)=${g.map((x, i) => (i ? par(x) : x) + R`\times` + dec(p[i] / 10)).join("+")}=${dec(e)}$ €.`], pieges: [[(g[0] * p[0] + g[1] * p[1] - g[2] * p[2]) / 10, "La perte compte négativement."]], verif: () => { let s = 0; for (let i = 0; i < 10; i++) s += i < p[0] ? g[0] : i < p[0] + p[1] ? g[1] : g[2]; return near(s / 10, e); } };
});
})(typeof globalThis !== "undefined" ? globalThis : this);
