/* Figures des corrections : tableaux de signes et de variations, courbes, arbres, triangles…
   Chaque figure est calculée à partir des données de l'exercice. Une incohérence (signe qui change au milieu d'une case,
   proportion de Thalès fausse, probabilités dont la somme dépasse 1) lève une erreur, que tests/figures.test.cjs détecte. */
(function (root) {
"use strict";
const S = root.MathEvoSchemas || require("./schemas.js");
const { dessin, arbre, tableau, rangee } = S, R = String.raw, INF = Infinity;
const faux = m => { throw new Error("Figure : " + m); };
const dec = v => String(Math.round(v * 1e4) / 1e4 || 0).replace(".", "{,}");
/* Valeur exacte : entier ou fraction simple ; sinon l'exercice doit fournir l'écriture. */
function tex(v) {
  if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v) || 0);
  for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (v < 0 ? "-" : "") + R`\tfrac{${Math.abs(Math.round(v * d))}}{${d}}`;
  return faux("écriture exacte à fournir pour " + v);
}
const paire = p => Array.isArray(p) ? p : [p, tex(p)];
const pol = co => { let out = ""; co.forEach((c, i) => { if (!c) return; const d = co.length - 1 - i, a = Math.abs(c), x = d ? "x" + (d > 1 ? "^" + d : "") : ""; out += (c < 0 ? "-" : out ? "+" : "") + (a === 1 && d ? "" : dec(a)) + x; }); return out || "0"; };
const val = (co, x) => co.reduce((s, c) => s * x + c, 0);

/* ---------- Tableau de signes et de variations ----------
   p : points intermédiaires (nombre ou [nombre, écriture]) ; de, a : bornes si elles sont finies ; ouvert : bornes exclues ;
   sg : [[nom, fonction]] ; f : [nom, fonction] ; v : écritures des valeurs de f par rang de colonne ;
   trous : rangs des valeurs interdites ; lim : { "rang-": …, "rang+": … }. */
function etude(o) {
  const pts = [o.de === undefined ? [-INF, R`-\infty`] : paire(o.de), ...(o.p || []).map(paire), o.a === undefined ? [INF, R`+\infty`] : paire(o.a)], n = pts.length;
  for (let k = 1; k < n; k++) if (!(pts[k - 1][0] < pts[k][0])) faux("valeurs mal rangées");
  const entre = k => { const [a, b] = [pts[k][0], pts[k + 1][0]], A = a === -INF ? (b === INF ? -6 : b - 6) : a, B = b === INF ? (a === -INF ? 6 : a + 6) : b; return Array.from({ length: 40 }, (_, i) => A + (B - A) * (i + .5) / 40); };
  const signes = (o.sg || []).map(([nom, f]) => {
    const liste = [];
    pts.forEach(([v], k) => {
      if (Number.isFinite(v)) { const y = f(v); liste.push(!Number.isFinite(y) ? "||" : Math.abs(y) < 1e-9 ? "0" : ""); } else liste.push("");
      if (k < n - 1) { const s = new Set(entre(k).map(x => Math.sign(f(x)))); if (s.size !== 1 || s.has(0) || s.has(NaN)) faux("le signe de " + nom + " change entre deux colonnes"); liste.push(s.has(1) ? "+" : "-"); }
    });
    return [nom, liste];
  });
  let variations;
  if (o.f) {
    const [nom, f] = o.f, V = o.v || {}, L = o.lim || {}, trous = new Set(o.trous || []);
    const sens = pts.slice(1).map((_, k) => { const y = entre(k).map(f), s = new Set(y.slice(1).map((v, i) => Math.sign(v - y[i])).filter(Boolean)); if (s.size !== 1) faux(nom + " n'est pas monotone entre deux colonnes"); return s.has(1); });
    const limite = (v, c) => { const y = f(!Number.isFinite(v) ? v * 0 || Math.sign(v) * 1e6 : v + c * (v ? 1e-9 : 1e-300)); if (Number.isNaN(y)) faux("limite à fournir"); if (Math.abs(y) > 400) return y > 0 ? R`+\infty` : R`-\infty`; return tex(Math.abs(y - Math.round(y * 100) / 100) < 1e-3 ? Math.round(y * 100) / 100 : y); };
    const bord = (k, c) => L[k + (c < 0 ? "-" : "+")] ?? V[k] ?? limite(pts[k][0], c);
    variations = [nom, pts.map(([v], k) => {
      const g = k ? [sens[k - 1] ? "h" : "b"] : null, d = k < n - 1 ? [sens[k] ? "b" : "h"] : null;
      if (trous.has(k)) return { g: g && [g[0], bord(k, -1)], d: d && [d[0], bord(k, 1)] };
      if (g && d && g[0] !== d[0]) faux("deux variations de même sens à la suite : point inutile");
      return [(g || d)[0], Number.isFinite(v) ? V[k] ?? tex(f(v)) : bord(k, k ? 1 : -1)];
    })];
  }
  const noms = [...signes.map(s => s[0]), o.f?.[0] || ""], besoin = Math.max(62, ...noms.map(s => 22 + 9.2 * s.replace(/\\[A-Z][a-z]+/g, "MM").replace(/\\[a-z]+|[{}^]/g, "").replace(/[-+=]/g, "MM").length)), naturel = besoin + 64 + (n - 1) * (o.f ? trous_(o) ? 92 : 78 : 60), w = Math.max(430, naturel), k = w / naturel;
  return tableau({ x: pts.map(p => p[1]), signes, variations, col: besoin * k, bord: 32 * k, w, mini: naturel, nx: o.x });
}
const trous_ = o => (o.trous || []).length;

