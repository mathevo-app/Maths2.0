/* Schémas des cours : moteur de figures. Les figures sont dans schemas-lycee.js et schemas-sup.js.
   Une figure est un SVG (couleurs du thème) surmonté d'étiquettes HTML écrites en LaTeX, qui gardent une taille lisible
   même quand la figure rétrécit. Fonctions pures, vérifiées par tests/schemas.test.cjs. */
(function (root) {
"use strict";
const n = v => { if (!Number.isFinite(v)) throw new Error("coordonnée invalide"); return String(Math.round(v * 100) / 100); };
const attr = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rad = a => a * Math.PI / 180;
// « # » annonce du texte ordinaire ; sans lui, l'étiquette est une formule.
// Espaces insécables du français (« », : ; ? !), hors des formules.
const insecable = s => s.split(/(\$[^$]*\$)/).map((p, i) => i % 2 ? p : p.replace(/« /g, "«\u00a0").replace(/ ([»:;?!])/g, "\u00a0$1")).join("");
const contenu = s => attr(s[0] === "#" ? s.slice(1) : "$" + s + "$");

/* ---------- Un dessin ----------
   fenetre : { x: [min, max], y: [min, max], w: largeur en px, h: hauteur en px (repère orthonormé si absente) } */
function dessin(fenetre, trace) {
  const { x: [x0, x1], y: [y0, y1], w = 440 } = fenetre, h = fenetre.h || w * (y1 - y0) / (x1 - x0);
  const X = x => (x - x0) / (x1 - x0) * w, Y = y => (y1 - y) / (y1 - y0) * h, P = ([x, y]) => n(X(x)) + " " + n(Y(y));
  const fond = [], traits = [], textes = [];
  const style = (c, o = {}) => 'class="sc c-' + c + '"' + (o.w ? ' style="stroke-width:' + o.w + '"' : "") + (o.d ? ' stroke-dasharray="' + (o.d === true ? "5 5" : o.d) + '"' : "") + (o.o ? ' opacity="' + o.o + '"' : "");
  const trait = (d, c, o) => traits.push('<path d="' + d + '" ' + style(c, o) + "/>");
  const plein = (d, c, o = {}) => fond.push('<path d="' + d + '" class="sf c-' + c + '"' + (o.o ? ' style="fill-opacity:' + o.o + '"' : "") + "/>");
  const pointe = (x, y, a, c, t = 11) => traits.push('<path class="sp c-' + c + '" d="M' + [[0, 0], [-t, -t * .42], [-t * .78, 0], [-t, t * .42]].map(([u, v]) => n(x + u * Math.cos(a) - v * Math.sin(a)) + " " + n(y + u * Math.sin(a) + v * Math.cos(a))).join("L") + 'Z"/>');
  const g = {
    w, h, X, Y,
    seg(a, b, c = "ink", o = {}) {
      trait("M" + P(a) + "L" + P(b), c, o);
      // Marques d'égalité de longueurs.
      for (let k = 0; k < (o.m || 0); k++) { const mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, t = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0])), s = (k - (o.m - 1) / 2) * 5, cx = mx + s * Math.cos(t), cy = my + s * Math.sin(t); trait("M" + n(cx - 6 * Math.sin(t + .4)) + " " + n(cy + 6 * Math.cos(t + .4)) + "L" + n(cx + 6 * Math.sin(t + .4)) + " " + n(cy - 6 * Math.cos(t + .4)), c, { w: 1.6 }); }
    },
    // Droite prolongée jusqu'aux bords de la fenêtre.
    droite(a, b, c = "ink", o) {
      const dx = b[0] - a[0], dy = b[1] - a[1], t = [];
      if (dx) t.push((x0 - a[0]) / dx, (x1 - a[0]) / dx);
      if (dy) t.push((y0 - a[1]) / dy, (y1 - a[1]) / dy);
      const ok = t.filter(v => { const x = a[0] + v * dx, y = a[1] + v * dy; return x >= x0 - 1e-6 && x <= x1 + 1e-6 && y >= y0 - 1e-6 && y <= y1 + 1e-6; });
      if (ok.length < 2) return; // droite entièrement hors du cadre
      const lo = Math.min(...ok), hi = Math.max(...ok);
      g.seg([a[0] + lo * dx, a[1] + lo * dy], [a[0] + hi * dx, a[1] + hi * dy], c, o);
    },
    vec(a, b, c = "blue", o = {}) {
      const ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]), t = Math.atan2(by - ay, bx - ax);
      trait("M" + n(ax) + " " + n(ay) + "L" + n(bx - 8 * Math.cos(t)) + " " + n(by - 8 * Math.sin(t)), c, { w: 2.2, ...o }); pointe(bx, by, t, c);
    },
    poly(pts, c = "ink", o = {}) { const d = "M" + pts.map(P).join("L") + "Z"; if (o.f) plein(d, o.fc || c, { o: o.f === true ? 0 : o.f }); if (o.t !== false) trait(d, c, o); },
    chemin(pts, c = "ink", o) { trait("M" + pts.map(P).join("L"), c, o); },
    // Courbe lissée passant par des points (figures à main levée : ensembles, trajectoires).
    lisse(pts, c = "ink", o = {}) {
      const q = pts.map(([x, y]) => [X(x), Y(y)]), N = q.length, at = i => o.ferme ? q[(i + N) % N] : q[Math.max(0, Math.min(N - 1, i))];
      let d = "M" + n(q[0][0]) + " " + n(q[0][1]);
      for (let i = 0; i < (o.ferme ? N : N - 1); i++) { const [a, b, e, f] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += "C" + [b[0] + (e[0] - a[0]) / 6, b[1] + (e[1] - a[1]) / 6, e[0] - (f[0] - b[0]) / 6, e[1] - (f[1] - b[1]) / 6, e[0], e[1]].map(n).join(" "); }
      if (o.f) plein(d + "Z", c, { o: o.f === true ? 0 : o.f }); if (o.t !== false) trait(d + (o.ferme ? "Z" : ""), c, o);
      if (o.fl) { const a = q[N - 2], b = q[N - 1]; pointe(b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), c, 10); }
    },
    ell(C, rx, ry, c = "ink", o = {}) {
      const a0 = o.a0 ?? 0, a1 = o.a1 ?? 360, N = 72, pts = Array.from({ length: N + 1 }, (_, k) => { const t = rad(a0 + (a1 - a0) * k / N), u = rx * Math.cos(t), v = ry * Math.sin(t), r = rad(o.rot || 0); return [C[0] + u * Math.cos(r) - v * Math.sin(r), C[1] + u * Math.sin(r) + v * Math.cos(r)]; });
      const d = "M" + pts.map(P).join("L");
      if (o.f) plein(d + "Z", c, { o: o.f === true ? 0 : o.f });
      if (o.t !== false) trait(d, c, o);
      if (o.fl) { const a = pts[N - 3], b = pts[N]; pointe(X(b[0]), Y(b[1]), Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0])), c, 10); }
    },
    cercle(C, r, c, o) { g.ell(C, r, r, c, o); },
    // Angle AOB (le plus petit), rayon en pixels, étiquette sur la bissectrice.
    angle(A, O, B, o = {}) {
      const c = o.c || "amber", r = o.r || 28, ox = X(O[0]), oy = Y(O[1]), a = Math.atan2(Y(A[1]) - oy, X(A[0]) - ox); let e = Math.atan2(Y(B[1]) - oy, X(B[0]) - ox) - a;
      while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
      const q = t => n(ox + r * Math.cos(t)) + " " + n(oy + r * Math.sin(t));
      if (o.droit) { const s = 12, u = [Math.cos(a) * s, Math.sin(a) * s], v = [Math.cos(a + e) * s, Math.sin(a + e) * s]; trait("M" + n(ox + u[0]) + " " + n(oy + u[1]) + "L" + n(ox + u[0] + v[0]) + " " + n(oy + u[1] + v[1]) + "L" + n(ox + v[0]) + " " + n(oy + v[1]), c, { w: 1.6 }); return; }
      const d = "M" + q(a) + "A" + r + " " + r + " 0 0 " + (e > 0 ? 1 : 0) + " " + q(a + e);
      plein(d + "L" + n(ox) + " " + n(oy) + "Z", c, { o: .2 }); trait(d, c, { w: 2 });
      if (o.fl) pointe(ox + r * Math.cos(a + e), oy + r * Math.sin(a + e), a + e + (e > 0 ? Math.PI / 2 : -Math.PI / 2), c, 9);
      if (o.t) { const m = a + e / 2, k = r + (o.k || 14); g.brut(ox + k * Math.cos(m), oy + k * Math.sin(m), o.t, "", c); }
    },
    droit(A, O, B, c = "gris") { g.angle(A, O, B, { droit: true, c }); },
    pt(p, c = "ink", o = {}) { traits.push('<circle cx="' + n(X(p[0])) + '" cy="' + n(Y(p[1])) + '" r="' + (o.r || 4) + '" class="' + (o.creux ? "sh" : "sp") + " c-" + c + '"/>'); },
    f(f, a, b, c = "blue", o = {}) {
      const N = o.n || 160, marge = (y1 - y0) * .02; let run = [];
      const pose = () => { if (run.length > 1) trait("M" + run.map(P).join("L"), c, { w: 2.4, ...o }); run = []; };
      for (let k = 0; k <= N; k++) { const x = a + (b - a) * k / N, y = f(x); if (!Number.isFinite(y) || y > y1 + marge || y < y0 - marge) { pose(); continue; } run.push([x, y]); }
      pose();
    },
    aire(f, a, b, c = "blue", o = {}) {
      const N = 90, borne = y => Math.max(y0, Math.min(y1, y)), bas = o.g || (() => 0), pts = [];
      for (let k = 0; k <= N; k++) { const x = a + (b - a) * k / N; pts.push([x, borne(f(x))]); }
      for (let k = N; k >= 0; k--) { const x = a + (b - a) * k / N; pts.push([x, borne(bas(x))]); }
      plein("M" + pts.map(P).join("L") + "Z", c, { o: o.o || 0 });
    },
    barre(x, y, l, c = "blue", o = {}) { g.poly([[x - l / 2, 0], [x + l / 2, 0], [x + l / 2, y], [x - l / 2, y]], c, { f: o.f || .28, w: 1.6 }); },
    grille(p = 1, q = p) { let d = ""; for (let x = Math.ceil(x0 / p) * p; x <= x1 + 1e-9; x += p) d += "M" + n(X(x)) + " 0V" + n(h); for (let y = Math.ceil(y0 / q) * q; y <= y1 + 1e-9; y += q) d += "M0 " + n(Y(y)) + "H" + n(w); fond.push('<path d="' + d + '" class="sg"/>'); },
    axes(o = {}) {
      const ox = o.ox ?? 0, oy = o.oy ?? 0;
      trait("M0 " + n(Y(oy)) + "H" + n(w - 6), "gris", { w: 1.6 }); pointe(w - 1, Y(oy), 0, "gris", 9);
      trait("M" + n(X(ox)) + " " + n(h) + "V6", "gris", { w: 1.6 }); pointe(X(ox), 1, -Math.PI / 2, "gris", 9);
      if (o.x !== "") g.brut(w - 4, Y(oy) - 14, o.x || "x", "w", "gris"); if (o.y !== "") g.brut(X(ox) + 8, 10, o.y || "y", "e", "gris");
      if (o.O) g.t([ox, oy], "O", "sw", "gris");
      for (const v of o.gx || []) { const [x, s, d] = Array.isArray(v) ? v : [v, String(v).replace(".", "{,}")]; trait("M" + n(X(x)) + " " + n(Y(oy) - 4) + "V" + n(Y(oy) + 4), "gris", { w: 1.6 }); g.t([x, oy], s, d || "s", "gris"); }
      for (const v of o.gy || []) { const [y, s] = Array.isArray(v) ? v : [v, String(v).replace(".", "{,}")]; trait("M" + n(X(ox) - 4) + " " + n(Y(y)) + "H" + n(X(ox) + 4), "gris", { w: 1.6 }); g.t([ox, y], s, "w", "gris"); }
    },
    // Étiquette : position (n, s, e, w et leurs combinaisons), couleur ; « fond » masque le trait dessous.
    brut(px, py, s, d = "", c = "ink", o = {}) { if (s) textes.push('<span class="sl c-' + c + (d ? " d-" + d : "") + (o.fond ? " sl-fond" : "") + (o.p ? " sl-p" : "") + '" style="left:' + n(px / w * 100) + "%;top:" + n(py / h * 100) + '%">' + contenu(s) + "</span>"); },
    t(p, s, d = "", c = "ink", o) { g.brut(X(p[0]), Y(p[1]), s, d, c, o); }
  };
  trace(g);
  // « fixe » : arbres et tableaux gardent leur hauteur ; sous la largeur « mini », la figure défile.
  const forme = fenetre.fixe ? ";height:" + n(h) + "px" + (fenetre.mini ? ";min-width:calc(" + n(Math.min(w, fenetre.mini)) + "px * var(--serre, 1))" : "") : ";aspect-ratio:" + n(w) + "/" + n(h);
  return '<div class="schema-dessin" style="max-width:' + n(w) + "px" + forme + '"><svg viewBox="0 0 ' + n(w) + " " + n(h) + '"' + (fenetre.fixe ? ' preserveAspectRatio="none"' : "") + ' aria-hidden="true">' + fond.join("") + traits.join("") + "</svg>" + textes.join("") + "</div>";
}

