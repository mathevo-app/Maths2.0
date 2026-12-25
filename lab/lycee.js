/* Expériences du lycée : fonctions, suites, géométrie repérée, probabilités, complexes et espace. */
(function (root) {
  "use strict";
  const M = root.MathEvoLabMath, add = root.MathEvoLab.register, { C, R, tx, f2, borne, cran, affine, plus, entre, vecteur, cercle, droit, exact, vaut, dit } = root.MathEvoLab.outils;
  const RAD = Math.PI / 180, INF = Infinity;
  // Polynôme écrit comme en classe : coefficients du plus haut degré au plus bas.
  const polynome = coefs => { const n = coefs.length - 1, t = coefs.map((c, i) => { const d = n - i; if (!c) return ""; const a = Math.abs(c), x = d === 0 ? "" : d === 1 ? "x" : "x^" + d; return (c < 0 ? "-" : "+") + (a === 1 && d ? "" : tx(a)) + x; }).join(""); return t ? t.replace(/^\+/, "") : "0"; };

  /* ---------- Seconde : inéquations et valeur absolue ---------- */
  function texBorne(cle, v, k) {
    if (v === INF) return R`+\infty`; if (v === -INF) return R`-\infty`; if (!v) return "0";
    const s = v < 0 ? "-" : "", rond = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;
    if (cle === "carre") return rond(v) ? tx(v) : s + R`\sqrt{${tx(k)}}`;
    if (cle === "cube") return rond(v) ? tx(v) : s + R`\sqrt[3]{${tx(Math.abs(k))}}`;
    if (cle === "inverse") { const n = 4, d = Math.round(Math.abs(4 * k)), g = M.pgcd(n, d); return s + (d / g === 1 ? n / g : R`\dfrac{${n / g}}{${d / g}}`); }
    return tx(v, 4);
  }
  const texIntervalles = (liste, cle, k) => !liste.length ? R`\varnothing` : liste.length === 1 && liste[0][0] === -INF && liste[0][1] === INF ? R`\mathbb R` : liste.map(([a, b, g, d]) => a === b ? R`\{${texBorne(cle, a, k)}\}` : R`\left${g ? "[" : "]"}${texBorne(cle, a, k)}\,;\,${texBorne(cle, b, k)}\right${d ? "]" : "["}`).join(R`\cup`);
  function surAxe(P, liste, couleur) {
    const v = P.bounds();
    for (const [a, b, g, d] of liste) {
      const x = Math.max(a, v.xmin), y = Math.min(b, v.xmax);
      if (y > x) P.line([x, 0], [y, 0], { color: couleur, width: 6 });
      if (a !== -INF) P.point([a, 0], { color: couleur, r: 6, hollow: !g }); if (b !== INF && b !== a) P.point([b, 0], { color: couleur, r: 6, hollow: !d });
    }
  }
  const NOMS = { carre: "x²", inverse: "1/x", racine: "√x", cube: "x³", absolue: "|x|" };
  add({
    id: "reference", category: "Analyse", level: "Seconde", chapter: "Fonctions", title: "Lire une inéquation sur une courbe",
    desc: "Monte ou descends la droite y = k : les solutions s’allument sur l’axe des abscisses.",
    controls: [
      { key: "fonction", type: "select", label: "Fonction de référence", value: "carre", options: Object.entries(NOMS) },
      { key: "sens", type: "select", label: "On cherche les x tels que", value: "le", options: [["le", "f(x) ≤ k"], ["ge", "f(x) ≥ k"]] },
      { key: "k", type: "range", label: "Hauteur k", min: -4, max: 4, step: 0.25, value: 2, animate: true }
    ],
    view: () => ({ x: [-6, 6], y: [-4.8, 5.2] }),
    draw(P, s) {
      const e = M.REFERENCES[s.fonction], b = P.bounds(), S = M.inequation(s.fonction, s.sens, s.k);
      P.axes();
      const bas = s.sens === "le"; P.polygon([[b.xmin, s.k], [b.xmax, s.k], [b.xmax, bas ? b.ymin : b.ymax], [b.xmin, bas ? b.ymin : b.ymax]], { fill: "amber/.07" });
      P.fn(e.f, { color: C.blue, width: 2.4, from: e.domaine[0] });
      for (const [a, c] of S) if (c > a) P.fn(e.f, { color: C.green, width: 4.5, from: Math.max(a, e.domaine[0]), to: c });
      P.line([b.xmin, s.k], [b.xmax, s.k], { color: C.amber, width: 2.2 }); P.text([b.xmax, s.k], "y = " + f2(s.k), { color: C.amber, align: "right", dx: -10, dy: -14, size: 17 });
      S.forEach(([a, c]) => [a, c].forEach(x => { if (Number.isFinite(x) && Number.isFinite(e.f(x)) && Math.abs(e.f(x) - s.k) < 1e-6) P.line([x, 0], [x, s.k], { color: C.green, width: 1.4, dash: [5, 5] }); }));
      surAxe(P, S, C.green);
    },
    handles: s => [{ id: "k", x: 0, y: s.k, color: C.amber, move: (x, y) => { s.k = cran(y, .25, -4, 4); } }],
    info(s) {
      const S = M.inequation(s.fonction, s.sens, s.k), e = M.REFERENCES[s.fonction];
      return {
        formulas: [R`${e.tex}${s.sens === "le" ? R`\leqslant` : R`\geqslant`} ${tx(s.k)}`, R`S=${texIntervalles(S, s.fonction, s.k)}`],
        steps: ["On repère la partie de la courbe située " + (s.sens === "le" ? "sous" : "au-dessus de") + " la droite, puis on lit les abscisses correspondantes.", { carre: "La fonction carré n’est jamais négative : si k < 0, l’inéquation n’a pas de solution ou elle est toujours vraie.", inverse: "0 est une valeur interdite : il reste toujours exclu.", racine: "La racine carrée n’est définie que pour x ≥ 0 : les solutions restent dans [0 ; +∞[.", cube: "La fonction cube est croissante sur tout ℝ : une seule borne suffit.", absolue: "|x| est la distance de x à 0." }[s.fonction]],
        status: S.length ? { ok: null, text: S.length > 1 ? "Les solutions forment deux intervalles." : S[0][0] === S[0][1] ? "Une seule solution." : "Les solutions forment un seul intervalle." } : { ok: false, text: "Aucune solution : la courbe ne passe jamais sous cette droite." }
      };
    },
    legend: [[C.blue, "courbe de f"], [C.amber, "droite y = k"], [C.green, "solutions"]],
    question: "Pourquoi « x² ≤ 4 donc x ≤ 2 » est-il faux ?",
    insight: "Une inéquation se résout avec la courbe entière : pour le carré, les solutions sont symétriques par rapport à 0."
  });

  add({
    id: "distance", category: "Algèbre", level: "Seconde", chapter: "Nombres et intervalles", title: "Valeur absolue : une distance sur la droite",
    desc: "|x − a| est la distance entre x et a : règle le centre et le rayon.",
    controls: [
      { key: "centre", type: "range", label: "Centre \\(a\\)", min: -4, max: 4, step: 0.5, value: 1, animate: true },
      { key: "rayon", type: "range", label: "Rayon r", min: 0, max: 4, step: 0.5, value: 2 },
      { key: "sens", type: "select", label: "Condition", value: "le", options: [["le", "distance ≤ r"], ["ge", "distance ≥ r"]] }
    ],
    view: () => ({ x: [-8.5, 8.5], y: [-1.7, 5.6] }),
    draw(P, s) {
      const b = P.bounds(), g = s.centre - s.rayon, d = s.centre + s.rayon, S = s.sens === "le" ? [[g, d, true, true]] : s.rayon ? [[-INF, g, false, true], [d, INF, true, false]] : [[-INF, INF, false, false]];
      P.axes(); P.fn(x => Math.abs(x - s.centre), { color: C.blue, width: 2.8 });
      P.line([b.xmin, s.rayon], [b.xmax, s.rayon], { color: C.amber, width: 2.2 });
      for (const x of [g, d]) P.line([x, 0], [x, s.rayon], { color: C.green, width: 1.4, dash: [5, 5] });
      surAxe(P, S, C.green);
      if (s.rayon) { P.arrow([s.centre, -.85], [g, -.85], { color: C.violet }); P.arrow([s.centre, -.85], [d, -.85], { color: C.violet }); P.text([s.centre - s.rayon / 2, -.85], "r", { color: C.violet, align: "center", dy: 14, size: 17 }); P.text([s.centre + s.rayon / 2, -.85], "r", { color: C.violet, align: "center", dy: 14, size: 17 }); }
      P.text([s.centre, 0], "a", { color: C.violet, align: "center", dy: -30, size: 19 });
    },
    handles: s => [{ id: "a", x: s.centre, y: 0, color: C.violet, move: x => { s.centre = cran(x, .5, -4, 4); } }, { id: "r", x: s.centre + s.rayon, y: s.rayon, color: C.amber, move: x => { s.rayon = cran(x - s.centre, .5, 0, 4); } }],
    info(s) {
      const g = tx(s.centre - s.rayon), d = tx(s.centre + s.rayon), a = s.centre === 0 ? "|x|" : `|x${plus(-s.centre)}|`;
      return {
        formulas: s.sens === "le" ? [R`${a}\leqslant${tx(s.rayon)}\iff ${g}\leqslant x\leqslant${d}`, s.rayon ? R`S=[${g}\,;\,${d}]` : R`S=\{${g}\}`] : [R`${a}\geqslant${tx(s.rayon)}\iff x\leqslant${g}\ \text{ou}\ x\geqslant${d}`, s.rayon ? R`S=\left]-\infty\,;\,${g}\right]\cup\left[${d}\,;\,+\infty\right[` : R`S=\mathbb R`],
        steps: ["|x − a| = x − a si x ≥ a, et a − x sinon : c’est toujours un nombre positif, une distance.", s.sens === "le" ? "Être à une distance inférieure à r du centre, c’est être dans l’intervalle : une condition « et »." : "Être loin du centre, c’est être à gauche ou à droite : une condition « ou », donc deux intervalles."], status: null
      };
    },
    legend: [[C.blue, "distance de \\(x\\) à \\(a\\)"], [C.amber, "rayon r"], [C.green, "solutions"]],
    question: "Quelle inéquation avec une valeur absolue décrit l’intervalle [3 ; 11] ?",
    insight: "Le centre est le milieu de l’intervalle et le rayon la moitié de sa longueur : ici |x − 7| ≤ 4."
  });

  /* ---------- Seconde : vecteurs ---------- */
  const moins = (p, q) => [p[0] - q[0], p[1] - q[1]], plusV = (p, q) => [p[0] + q[0], p[1] + q[1]], tire = (s, cle, couleur) => ({ id: cle, x: s[cle][0], y: s[cle][1], color: couleur, move: (x, y) => { s[cle] = [cran(x, .5, -7, 7), cran(y, .5, -4.5, 4.5)]; } });
  add({
    id: "chasles", category: "Algèbre", level: "Seconde", chapter: "Vecteurs et droites", title: "Vecteurs : relation de Chasles et points alignés",
    desc: "Déplace les trois points : aller de A à B puis de B à C, c’est aller de A à C.",
    state: () => ({ pa: [-4, -2], pb: [0, 2], pc: [4, -1] }),
    controls: [
      { key: "mode", type: "select", label: "Observer", value: "somme", options: [["somme", "Somme de vecteurs"], ["aligne", "Points alignés"]] },
      { key: "k", type: "range", label: "Point \\(M\\) tel que \\(\\overrightarrow{AM}=k\\,\\overrightarrow{AB}\\)", min: -1, max: 2, step: 0.25, value: 0.5, animate: true },
      { key: "para", type: "toggle", label: "Compléter le parallélogramme ABCD", value: false }
    ],
    view: () => ({ x: [-7.5, 7.5], y: [-5, 5], equal: true }),
    draw(P, s) {
      const { pa: A, pb: B, pc: D } = s, u = moins(B, A), m = [A[0] + s.k * u[0], A[1] + s.k * u[1]], E = plusV(A, moins(D, B));
      P.axes();
      if (s.para) { P.polygon([A, B, D, E], { fill: "violet/.1", color: "violet/.6", width: 1.6, dash: [6, 5] }); P.point(E, { color: C.violet }); P.text(E, "D", { dx: 10, dy: 14, size: 18 }); }
      if (s.mode === "aligne") { P.polygon([A, B, plusV(B, moins(D, A)), D], { fill: "red/.12" }); P.arrow(A, B, { color: C.blue }); P.arrow(A, D, { color: C.green }); }
      else { P.arrow(A, B, { color: C.blue }); P.arrow(B, D, { color: C.amber }); P.arrow(A, D, { color: C.green }); }
      P.point(m, { color: C.violet, r: 6 }); P.text(m, "M", { color: C.violet, dx: -10, dy: -14, align: "right", size: 18 });
      for (const [p, n, dy] of [[A, "A", 24], [B, "B", -24], [D, "C", 24]]) P.text(p, n, { align: "center", dy, size: 18 });
    },
    handles: s => [tire(s, "pa", C.blue), tire(s, "pb", C.amber), tire(s, "pc", C.green)],
    info(s) {
      const u = moins(s.pb, s.pa), v = moins(s.pc, s.pb), w = moins(s.pc, s.pa), d = u[0] * w[1] - u[1] * w[0], m = [s.pa[0] + s.k * u[0], s.pa[1] + s.k * u[1]];
      return {
        formulas: s.mode === "somme" ? [R`\overrightarrow{AB}+\overrightarrow{BC}=${vecteur(u)}+${vecteur(v)}=${vecteur(w)}=\overrightarrow{AC}`, R`\overrightarrow{AM}=${tx(s.k)}\,\overrightarrow{AB}\qquad M(${tx(m[0], 3)}\,;\,${tx(m[1], 3)})`] : [R`\overrightarrow{AB}${vecteur(u)}\qquad\overrightarrow{AC}${vecteur(w)}`, R`\det(\overrightarrow{AB},\overrightarrow{AC})=${entre(u[0])}\times${entre(w[1])}-${entre(u[1])}\times${entre(w[0])}=${tx(d)}`],
        steps: s.mode === "somme" ? ["Coordonnées de AB : on soustrait les coordonnées de A à celles de B, toujours « arrivée moins départ ».", "M est sur la droite (AB) quel que soit k : les vecteurs AM et AB sont colinéaires."] : ["Le parallélogramme rouge s’aplatit quand A, B et C s’alignent : le déterminant devient nul.", "Le déterminant compare les produits en croix : il est nul exactement quand les coordonnées sont proportionnelles."],
        status: s.mode === "aligne" ? { ok: d === 0, text: d === 0 ? "✓ Déterminant nul : A, B et C sont alignés." : "Déterminant non nul : A, B et C ne sont pas alignés." } : null
      };
    },
    legend: [[C.blue, "vecteur AB"], [C.amber, "vecteur BC"], [C.green, "vecteur AC"], [C.violet, "point M, point D"]],
    question: "Pour quelle valeur de k le point M est-il le symétrique de B par rapport à A ?",
    insight: "ABCD est un parallélogramme exactement quand les vecteurs AB et DC sont égaux : attention à l’ordre des lettres."
  });

  /* ---------- Première : second degré ---------- */
  add({
    id: "parabole", category: "Algèbre", level: "Première", chapter: "Second degré", title: "Parabole : sommet, racines et signe",
    desc: "Change \\(a\\), \\(b\\) et \\(c\\), ou déplace le sommet, et surveille le discriminant.",
    controls: [
      { key: "a", type: "range", label: "Coefficient a", min: -2, max: 2, step: 0.25, value: 0.5, animate: true },
      { key: "b", type: "range", label: "Coefficient b", min: -5, max: 5, step: 0.25, value: -1 },
      { key: "c", type: "range", label: "Coefficient c", min: -6, max: 6, step: 0.25, value: -2.5 }
    ],
    view: () => ({ x: [-7, 7], y: [-7, 7] }),
    draw(P, s) {
      const { a, b, c } = s, f = x => a * x * x + b * x + c, v = P.bounds(), D = b * b - 4 * a * c, x0 = -b / (2 * a);
      P.axes();
      const racines = a ? (D > 1e-12 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q) : Math.abs(D) <= 1e-12 ? [x0] : []) : b ? [-c / b] : [];
      const bornes = [v.xmin, ...racines.filter(x => x > v.xmin && x < v.xmax), v.xmax];
      for (let i = 0; i + 1 < bornes.length; i++) { const y = f((bornes[i] + bornes[i + 1]) / 2); if (y) P.line([bornes[i], 0], [bornes[i + 1], 0], { color: y > 0 ? "green/.75" : "red/.75", width: 5 }); }
      if (a) { P.line([x0, v.ymin], [x0, v.ymax], { color: C.violet, width: 1.4, dash: [6, 5] }); }
      P.fn(f, { color: C.blue, width: 3 });
      racines.forEach((x, i) => { P.point([x, 0], { color: C.amber, r: 7 }); P.text([x, 0], racines.length > 1 ? ["x₁", "x₂"][i] : "x₀", { color: C.amber, align: "center", dy: a > 0 ? 24 : -24, dx: racines.length > 1 ? (i ? 14 : -14) : 0, size: 18 }); });
      P.point([0, c], { color: C.text, r: 4 });
    },
    handles: s => s.a ? [{ id: "sommet", x: -s.b / (2 * s.a), y: s.c - s.b * s.b / (4 * s.a), color: C.violet, move: (x, y) => { const al = cran(x, .25, -6, 6), be = cran(y, .25, -6, 6); s.b = cran(-2 * s.a * al, .25, -5, 5); s.c = cran(be + s.a * al * al, .25, -6, 6); } }] : [],
    info(s) {
      const { a, b, c } = s, D = b * b - 4 * a * c;
      if (!a) return { formulas: [R`f(x)=${polynome([b, c])}`], steps: ["Avec a = 0, il n’y a plus de terme en x² : la courbe est une droite."], status: { ok: false, text: "a = 0 : ce n’est plus une fonction du second degré." } };
      const al = -b / (2 * a), be = c - b * b / (4 * a), carre = al === 0 ? "x^2" : R`\left(x${plus(-al)}\right)^2`, r = Math.sqrt(Math.max(0, D));
      return {
        formulas: [R`f(x)=${polynome([a, b, c])}`, R`f(x)=${a === 1 ? "" : a === -1 ? "-" : tx(a)}${carre}${be ? plus(be) : ""}\qquad S(${tx(al)}\,;\,${tx(be)})`, R`\Delta=b^2-4ac=${tx(D, 3)}`].concat(D > 1e-12 ? [R`x=\dfrac{-b\pm\sqrt\Delta}{2a}\ :\quad x_1${vaut(Math.min((-b - r) / (2 * a), (-b + r) / (2 * a)))}\quad x_2${vaut(Math.max((-b - r) / (2 * a), (-b + r) / (2 * a)))}`] : []),
        steps: [a > 0 ? "a > 0 : la parabole est tournée vers le haut, le sommet est un minimum." : "a < 0 : la parabole est tournée vers le bas, le sommet est un maximum.", D > 1e-12 ? "\\(f(x)\\) est du signe de \\(a\\) à l’extérieur des racines, et du signe contraire entre elles." : "\\(f(x)\\) garde le signe de \\(a\\)" + (D < -1e-12 ? " pour tout réel \\(x\\)." : ", sauf en la racine, où elle s’annule.")],
        status: { ok: D > -1e-12, text: D > 1e-12 ? "Δ > 0 : deux racines." : D < -1e-12 ? "Δ < 0 : aucune racine réelle, la courbe ne coupe pas l’axe." : "Δ = 0 : une racine double, la courbe touche l’axe au sommet." }
      };
    },
    legend: [[C.violet, "sommet et axe de symétrie"], [C.amber, "racines"], [C.green, "f(x) > 0"], [C.red, "f(x) < 0"]],
    question: "Sans calculer \\(\\Delta\\), comment savoir qu’il y a deux racines quand \\(a\\) et \\(c\\) sont de signes contraires ?",
    insight: "Si \\(a\\) et \\(c\\) sont de signes contraires, \\(-4ac\\) est positif, donc \\(\\Delta=b^2-4ac\\) l’est aussi."
  });

  /* ---------- Première : suites ---------- */
  const RECURRENCES = {
    affine: { nom: "u ↦ a·u + b", f: s => u => s.a * u + s.b, tex: s => affine(s.a, s.b, "u_n"), fixe: s => s.a === 1 ? null : s.b / (1 - s.a) },
    racine: { nom: "u ↦ √(u + 2)", f: () => u => Math.sqrt(Math.max(0, u + 2)), tex: () => R`\sqrt{u_n+2}`, fixe: () => 2 },
    cosinus: { nom: "u ↦ cos u", f: () => Math.cos, tex: () => R`\cos(u_n)`, fixe: () => 0.7390851332151607 }
  };
  const depart = s => s.fonction === "racine" ? Math.max(-2, s.u0) : s.u0;
  add({
    id: "escalier", category: "Analyse", level: "Première", chapter: "Suites", title: "Suite récurrente : l’escalier entre deux courbes",
    desc: "On monte à la courbe, on file à la droite y = x, et on recommence : chaque marche est un terme.",
    controls: [
      { key: "fonction", type: "select", label: "Fonction f", value: "affine", options: Object.entries(RECURRENCES).map(([k, v]) => [k, v.nom]) },
      { key: "a", type: "range", label: "Coefficient a", min: -1.2, max: 1.2, step: 0.1, value: 0.8, animate: true, visible: s => s.fonction === "affine" },
      { key: "b", type: "range", label: "Constante b", min: -3, max: 3, step: 0.5, value: 1, visible: s => s.fonction === "affine" },
      { key: "u0", type: "range", label: "Premier terme u₀", min: -4, max: 6, step: 0.25, value: -3 },
      { key: "n", type: "range", label: "Nombre de marches", min: 1, max: 20, step: 1, value: 8, animate: true, duration: 6 }
    ],
    view: () => ({ x: [-5.5, 8], y: [-4.6, 7] }),
    draw(P, s) {
      const e = RECURRENCES[s.fonction], f = e.f(s), u = M.recurrence(f, depart(s), s.n), l = e.fixe(s), chemin = [[u[0], 0]];
      P.axes({ xLabel: "uₙ", yLabel: "uₙ₊₁" });
      P.fn(x => x, { color: C.muted, width: 1.8 }); P.fn(f, { color: C.blue, width: 2.8, from: s.fonction === "racine" ? -2 : undefined });
      for (let k = 0; k < s.n; k++) chemin.push([u[k], u[k + 1]], [u[k + 1], u[k + 1]]);
      P.polyline(chemin, { color: C.amber, width: 2.2 });
      if (l !== null) { P.point([l, l], { color: C.green, r: 7 }); P.text([l, l], "ℓ", { color: C.green, dx: 10, dy: 16, size: 19 }); }
      const b = P.bounds(); u.slice(0, 5).forEach((x, k) => { if (x > b.xmin && x < b.xmax && (k === 0 || Math.abs(x - u[k - 1]) > .45)) { P.line([x, -.1], [x, .1], { color: C.amber, width: 2 }); P.text([x, 0], "u" + "₀₁₂₃₄"[k], { color: C.amber, align: "center", dy: 27, size: 17 }); } });
    },
    handles: s => [{ id: "u0", x: depart(s), y: 0, color: C.violet, move: x => { s.u0 = cran(x, .25, -4, 6); } }],
    info(s) {
      const e = RECURRENCES[s.fonction], u = M.recurrence(e.f(s), depart(s), 20), l = e.fixe(s), aff = s.fonction === "affine", geo = aff && s.a !== 1, stable = l !== null && Math.abs(u[0] - l) < 1e-12;
      return {
        formulas: [R`u_{n+1}=${e.tex(s)}\qquad u_0=${tx(u[0])}`, [1, 2, 3, 4].map(k => R`u_${k}${vaut(u[k], 3)}`).join(R`\quad `)].concat(geo ? [R`u_n=${tx(l)}${u[0] - l < 0 ? "-" : "+"}${tx(Math.abs(u[0] - l), 3)}\times${s.a < 0 ? "(" + tx(s.a) + ")" : tx(s.a)}^{n}`] : aff ? [R`u_n=${tx(u[0])}${plus(s.b)}\,n`] : []),
        steps: [aff && s.a === 1 ? "a = 1 : on ajoute toujours b, la suite est arithmétique." : l !== null ? "Le point fixe ℓ " + dit(l, 3) + " vérifie f(ℓ) = ℓ : si la suite converge, c’est vers lui." : "", geo ? "La suite uₙ − ℓ est géométrique de raison a = " + f2(s.a) + "." : aff ? "" : s.fonction === "racine" ? "L’escalier monte ou descend sans jamais traverser le point fixe : la suite est monotone." : "Le chemin tourne autour du point fixe : les termes sont tantôt au-dessus, tantôt au-dessous."].filter(Boolean),
        status: stable ? { ok: true, text: "La suite part du point fixe : elle est constante." } : aff && Math.abs(s.a) >= 1 ? { ok: false, text: s.a === 1 ? (s.b ? "Suite arithmétique de raison " + f2(s.b) + " : elle n’a pas de limite finie." : "b = 0 : la suite est constante.") : s.a === -1 ? "a = −1 : la suite saute entre deux valeurs, elle ne converge pas." : "|a| > 1 : l’écart au point fixe grandit, la suite diverge." } : { ok: true, text: "✓ La suite converge vers ℓ " + dit(l, 3) + "." }
      };
    },
    legend: [[C.blue, "courbe de f"], [C.muted, "droite y = x"], [C.amber, "termes de la suite"], [C.green, "point fixe ℓ"]],
    question: "Avec \\(a\\) négatif, pourquoi l’escalier devient-il une spirale ?",
    insight: "On multiplie l’écart au point fixe par \\(a\\) à chaque étape : si \\(|a|<1\\), il s’éteint ; si \\(a\\) est négatif, il change de signe à chaque fois."
  });

  /* ---------- Première : exponentielle ---------- */
  add({
    id: "exponentielle", category: "Analyse", level: "Première", chapter: "Exponentielle", title: "Pourquoi le nombre e ? La pente égale à la hauteur",
    desc: "Change la base q : pour une seule valeur, la courbe des pentes se confond avec la courbe elle-même.",
    controls: [
      { key: "q", type: "range", label: "Base q", min: 1.2, max: 4, step: 0.05, value: 2, animate: true, format: v => Math.abs(v - Math.E) < 1e-9 ? "e ≈ 2,718" : f2(v), onChange: s => { if (Math.abs(s.q - Math.E) < .03) s.q = Math.E; } },
      { key: "x0", type: "range", label: "Point de la courbe", min: -2.5, max: 1.5, step: 0.1, value: 0.5 }
    ],
    view: () => ({ x: [-3.6, 3.2], y: [-.9, 6.6] }),
    draw(P, s) {
      const f = x => Math.pow(s.q, x), l = Math.log(s.q), y = f(s.x0), m = l * y;
      P.axes(); P.fn(x => l * f(x), { color: C.amber, width: 3, dash: [8, 6] }); P.fn(f, { color: C.blue, width: 3 });
      P.fn(x => y + m * (x - s.x0), { color: C.violet, width: 2 });
      P.line([s.x0, 0], [s.x0, y], { color: C.blue, width: 1.6, dash: [4, 4] }); P.line([s.x0, y], [s.x0 + 1, y], { color: C.muted, width: 1.6 }); P.line([s.x0 + 1, y], [s.x0 + 1, y + m], { color: C.amber, width: 3.4 });
      P.text([s.x0 + 1, y + m / 2], "pente " + f2(m), { color: C.amber, dx: 10, size: 17 }); P.text([s.x0, y / 2], "hauteur " + f2(y), { color: C.blue, dx: 9, size: 17 });
      P.point([0, 1], { color: C.text, r: 4 });
    },
    handles: s => [{ id: "point", x: s.x0, y: Math.pow(s.q, s.x0), color: C.violet, move: x => { s.x0 = cran(x, .1, -2.5, 1.5); } }],
    info(s) {
      const l = Math.log(s.q), y = Math.pow(s.q, s.x0), ok = Math.abs(s.q - Math.E) < 1e-9, q = ok ? "e" : tx(s.q);
      return {
        formulas: [R`f(x)=${q}^x\qquad f'(x)${ok ? "=" + q + "^x" : R`${vaut(l, 3)}\times${q}^x`}`, R`f(${tx(s.x0)})${vaut(y, 3)}\qquad f'(${tx(s.x0)})${vaut(l * y, 3)}`],
        steps: ["Pour toute base q, la pente est proportionnelle à la hauteur : le rapport vaut toujours " + f2(l, 3) + " ici.", ok ? "Avec la base e, ce rapport vaut exactement 1." : l < 1 ? "La courbe des pentes est sous la courbe : il faut augmenter q." : "La courbe des pentes est au-dessus de la courbe : il faut diminuer q."],
        status: { ok, text: ok ? "✓ Les deux courbes se confondent : la fonction exponentielle est sa propre dérivée." : "Pente ÷ hauteur ≈ " + f2(l, 3) + " : ce n’est pas encore 1." }
      };
    },
    legend: [[C.blue, "f(x) = qˣ"], [C.amber, "pente de la tangente"], [C.violet, "tangente"]],
    question: "Entre quelles valeurs de q le rapport pente ÷ hauteur passe-t-il de moins de 1 à plus de 1 ?",
    insight: "Le nombre e est choisi pour cela : exp est la seule fonction dérivable qui vérifie f' = f et f(0) = 1."
  });

  /* ---------- Première : droites et cercles ---------- */
  add({
    id: "cercle", category: "Géométrie", level: "Première", chapter: "Géométrie repérée", title: "Droite et cercle : combien de points communs ?",
    desc: "Compare la distance du centre à la droite avec le rayon.",
    state: () => ({ centre: [1, .5] }),
    controls: [
      { key: "p", type: "range", label: "Droite : ordonnée à l’origine", min: -5, max: 5, step: 0.25, value: 1.5, animate: true },
      { key: "m", type: "range", label: "Droite : coefficient directeur", min: -3, max: 3, step: 0.25, value: 0.5 },
      { key: "r", type: "range", label: "Rayon du cercle", min: 0.5, max: 4, step: 0.25, value: 2.5 }
    ],
    view: () => ({ x: [-7.5, 7.5], y: [-5, 5], equal: true }),
    draw(P, s) {
      const [a, b] = s.centre, e = (s.m * a - b + s.p) / (s.m * s.m + 1), H = [a - s.m * e, b + e], d = Math.hypot(H[0] - a, H[1] - b), n = 1 / Math.hypot(1, s.m), g = Math.sqrt(Math.max(0, s.r ** 2 - d ** 2));
      P.axes(); P.polygon(cercle(s.centre, s.r), { fill: "blue/.08", color: C.blue, width: 2.8 }); P.fn(x => s.m * x + s.p, { color: C.amber, width: 2.6 });
      P.line(s.centre, H, { color: C.violet, width: 2.4 }); if (d > .35) droit(P, H, moins(s.centre, H), [1, s.m], .25);
      P.text([(a + H[0]) / 2, (b + H[1]) / 2], "d", { color: C.violet, dx: 9, dy: -5, size: 18 });
      if (Math.abs(d - s.r) < 1e-9) P.point(H, { color: C.green, r: 7 }); else if (d < s.r) for (const k of [-1, 1]) P.point([H[0] + k * g * n, H[1] + k * g * n * s.m], { color: C.green, r: 7 });
      P.text(s.centre, "Ω", { align: "center", dy: 26, size: 18 });
    },
    handles: s => [{ id: "centre", x: s.centre[0], y: s.centre[1], color: C.blue, move: (x, y) => { s.centre = [cran(x, .5, -5, 5), cran(y, .5, -4, 4)]; } }, { id: "p", x: 0, y: s.p, color: C.amber, move: (x, y) => { s.p = cran(y, .25, -5, 5); } }],
    info(s) {
      const [a, b] = s.centre, d = Math.abs(s.m * a - b + s.p) / Math.hypot(1, s.m), n = Math.abs(d - s.r) < 1e-9 ? 1 : d < s.r ? 2 : 0, terme = (v, l) => v === 0 ? l + "^2" : `(${l}${plus(-v)})^2`;
      return {
        formulas: [R`${terme(a, "x")}+${terme(b, "y")}=${tx(s.r ** 2, 4)}`, R`y=${affine(s.m, s.p)}`, R`d=\dfrac{|ma-b+p|}{\sqrt{m^2+1}}${vaut(d, 3)}\qquad r=${tx(s.r)}`],
        steps: ["Le point du cercle le plus proche se trouve sur la perpendiculaire à la droite passant par le centre.", "Remplacer y par mx + p dans l’équation du cercle donne une équation du second degré : son discriminant compte les points communs."],
        status: { ok: n > 0, text: n === 2 ? "d < r : la droite coupe le cercle en deux points." : n === 1 ? "d = r : la droite est tangente au cercle." : "d > r : aucun point commun." }
      };
    },
    legend: [[C.blue, "cercle"], [C.amber, "droite"], [C.violet, "distance du centre à la droite"], [C.green, "points communs"]],
    question: "Avec m = 0, pour quelles valeurs de p la droite est-elle tangente au cercle ?",
    insight: "La tangente est perpendiculaire au rayon : c’est exactement le cas où la distance du centre à la droite vaut r."
  });

  add({
    id: "scalaire", category: "Géométrie", level: "Première", chapter: "Géométrie repérée", title: "Produit scalaire : l’ombre d’un vecteur sur l’autre",
    desc: "Éclaire C perpendiculairement à (AB) : le produit scalaire vaut AB multiplié par l’ombre AH, comptée avec son signe.",
    controls: [
      { key: "angle", type: "range", label: "Angle entre les vecteurs", min: 0, max: 180, step: 5, value: 50, animate: true, format: v => v + "°" },
      { key: "ab", type: "range", label: "Longueur AB", min: 1, max: 6, step: 0.5, value: 5 },
      { key: "ac", type: "range", label: "Longueur AC", min: 1, max: 5, step: 0.5, value: 4 }
    ],
    view: () => ({ x: [-6.4, 7.4], y: [-2, 5.8], equal: true }),
    draw(P, s) {
      const t = s.angle * RAD, D = [s.ac * Math.cos(t), s.ac * Math.sin(t)], H = [D[0], 0], couleur = s.angle < 90 ? C.green : s.angle > 90 ? C.red : C.violet;
      P.axes({ nu: true }); P.line([-20, 0], [20, 0], { color: C.muted, width: 1.2 });
      if (Math.abs(H[0]) > 1e-9) P.line([0, 0], H, { color: couleur, width: 8 });
      if (D[1] > .02) { P.line(D, H, { color: C.violet, width: 1.8, dash: [6, 5] }); droit(P, H, [H[0] > 0 ? -1 : 1, 0], [0, 1], .28); }
      P.arrow([0, 0], [s.ab, 0], { color: C.blue }); P.arrow([0, 0], D, { color: C.amber });
      if (s.angle > 0) P.polyline(cercle([0, 0], .8, 0, t, 40), { color: C.violet, width: 2 });
      P.text([0, 0], "A", { align: "center", dy: 24, dx: -8, size: 18 }); P.text([s.ab, 0], "B", { align: "center", dy: 24, size: 18 }); P.text(D, "C", { dx: 8, dy: -14, size: 18 }); if (D[1] > .4 || Math.abs(D[0] - s.ab) > .5) P.text(H, "H", { color: couleur, align: "center", dy: 24, size: 18 });
    },
    handles: s => { const t = s.angle * RAD; return [{ id: "C", x: s.ac * Math.cos(t), y: s.ac * Math.sin(t), color: C.amber, move: (x, y) => { s.angle = cran(Math.atan2(Math.max(0, y), x) / RAD, 5, 0, 180); s.ac = cran(Math.hypot(x, y), .5, 1, 5); } }, { id: "B", x: s.ab, y: 0, color: C.blue, move: x => { s.ab = cran(x, .5, 1, 6); } }]; },
    info(s) {
      const cos = s.angle === 90 ? 0 : Math.cos(s.angle * RAD), ah = s.ac * cos, p = s.ab * ah, bc = s.ab ** 2 + s.ac ** 2 - 2 * p;
      return {
        formulas: [R`\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos\widehat{BAC}${exact(cos, 3) ? "=" : "\\approx"}${tx(s.ab)}\times${tx(s.ac)}\times${entre(Number(cos.toFixed(3)))}${vaut(p)}`, R`\overrightarrow{AB}\cdot\overrightarrow{AC}=${s.angle > 90 ? "-" : ""}AB\times AH\qquad AH${vaut(Math.abs(ah))}`, R`BC^2=AB^2+AC^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AC}${vaut(bc)}`],
        steps: [s.angle < 90 ? "Angle aigu : H est du même côté que B, le produit scalaire est positif." : s.angle > 90 ? "Angle obtus : H est de l’autre côté de A, le produit scalaire est négatif." : "Angle droit : l’ombre se réduit au point A.", "La troisième formule (Al-Kashi) prolonge le théorème de Pythagore : avec un angle droit, le dernier terme disparaît."],
        status: { ok: s.angle === 90 ? true : null, text: s.angle === 90 ? "✓ Produit scalaire nul : les vecteurs sont orthogonaux." : "Produit scalaire " + (p > 0 ? "positif" : "négatif") + " : l’angle est " + (p > 0 ? "aigu." : "obtus.") }
      };
    },
    legend: [[C.blue, "vecteur AB"], [C.amber, "vecteur AC"], [C.green, "ombre AH, comptée positivement"], [C.red, "ombre comptée négativement"]],
    question: "Avec AB et AC fixés, pour quel angle le produit scalaire est-il le plus grand ? le plus petit ?",
    insight: "Il est maximal quand les vecteurs ont la même direction et le même sens, minimal quand ils sont de sens contraires : c’est le cosinus qui varie de 1 à −1."
  });

  /* ---------- Première : probabilités conditionnelles ---------- */
  add({
    id: "depistage", category: "Probabilités", level: "Première", chapter: "Probabilités conditionnelles", title: "Test positif : quel risque d’être malade ?",
    desc: "Mille personnes passent un test. Colorie-les, puis regarde seulement celles dont le test est positif.",
    controls: [
      { key: "p", type: "range", label: "Part de malades", min: 1, max: 60, step: 1, value: 4, animate: true, format: v => v + " %" },
      { key: "se", type: "range", label: "Malades bien détectés", min: 50, max: 100, step: 1, value: 95, format: v => v + " %" },
      { key: "sp", type: "range", label: "Non-malades au test négatif", min: 50, max: 100, step: 1, value: 90, format: v => v + " %" }
    ],
    view: () => ({ x: [-1, 41], y: [-8.2, 25.6], equal: true }),
    draw(P, s) {
      const malades = 10 * s.p, vp = Math.round(malades * s.se / 100), fp = Math.round((1000 - malades) * (100 - s.sp) / 100), total = vp + fp;
      P.axes({ nu: true });
      for (let k = 0; k < 1000; k++) {
        const x = Math.floor(k / 25), y = 24 - k % 25, malade = k < malades, positif = malade ? k < vp : k < malades + fp;
        P.polygon([[x + .1, y + .1], [x + .9, y + .1], [x + .9, y + .9], [x + .1, y + .9]], { fill: malade ? (positif ? "red" : "red/.28") : positif ? "amber" : "blue/.16" });
      }
      // Bande des tests positifs : la part rouge est la probabilité cherchée.
      const large = total ? 40 * vp / total : 0, boite = (a, b, n) => { if (b > a) P.polygon([[a, -5.4], [b, -5.4], [b, -2.6], [a, -2.6]], { fill: n + "/.85", color: C[n], width: 1.4 }); };
      P.text([0, -1.4], total ? "Parmi les " + total + " tests positifs" : "Aucun test positif", { size: 17 });
      boite(0, large, "red"); boite(large, total ? 40 : 0, "amber");
      if (total) { P.text([0, -6.6], vp + (vp > 1 ? " malades" : " malade"), { color: C.red, size: 17 }); P.text([40, -6.6], fp + (fp > 1 ? " non malades" : " non malade"), { color: C.amber, align: "right", size: 17 }); }
    },
    info(s) {
      const r = M.depistage(s.p / 100, s.se / 100, s.sp / 100), v = r.valeur;
      return {
        formulas: [R`P(T)=${tx(s.p / 100)}\times${tx(s.se / 100)}+${tx(1 - s.p / 100)}\times${tx(1 - s.sp / 100)}=${tx(r.positif, 4)}`].concat(v === null ? [] : [R`P_T(M)=\dfrac{P(M\cap T)}{P(T)}=\dfrac{${tx(r.vp, 4)}}{${tx(r.positif, 4)}}${vaut(v, 3)}`]),
        steps: ["Rouge vif : malades au test positif. Orange : non malades au test positif (faux positifs).", "P(T) s’obtient en ajoutant les deux branches de l’arbre qui mènent à un test positif.", "Ne confonds pas P_M(T) = " + f2(s.se / 100) + ", la qualité du test, et P_T(M), ce que vaut un résultat positif."],
        status: { ok: v > .5, text: v > .5 ? "Un test positif correspond à un malade dans " + f2(100 * v, 1) + " % des cas." : "Un test positif ne correspond à un malade que dans " + f2(100 * v, 1) + " % des cas : la plupart sont de fausses alertes." }
      };
    },
    legend: [[C.red, "malade, test positif"], ["red/.28", "malade, test négatif"], [C.amber, "non malade, test positif"], ["blue/.16", "non malade, test négatif"]],
    question: "Garde le même test et fais passer la part de malades de 4 % à 40 % : pourquoi le résultat devient-il beaucoup plus fiable ?",
    insight: "Quand la maladie est rare, même un petit pourcentage d’erreurs sur les nombreux non-malades donne beaucoup de fausses alertes."
  });

  /* ---------- Terminale : loi binomiale ---------- */
  add({
    id: "binomiale", category: "Probabilités", level: "Terminale", chapter: "Loi binomiale", title: "Loi binomiale : la cloche et l’intervalle",
    desc: "Règle n et p, puis déplace les bornes : la partie verte est la probabilité.",
    controls: [
      { key: "n", type: "range", label: "Nombre d’épreuves n", min: 1, max: 60, step: 1, value: 20, resetView: true, animate: true, onChange: s => { s.haut = Math.min(s.haut, s.n); s.bas = Math.min(s.bas, s.haut); } },
      { key: "p", type: "range", label: "Probabilité de succès p", min: 0.05, max: 0.95, step: 0.05, value: 0.4, resetView: true },
      { key: "bas", type: "range", label: "Borne du bas", min: 0, max: 60, step: 1, value: 6, onChange: s => { s.bas = Math.min(s.bas, s.n); s.haut = Math.max(s.haut, s.bas); } },
      { key: "haut", type: "range", label: "Borne du haut", min: 0, max: 60, step: 1, value: 10, onChange: s => { s.haut = Math.min(s.haut, s.n); s.bas = Math.min(s.bas, s.haut); } }
    ],
    view: s => { const m = Math.max(...Array.from({ length: s.n + 1 }, (_, k) => M.binomiale(s.n, s.p, k))); return { x: [-1.2 - s.n * .03, s.n + 1.2], y: [-.13 * m, 1.18 * m] }; },
    draw(P, s) {
      const e = s.n * s.p, sigma = Math.sqrt(e * (1 - s.p)), v = P.bounds();
      P.axes({ xLabel: "k", yLabel: "P(X = k)" });
      P.polygon([[e - 2 * sigma, 0], [e + 2 * sigma, 0], [e + 2 * sigma, v.ymax], [e - 2 * sigma, v.ymax]], { fill: "amber/.08" });
      for (let k = 0; k <= s.n; k++) { const h = M.binomiale(s.n, s.p, k), dedans = k >= s.bas && k <= s.haut; P.polygon([[k - .4, 0], [k + .4, 0], [k + .4, h], [k - .4, h]], { fill: dedans ? "green/.5" : "blue/.2", color: dedans ? C.green : C.blue, width: s.n > 35 ? 1 : 1.6 }); }
      P.line([e, 0], [e, v.ymax], { color: C.amber, width: 2.2, dash: [6, 5] }); P.text([e, v.ymax], "E(X) = " + f2(e), { color: C.amber, dx: 8, dy: 15, size: 16 });
    },
    handles: s => [{ id: "bas", x: s.bas - .4, y: 0, color: C.green, move: x => { s.bas = cran(x + .4, 1, 0, s.haut); } }, { id: "haut", x: s.haut + .4, y: 0, color: C.green, move: x => { s.haut = cran(x - .4, 1, s.bas, s.n); } }],
    info(s) {
      const e = s.n * s.p, sigma = Math.sqrt(e * (1 - s.p)); let p = 0, dans = 0;
      for (let k = 0; k <= s.n; k++) { const h = M.binomiale(s.n, s.p, k); if (k >= s.bas && k <= s.haut) p += h; if (Math.abs(k - e) <= 2 * sigma + 1e-9) dans += h; }
      return {
        formulas: [R`P(X=k)=\binom{${s.n}}{k}\,${tx(s.p)}^k\times${tx(1 - s.p)}^{${s.n}-k}`, s.bas === s.haut ? R`P(X=${s.bas})${vaut(p, 4)}` : R`P(${s.bas}\leqslant X\leqslant${s.haut})${vaut(p, 4)}`, R`E(X)=np=${tx(e)}\qquad\sigma=\sqrt{np(1-p)}${vaut(sigma, 3)}`],
        steps: ["La zone orangée va de E(X) − 2σ à E(X) + 2σ : elle contient ici " + f2(100 * dans, 1) + " % de la loi.", "L’inégalité de Bienaymé-Tchebychev garantit seulement 75 % : elle vaut pour toutes les lois, donc elle est prudente."], status: null
      };
    },
    legend: [[C.green, "valeurs entre les bornes"], [C.blue, "autres valeurs"], [C.amber, "espérance, zone à 2 écarts-types"]],
    question: "Quand n est multiplié par 4 avec le même p, par combien l’écart-type est-il multiplié ?",
    insight: "L’espérance grandit comme n, l’écart-type seulement comme √n : la proportion de succès se resserre autour de p."
  });

  /* ---------- Terminale : logarithme ---------- */
  const sousCourbe = (f, a, b, n = 60) => [[a, 0], ...Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }), [b, 0]];
  add({
    id: "logarithme", category: "Analyse", level: "Terminale", chapter: "Logarithme", title: "Pourquoi ln transforme les produits en sommes",
    desc: "\\(\\ln a\\) est l’aire sous \\(\\frac1t\\) entre \\(1\\) et \\(a\\). L’aire de \\(a\\) à \\(ab\\) est la même que celle de \\(1\\) à \\(b\\).",
    controls: [
      { key: "a", type: "range", label: "Nombre a", min: 1, max: 4, step: 0.1, value: 2, animate: true },
      { key: "b", type: "range", label: "Nombre b", min: 1, max: 3, step: 0.1, value: 2.5 },
      { key: "copie", type: "toggle", label: "Montrer aussi l’aire de 1 à b", value: true }
    ],
    view: () => ({ x: [-.6, 12.6], y: [-.2, 1.25] }),
    draw(P, s) {
      const f = x => 1 / x, ab = s.a * s.b;
      P.axes({ xLabel: "t", yLabel: "1/t" });
      if (s.a > 1) P.polygon(sousCourbe(f, 1, s.a), { fill: "blue/.3" }); if (s.b > 1) P.polygon(sousCourbe(f, s.a, ab), { fill: "amber/.38" });
      if (s.copie && s.b > 1) P.polygon(sousCourbe(f, 1, s.b), { fill: "green/.12", color: C.green, width: 2.2, dash: [6, 5] });
      P.fn(f, { color: C.text, width: 2.6, from: .02 });
      for (const [x, n, c] of [[1, "1", C.text], [s.a, "a", C.blue], [ab, "ab", C.amber]].concat(s.copie ? [[s.b, "b", C.green]] : [])) { P.line([x, 0], [x, f(x)], { color: c, width: 2 }); P.text([x, f(x)], n, { color: c, align: "center", dy: -14, size: 18 }); }
    },
    handles: s => [{ id: "a", x: s.a, y: 0, color: C.blue, move: x => { s.a = cran(x, .1, 1, 4); } }, { id: "ab", x: s.a * s.b, y: 0, color: C.amber, move: x => { s.b = cran(x / s.a, .1, 1, 3); } }],
    info(s) {
      const la = Math.log(s.a), lb = Math.log(s.b), ab = s.a * s.b;
      return {
        formulas: [R`\ln x=\displaystyle\int_1^x\dfrac{dt}t`, R`\ln(${tx(s.a)})+\ln(${tx(s.b)})${vaut(la, 3)}+${tx(lb, 3)}`, R`\ln(${tx(ab)})${vaut(la + lb, 3)}`],
        steps: ["De \\(1\\) à \\(b\\), puis de \\(a\\) à \\(ab\\) : la largeur est multipliée par \\(a\\), la hauteur divisée par \\(a\\). L’aire ne change pas.", "Donc l’aire de \\(1\\) à \\(ab\\) est la somme de l’aire de \\(1\\) à \\(a\\) et de l’aire de \\(1\\) à \\(b\\) : \\(\\ln(ab)=\\ln a+\\ln b\\)."], status: { ok: true, text: "✓ \\(\\ln(ab)=\\ln a+\\ln b\\), pour tous les réels strictement positifs \\(a\\) et \\(b\\)." }
      };
    },
    legend: [[C.blue, "aire \\(\\ln a\\)"], [C.amber, "aire de \\(a\\) à \\(ab\\)"], [C.green, "aire \\(\\ln b\\), la même"]],
    question: "Que se passe-t-il quand a = b ? Quelle formule obtiens-tu pour ln(a²) ?",
    insight: "Une aire qui ne change pas quand on étire en largeur et qu’on tasse en hauteur : c’est la propriété de 1/t qui fait du logarithme une fonction « produit → somme »."
  });

  /* ---------- Terminale : Pascal ---------- */
  add({
    id: "pascal", category: "Probabilités", level: "Terminale", chapter: "Dénombrement", title: "Le triangle de Pascal et ses motifs cachés",
    desc: "Chaque nombre est la somme des deux du dessus. Colorie les multiples de 2 ou de 3 : une figure apparaît.",
    controls: [
      { key: "lignes", type: "range", label: "Dernière ligne affichée", min: 4, max: 24, step: 1, value: 9, resetView: true, animate: true, onChange: s => { s.n = Math.min(s.n, s.lignes); s.k = Math.min(s.k, s.n); } },
      { key: "n", type: "range", label: "Ligne n", min: 1, max: 24, step: 1, value: 6, onChange: s => { s.n = Math.min(s.n, s.lignes); s.k = Math.min(s.k, s.n); } },
      { key: "k", type: "range", label: "Rang k", min: 0, max: 24, step: 1, value: 2, onChange: s => { s.k = Math.min(s.k, s.n); } },
      { key: "multiple", type: "select", label: "Colorier les multiples de", value: "0", options: [["0", "aucun"], ["2", "2"], ["3", "3"], ["5", "5"], ["7", "7"]] }
    ],
    view: s => ({ x: [-(s.lignes + 1.6) * .58, (s.lignes + 1.6) * .58], y: [-s.lignes - .9, .9], equal: true }),
    draw(P, s) {
      const place = (n, k) => [(k - n / 2) * 1.08, -n], [x0] = P.screen(0, 0), [x1] = P.screen(1.08, 0), pas = x1 - x0, m = Number(s.multiple), rayon = pas * .46;
      P.axes({ nu: true });
      const parents = [[s.n - 1, s.k - 1], [s.n - 1, s.k]];
      for (let n = 0; n <= s.lignes; n++) for (let k = 0; k <= n; k++) {
        const v = M.coefficient(n, k), elu = n === s.n && k === s.k, parent = parents.some(([a, b]) => a === n && b === k), multiple = m && v % m === 0;
        P.polygon(cercle(place(n, k), rayon / pas * 1.08, 0, 2 * Math.PI, 20), { fill: elu ? "green/.45" : parent ? "amber/.4" : multiple ? "blue/.75" : m ? "muted/.1" : "blue/.1", color: elu ? C.green : parent ? C.amber : multiple ? C.blue : "muted/.35", width: elu || parent ? 2.6 : 1 });
        const taille = Math.min(18, pas * (String(v).length > 3 ? 1.35 / String(v).length : .42)); if (taille >= 9 && !(multiple && !elu && !parent)) P.text(place(n, k), String(v), { align: "center", size: taille });
      }
    },
    info(s) {
      const v = M.coefficient(s.n, s.k), a = M.coefficient(s.n - 1, s.k - 1), b = M.coefficient(s.n - 1, s.k);
      return {
        formulas: [R`\binom{${s.n}}{${s.k}}=\binom{${s.n - 1}}{${s.k - 1}}+\binom{${s.n - 1}}{${s.k}}=${tx(a)}+${tx(b)}=${tx(v)}`, R`\sum_{k=0}^{${s.n}}\binom{${s.n}}k=2^{${s.n}}=${tx(2 ** s.n)}`],
        steps: [s.k === 0 ? "Choisir 0 objet : une seule façon, ne rien prendre." : "Pour choisir " + s.k + (s.k > 1 ? " objets" : " objet") + " parmi " + s.n + ", on regarde le dernier objet : soit on le prend, soit on ne le prend pas.", "La ligne " + s.n + " donne les coefficients de (a + b) à la puissance " + s.n + "."],
        status: s.multiple !== "0" ? { ok: null, text: "Avec " + s.multiple + ", des triangles vides apparaissent : augmente le nombre de lignes pour voir le motif se répéter." } : null
      };
    },
    legend: [[C.green, "coefficient choisi"], [C.amber, "les deux nombres du dessus"], [C.blue, "multiples"]],
    question: "Pourquoi le triangle est-il symétrique ?",
    insight: "Choisir k objets à prendre revient à choisir les n − k objets que l’on laisse : les deux nombres sont égaux."
  });

  /* ---------- Terminale : droite et plan ---------- */
  add({
    id: "espace", category: "Géométrie", level: "Terminale", chapter: "Géométrie dans l’espace", title: "Droite et plan : se coupent-ils ?",
    desc: "Oriente la droite et le plan, puis fais tourner la figure pour bien voir le point d’intersection.", three: true,
    controls: [
      { key: "wz", type: "range", label: "Direction de la droite : z", min: -1.5, max: 1, step: 0.1, value: -1, animate: true },
      { key: "wx", type: "range", label: "Direction de la droite : x", min: -1.5, max: 1.5, step: 0.25, value: 0.5 },
      { key: "pa", type: "range", label: "Inclinaison du plan selon x", min: -0.5, max: 0.5, step: 0.1, value: 0.3 },
      { key: "pb", type: "range", label: "Inclinaison du plan selon y", min: -0.5, max: 0.5, step: 0.1, value: -0.2 },
      { key: "pd", type: "range", label: "Hauteur du plan", min: -1, max: 1, step: 0.1, value: 0 }
    ],
    draw(P, s) {
      const A = [-.5, -.4, 1.2], w = [s.wx, .5, s.wz], plan = (x, y) => s.pa * x + s.pb * y + s.pd, den = s.pa * w[0] + s.pb * w[1] - w[2], t = Math.abs(den) < 1e-9 ? null : (A[2] - plan(A[0], A[1])) / den, au = k => A.map((v, i) => v + k * w[i]);
      const long = 2.6 / Math.max(.6, Math.hypot(...w)), H = t === null ? null : au(t), n = [-s.pa, -s.pb, 1], pied = H && Math.abs(H[0]) < 2 && Math.abs(H[1]) < 2 ? H : [0, 0, plan(0, 0)], l = Math.hypot(...n);
      P.volume([[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([x, y]) => [x, y, plan(x, y)]), { fill: "blue/.2", color: C.blue, width: 1.8 });
      for (let k = -1; k <= 1; k++) { P.line([[k, -2, plan(k, -2)], [k, 2, plan(k, 2)]], { color: "blue/.3", width: 1 }); P.line([[-2, k, plan(-2, k)], [2, k, plan(2, k)]], { color: "blue/.3", width: 1 }); }
      // La partie de la droite située sous le plan est en pointillés.
      const pts = Array.from({ length: 61 }, (_, i) => au(-long + 2 * long * i / 60)); for (let i = 0; i < 60; i++) { const m = pts[i], dessous = m[2] < plan(m[0], m[1]) && Math.abs(m[0]) < 2 && Math.abs(m[1]) < 2; if (!dessous || i % 2) P.line([m, pts[i + 1]], { color: dessous ? "amber/.65" : C.amber, width: dessous ? 1.8 : 3 }); }
      P.line([pied, pied.map((v, i) => v + n[i] / l * 1.1)], { color: C.violet, width: 3 }); P.text(pied.map((v, i) => v + n[i] / l * 1.1), "n", { color: C.violet, size: 19 });
      P.point(A, { color: C.amber, r: 6 }); P.text(A, "A", { color: C.amber, size: 18 }); if (H) { P.point(H, { color: C.green, r: 7 }); P.text(H, "H", { color: C.green, size: 19 }); }
    },
    info(s) {
      const w = [s.wx, .5, s.wz], n = [s.pa, s.pb, -1], sc = n[0] * w[0] + n[1] * w[1] + n[2] * w[2], A = [-.5, -.4, 1.2], valeur = s.pa * A[0] + s.pb * A[1] - A[2] + s.pd, t = Math.abs(sc) < 1e-9 ? null : -valeur / sc, H = t === null ? null : A.map((v, i) => v + t * w[i]), croix = [n[1] * w[2] - n[2] * w[1], n[2] * w[0] - n[0] * w[2], n[0] * w[1] - n[1] * w[0]], orth = Math.hypot(...croix) < 1e-9;
      const terme = (c, x) => !c ? "" : (c < 0 ? "-" : "+") + (Math.abs(c) === 1 ? "" : tx(Math.abs(c))) + x;
      return {
        formulas: [R`\mathcal P:${(terme(s.pa, "x") + terme(s.pb, "y") + "-z" + (s.pd ? plus(s.pd) : "")).replace(/^\+/, "")}=0`, R`\vec n\begin{pmatrix}${tx(s.pa)}\\ ${tx(s.pb)}\\ -1\end{pmatrix}\qquad\vec u\begin{pmatrix}${tx(w[0])}\\ 0{,}5\\ ${tx(w[2])}\end{pmatrix}\qquad\vec n\cdot\vec u=${tx(sc, 3)}`].concat(H ? [R`H\,(${H.map(v => tx(v)).join(R`\,;\,`)})`] : []),
        steps: ["La droite passe par A(−0,5 ; −0,4 ; 1,2) et a pour vecteur directeur u.", H ? "Comme n · u ≠ 0, la droite n’est pas parallèle au plan : on remplace x, y, z par leur expression en t dans l’équation du plan." : "Comme n · u = 0, le vecteur u est dirigé « dans » le plan : la droite lui est parallèle."],
        status: { ok: !!H, text: !H ? "La droite est parallèle au plan : aucun point commun." : orth ? "✓ u et n sont colinéaires : la droite est orthogonale au plan, H est le projeté orthogonal de A." : "✓ La droite et le plan se coupent en un seul point H." }
      };
    },
    legend: [[C.blue, "plan"], [C.amber, "droite passant par A"], [C.violet, "vecteur normal n"], [C.green, "point d’intersection H"]],
    question: "Quel réglage rend la droite orthogonale au plan ?",
    insight: "Tout se lit sur deux vecteurs : un vecteur normal pour le plan, un vecteur directeur pour la droite. Leur produit scalaire dit s’ils sont parallèles ou sécants."
  });

  /* ---------- Maths expertes : nombres complexes ---------- */
  const polaire = z => [Math.hypot(z[0], z[1]), Math.atan2(z[1], z[0]) / RAD], angleNet = a => { let t = ((a + 180) % 360 + 360) % 360 - 180; return t === -180 ? 180 : t; };
  const algebrique = (z, d = 2) => { const a = Number(z[0].toFixed(d)) || 0, b = Number(z[1].toFixed(d)) || 0; return !b ? tx(a, d) : (a ? tx(a, d) : "") + (b < 0 ? "-" : a ? "+" : "") + (Math.abs(b) === 1 ? "" : tx(Math.abs(b), d)) + "i"; };
  add({
    id: "produitcomplexe", category: "Algèbre", level: "Maths expertes", chapter: "Nombres complexes", title: "Multiplier par un complexe : tourner et agrandir",
    desc: "Le module de w agrandit, son argument fait tourner : tout le plan suit le même mouvement.",
    state: () => ({ z: [2, .75] }),
    controls: [
      { key: "arg", type: "range", label: "Argument de w", min: -180, max: 180, step: 5, value: 60, animate: true, duration: 14, format: v => v + "°" },
      { key: "module", type: "range", label: "Module de w", min: 0.2, max: 2, step: 0.1, value: 1.4 },
      { key: "op", type: "select", label: "Opération", value: "produit", options: [["produit", "z × w"], ["quotient", "z ÷ w"], ["somme", "z + w"]] }
    ],
    view: () => ({ x: [-6.2, 6.2], y: [-4.1, 4.1], equal: true }),
    draw(P, s) {
      const w = [s.module * Math.cos(s.arg * RAD), s.module * Math.sin(s.arg * RAD)], [r, t] = polaire(s.z), signe = s.op === "quotient" ? -1 : 1, k = s.op === "quotient" ? 1 / s.module : s.module, a = (t + signe * s.arg) * RAD, q = s.op === "somme" ? [s.z[0] + w[0], s.z[1] + w[1]] : [r * k * Math.cos(a), r * k * Math.sin(a)];
      P.axes({ xLabel: "Re", yLabel: "Im" }); P.polyline(cercle([0, 0], 1), { color: C.muted, width: 1.4, dash: [5, 5] });
      if (s.op === "somme") P.polygon([[0, 0], s.z, q, w], { fill: "green/.1", color: "green/.5", width: 1.4, dash: [5, 5] });
      else { P.polygon(s.op === "produit" ? [[0, 0], [1, 0], s.z] : [[0, 0], [1, 0], q], { fill: "blue/.12" }); P.polygon(s.op === "produit" ? [[0, 0], w, q] : [[0, 0], w, s.z], { fill: "green/.14" }); P.polyline(cercle([0, 0], .8 * Math.min(r, r * k), t * RAD, a, 50), { color: C.amber, width: 2.4 }); }
      P.arrow([0, 0], w, { color: C.amber, label: "w" }); P.arrow([0, 0], s.z, { color: C.blue, label: "z" }); P.arrow([0, 0], q, { color: C.green, label: { produit: "zw", quotient: "z/w", somme: "z + w" }[s.op] });
    },
    handles: s => [{ id: "z", x: s.z[0], y: s.z[1], color: C.blue, move: (x, y) => { s.z = [cran(x, .25, -4, 4), cran(y, .25, -3, 3)]; } }, { id: "w", x: s.module * Math.cos(s.arg * RAD), y: s.module * Math.sin(s.arg * RAD), color: C.amber, move: (x, y) => { s.module = cran(Math.hypot(x, y), .1, .2, 2); s.arg = cran(Math.atan2(y, x) / RAD, 5, -180, 180); } }],
    info(s) {
      const w = [s.module * Math.cos(s.arg * RAD), s.module * Math.sin(s.arg * RAD)], [r, t] = polaire(s.z), nul = r < 1e-9;
      if (s.op === "somme") return { formulas: [R`z+w\approx(${algebrique(s.z)})+(${algebrique(w)})=${algebrique([s.z[0] + w[0], s.z[1] + w[1]])}`, R`|z+w|\leqslant|z|+|w|`], steps: ["Additionner, c’est mettre les vecteurs bout à bout : le module de la somme n’est pas la somme des modules."], status: null };
      const p = s.op === "produit", m = p ? r * s.module : r / s.module, a = angleNet(t + (p ? s.arg : -s.arg));
      return {
        formulas: [p ? R`|zw|=|z|\times|w|${vaut(r)}\times${tx(s.module)}${vaut(m)}` : R`\left|\dfrac zw\right|=\dfrac{|z|}{|w|}\approx\dfrac{${tx(r)}}{${tx(s.module)}}${vaut(m)}`].concat(nul ? [] : [p ? R`\arg(zw)\equiv\arg z+\arg w${vaut(t, 1)}^\circ${plus(s.arg)}^\circ\equiv${tx(a, 1)}^\circ` : R`\arg\dfrac zw\equiv\arg z-\arg w${vaut(t, 1)}^\circ${plus(-s.arg)}^\circ\equiv${tx(a, 1)}^\circ`], [R`${p ? "zw" : R`\dfrac zw`}${exact(m * Math.cos(a * RAD)) && exact(m * Math.sin(a * RAD)) ? "=" : "\\approx "}${algebrique([m * Math.cos(a * RAD), m * Math.sin(a * RAD)])}`]),
        steps: [nul ? "z = 0 n’a pas d’argument, et le résultat reste 0." : "Les deux triangles colorés sont semblables : multiplier par \\(w\\) envoie le triangle \\((0,\\,1,\\,z)\\) sur \\((0,\\,w,\\,zw)\\).", s.module === 1 ? "|w| = 1 : c’est une rotation, sans agrandissement." : "Le module de w donne le rapport de la similitude : " + f2(p ? s.module : 1 / s.module) + "."], status: null
      };
    },
    legend: [[C.blue, "z (glissable)"], [C.amber, "w (glissable)"], [C.green, "résultat"]],
    question: "Quel nombre w faut-il choisir pour tourner d’un quart de tour sans agrandir ?",
    insight: "Multiplier par i, c’est tourner de 90° : le faire deux fois donne un demi-tour, donc i² = −1."
  });

  add({
    id: "racinesunite", category: "Algèbre", level: "Maths expertes", chapter: "Nombres complexes", title: "Racines n-ièmes de l’unité",
    desc: "Les solutions de zⁿ = 1 dessinent un polygone régulier ; les puissances de l’une d’elles le parcourent.",
    controls: [
      { key: "n", type: "range", label: "Degré n", min: 2, max: 16, step: 1, value: 9, animate: true, onChange: s => { s.k = Math.min(s.k, s.n - 1); } },
      { key: "k", type: "range", label: "Racine choisie : k", min: 0, max: 15, step: 1, value: 4, onChange: s => { s.k = Math.min(s.k, s.n - 1); } },
      { key: "chemin", type: "toggle", label: "Relier ses puissances successives", value: true }
    ],
    view: () => ({ x: [-2.2, 2.2], y: [-1.42, 1.42], equal: true }),
    draw(P, s) {
      const p = k => [Math.cos(2 * Math.PI * k / s.n), Math.sin(2 * Math.PI * k / s.n)], tour = Array.from({ length: s.n }, (_, k) => p(k)), ordre = s.n / M.pgcd(s.n, s.k || s.n);
      P.axes({ xLabel: "Re", yLabel: "Im" }); P.polyline(cercle([0, 0], 1), { color: C.muted, width: 1.4 }); P.polygon(tour, { fill: "blue/.1", color: C.blue, width: 2 });
      if (s.chemin) P.polyline(Array.from({ length: ordre + 1 }, (_, i) => p(i * s.k)), { color: C.amber, width: 2.6 });
      if (s.k) P.polyline(cercle([0, 0], .28, 0, 2 * Math.PI * s.k / s.n, 50), { color: C.violet, width: 2.2 });
      P.line([0, 0], p(s.k), { color: C.violet, width: 1.8 });
      tour.forEach((q, k) => { const atteint = s.k ? k % M.pgcd(s.n, s.k) === 0 : k === 0; P.point(q, { color: k === s.k ? C.violet : s.chemin && atteint ? C.amber : C.blue, r: k === s.k ? 8 : 6 }); });
      P.text([p(s.k)[0] * 1.17, p(s.k)[1] * 1.17], "ω", { color: C.violet, align: "center", size: 21 });
    },
    handles: s => [{ id: "racine", x: Math.cos(2 * Math.PI * s.k / s.n), y: Math.sin(2 * Math.PI * s.k / s.n), color: C.violet, move: (x, y) => { const k = Math.round(Math.atan2(y, x) * s.n / (2 * Math.PI)); s.k = (k % s.n + s.n) % s.n; } }],
    info(s) {
      const g = M.pgcd(s.n, s.k || s.n), ordre = s.n / g, h = M.pgcd(2 * s.k, s.n) || 1, num = 2 * s.k / h, den = s.n / h;
      return {
        formulas: [R`z^{${s.n}}=1\iff z=\exp\left(\dfrac{2ik\pi}{${s.n}}\right),\ 0\leqslant k\leqslant${s.n - 1}`, s.k ? R`\omega=\exp\left(${den === 1 ? (num === 1 ? "" : num) + R`i\pi` : R`\dfrac{${num === 1 ? "" : num}i\pi}{${den}}`}\right)\qquad\omega^{${ordre}}=1` : R`\omega=1`, R`1+z+z^2+\dots+z^{${s.n - 1}}=\dfrac{1-z^{${s.n}}}{1-z}=0\quad(z\neq1)`],
        steps: ["ω revient à 1 pour la première fois à la puissance " + ordre + " : c’est son ordre.", ordre === s.n ? "PGCD(" + s.k + " ; " + s.n + ") = 1 : les puissances de ω donnent toutes les racines." : "PGCD(" + s.k + " ; " + s.n + ") = " + g + " : les puissances de ω n’atteignent que " + ordre + (ordre > 1 ? " racines." : " racine.")],
        status: { ok: ordre === s.n, text: ordre === s.n ? "✓ ω engendre le groupe des racines " + s.n + "-ièmes de l’unité." : "ω n’engendre qu’une partie des racines." }
      };
    },
    legend: [[C.blue, "racines de l’unité"], [C.violet, "racine choisie ω"], [C.amber, "puissances de ω"]],
    question: "Avec n = 12, quelles valeurs de k donnent toutes les racines ?",
    insight: "ω engendre tout le groupe exactement quand k est premier avec n : c’est de l’arithmétique dessinée sur un cercle."
  });

  /* ---------- Maths expertes : graphes ---------- */
  const PTS = [[-2.6, .2], [0, 2], [2.6, .2], [1.6, -2.2], [-1.6, -2.2]], L = "ABCDE";
  const GRAPHES = { maison: { nom: "La maison", a: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 0]] }, cycle: { nom: "Un cycle", a: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] }, complet: { nom: "Graphe complet", a: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]] }, etoile: { nom: "Une étoile", a: [[1, 0], [1, 2], [1, 3], [1, 4]] } };
  const matrice = g => { const m = L.split("").map(() => [0, 0, 0, 0, 0]); GRAPHES[g].a.forEach(([i, j]) => { m[i][j] = 1; m[j][i] = 1; }); return m; };
  const choixSommet = L.split("").map((l, i) => [String(i), l]);
  add({
    id: "graphe", category: "Algèbre", level: "Maths expertes", chapter: "Graphes et matrices", title: "Compter les chemins avec les puissances d’une matrice",
    desc: "Le coefficient de Mⁿ donne le nombre de chaînes de longueur n entre deux sommets.",
    controls: [
      { key: "n", type: "range", label: "Longueur n", min: 1, max: 6, step: 1, value: 4, animate: true, duration: 5, onChange: s => { s.rang = 1; } },
      { key: "graphe", type: "select", label: "Graphe", value: "maison", options: Object.entries(GRAPHES).map(([k, g]) => [k, g.nom]), onChange: s => { s.rang = 1; } },
      { key: "de", type: "select", label: "Départ", value: "0", options: choixSommet, onChange: s => { s.rang = 1; } },
      { key: "vers", type: "select", label: "Arrivée", value: "2", options: choixSommet, onChange: s => { s.rang = 1; } },
      { key: "rang", type: "range", label: "Chaîne montrée", min: 1, max: 20, step: 1, value: 1, animate: true, duration: 12 }
    ],
    view: () => ({ x: [-4.6, 4.6], y: [-3.1, 2.9], equal: true }),
    draw(P, s) {
      const m = matrice(s.graphe), de = Number(s.de), vers = Number(s.vers), liste = M.chaines(m, de, vers, s.n), c = liste.length ? liste[(s.rang - 1) % liste.length] : null;
      P.axes({ nu: true }); GRAPHES[s.graphe].a.forEach(([i, j]) => P.line(PTS[i], PTS[j], { color: C.muted, width: 2.4 }));
      if (c) c.slice(1).forEach((j, k) => { const p = PTS[c[k]], q = PTS[j], d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d], e = .16, u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d], a = [p[0] + n[0] * e + u[0] * .42, p[1] + n[1] * e + u[1] * .42], b = [q[0] + n[0] * e - u[0] * .42, q[1] + n[1] * e - u[1] * .42]; P.arrow(a, b, { color: C.green, width: 2.6 }); P.text([(a[0] + b[0]) / 2 + n[0] * .22, (a[1] + b[1]) / 2 + n[1] * .22], String(k + 1), { color: C.green, align: "center", size: 15 }); });
      PTS.forEach((p, i) => { P.polygon(cercle(p, .34), { fill: "background", color: i === de ? C.blue : i === vers ? C.amber : C.text, width: i === de || i === vers ? 4 : 2 }); P.text(p, L[i], { align: "center", size: 19, color: i === de ? C.blue : i === vers ? C.amber : C.text }); });
    },
    info(s) {
      const m = matrice(s.graphe), de = Number(s.de), vers = Number(s.vers), p = M.puissanceMatrice(m, s.n), nb = p[de][vers], liste = M.chaines(m, de, vers, s.n), mat = (a, cible) => R`\begin{pmatrix}${a.map((l, i) => l.map((x, j) => cible && i === de && j === vers ? R`\boxed{${x}}` : x).join("&")).join(R`\\ `)}\end{pmatrix}`;
      return {
        formulas: [R`M=${mat(m)}`, R`M^{${s.n}}=${mat(p, true)}`],
        steps: ["Lignes et colonnes dans l’ordre A, B, C, D, E : on lit la ligne " + L[de] + ", colonne " + L[vers] + ".", nb ? "Chaîne montrée : n° " + ((s.rang - 1) % nb + 1) + " sur " + nb + ", soit " + liste[(s.rang - 1) % nb].map(i => L[i]).join(" → ") + "." : "Aucune chaîne de cette longueur ne relie ces deux sommets."],
        status: { ok: nb > 0, text: nb + (nb > 1 ? " chaînes" : " chaîne") + " de longueur " + s.n + " de " + L[de] + " à " + L[vers] + "." }
      };
    },
    legend: [[C.blue, "départ"], [C.amber, "arrivée"], [C.green, "chaîne montrée"]],
    question: "Sur le graphe étoile, pourquoi n’y a-t-il aucune chaîne de longueur 3 entre A et C ?",
    insight: "Multiplier par M, c’est faire un pas de plus : on ajoute les chaînes qui arrivent chez chaque voisin du sommet final."
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