/* ---------- Courbe ----------
   f : [[fonction, couleur, étiquette, abscisse de l'étiquette, position, début, fin, pointillé]] ; pts : [[x, y, étiquette, position, couleur, projeter]] */
function courbe(o) {
  const [x0, x1] = o.x, ys = [0, ...(o.pts || []).map(p => p[1]), ...(o.ha || []).map(h => h[0])];
  if (!o.y) for (const [f, , , , , a = x0, b = x1] of o.f) for (let k = 0; k <= 120; k++) { const y = f(a + (b - a) * k / 120); if (Number.isFinite(y)) ys.push(y); }
  const lo = Math.min(...ys), hi = Math.max(...ys), m = (hi - lo) * .14 || 1, y = o.y || [lo - m, hi + m * 1.5], w = o.w || 400, h = o.h || 250;
  return dessin({ x: o.x, y, w, h }, g => {
    for (const [f, a, b, c, bas] of o.aire || []) g.aire(f, a, b, c || "blue", bas ? { g: bas } : {});
    const gx = o.gx || (o.pts || []).filter(p => p[5] !== 0 && p[0]).map(p => [p[0], p[5] || tex(p[0]), p[1] < -1e-9 ? "n" : "s"]);
    g.axes({ gx, gy: o.gy || [], x: o.nx, y: o.ny, ox: Math.max(x0, Math.min(0, x1)) });
    for (const [v, t] of o.va || []) { g.seg([v, y[0]], [v, y[1]], "amber", { d: true, w: 1.8 }); if (t) g.t([v, y[1] - (y[1] - y[0]) * .07], t, "e", "amber", { p: true }); }
    for (const [v, t, d] of o.ha || []) { g.seg([x0, v], [x1, v], "amber", { d: true, w: 1.8 }); if (t) g.t([d === "e" ? x0 + (x1 - x0) * .16 : x1 - (x1 - x0) * .03, v], t, d === "e" ? "ne" : "nw", "amber", { p: true }); }
    for (const [f, c = "blue", t, at, d, a = x0, b = x1, pointille] of o.f) {
      g.f(f, a, b, c, pointille ? { d: true, w: 2 } : {});
      if (t) { let q = at; if (q === undefined || q === null) for (q = b - (b - a) * .1; q > a; q -= (b - a) * .02) { const v = f(q); if (v > y[0] + (y[1] - y[0]) * .1 && v < y[1] - (y[1] - y[0]) * .14) break; } g.t([q, f(q)], t, d || (f(q) >= f(q - (x1 - x0) * .02) ? "nw" : "ne"), c, { p: true }); }
    }
    for (const [px, py, t, d, c, proj] of o.pts || []) { if (proj !== 0 && Math.abs(py) > 1e-9 && px) g.seg([px, py], [px, 0], "gris", { d: "3 4", w: 1.3 }); g.pt([px, py], c || "red"); if (t) g.t([px, py], t, d || "n", c || "red", { p: true }); }
  });
}

/* ---------- Trinôme ---------- */
const racines = ([a, b, c]) => { const D = b * b - 4 * a * c; return D < -1e-12 ? [] : D < 1e-12 ? [-b / 2 / a] : [(-b - Math.sqrt(D)) / 2 / a, (-b + Math.sqrt(D)) / 2 / a].sort((u, v) => u - v); };
const noms_ = (r, t) => r.map((v, k) => t?.[k] ? [v, t[k]] : paire(v));
const signeTrinome = (co, o = {}) => etude({ x: o.x, p: noms_(racines(co), o.t), sg: [[o.nom || "f(x)", x => val(co, x)]] });
const variTrinome = (co, o = {}) => { const u = -co[1] / 2 / co[0]; return etude({ p: [u], f: [o.nom || "f(x)", x => val(co, x)] }); };
function parabole(co, o = {}) {
  const exacte = v => { try { tex(v); return true; } catch { return false; } }, brutes = racines(co), r = noms_(o.sommet && !o.t ? brutes.filter(exacte) : brutes, o.t), u = -co[1] / 2 / co[0], v = val(co, u), d = Math.max(r.length > 1 ? (r[1][0] - r[0][0]) / 2 : 0, 1.4) * 1.55, x = [Math.min(u - d, o.origine ? -.5 : INF), Math.max(u + d, o.origine ? .5 : -INF)], zone = o.zone;
  const f = t => val(co, t), pts = r.map(([q, t]) => [q, 0, "", "", "red", t]);
  if (o.sommet) pts.push([u, v, "S", co[0] > 0 ? "s" : "n", "green", tex(u)]);
  const fs = [[f, "blue"]];
  if (zone) for (const [a, b] of zone) fs.push([f, "green", "", null, "", Math.max(a, x[0]), Math.min(b, x[1])]);
  return courbe({ x, f: fs, pts, gy: o.sommet && Math.abs(v) > 1e-9 && x[0] < 0 && x[1] > 0 ? [[v, tex(v)]] : [], h: o.h || 220, w: 340 });
}