/* ---------- Figures toutes faites ---------- */
// Plusieurs petits dessins côte à côte : [[dessin, légende], …].
const rangee = cases => '<div class="schema-rangee">' + cases.map(([d, s]) => "<div>" + d + (s ? "<p>" + attr(insecable(s)) + "</p>" : "") + "</div>").join("") + "</div>";

/* Arbre pondéré. branches : [étiquette, probabilité, sous-branches, { c: couleur, fin: texte au bout }] */
function arbre(branches, o = {}) {
  const feuilles = b => b[2]?.length ? b[2].reduce((s, x) => s + feuilles(x), 0) : 1, profondeur = b => 1 + Math.max(0, ...(b[2] || []).map(profondeur));
  const total = branches.reduce((s, b) => s + feuilles(b), 0), etages = Math.max(...branches.map(profondeur)), fins = JSON.stringify(branches).includes('"fin"');
  const w = o.w || 440, pas = o.pas || 46, large = fins ? 1.0 : 0;
  return dessin({ x: [0, etages + .22 + large], y: [0, total], w, h: total * pas, fixe: true, mini: o.mini }, g => {
    const place = (liste, haut, etage, depart) => {
      let y = haut;
      for (const [nom, p, suite, plus = {}] of liste) {
        const taille = feuilles([nom, p, suite]), centre = y - taille / 2, c = plus.c || "ink", arrivee = [etage + 1, centre];
        const ax = g.X(depart[0]) + (etage ? 17 : 0), ay = g.Y(depart[1]), bx = g.X(arrivee[0]) - 18, by = g.Y(centre);
        const inv = (px, py) => [px / g.w * (etages + .22 + large), total - py / g.h * total];
        g.seg(inv(ax, ay), inv(bx, by), c === "ink" ? "gris" : c, { w: c === "ink" ? 1.6 : 2.4 });
        if (p) g.brut(ax + (bx - ax) * .52, ay + (by - ay) * .52, p, "", c, { fond: true, p: true });
        g.t(arrivee, nom, "", c);
        if (plus.fin) g.brut(g.X(etages) + 26, by, plus.fin, "e", c, { p: true });
        if (suite?.length) place(suite, y, etage + 1, arrivee);
        y -= taille;
      }
    };
    place(branches, total, 0, [.04, total / 2]);
  });
}

