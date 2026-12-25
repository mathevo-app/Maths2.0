/* Expériences du supérieur : lois à densité, normes, polynômes, formes quadratiques, intégrales impropres. */
(function (root) {
  "use strict";
  const M = root.MathEvoLabMath, add = root.MathEvoLab.register, { C, R, tx, f2, borne, cran, plus, cercle, vaut } = root.MathEvoLab.outils;
  const INF = Infinity;
  const sousCourbe = (f, a, b, n = 90) => [[a, 0], ...Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }), [b, 0]];

  /* ---------- Probabilités ---------- */
  const LOIS = {
    normale: { nom: "Normale centrée", f: s => x => M.gauss(x / s.sigma) / s.sigma, F: s => x => M.repartition(x / s.sigma), tex: s => R`f(t)=\dfrac1{${s.sigma === 1 ? "" : tx(s.sigma)}\sqrt{2\pi}}\,\exp\left(-\dfrac{t^2}{${s.sigma === 1 ? "2" : R`2\times${tx(s.sigma)}^2`}}\right)`, e: () => 0, v: s => s.sigma ** 2 },
    exponentielle: { nom: "Exponentielle", f: s => x => x < 0 ? 0 : s.lambda * Math.exp(-s.lambda * x), F: s => x => x < 0 ? 0 : 1 - Math.exp(-s.lambda * x), tex: s => R`f(t)=${tx(s.lambda)}\,e^{-${tx(s.lambda)}t}\ \text{si }t\geqslant0`, e: s => 1 / s.lambda, v: s => 1 / s.lambda ** 2 },
    uniforme: { nom: "Uniforme sur [0 ; 4]", f: () => x => x >= 0 && x <= 4 ? .25 : 0, F: () => x => borne(x / 4, 0, 1), tex: () => R`f(t)=\dfrac14\ \text{si }0\leqslant t\leqslant4`, e: () => 2, v: () => 4 / 3 }
  };
  add({
    id: "densite", category: "Probabilités", level: "Spé", chapter: "Probabilités", title: "Lois à densité : une probabilité est une aire",
    desc: "Déplace \\(a\\) et \\(b\\) : l’aire sous la densité entre les deux donne \\(P(a\\leqslant X\\leqslant b)\\).",
    controls: [
      { key: "loi", type: "select", label: "Loi", value: "normale", options: Object.entries(LOIS).map(([k, l]) => [k, l.nom]) },
      { key: "bas", type: "range", label: "Borne a", min: -4, max: 6, step: 0.1, value: -1, animate: true, onChange: s => { s.haut = Math.max(s.haut, s.bas); } },
      { key: "haut", type: "range", label: "Borne b", min: -4, max: 6, step: 0.1, value: 1, onChange: s => { s.bas = Math.min(s.bas, s.haut); } },
      { key: "sigma", type: "range", label: "Écart-type σ", min: 0.5, max: 2, step: 0.25, value: 1, visible: s => s.loi === "normale" },
      { key: "lambda", type: "range", label: "Paramètre λ", min: 0.25, max: 2, step: 0.25, value: 1, visible: s => s.loi === "exponentielle", prerequis: { loi: "exponentielle" } }
    ],
    view: () => ({ x: [-4.6, 6.6], y: [-.09, 1.02] }),
    draw(P, s) {
      const l = LOIS[s.loi], f = l.f(s), e = l.e(s), v = P.bounds();
      P.axes({ xLabel: "t", yLabel: "f(t)" });
      if (s.haut > s.bas) P.polygon(sousCourbe(f, s.bas, s.haut, 160), { fill: "green/.32" });
      P.fn(f, { color: C.blue, width: 3 }); for (const x of [s.bas, s.haut]) P.line([x, 0], [x, Math.max(.03, f(x))], { color: C.green, width: 2.4 });
      P.line([e, 0], [e, v.ymax], { color: C.amber, width: 1.8, dash: [6, 5] }); P.text([e, v.ymax], "E(X)", { color: C.amber, dx: 9, dy: 40, size: 17 });
    },
    handles: s => [{ id: "a", x: s.bas, y: 0, color: C.green, move: x => { s.bas = cran(x, .1, -4, s.haut); } }, { id: "b", x: s.haut, y: 0, color: C.green, move: x => { s.haut = cran(x, .1, s.bas, 6); } }],
    info(s) {
      const l = LOIS[s.loi], F = l.F(s), p = Math.max(0, F(s.haut) - F(s.bas)), e = l.e(s), sd = Math.sqrt(l.v(s));
      return {
        formulas: [l.tex(s), R`P(${tx(s.bas)}\leqslant X\leqslant${tx(s.haut)})=\displaystyle\int_{${tx(s.bas)}}^{${tx(s.haut)}}f(t)\,dt${vaut(p, 4)}`, R`E(X)=${tx(e, 3)}\qquad\sigma(X)${Math.abs(sd * 100 - Math.round(sd * 100)) < 1e-9 ? "=" : R`\approx `}${tx(sd, 3)}`],
        steps: ["L’aire totale sous la densité vaut 1.", s.bas === s.haut ? "\\(a=b\\) : l’aire est nulle. Pour une loi à densité, \\(P(X=a)=0\\) pour tout réel \\(a\\)." : "Une densité peut dépasser 1 : c’est l’aire qui est une probabilité, pas la hauteur.", { normale: "Repère utile : environ 68 % entre −σ et σ, 95 % entre −2σ et 2σ.", exponentielle: "Loi sans mémoire : avoir attendu s ne change pas la loi du temps qu’il reste à attendre.", uniforme: "Ici la probabilité est proportionnelle à la longueur de l’intervalle." }[s.loi]], status: null
      };
    },
    legend: [[C.blue, "densité f"], [C.green, "probabilité (aire)"], [C.amber, "espérance"]],
    question: "Pour la loi exponentielle, compare P(X ≥ 1) avec P(X ≥ 2) divisé par P(X ≥ 1).",
    insight: "Les deux valent e^(−λ) : c’est l’absence de mémoire."
  });

  add({
    id: "poisson", category: "Probabilités", level: "Spé", chapter: "Probabilités", title: "De la loi binomiale à la loi de Poisson",
    desc: "Beaucoup d’épreuves, une probabilité très petite : les barres rejoignent les points.",
    controls: [
      { key: "n", type: "range", label: "Nombre d’épreuves n", min: 10, max: 300, step: 5, value: 15, animate: true },
      { key: "lambda", type: "range", label: "Moyenne λ = np", min: 1, max: 9, step: 0.5, value: 4 }
    ],
    view: () => ({ x: [-2.4, 21], y: [-.045, .43] }),
    draw(P, s) {
      const p = s.lambda / s.n, pts = [];
      P.axes({ xLabel: "k", yLabel: "probabilité" });
      for (let k = 0; k <= 20; k++) { const h = M.binomiale(s.n, p, k); P.polygon([[k - .38, 0], [k + .38, 0], [k + .38, h], [k - .38, h]], { fill: "blue/.26", color: C.blue, width: 1.6 }); pts.push([k, M.poisson(s.lambda, k)]); }
      P.polyline(pts, { color: "amber/.55", width: 1.6 }); pts.forEach(q => P.point(q, { color: C.amber, r: 5 }));
    },
    info(s) {
      const p = s.lambda / s.n; let ecart = 0; for (let k = 0; k <= 40; k++) ecart = Math.max(ecart, Math.abs(M.binomiale(s.n, p, k) - M.poisson(s.lambda, k)));
      return {
        formulas: [R`X_n\sim\mathcal B\left(${s.n}\,;\,\tfrac{${tx(s.lambda)}}{${s.n}}\right)\qquad V(X_n)=np(1-p)${vaut(s.lambda * (1 - p), 3)}`, R`\binom nk\left(\dfrac\lambda n\right)^k\left(1-\dfrac\lambda n\right)^{n-k}\xrightarrow[n\to+\infty]{}e^{-\lambda}\dfrac{\lambda^k}{k!}`, R`\max_k\left|P(X_n=k)-e^{-\lambda}\dfrac{\lambda^k}{k!}\right|${vaut(ecart, 4)}`],
        steps: ["On garde np = λ fixe : quand n grandit, p = λ/n devient très petit.", "La variance \\(np(1-p)\\) se rapproche de \\(\\lambda\\) : pour la loi de Poisson, espérance et variance sont égales."],
        status: { ok: ecart < .01, text: ecart < .01 ? "✓ Écart inférieur à 0,01 : l’approximation par la loi de Poisson est bonne." : "Écart encore visible : augmente n." }
      };
    },
    legend: [[C.blue, "loi binomiale"], [C.amber, "loi de Poisson"]],
    question: "Pourquoi la loi de Poisson décrit-elle bien le nombre d’appels reçus en une heure ?",
    insight: "Beaucoup de personnes peuvent appeler, chacune avec une probabilité très faible, indépendamment les unes des autres : c’est la situation « n grand, p petit »."
  });

  /* ---------- Normes ---------- */
  const INDICES = [1, 1.25, 1.5, 2, 3, 4, 8, INF], nomP = p => p === INF ? R`\infty` : tx(p);
  add({
    id: "normes", category: "Analyse", level: "Spé", chapter: "Espaces normés", title: "La boule unité change de forme avec la norme",
    desc: "Du losange au carré : passe d’une norme à l’autre et compare la longueur d’un même vecteur.",
    state: () => ({ w: [1.5, 1] }),
    controls: [
      { key: "i", type: "range", label: "Norme p", min: 0, max: 7, step: 1, value: 3, animate: true, duration: 7, format: v => INDICES[v] === INF ? "∞" : f2(INDICES[v]) },
      { key: "r", type: "range", label: "Rayon de la boule", min: 0.5, max: 2, step: 0.25, value: 1 },
      { key: "autres", type: "toggle", label: "Montrer les normes 1, 2 et ∞", value: true }
    ],
    view: () => ({ x: [-3.6, 3.6], y: [-2.35, 2.35], equal: true }),
    draw(P, s) {
      const p = INDICES[s.i], boule = q => Array.from({ length: 181 }, (_, k) => { const t = k * Math.PI / 90, v = [Math.cos(t), Math.sin(t)], n = M.norme(v, q); return [s.r * v[0] / n, s.r * v[1] / n]; });
      P.axes(); if (s.autres) [1, 2, INF].filter(q => q !== p).forEach(q => P.polyline(boule(q), { color: C.muted, width: 1.4, dash: [5, 5] }));
      P.polygon(boule(p), { fill: "blue/.14", color: C.blue, width: 3 }); P.arrow([0, 0], s.w, { color: C.amber, label: "u" });
      const n = M.norme(s.w, p); if (n > 1e-9) P.point([s.r * s.w[0] / n, s.r * s.w[1] / n], { color: C.green, r: 6 });
    },
    handles: s => [{ id: "u", x: s.w[0], y: s.w[1], color: C.amber, move: (x, y) => { s.w = [cran(x, .25, -3, 3), cran(y, .25, -2, 2)]; } }],
    info(s) {
      const p = INDICES[s.i], n = q => tx(M.norme(s.w, q), 3), dedans = M.norme(s.w, p) <= s.r + 1e-9;
      return {
        formulas: [p === INF ? R`\|u\|_\infty=\max(|x|,|y|)=${n(p)}` : R`\|u\|_{${nomP(p)}}=\left(|x|^{${nomP(p)}}+|y|^{${nomP(p)}}\right)^{1/${nomP(p)}}${vaut(M.norme(s.w, p), 3)}`, R`\|u\|_\infty\leqslant\|u\|_2\leqslant\|u\|_1\leqslant2\|u\|_\infty\ :\quad ${n(INF)}\leqslant${n(2)}\leqslant${n(1)}\leqslant${tx(2 * M.norme(s.w, INF), 3)}`],
        steps: ["Plus p est grand, plus la norme est petite, donc plus la boule est grande.", "Les normes 1, 2 et ∞ s’encadrent mutuellement : elles sont équivalentes et donnent les mêmes suites convergentes."],
        status: { ok: dedans, text: dedans ? "u est dans la boule fermée de rayon " + f2(s.r) + "." : "u est en dehors de la boule de rayon " + f2(s.r) + "." }
      };
    },
    legend: [[C.blue, "sphère pour la norme choisie"], [C.amber, "vecteur u (glissable)"], [C.green, "u ramené sur la sphère"]],
    question: "Pourquoi une boule est-elle toujours convexe, quelle que soit la norme ?",
    insight: "C’est l’inégalité triangulaire : le segment entre deux points de la boule reste dans la boule. Avec p < 1 la « boule » serait creusée, et ce ne serait plus une norme."
  });

  /* ---------- Polynômes ---------- */
  add({
    id: "racinespoly", category: "Algèbre", level: "L1", chapter: "Polynômes", title: "Racines, multiplicités et coefficients",
    desc: "Fais glisser les trois racines : quand deux se rejoignent, la courbe touche l’axe sans le traverser.",
    state: () => ({ racines: [-2, 1, 3] }),
    controls: [
      { key: "k", type: "range", label: "Coefficient dominant", min: -1, max: 1, step: 0.25, value: 0.5, animate: true, onChange: s => { if (!s.k) s.k = .25; } },
      { key: "exemple", type: "select", label: "Situation", value: "simples", options: [["simples", "Trois racines simples"], ["double", "Une racine double"], ["triple", "Une racine triple"]], onChange: s => { s.racines = { simples: [-2, 1, 3], double: [-2, 2, 2], triple: [1, 1, 1] }[s.exemple]; } },
      { key: "derivee", type: "toggle", label: "Montrer la dérivée", value: false }
    ],
    view: () => ({ x: [-5, 5], y: [-8, 8] }),
    draw(P, s) {
      const [a, b, c] = s.racines, f = x => s.k * (x - a) * (x - b) * (x - c), d = x => s.k * ((x - b) * (x - c) + (x - a) * (x - c) + (x - a) * (x - b)), vus = new Map();
      P.axes(); if (s.derivee) P.fn(d, { color: C.violet, width: 2, dash: [7, 5] }); P.fn(f, { color: C.blue, width: 3 });
      s.racines.forEach(r => vus.set(r, (vus.get(r) || 0) + 1)); vus.forEach((m, r) => { P.point([r, 0], { color: m > 1 ? C.red : C.green, r: 6 + 2 * m }); if (m > 1) P.text([r, 0], m === 2 ? "double" : "triple", { color: C.red, align: "center", dy: 28, size: 17 }); });
    },
    handles: s => s.racines.map((r, i) => ({ id: "r" + i, x: r, y: 0, color: C.green, move: x => { s.racines[i] = cran(x, .5, -4.5, 4.5); } })),
    info(s) {
      const [a, b, c] = s.racines, S = a + b + c, T = a * b + b * c + c * a, Q = a * b * c, facteurs = [...new Set(s.racines)].map(r => { const m = s.racines.filter(x => x === r).length; return (r ? `(X${plus(-r)})` : "X") + (m > 1 ? "^" + m : ""); }).join(""), terme = (v, x) => !v ? "" : (v < 0 ? "-" : "+") + (Math.abs(v) === 1 && x ? "" : tx(Math.abs(v), 3)) + x, max = Math.max(...s.racines.map(r => s.racines.filter(x => x === r).length));
      return {
        formulas: [R`P=${s.k === 1 ? "" : s.k === -1 ? "-" : tx(s.k)}${facteurs}`, R`P=${(terme(s.k, "X^3") + terme(-s.k * S, "X^2") + terme(s.k * T, "X") + terme(-s.k * Q, "")).replace(/^\+/, "")}`, R`a+b+c=${tx(S)}\qquad ab+bc+ca=${tx(T)}\qquad abc=${tx(Q, 3)}`],
        steps: ["Relations coefficients-racines : le coefficient de \\(X^2\\) est \\(-k(a+b+c)\\), le terme constant est \\(-k\\,abc\\).", max === 1 ? "Racines simples : la courbe traverse l’axe à chaque racine." : max === 2 ? "En une racine double, P(r) = P'(r) = 0 : la courbe est tangente à l’axe et ne le traverse pas." : "En une racine triple, P(r) = P'(r) = P''(r) = 0 : la courbe traverse l’axe à plat."],
        status: { ok: null, text: max === 1 ? "Trois racines simples." : max === 2 ? "Une racine double : elle annule aussi la dérivée." : "Une racine triple." }
      };
    },
    legend: [[C.blue, "P"], [C.violet, "dérivée P'"], [C.green, "racine simple"], [C.red, "racine multiple"]],
    question: "Comment repérer une racine multiple en ne connaissant que P et P' ?",
    insight: "Les racines multiples de P sont les racines communes à P et P' : elles se trouvent avec le PGCD de P et P'."
  });

  /* ---------- Endomorphismes symétriques ---------- */
  add({
    id: "quadratique", category: "Algèbre", level: "Spé", chapter: "Réduction", title: "Matrice symétrique : les axes de la conique",
    desc: "La courbe ax² + 2bxy + cy² = 1 a deux axes perpendiculaires : ce sont les vecteurs propres.",
    controls: [
      { key: "b", type: "range", label: "Coefficient b", min: -3, max: 3, step: 0.25, value: 1, animate: true },
      { key: "a", type: "range", label: "Coefficient a", min: -3, max: 3, step: 0.25, value: 2 },
      { key: "c", type: "range", label: "Coefficient c", min: -3, max: 3, step: 0.25, value: 1 }
    ],
    view: () => ({ x: [-3.6, 3.6], y: [-2.4, 2.4], equal: true }),
    draw(P, s) {
      const v = P.bounds(), q = (x, y) => s.a * x * x + 2 * s.b * x * y + s.c * y * y, e = spectre(s);
      P.axes(); P.segments(M.contour(q, 1, [v.xmin, v.xmax, v.ymin, v.ymax], 150), { color: C.blue, width: 3 }); P.segments(M.contour(q, -1, [v.xmin, v.xmax, v.ymin, v.ymax], 150), { color: "muted/.7", width: 1.6 });
      e.forEach(([l, u], i) => { const n = i ? "green" : "amber", t = l > 1e-9 ? 1 / Math.sqrt(l) : 1; P.line([-9 * u[0], -9 * u[1]], [9 * u[0], 9 * u[1]], { color: n + "/.5", width: 1.5, dash: [6, 5] }); P.arrow([0, 0], [Math.min(t, 6) * u[0], Math.min(t, 6) * u[1]], { color: C[n], label: i ? "e₂" : "e₁" }); });
    },
    info(s) {
      const terme = (v, x) => !v ? "" : (v < 0 ? "-" : "+") + (Math.abs(v) === 1 && x ? "" : tx(Math.abs(v), 4)) + x;
      const e = spectre(s), [l1, l2] = e.map(x => x[0]), zero = x => Math.abs(x) < 1e-9, genre = l1 > 1e-9 && l2 > 1e-9 ? "ellipse" : l1 < -1e-9 && l2 < -1e-9 ? "vide" : zero(l1) || zero(l2) ? (l1 > 1e-9 || l2 > 1e-9 ? "droites" : "vide") : "hyperbole";
      return {
        formulas: [R`S=\begin{pmatrix}${tx(s.a)}&${tx(s.b)}\\ ${tx(s.b)}&${tx(s.c)}\end{pmatrix}\qquad\chi_S=X^2${terme(-(s.a + s.c), "X")}${terme(s.a * s.c - s.b * s.b, "")}`, R`\lambda_1${vaut(l1, 3)}\qquad\lambda_2${vaut(l2, 3)}`, R`\lambda_1X^2+\lambda_2Y^2=1\ \text{dans la base }(e_1,e_2)`],
        steps: ["Théorème spectral : une matrice symétrique réelle est diagonalisable dans une base orthonormée.", "Le terme 2bxy disparaît quand on prend les vecteurs propres pour axes.", genre === "ellipse" ? "Demi-axes : 1/√λ₁ ≈ " + f2(1 / Math.sqrt(l1), 3) + " et 1/√λ₂ ≈ " + f2(1 / Math.sqrt(l2), 3) + "." : "Le signe des valeurs propres donne la nature de la courbe."],
        status: { ok: genre === "ellipse", text: { ellipse: "Deux valeurs propres strictement positives : la courbe est une ellipse, S est définie positive.", hyperbole: "Valeurs propres de signes contraires : la courbe est une hyperbole.", droites: "Une valeur propre nulle : la courbe est formée de deux droites parallèles.", vide: "Aucune valeur propre strictement positive : l’équation n’a pas de solution." }[genre] }
      };
    },
    legend: [[C.blue, "q(x, y) = 1"], ["muted/.7", "q(x, y) = −1"], [C.amber, "premier axe propre"], [C.green, "second axe propre"]],
    question: "Pour quelles valeurs de b la courbe reste-t-elle une ellipse quand a = 2 et c = 1 ?",
    insight: "Il faut ac − b² > 0, c’est-à-dire un déterminant strictement positif (avec a > 0) : ici |b| < √2."
  });
  // Valeurs propres décroissantes et base orthonormée de vecteurs propres d'une matrice symétrique [a b ; b c].
  function spectre({ a, b, c }) {
    const m = (a + c) / 2, d = Math.hypot((a - c) / 2, b), t = d < 1e-12 ? 0 : Math.atan2(b, (a - c) / 2) / 2;
    return [[m + d, [Math.cos(t), Math.sin(t)]], [m - d, [-Math.sin(t), Math.cos(t)]]];
  }

  /* ---------- Intégrales impropres ---------- */
  add({
    id: "impropre", category: "Analyse", level: "Spé", chapter: "Intégration", title: "Une aire infiniment longue peut-elle être finie ?",
    desc: "Repousse la borne A vers l’infini : selon α, l’aire se stabilise ou grandit sans fin.",
    controls: [
      { key: "e", type: "range", label: "Borne A", min: 0.1, max: 6, step: 0.1, value: 1, animate: true, format: v => { const a = 10 ** v; return a < 100 ? f2(a, 1) : f2(Number(a.toPrecision(2)), 0); } },
      { key: "alpha", type: "range", label: "Exposant α", min: 0.25, max: 3, step: 0.25, value: 2 }
    ],
    view: () => ({ x: [-.8, 21], y: [-.12, 1.2] }),
    draw(P, s) {
      const A = 10 ** s.e, f = x => x ** -s.alpha, v = P.bounds(), fin = Math.min(A, v.xmax);
      P.axes({ xLabel: "t", yLabel: "1/tᵅ" }); if (fin > 1) P.polygon(sousCourbe(f, 1, fin, 140), { fill: "blue/.28" });
      P.fn(f, { color: C.blue, width: 3, from: .3 }); P.line([1, 0], [1, 1], { color: C.text, width: 2 });
      if (A <= v.xmax) { P.line([A, 0], [A, Math.max(f(A), .05)], { color: C.amber, width: 2.6 }); P.text([A, 0], "A", { color: C.amber, align: "center", dy: -22, dx: 12, size: 18 }); } else P.text([v.xmax, .16], "A = " + f2(Number(A.toPrecision(2)), 0) + " →", { color: C.amber, align: "right", dx: -10, size: 17 });
      // Jauge de l'aire, limitée à 6.
      const aire = M.aireRiemann(s.alpha, A), limite = s.alpha > 1 ? 1 / (s.alpha - 1) : null, u = x => 8 + 12 * Math.min(x, 6) / 6;
      P.polygon([[8, .78], [20, .78], [20, .88], [8, .88]], { fill: "muted/.12", color: C.muted, width: 1.4 }); P.polygon([[8, .78], [u(aire), .78], [u(aire), .88], [8, .88]], { fill: "blue/.7" }); P.text([8, .88], "aire ≈ " + f2(aire, 3), { color: C.blue, dy: -22, size: 18 });
      if (limite !== null) { P.line([u(limite), .74], [u(limite), .92], { color: C.green, width: 3 }); P.text([u(limite), .74], "limite", { color: C.green, align: "center", dy: 13, size: 16 }); }
    },
    info(s) {
      const A = 10 ** s.e, aire = M.aireRiemann(s.alpha, A), ok = s.alpha > 1;
      return {
        formulas: [s.alpha === 1 ? R`\displaystyle\int_1^A\dfrac{dt}t=\ln A${vaut(aire, 3)}` : R`\displaystyle\int_1^A\dfrac{dt}{t^{${tx(s.alpha)}}}=\dfrac{A^{${tx(1 - s.alpha)}}-1}{${tx(1 - s.alpha)}}${vaut(aire, 3)}`, ok ? R`\displaystyle\int_1^{+\infty}\dfrac{dt}{t^{${tx(s.alpha)}}}=\dfrac1{${tx(s.alpha)}-1}${Number.isInteger(100 / (s.alpha - 1)) ? "=" : R`\approx`}${tx(1 / (s.alpha - 1), 3)}` : R`\displaystyle\int_1^A\dfrac{dt}{t^{${tx(s.alpha)}}}\xrightarrow[A\to+\infty]{}+\infty`],
        steps: ["Critère de Riemann : l’intégrale de 1/tᵅ sur [1 ; +∞[ converge si et seulement si α > 1.", s.alpha === 1 ? "Cas limite : ln A tend vers +∞, mais très lentement. À l’œil, l’aire semble se stabiliser : seul le calcul tranche." : ok ? "Plus α est grand, plus la courbe s’écrase vite et plus l’aire est petite." : "La fonction tend vers 0, et pourtant l’aire est infinie : tendre vers 0 ne suffit pas."],
        status: { ok, text: ok ? "✓ α > 1 : l’intégrale converge." : "α ≤ 1 : l’intégrale diverge." }
      };
    },
    legend: [[C.blue, "aire entre 1 et A"], [C.amber, "borne A"], [C.green, "aire limite, si elle existe"]],
    question: "La courbe de 1/t et celle de 1/t² se ressemblent : pourquoi l’une donne-t-elle une aire infinie et pas l’autre ?",
    insight: "Ce qui compte est la vitesse à laquelle la fonction tend vers 0 : 1/t est exactement à la frontière."
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