/* ---------- Ensemble de solutions sur la droite graduée : [[a, b, a compris, b compris]] ; bornes [nombre, écriture] ---------- */
function axe(ens, o = {}) {
  const bornes = ens.flatMap(e => [e[0], e[1]]).filter(b => Number.isFinite([].concat(b)[0])).map(paire), extra = (o.p || []).map(paire), t = [...bornes, ...extra].map(b => b[0]), e = Math.max(Math.max(...t) - Math.min(...t), 2), lo = Math.min(...t) - e * .45, hi = Math.max(...t) + e * .45;
  return dessin({ x: [lo, hi], y: [-1, 1], w: 420, h: 92 }, g => {
    g.vec([lo, 0], [hi, 0], "gris", { w: 1.6 });
    for (const [a, b, ia, ib] of ens) {
      const u = [].concat(a)[0], v = [].concat(b)[0], A = Math.max(lo, u), B = Math.min(hi - e * .04, v);
      if (u === v) { g.pt([u, 0], "blue", { r: 6 }); continue; }
      g.seg([A, 0], [B, 0], "blue", { w: 6 });
      const croc = (z, dir) => g.chemin([[z + dir * e * .035, .42], [z, .42], [z, -.42], [z + dir * e * .035, -.42]], "blue", { w: 2.6 });
      if (Number.isFinite(u)) croc(u, ia ? 1 : -1); if (Number.isFinite(v)) croc(v, ib ? -1 : 1);
    }
    for (const [v, s] of extra) g.seg([v, -.2], [v, .2], "gris", { w: 1.6 });
    new Map([...bornes, ...extra].map(([v, s]) => [v, s])).forEach((s, v) => g.brut(g.X(v), g.Y(-.72), s, "", "ink", { p: true }));
  });
}

/* ---------- Probabilités ---------- */
const pg = (a, b) => b ? pg(b, a % b) : Math.abs(a);
const frac = s => { s = String(s); if (s.includes("/")) { const [n, d] = s.split("/").map(Number); return { n, d }; } const k = (s.split(".")[1] || "").length; return { n: Math.round(s * 10 ** k), d: 10 ** k, dec: true }; };
const ecrit = q => { const k = pg(q.n, q.d) || 1; return q.d === k || !q.n ? String(q.n / q.d) : q.dec ? String(+(q.n / q.d).toFixed(6)).replace(".", "{,}") : R`\tfrac{${q.n / k}}{${q.d / k}}`; };
const fois = (a, b) => ({ n: a.n * b.n, d: a.d * b.d, dec: a.dec && b.dec }), plus = (a, b) => { const n = a.n * b.d + b.n * a.d, d = a.d * b.d, k = pg(n, d) || 1; return { n: n / k, d: d / k, dec: a.dec && b.dec }; };
/* Arbre : [[nom, proba, suite | 1 si la feuille est favorable]] ; proba null = le complément. Rend le dessin et le total des feuilles favorables. */
function proba(liste, o = {}) {
  let total = { n: 0, d: 1, dec: true }; const un = { n: 1, d: 1, dec: true };
  const pose = (bs, avant) => {
    const q = bs.map(b => b[1] === null ? null : frac(b[1])), s = q.filter(Boolean).reduce(plus, { n: 0, d: 1, dec: true }), reste = { n: s.d - s.n, d: s.d, dec: s.dec };
    if (s.n > s.d || !q.includes(null) && s.n !== s.d) faux("les probabilités d'un nœud ne font pas 1");
    return bs.map(([nom, , suite], k) => {
      const p = q[k] || reste, chemin = fois(avant, p), enfants = Array.isArray(suite) ? pose(suite, chemin) : null, ok = suite === 1;
      if (ok) total = plus(total, chemin);
      return [nom, o.brut ? o.brut(p) : ecrit(p), enfants, { ...(ok ? { c: "green" } : {}), ...(!enfants && o.fin !== false ? { fin: ecrit(chemin) } : {}) }];
    });
  };
  const b = pose(liste, un), d = arbre(b, { w: o.w || 430, pas: o.pas || (JSON.stringify(liste).includes("/") ? 60 : 46), mini: o.mini || 300 });
  return { d, total: ecrit(total), valeur: total.n / total.d };
}
const deux = (a, b, c, o = {}) => { const [A, B] = o.noms || ["A", "B"], n = s => R`\overline{${s}}`; return proba([[A, a, [[B, b, 1], [n(B), null]]], [o.nA || n(A), null, [[B, c, 1], [n(B), null]]]], o); };
const binom = (n, p, k) => S.binome(n, p, k);
/* Loi binomiale : barres favorables en vert. */
function barres(n, p, ok = () => false, o = {}) {
  const [a, b] = o.k || [0, n], v = []; for (let k = a; k <= b; k++) v.push(binom(n, p, k)); const m = Math.max(...v);
  return dessin({ x: [a - .9, b + .9], y: [-m * .17, m * 1.08], w: Math.min(440, 90 + v.length * 34), h: 210 }, g => { v.forEach((y, i) => g.barre(a + i, y, .7, ok(a + i) ? "green" : "blue", { f: ok(a + i) ? .55 : .2 })); g.seg([a - .9, 0], [b + .9, 0], "gris", { w: 1.6 }); v.forEach((_, i) => g.t([a + i, 0], String(a + i), "s", "gris", { p: true })); });
}
/* Tableau à double entrée (deux dés, deux pièces…) : texte et test pour chaque case. */
function grille(L, C, texte, ok, o = {}) {
  const c = o.c || 42, l = o.l || 32;
  return dessin({ x: [0, C.length + 1], y: [L.length + 1, 0], w: (C.length + 1) * c, h: (L.length + 1) * l }, g => {
    L.forEach((a, i) => C.forEach((b, j) => { const v = ok(a, b); g.poly([[j + 1, i + 1], [j + 2, i + 1], [j + 2, i + 2], [j + 1, i + 2]], v ? "green" : "gris", { f: v ? .26 : false, w: 1 }); }));
    C.forEach((b, j) => g.t([j + 1.5, .5], String(b), "", "blue", { p: true })); L.forEach((a, i) => { g.t([.5, i + 1.5], String(a), "", "blue", { p: true }); C.forEach((b, j) => g.t([j + 1.5, i + 1.5], String(texte(a, b)), "", ok(a, b) ? "green" : "gris", { p: true })); });
  });
}
/* Bande découpée en parts : [[étiquette, effectif, couleur]]. */
function parts(liste, o = {}) {
  const t = liste.reduce((s, x) => s + x[1], 0); let x = 0;
  return dessin({ x: [0, t], y: [0, 1], w: 400, h: 84 }, g => { for (const [nom, n, c] of liste) { g.poly([[x, .4], [x + n, .4], [x + n, .98], [x, .98]], c, { f: .3 }); if (o.unites && t <= 30) for (let k = 1; k < n; k++) g.seg([x + k, .4], [x + k, .98], c, { w: 1 }); g.t([x + n / 2, .69], o.val ? o.val(n) : dec(n), "", c, { fond: !!o.unites, p: true }); g.t([x + n / 2, .16], nom, "", c, { p: true }); x += n; } });
}
/* Série rangée, valeur(s) centrale(s) en vert. */
function rangees(liste) {
  const s = liste.slice().sort((a, b) => a - b), n = s.length, mil = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
  return { d: dessin({ x: [0, n], y: [0, 1], w: Math.min(430, n * 46), h: 44 }, g => s.forEach((v, k) => { const m = mil.includes(k); g.poly([[k + .05, .05], [k + .95, .05], [k + .95, .95], [k + .05, .95]], m ? "green" : "gris", { f: m ? .28 : false, w: m ? 2.2 : 1.2 }); g.t([k + .5, .5], dec(v), "", m ? "green" : "ink", { p: true }); })), mediane: mil.reduce((t, k) => t + s[k], 0) / mil.length };
}