/* Tableau de signes et de variations.
   x : valeurs ; signes : [[nom, [au point 1, entre, au point 2, …]]] ; variations : [nom, [["h" | "b", valeur], …]] */
function tableau({ x, signes = [], variations, w = 460, col = 92, mini = 340, bord = 22, nx = "x" }) {
  const ligne = 40, haut = 88, h = ligne * (1 + signes.length) + (variations ? haut : 0), pas = (w - col - 2 * bord) / (x.length - 1), at = k => col + bord + k * pas;
  return dessin({ x: [0, w], y: [h, 0], w, h, fixe: true, mini }, g => {
    g.poly([[1, 1], [w - 1, 1], [w - 1, h - 1], [1, h - 1]], "gris", { w: 1.5 }); g.seg([col, 1], [col, h - 1], "gris", { w: 1.5 });
    for (let k = 1; k <= signes.length; k++) g.seg([1, k * ligne], [w - 1, k * ligne], "gris", { w: 1.5 });
    if (variations && !signes.length || variations) g.seg([1, ligne * (1 + signes.length)], [w - 1, ligne * (1 + signes.length)], "gris", { w: 1.5 });
    g.t([col / 2, ligne / 2], nx); x.forEach((v, k) => g.t([at(k), ligne / 2], v, "", "ink", { p: true }));
    signes.forEach(([nom, liste], r) => {
      const y = ligne * (r + 1.5); g.t([col / 2, y], nom, "", "ink", { p: true });
      liste.forEach((s, k) => { if (!s) return; const px = at(k / 2); if (k % 2 === 0) { g.seg([px, y - 20], [px, y + 20], s === "||" ? "ink" : "gris", s === "||" ? { w: 1.5 } : { w: 1.2, d: "3 4" }); if (s === "||") g.seg([px + 4, y - 20], [px + 4, y + 20], "ink", { w: 1.5 }); else g.t([px, y], s, "", "ink", { fond: true }); } else g.t([px, y], s, "", s === "+" ? "green" : "red"); });
    });
    if (variations) {
      const y0 = ligne * (1 + signes.length), y = p => y0 + (p === "h" ? 18 : haut - 18), [nom, pts] = variations;
      g.t([col / 2, y0 + haut / 2], nom, "", "ink", { p: true });
      // Un point { g, d } est une valeur interdite : double barre, avec la limite à gauche et la limite à droite.
      const cote = (e, s) => Array.isArray(e) ? e : e[s], decale = e => Array.isArray(e) ? 0 : 24;
      pts.forEach((e, k) => {
        const G = cote(e, "g"), D = cote(e, "d"), px = at(k);
        if (!Array.isArray(e)) { for (const dx of [0, 4]) g.seg([px + dx, y0], [px + dx, h - 1], "ink", { w: 1.5 }); if (G) g.t([px - 24, y(G[0])], G[1], "", "ink", { p: true }); if (D) g.t([px + 26, y(D[0])], D[1], "", "ink", { p: true }); }
        else if (e[1]) g.t([px, y(e[0])], e[1], "", "ink", { p: true });
        if (k) { const a = pts[k - 1], q = cote(a, "d")[0]; g.vec([at(k - 1) + 24 + decale(a), y(q)], [px - 24 - decale(e), y(G[0])], G[0] === "h" ? "green" : "red", { w: 2 }); }
      });
    }
  });
}

