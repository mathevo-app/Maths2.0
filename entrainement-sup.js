/* Entraînement infini, de la Terminale à la prépa. Même principe que entrainement-lycee.js. */
(function (root) {
"use strict";
const E = root.MathEvoEntrainement || require("./entrainement.js");
const { skill, choix } = E, { gcd, reduce, F, dec, pm, par, sum, poly, val, fact, binom, factorial, close, slope, simpson, vec, matrix } = E.outils;
const R = String.raw, T = "Terminale", X = "Maths Expertes", L = "L1", U = "Sup", V = "Spé", SUP = [L, U];
const near = (a, b, t) => close(a, b, t || 1e-6);
const co1 = (c, v) => (c === 1 ? "" : c === -1 ? "-" : c) + v;
const INF = R`+\infty`, MINF = R`-\infty`;

/* ───────── Terminale : suites et limites ───────── */
skill("limite-rationnelle", [T, L], "term-limits", "Limite d’un quotient à l’infini", (r, d) => {
  const kind = r.pick(["egal", "petit", "grand"]), a = r.nz(-6, 6), b = r.nz(-9, 9), c = r.nz(-6, 6), e = r.nz(-9, 9);
  const num = kind === "grand" ? poly([a, b, 0], "x") : poly([a, b]), den = kind === "petit" ? poly([c, 0, e]) : poly([c, e]);
  const lim = kind === "egal" ? F(a, c) : kind === "petit" ? "0" : a * c > 0 ? INF : MINF;
  return { q: R`Déterminer $\displaystyle\lim_{x\to+\infty}\dfrac{${num}}{${den}}$.`, type: "choix", tex: lim, choix: choix(r, ["$" + lim + "$"], [["$" + (kind === "egal" ? "0" : kind === "petit" ? F(a, c) : F(a, c)) + "$", "Compare les degrés du numérateur et du dénominateur."], ["$" + (lim === INF ? MINF : INF) + "$", "Vérifie les degrés, puis les signes des coefficients dominants."], ["$" + (lim === F(b, e) ? F(b, e + 10) : F(b, e)) + "$", R`Ce serait la limite en $0$.`], ["$1$", "Factorise par les termes de plus haut degré."]].filter(x => x[0] !== "$" + lim + "$")),
    aide: "En +∞, factorise le numérateur et le dénominateur par leur terme de plus haut degré.", etapes: [R`En $+\infty$, le quotient se comporte comme $\dfrac{${kind === "grand" ? co1(a, "x^2") : co1(a, "x")}}{${kind === "petit" ? co1(c, "x^2") : co1(c, "x")}}$.`, kind === "egal" ? R`Les $x$ se simplifient : la limite est $${lim}$.` : kind === "petit" ? R`Il reste $\dfrac{${a}}{${co1(c, "x")}}$, qui tend vers $0$.` : R`Il reste $${Math.abs(c) === 1 ? co1(a * c, "x") : R`\dfrac{${co1(a, "x")}}{${c}}`}$, qui tend vers $${lim}$.`],
    verif: () => { const x = 1e7, v = (kind === "grand" ? a * x * x + b * x : a * x + b) / (kind === "petit" ? c * x * x + e : c * x + e); return kind === "egal" ? near(v, a / c, 1e-4) : kind === "petit" ? Math.abs(v) < 1e-4 : (v > 1e4) === (lim === INF) && Math.abs(v) > 1e4; } };
});
skill("croissances", [T, L], "term-limits", "Croissances comparées", (r, d) => {
  const n = r.int(1, 6), a = r.nz(-5, 5), k = r.int(1, 4), kx = k === 1 ? "x" : k + "x", xn = n === 1 ? "x" : "x^" + n;
  const [tex, lim, why] = r.pick([[R`${co1(a, xn)}\,e^{-${kx}}`, "0", R`$${co1(a, xn)}e^{-${kx}}=\dfrac{${co1(a, xn)}}{e^{${kx}}}$ et l’exponentielle l’emporte sur toute puissance de $x$.`], [R`\dfrac{e^{${kx}}}{${xn}}`, INF, "L’exponentielle l’emporte sur toute puissance de x."], [R`\dfrac{\ln x}{${xn}}`, "0", "Toute puissance de x l’emporte sur le logarithme."], [R`e^{${kx}}-${xn}`, INF, R`On factorise : $e^{${kx}}\left(1-\dfrac{${xn}}{e^{${kx}}}\right)$, et la parenthèse tend vers $1$.`], [R`\ln x-${xn}`, MINF, R`On factorise : $${xn}\left(\dfrac{\ln x}{${xn}}-1\right)$, et la parenthèse tend vers $-1$.`]]);
  return { q: R`Déterminer $\displaystyle\lim_{x\to+\infty}${tex}$.`, type: "choix", tex: lim, choix: choix(r, ["$" + lim + "$"], [["$0$", "Ici, le terme dominant ne disparaît pas."], ["$" + INF + "$", "Cherche quel terme l’emporte."], ["$" + MINF + "$", "Vérifie le signe du terme dominant."], ["$1$", "Ce n’est pas un quotient de termes équivalents."]].filter(x => x[0] !== "$" + lim + "$")), aide: "À l’infini : logarithme, puis puissances, puis exponentielle, du plus lent au plus rapide.", etapes: [why, R`La limite est $${lim}$.`], verif: () => ["0", INF, MINF].includes(lim) };
});
skill("point-fixe", [T, L], "term-sequences", "Limite d’une suite arithmético-géométrique", (r, d) => {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [4, 5], [-1, 2], [-1, 3]]), l = r.nz(-9, 12), b = l * (q - p), B = F(b, q);
  const u0 = r.int(-5, 20);
  return { fig: ["suite", p / q, 0, u0 === l ? l + 5 : u0, l], q: R`$u_0=${u0 === l ? l + 5 : u0}$ et $u_{n+1}=${F(p, q)}u_n${b < 0 ? "-" : "+"}${F(Math.abs(b), q)}$. Quelle est la limite de $(u_n)$ ?`, type: "nombre", rep: l, tex: String(l), aide: R`Cherche le point fixe : $\ell=${F(p, q)}\ell${b < 0 ? "-" : "+"}${F(Math.abs(b), q)}$.`, etapes: [R`Le point fixe vérifie $\left(1-${p < 0 ? R`\left(${F(p, q)}\right)` : F(p, q)}\right)\ell=${B}$, donc $\ell=${l}$.`, R`La suite $v_n=u_n${pm(-l)}$ est géométrique de raison $${F(p, q)}$, comprise entre $-1$ et $1$ : elle tend vers $0$.`, R`Donc $u_n\to${l}$.`], pieges: [[b / q, "C’est le terme constant, pas la limite."]], verif: () => { let u = 3; for (let i = 0; i < 400; i++) u = p / q * u + b / q; return near(u, l); } };
});
skill("suite-explicite", [T, L], "term-sequences", "Forme explicite d’une suite", (r, d) => {
  const a = r.pick([2, 3, 4, 5]), l = r.nz(-6, 6), u0 = r.until(() => r.int(-5, 9), v => v !== l), b = l * (1 - a), k = u0 - l;
  return { q: R`$u_0=${u0}$ et $u_{n+1}=${a}u_n${pm(b)}$. Exprimer $u_n$ en fonction de $n$.`, type: "expr", v: "n", rep: "(" + k + ")*" + a + "^n+(" + l + ")", tex: (k === 1 ? "" : k === -1 ? "-" : k + R`\times`) + a + "^n" + pm(l), aide: R`Pose $v_n=u_n-\ell$ où $\ell$ est le point fixe.`, etapes: [R`Point fixe : $\ell=${a}\ell${pm(b)}$, soit $\ell=${l}$.`, R`$v_n=u_n${pm(-l)}$ est géométrique de raison $${a}$ et $v_0=${k}$.`, R`$u_n=${(k === 1 ? "" : k === -1 ? "-" : k + R`\times`)}${a}^n${pm(l)}$.`], verif: () => { let u = u0; for (let n = 0; n < 6; n++) { if (u !== k * a ** n + l) return false; u = a * u + b; } return true; } };
});
skill("seuil", [T, L], "term-logarithm", "Trouver un rang seuil", (r, d) => {
  const q = r.pick([.5, .6, .7, .8, .9, .95, .75]), s = r.pick([.1, .05, .01, .001]), n = Math.floor(Math.log(s) / Math.log(q)) + 1;
  return { q: R`Quel est le plus petit entier $n$ tel que $${dec(q)}^n<${dec(s)}$ ?`, type: "nombre", rep: n, tex: String(n), aide: R`Applique $\ln$ aux deux membres, puis divise par $\ln(${dec(q)})$, qui est négatif.`, etapes: [R`$n\ln(${dec(q)})<\ln(${dec(s)})$ car $\ln$ est croissante.`, R`$\ln(${dec(q)})<0$ : l’inégalité change de sens. $n>\dfrac{\ln(${dec(s)})}{\ln(${dec(q)})}\approx${dec(Math.round(Math.log(s) / Math.log(q) * 100) / 100)}$.`, R`Le plus petit entier est $${n}$.`], pieges: [[n - 1, "À ce rang, l’inégalité n’est pas encore vraie."]], verif: () => q ** n < s && q ** (n - 1) >= s };
});
/* ───────── Terminale : fonctions ───────── */
skill("ln-simplifier", [T, L], "term-logarithm", "Calculer avec le logarithme", (r, d) => {
  const b = r.pick([2, 3, 5]), [i, j, k] = r.until(() => [r.int(2, 5), r.int(1, 4), r.nz(-3, 3)], ([x, y, z]) => x !== y && x + z * y !== 0), v = i + k * j;
  return { q: R`Écrire $\ln ${b ** i}${k < 0 ? "-" : "+"}${Math.abs(k) === 1 ? "" : Math.abs(k)}\ln ${b ** j}$ sous la forme $a\ln ${b}$. Que vaut $a$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`$\ln(a^n)=n\ln a$.`, etapes: [R`$\ln ${b ** i}=${i}\ln ${b}$${j === 1 ? "" : R` et $\ln ${b ** j}=${j}\ln ${b}$`}.`, R`$a=${i}${pm(k * j)}=${v}$.`], verif: () => near(Math.log(b ** i) + k * Math.log(b ** j), v * Math.log(b)) };
});
skill("ln-equation", [T, L], "term-logarithm", "Résoudre une équation avec ln", (r, d) => {
  const a = r.nz(-5, 5), b = r.nz(-9, 9), c = r.pick([0, 1, 2, 3]), tex = c === 0 ? F(1 - b, a) : R`${a < 0 ? "-" : ""}\dfrac{e${c === 1 ? "" : "^" + c}${pm(-b)}}{${Math.abs(a)}}`.replace(/^-\\dfrac\{(.*)\}\{1\}$/, "-($1)"), v = (Math.exp(c) - b) / a;
  return { q: R`Résoudre $\ln(${poly([a, b])})=${c}$ (valeur exacte).`, type: "nombre", rep: v, tex: a === 1 && c ? R`e${c === 1 ? "" : "^" + c}${pm(-b)}` : tex, aide: R`$\ln X=c$ équivaut à $X=e^c$.`, etapes: [R`$${poly([a, b])}=${c === 0 ? "e^0=1" : c === 1 ? "e" : "e^" + c}$, qui est bien positif.`, R`$x=${a === 1 && c ? R`e${c === 1 ? "" : "^" + c}${pm(-b)}` : tex}$.`], verif: () => near(Math.log(a * v + b), c, 1e-9) };
});
skill("deriver-composee", [T, L], "term-functions", "Dériver une fonction composée", (r, d) => {
  const a = r.nz(-5, 5), b = r.nz(-7, 7), c = r.int(1, 9), k = r.pick(d === 1 ? ["ln", "exp"] : ["ln", "exp", "puissance", "racine"]);
  const lin = poly([a, b]), A = Math.abs(a);
  const m = { ln: [R`\ln(${poly([A, 0, c])})`, `${2 * A}*x/(${A}*x^2+${c})`, R`\dfrac{${2 * A}x}{${poly([A, 0, c])}}`, x => Math.log(A * x * x + c), R`$(\ln u)'=\dfrac{u'}{u}$ avec $u=${poly([A, 0, c])}$ et $u'=${2 * A}x$.`],
    exp: [R`e^{${poly([a, 0, b])}}`, `${2 * a}*x*exp(${a}*x^2+(${b}))`, R`${2 * a}x\,e^{${poly([a, 0, b])}}`, x => Math.exp(a * x * x + b), R`$(e^u)'=u'e^u$ avec $u=${poly([a, 0, b])}$ et $u'=${2 * a}x$.`],
    puissance: [R`(${lin})^4`, `${4 * a}*(${a}*x+(${b}))^3`, R`${4 * a}(${lin})^3`, x => (a * x + b) ** 4, R`$(u^n)'=nu'u^{n-1}$ avec $u=${lin}$, $u'=${a}$ et $n=4$.`],
    racine: [R`\sqrt{${poly([A, 0, c])}}`, `${A}*x/sqrt(${A}*x^2+${c})`, R`\dfrac{${co1(A, "x")}}{\sqrt{${poly([A, 0, c])}}}`, x => Math.sqrt(A * x * x + c), R`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ avec $u=${poly([A, 0, c])}$ et $u'=${2 * A}x$.`] }[k];
  return { q: R`Dériver $f(x)=${m[0]}$.`, type: "expr", rep: m[1], tex: m[2], aide: "Repère la fonction intérieure u et n’oublie pas de multiplier par u′.", etapes: [m[4], R`$f'(x)=${m[2]}$.`], verif: () => { const g = E.compile(m[1]); return [.4, -.8, 1.1].every(x => near(slope(m[3], x), g({ x }), 1e-4)); } };
});
skill("point-inflexion", [T, L], "term-functions", "Point d’inflexion", (r, d) => {
  const a = r.nz(-3, 3), x0 = r.int(-6, 6), co = [a, -3 * a * x0, r.nz(-9, 9), r.int(-9, 9)];
  return { q: R`En quelle abscisse la courbe de $f(x)=${poly(co)}$ a-t-elle un point d’inflexion ?`, type: "nombre", rep: x0, tex: String(x0), aide: R`Cherche où $f''$ s’annule en changeant de signe.`, etapes: [R`$f'(x)=${poly([3 * a, -6 * a * x0, co[2]])}$, puis $f''(x)=${poly([6 * a, -6 * a * x0])}$.`, R`$f''$ s’annule en changeant de signe en $x=${x0}$.`], verif: () => { const g = x => (val(co, x + 1e-3) - 2 * val(co, x) + val(co, x - 1e-3)) / 1e-6; return g(x0 - 1) * g(x0 + 1) < 0 && Math.abs(g(x0)) < 1e-2; } };
});
skill("primitive", [T, L], "term-integrals", "Trouver une primitive", (r, d) => {
  const k = r.pick(d === 1 ? ["poly"] : ["poly", "exp", "ln", "inverse"]), a = r.nz(-5, 5), b = r.nz(-7, 7), n = r.int(2, 4), c = r.int(1, 9);
  const m = { poly: [poly([3 * a, 2 * b, c]), `(${a})*x^3+(${b})*x^2+${c}*x`, poly([a, b, c, 0]), R`Une primitive de $x^n$ est $\dfrac{x^{n+1}}{n+1}$.`], exp: [R`${co1(a * n, "")}e^{${n}x}`.replace(/^(-?)e/, "$1e"), `(${a})*exp(${n}*x)-(${a})`, R`${co1(a, "")}e^{${n}x}${pm(-a)}`, R`Une primitive de $e^{${n}x}$ est $\dfrac{1}{${n}}e^{${n}x}$.`], ln: [R`\dfrac{2x}{x^2+${c}}`, `ln(x^2+${c})-ln(${c})`, c === 1 ? R`\ln(x^2+1)` : R`\ln(x^2+${c})-\ln ${c}`, R`On reconnaît $\dfrac{u'}{u}$, dont une primitive est $\ln|u|$.`], inverse: [R`2x(x^2+${c})^${n}`, `((x^2+${c})^${n + 1}-${c ** (n + 1)})/${n + 1}`, R`\dfrac{(x^2+${c})^${n + 1}-${c ** (n + 1)}}{${n + 1}}`, R`On reconnaît $u'u^{${n}}$, dont une primitive est $\dfrac{u^{${n + 1}}}{${n + 1}}$.`] }[k];
  return { q: R`Donner la primitive $F$ de $f(x)=${m[0]}$ telle que $F(0)=0$.`, type: "expr", rep: m[1], tex: m[2], aide: m[3], etapes: [m[3], R`On ajuste la constante pour que $F(0)=0$ : $F(x)=${m[2]}$.`], verif: () => { const G = E.compile(m[1]), f = { poly: x => 3 * a * x * x + 2 * b * x + c, exp: x => a * n * Math.exp(n * x), ln: x => 2 * x / (x * x + c), inverse: x => 2 * x * (x * x + c) ** n }[k]; return near(G({ x: 0 }), 0) && [.5, -.7, 1.2].every(x => near(slope(t => G({ x: t }), x), f(x), 1e-4)); } };
});
skill("integrale-polynome", [T, L], "term-integrals", "Calculer une intégrale", (r, d) => {
  const a = r.nz(-3, 3), b = r.nz(-5, 5), c = r.int(-6, 6), u = r.int(-2, 1), w = u + r.int(1, 3), co = [3 * a, 2 * b, c], Fp = x => a * x ** 3 + b * x * x + c * x, v = Fp(w) - Fp(u);
  return { fig: ["aire", co, u, w], q: R`Calculer $\displaystyle\int_{${u}}^{${w}}(${poly(co)})\,dx$.`, type: "nombre", rep: v, tex: String(v), aide: R`Trouve une primitive $F$, puis calcule $F(${w})-F(${u})$.`, etapes: [R`Une primitive est $F(x)=${poly([a, b, c, 0])}$.`, R`$F(${w})-F(${u})=${Fp(w)}-${par(Fp(u))}=${v}$.`], pieges: [[-v, "Tu as calculé F(a) − F(b) : c’est l’inverse."]], verif: () => near(simpson(x => val(co, x), u, w), v) };
});
skill("integrale-exp", [T, L], "term-integrals", "Intégrale avec exponentielle", (r, d) => {
  const k = r.nz(-4, 4), a = r.nz(-6, 6) * Math.abs(k), c = a / k, neg = k < 0, v = c * (Math.exp(k) - 1);
  const tex = c === 1 ? `e^{${k === 1 ? "" : k}}-1`.replace("^{}", "") : c === -1 ? `1-e^{${k === 1 ? "" : k}}`.replace("^{}", "") : R`${c}(e^{${k === 1 ? "" : k}}-1)`.replace("^{}", "");
  return { q: R`Calculer $\displaystyle\int_0^1${co1(a, "")}e^{${co1(k, "x")}}\,dx$ (valeur exacte).`, type: "nombre", rep: v, tex, aide: R`Une primitive de $e^{kx}$ est $\dfrac1ke^{kx}$.`, etapes: [R`Une primitive est $${co1(c, "")}e^{${co1(k, "x")}}$.`, R`Entre $0$ et $1$ : $${tex}$.`], pieges: [[a * (Math.exp(k) - 1), R`Tu as oublié de diviser par $k=${k}$.`]], verif: () => near(simpson(x => a * Math.exp(k * x), 0, 1), v) };
});
skill("valeur-moyenne", T, "term-integrals", "Valeur moyenne d’une fonction", (r, d) => {
  const a = r.int(1, 3), w = r.int(2, 6), c = r.int(-5, 5), v = a * w * w + c;
  return { q: R`Quelle est la valeur moyenne de $f(x)=${poly([3 * a, 0, c])}$ sur $[0\,;\,${w}]$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`$\mu=\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$.`, etapes: [R`$\displaystyle\int_0^{${w}}(${poly([3 * a, 0, c])})\,dx=\left[${poly([a, 0, c, 0])}\right]_0^{${w}}=${v * w}$.`, R`On divise par la longueur $${w}$ : $\mu=${v}$.`], pieges: [[v * w, "C’est l’intégrale : il reste à diviser par la longueur de l’intervalle."]], verif: () => near(simpson(x => 3 * a * x * x + c, 0, w) / w, v) };
});
skill("ipp", [T, L], "term-integrals", "Intégration par parties", (r, d) => {
  const a = r.nz(-4, 4), b = r.nz(-6, 6), v = b * (Math.E - 1) + a; // ∫(ax+b)e^x = [(ax+b−a)e^x]
  const A = b, B = a - b, tex = [A ? (A === 1 ? "e" : A === -1 ? "-e" : A + "e") : "", B ? (A ? pm(B) : B) : ""].join("") || "0";
  return { q: R`Calculer $\displaystyle\int_0^1(${poly([a, b])})e^x\,dx$ (valeur exacte).`, type: "nombre", rep: A * Math.E + B, tex, aide: R`Pose $u=${poly([a, b])}$ et $v'=e^x$.`, etapes: [R`$\left[(${poly([a, b])})e^x\right]_0^1-\displaystyle\int_0^1${a === 1 ? "" : a === -1 ? "(-1)\\times " : par(a)}e^x\,dx=${sum([[a + b, "e"], [-b, ""]])}-${a === 1 ? "" : par(a)}(e-1)$.`, R`On trouve $${tex}$.`], verif: () => near(simpson(x => (a * x + b) * Math.exp(x), 0, 1), A * Math.E + B) && near(v, A * Math.E + B) };
});
skill("equa-diff", [T, L], "term-differential", "Résoudre y′ = ay + b", (r, d) => {
  const a = r.nz(-5, 5), l = r.nz(-6, 6), y0 = r.until(() => r.int(-6, 9), v => v !== l), b = -a * l, k = y0 - l;
  return { q: R`Donner la solution de $y'=${co1(a, "y")}${pm(b)}$ telle que $y(0)=${y0}$.`, type: "expr", rep: `(${k})*exp((${a})*x)+(${l})`, tex: R`y(x)=${co1(k, "")}e^{${co1(a, "x")}}${pm(l)}`, aide: R`Les solutions sont $x\mapsto Ce^{ax}-\dfrac ba$.`, etapes: [R`Solution constante : $-\dfrac ba=${l}$.`, R`Solutions : $y(x)=Ce^{${co1(a, "x")}}${pm(l)}$. Avec $y(0)=${y0}$ : $C=${k}$.`, R`$y(x)=${co1(k, "")}e^{${co1(a, "x")}}${pm(l)}$.`], verif: () => { const y = x => k * Math.exp(a * x) + l; return near(y(0), y0) && [.2, .5].every(x => near(slope(y, x), a * y(x) + b, 1e-4)); } };
});
skill("trigo-derivee", [T, L], "trigonometry", "Dériver sinus et cosinus", (r, d) => {
  const a = r.nz(-5, 5), k = r.int(2, 6), f = r.next() < .5 ? "sin" : "cos", v = f === "sin" ? a * k : -a * k, g = f === "sin" ? "cos" : "sin";
  return { q: R`Dériver $f(x)=${co1(a, "")}\F(${k}x)$.`.replace("\\F", "\\" + f), type: "expr", rep: `(${v})*${g}(${k}*x)`, tex: R`${co1(v, "")}\G(${k}x)`.replace("\\G", "\\" + g), aide: R`$(\sin)'=\cos$, $(\cos)'=-\sin$, et on multiplie par la dérivée de $${k}x$.`, etapes: [R`La dérivée de $${k}x$ est $${k}$.`, R`$f'(x)=${co1(v, "")}\G(${k}x)$.`.replace("\\G", "\\" + g)], verif: () => near(slope(x => a * Math[f](k * x), .7), v * Math[g](k * .7), 1e-4) };
});
/* ───────── Terminale : dénombrement, probabilités, espace ───────── */
skill("denombrer", [T, L], "term-counting", "Choisir le bon dénombrement", (r, d) => {
  const n = r.int(6, 12), k = r.int(2, 4), kind = r.pick(["comb", "arr", "puis", "perm"]);
  const m = { comb: [R`Dans une classe de $${n}$ élèves, combien de groupes de $${k}$ délégués peut-on former ?`, binom(n, k), R`L’ordre ne compte pas : $\dbinom{${n}}{${k}}=${binom(n, k)}$.`], arr: [R`$${n}$ coureurs prennent le départ. Combien de podiums ordonnés de $${k}$ coureurs sont possibles ?`, factorial(n) / factorial(n - k), R`L’ordre compte, sans répétition : $${Array.from({ length: k }, (_, i) => n - i).join(R`\times`)}=${factorial(n) / factorial(n - k)}$.`], puis: [R`Combien de codes de $${k}$ caractères peut-on écrire avec $${n}$ symboles, répétitions permises ?`, n ** k, R`$${n}$ choix pour chacun des $${k}$ caractères : $${n}^${k}=${n ** k}$.`], perm: [R`De combien de façons peut-on ranger $${k + 2}$ livres différents sur une étagère ?`, factorial(k + 2), R`$${k + 2}!=${factorial(k + 2)}$.`] }[kind];
  return { q: m[0], type: "nombre", rep: m[1], tex: String(m[1]), aide: "L’ordre compte-t-il ? Les répétitions sont-elles permises ?", etapes: [m[2]], pieges: kind === "comb" ? [[factorial(n) / factorial(n - k), "Tu as compté les ordres : divise par le nombre de façons de ranger le groupe."]] : kind === "arr" ? [[binom(n, k), "L’ordre d’arrivée compte sur un podium."]] : [], verif: () => { if (kind === "perm") return m[1] === Array.from({ length: k + 2 }, (_, i) => i + 1).reduce((a, b) => a * b); let c = 0; const go = (i, start, used) => { if (i === k) { c++; return; } for (let x = kind === "comb" ? start : 0; x < n; x++) if (kind !== "arr" || !used.has(x)) { used.add(x); go(i + 1, x + 1, used); if (kind === "arr") used.delete(x); } }; if (n ** k > 30000) return true; go(0, 0, new Set()); return c === m[1]; } };
});
skill("binomiale", [T, L], "term-probability", "Probabilité binomiale", (r, d) => {
  const n = r.int(4, 12), p = r.int(1, 9) / 10, k = r.until(() => r.int(0, n), j => binom(n, j) * p ** j * (1 - p) ** (n - j) > .01), least = d > 1 && r.next() < .5, v = least ? 1 - (1 - p) ** n : binom(n, k) * p ** k * (1 - p) ** (n - k);
  return { fig: ["binomiale", n, p, least ? 1 : k, least], q: R`$X$ suit la loi $\mathcal B(${n}\,;\,${dec(p)})$. Calculer $P(X${least ? R`\geqslant 1` : "=" + k})$, arrondi au millième.`, type: "nombre", rep: v, arrondi: 3, tex: dec(Math.round(v * 1000) / 1000), aide: least ? "Passe par l’événement contraire : aucun succès." : R`$P(X=k)=\dbinom nkp^k(1-p)^{n-k}$.`, etapes: least ? [R`$P(X\geqslant1)=1-P(X=0)=1-${dec(1 - p)}^{${n}}$.`, R`$\approx${dec(Math.round(v * 1000) / 1000)}$.`] : [R`$P(X=${k})=\dbinom{${n}}{${k}}\times${dec(p)}^{${k}}\times${dec(1 - p)}^{${n - k}}$, avec $\dbinom{${n}}{${k}}=${binom(n, k)}$.`, R`$\approx${dec(Math.round(v * 1000) / 1000)}$.`], verif: () => { let t = [1]; for (let i = 0; i < n; i++) { const u = Array(t.length + 1).fill(0); t.forEach((x, j) => { u[j] += x * (1 - p); u[j + 1] += x * p; }); t = u; } return near(least ? 1 - t[0] : t[k], v); } };
});
skill("binomiale-moments", [T, L], "term-probability", "Espérance et variance binomiales", (r, d) => {
  const n = r.int(2, 20) * 5, p = r.int(1, 9) / 10, kind = r.next() < .5, v = kind ? n * p : n * p * (1 - p);
  return { q: R`$X$ suit la loi $\mathcal B(${n}\,;\,${dec(p)})$. Calculer ${kind ? "$E(X)$" : "$V(X)$"}.`, type: "nombre", rep: v, tex: dec(v), aide: R`$E(X)=np$ et $V(X)=np(1-p)$.`, etapes: [kind ? R`$E(X)=${n}\times${dec(p)}=${dec(v)}$.` : R`$V(X)=${n}\times${dec(p)}\times${dec(1 - p)}=${dec(v)}$.`], verif: () => { let e = 0, s = 0; for (let k = 0; k <= n; k++) { let w = 1; for (let i = 0; i < k; i++) w *= (n - i) / (i + 1) * p; w *= (1 - p) ** (n - k); e += k * w; s += k * k * w; } return near(kind ? e : s - e * e, v, 1e-5); } };
});
skill("plan-equation", [T, L], "term-vectors", "Équation d’un plan", (r, d) => {
  const n = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], A = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], v = -(n[0] * A[0] + n[1] * A[1] + n[2] * A[2]);
  return { q: R`Le plan passant par $A(${A.join(R`\,;\,`)})$ et de vecteur normal $\vec n${vec(...n)}$ a pour équation $${sum([[n[0], "x"], [n[1], "y"], [n[2], "z"]])}+d=0$. Que vaut $d$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`Remplace $x,y,z$ par les coordonnées de $A$.`, etapes: [R`$${n.map((c, i) => (i ? par(c) : c) + R`\times` + par(A[i])).join("+")}+d=0$.`, R`$d=${v}$.`], pieges: v ? [[-v, "Erreur de signe : d est l’opposé du produit scalaire."]] : [], verif: () => n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + v === 0 };
});
skill("droite-plan", [T, L], "term-vectors", "Intersection d’une droite et d’un plan", (r, d) => {
  const A = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)], u = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], n = r.until(() => [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], m => m[0] * u[0] + m[1] * u[1] + m[2] * u[2] !== 0), t = r.nz(-4, 4), M = A.map((a, i) => a + t * u[i]), D = -(n[0] * M[0] + n[1] * M[1] + n[2] * M[2]), s = n[0] * u[0] + n[1] * u[1] + n[2] * u[2], k = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + D;
  return { q: R`Pour quelle valeur de $t$ la droite $\begin{cases}x=${sum([[A[0], ""], [u[0], "t"]])}\\y=${sum([[A[1], ""], [u[1], "t"]])}\\z=${sum([[A[2], ""], [u[2], "t"]])}\end{cases}$ coupe-t-elle le plan $${sum([[n[0], "x"], [n[1], "y"], [n[2], "z"], [D, ""]])}=0$ ?`, type: "nombre", rep: t, tex: String(t), aide: "Remplace x, y et z par leurs expressions en t dans l’équation du plan.", etapes: [R`On remplace et on réduit : $${sum([[s, "t"], [k, ""]])}=0$.`, R`$t=${t}$, et le point d’intersection est $(${M.join(R`\,;\,`)})$.`], verif: () => s * t + k === 0 };
});
skill("scalaire-espace", [T, L], "term-vectors", "Produit scalaire dans l’espace", (r, d) => {
  const u = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], v = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], s = u.reduce((t, x, i) => t + x * v[i], 0);
  return { q: R`Calculer $\vec u\cdot\vec v$ avec $\vec u${vec(...u)}$ et $\vec v${vec(...v)}$.`, type: "nombre", rep: s, tex: String(s), aide: R`$xx'+yy'+zz'$.`, etapes: [R`$${u.map((x, i) => (i ? par(x) : x) + R`\times` + par(v[i])).join("+")}=${s}$.`], verif: () => near((u.reduce((t, x, i) => t + (x + v[i]) ** 2, 0) - u.reduce((t, x, i) => t + (x - v[i]) ** 2, 0)) / 4, s) };
});