/* ---------- Géométrie ---------- */
/* Triangle rectangle en noms[0], base noms[0]noms[1]. b, h : longueurs ; t : écritures [base, hauteur, hypoténuse] ; trouve : rang en vert ; ang : ["B" | "C", écriture]. */
function rectangle(b, h, o = {}) {
  const k = Math.max(.34, Math.min(1.15, h / b)), B = 6, H = 6 * k, [A, P, Q] = o.noms || ["A", "B", "C"], t = o.t || [], c = i => i === o.trouve ? "green" : "ink";
  return dessin({ x: [-1.5, 7.3], y: [-.95, H + .75], w: 340 }, g => {
    const a = [0, 0], p = [B, 0], q = [0, H]; g.poly([a, p, q], "ink", { f: .06, fc: "blue", w: 2.2 }); g.droit(p, a, q);
    if (o.ang) g.angle(...(o.ang[0] === "C" ? [a, q, p] : [a, p, q]), { t: o.ang[1], r: 38, k: 20, c: o.ang[2] || "amber" });
    if (A) g.t(a, A, "sw"); if (P) g.t(p, P, "e"); if (Q) g.t(q, Q, "n");
    if (t[0]) g.t([B / 2, 0], t[0], "s", c(0)); if (t[1]) g.t([0, H / 2], t[1], "w", c(1)); if (t[2]) g.t([B / 2, H / 2], t[2], "ne", c(2));
  });
}
/* Thalès : longueurs numériques (AM, AB, AN, AC, MN, BC) ; « trouve » en vert ; croise : configuration en papillon. */
function thales(L, o = {}) {
  const [nA, nM, nN, nB, nC] = o.noms || ["A", "M", "N", "B", "C"], qs = [["AM", "AB"], ["AN", "AC"], ["MN", "BC"]].filter(([p, q]) => L[p] && L[q]).map(([p, q]) => L[p] / L[q]);
  if (!o.libre) for (const q of qs) if (Math.abs(q - qs[0]) > 1e-9) faux("proportion de Thalès fausse");
  const r = Math.max(L.AM && L.AN ? .62 : .5, Math.min(.72, qs[0] || .5)), k = o.croise ? -r : r, c = n => n === o.trouve || o.trouve?.includes?.(n) ? "green" : "ink", u = n => dec(L[n]);
  return dessin({ x: [-2.3, 9.3], y: [-.95, o.croise ? 4 + 4 * r + .8 : 4.8], w: 350 }, g => {
    const A = [3, 4], B = [0, 0], C = [7, 0], at = (P, s) => [A[0] + s * (P[0] - A[0]), A[1] + s * (P[1] - A[1])], M = at(B, k), N = at(C, k), mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], bas = Q => [A[0] + .66 * (Q[0] - A[0]), A[1] + .66 * (Q[1] - A[1])];
    if (o.croise) { g.seg(M, B, "ink", { w: 2.2 }); g.seg(N, C, "ink", { w: 2.2 }); } else { g.seg(A, B, "ink", { w: 2.2 }); g.seg(A, C, "ink", { w: 2.2 }); }
    g.seg(B, C, "blue", { w: 2.4 }); g.seg(M, N, o.libre ? "red" : "blue", { w: 2.4 });
    const cote = (P, Q, d, n) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), v = [(Q[1] - P[1]) / l * d, -(Q[0] - P[0]) / l * d], a = [P[0] + v[0], P[1] + v[1]], b = [Q[0] + v[0], Q[1] + v[1]]; g.seg(a, b, c(n) === "green" ? "green" : "gris", { w: 1.4, d: "4 4" }); g.t(mid(a, b), u(n), d < 0 ? "w" : "e", c(n), { p: true }); };
    if (o.croise) { if (L.AM) g.t(mid(A, M), u("AM"), "e", c("AM"), { p: true }); if (L.AN) g.t(mid(A, N), u("AN"), "w", c("AN"), { p: true }); if (L.AB) g.t(mid(A, B), u("AB"), "w", c("AB"), { p: true }); if (L.AC) g.t(mid(A, C), u("AC"), "e", c("AC"), { p: true }); }
    else { if (L.AM) g.t(bas(M), u("AM"), "e", c("AM"), { p: true }); if (L.AN) g.t(bas(N), u("AN"), "w", c("AN"), { p: true }); if (L.AB) cote(B, A, -1.15, "AB"); if (L.AC) cote(C, A, 1.15, "AC"); }
    if (L.MN) g.t(mid(M, N), u("MN"), o.croise ? "n" : "s", c("MN"), { p: true }); if (L.BC) g.t(mid(B, C), u("BC"), "s", c("BC"), { p: true });
    g.t(A, nA, o.croise ? "e" : "n"); g.t(M, nM, o.croise ? "ne" : "w"); g.t(N, nN, o.croise ? "nw" : "e"); g.t(B, nB, "sw"); g.t(C, nC, "se");
  });
}
/* Ombres : deux objets verticaux éclairés par des rayons parallèles, ou une source au sommet. */
function ombre(petit, op, grand, og, o = {}) {
  if (!o.libre && Math.abs(petit / op - grand / og) > 1e-9) faux("ombres non proportionnelles");
  const b = 7, H = 3.6, k = Math.max(.24, op / og);
  return dessin({ x: [-1.4, 8], y: [-1.5, 4.2], w: 350 }, g => { const p = b * (1 - k); g.seg([-.4, 0], [b + .5, 0], "gris"); g.seg([0, 0], [0, H], "green", { w: 4 }); g.seg([p, 0], [p, H * k], "blue", { w: 4 }); g.seg([0, H], [b, 0], "amber", { d: true, w: 2 }); g.droit([1, 0], [0, 0], [0, 1]); g.droit([p + 1, 0], [p, 0], [p, 1]); g.t([0, H / 2], o.t?.[0] || dec(grand), "w", "green"); g.t([p, H * k / 2], o.t?.[1] || dec(petit), "w", "blue"); g.seg([p, -.28], [b, -.28], "blue", { w: 1.6 }); g.t([(p + b) / 2, -.28], o.t?.[2] || dec(op), "s", "blue", { p: true }); g.seg([0, -.95], [b, -.95], "green", { w: 1.6 }); g.t([b / 2, -.95], o.t?.[3] || dec(og), "s", "green", { p: true }); });
}
/* Repère orthonormé : P points, v vecteurs [de, vers, écriture, couleur], s segments, poly, d droites [a, b, c, écriture, couleur] (ax+by+c=0), c cercles. */
function repere(o) {
  const P = o.P || {}, xy = n => Array.isArray(n) ? n : P[n] || faux("point inconnu " + n), T = [[0, 0], ...(o.vois || []), ...Object.values(P), ...(o.v || []).flatMap(v => [xy(v[0]), xy(v[1])]), ...(o.c || []).flatMap(([a, b, r]) => [[a - r, b - r], [a + r, b + r]])];
  let x = [Math.min(...T.map(p => p[0])), Math.max(...T.map(p => p[0]))], y = [Math.min(...T.map(p => p[1])), Math.max(...T.map(p => p[1]))]; const e = Math.max(x[1] - x[0], y[1] - y[0], 2) * .13 + .25; x = [x[0] - e, x[1] + e]; y = [y[0] - e, y[1] + e];
  const mn = Math.max(y[1] - y[0], x[1] - x[0]) * .6; for (const z of [x, y]) if (z[1] - z[0] < mn) { const d = (mn - z[1] + z[0]) / 2; z[0] -= d; z[1] += d; }
  const l = x[1] - x[0], h = y[1] - y[0], w = Math.min(380, 330 * l / h), pas = Math.max(l, h) > 14 ? 5 : Math.max(l, h) > 7 ? 2 : 1, ech = l / w;
  return dessin({ x, y, w }, g => {
    const q = o.pas || pas, grad = z => { const v = z[1] > q * 1.15 ? q : z[0] < -q * 1.15 ? -q : 0; return v && !Object.values(P).some(p => Math.hypot(z === x ? p[0] - v : p[0], z === x ? p[1] : p[1] - v) < ech * 26) ? [[v, String(v)]] : []; };
    g.grille(q); g.axes({ gx: grad(x), gy: grad(y), x: o.nx, y: o.ny });
    for (const p of o.poly || []) g.poly(p.map(xy), "blue", { f: .12, w: 2 });
    for (const [a, b, r, c] of o.c || []) g.cercle([a, b], r, c || "blue", { w: 2.2 });
    for (const [a, b, c, t, col, at] of o.d || []) { const p = b ? [[0, -c / b], [1, (-c - a) / b]] : [[-c / a, 0], [-c / a, 1]]; g.droite(...p, col || "green", { w: 2.2 }); if (t) { const q = at ?? .8, pt = b && Math.abs(a / b) < h / l * 1.6 ? [x[0] + l * q, (-c - a * (x[0] + l * q)) / b] : [(-c - b * (y[0] + h * q)) / a, y[0] + h * q]; if (pt[0] > x[0] && pt[0] < x[1] && pt[1] > y[0] && pt[1] < y[1]) g.t(pt, t, b && -a / b > 0 ? "nw" : "ne", col || "green", { p: true, fond: true }); } }
    for (const [a, b, c, n] of o.s || []) g.seg(xy(a), xy(b), c || "ink", { w: 2, ...(n ? { m: n } : {}), ...(c === "gris" ? { d: "4 4" } : {}) });
    for (const [a, b, t, c] of o.v || []) { const A = xy(a), B = xy(b); g.vec(A, B, c || "blue"); if (t) { const m = Math.hypot(B[0] - A[0], B[1] - A[1]), k = 16 * ech; g.t([(A[0] + B[0]) / 2 - (B[1] - A[1]) / m * k, (A[1] + B[1]) / 2 + (B[0] - A[0]) / m * k], t, "", c || "blue", { p: true }); } }
    for (const [a, b, c] of o.droit || []) g.droit(xy(a), xy(b), xy(c), "red");
    const G = Object.values(P), cx = G.reduce((s, p) => s + p[0], 0) / (G.length || 1), cy = G.reduce((s, p) => s + p[1], 0) / (G.length || 1);
    for (const [n, p] of Object.entries(P)) { g.pt(p, o.vert?.includes(n) ? "green" : "red"); g.t(p, (o.t || {})[n] || n, o.dir?.[n] || (p[1] >= cy ? "n" : "s") + (p[0] >= cx ? "e" : "w"), o.vert?.includes(n) ? "green" : "ink", { p: true }); }
  });
}
/* Triangle quelconque : angle en A entre les côtés c = AB et b = AC. */
function alkashi(b, c, deg, o = {}) {
  const A = [0, 0], B = [c, 0], C = [b * Math.cos(deg * Math.PI / 180), b * Math.sin(deg * Math.PI / 180)], u = Math.max(c, C[0]) - Math.min(0, C[0]), m = u * .16, [nA, nB, nC] = o.noms || ["A", "B", "C"], a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(deg * Math.PI / 180)), carre = Math.round(a * a);
  if (Math.abs(a * a - carre) > 1e-6 && !o.a) faux("côté à écrire");
  return dessin({ x: [Math.min(0, C[0]) - m, Math.max(c, C[0]) + m], y: [-m, C[1] + m], w: 330 }, g => { g.poly([A, B, C], "ink", { f: .06, fc: "blue", w: 2.2 }); g.angle(B, A, C, { t: o.ang || deg + R`^\circ`, r: 32, k: 20 }); g.seg(B, C, "green", { w: 2.6 }); g.t(A, nA, "sw"); g.t(B, nB, "se"); g.t(C, nC, "n"); g.t([c / 2, 0], o.c || dec(c), "s"); g.t([C[0] / 2, C[1] / 2], o.b || dec(b), "nw"); g.t([(B[0] + C[0]) / 2, C[1] / 2], o.a || (Number.isInteger(Math.sqrt(carre)) ? String(Math.sqrt(carre)) : R`\sqrt{${carre}}`), "ne", "green"); });
}
/* Cercle trigonométrique : pts [[degrés, écriture, couleur]] ; arc [de, à] ; cos ou sin : [valeur, écriture]. */
function cercle(pts, o = {}) {
  return dessin({ x: [-1.55, 1.55], y: [-1.38, 1.38], w: 300 }, g => {
    const at = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]; g.axes({ x: "", y: "" }); g.cercle([0, 0], 1, "gris", { w: 1.8 });
    if (o.arc) for (const [a, b] of [].concat(Array.isArray(o.arc[0]) ? o.arc : [o.arc])) g.cercle([0, 0], 1, "green", { a0: a, a1: b, w: 5 });
    if (o.cos) { g.seg([o.cos[0], -1.12], [o.cos[0], 1.12], "amber", { d: true }); g.t([o.cos[0], 0], o.cos[1], o.cos[0] < 0 ? "sw" : "se", "amber", { p: true }); }
    if (o.sin) { g.seg([-1.2, o.sin[0]], [1.2, o.sin[0]], "amber", { d: true }); g.t([0, o.sin[0]], o.sin[1], o.sin[0] < 0 ? "se" : "ne", "amber", { p: true }); }
    for (const [d, t, c = "blue"] of pts) { const p = at(d); g.seg([0, 0], p, c, { w: 2 }); if (o.proj) { g.seg(p, [p[0], 0], c, { d: "3 4", w: 1.4 }); g.seg(p, [0, p[1]], c, { d: "3 4", w: 1.4 }); } g.pt(p, c); const x = p[0], y = p[1]; g.t(p, t, (y > -.1 ? "n" : "s") + (x > -.1 ? "e" : "w"), c, { p: true }); }
    if (o.cosV) g.t([o.cosV[0], 0], o.cosV[1], pts[0][0] % 360 > 180 ? "n" : "s", "red", { p: true }); if (o.sinV) g.t([0, o.sinV[0]], o.sinV[1], Math.cos(pts[0][0] * Math.PI / 180) > 0 ? "w" : "e", "red", { p: true });
  });
}
/* ---------- Suites ---------- */
function termes(u, N, o = {}) {
  const v = Array.from({ length: N + 1 - (o.de || 0) }, (_, k) => [k + (o.de || 0), u(k + (o.de || 0))]), ys = [0, ...v.map(p => p[1]), ...(o.l !== undefined ? [o.l] : [])], lo = Math.min(...ys), hi = Math.max(...ys), m = (hi - lo) * .14, pas = Math.ceil(N / 8);
  return dessin({ x: [-.6, N + .9], y: [lo - m, hi + m], w: 400, h: 220 }, g => { g.axes({ x: "n", y: "u_n", gx: v.filter(p => p[0] && p[0] % pas === 0).map(p => p[0]) }); if (o.l !== undefined) { g.seg([-.6, o.l], [N + .9, o.l], "amber", { d: true, w: 2 }); if (o.l) g.t([N * .8, o.l], o.lt || tex(o.l), "n", "amber", { p: true }); } for (const p of v) { g.seg([p[0], 0], p, "blue", { w: 1.2, d: "3 4" }); g.pt(p, "blue"); } });
}
/* Escalier (ou escargot) de u(n+1) = f(u(n)). */
function escalier(f, u0, l, x, o = {}) {
  if (Math.abs(f(l) - l) > 1e-9) faux("la limite n'est pas un point fixe");
  const e = x[1] - x[0], y = [Math.min(x[0], -e * .12), x[1]], X = [Math.min(x[0], -e * .12), x[1]];
  return dessin({ x: X, y, w: 330 }, g => { g.axes({ gx: [[u0, u0 ? "u_0" : ""], [l, o.lt || tex(l)]].filter(t => t[1]) }); g.droite([0, 0], [1, 1], "gris", { d: true, w: 1.8 }); g.f(f, Math.max(o.dom ?? -INF, X[0]), x[1], "blue"); let u = u0, pts = [[u, 0]]; for (let k = 0; k < (o.n || 7); k++) { const v = f(u); pts.push([u, v], [v, v]); u = v; } g.chemin(pts, "red", { w: 1.8 }); g.seg([l, 0], [l, l], "amber", { d: "3 4", w: 1.6 }); g.pt([l, l], "green"); g.t([x[1] - e * .06, x[1] - e * .06], "y=x", "nw", "gris", { p: true }); const q = Math.max(X[0], o.dom ?? X[0]) + (x[1] - X[0]) * .2; g.t([q, f(q)], "y=f(x)", o.dir || "n", "blue", { p: true }); });
}