/* Diagramme fléché entre deux ensembles : noms des éléments et liste de flèches [départ, arrivée]. */
function patates(E, F, fleches, o = {}) {
  const w = o.w || 230, H = 5, y = (liste, k) => H / 2 + (k - (liste.length - 1) / 2) * -(o.pas || .95);
  return dessin({ x: [0, 6], y: [-.2, H + .7], w }, g => {
    g.ell([1.25, H / 2], 1.05, 2.3, "blue", { f: .1 }); g.ell([4.75, H / 2], 1.05, 2.3, "green", { f: .1 });
    g.t([1.25, H + .4], o.E || "E", "", "blue"); g.t([4.75, H + .4], o.F || "F", "", "green");
    fleches.forEach(([a, b]) => g.vec([1.5, y(E, a)], [4.45, y(F, b)], "ink", { w: 1.6 }));
    E.forEach((s, k) => { g.pt([1.4, y(E, k)], "blue"); g.t([1.4, y(E, k)], s, "w", "ink", { p: true }); });
    F.forEach((s, k) => { const touche = fleches.some(f => f[1] === k); g.pt([4.6, y(F, k)], touche ? "green" : "red", { creux: !touche }); g.t([4.6, y(F, k)], s, "e", "ink", { p: true }); });
  });
}