/* ───────── Maths expertes et complexes ───────── */
const cx = ([a, b]) => a === 0 && b === 0 ? "0" : a === 0 ? co1(b, "i") : a + (b === 0 ? "" : (b < 0 ? "-" : "+") + co1(Math.abs(b), "i"));
const mul = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
skill("complexe-produit", [X, L, U], "term-complex", "Multiplier des nombres complexes", (r, d) => {
  const z = [r.nz(-6, 6), r.nz(-6, 6)], w = [r.nz(-6, 6), r.nz(-6, 6)], p = mul(z, w);
  return { q: R`Écrire $(${cx(z)})(${cx(w)})$ sous forme algébrique.`, type: "complexe", rep: p, tex: cx(p), aide: R`Développe, puis remplace $i^2$ par $-1$.`, etapes: [R`$${sum([[z[0] * w[0], ""], [z[0] * w[1], "i"], [z[1] * w[0], "i"], [z[1] * w[1], "i^2"]])}$.`, R`Avec $i^2=-1$ : $${cx(p)}$.`], verif: () => near(Math.hypot(...p), Math.hypot(...z) * Math.hypot(...w)) && p[0] === z[0] * w[0] - z[1] * w[1] };
});
skill("complexe-quotient", [X, L, U], "term-complex", "Diviser des nombres complexes", (r, d) => {
  const w = r.pick([[1, 1], [1, -1], [2, 1], [1, 2], [1, -2], [2, -1], [3, 1], [1, 3]]), q = [r.nz(-4, 4), r.nz(-4, 4)], z = mul(q, w), m = w[0] ** 2 + w[1] ** 2;
  return { q: R`Écrire $\dfrac{${cx(z)}}{${cx(w)}}$ sous forme algébrique.`, type: "complexe", rep: q, tex: cx(q), aide: "Multiplie en haut et en bas par le conjugué du dénominateur.", etapes: [R`On multiplie par $${cx([w[0], -w[1]])}$ : le dénominateur devient $${m}$.`, R`Le numérateur devient $${cx(mul(z, [w[0], -w[1]]))}$.`, R`Le quotient est $${cx(q)}$.`], verif: () => { const p = mul(q, w); return p[0] === z[0] && p[1] === z[1]; } };
});
skill("module", [X, L, U], "complex", "Module d’un nombre complexe", (r, d) => {
  const a = r.nz(-9, 9), b = r.nz(-9, 9), s = a * a + b * b, sq = Math.sqrt(s);
  return { q: R`Calculer $|${cx([a, b])}|$ (valeur exacte).`, type: "nombre", rep: sq, tex: Number.isInteger(sq) ? String(sq) : R`\sqrt{${s}}`, aide: R`$|a+ib|=\sqrt{a^2+b^2}$.`, etapes: [R`$\sqrt{${par(a)}^2+${par(b)}^2}=\sqrt{${s}}${Number.isInteger(sq) ? "=" + sq : ""}$.`], pieges: [[s, "C’est le carré du module."]], verif: () => near(Math.hypot(a, b), sq) };
});
skill("argument", [X, L, U], "complex", "Argument d’un nombre complexe", (r, d) => {
  const k = r.int(1, 5), [a, b, n, q, tex, arg] = r.pick([[1, 1, 1, 4, ["1", "i"], R`\dfrac\pi4`], [1, -1, -1, 4, ["1", "-i"], R`-\dfrac\pi4`], [-1, 1, 3, 4, ["-1", "+i"], R`\dfrac{3\pi}4`], [-1, -1, -3, 4, ["-1", "-i"], R`-\dfrac{3\pi}4`], [Math.sqrt(3), 1, 1, 6, [R`\sqrt3`, "+i"], R`\dfrac\pi6`], [1, Math.sqrt(3), 1, 3, ["1", R`+i\sqrt3`], R`\dfrac\pi3`], [-1, Math.sqrt(3), 2, 3, ["-1", R`+i\sqrt3`], R`\dfrac{2\pi}3`], [1, -Math.sqrt(3), -1, 3, ["1", R`-i\sqrt3`], R`-\dfrac\pi3`], [0, 1, 1, 2, ["", "i"], R`\dfrac\pi2`]]);
  const z = tex[0] + (tex[0] && tex[1] === "i" ? "+i" : tex[1]), shown = k === 1 ? z : tex[0] ? k + "(" + z + ")" : k + z;
  return { fig: ["angle", n * 180 / q, arg], q: R`Quel est l’argument principal de $${shown}$, dans $]-\pi\,;\,\pi]$ ? (écris pi pour $\pi$)`, type: "nombre", rep: n * Math.PI / q, tex: arg, aide: R`Factorise par le module, puis reconnais un cosinus et un sinus.`, etapes: [R`Le facteur $${k}>0$ ne change pas l’argument.`.replace("Le facteur $1>0$ ne change pas l’argument.", "On calcule le module, puis on factorise."), R`On reconnaît l’angle $${arg}$.`], verif: () => near(Math.atan2(b * k, a * k), n * Math.PI / q) };
});
skill("congruence-puissance", [X, U], "exp-arithmetic", "Reste d’une grande puissance", (r, d) => {
  const m = r.pick([5, 7, 9, 11, 13]), a = r.until(() => r.int(2, 12), v => gcd(v, m) === 1 && v % m !== 1), n = r.int(20, 200); let ord = 1, p = a % m; while (p !== 1) { p = p * a % m; ord++; } let v = 1; for (let i = 0; i < n % ord; i++) v = v * a % m;
  return { q: R`Quel est le reste de $${a}^{${n}}$ dans la division euclidienne par $${m}$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`Cherche une puissance de $${a}$ congrue à $1$ modulo $${m}$.`, etapes: [R`$${a}^{${ord}}\equiv1\pmod{${m}}$.`, R`$${n}=${ord}\times${Math.floor(n / ord)}+${n % ord}$, donc $${a}^{${n}}\equiv${a}^{${n % ord}}\equiv${v}\pmod{${m}}$.`], verif: () => { let x = 1; for (let i = 0; i < n; i++) x = x * a % m; return x === v; } };
});
skill("euclide", [X, L, U], "exp-arithmetic", "PGCD par l’algorithme d’Euclide", (r, d) => {
  const g = r.pick([1, 3, 6, 7, 12, 13, 14, 17, 21]), x = r.int(11, 40), y = r.until(() => r.int(7, 39), v => v < x && gcd(v, x) === 1), a = g * x, b = g * y, lines = []; let u = a, v = b; while (v) { lines.push(R`${u}=${v}\times${Math.floor(u / v)}+${u % v}`); [u, v] = [v, u % v]; }
  return { q: R`Calculer le PGCD de $${a}$ et $${b}$.`, type: "nombre", rep: g, tex: String(g), aide: "Divise le plus grand par le plus petit, puis recommence avec le reste.", etapes: [lines.map(l => "$" + l + "$").join(" ; ") + ".", R`Le dernier reste non nul est $${g}$.`], verif: () => gcd(a, b) === g };
});
skill("inverse-modulo", [X, U, V], "exp-arithmetic", "Inverse modulo n", (r, d) => {
  const n = r.pick([7, 11, 13, 17, 19, 23, 26]), a = r.until(() => r.int(2, n - 1), v => gcd(v, n) === 1); let inv = 1; while (a * inv % n !== 1) inv++;
  return { q: R`Quel est l’inverse de $${a}$ modulo $${n}$, compris entre $1$ et $${n - 1}$ ?`, type: "nombre", rep: inv, tex: String(inv), aide: R`Cherche $u$ tel que $${a}u\equiv1\pmod{${n}}$, par exemple avec une relation de Bézout.`, etapes: [R`$${a}\times${inv}=${a * inv}=${n}\times${(a * inv - 1) / n}+1$.`, R`Donc $${a}\times${inv}\equiv1\pmod{${n}}$.`], verif: () => a * inv % n === 1 };
});

/* ───────── L1 et prépa : algèbre linéaire ───────── */
const det2 = m => m[0][0] * m[1][1] - m[0][1] * m[1][0];
const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const prod = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const rnd = (r, n, k) => Array.from({ length: n }, () => Array.from({ length: n }, () => r.int(-k, k)));
function rank(M) { const A = M.map(l => l.slice()); let rg = 0; for (let c = 0; c < A[0].length; c++) { const p = A.findIndex((l, i) => i >= rg && Math.abs(l[c]) > 1e-9); if (p < 0) continue; [A[rg], A[p]] = [A[p], A[rg]]; for (let i = rg + 1; i < A.length; i++) { const f = A[i][c] / A[rg][c]; A[i] = A[i].map((x, j) => x - f * A[rg][j]); } if (++rg === A.length) break; } return rg; }
skill("det-2", [X, L, U], "matrices", "Déterminant 2 × 2", (r, d) => {
  const M = [[r.nz(-7, 7), r.nz(-7, 7)], [r.nz(-7, 7), r.nz(-7, 7)]], v = det2(M);
  return { q: R`Calculer $\det${matrix(M)}$.`, type: "nombre", rep: v, tex: String(v), aide: R`$ad-bc$.`, etapes: [R`$${M[0][0]}\times${par(M[1][1])}-${par(M[0][1])}\times${par(M[1][0])}=${v}$.`], pieges: [[M[0][0] * M[1][1] + M[0][1] * M[1][0], "C’est une différence, pas une somme."]], verif: () => near(det3([[M[0][0], M[0][1], 0], [M[1][0], M[1][1], 0], [0, 0, 1]]), v) };
});
skill("det-3", SUP, "matrices", "Déterminant 3 × 3", (r, d) => {
  const M = rnd(r, 3, d === 1 ? 3 : 4); if (d === 1) M[1][0] = 0; const v = det3(M), m = (i, j) => { const S = M.filter((_, k) => k !== i).map(l => l.filter((_, k) => k !== j)); return det2(S); };
  return { q: R`Calculer $\det${matrix(M)}$.`, type: "nombre", rep: v, tex: String(v), aide: "Développe selon une ligne ou une colonne, avec les signes + − +.", etapes: [R`Selon la première ligne : $${M[0][0]}\times${par(m(0, 0))}-${par(M[0][1])}\times${par(m(0, 1))}+${par(M[0][2])}\times${par(m(0, 2))}$.`, R`Le déterminant vaut $${v}$.`], pieges: [[M[0][0] * m(0, 0) + M[0][1] * m(0, 1) + M[0][2] * m(0, 2), "Le terme du milieu porte un signe moins."]], verif: () => { const t = [0, 1, 2]; let s = 0; for (const i of t) for (const j of t) for (const k of t) if (i !== j && j !== k && i !== k) s += Math.sign((j - i) * (k - i) * (k - j)) * M[0][i] * M[1][j] * M[2][k]; return s === v; } };
});
skill("produit-matrices", [X, L, U], "matrices", "Coefficient d’un produit de matrices", (r, d) => {
  const n = d === 1 ? 2 : 3, A = rnd(r, n, 4), B = rnd(r, n, 4), i = r.int(0, n - 1), j = r.int(0, n - 1), v = prod(A, B)[i][j];
  return { q: R`$A=${matrix(A)}$ et $B=${matrix(B)}$. Quel est le coefficient de $AB$ situé ligne $${i + 1}$, colonne $${j + 1}$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`Ligne $${i + 1}$ de $A$ contre colonne $${j + 1}$ de $B$.`, etapes: [R`$${A[i].map((x, k) => (k ? par(x) : x) + R`\times` + par(B[k][j])).join("+")}=${v}$.`], pieges: [[prod(B, A)[i][j], "C’est le coefficient de BA : le produit de matrices n’est pas commutatif."], [A[i][j] * B[i][j], "On ne multiplie pas les matrices coefficient par coefficient."]], verif: () => { const e = Array(n).fill(0); e[j] = 1; const Be = B.map(l => l.reduce((s, x, k) => s + x * e[k], 0)); return A[i].reduce((s, x, k) => s + x * Be[k], 0) === v; } };
});
skill("inverse-2", [X, L, U], "matrices", "Inverse d’une matrice 2 × 2", (r, d) => {
  const M = r.until(() => [[r.nz(-5, 5), r.nz(-5, 5)], [r.nz(-5, 5), r.nz(-5, 5)]], m => det2(m) !== 0 && Math.abs(det2(m)) < 13), D = det2(M), i = r.int(0, 1), j = r.int(0, 1), C = [[M[1][1], -M[0][1]], [-M[1][0], M[0][0]]];
  return { q: R`Soit $A=${matrix(M)}$. Quel est le coefficient ligne $${i + 1}$, colonne $${j + 1}$ de $A^{-1}$ ?`, type: "nombre", rep: C[i][j] / D, tex: F(C[i][j], D), aide: R`$A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`, etapes: [R`$\det A=${D}\neq0$.`, R`$A^{-1}=${D === 1 ? "" : D === -1 ? "-" : R`\dfrac{1}{${D}}`}${matrix(C)}$.`, R`Le coefficient cherché est $${F(C[i][j], D)}$.`], verif: () => { const P = prod(M, C); return P[0][0] === D && P[1][1] === D && P[0][1] === 0 && P[1][0] === 0; } };
});
skill("valeurs-propres", SUP, "eigenvalues", "Valeurs propres d’une matrice 2 × 2", (r, d) => {
  const l = r.int(-4, 5), m = r.until(() => r.int(-4, 5), v => v !== l), p = r.pick([[1, 1, 0, 1], [1, 0, 1, 1], [2, 1, 1, 1], [1, 1, 1, 2], [1, -1, 0, 1], [1, 2, 0, 1]]), Pm = [[p[0], p[1]], [p[2], p[3]]], Pi = [[p[3], -p[1]], [-p[2], p[0]]], A = prod(prod(Pm, [[l, 0], [0, m]]), Pi), tr = l + m, D = l * m;
  return { q: R`Donner les valeurs propres de $A=${matrix(A)}$, séparées par « ; ».`, type: "liste", rep: [l, m], tex: R`${Math.min(l, m)}\ \text{et}\ ${Math.max(l, m)}`, aide: R`$\chi_A(X)=X^2-\operatorname{tr}(A)X+\det A$.`, etapes: [R`$\operatorname{tr}A=${tr}$ et $\det A=${D}$.`, R`$${poly([1, -tr, D], "X")}=${fact(l).replace("x", "X")}${fact(m).replace("x", "X")}$.`, R`Les valeurs propres sont $${l}$ et $${m}$.`], verif: () => [l, m].every(t => det2([[A[0][0] - t, A[0][1]], [A[1][0], A[1][1] - t]]) === 0) };
});
skill("rang", SUP, "basis", "Rang d’une matrice", (r, d) => {
  const k = r.int(1, 3), a = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], b = r.until(() => [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], v => rank([a, v]) === 2), c = k === 3 ? r.until(() => [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], v => rank([a, b, v]) === 3) : null, s = r.nz(-2, 2), t = r.nz(-2, 2);
  const M = k === 1 ? [a, a.map(x => x * s), a.map(x => x * t)] : k === 2 ? [a, b, a.map((x, i) => s * x + t * b[i])] : [a, b, c];
  return { q: R`Quel est le rang de $${matrix(M)}$ ?`, type: "nombre", rep: k, tex: String(k), aide: "Échelonne par opérations sur les lignes, ou cherche des relations entre les lignes.", etapes: [k === 1 ? "Les trois lignes sont proportionnelles et non nulles." : k === 2 ? R`$L_1$ et $L_2$ ne sont pas proportionnelles, et $L_3=${sum([[s, "L_1"], [t, "L_2"]])}$.` : R`Le déterminant vaut $${det3(M)}\neq0$ : les trois lignes sont libres.`, R`Le rang est $${k}$.`], verif: () => rank(M) === k && (k === 3) === (det3(M) !== 0) };
});
skill("theoreme-rang", SUP, "linear-maps", "Appliquer le théorème du rang", (r, d) => {
  const n = r.int(4, 9), p = r.int(3, 8), rg = r.int(1, Math.min(n, p) - 1), k = n - rg, ask = r.next() < .5;
  return { q: ask ? R`$f:\mathbb R^{${n}}\to\mathbb R^{${p}}$ est linéaire et $\operatorname{rg}f=${rg}$. Quelle est la dimension de $\ker f$ ?` : R`$f:\mathbb R^{${n}}\to\mathbb R^{${p}}$ est linéaire et $\dim\ker f=${k}$. Quel est le rang de $f$ ?`, type: "nombre", rep: ask ? k : rg, tex: String(ask ? k : rg), aide: R`$\dim E=\dim\ker f+\operatorname{rg}f$, où $E$ est l’espace de départ.`, etapes: [R`L’espace de départ est de dimension $${n}$ : $${n}=\dim\ker f+\operatorname{rg}f$.`, ask ? R`$\dim\ker f=${n}-${rg}=${k}$.` : R`$\operatorname{rg}f=${n}-${k}=${rg}$.`], pieges: ask ? [[p - rg, "Le théorème porte sur la dimension de l’espace de départ, pas d’arrivée."]] : [[p - k, "Le théorème porte sur la dimension de l’espace de départ, pas d’arrivée."]], verif: () => k + rg === n };
});
skill("coordonnees-base", SUP, "basis", "Coordonnées dans une nouvelle base", (r, d) => {
  const [u, v] = r.until(() => [[r.nz(-3, 3), r.nz(-3, 3)], [r.nz(-3, 3), r.nz(-3, 3)]], b => b[0][0] * b[1][1] - b[0][1] * b[1][0] !== 0), a = r.nz(-4, 4), b = r.nz(-4, 4), w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
  return { q: R`Donner les coordonnées de $w=(${w[0]},${w[1]})$ dans la base $\big((${u[0]},${u[1]}),(${v[0]},${v[1]})\big)$ de $\mathbb R^2$, séparées par « ; ».`, type: "liste", ordre: true, rep: [a, b], tex: R`(${a}\,;\,${b})`, aide: R`Résous $w=\alpha u+\beta v$.`, etapes: [R`$\begin{cases}${sum([[u[0], R`\alpha`], [v[0], R`\beta`]])}=${w[0]}\\${sum([[u[1], R`\alpha`], [v[1], R`\beta`]])}=${w[1]}\end{cases}$`, R`$\alpha=${a}$ et $\beta=${b}$.`], verif: () => w[0] === a * u[0] + b * v[0] && w[1] === a * u[1] + b * v[1] };
});
skill("systeme-3", SUP, "linear-systems", "Résoudre un système 3 × 3", (r, d) => {
  const s = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], M = r.until(() => rnd(r, 3, 3), m => det3(m) !== 0 && m.every(l => l.filter(Boolean).length >= 2)), b = M.map(l => l.reduce((t, x, i) => t + x * s[i], 0));
  return { q: R`Résoudre $\begin{cases}${M.map((l, i) => sum(l.map((c, j) => [c, "xyz"[j]])) + "=" + b[i]).join("\\\\")}\end{cases}$. Écris $x$, $y$, $z$ séparés par « ; ».`, type: "liste", ordre: true, rep: s, tex: R`(${s.join(R`\,;\,`)})`, aide: "Méthode du pivot : élimine x des deux dernières équations, puis y de la dernière.", etapes: [R`Le déterminant du système vaut $${det3(M)}\neq0$ : la solution est unique.`, R`Le pivot de Gauss donne $(x,y,z)=(${s.join(R`\,;\,`)})$.`, R`Vérification dans la première équation : $${M[0].map((c, j) => (j ? par(c) : c) + R`\times` + par(s[j])).join("+")}=${b[0]}$.`], verif: () => { const D = det3(M); return [0, 1, 2].every(j => det3(M.map((l, i) => l.map((x, k) => k === j ? b[i] : x))) === D * s[j]); } };
});
skill("reste-polynome", [X, L, U], "polynomials", "Reste d’une division euclidienne", (r, d) => {
  const co = [r.nz(-3, 3), r.int(-5, 5), r.int(-6, 6), r.int(-9, 9)], a = r.nz(-3, 3), v = val(co, a);
  return { q: R`Quel est le reste de la division de $${poly(co, "X")}$ par $${poly([1, -a], "X")}$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`Le reste de la division par $X-a$ est $P(a)$.`, etapes: [R`Ici $a=${a}$ : le reste est $P(${a})=${v}$.`], pieges: [[val(co, -a), "Attention au signe : on évalue en a, pour un diviseur X − a."]], verif: () => { let c = 0; for (const x of co) c = c * a + x; return c === v; } };
});
skill("elements-simples", SUP, "polynomials", "Décomposer en éléments simples", (r, d) => {
  const p = r.int(-4, 4), q = r.until(() => r.int(-4, 4), v => v !== p), A = r.nz(-5, 5), B = r.nz(-5, 5), n = [A + B, -A * q - B * p];
  return { q: R`$\dfrac{${poly(n, "X")}}{${fact(p).replace("x", "X")}${fact(q).replace("x", "X")}}=\dfrac{a}{${poly([1, -p], "X")}}+\dfrac{b}{${poly([1, -q], "X")}}$. Donner $a$ puis $b$, séparés par « ; ».`, type: "liste", ordre: true, rep: [A, B], tex: R`a=${A},\ b=${B}`, aide: R`Multiplie par $${poly([1, -p], "X")}$, puis évalue en $${p}$.`, etapes: [R`En multipliant par $${poly([1, -p], "X")}$ et en évaluant en $${p}$ : $a=\dfrac{${val(n, p)}}{${p - q}}=${A}$.`, R`De même en $${q}$ : $b=\dfrac{${val(n, q)}}{${q - p}}=${B}$.`], verif: () => { const x = 7.3; return near((n[0] * x + n[1]) / ((x - p) * (x - q)), A / (x - p) + B / (x - q)); } };
});
/* ───────── L1 et prépa : analyse ───────── */
skill("equa-diff-2", SUP, "differential-equations", "Équation caractéristique", (r, d) => {
  const p = r.int(-4, 4), q = r.until(() => r.int(-4, 4), v => v !== p), b = -(p + q), c = p * q;
  return { q: R`Pour quelles valeurs de $\lambda$ la fonction $x\mapsto e^{\lambda x}$ est-elle solution de $y''${b ? pm(b).replace(/1$/, m => Math.abs(b) === 1 ? "" : m) + "y'" : ""}${c ? pm(c).replace(/1$/, m => Math.abs(c) === 1 ? "" : m) + "y" : ""}=0$ ? Sépare-les par « ; ».`, type: "liste", rep: [p, q], tex: R`${Math.min(p, q)}\ \text{et}\ ${Math.max(p, q)}`, aide: "Résous l’équation caractéristique.", etapes: [R`Équation caractéristique : $${poly([1, b, c], R`\lambda`)}=0$.`, R`Ses racines sont $${p}$ et $${q}$ : les solutions sont $C_1${p ? `e^{${co1(p, "x")}}` : ""}+C_2${q ? `e^{${co1(q, "x")}}` : ""}$.`], verif: () => [p, q].every(x => x * x + b * x + c === 0) };
});
skill("dl-coefficient", SUP, "taylor", "Coefficient d’un développement limité", (r, d) => {
  const a = r.nz(-3, 3), n = r.int(2, 4), k = r.pick(["exp", "ln", "inv"]), tx = co1(a, "x");
  const m = { exp: [R`e^{${tx}}`, a ** n, factorial(n), R`$e^u=\sum\dfrac{u^k}{k!}+o(u^n)$ avec $u=${tx}$.`, x => Math.exp(a * x)], ln: [R`\ln(1${a < 0 ? "-" : "+"}${co1(Math.abs(a), "x")})`, (n % 2 ? 1 : -1) * a ** n, n, R`$\ln(1+u)=u-\dfrac{u^2}2+\dfrac{u^3}3-\dfrac{u^4}4+o(u^4)$ avec $u=${tx}$.`, x => Math.log(1 + a * x)], inv: [R`\dfrac{1}{1${a < 0 ? "+" : "-"}${co1(Math.abs(a), "x")}}`, a ** n, 1, R`$\dfrac1{1-u}=1+u+u^2+\dots+o(u^n)$ avec $u=${tx}$.`, x => 1 / (1 - a * x)] }[k];
  return { q: R`Quel est le coefficient de $x^${n}$ dans le développement limité en $0$ de $${m[0]}$ ?`, type: "nombre", rep: m[1] / m[2], tex: F(m[1], m[2]), aide: m[3], etapes: [m[3], R`Le coefficient de $x^${n}$ est $${F(m[1], m[2])}$.`], verif: () => { const N = 32, h = .1; let re = 0; for (let j = 0; j < N; j++) { const t = 2 * Math.PI * j / N, z = [h * Math.cos(t), h * Math.sin(t)], u = [a * z[0], a * z[1]]; const f = k === "exp" ? [Math.exp(u[0]) * Math.cos(u[1]), Math.exp(u[0]) * Math.sin(u[1])] : k === "ln" ? [Math.log(Math.hypot(1 + u[0], u[1])), Math.atan2(u[1], 1 + u[0])] : (() => { const w = [1 - u[0], -u[1]], s = w[0] ** 2 + w[1] ** 2; return [w[0] / s, -w[1] / s]; })(); re += f[0] * Math.cos(n * t) + f[1] * Math.sin(n * t); } return near(re / N / h ** n, m[1] / m[2], 1e-6); } };
});
skill("serie-geometrique", SUP, "series", "Somme d’une série géométrique", (r, d) => {
  const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [-1, 2], [-1, 3], [-2, 3]]), s = r.int(0, 2), [n, m] = reduce(p ** s * q, q ** s * (q - p)), base = p < 0 ? R`\left(${F(p, q)}\right)` : R`\left(${F(p, q)}\right)`;
  return { q: R`Calculer $\displaystyle\sum_{n=${s}}^{+\infty}${base}^n$.`, type: "nombre", rep: n / m, tex: F(n, m), aide: R`$\displaystyle\sum_{n=0}^{+\infty}q^n=\dfrac1{1-q}$ si $|q|<1$ ; factorise par le premier terme.`, etapes: [R`$|q|<1$ : la série converge.`, R`$\dfrac{\text{premier terme}}{1-q}=${F(n, m)}$.`], pieges: s ? [[q / (q - p), R`La somme ne commence pas à $n=0$.`]] : [], verif: () => { let t = 0; for (let k = s; k < 400; k++) t += (p / q) ** k; return near(t, n / m); } };
});
skill("nature-serie", SUP, "series", "Nature d’une série", (r, d) => {
  const p = r.int(1, 4), q = r.int(1, 6), a = r.int(2, 6), k = r.int(1, 4), np = p === 1 ? "n" : "n^" + p, nq = q === 1 ? "n" : "n^" + q, nk = k === 1 ? "n" : "n^" + k, half = r.pick([[1, 2], [3, 2], [2, 3], [4, 3], [5, 4], [3, 4]]), ratio = r.pick([[1, 2], [2, 3], [3, 4], [4, 3], [3, 2], [5, 4], [4, 5]]), gap = q - p;
  const [tex, ok, why] = r.pick([
    [R`\sum\dfrac{${np}}{${nq}+1}`, gap > 1, gap > 1 ? R`Le terme général est équivalent à $\dfrac1{n^{${gap}}}$ : série de Riemann convergente, car $${gap}>1$.` : gap === 1 ? R`Le terme général est équivalent à $\dfrac1n$ : série harmonique, divergente.` : "Le terme général ne tend pas vers 0 : la série diverge grossièrement."],
    [R`\sum\dfrac{1}{n^{${half[0]}/${half[1]}}}`, half[0] > half[1], R`Série de Riemann avec $\alpha=\dfrac{${half[0]}}{${half[1]}}${half[0] > half[1] ? ">" : R`\leqslant`}1$.`],
    [R`\sum\left(\dfrac{${ratio[0]}}{${ratio[1]}}\right)^n`, ratio[0] < ratio[1], R`Série géométrique de raison $\dfrac{${ratio[0]}}{${ratio[1]}}$, ${ratio[0] < ratio[1] ? "strictement comprise entre −1 et 1" : "supérieure à 1"}.`],
    [R`\sum\dfrac{(-1)^n}{${half[0] < half[1] ? "n^{" + half[0] + "/" + half[1] + "}" : R`\sqrt{n+${k}}`}}`, true, "Critère des séries alternées : la valeur absolue du terme général décroît vers 0."],
    [R`\sum\dfrac{${a}^n}{n!}`, true, R`Règle de d’Alembert : $\dfrac{u_{n+1}}{u_n}=\dfrac{${a}}{n+1}\to0<1$.`],
    [R`\sum\dfrac{n!}{${a}^n}`, false, R`Règle de d’Alembert : $\dfrac{u_{n+1}}{u_n}=\dfrac{n+1}{${a}}\to+\infty$.`],
    [R`\sum\dfrac{${nk}}{${a}^n}`, true, R`Règle de d’Alembert : le quotient $\dfrac{u_{n+1}}{u_n}$ tend vers $\dfrac1{${a}}<1$.`],
    [R`\sum\dfrac{n!}{n^n}`, true, R`Règle de d’Alembert : le quotient tend vers $\dfrac1e<1$.`],
    [R`\sum\left(e^{${k === 1 ? "1" : k}/n^{${a}}}-1\right)`, true, R`$e^{u}-1\sim u$ quand $u\to0$ : le terme général est équivalent à $\dfrac{${k}}{n^{${a}}}$, série convergente.`],
    [R`\sum\left(e^{${k}/n}-1\right)`, false, R`$e^{u}-1\sim u$ quand $u\to0$ : le terme général est équivalent à $\dfrac{${k}}{n}$, série divergente.`],
    [R`\sum\left(1-\cos\dfrac{${k}}{n}\right)`, true, R`$1-\cos u\sim\dfrac{u^2}2$ : le terme général est équivalent à $\dfrac{${k * k}}{2n^2}$, série convergente.`],
    [R`\sum\sin\dfrac{${k}}{n^{${a}}}`, true, R`$\sin u\sim u$ : le terme général est équivalent à $\dfrac{${k}}{n^{${a}}}$, série convergente.`],
    [R`\sum\dfrac{\ln n}{n^{${a}}}`, true, R`$\dfrac{\ln n}{n^{${a}}}=o\left(\dfrac1{n^{3/2}}\right)$, et cette série de Riemann converge.`],
    [R`\sum\ln\left(1+\dfrac{${k}}{n}\right)`, false, R`$\ln(1+u)\sim u$ quand $u\to0$ : le terme général est équivalent à $\dfrac{${k}}{n}$, série divergente.`]
  ]);
  return { q: R`La série $\displaystyle${tex}$ :`, type: "choix", tex: ok ? R`\text{converge}` : R`\text{diverge}`, choix: choix(r, [ok ? "converge" : "diverge"], [[ok ? "diverge" : "converge", why], ["on ne peut pas conclure", why]]), aide: "Regarde d’abord si le terme général tend vers 0, puis cherche un équivalent simple ou le quotient de deux termes consécutifs.", etapes: [why, ok ? "La série converge." : "La série diverge."], verif: () => true };
});
skill("equivalent", SUP, "taylor", "Limite avec un équivalent", (r, d) => {
  const a = r.nz(-6, 6), b = r.nz(-6, 6), sgn = (c, f) => f.replace("U", co1(c, "x"));
  const pool = [["\\sin(U)", x => Math.sin(x), 1], ["\\ln(1+W)", x => Math.log(1 + x), 1], ["(e^{U}-1)", x => Math.exp(x) - 1, 1], ["\\tan(U)", x => Math.tan(x), 1]], f = r.pick(pool), g = r.until(() => r.pick(pool), h => h !== f);
  const show = (h, c) => h[0].replace("U", co1(c, "x")).replace("+W", (c < 0 ? "-" : "+") + co1(Math.abs(c), "x")).replace(/^\((.*)\)$/, "$1");
  return { q: R`Déterminer $\displaystyle\lim_{x\to0}\dfrac{${show(f, a)}}{${show(g, b)}}$.`, type: "nombre", rep: a / b, tex: F(a, b), aide: R`En $0$ : $\sin u\sim u$, $\tan u\sim u$, $\ln(1+u)\sim u$, $e^u-1\sim u$.`, etapes: [R`Le numérateur est équivalent à $${co1(a, "x")}$, le dénominateur à $${co1(b, "x")}$.`, R`La limite est $${F(a, b)}$.`], verif: () => near(f[1](a * 1e-6) / g[1](b * 1e-6), a / b, 1e-4) };
});
/* ───────── L1 : ensembles, probabilités, espaces euclidiens ───────── */
skill("applications", SUP, "l1-sets", "Compter des applications", (r, d) => {
  const n = r.int(2, 5), p = r.int(n, 6), k = r.pick(["toutes", "inj", "parties"]), v = k === "toutes" ? p ** n : k === "inj" ? factorial(p) / factorial(p - n) : 2 ** p;
  return { q: k === "parties" ? R`Combien un ensemble à $${p}$ éléments a-t-il de parties ?` : R`$E$ a $${n}$ éléments et $F$ en a $${p}$. Combien y a-t-il d’applications ${k === "inj" ? "injectives " : ""}de $E$ dans $F$ ?`, type: "nombre", rep: v, tex: String(v), aide: k === "parties" ? "Chaque élément est pris ou non." : R`Choisis l’image de chaque élément de $E$, l’un après l’autre.`, etapes: [k === "toutes" ? R`$${p}$ choix pour chacun des $${n}$ éléments de $E$ : $${p}^{${n}}=${v}$.` : k === "inj" ? R`Les images sont distinctes : $${Array.from({ length: n }, (_, i) => p - i).join(R`\times`)}=${v}$.` : R`$2^{${p}}=${v}$.`], pieges: k === "toutes" ? [[n ** p, "Tu as inversé : c’est le nombre d’applications de F dans E."]] : [], verif: () => { if (k === "parties") return v === Array.from({ length: p + 1 }, (_, i) => binom(p, i)).reduce((a, b) => a + b); let c = 0; const go = (i, used) => { if (i === n) { c++; return; } for (let y = 0; y < p; y++) if (k === "toutes" || !used.includes(y)) go(i + 1, [...used, y]); }; go(0, []); return c === v; } };
});
skill("variance", SUP, "prob-finite-rv", "Variance d’une variable finie", (r, d) => {
  const xs = r.shuffle([-3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => a - b), p = r.pick([[1, 2, 1], [1, 1, 2], [2, 1, 1]]), e = xs.reduce((s, x, i) => s + x * p[i], 0), m2 = xs.reduce((s, x, i) => s + x * x * p[i], 0), [n, q] = reduce(4 * m2 - e * e, 16);
  return { q: R`$X$ prend les valeurs $${xs.join(R`\,;\,`)}$ avec les probabilités $${p.map(x => F(x, 4)).join(R`\,;\,`)}$. Calculer $V(X)$.`, type: "nombre", rep: n / q, tex: F(n, q), aide: R`$V(X)=E(X^2)-E(X)^2$.`, etapes: [R`$E(X)=${F(e, 4)}$ et $E(X^2)=${F(m2, 4)}$.`, R`$V(X)=${F(m2, 4)}-\left(${F(e, 4)}\right)^2=${F(n, q)}$.`], pieges: [[m2 / 4, "C’est E(X²) : il faut encore soustraire E(X)²."]], verif: () => near(xs.reduce((s, x, i) => s + p[i] / 4 * (x - e / 4) ** 2, 0), n / q) };
});
skill("projection", SUP, "euclidean", "Projeté orthogonal sur une droite", (r, d) => {
  const u = r.pick([[1, 1], [1, 2], [2, 1], [1, -1], [2, -1], [1, 3]]), n = u[0] ** 2 + u[1] ** 2, k = r.nz(-3, 3), w = r.nz(-3, 3), x = [k * u[0] - w * u[1], k * u[1] + w * u[0]], p = [k * u[0], k * u[1]];
  return { q: R`Dans $\mathbb R^2$ euclidien usuel, donner le projeté orthogonal de $x=(${x[0]},${x[1]})$ sur la droite dirigée par $u=(${u[0]},${u[1]})$. Sépare les coordonnées par « ; ».`, type: "liste", ordre: true, rep: p, tex: R`(${p[0]}\,;\,${p[1]})`, aide: R`$p(x)=\dfrac{\langle x,u\rangle}{\|u\|^2}u$.`, etapes: [R`$\langle x,u\rangle=${x[0] * u[0] + x[1] * u[1]}$ et $\|u\|^2=${n}$.`, R`$p(x)=${k}\,u=(${p[0]},${p[1]})$.`], verif: () => (x[0] - p[0]) * u[0] + (x[1] - p[1]) * u[1] === 0 && p[0] * u[1] === p[1] * u[0] };
});
/* ───────── Spé ───────── */
skill("rayon", V, "spe-power-series", "Rayon de convergence", (r, d) => {
  const a = r.int(2, 9), b = r.int(2, 9), k = r.int(1, 4), nk = k === 1 ? "n" : "n^" + k, [tex, v, t, why] = r.pick([[R`\sum\dfrac{${nk}}{${a}^n}x^n`, a, String(a), R`$\left|\dfrac{a_{n+1}}{a_n}\right|\to\dfrac1{${a}}$.`], [R`\sum${a}^n${nk}\,x^n`, 1 / a, F(1, a), R`$\left|\dfrac{a_{n+1}}{a_n}\right|\to${a}$.`], [R`\sum\dfrac{${a}^n}{${b}^n}x^n`, b / a, F(b, a), R`$\left|\dfrac{a_{n+1}}{a_n}\right|=${F(a, b)}$.`], [R`\sum\dfrac{x^{2n}}{${a * a}^n}`, a, String(a), R`La série converge quand $\dfrac{x^2}{${a * a}}<1$.`]]);
  return { q: R`Quel est le rayon de convergence de $\displaystyle${tex}$ ?`, type: "nombre", rep: v, tex: t, aide: "Règle de d’Alembert : le rayon est l’inverse de la limite du quotient.", etapes: [why, R`$R=${t}$.`], pieges: [[1 / v, "Tu as donné la limite du quotient, pas son inverse."]], verif: () => v > 0 };
});
skill("derivee-partielle", V, "multivariable", "Calculer un gradient", (r, d) => {
  const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-4, 4), x = r.int(-3, 3), y = r.int(-3, 3), g = [2 * a * x + b * y, b * x + 2 * c * y];
  return { q: R`Soit $f(x,y)=${sum([[a, "x^2"], [b, "xy"], [c, "y^2"]])}$. Donner $\nabla f(${x},${y})$, coordonnées séparées par « ; ».`, type: "liste", ordre: true, rep: g, tex: R`(${g[0]}\,;\,${g[1]})`, aide: R`Dérive par rapport à $x$ à $y$ fixé, puis l’inverse.`, etapes: [R`$\partial_xf=${sum([[2 * a, "x"], [b, "y"]])}$ et $\partial_yf=${sum([[b, "x"], [2 * c, "y"]])}$.`, R`En $(${x},${y})$ : $(${g[0]},${g[1]})$.`], verif: () => { const f = (s, t) => a * s * s + b * s * t + c * t * t; return near(slope(s => f(s, y), x), g[0], 1e-5) && near(slope(t => f(x, t), y), g[1], 1e-5); } };
});
skill("nature-critique", V, "multivariable", "Nature d’un point critique", (r, d) => {
  const [a, b, c] = r.until(() => [r.nz(-4, 4), r.int(-6, 6), r.nz(-4, 4)], m => 4 * m[0] * m[2] - m[1] ** 2 !== 0), D = 4 * a * c - b * b, good = D < 0 ? "un point selle" : a > 0 ? "un minimum" : "un maximum";
  return { q: R`En $(0,0)$, la fonction $f(x,y)=${sum([[a, "x^2"], [b, "xy"], [c, "y^2"]])}$ admet :`, type: "choix", tex: R`\text{${good}}`, choix: choix(r, [good], [["un minimum", "Regarde le signe du déterminant de la hessienne, puis celui de sa trace."], ["un maximum", "Regarde le signe du déterminant de la hessienne, puis celui de sa trace."], ["un point selle", "Le déterminant de la hessienne est positif : il y a un extremum."]]), aide: R`Hessienne $${matrix([["2a", "b"], ["b", "2c"]])}$ : signe du déterminant, puis de $a$.`, etapes: [R`Hessienne : $${matrix([[2 * a, b], [b, 2 * c]])}$, de déterminant $${D}$.`, D < 0 ? "Le déterminant est négatif : les valeurs propres sont de signes contraires." : R`Le déterminant est positif et $a=${a}${a > 0 ? ">" : "<"}0$ : les valeurs propres sont toutes deux ${a > 0 ? "positives" : "négatives"}.`, "C’est " + good + "."], verif: () => { const v = Array.from({ length: 360 }, (_, i) => { const t = i * Math.PI / 180, x = Math.cos(t), y = Math.sin(t); return a * x * x + b * x * y + c * y * y; }), lo = Math.min(...v), hi = Math.max(...v); return good === "un minimum" ? lo > -1e-3 : good === "un maximum" ? hi < 1e-3 : lo < 0 && hi > 0; } };
});
skill("integrale-gamma", V, "spe-integrals", "Intégrales de type Gamma", (r, d) => {
  const n = r.int(1, 5), a = r.int(1, 4), [p, q] = reduce(factorial(n), a ** (n + 1));
  return { q: R`Calculer $\displaystyle\int_0^{+\infty}${n === 1 ? "t" : "t^" + n}e^{-${co1(a, "t")}}\,dt$.`, type: "nombre", rep: p / q, tex: F(p, q), aide: R`$\displaystyle\int_0^{+\infty}t^ne^{-t}\,dt=n!$, puis change de variable.`, etapes: [...(a > 1 ? [R`On pose $s=${a}t$ : l’intégrale vaut $\dfrac{1}{${a}^{${n + 1}}}\displaystyle\int_0^{+\infty}s${n > 1 ? "^" + n : R`\,`}e^{-s}\,ds$.`] : []), R`$\dfrac{${n}!}{${a}^{${n + 1}}}=${F(p, q)}$.`], pieges: a > 1 ? [[factorial(n), "Il manque le facteur du changement de variable."]] : [], verif: () => near(simpson(t => t ** n * Math.exp(-a * t), 0, 60 / a, 20000), p / q, 1e-5) };
});
skill("poisson-geometrique", V, "prob-discrete-rv", "Lois de Poisson et géométrique", (r, d) => {
  const geo = r.next() < .5, p = r.int(1, 8) / 10, k = r.int(1, 4), l = r.int(1, 5), v = geo ? (1 - p) ** (k - 1) * p : Math.exp(-l) * l ** k / factorial(k);
  return { q: geo ? R`$X$ suit la loi géométrique $\mathcal G(${dec(p)})$. Calculer $P(X=${k})$, arrondi au millième.` : R`$X$ suit la loi de Poisson $\mathcal P(${l})$. Calculer $P(X=${k})$, arrondi au millième.`, type: "nombre", rep: v, arrondi: 3, tex: dec(Math.round(v * 1000) / 1000), aide: geo ? R`$P(X=k)=(1-p)^{k-1}p$.` : R`$P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}$.`, etapes: [geo ? R`$P(X=${k})=${dec(1 - p)}^{${k - 1}}\times${dec(p)}\approx${dec(Math.round(v * 1000) / 1000)}$.` : R`$P(X=${k})=e^{-${l}}\times\dfrac{${l}^${k}}{${k}!}\approx${dec(Math.round(v * 1000) / 1000)}$.`], verif: () => { if (geo) { let q = 1; for (let i = 1; i < k; i++) q *= 1 - p; return near(q * p, v); } const n = 2e6; let w = (1 - l / n) ** n; for (let i = 0; i < k; i++) w *= (n - i) / (i + 1) * (l / n) / (1 - l / n); return near(w, v, 1e-4); } };
});
skill("ordre-groupe", V, "spe-groups", "Ordre d’un élément", (r, d) => {
  const n = r.pick([6, 8, 9, 10, 12, 14, 15, 18, 20, 24]), a = r.int(2, n - 1), v = n / gcd(a, n);
  return { q: R`Quel est l’ordre de $\overline{${a}}$ dans le groupe $(\mathbb Z/${n}\mathbb Z,+)$ ?`, type: "nombre", rep: v, tex: String(v), aide: R`C’est le plus petit $k\geqslant1$ tel que $${n}$ divise $${a}k$.`, etapes: [R`L’ordre de $\overline a$ est $\dfrac{n}{\operatorname{pgcd}(a,n)}$.`, R`$\operatorname{pgcd}(${a},${n})=${gcd(a, n)}$ : l’ordre est $${v}$.`], pieges: [[gcd(a, n), "C’est le PGCD : l’ordre est n divisé par ce PGCD."]], verif: () => { let k = 1; while (k * a % n) k++; return k === v; } };
});
skill("norme", V, "spe-normed", "Comparer les normes usuelles", (r, d) => {
  const u = [r.nz(-6, 6), r.nz(-6, 6), r.nz(-6, 6)], k = r.pick(["1", "2", R`\infty`]), s = u.reduce((t, x) => t + x * x, 0), v = k === "1" ? u.reduce((t, x) => t + Math.abs(x), 0) : k === "2" ? Math.sqrt(s) : Math.max(...u.map(Math.abs));
  return { q: R`Calculer $\|(${u.join(",")})\|_{${k}}$ (valeur exacte).`, type: "nombre", rep: v, tex: k === "2" && !Number.isInteger(v) ? R`\sqrt{${s}}` : String(v), aide: R`$\|\cdot\|_1$ : somme des valeurs absolues ; $\|\cdot\|_2$ : racine de la somme des carrés ; $\|\cdot\|_\infty$ : plus grande valeur absolue.`, etapes: [k === "1" ? R`$${u.map(Math.abs).join("+")}=${v}$.` : k === "2" ? R`$\sqrt{${u.map(x => x * x).join("+")}}=\sqrt{${s}}$.` : R`$\max(${u.map(Math.abs).join(",")})=${v}$.`], verif: () => k === "2" ? near(v * v, s) : v >= Math.max(...u.map(Math.abs)) };
});
skill("reduction-trace", V, "spe-reduction", "Puissance d’une matrice et valeurs propres", (r, d) => {
  const l = r.int(-3, 3), m = r.until(() => r.int(-3, 3), v => v !== l), n = r.int(2, 5), v = l ** n + m ** n, tr = l + m, D = l * m;
  return { q: R`$A\in\mathcal M_2(\mathbb R)$ a pour polynôme caractéristique $X^2${tr ? pm(-tr).replace(/1$/, x => Math.abs(tr) === 1 ? "" : x) + "X" : ""}${D ? pm(D) : ""}$. Calculer $\operatorname{tr}(A^${n})$.`, type: "nombre", rep: v, tex: String(v), aide: R`Les valeurs propres de $A^n$ sont les $\lambda^n$.`, etapes: [R`Les valeurs propres de $A$ sont $${l}$ et $${m}$ : distinctes, donc $A$ est diagonalisable.`, R`$\operatorname{tr}(A^${n})=${par(l)}^${n}+${par(m)}^${n}=${v}$.`], pieges: [[tr ** n, "La trace d’une puissance n’est pas la puissance de la trace."]], verif: () => { let A = [[0, -D], [1, tr]], B = A; for (let i = 1; i < n; i++) B = prod(B, A); return B[0][0] + B[1][1] === v; } };
});
skill("densite", V, "prob-density", "Loi exponentielle", (r, d) => {
  const l = r.pick([.1, .2, .25, .5, 1, 2]), t = r.until(() => r.int(1, 8), j => l * j <= 4), sup = r.next() < .5, v = sup ? Math.exp(-l * t) : 1 - Math.exp(-l * t);
  return { q: R`$X$ suit la loi exponentielle de paramètre $${dec(l)}$. Calculer $P(X${sup ? ">" : R`\leqslant`}${t})$, arrondi au millième.`, type: "nombre", rep: v, arrondi: 3, tex: dec(Math.round(v * 1000) / 1000), aide: R`$P(X>t)=e^{-\lambda t}$.`, etapes: [sup ? R`$P(X>${t})=e^{-${dec(l * t)}}\approx${dec(Math.round(v * 1000) / 1000)}$.` : R`$P(X\leqslant${t})=1-e^{-${dec(l * t)}}\approx${dec(Math.round(v * 1000) / 1000)}$.`], verif: () => near(sup ? 1 - simpson(x => l * Math.exp(-l * x), 0, t) : simpson(x => l * Math.exp(-l * x), 0, t), v) };
});
})(typeof globalThis !== "undefined" ? globalThis : this);