/* ---------- Catalogue ----------
   place : 0 = avant la correction, "c" = juste avant la dernière étape, "f" = à la fin. */
const catalogue = new Map();
const ajoute = (id, place, dessine, legende) => { if (!catalogue.has(id)) catalogue.set(id, []); catalogue.get(id).push({ place, dessine, legende }); };
const attr = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const html = (d, legende) => { const f = typeof d === "function" ? d() : d, corps = Array.isArray(f) ? f.join('<div class="schema-suite"></div>') : f.d || f, l = typeof legende === "function" ? legende(f) : legende; return '<figure class="schema schema-correction" role="group" aria-label="' + attr("Figure : " + l.replace(/\$|\\[a-z]*|[{}]/gi, "")) + '">' + corps + "<figcaption>" + attr(S.insecable(l)) + "</figcaption></figure>"; };
/* Étapes de la correction, avec les figures à leur place : rend une liste { texte } | { html }. */
function etapes(id, steps) {
  const figs = catalogue.get(id) || [], out = steps.length ? [{ texte: steps.slice(0, -1) }, { texte: steps.slice(-1) }] : [];
  let rendu; try { rendu = figs.map(f => ({ place: f.place, html: html(f.dessine, f.legende) })); } catch (e) { root.console?.warn?.(id, e); rendu = []; } // une figure en panne ne prive jamais de la correction
  const a = p => rendu.filter(f => f.place === p).map(f => ({ html: f.html })), fin = steps.length < 2;
  return [...a(0), ...(fin ? [] : [out[0]]), ...a("c"), ...(steps.length ? [out[out.length - 1]] : []), ...a("f")];
}