/* Nuage de sommets et d'arêtes ; arêtes : [a, b, { c, t: étiquette, courbe, fl: orientée }] ; boucle si a = b. */
function graphe(sommets, aretes, o) {
  return dessin(o, g => {
    const R = o.r || 17, unite = (o.x[1] - o.x[0]) / g.w;
    for (const [a, b, p = {}] of aretes) {
      const A = sommets[a], B = sommets[b], c = p.c || "gris";
      if (a === b) { const s = p.cote || 1, C = [A[0] + s * R * unite * 1.75, A[1]]; g.ell(C, R * unite * 1.15, R * unite * 1.15, c, { a0: s > 0 ? -140 : 40, a1: s > 0 ? 140 : 320, fl: true, w: 2 }); if (p.t) g.t([C[0] + s * R * unite * 1.3, C[1]], p.t, s > 0 ? "e" : "w", c, { p: true }); continue; }
      const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], v = [-u[1], u[0]], k = (p.courbe || 0) * L, r = R * unite * 1.12;
      const M = [(A[0] + B[0]) / 2 + v[0] * k, (A[1] + B[1]) / 2 + v[1] * k];
      if (p.courbe) {
        const sens = (P, Q) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) / l * r, P[1] + (Q[1] - P[1]) / l * r]; }, bout = [M[0] + v[0] * k * .55, M[1] + v[1] * k * .55];
        g.lisse([sens(A, bout), M, sens(B, bout)], c, { fl: p.fl, w: 2 });
      } else { const s = [A[0] + u[0] * r, A[1] + u[1] * r], t = [B[0] - u[0] * r, B[1] - u[1] * r]; p.fl ? g.vec(s, t, c, { w: 2 }) : g.seg(s, t, c, { w: 2 }); }
      if (p.t) g.t([M[0] + v[0] * (p.dt || 0), M[1] + v[1] * (p.dt || 0)], p.t, p.d || "", c, { fond: !p.d, p: true });
    }
    for (const [nom, p] of Object.entries(sommets)) { g.ell(p, R * unite, R * unite * (o.y[1] - o.y[0]) / g.h / unite, o.c || "blue", { f: .16, w: 2 }); g.t(p, nom, "", "ink"); }
  });
}
// Perspective cavalière : x vers l'avant, y à droite, z en haut.
const p3 = ([x, y, z]) => [y - .5 * x, z - .38 * x];
const binome = (N, p, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (N - k + i) / i; return c * p ** k * (1 - p) ** (N - k); };

/* ---------- Catalogue ----------
   ajoute("thème", [[section, dessin, légende, description], …]) ; section : numéro de la partie du cours. */
const catalogue = new Map();
const ajoute = (theme, liste) => catalogue.set(theme, [...(catalogue.get(theme) || []), ...liste.map(([s, d, legende, alt]) => ({ s, d, legende, alt }))]);
const figure = f => '<figure class="schema" role="group" aria-label="' + attr("Schéma : " + (f.alt || f.legende).replace(/\$|\\[a-z]*|[{}]/gi, "")) + '">' + (typeof f.d === "function" ? f.d() : f.d) + "<figcaption>" + attr(insecable(f.legende)) + "</figcaption></figure>";
// Figures d'une partie du cours, prêtes à être insérées puis composées par MathJax.
const pour = (theme, section) => (catalogue.get(theme) || []).filter(f => f.s === section).map(figure).join("");

const api = { dessin, rangee, arbre, tableau, patates, graphe, p3, binome, insecable, ajoute, pour, figure, catalogue };
root.MathEvoSchemas = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
