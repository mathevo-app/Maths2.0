/* Expériences du collège : figures à déplacer, aires, hasard et programmes. */
(function (root) {
  "use strict";
  const M = root.MathEvoLabMath, add = root.MathEvoLab.register, { C, R, tx, f2, borne, cran, affine, entre, cercle, droit, exact, vaut } = root.MathEvoLab.outils;
  const RAD = Math.PI / 180;

  /* ---------- Triangles ---------- */
  const sommets = s => ({ A: [0, 0], B: [s.b, 0], D: [s.c * Math.cos(s.angle * RAD), s.c * Math.sin(s.angle * RAD)] });
  // Carré construit à droite du segment orienté [pq] : à l'extérieur d'un triangle parcouru dans le sens direct.
  const carreSur = (p, q) => { const n = [q[1] - p[1], p[0] - q[0]]; return [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]; };
  const centre = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
  const cadre = (pts, marge = .8) => { const x = pts.map(p => p[0]), y = pts.map(p => p[1]); return { x: [Math.min(...x) - marge, Math.max(...x) + marge], y: [Math.min(...y) - marge, Math.max(...y) + marge], equal: true }; };
  add({
    id: "pythagore", category: "Géométrie", level: "3ème", chapter: "Triangles", title: "Pythagore : trois carrés autour d’un triangle",
    desc: "Fais varier l’angle en A : les deux petits carrés ne remplissent le grand que si l’angle est droit.",
    controls: [
      { key: "angle", type: "range", label: "Angle en A", min: 40, max: 140, step: 1, value: 90, animate: true, format: v => v + "°" },
      { key: "b", type: "range", label: "Côté AB", min: 1, max: 5, step: 0.5, value: 4, resetView: true },
      { key: "c", type: "range", label: "Côté AC", min: 1, max: 5, step: 0.5, value: 3, resetView: true }
    ],
    // Cadre prévu pour tous les angles : la figure ne change pas d'échelle pendant l'animation.
    view: s => cadre([60, 90, 125].flatMap(angle => { const { A, B, D } = sommets({ ...s, angle }); return [...carreSur(A, B), ...carreSur(B, D), ...carreSur(D, A)]; }), .3),
    draw(P, s) {
      const { A, B, D } = sommets(s), bc = (B[0] - D[0]) ** 2 + D[1] ** 2;
      P.axes({ nu: true });
      for (const [p, q, couleur, nom, aire] of [[A, B, "amber", "AB²", s.b ** 2], [D, A, "green", "AC²", s.c ** 2], [B, D, "blue", "BC²", bc]]) {
        const c = carreSur(p, q); P.polygon(c, { fill: couleur + "/.16", color: C[couleur], width: 2 });
        P.text(centre(c), nom + " = " + f2(aire), { color: C[couleur], align: "center", size: 17 });
      }
      P.polygon([A, B, D], { fill: "background", color: C.text, width: 2.6 });
      if (s.angle === 90) droit(P, A, [1, 0], [0, 1], .4); else P.polyline(cercle(A, .55, 0, s.angle * RAD, 24), { color: C.violet, width: 2 });
      P.text(A, "A", { dx: -8, dy: 15, align: "right", size: 18 }); P.text(B, "B", { dx: 9, dy: 14, size: 18 }); P.text(D, "C", { dx: 2, dy: -15, align: "center", size: 18 });
    },
    handles: s => { const { B, D } = sommets(s); return [{ id: "C", x: D[0], y: D[1], color: C.green, move: (x, y) => { const a = borne(Math.round(Math.atan2(y, x) / RAD), 40, 140); s.angle = Math.abs(a - 90) <= 2 ? 90 : a; s.c = cran(Math.hypot(x, y), .5, 1, 5); } }, { id: "B", x: B[0], y: B[1], color: C.amber, move: x => { s.b = cran(x, .5, 1, 5); } }]; },
    info(s) {
      const { B, D } = sommets(s), bc = (B[0] - D[0]) ** 2 + D[1] ** 2, somme = s.b ** 2 + s.c ** 2, ok = s.angle === 90;
      return {
        formulas: [R`AB^2+AC^2=${tx(s.b ** 2)}+${tx(s.c ** 2)}=${tx(somme)}`, R`BC^2${ok ? "=" : R`\approx `}${tx(bc)}\qquad BC${vaut(Math.sqrt(bc))}`],
        steps: ["L’aire de chaque carré est le carré de la longueur du côté qui le porte.", ok ? "Angle droit : le grand carré a exactement la même aire que les deux autres réunis." : s.angle < 90 ? "Angle aigu : BC² est plus petit que la somme des deux autres." : "Angle obtus : BC² est plus grand que la somme des deux autres."],
        status: { ok, text: ok ? "✓ AB² + AC² = BC² : le triangle est rectangle en A." : "AB² + AC² ≠ BC² : le triangle n’est pas rectangle en A." }
      };
    },
    legend: [[C.amber, "carré de côté AB"], [C.green, "carré de côté AC"], [C.blue, "carré de côté BC"]],
    question: "Un triangle a pour côtés 5, 12 et 13. Est-il rectangle ? Quel calcul le prouve ?",
    insight: "Le théorème calcule une longueur quand on sait que le triangle est rectangle. La réciproque prouve que le triangle est rectangle quand on connaît les trois longueurs."
  });

  const TH = { A: [0, 1], B: [-3.5, -3], C: [4.5, -3] }, sur = (Q, k) => [TH.A[0] + k * (Q[0] - TH.A[0]), TH.A[1] + k * (Q[1] - TH.A[1])];
  const long = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const rapport = (Q, x, y) => ((x - TH.A[0]) * (Q[0] - TH.A[0]) + (y - TH.A[1]) * (Q[1] - TH.A[1])) / long(TH.A, Q) ** 2;
  add({
    id: "thales", category: "Géométrie", level: "3ème", chapter: "Triangles", title: "Thalès : le même triangle, en plus petit",
    desc: "Déplace M sur la droite (AB), même de l’autre côté de A, et compare les trois rapports.",
    controls: [
      { key: "k", type: "range", label: "Position de M : AM ÷ AB", min: -1, max: 1.4, step: 0.05, value: 0.6, animate: true, onChange: s => { if (!s.libre) s.n = s.k; } },
      { key: "libre", type: "toggle", label: "Placer N librement", value: false, onChange: s => { s.n = s.libre ? cran(s.k + .2, .05, -1, 1.4) : s.k; } },
      { key: "n", type: "range", label: "Position de N : AN ÷ AC", min: -1, max: 1.4, step: 0.05, value: 0.6, visible: s => s.libre, prerequis: { libre: true } }
    ],
    view: () => ({ x: [-7.5, 7.5], y: [-5.2, 5.6], equal: true }),
    draw(P, s) {
      const N = sur(TH.C, s.n), Mm = sur(TH.B, s.k), ok = Math.abs(s.k - s.n) < 1e-9;
      P.axes({ nu: true });
      for (const Q of [TH.B, TH.C]) P.line(sur(Q, -2), sur(Q, 2), { color: C.muted, width: 1.2 });
      P.polygon([TH.A, TH.B, TH.C], { fill: "blue/.1" }); P.polygon([TH.A, Mm, N], { fill: "amber/.2" });
      P.line(TH.B, TH.C, { color: C.blue, width: 3 }); P.line(Mm, N, { color: ok ? C.green : C.red, width: 3 });
      for (const [p, nom, dx, dy] of [[TH.A, "A", 14, -6], [TH.B, "B", -14, 12], [TH.C, "C", 14, 12]]) { P.point(p, { color: C.text, r: 4 }); P.text(p, nom, { dx, dy, align: "center", size: 18 }); }
      if (Math.abs(s.k) > .04) P.text(Mm, "M", { dx: s.k > 0 ? -18 : 18, dy: -10, align: "center", size: 18 }); if (Math.abs(s.n) > .04) P.text(N, "N", { dx: s.n > 0 ? 18 : -18, dy: -10, align: "center", size: 18 });
    },
    handles: s => [{ id: "M", x: sur(TH.B, s.k)[0], y: sur(TH.B, s.k)[1], color: C.amber, move: (x, y) => { s.k = cran(rapport(TH.B, x, y), .05, -1, 1.4); if (!s.libre) s.n = s.k; } }].concat(s.libre ? [{ id: "N", x: sur(TH.C, s.n)[0], y: sur(TH.C, s.n)[1], color: C.violet, move: (x, y) => { s.n = cran(rapport(TH.C, x, y), .05, -1, 1.4); } }] : []),
    info(s) {
      const Mm = sur(TH.B, s.k), N = sur(TH.C, s.n), ok = Math.abs(s.k - s.n) < 1e-9, nul = s.k === 0 && s.n === 0;
      return {
        formulas: [R`\dfrac{AM}{AB}=${tx(Math.abs(s.k))}\qquad\dfrac{AN}{AC}=${tx(Math.abs(s.n))}\qquad\dfrac{MN}{BC}${ok ? "=" : R`\approx `}${tx(long(Mm, N) / 8)}`],
        steps: [s.k > 1 ? "M est au-delà de B : le triangle AMN est un agrandissement." : s.k > 0 ? "M est entre A et B : le triangle AMN est une réduction." : s.k < 0 ? "M est de l’autre côté de A : c’est la configuration « papillon », et le théorème reste vrai." : "M est en A : il n’y a plus de triangle AMN.", ok ? "Trois rapports égaux : chaque longueur est multipliée par le même nombre." : "Le troisième rapport n’est plus égal aux autres : (MN) n’est pas parallèle à (BC)."],
        status: nul ? { ok: false, text: "M et N sont confondus avec A." } : { ok, text: ok ? "✓ AM/AB = AN/AC, points dans le même ordre : (MN) et (BC) sont parallèles." : s.k === -s.n ? "Les rapports sont égaux, mais M et N sont de part et d’autre de A : les droites ne sont pas parallèles." : "AM/AB ≠ AN/AC : (MN) et (BC) ne sont pas parallèles." }
      };
    },
    legend: [[C.blue, "triangle ABC"], [C.amber, "triangle AMN"], [C.green, "(MN) parallèle à (BC)"], [C.red, "(MN) non parallèle"]],
    question: "Place N librement : peux-tu avoir AM/AB = AN/AC sans que (MN) soit parallèle à (BC) ?",
    insight: "Pour la réciproque, l’égalité des rapports ne suffit pas : les points doivent aussi être placés dans le même ordre sur les deux droites."
  });

  add({
    id: "triangle", category: "Géométrie", level: "3ème", chapter: "Triangles", title: "Cosinus, sinus, tangente : des rapports qui ne dépendent que de l’angle",
    desc: "Agrandis le triangle sans changer l’angle : les longueurs changent, les rapports non.",
    controls: [
      { key: "angle", type: "range", label: "Angle en A", min: 5, max: 85, step: 1, value: 35, animate: true, format: v => v + "°" },
      { key: "h", type: "range", label: "Hypoténuse AC", min: 2, max: 8, step: 0.5, value: 6.5 }
    ],
    view: () => ({ x: [-1.4, 10.6], y: [-1.3, 8.4], equal: true }),
    draw(P, s) {
      const t = s.angle * RAD, D = [s.h * Math.cos(t), s.h * Math.sin(t)], B = [D[0], 0];
      P.axes({ nu: true });
      P.polyline(cercle([0, 0], s.h, 0, Math.PI / 2, 60), { color: C.muted, width: 1.2, dash: [5, 5] });
      P.polygon([[0, 0], B, D], { fill: "blue/.07" });
      P.line([0, 0], B, { color: C.amber, width: 4 }); P.line(B, D, { color: C.green, width: 4 }); P.line([0, 0], D, { color: C.blue, width: 4 });
      droit(P, B, [-1, 0], [0, 1], Math.min(.4, D[1] / 2, D[0] / 2)); P.polyline(cercle([0, 0], 1.1, 0, t, 30), { color: C.violet, width: 2.4 });
      P.text([1.45 * Math.cos(t / 2), 1.45 * Math.sin(t / 2)], s.angle + "°", { color: C.violet, size: 17, dy: 2 });
      P.text([D[0] / 2, 0], "AB = " + f2(D[0]), { color: C.amber, align: "center", dy: 20, size: 17 }); P.text([D[0], D[1] / 2], "BC = " + f2(D[1]), { color: C.green, dx: 12, size: 17 });
      P.text([D[0] / 2, D[1] / 2], "AC = " + f2(s.h), { color: C.blue, align: "right", dx: -12, dy: -12, size: 17 });
      P.text([0, 0], "A", { dx: -14, dy: 8, align: "center", size: 18 }); P.text(B, "B", { dx: 8, dy: 16, size: 18 }); P.text(D, "C", { dx: 6, dy: -16, size: 18 });
    },
    handles: s => { const t = s.angle * RAD; return [{ id: "C", x: s.h * Math.cos(t), y: s.h * Math.sin(t), color: C.blue, move: (x, y) => { s.angle = borne(Math.round(Math.atan2(y, x) / RAD), 5, 85); s.h = cran(Math.hypot(x, y), .5, 2, 8); } }]; },
    info(s) {
      const t = s.angle * RAD, a = s.h * Math.cos(t), o = s.h * Math.sin(t), remarque = { 30: R`\sin30^\circ=\tfrac12`, 45: R`\tan45^\circ=1`, 60: R`\cos60^\circ=\tfrac12` }[s.angle];
      return {
        formulas: [R`\cos${s.angle}^\circ=\dfrac{AB}{AC}${exact(a) ? "=" : "\\approx"}\dfrac{${tx(a)}}{${tx(s.h)}}${vaut(Math.cos(t), 3)}`, R`\sin${s.angle}^\circ=\dfrac{BC}{AC}${exact(o) ? "=" : "\\approx"}\dfrac{${tx(o)}}{${tx(s.h)}}${vaut(Math.sin(t), 3)}`, R`\tan${s.angle}^\circ=\dfrac{BC}{AB}\approx\dfrac{${tx(o)}}{${tx(a)}}${vaut(Math.tan(t), 3)}`].concat(remarque ? [remarque] : []),
        steps: ["Change AC sans toucher à l’angle : les trois rapports gardent la même valeur.", s.angle === 45 ? "À 45°, le triangle est isocèle : AB = BC, donc la tangente vaut 1." : s.angle < 45 ? "En dessous de 45°, le côté opposé est plus court que le côté adjacent : la tangente est inférieure à 1." : "Au-dessus de 45°, le côté opposé est plus long que le côté adjacent : la tangente dépasse 1."],
        status: null
      };
    },
    legend: [[C.amber, "côté adjacent à l’angle"], [C.green, "côté opposé à l’angle"], [C.blue, "hypoténuse"]],
    question: "Quand l’angle s’approche de 90°, vers quelle valeur va le cosinus ? Et que devient la tangente ?",
    insight: "Deux triangles rectangles qui ont le même angle aigu sont semblables : leurs côtés sont proportionnels, donc leurs rapports sont égaux."
  });

  /* ---------- Transformations ---------- */
  const DRAPEAU = [[0, 0], [0, 2.4], [1.6, 1.8], [.3, 1.25], [.3, 0]];
  const pose = f => DRAPEAU.map(([x, y]) => [x + f[0], y + f[1]]);
  const tourne = (O, a) => ([x, y]) => { const c = Math.cos(a), d = Math.sin(a), u = x - O[0], v = y - O[1]; return [O[0] + c * u - d * v, O[1] + d * u + c * v]; };
  const image = s => s.kind === "homothetie" ? ([x, y]) => [s.o[0] + s.k * (x - s.o[0]), s.o[1] + s.k * (y - s.o[1])] : s.kind === "rotation" ? tourne(s.o, s.angle * RAD) : s.kind === "centrale" ? tourne(s.o, Math.PI) : s.kind === "translation" ? ([x, y]) => [x + s.w[0], y + s.w[1]]
    : ([x, y]) => { const c = Math.cos(2 * s.axe * RAD), d = Math.sin(2 * s.axe * RAD), u = x - s.o[0], v = y - s.o[1]; return [s.o[0] + c * u + d * v, s.o[1] + d * u - c * v]; };
  add({
    id: "transformations", category: "Géométrie", level: "3ème", chapter: "Transformations", title: "Agrandir, tourner, retourner une figure",
    desc: "Homothétie, rotation, symétries, translation : déplace le centre et la figure, et regarde ce qui est conservé.",
    state: () => ({ o: [0, 0], f: [1, .5], w: [-5, -2] }),
    controls: [
      { key: "kind", type: "select", label: "Transformation", value: "homothetie", options: [["homothetie", "Homothétie"], ["rotation", "Rotation"], ["axiale", "Symétrie axiale"], ["centrale", "Symétrie centrale"], ["translation", "Translation"]] },
      { key: "k", type: "range", label: "Rapport k", min: -2, max: 2, step: 0.25, value: 1.75, animate: true, visible: s => s.kind === "homothetie" },
      { key: "angle", type: "range", label: "Angle de rotation", min: -180, max: 180, step: 5, value: 110, animate: true, format: v => v + "°", visible: s => s.kind === "rotation", prerequis: { kind: "rotation" } },
      { key: "axe", type: "range", label: "Inclinaison de l’axe", min: 0, max: 175, step: 5, value: 60, animate: true, format: v => v + "°", visible: s => s.kind === "axiale", prerequis: { kind: "axiale" } }
    ],
    view: () => ({ x: [-8.5, 8.5], y: [-5.6, 5.6], equal: true }),
    draw(P, s) {
      const F = pose(s.f), g = image(s), G = F.map(g), t = s.axe * RAD;
      P.axes({ nu: true });
      if (s.kind === "axiale") P.line([s.o[0] - 20 * Math.cos(t), s.o[1] - 20 * Math.sin(t)], [s.o[0] + 20 * Math.cos(t), s.o[1] + 20 * Math.sin(t)], { color: C.violet, width: 2.2 });
      F.slice(1, 3).forEach((p, i) => {
        const q = G[i + 1];
        if (s.kind === "rotation") { const r = long(p, s.o), a = Math.atan2(p[1] - s.o[1], p[0] - s.o[0]); P.polyline(cercle(s.o, r, a, a + s.angle * RAD, 60), { color: C.muted, width: 1.3, dash: [5, 5] }); }
        else if (s.kind === "homothetie") { const loin = Math.max(1, s.k), pres = Math.min(0, s.k), au = k => [s.o[0] + k * (p[0] - s.o[0]), s.o[1] + k * (p[1] - s.o[1])]; P.line(au(pres), au(loin), { color: C.muted, width: 1.3, dash: [5, 5] }); }
        else P.line(p, q, { color: C.muted, width: 1.3, dash: [5, 5] });
      });
      P.polygon(F, { fill: "blue/.2", color: C.blue, width: 2.4 }); P.polygon(G, { fill: "amber/.22", color: C.amber, width: 2.4 });
      if (s.kind === "translation") P.arrow(F[2], [F[2][0] + s.w[0], F[2][1] + s.w[1]], { color: C.violet });
      else if (s.kind !== "axiale") P.text(s.o, "O", { dx: 0, dy: 26, align: "center", size: 18 });
    },
    handles: s => [{ id: "figure", x: s.f[0] + .15, y: s.f[1], color: C.blue, move: (x, y) => { s.f = [cran(x, .25, -5, 5), cran(y, .25, -4, 3)]; } }].concat(s.kind === "translation" ? [{ id: "vecteur", x: s.f[0] + 1.6 + s.w[0], y: s.f[1] + 1.8 + s.w[1], color: C.violet, move: (x, y) => { s.w = [cran(x - s.f[0] - 1.6, .25, -9, 9), cran(y - s.f[1] - 1.8, .25, -7, 7)]; } }] : [{ id: "centre", x: s.o[0], y: s.o[1], color: C.violet, move: (x, y) => { s.o = [cran(x, .25, -6, 6), cran(y, .25, -4, 4)]; } }]),
    info(s) {
      if (s.kind === "homothetie") return {
        formulas: [R`OM'=|k|\times OM=${tx(Math.abs(s.k))}\times OM`, R`\text{aires}\times k^2=\times${tx(s.k ** 2, 4)}`],
        steps: [s.k < 0 ? "Rapport négatif : l’image est de l’autre côté du centre, à l’envers." : s.k === 0 ? "Rapport nul : toute la figure est écrasée sur O. Ce n’est plus une homothétie." : s.k > 1 ? "Rapport supérieur à 1 : c’est un agrandissement." : s.k === 1 ? "Rapport 1 : rien ne bouge." : "Rapport entre 0 et 1 : c’est une réduction.", "Les angles sont conservés ; les longueurs sont multipliées par |k| et les aires par k²."],
        status: s.k === 0 ? { ok: false, text: "Une homothétie a toujours un rapport non nul." } : null
      };
      const nom = { rotation: "La rotation", axiale: "La symétrie axiale", centrale: "La symétrie centrale", translation: "La translation" }[s.kind];
      return {
        formulas: [{ rotation: R`OM'=OM\qquad\widehat{MOM'}=${Math.abs(s.angle)}^\circ`, axiale: R`\text{l’axe est la médiatrice de }[MM']`, centrale: R`O\text{ est le milieu de }[MM']`, translation: R`\overrightarrow{MM'}=\vec u${s.w[0] || s.w[1] ? "" : R`=\vec 0`}` }[s.kind]],
        steps: [nom + " conserve les longueurs, les angles et les aires : la figure et son image se superposent.", s.kind === "axiale" ? "L’image est retournée, comme dans un miroir : c’est la seule des cinq transformations qui le fait." : s.kind === "centrale" ? "C’est la rotation de centre O et d’angle 180°." : s.kind === "rotation" ? (s.angle > 0 ? "Angle positif : on tourne dans le sens inverse des aiguilles d’une montre." : s.angle < 0 ? "Angle négatif : on tourne dans le sens des aiguilles d’une montre." : "Angle nul : rien ne bouge.") : "Tous les points avancent dans la même direction, dans le même sens et de la même longueur."],
        status: null
      };
    },
    legend: [[C.blue, "figure de départ"], [C.amber, "image"], [C.violet, "centre, axe ou vecteur"]],
    question: "Avec une homothétie de rapport −1, quelle transformation reconnais-tu ?",
    insight: "Une homothétie change la taille mais jamais la forme : c’est pour cela que les triangles de Thalès sont semblables."
  });

  /* ---------- Fonctions ---------- */
  add({
    id: "affine", category: "Analyse", level: "3ème", chapter: "Fonctions", title: "Fonction affine : la pente et le départ",
    desc: "Règle m et p, puis lis l’image d’un nombre sur la droite.",
    controls: [
      { key: "m", type: "range", label: "Coefficient directeur m", min: -4, max: 4, step: 0.5, value: 1.5, animate: true },
      { key: "p", type: "range", label: "Ordonnée à l’origine p", min: -4, max: 4, step: 0.5, value: -1 },
      { key: "nombre", type: "range", label: "Nombre de départ x", min: -5, max: 5, step: 0.5, value: 2 }
    ],
    view: () => ({ x: [-6.5, 6.5], y: [-6, 6] }),
    draw(P, s) {
      const f = x => s.m * x + s.p, y = f(s.nombre);
      P.axes();
      P.fn(f, { color: C.blue, width: 3 });
      // Escalier de la pente : on avance de 1, on monte de m.
      P.line([0, s.p], [1, s.p], { color: C.amber, width: 3 }); P.line([1, s.p], [1, s.p + s.m], { color: C.green, width: 3 });
      P.text([.5, s.p], "+1", { color: C.amber, align: "center", dy: s.m >= 0 ? 15 : -15, size: 16 }); if (s.m) P.text([1, s.p + s.m / 2], (s.m > 0 ? "+" : "") + f2(s.m), { color: C.green, dx: 9, size: 16 });
      P.line([s.nombre, 0], [s.nombre, y], { color: C.violet, width: 1.8, dash: [5, 5] }); P.line([s.nombre, y], [0, y], { color: C.violet, width: 1.8, dash: [5, 5] });
      P.point([s.nombre, y], { color: C.violet, r: 6 }); P.text([0, y], f2(y), { color: C.violet, dx: s.nombre >= 0 ? -10 : 10, align: s.nombre >= 0 ? "right" : "left", dy: -12, size: 17 });
    },
    handles: s => [{ id: "p", x: 0, y: s.p, color: C.amber, move: (x, y) => { s.p = cran(y, .5, -4, 4); } }, { id: "pente", x: 1, y: s.p + s.m, color: C.green, move: (x, y) => { s.m = cran(y - s.p, .5, -4, 4); } }, { id: "x", x: s.nombre, y: 0, color: C.violet, move: x => { s.nombre = cran(x, .5, -5, 5); } }],
    info(s) {
      const y = s.m * s.nombre + s.p;
      return {
        formulas: [R`f(x)=${affine(s.m, s.p)}`, R`f(${tx(s.nombre)})=${tx(s.m)}\times${entre(s.nombre)}${s.p ? (s.p > 0 ? "+" : "-") + tx(Math.abs(s.p)) : ""}=${tx(y)}`].concat(s.m ? [R`f(x)=0\iff x=${Number.isInteger(-s.p / s.m * 2) ? tx(-s.p / s.m) : R`${-s.p / s.m < 0 ? "-" : ""}\dfrac{${tx(Math.abs(s.p) * 2 / M.pgcd(Math.abs(s.p) * 2, Math.abs(s.m) * 2))}}{${tx(Math.abs(s.m) * 2 / M.pgcd(Math.abs(s.p) * 2, Math.abs(s.m) * 2))}}`}`] : []),
        steps: ["Quand x augmente de 1, f(x) " + (s.m > 0 ? "augmente de " + f2(s.m) : s.m < 0 ? "diminue de " + f2(-s.m) : "ne change pas") + " : c’est le coefficient directeur.", "La droite coupe l’axe vertical à la hauteur p = " + f2(s.p) + "."],
        status: { ok: null, text: s.m === 0 ? "m = 0 : la fonction est constante, la droite est horizontale." : s.p === 0 ? "p = 0 : la fonction est linéaire, c’est une situation de proportionnalité." : "La droite ne passe pas par l’origine : la fonction est affine, mais pas linéaire." }
      };
    },
    legend: [[C.amber, "on avance de 1"], [C.green, "on monte de m"], [C.violet, "x et son image"]],
    question: "Comment régler m et p pour que la droite passe par l’origine et par le point (2 ; 3) ?",
    insight: "p se lit en x = 0, et m se lit en avançant d’une unité : deux lectures suffisent pour retrouver l’expression."
  });

  /* ---------- Hasard et données ---------- */
  const LANCERS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000], memoire = new Map();
  const mille = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
  const tirages = s => { const cle = s.epreuve + "|" + s.n + "|" + s.serie; if (!memoire.has(cle)) { if (memoire.size > 300) memoire.clear(); memoire.set(cle, M.frequences(s.epreuve, LANCERS[s.n], s.serie)); } return memoire.get(cle); };
  add({
    id: "hasard", category: "Probabilités", level: "3ème", chapter: "Hasard et données", title: "Lancer un dé des milliers de fois",
    desc: "Augmente le nombre de lancers : les fréquences se rapprochent des probabilités.",
    controls: [
      { key: "n", type: "range", label: "Nombre de lancers", min: 0, max: 9, step: 1, value: 1, animate: true, format: v => mille(LANCERS[v]) },
      { key: "epreuve", type: "select", label: "Expérience", value: "de", options: [["de", "Un dé équilibré"], ["somme", "Somme de deux dés"], ["piece", "Une pièce"]], resetView: true },
      { key: "serie", type: "range", label: "Recommencer : série n°", min: 1, max: 30, step: 1, value: 4 }
    ],
    view: s => s.epreuve === "piece" ? { x: [-.75, 1.75], y: [-.09, 1.06] } : s.epreuve === "somme" ? { x: [1, 13], y: [-.05, .56] } : { x: [.1, 6.9], y: [-.06, .66] },
    draw(P, s) {
      const e = M.EPREUVES[s.epreuve], f = tirages(s), x = i => s.epreuve === "piece" ? i : e.issues[i];
      P.axes({ xLabel: "", yLabel: "fréquence", xTicks: false });
      f.forEach((v, i) => {
        P.polygon([[x(i) - .34, 0], [x(i) + .34, 0], [x(i) + .34, v], [x(i) - .34, v]], { fill: "blue/.28", color: C.blue, width: 1.8 });
        P.line([x(i) - .44, e.p[i]], [x(i) + .44, e.p[i]], { color: C.amber, width: 3 });
        P.text([x(i), 0], String(e.issues[i]), { align: "center", dy: 14, size: 17 });
        if (P.screen(1, 0)[0] - P.screen(0, 0)[0] > 38) P.text([x(i), v > .09 ? v / 2 : v], f2(v, s.n < 3 ? 2 : 3), { align: "center", dy: v > .09 ? 0 : -11, size: 14, color: C.blue });
      });
    },
    info(s) {
      const e = M.EPREUVES[s.epreuve], f = tirages(s), ecart = Math.max(...f.map((v, i) => Math.abs(v - e.p[i]))), n = LANCERS[s.n];
      return {
        formulas: [{ de: R`P(\text{chaque face})=\dfrac16\approx0{,}167`, somme: R`P(\text{somme}=7)=\dfrac6{36}\qquad P(\text{somme}=2)=\dfrac1{36}`, piece: R`P(\text{pile})=P(\text{face})=\dfrac12` }[s.epreuve], R`\text{plus grand écart}${vaut(ecart, 3)}`],
        steps: [mille(n) + " lancers simulés. Le trait orange est la probabilité, la barre bleue la fréquence observée.", s.epreuve === "somme" ? "7 sort le plus souvent : il y a six façons de l’obtenir (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), une seule pour 2." : "Change de série : avec peu de lancers les barres bougent beaucoup, avec beaucoup de lancers presque plus."],
        status: { ok: ecart < .02 ? true : null, text: ecart < .02 ? "✓ Toutes les fréquences sont à moins de 0,02 des probabilités." : "Les fréquences s’écartent encore jusqu’à " + f2(ecart, 3) + " des probabilités : c’est normal avec " + mille(n) + " lancers." }
      };
    },
    legend: [[C.blue, "fréquence observée"], [C.amber, "probabilité"]],
    question: "Après cinq 6 d’affilée, le dé a-t-il moins de chances de redonner un 6 ?",
    insight: "Le dé n’a pas de mémoire. Ce sont les proportions qui se stabilisent quand le nombre de lancers augmente, pas les résultats qui se compensent."
  });

  const SERIES = { reguliere: [8, 10, 11, 12, 13, 14, 16], extreme: [10, 11, 11, 12, 12, 13, 1], groupes: [4, 5, 6, 12, 15, 16, 17], egales: [12, 12, 12, 12, 12, 12, 12] };
  add({
    id: "moyenne", category: "Probabilités", level: "3ème", chapter: "Hasard et données", title: "Moyenne ou médiane : qui résiste ?",
    desc: "Déplace une note très loin des autres : la moyenne la suit, la médiane presque pas.",
    state: () => ({ notes: SERIES.reguliere.slice() }),
    controls: [
      { key: "derniere", type: "range", label: "Déplacer la dernière note", min: 0, max: 20, step: 0.5, value: 16, animate: true, onChange: s => { s.notes[6] = s.derniere; } },
      { key: "exemple", type: "select", label: "Série de départ", value: "reguliere", options: [["reguliere", "Notes régulières"], ["extreme", "Une note très basse"], ["groupes", "Deux groupes"], ["egales", "Notes toutes égales"]], onChange: s => { s.notes = SERIES[s.exemple].slice(); s.derniere = s.notes[6]; } }
    ],
    view: () => ({ x: [-1.2, 21.2], y: [-2.9, 4.8] }),
    draw(P, s) {
      const m = M.moyenne(s.notes), me = M.mediane(s.notes), pile = new Map();
      P.axes({ y: false, xLabel: "note" });
      P.line([me, 0], [me, 4], { color: C.green, width: 2.4, dash: [6, 5] }); P.text([me, 4], "médiane " + f2(me), { color: C.green, align: me > 15 ? "right" : "left", dx: me > 15 ? -8 : 8, size: 17 });
      // La règle tient en équilibre sur la moyenne.
      P.polygon([[m, -.62], [m - .55, -1.75], [m + .55, -1.75]], { fill: "amber/.85", color: C.amber, width: 1.5 }); P.text([m, -1.75], "moyenne " + f2(m), { color: C.amber, align: "center", dy: 16, size: 17 });
      s.notes.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).forEach(([v, i]) => { const h = pile.get(v) || 0; pile.set(v, h + 1); P.point([v, .42 + .62 * h], { color: i === 6 ? C.red : C.blue, r: 8 }); });
    },
    handles: s => { const pile = new Map(); return s.notes.map((v, i) => { const h = pile.get(v) || 0; pile.set(v, h + 1); return { id: "note" + i, x: v, y: .42 + .62 * h, color: i === 6 ? C.red : C.blue, move: x => { s.notes[i] = cran(x, .5, 0, 20); if (i === 6) s.derniere = s.notes[6]; } }; }); },
    info(s) {
      const t = [...s.notes].sort((a, b) => a - b), m = M.moyenne(t), me = M.mediane(t);
      return {
        formulas: [R`\text{moyenne}=\dfrac{${t.map(v => tx(v)).join("+")}}7${Number.isInteger(m * 100) ? "=" : R`\approx `}${tx(m)}`, R`${t.slice(0, 3).map(v => tx(v)).join(R`\,;\,`)}\,;\ \boxed{${tx(me)}}\ ;\,${t.slice(4).map(v => tx(v)).join(R`\,;\,`)}`],
        steps: ["Médiane : dans la série rangée, la quatrième note sur sept. Il y a autant de notes avant qu’après.", "Moyenne : la même note pour tous donnerait le même total. C’est le point d’équilibre de la règle.", "Étendue : " + f2(t[6]) + " − " + f2(t[0]) + " = " + f2(t[6] - t[0]) + "."],
        status: Math.abs(m - me) >= 1 ? { ok: null, text: "Écart de " + f2(Math.abs(m - me)) + " : une valeur éloignée tire la moyenne vers elle." } : { ok: null, text: "Moyenne et médiane sont proches : la série est plutôt équilibrée." }
      };
    },
    legend: [[C.green, "médiane"], [C.amber, "moyenne"], [C.red, "dernière note"]],
    question: "Peux-tu changer une seule note pour faire monter la moyenne sans changer la médiane ?",
    insight: "La médiane ne regarde que l’ordre des valeurs. La moyenne utilise toutes les valeurs : une seule, très grande ou très petite, suffit à la déplacer."
  });

  /* ---------- Nombres et calculs ---------- */
  const COULEURS = ["blue", "amber", "green", "violet", "red"];
  add({
    id: "euclide", category: "Algèbre", level: "3ème", chapter: "Nombres et calculs", title: "PGCD : remplir un rectangle avec des carrés",
    desc: "On pose les plus grands carrés possibles, puis on recommence dans le reste : le dernier carré donne le PGCD.",
    controls: [
      { key: "a", type: "range", label: "Longueur a", min: 2, max: 40, step: 1, value: 30, resetView: true },
      { key: "b", type: "range", label: "Largeur b", min: 2, max: 40, step: 1, value: 18, resetView: true },
      { key: "etape", type: "range", label: "Étapes montrées", min: 1, max: 8, step: 1, value: 8, animate: true, duration: 6 },
      { key: "pavage", type: "toggle", label: "Paver tout le rectangle avec le PGCD", value: false }
    ],
    view: s => { const m = Math.max(s.a, s.b); return { x: [-.05 * m - .5, s.a + .3 * m], y: [-.12 * m, s.b + .05 * m + .5], equal: true }; },
    draw(P, s) {
      const e = M.euclide(s.a, s.b), petits = [];
      P.axes({ nu: true });
      for (const [x, y, c, etape] of e.carres) if (etape < s.etape) { const n = COULEURS[etape % 5]; P.polygon([[x, y], [x + c, y], [x + c, y + c], [x, y + c]], { fill: n + "/.2", color: C[n], width: 2 }); if (c >= Math.max(s.a, s.b) / 11) P.text([x + c / 2, y + c / 2], String(c), { color: C[n], align: "center", size: 18 }); }
      if (s.pavage) { for (let x = e.pgcd; x < s.a; x += e.pgcd) petits.push([[x, 0], [x, s.b]]); for (let y = e.pgcd; y < s.b; y += e.pgcd) petits.push([[0, y], [s.a, y]]); P.segments(petits, { color: "text/.55", width: 1.2 }); }
      P.polygon([[0, 0], [s.a, 0], [s.a, s.b], [0, s.b]], { color: C.text, width: 2.6 });
      P.text([s.a / 2, 0], "a = " + s.a, { align: "center", dy: 18, size: 18 }); P.text([s.a, s.b / 2], "b = " + s.b, { dx: 10, size: 18 });
    },
    handles: s => [{ id: "coin", x: s.a, y: s.b, color: C.violet, move: (x, y) => { s.a = cran(x, 1, 2, 40); s.b = cran(y, 1, 2, 40); } }],
    info(s) {
      const e = M.euclide(s.a, s.b);
      return {
        formulas: e.divisions.slice(0, s.etape).map(([d, q, k, r]) => R`${d}=${q}\times${k}+${r}`).concat(s.etape >= e.divisions.length ? [R`\operatorname{PGCD}(${s.a}\,;\,${s.b})=${e.pgcd}`] : []),
        steps: [s.etape >= e.divisions.length ? "Le reste est nul : le dernier diviseur, " + e.pgcd + ", est le PGCD." : "Il reste un rectangle : on recommence avec son petit côté.", "Le plus grand carré qui pave exactement le rectangle a pour côté " + e.pgcd + " : il en faut " + (s.a / e.pgcd) + " × " + (s.b / e.pgcd) + " = " + s.a * s.b / e.pgcd ** 2 + "."],
        status: { ok: null, text: e.pgcd === 1 ? "a et b sont premiers entre eux : la fraction a/b est irréductible." : "La fraction " + s.a + "/" + s.b + " se simplifie par " + e.pgcd + " : elle vaut " + s.a / e.pgcd + "/" + s.b / e.pgcd + "." }
      };
    },
    legend: [[C.blue, "première division"], [C.amber, "deuxième division"], [C.green, "troisième division"], [C.violet, "quatrième division"]],
    question: "Essaie 34 et 21 : pourquoi faut-il autant d’étapes ?",
    insight: "Un nombre divise a et b s’il divise b et le reste de a par b : à chaque étape, on garde le même PGCD avec des nombres plus petits."
  });

  add({
    id: "fractions", category: "Algèbre", level: "3ème", chapter: "Nombres et calculs", title: "Fractions : additionner, multiplier, voir",
    desc: "Pour additionner, il faut des parts de même taille ; pour multiplier, on prend une part d’une part.",
    controls: [
      { key: "op", type: "select", label: "Opération", value: "produit", options: [["produit", "Produit"], ["somme", "Somme"]], resetView: true },
      { key: "a", type: "range", label: "Premier numérateur", min: 1, max: 8, step: 1, value: 2, onChange: s => { s.b = Math.max(s.a, s.b); } },
      { key: "b", type: "range", label: "Premier dénominateur", min: 1, max: 8, step: 1, value: 3, onChange: s => { s.a = Math.min(s.a, s.b); } },
      { key: "c", type: "range", label: "Second numérateur", min: 1, max: 8, step: 1, value: 3, onChange: s => { s.d = Math.max(s.c, s.d); } },
      { key: "d", type: "range", label: "Second dénominateur", min: 1, max: 8, step: 1, value: 4, onChange: s => { s.c = Math.min(s.c, s.d); } }
    ],
    view: s => s.op === "produit" ? { x: [-.3, 1.3], y: [-.16, 1.12], equal: true } : { x: [-.08, 2.12], y: [-.35, 3.75] },
    draw(P, s) {
      P.axes({ nu: true });
      const boite = (x, y, w, h, style) => P.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], style);
      if (s.op === "produit") {
        boite(0, 0, s.a / s.b, 1, { fill: "blue/.2" }); boite(0, 0, 1, s.c / s.d, { fill: "amber/.2" }); boite(0, 0, s.a / s.b, s.c / s.d, { fill: "green/.45" });
        const traits = []; for (let i = 1; i < s.b; i++) traits.push([[i / s.b, 0], [i / s.b, 1]]); for (let j = 1; j < s.d; j++) traits.push([[0, j / s.d], [1, j / s.d]]);
        P.segments(traits, { color: "text/.45", width: 1.2 }); boite(0, 0, 1, 1, { color: C.text, width: 2.6 }); boite(0, 0, s.a / s.b, s.c / s.d, { color: C.green, width: 3 });
        P.text([s.a / s.b / 2, 0], s.a + "/" + s.b, { color: C.blue, align: "center", dy: 17, size: 18 }); P.text([0, s.c / s.d / 2], s.c + "/" + s.d, { color: C.amber, align: "right", dx: -10, size: 18 });
        return;
      }
      const m = s.b * s.d, barre = (y, parts, unites, couleur, texte, debut = 0) => {
        for (let k = 0; k < unites; k++) boite((debut + k) / parts, y, 1 / parts, .62, { fill: couleur + "/.32", color: C[couleur], width: parts > 30 ? .8 : 1.4 });
        P.text([(debut + unites) / parts, y + .31], texte, { color: C[couleur], dx: 10, size: 17 });
      };
      barre(2.9, s.b, s.a, "blue", s.a + "/" + s.b); barre(2, s.d, s.c, "amber", s.c + "/" + s.d);
      barre(.7, m, s.a * s.d, "blue", ""); barre(.7, m, s.c * s.b, "amber", s.a * s.d + "/" + m + " + " + s.c * s.b + "/" + m, s.a * s.d);
      for (const x of [0, 1, 2]) { P.line([x, .25], [x, 3.62], { color: C.text, width: x === 1 ? 1.8 : 1.2, dash: x === 1 ? [5, 5] : null }); P.text([x, .25], String(x), { align: "center", dy: 14, size: 17 }); }
    },
    info(s) {
      const n = s.op === "produit" ? s.a * s.c : s.a * s.d + s.c * s.b, m = s.b * s.d, g = M.pgcd(n, m), simple = g > 1 ? "=" + (m / g === 1 ? n / g : R`\dfrac{${n / g}}{${m / g}}`) : "";
      return s.op === "produit" ? {
        formulas: [R`\dfrac{${s.a}}{${s.b}}\times\dfrac{${s.c}}{${s.d}}=\dfrac{${s.a}\times${s.c}}{${s.b}\times${s.d}}=\dfrac{${n}}{${m}}${simple}`],
        steps: ["Le carré est coupé en " + s.b + " × " + s.d + " = " + m + " parts égales.", "La zone verte en contient " + s.a + " × " + s.c + " = " + n + "."], status: null
      } : {
        formulas: [R`\dfrac{${s.a}}{${s.b}}+\dfrac{${s.c}}{${s.d}}=\dfrac{${s.a * s.d}}{${m}}+\dfrac{${s.c * s.b}}{${m}}=\dfrac{${n}}{${m}}${simple}`],
        steps: [s.b === s.d ? "Les parts ont déjà la même taille : on pourrait additionner directement les numérateurs." : "Les parts n’ont pas la même taille : on recoupe tout en parts de 1/" + m + ".", "On compte alors les parts : " + s.a * s.d + " + " + s.c * s.b + " = " + n + "."],
        status: { ok: null, text: n > m ? "Le total dépasse 1." : n === m ? "Le total vaut exactement 1." : "Le total est inférieur à 1." }
      };
    },
    legend: [[C.blue, "première fraction"], [C.amber, "seconde fraction"], [C.green, "produit"]],
    question: "Pourquoi le produit de deux fractions inférieures à 1 est-il plus petit que chacune d’elles ?",
    insight: "« Les deux tiers de trois quarts » est une part d’une part : on multiplie. Pour additionner, il faut d’abord compter dans la même unité."
  });

  const OBJETS = [[-7, "un virus"], [-4.1, "un cheveu"], [-2.3, "une fourmi"], [.23, "un humain"], [2.52, "la tour Eiffel"], [3.95, "l’Everest"], [7.1, "la Terre"], [8.58, "Terre–Lune"], [9.14, "le Soleil"], [11.18, "Terre–Soleil"]];
  const decimale = (m, n) => { const s = Number((m * 10 ** n).toPrecision(2)); return n >= 0 ? tx(s, 2) : s.toFixed(Math.max(0, 1 - n)).replace(/0+$/, "").replace(/\.$/, "").replace(".", "{,}"); };
  add({
    id: "puissances", category: "Algèbre", level: "3ème", chapter: "Nombres et calculs", title: "Puissances de 10 : du virus au Soleil",
    desc: "Change l’exposant : un pas de plus sur cette règle multiplie la longueur par 10.",
    controls: [
      { key: "n", type: "range", label: "Exposant n", min: -9, max: 12, step: 1, value: 3, animate: true, duration: 14 },
      { key: "m", type: "range", label: "Nombre a, entre 1 et 10", min: 1, max: 9.9, step: 0.1, value: 1.8 }
    ],
    view: () => ({ x: [-10, 13.4], y: [-2.3, 4.2] }),
    draw(P, s) {
      const x = s.n + Math.log10(s.m), large = P.size().width > 640, proche = OBJETS.reduce((a, o) => Math.abs(o[0] - x) < Math.abs(a[0] - x) ? o : a);
      P.axes({ y: false, xTicks: false, xLabel: "" });
      for (let k = -9; k <= 13; k++) { P.line([k, -.16], [k, .16], { color: C.axis, width: 1.6 }); if (large || k % 3 === 0) { P.text([k, 0], "10", { align: "center", dy: 22, size: 15, color: C.muted }); P.text([k, 0], String(k).replace("-", "−"), { dx: 8, dy: 14, size: 11, color: C.muted }); } }
      OBJETS.forEach((o, i) => { const haut = 1 + (i % 3) * .95, elu = o === proche; P.line([o[0], 0], [o[0], haut], { color: elu ? C.green : "muted/.5", width: elu ? 2 : 1.2 }); P.point([o[0], 0], { color: elu ? C.green : C.muted, r: 5 }); if (large || elu) P.text([o[0], haut], o[1], { align: o[0] > 9 ? "right" : "center", dy: -11, size: 15, color: elu ? C.green : C.muted }); });
      P.line([x, 0], [x, -1.15], { color: C.amber, width: 2.4 }); P.text([x, -1.15], f2(s.m) + " × 10", { color: C.amber, align: "center", dy: 14, size: 18 }); P.text([x, -1.15], String(s.n).replace("-", "−"), { color: C.amber, dx: 32, dy: 6, size: 13 });
    },
    handles: s => [{ id: "nombre", x: s.n + Math.log10(s.m), y: 0, color: C.amber, move: x => { const v = borne(x, -9, 12.99); s.n = Math.floor(v); s.m = cran(10 ** (v - s.n), .1, 1, 9.9); } }],
    info(s) {
      const x = s.n + Math.log10(s.m), proche = OBJETS.reduce((a, o) => Math.abs(o[0] - x) < Math.abs(a[0] - x) ? o : a);
      return {
        formulas: [R`${tx(s.m)}\times10^{${s.n}}=${decimale(s.m, s.n)}\ \text{m}`, s.n < 0 ? R`10^{${s.n}}=\dfrac1{10^{${-s.n}}}` : R`10^{${s.n}}=1${s.n ? R`\underbrace{0\cdots0}_{${s.n}\text{ zéro${s.n > 1 ? "s" : ""}}}` : ""}`],
        steps: ["Notation scientifique : un nombre entre 1 et 10 (10 exclu), multiplié par une puissance de 10.", "Ordre de grandeur le plus proche sur la règle : " + proche[1] + "."], status: null
      };
    },
    legend: [[C.amber, "ton nombre, en mètres"], [C.green, "objet le plus proche"]],
    question: "Entre un cheveu et la tour Eiffel, combien de fois faut-il multiplier par 10, à peu près ?",
    insight: "Multiplier par une puissance de 10, c’est ajouter des pas : 10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ."
  });

  add({
    id: "identites", category: "Algèbre", level: "3ème", chapter: "Nombres et calculs", title: "Les identités remarquables, avec des aires",
    desc: "Découpe un carré : le double produit n’est plus une formule à apprendre, il se voit.",
    controls: [
      { key: "forme", type: "select", label: "Identité", value: "plus", options: [["plus", "Carré d’une somme"], ["moins", "Carré d’une différence"], ["produit", "Produit somme par différence"]], resetView: true },
      { key: "a", type: "range", label: "Longueur a", min: 2, max: 6, step: 0.5, value: 4, resetView: true, onChange: s => { s.b = Math.min(s.b, s.a - .5); } },
      { key: "b", type: "range", label: "Longueur b", min: 0.5, max: 5.5, step: 0.5, value: 1.5, resetView: true, onChange: s => { s.b = Math.min(s.b, s.a - .5); } },
      { key: "t", type: "range", label: "Déplacer la pièce", min: 0, max: 1, step: 0.02, value: 0, animate: true, duration: 4, format: v => Math.round(100 * v) + " %", visible: s => s.forme === "produit", prerequis: { forme: "produit" } }
    ],
    view: s => s.forme === "moins" ? { x: [-1.1, s.a + 1.1], y: [-1, s.a + .7], equal: true } : { x: [-1.1, s.a + s.b + 1.1], y: [-1, s.a + (s.forme === "plus" ? s.b : 0) + .7], equal: true },
    draw(P, s) {
      const { a, b } = s, boite = (x, y, w, h, n, texte) => { P.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { fill: n + "/.24", color: C[n], width: 2 }); if (w > .4 && h > .4) P.text([x + w / 2, y + h / 2], texte, { color: C[n], align: "center", size: 19 }); };
      P.axes({ nu: true });
      if (s.forme === "plus") {
        boite(0, 0, a, a, "blue", "a²"); boite(a, 0, b, a, "green", "ab"); boite(0, a, a, b, "green", "ab"); boite(a, a, b, b, "amber", "b²");
        P.text([a / 2, 0], "a", { align: "center", dy: 17, size: 18 }); P.text([a + b / 2, 0], "b", { align: "center", dy: 17, size: 18 }); P.text([0, a / 2], "a", { align: "right", dx: -10, size: 18 }); P.text([0, a + b / 2], "b", { align: "right", dx: -10, size: 18 });
      } else if (s.forme === "moins") {
        const c = a - b; boite(0, 0, c, c, "blue", "(a − b)²"); boite(c, 0, b, c, "green", "b(a − b)"); boite(0, c, c, b, "green", "b(a − b)"); boite(c, c, b, b, "amber", "b²"); P.polygon([[0, 0], [a, 0], [a, a], [0, a]], { color: C.text, width: 2.6 });
        P.text([c / 2, 0], "a − b", { align: "center", dy: 17, size: 18 }); P.text([c + b / 2, 0], "b", { align: "center", dy: 17, size: 18 }); P.text([0, a / 2], "a", { align: "right", dx: -10, size: 18 });
      } else {
        const c = a - b, t = s.t, w = [c / 2 + t * (a + b / 2 - c / 2), c + b / 2 + t * (c / 2 - c - b / 2)], g = -t * Math.PI / 2, coin = ([x, y]) => [w[0] + x * Math.cos(g) - y * Math.sin(g), w[1] + x * Math.sin(g) + y * Math.cos(g)];
        P.polygon([[c, c], [a, c], [a, a], [c, a]], { fill: "muted/.1", color: C.muted, width: 1.4, dash: [5, 5] }); P.text([c + b / 2, c + b / 2], "b²", { color: C.muted, align: "center", size: 18 });
        boite(0, 0, a, c, "blue", "a(a − b)"); P.polygon([[-c / 2, -b / 2], [c / 2, -b / 2], [c / 2, b / 2], [-c / 2, b / 2]].map(coin), { fill: "green/.3", color: C.green, width: 2 }); P.text(w, "b(a − b)", { color: C.green, align: "center", size: 17 });
        P.text([a / 2, 0], t > .97 ? "a + b" : "a", { align: "center", dx: t > .97 ? 20 : 0, dy: 17, size: 18 }); P.text([0, c / 2], "a − b", { align: "right", dx: -8, size: 17 });
      }
    },
    info(s) {
      const { a, b } = s;
      if (s.forme === "plus") return { formulas: [R`(a+b)^2=a^2+2ab+b^2`, R`(${tx(a)}+${tx(b)})^2=${tx(a * a)}+2\times${tx(a * b)}+${tx(b * b)}=${tx((a + b) ** 2)}`], steps: ["Le grand carré a pour côté a + b.", "Il contient deux rectangles verts d’aire \\(ab\\) : oublier \\(2ab\\), c’est oublier ces deux rectangles."], status: { ok: null, text: "a² + b² = " + f2(a * a + b * b) + ", mais (a + b)² = " + f2((a + b) ** 2) + " : la différence est 2ab = " + f2(2 * a * b) + "." } };
      if (s.forme === "moins") return { formulas: [R`(a-b)^2=a^2-2ab+b^2`, R`(${tx(a)}-${tx(b)})^2=${tx(a * a)}-2\times${tx(a * b)}+${tx(b * b)}=${tx((a - b) ** 2)}`], steps: ["Le grand carré, de côté a, contient le carré bleu de côté a − b.", "On enlève deux bandes a × b ; leur coin commun b² a été enlevé deux fois, on le rajoute une fois."], status: null };
      return { formulas: [R`(a+b)(a-b)=a^2-b^2`, R`(${tx(a)}+${tx(b)})(${tx(a)}-${tx(b)})=${tx(a * a)}-${tx(b * b)}=${tx(a * a - b * b)}`], steps: ["On part d’un carré d’aire a², auquel il manque un coin d’aire b².", "On déplace la pièce verte : on obtient un rectangle de côtés a + b et a − b."], status: s.t >= 1 ? { ok: true, text: "✓ Même aire : a² − b² = (a + b)(a − b)." } : { ok: null, text: "Fais glisser la pièce verte jusqu’au bout." } };
    },
    legend: [[C.blue, "premier carré ou rectangle"], [C.green, "rectangles"], [C.amber, "petit carré b²"]],
    question: "Avec a = 100 et b = 1, comment calculer de tête 101² et 99 × 101 ?",
    insight: "Une identité remarquable est une égalité d’aires : elle se démontre en développant, elle se retient en regardant la figure."
  });

  add({
    id: "evolutions", category: "Algèbre", level: "3ème", chapter: "Nombres et calculs", title: "Pourcentages : une hausse, puis une baisse",
    desc: "Enchaîne deux évolutions et regarde si le prix revient à son point de départ.",
    controls: [
      { key: "t", type: "range", label: "Première évolution", min: -50, max: 100, step: 5, value: 20, animate: true, format: v => (v > 0 ? "+" : "") + v + " %", resetView: true, onChange: s => { if (s.retour) s.r = 100 / (1 + s.t / 100) - 100; } },
      { key: "r", type: "range", label: "Seconde évolution", min: -50, max: 100, step: 5, value: -20, format: v => (v > 0 ? "+" : "") + f2(v, 1) + " %", resetView: true, onChange: s => { s.retour = false; } },
      { key: "retour", type: "toggle", label: "Trouver l’évolution qui ramène au départ", value: false, resetView: true, onChange: s => { s.r = s.retour ? 100 / (1 + s.t / 100) - 100 : -s.t; if (!s.retour) s.r = borne(s.r, -50, 100); } }
    ],
    view: s => { const m = 100 * Math.max(1.2, 1 + s.t / 100, (1 + s.t / 100) * (1 + s.r / 100)); return { x: [-.75, 3.75], y: [-.12 * m, 1.24 * m] }; },
    draw(P, s) {
      const v = [100, 100 * (1 + s.t / 100), 100 * (1 + s.t / 100) * (1 + s.r / 100)], x = [0, 1.5, 3];
      P.axes({ y: false, xTicks: false, xLabel: "" });
      v.forEach((h, i) => { const n = ["blue", "amber", "green"][i]; P.polygon([[x[i] - .42, 0], [x[i] + .42, 0], [x[i] + .42, h], [x[i] - .42, h]], { fill: n + "/.26", color: C[n], width: 2.2 }); P.text([x[i], h], f2(h) + " €", { color: C[n], align: "center", dy: h < 100 && h > 80 ? 16 : -14, size: 18 }); P.text([x[i], 0], ["départ", "1re évolution", "2e évolution"][i], { align: "center", dy: 15, size: 15, color: C.muted }); });
      P.line([-.6, 100], [3.6, 100], { color: C.blue, width: 1.5, dash: [6, 5] });
      [[0, s.t], [1, s.r]].forEach(([i, t]) => { const m = x[i] + .75, y = Math.min(v[i], v[i + 1]) * .5; P.text([m, y], "× " + f2(1 + t / 100, 3), { align: "center", size: 16, dy: -10, color: C.violet }); P.text([m, y], "→", { align: "center", size: 18, dy: 9, color: C.violet }); });
    },
    info(s) {
      const c = 1 + s.t / 100, d = 1 + s.r / 100, g = c * d, ok = Math.abs(g - 1) < 1e-9;
      return {
        formulas: [R`100\times${tx(c, 3)}\times${tx(d, 3)}${Math.abs(d * 1000 - Math.round(d * 1000)) < 1e-6 ? "=" : R`\approx `}${tx(100 * g)}`, R`\text{évolution globale : }${tx(g, 4)}-1=${tx(100 * (g - 1))}\,\%`, R`\text{pour revenir : }\dfrac1{${tx(c, 3)}}${vaut(1 / c, 3)}`],
        steps: ["Augmenter de t % revient à multiplier par 1 + t/100 ; baisser de t %, par 1 − t/100.", "Deux évolutions successives se multiplient : on ne peut pas additionner les pourcentages."],
        status: { ok, text: ok ? "✓ Le prix est revenu à 100 €." : "Au total, le prix a " + (g > 1 ? "augmenté" : "baissé") + " de " + f2(Math.abs(100 * (g - 1))) + " %." }
      };
    },
    legend: [[C.blue, "départ : 100 €"], [C.amber, "après la première évolution"], [C.green, "après la seconde"]],
    question: "Un prix double. De quel pourcentage doit-il baisser pour revenir au départ ?",
    insight: "Les 20 % de baisse se calculent sur un prix plus grand que les 20 % de hausse : on enlève plus que ce qu’on avait ajouté."
  });

  /* ---------- Équations ---------- */
  const EQUATIONS = { a: [3, 2, 1, 8], b: [4, 1, 2, 9], c: [5, 2, 2, 8], d: [2, 3, 2, 5] };
  const membre = (m, p) => m && p ? (m === 1 ? "" : m) + "x + " + p : m ? (m === 1 ? "" : m) + "x" : String(p);
  function etapeDe(s) {
    let [a, b, c, d] = EQUATIONS[s.equation];
    if (s.etape >= 1) { a -= c; c = 0; }
    if (s.etape >= 2) { d -= b; b = 0; }
    if (s.etape >= 3 && a > 0) { d /= a; a = 1; }
    return [a, b, c, d];
  }
  add({
    id: "balance", category: "Algèbre", level: "3ème", chapter: "Équations", title: "Résoudre une équation avec une balance",
    desc: "Teste des valeurs de x, puis enlève la même chose des deux côtés pour trouver l’équilibre.",
    controls: [
      { key: "valeur", type: "range", label: "Valeur testée pour x", min: 0, max: 6, step: 0.5, value: 1, animate: true },
      { key: "etape", type: "range", label: "Étape de la résolution", min: 0, max: 3, step: 1, value: 0, format: v => ["départ", "on enlève les x", "on enlève les nombres", "on partage"][v] },
      { key: "equation", type: "select", label: "Équation", value: "a", options: Object.entries(EQUATIONS).map(([k, e]) => [k, membre(e[0], e[1]) + " = " + membre(e[2], e[3])]) }
    ],
    view: () => ({ x: [-6.6, 6.6], y: [-3.7, 3.9], equal: true }),
    draw(P, s) {
      const [a, b, c, d] = etapeDe(s), g = a * s.valeur + b, h = c * s.valeur + d, t = borne((g - h) * 3.2, -13, 13) * RAD, bout = [[-3.9 * Math.cos(t), 2.7 - 3.9 * Math.sin(t)], [3.9 * Math.cos(t), 2.7 + 3.9 * Math.sin(t)]], ok = Math.abs(g - h) < 1e-9;
      P.axes({ nu: true });
      P.line([0, 2.7], [0, -2.9], { color: C.axis, width: 5 }); P.line([-1.4, -2.9], [1.4, -2.9], { color: C.axis, width: 5 }); P.line(bout[0], bout[1], { color: C.axis, width: 5 }); P.point([0, 2.7], { color: ok ? C.green : C.amber, r: 9 });
      bout.forEach(([x, y], cote) => {
        const bas = y - 3.4, [m, p] = cote ? [c, d] : [a, b], pieces = [];
        P.line([x, y], [x - 1.7, bas], { color: C.muted, width: 1.6 }); P.line([x, y], [x + 1.7, bas], { color: C.muted, width: 1.6 }); P.line([x - 1.9, bas], [x + 1.9, bas], { color: C.axis, width: 4 });
        for (let k = 0; k < m; k++) pieces.push(["x", .72]); const entier = Number.isInteger(p) && p <= 9; if (entier) for (let k = 0; k < p; k++) pieces.push(["1", .5]); else if (p) pieces.push([f2(p), .9]);
        // Rangées de bas en haut : les boîtes « x » d'abord, les poids ensuite.
        let px = x - 1.62, py = bas + .06, haut = 0, sorte = "";
        for (const [nom, c2] of pieces) { if (px + c2 > x + 1.75 || (sorte && sorte !== nom)) { px = x - 1.62; py += haut + .08; haut = 0; } sorte = nom; const n = nom === "x" ? "blue" : "amber"; const caisse = [[px, py], [px + c2, py], [px + c2, py + c2], [px, py + c2]]; P.polygon(caisse, { fill: "background" }); P.polygon(caisse, { fill: n + "/.25", color: C[n], width: 1.8 }); P.text([px + c2 / 2, py + c2 / 2], nom, { color: C[n], align: "center", size: nom === "x" ? 19 : 15 }); px += c2 + .08; haut = Math.max(haut, c2); }
        P.text([x, bas], f2(cote ? h : g), { align: "center", dy: 18, size: 19, color: ok ? C.green : C.text });
      });
    },
    info(s) {
      const [a, b, c, d] = etapeDe(s), [A, B, , D] = EQUATIONS[s.equation], [, , E] = EQUATIONS[s.equation], g = a * s.valeur + b, h = c * s.valeur + d, ok = Math.abs(g - h) < 1e-9, sans = A === E, solution = sans ? null : (D - B) / (A - E);
      return {
        formulas: [0, 1, 2, 3].filter(k => k <= s.etape && !(sans && k === 3)).map(k => { const e = etapeDe({ ...s, etape: k }); return membre(e[0], e[1]).replace(/ /g, "") + "=" + membre(e[2], e[3]).replace(/ /g, "").replace(".", "{,}"); }),
        steps: ["Avec x = " + f2(s.valeur) + ", le côté gauche pèse " + f2(g) + " et le côté droit " + f2(h) + ".", ["On peut enlever la même chose des deux côtés : l’équilibre est conservé.", "On a enlevé " + (E === 1 ? "x" : E + "x") + " de chaque côté.", "On a enlevé " + B + " de chaque côté.", sans ? "Il ne reste plus de x : 0 = 2 est toujours faux." : "On a divisé chaque côté par " + (A - E) + "."][s.etape]],
        status: ok ? { ok: true, text: "✓ Équilibre : x = " + f2(s.valeur) + " est solution." } : { ok: false, text: sans ? "Le côté droit pèse toujours 2 de plus : cette équation n’a aucune solution." : s.etape === 3 ? "La balance ne contient plus qu’un x : la solution est x = " + f2(solution) + "." : "La balance penche " + (g > h ? "à gauche" : "à droite") + " : ce n’est pas la bonne valeur." }
      };
    },
    legend: [[C.blue, "une boîte de masse x"], [C.amber, "un poids de masse 1"]],
    question: "Pourquoi a-t-on le droit d’enlever un x de chaque côté, sans connaître sa valeur ?",
    insight: "Résoudre, c’est transformer l’équation sans changer ses solutions : on fait la même opération sur les deux membres."
  });

  /* ---------- Espace ---------- */
  const SOL = -1.7, anneau = (x, z, r, n = 48) => cercle([x, 0], r, 0, 2 * Math.PI, n).map(([a, b]) => [a, b, z]);
  function rond(P, x, z, r, couleur) {
    const p = anneau(x, z, r), fond = P.project([x, 0, z]).depth;
    for (let i = 0; i + 1 < p.length; i++) { const cache = (P.project(p[i]).depth + P.project(p[i + 1]).depth) / 2 > fond + 1e-6; P.line([p[i], p[i + 1]], { color: cache ? couleur + "/.35" : couleur, width: cache ? 1.2 : 2.2 }); }
  }
  add({
    id: "solides", category: "Géométrie", level: "3ème", chapter: "Espace", title: "Combien de cônes dans un cylindre ?",
    desc: "Verse le solide de gauche dans le cylindre de même hauteur : le niveau monte d’une fraction exacte.", three: true,
    controls: [
      { key: "verses", type: "range", label: "Nombre de fois qu’on le verse", min: 0, max: 3, step: 0.1, value: 1, animate: true, duration: 6 },
      { key: "solide", type: "select", label: "Solide", value: "cone", options: [["cone", "Cône"], ["boule", "Boule"]] },
      { key: "r", type: "range", label: "Rayon", min: 0.5, max: 1.2, step: 0.1, value: 1 },
      { key: "h", type: "range", label: "Hauteur", min: 1, max: 3.4, step: 0.1, value: 2.8, visible: s => s.solide === "cone" }
    ],
    draw(P, s) {
      const boule = s.solide === "boule", h = boule ? 2 * s.r : s.h, g = -1.45, d = 1.45, part = Math.min(1, s.verses * (boule ? 2 / 3 : 1 / 3)), niveau = SOL + h * part;
      if (boule) {
        const pts = []; for (let i = 1; i < 12; i++) { const t = Math.PI * i / 12; pts.push(...anneau(g, SOL + s.r - s.r * Math.cos(t), s.r * Math.sin(t), 24)); }
        P.volume(pts, { fill: "amber/.22", color: C.amber, width: 2.2 }); rond(P, g, SOL + s.r, s.r, "amber");
      } else { P.volume([...anneau(g, SOL + h, s.r), [g, 0, SOL]], { fill: "amber/.22", color: C.amber, width: 2.2 }); rond(P, g, SOL + h, s.r, "amber"); P.line([[g, 0, SOL], [g, 0, SOL + h]], { color: "amber/.6", width: 1.2, dash: [4, 4] }); }
      if (part > 0) { P.volume([...anneau(d, SOL, s.r), ...anneau(d, niveau, s.r)], { fill: "blue/.24" }); P.volume(anneau(d, niveau, s.r), { fill: "blue/.3", color: C.blue, width: 1.6 }); }
      P.volume([...anneau(d, SOL, s.r), ...anneau(d, SOL + h, s.r)], { color: C.text, width: 1.8 }); rond(P, d, SOL, s.r, "text"); rond(P, d, SOL + h, s.r, "text");
      P.text([d + s.r * 1.18, 0, SOL + h / 2], "h", { size: 18 }); P.line([[g, 0, boule ? SOL + s.r : SOL + h], [g + s.r, 0, boule ? SOL + s.r : SOL + h]], { color: C.violet, width: 2 }); P.text([g + s.r / 2, 0, boule ? SOL + s.r : SOL + h], "r", { size: 18, color: C.violet });
    },
    info(s) {
      const boule = s.solide === "boule", h = boule ? 2 * s.r : s.h, cyl = Math.PI * s.r ** 2 * h, v = boule ? 4 / 3 * Math.PI * s.r ** 3 : cyl / 3, part = s.verses * (boule ? 2 / 3 : 1 / 3);
      return {
        formulas: boule ? [R`V_{\text{boule}}=\dfrac43\pi r^3${vaut(v)}`, R`V_{\text{cylindre}}=\pi r^2\times2r=2\pi r^3${vaut(cyl)}`, R`\dfrac{V_{\text{boule}}}{V_{\text{cylindre}}}=\dfrac23`] : [R`V_{\text{cône}}=\dfrac13\pi r^2h${vaut(v)}`, R`V_{\text{cylindre}}=\pi r^2h${vaut(cyl)}`, R`\dfrac{V_{\text{cône}}}{V_{\text{cylindre}}}=\dfrac13`],
        steps: [boule ? "Le cylindre a le même rayon que la boule et pour hauteur son diamètre." : "Le cône et le cylindre ont la même base et la même hauteur.", "Verser " + f2(s.verses) + " fois donne " + f2(Math.min(part, 9) * 100, 0) + " % du cylindre" + (part > 1.0001 ? " : il déborde." : ".")],
        status: Math.abs(part - 1) < 1e-9 ? { ok: true, text: boule ? "✓ Une boule et demie remplit exactement le cylindre." : "✓ Trois cônes remplissent exactement le cylindre." } : { ok: null, text: part > 1 ? "Le cylindre est plein : le reste déborde." : "Continue à verser pour remplir le cylindre." }
      };
    },
    legend: [[C.amber, "solide que l’on verse"], [C.blue, "niveau dans le cylindre"], [C.violet, "rayon"]],
    question: "Si on double le rayon et la hauteur du cône, par combien son volume est-il multiplié ?",
    insight: "Tout solide « pointu » (cône, pyramide) a un volume égal au tiers de l’aire de sa base multipliée par sa hauteur."
  });

  /* ---------- Programmes ---------- */
  add({
    id: "tortue", category: "Géométrie", level: "3ème", chapter: "Algorithmique", title: "Le programme qui dessine des polygones",
    desc: "« Répéter, avancer, tourner » : trouve l’angle qui referme la figure.",
    controls: [
      { key: "angle", type: "range", label: "Tourner de", min: 5, max: 180, step: 1, value: 72, animate: true, duration: 24, format: v => v + "°", resetView: true },
      { key: "n", type: "range", label: "Répéter", min: 1, max: 36, step: 1, value: 5, format: v => v + " fois", resetView: true },
      { key: "pas", type: "range", label: "Avancer de", min: 10, max: 100, step: 10, value: 60, format: v => v + " pas", resetView: true }
    ],
    view: s => { const v = cadre(M.tortue(s.n, s.pas, s.angle).points, 0), m = Math.max(20, .12 * Math.max(v.x[1] - v.x[0], v.y[1] - v.y[0])); return { x: [v.x[0] - m, v.x[1] + m], y: [v.y[0] - m, v.y[1] + m], equal: true }; },
    draw(P, s) {
      const { points, cap, ferme } = M.tortue(s.n, s.pas, s.angle), fin = points[points.length - 1], [x, y] = P.screen(...fin), t = cap * RAD, v = P.fromScreen(x + 26 * Math.cos(t), y - 26 * Math.sin(t));
      P.axes({ nu: true });
      if (ferme) P.polygon(points, { fill: "blue/.1" });
      P.polyline(points, { color: C.blue, width: 3 }); points.slice(1, -1).forEach(p => P.point(p, { color: C.blue, r: 3.5 }));
      // Angle dont tourne le lutin, au premier virage.
      if (points.length > 1) { const [a, b] = points[1], u = P.fromScreen(P.screen(a, b)[0] + 58, P.screen(a, b)[1]); P.line([a, b], u, { color: C.violet, width: 1.4, dash: [5, 5] }); const r = (u[0] - a) * .62; P.polyline(cercle([a, b], r, 0, s.angle * RAD, 30), { color: C.violet, width: 2 }); P.text([a + r * Math.cos(s.angle * RAD / 2), b + r * Math.sin(s.angle * RAD / 2)], s.angle + "°", { color: C.violet, dx: 8, dy: -4, size: 16 }); }
      P.point(points[0], { color: C.green, r: 7 }); P.arrow(fin, v, { color: C.amber, width: 3 });
    },
    info(s) {
      const { ferme } = M.tortue(s.n, s.pas, s.angle), total = s.n * s.angle, besoin = 360 / M.pgcd(360, s.angle), tours = besoin * s.angle / 360;
      return {
        formulas: [R`${s.n}\times${s.angle}^\circ=${tx(total)}^\circ${total % 360 === 0 ? R`=${total / 360}\times360^\circ` : ""}`],
        steps: ["Répéter " + s.n + " fois : avancer de " + s.pas + " pas, tourner de " + s.angle + "°.", ferme ? "Le lutin a fait un nombre entier de tours sur lui-même : il revient à son point de départ, dans la même direction." : "Avec un angle de " + s.angle + "°, la figure se referme pour la première fois après " + besoin + " répétitions."],
        status: { ok: ferme, text: ferme ? (besoin === 2 ? "✓ La figure se referme : c’est un aller-retour." : tours === 1 ? "✓ La figure se referme : c’est un polygone régulier à " + besoin + " côtés." : "✓ La figure se referme en étoile, après " + tours + " tours.") : "La figure n’est pas refermée : " + s.n + " × " + s.angle + "° n’est pas un multiple de 360°." }
      };
    },
    legend: [[C.green, "départ"], [C.amber, "position finale"], [C.violet, "angle dont on tourne"]],
    question: "Quel angle faut-il pour dessiner un octogone régulier ? Et une étoile à cinq branches ?",
    insight: "Le lutin tourne de l’angle extérieur. Pour un polygone régulier à n côtés, il fait un tour complet : l’angle vaut 360 ÷ n."
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