/* ---------- Entraînement infini : fig = [nom, données…] ---------- */
const auto = {
  racines: co => [() => [signeTrinome(co), parabole(co)], "Les racines sont les abscisses des points où la parabole coupe l’axe. Entre elles, le trinôme a le signe contraire de $a$."],
  signe: co => [() => { const r = racines(co); return [signeTrinome(co), parabole(co, { zone: co[0] > 0 ? [[-INF, r[0]], [r[1], INF]] : [r] })]; }, "En vert, la partie de la parabole située au-dessus de l’axe : $f(x)>0$."],
  sommet: co => [() => [variTrinome(co), parabole(co, { sommet: 1 })], "Le sommet $S$ est le point où les variations changent de sens."],
  extremum: co => { const d = [3 * co[0], 2 * co[1], co[2]], r = racines(d); return [() => etude({ p: r, sg: [["f'(x)", x => val(d, x)]], f: ["f(x)", x => val(co, x)] }), "Le signe de la dérivée donne les variations, donc la nature de chaque extremum."]; },
  tangente: (co, a) => { const f = x => val(co, x), m = 2 * co[0] * a + co[1], t = x => m * (x - a) + f(a); return [() => courbe({ x: [a - 2.6, a + 2.6], f: [[f, "blue"], [t, "green"]], pts: [[a, f(a), "A", co[0] > 0 ? "n" : "s"]] }), "La tangente (en vert) touche la courbe au point $A$ d’abscisse $" + a + "$."]; },
  signes2: (p, b, c) => { const z = -c / b, [u, v] = [p, z].sort((x, y) => x - y); return [() => etude({ p: [u, v], sg: [[pol([1, -p]), x => x - p], [pol([b, c]), x => b * x + c], [R`\text{produit}`, x => (x - p) * (b * x + c)]] }), "Le produit s’annule quand l’un des facteurs s’annule : ce sont les deux solutions."]; },
  axe: (ens, l) => [() => axe(ens), l || "L’ensemble des solutions, en bleu, sur la droite graduée."],
  droite: (m, p, x) => [() => courbe({ x: [Math.min(-1, x - 1.5), Math.max(1, x + 1.5)], f: [[t => m * t + p, "blue"]], pts: [[x, m * x + p, "", "", "red"], [0, p, String(p), "ne", "green"]] }), "L’ordonnée à l’origine se lit sur l’axe vertical, au point vert."],
  pente: (x1, y1, x2, y2) => [() => repere({ P: { A: [x1, y1], B: [x2, y2] }, s: [[[x1, y1], [x2, y1], "gris"], [[x2, y1], [x2, y2], "gris"]], d: [[y2 - y1, x1 - x2, (x2 - x1) * y1 - (y2 - y1) * x1, "", "blue"]] }), "De $A$ à $B$ : on avance de $" + (x2 - x1) + "$ et l’ordonnée varie de $" + (y2 - y1) + "$."],
  distance: (A, B) => [() => repere({ P: { A, B }, s: [["A", [B[0], A[1]], "gris"], [[B[0], A[1]], "B", "gris"], ["A", "B", "blue"]], droit: [["A", [B[0], A[1]], "B"]] }), "La longueur $AB$ est l’hypoténuse d’un triangle rectangle : la formule vient de Pythagore."],
  milieu: (A, B) => [() => repere({ P: { A, B, M: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2] }, s: [["A", "B", "blue"]], vert: ["M"] }), "Le milieu $M$ est à égale distance de $A$ et de $B$ sur le segment."],
  vecteurs: (u, v, l) => [() => repere({ v: [[[0, 0], u, R`\vec u`, "blue"], [[0, 0], v, R`\vec v`, "green"]], ...(u[0] * v[0] + u[1] * v[1] === 0 ? { droit: [[u, [0, 0], v]] } : {}) }), l || "Les deux vecteurs, tracés depuis l’origine."],
  cercle: (a, b, r) => [() => repere({ P: { "\\Omega": [a, b] }, c: [[a, b, r]], s: [["\\Omega", [a + r, b], "green"]] }), "Le cercle de centre $\\Omega(" + a + "\\,;" + b + ")$ et de rayon $" + r + "$."],
  pythagore: (b, h, t, trouve) => [() => rectangle(b, h, { t, trouve }), "L’hypoténuse, le plus grand côté, est en face de l’angle droit. En vert, la longueur trouvée."],
  thales: (L, trouve) => [() => thales(L, { trouve }), "Les deux triangles ont les mêmes angles : leurs côtés sont proportionnels. En vert, la longueur trouvée."],
  trigo: (deg, t, trouve, ang) => [() => rectangle(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180), { t, trouve, ang: ["B", ang, trouve === undefined ? "green" : "amber"] }), "Vus depuis l’angle $\\widehat{B}$ : $[AB]$ est le côté adjacent, $[AC]$ le côté opposé et $[BC]$ l’hypoténuse."],
  alkashi: (b, c, deg, a) => [() => alkashi(b, c, deg, a ? { a } : {}), "Le côté cherché, en vert, est en face de l’angle connu."],
  urne: (l, x) => [() => parts(l, { unites: 1 }), x || "Chaque case représente une boule : la probabilité est la part de cases favorables."],
  arbre: (a, b, c, l) => [() => deux(a, b, c), f => l || "En vert, les chemins qui mènent à $B$ : on multiplie le long d’un chemin, puis on additionne. $P(B)=" + f.total + "$."],
  tirages: (r, n, meme) => [() => proba([["R", r + "/" + (r + n), [["R", r + "/" + (r + n), meme ? 1 : 0], ["N", null, meme ? 0 : 1]]], ["N", null, [["R", r + "/" + (r + n), meme ? 0 : 1], ["N", null, 0]]]]), f => "On multiplie le long de chaque chemin vert, puis on additionne : $" + f.total + "$."],
  binomiale: (n, p, k, moins) => [() => barres(n, p, j => moins ? j >= k : j === k), "La loi binomiale : la probabilité cherchée est la hauteur " + (moins ? "totale des barres vertes." : "de la barre verte.")],
  aire: (co, a, b) => [() => courbe({ x: [Math.min(a, 0) - .6, Math.max(b, 0) + .6], f: [[x => val(co, x), "blue"]], aire: [[x => val(co, x), a, b, "green"]], gx: [a, b].filter(Boolean) }), "L’intégrale est l’aire algébrique colorée : comptée positivement au-dessus de l’axe, négativement au-dessous."],
  serie: l => [() => rangees(l), f => "La série rangée dans l’ordre croissant : la médiane est " + (l.length % 2 ? "la valeur centrale, $" : "la moyenne des deux valeurs centrales, $") + dec(f.mediane) + "$."],
  angle: (deg, t, c, s) => [() => cercle([[deg, t]], { proj: 1, cosV: c, sinV: s }), "Sur le cercle trigonométrique, le cosinus se lit sur l’axe horizontal et le sinus sur l’axe vertical."],
  complexe: (a, b, t) => [() => { const A = [a, b]; return repere({ P: { M: A }, s: [["M", [a, 0], "gris"]], v: [[[0, 0], A, "", "blue"]] }); }, t],
  suite: (q, b, u0, l) => [() => termes(n => l + (u0 - l) * q ** n, 9, { l, lt: String(l) }), "Les termes se rapprochent de $" + l + "$" + (q < 0 ? ", en passant d’un côté à l’autre." : ".")]
};
/* Toutes les figures d'un exercice à la suite, pour les pages qui n'affichent pas les étapes. */
const toutes = id => { try { return (catalogue.get(id) || []).map(f => html(f.dessine, f.legende)).join(""); } catch (e) { root.console?.warn?.(id, e); return ""; } };
const question = q => { if (!q?.fig) return ""; try { const [nom, ...data] = q.fig, [d, l] = auto[nom](...data); return html(d, l); } catch (e) { root.console?.warn?.(q.id, e); return ""; } };

const api = { etude, courbe, parabole, signeTrinome, variTrinome, racines, axe, proba, deux, barres, grille, parts, rangees, rectangle, thales, ombre, repere, alkashi, cercle, termes, escalier, tex, dec, pol, val, ajoute, catalogue, html, etapes, toutes, auto, question };
root.MathEvoFigures = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
