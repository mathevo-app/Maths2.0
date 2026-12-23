/* Repères visuels : un petit dessin par chapitre et une couleur par domaine, les mêmes dans toute l'application
   (accueil, entraînement, cours, exercices, révisions). Fonctions pures, vérifiées par tests/vignettes.test.cjs. */
(function (root) {
"use strict";
const r = v => Math.round(v * 10) / 10;
// Dessin de 64 × 48. x et y vont de 0 à 1 dans la zone utile, y vers le haut.
const X = x => r(7 + 50 * x), Y = y => r(42 - 36 * y), P = ([x, y]) => X(x) + " " + Y(y);
const trait = (d, c) => '<path class="' + (c || "v") + '" d="' + d + '"/>';
const ligne = (pts, c) => trait("M" + pts.map(P).join("L"), c);
const ferme = (pts, c) => trait("M" + pts.map(P).join("L") + "Z", c);
const courbe = (f, a = 0, b = 1, c) => ligne(Array.from({ length: 25 }, (_, i) => { const x = a + (b - a) * i / 24; return [x, f(x)]; }), c);
const aire = (f, a, b) => ferme([[a, 0], ...Array.from({ length: 17 }, (_, i) => { const x = a + (b - a) * i / 16; return [x, f(x)]; }), [b, 0]], "vf");
const pt = (x, y, creux) => '<circle class="' + (creux ? "vo" : "vp") + '" cx="' + X(x) + '" cy="' + Y(y) + '" r="2.6"/>';
const rond = (cx, cy, R, c = "v") => '<circle class="' + c + '" cx="' + r(cx) + '" cy="' + r(cy) + '" r="' + r(R) + '"/>';
const ell = (cx, cy, a, b, c = "v", rot = 0) => '<ellipse class="' + c + '" cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '"' + (rot ? ' transform="rotate(' + rot + " " + cx + " " + cy + ')"' : "") + "/>";
const boite = (x, y, w, h, c = "v", rx = 2) => '<rect class="' + c + '" x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" rx="' + rx + '"/>';
const fleche = (a, b, c) => { const [x1, y1, x2, y2] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])], t = Math.atan2(y2 - y1, x2 - x1), q = s => r(x2 - 6 * Math.cos(t + s)) + " " + r(y2 - 6 * Math.sin(t + s)); return trait("M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + q(.5) + "L" + x2 + " " + y2 + "L" + q(-.5), c); };
const axes = trait("M4 42H60M7 45V4", "va"), croix = trait("M4 24H60M32 45V3", "va");
const barres = (hs, fond) => axes + hs.map((h, i) => boite(X((i + .18) / hs.length), Y(h), 50 / hs.length * .68, 36 * h, fond === i ? "vf plein" : "vf bord", 1)).join("");
const angle = (cx, cy, R, a, b) => trait("M" + r(cx + R * Math.cos(a)) + " " + r(cy - R * Math.sin(a)) + "A" + R + " " + R + " 0 0 0 " + r(cx + R * Math.cos(b)) + " " + r(cy - R * Math.sin(b)));
const balance = trait("M32 9V40M22 40H42M14 13H50M14 13L8 27H20ZM50 13L44 27H56Z") + trait("M8 27a6 5 0 0 0 12 0ZM44 27a6 5 0 0 0 12 0Z", "vf");
const de = boite(15, 7, 34, 34, "vf bord", 7) + [[23, 15], [41, 15], [32, 24], [23, 33], [41, 33]].map(([x, y]) => rond(x, y, 2.8, "vp")).join("");
const crochets = trait("M17 7H11V41H17M47 7H53V41H47");
const cloche = x => .92 * Math.exp(-((x - .5) ** 2) / .035);

const DESSINS = {
  // Analyse
  limits: () => axes + trait("M7 12H60", "vd") + courbe(x => .82 * (1 - Math.exp(-4.5 * x))),
  continuity: () => axes + trait("M32 42V22", "vd") + courbe(x => .2 + .7 * x ** 1.3 + .12 * Math.sin(7 * x)) + pt(.5, .2 + .7 * .5 ** 1.3 + .12 * Math.sin(3.5)),
  derivative: () => axes + courbe(x => .12 + .85 * x * x) + ligne([[.25, .057], [.95, .795]], "vd fort") + pt(.62, .447),
  integrals: () => axes + aire(x => .35 + .45 * Math.sin(3 * x), 0, 1) + courbe(x => .35 + .45 * Math.sin(3 * x)),
  series: () => barres([.95, .55, .33, .2, .12, .07]),
  "term-sequences": () => axes + trait("M7 11H60", "vd") + [.12, .27, .42, .57, .72, .87].map(x => pt(x, .84 * (1 - Math.exp(-4 * x)))).join(""),
  "term-functions": () => axes + courbe(x => .5 + 9 * (x - .12) * (x - .5) * (x - .88)) + pt(.28, .5 + 9 * .16 * .22 * .6) + pt(.72, .5 - 9 * .6 * .22 * .16),
  trigonometry: () => croix + rond(32, 24, 17) + trait("M32 24L44 12") + trait("M44 12V24", "vd") + angle(32, 24, 7, 0, Math.PI / 4) + rond(44, 12, 2.6, "vp"),
  taylor: () => axes + courbe(x => .5 + .4 * Math.sin(6.3 * x - 3.15)) + courbe(x => .5 + 2.52 * (x - .5), .31, .69, "vd fort") + pt(.5, .5),
  compactness: () => trait("M3 24H61", "va") + [19, 32, 45].map(x => ell(x, 24, 10.500, 13, "vf bord")).join("") + trait("M17 17H12V31H17M47 17H52V31H47M12 24H52"),
  multivariable: () => ell(32, 24, 26, 18, "v", -12) + ell(32, 24, 17, 11.5, "v", -12) + ell(32, 24, 8, 5.5, "vf bord", -12),
  "differential-equations": () => axes + [.15, .4, .68].map(k => courbe(x => k * Math.exp(1.1 * x) * .5)).join(""),
  "sec-functions": () => trait("M4 42H60M32 45V4", "va") + courbe(x => 3.8 * (x - .5) ** 2),
  "pre-sequences": () => axes + [0, 1, 2, 3, 4].map(i => pt(.08 + i * .2, .08 + i * .19)).join("") + [0, 1, 2, 3].map(i => trait("M" + P([.08 + i * .2, .16 + i * .19]) + "Q" + P([.1 + i * .2, .33 + i * .19]) + " " + P([.23 + i * .2, .3 + i * .19]), "vd")).join(""),
  "pre-derivative": () => axes + courbe(x => .85 - 2.6 * (x - .55) ** 2, .02, .98) + ligne([[.02, .37], [.57, .999]], "vd fort") + pt(.33, .724),
  "pre-exponential": () => axes + courbe(x => .06 * Math.exp(2.8 * x)) + pt(0, .06),
  "spe-function-series": () => axes + [1, 2.2, 5].map((k, i) => courbe(x => .9 * x ** k, 0, 1, i < 2 ? "vd fort" : "v")).join(""),
  "spe-power-series": () => croix + rond(32, 24, 16, "vf bord") + trait("M32 24L43 13") + rond(32, 24, 2.4, "vp"),
  "spe-integrals": () => axes + aire(x => .9 / (1 + 6 * x), .08, 1) + courbe(x => .9 / (1 + 6 * x)),
  "spe-differential": () => croix + ligne(Array.from({ length: 60 }, (_, i) => { const t = i * .24, R = .48 * Math.exp(-.13 * t); return [.5 + R * Math.cos(t), .5 + R * 1.05 * Math.sin(t)]; })) + rond(32, 24, 2.4, "vp"),
  "term-logarithm": () => trait("M4 27H60M10 45V4", "va") + courbe(x => .42 + .24 * Math.log(6 * x), .065, 1) + pt(.167, .42),
  "term-integrals": () => axes + aire(x => .2 + .75 * x * (1.6 - x), .25, .8) + courbe(x => .2 + .75 * x * (1.6 - x)) + trait("M" + P([.25, 0]) + "V" + Y(.2 + .75 * .25 * 1.35) + "M" + P([.8, 0]) + "V" + Y(.2 + .75 * .8 * .8)),
  "term-differential": () => axes + trait("M7 28H60", "vd") + [.55, .3, -.35].map(k => courbe(x => .39 + k * Math.exp(-3.4 * x))).join(""),
  "term-limits": () => trait("M4 42H60M7 45V4", "va") + trait("M22 45V4M7 33H60", "vd") + courbe(x => .25 + .085 / (x - .3), .418, 1) + courbe(x => .25 + .03 / (x - .3), .0, .2),

  // Algèbre et géométrie
  "vector-spaces": () => fleche([.1, .08], [.42, .8]) + fleche([.1, .08], [.72, .22]) + ligne([[.42, .8], [1.02, .94], [.72, .22]], "vd") + fleche([.1, .08], [1.02, .94], "vd fort"),
  basis: () => trait("M7 42H60M7 30H60M7 18H60M19 45V6M31 45V6M43 45V6M55 45V6", "va") + fleche([.24, .34], [.24, .95]) + fleche([.24, .34], [.92, .34]),
  "linear-maps": () => ell(15, 24, 11, 17, "vf bord") + ell(49, 24, 11, 17, "vf bord") + trait("M18 17H45M41 13.500L45 17L41 20.500M18 31H45M41 27.500L45 31L41 34.500"),
  matrices: () => crochets + [[23, 16], [41, 16], [23, 32], [41, 32]].map(([x, y]) => rond(x, y, 3.4, "vp")).join(""),
  eigenvalues: () => ligne([[0, .02], [1.02, .98]], "vd") + fleche([.08, .1], [.42, .42]) + trait("M" + P([.42, .42]) + "L" + P([.92, .88])) + fleche([.42, .42], [.92, .88]) + pt(.08, .1),
  "term-complex": () => axes + trait("M44 42V14H7", "vd") + fleche([0, 0], [.74, .78]) + rond(44, 14, 2.6, "vp"),
  "term-vectors": () => trait("M12 18H38V43H12ZM12 18L24 6H50V31L38 43M38 18L50 6") + trait("M24 6V31H50M24 31L12 43", "vd"),
  "term-equations": () => trait("M4 30H60", "va") + courbe(x => .02 + 4.6 * (x - .5) ** 2, .05, .95) + rond(X(.235), 30, 2.6, "vp") + rond(X(.765), 30, 2.6, "vp"),
  complex: () => croix + rond(32, 24, 17, "vd") + fleche([.5, .5], [.76, .83]) + angle(32, 24, 9, 0, .85),
  polynomials: () => trait("M4 24H60", "va") + courbe(x => .5 + 26 * (x - .1) * (x - .4) * (x - .65) * (x - .92), .03, .99) + [.1, .4, .65, .92].map(x => pt(x, .5)).join(""),
  "linear-systems": () => axes + ligne([[.02, .12], [.95, .92]]) + ligne([[.05, .85], [1, .2]]) + pt(.53, .55),
  euclidean: () => ligne([[0, .1], [1, .3]]) + fleche([.05, .11], [.62, .92]) + ligne([[.62, .92], [.76, .25]], "vd fort") + trait("M41 32.500L42 27.500L46 28.500", "v"),
  "sec-calcul": () => boite(13, 5, 38, 38) + boite(13, 5, 24, 24, "vf", 0) + boite(37, 29, 14, 14, "vf", 0) + trait("M37 5V43M13 29H51"),
  "sec-equations": () => balance,
  "sec-vectors": () => fleche([.05, .1], [.5, .9]) + fleche([.5, .9], [.98, .4]) + fleche([.05, .1], [.98, .4], "vd fort"),
  "pre-quadratic": () => trait("M4 34H60", "va") + courbe(x => .92 - 4.6 * (x - .5) ** 2, .05, .95) + pt(.5, .92) + trait("M32 9V42", "vd"),
  "pre-scalar": () => fleche([.08, .12], [.98, .12]) + fleche([.08, .12], [.68, .9]) + angle(X(.08), Y(.12), 13, 0, .75),
  "spe-reduction": () => crochets + trait("M21 13L43 35") + [[21, 13], [32, 24], [43, 35]].map(([x, y]) => rond(x, y, 3.4, "vp")).join(""),
  "spe-symmetric": () => ell(32, 24, 25, 13, "vf bord", -25) + trait("M10 34L54 14M26 12L38 36", "vd fort"),
  "spe-groups": () => { const s = Array.from({ length: 6 }, (_, k) => [32 + 17 * Math.cos(k * Math.PI / 3), 24 - 17 * Math.sin(k * Math.PI / 3)]); return trait("M" + s.map(p => p.map(r).join(" ")).join("L") + "Z") + s.map(([x, y]) => rond(x, y, 2.8, "vp")).join("") + angle(32, 24, 7, .3, 4.2); },
  "exp-arithmetic": () => Array.from({ length: 15 }, (_, i) => { const n = i + 1, premier = [2, 3, 5, 7, 11, 13].includes(n); return rond(12 + (i % 5) * 10, 11 + Math.floor(i / 5) * 13, 3.8, premier ? "vp" : "vf bord"); }).join(""),
  "exp-graphs": () => trait("M13 13L48 10L53 36L22 38ZM13 13L53 36M22 38L48 10") + [[13, 13], [48, 10], [53, 36], [22, 38]].map(([x, y]) => rond(x, y, 4.4, "vp")).join(""),
  "term-counting": () => [0, 1, 2, 3].map(k => Array.from({ length: k + 1 }, (_, i) => rond(32 + (i - k / 2) * 13, 7 + k * 11.300, 4.2, k === 3 && i === 1 ? "vp" : "vf bord")).join("")).join(""),
  "sec-numbers": () => trait("M3 26H61M55 21.500L61 26L55 30.500", "va") + trait("M22 17H18V35H22M42 17H46V35H42") + trait("M18 26H46", "v gros"),
  "pre-geometry": () => axes + rond(35, 22, 13) + ligne([[.02, .1], [.98, .95]], "vd fort") + rond(35, 22, 2.2, "vp"),
  "l1-sets": () => ell(16, 24, 11, 18, "vf bord") + ell(48, 24, 11, 18, "vf bord") + trait("M16 14L45 23M16 24L45 33M16 34L45 15") + [[16, 14], [16, 24], [16, 34], [48, 15], [48, 24], [48, 34]].map(([x, y]) => rond(x, y, 2.4, "vp")).join(""),
  "l1-complex": () => { const s = Array.from({ length: 5 }, (_, k) => [32 + 17 * Math.cos(k * 2 * Math.PI / 5), 24 - 17 * Math.sin(k * 2 * Math.PI / 5)]); return croix + rond(32, 24, 17, "vd") + trait("M" + s.map(p => p.map(r).join(" ")).join("L") + "Z") + s.map(([x, y]) => rond(x, y, 2.6, "vp")).join(""); },
  "spe-normed": () => croix + boite(15, 7, 34, 34, "v", 0) + rond(32, 24, 17) + trait("M32 7L49 24L32 41L15 24Z", "vf bord"),
  "b3-arithmetique": () => rond(32, 9, 5, "vf bord") + trait("M29 13L20 20M35 13L44 20") + rond(17, 24, 5, "vp") + rond(47, 24, 5, "vf bord") + trait("M44 28L38 34M50 28L55 34") + rond(36, 38, 5, "vp") + rond(57, 38, 5, "vp"),
  "b3-calcul": () => rond(32, 24, 18) + trait("M32 24V6A18 18 0 1 1 14 24Z", "vf") + trait("M32 6V42M14 24H50"),
  "b3-puissances": () => boite(5, 36, 6, 6, "vf bord", 1) + boite(16, 29, 13, 13, "vf bord", 1) + boite(34, 17, 25, 25, "vf bord", 1) + trait("M8 28Q12 18 20 21M23 20Q27 8 40 10", "vd fort"),
  "b3-litteral": () => boite(6, 12, 52, 24) + boite(6, 12, 32, 24, "vf", 0) + trait("M38 12V36M6 42H36M40 42H58", "v"),
  "b3-equations": () => balance,
  "b3-pythagore": () => ferme([[.1, .08], [.95, .08], [.1, .92]], "vf bord") + trait("M" + P([.1, .22]) + "H" + X(.2) + "V" + Y(.08)),
  "b3-thales": () => ferme([[.4, .98], [0, .04], [1, .04]]) + ligne([[.2, .5], [.7, .5]], "v gros"),
  "b3-trigo": () => ferme([[.05, .1], [.92, .1], [.92, .92]], "vf bord") + trait("M" + P([.82, .1]) + "V" + Y(.24) + "H" + X(.92)) + angle(X(.05), Y(.1), 15, 0, .62),
  "b3-transformations": () => trait("M32 4V45", "vd") + trait("M26 38H8L20 12Z", "vf bord") + trait("M38 38H56L44 12Z"),
  "b3-espace": () => ell(32, 11, 16, 5.5, "vf bord") + trait("M16 11V36A16 5.500 0 0 0 48 36V11") + trait("M16 36A16 5.500 0 0 1 48 36", "vd"),

  // Fonctions et données (3ème)
  "b3-fonctions": () => boite(21, 13, 22, 22, "vf bord", 4) + trait("M3 24H18M14 20L18 24L14 28M46 24H61M57 20L61 24L57 28") + trait("M36 18Q32 15 31 21L29 32M27.500 23.500H35"),
  "b3-affines": () => axes + ligne([[0, .2], [1, .92]]) + pt(0, .2),
  "b3-proportion": () => axes + ligne([[0, 0], [1, .9]]) + [.3, .6, .9].map(x => pt(x, .9 * x)).join(""),
  "b3-statistiques": () => barres([.4, .75, .95, .55, .3]),

  // Probabilités
  "term-probability": () => barres([.1, .32, .7, .95, .7, .32, .1], 3),
  probability: () => de,
  "b3-probabilites": () => de,
  "sec-probability": () => barres([.35, .8, .6, .95, .45]) + trait("M7 20H60", "vd fort"),
  "pre-probability": () => trait("M7 24L30 12M7 24L30 36M30 12L55 6M30 12L55 18M30 36L55 30M30 36L55 42") + [[7, 24], [30, 12], [30, 36], [55, 6], [55, 18], [55, 30], [55, 42]].map(([x, y]) => rond(x, y, 2.6, "vp")).join(""),
  "prob-spaces": () => boite(4, 5, 56, 38) + rond(25, 24, 13, "vf bord") + rond(39, 24, 13, "vf bord"),
  "prob-finite-rv": () => barres([.3, .6, .9, .5]) + trait("M32 45V4", "vd fort"),
  "prob-discrete-rv": () => barres([.95, .66, .46, .32, .22, .15, .1]),
  "prob-density": () => axes + aire(cloche, .3, .7) + courbe(cloche),
  "b3-algorithmique": () => boite(10, 6, 34, 10, "vp", 3) + boite(10, 19, 44, 10, "vf bord", 3) + boite(18, 32, 34, 10, "vf bord", 3)
};

/* Une couleur et un symbole par domaine. Les parties du programme de 3ème reprennent les mêmes. */
const DOMAINES = {
  // Dans l'ordre d'affichage.
  "Nombres et calculs": ["alg", "×"], "Fonctions et données": ["ana", "ƒ"], "Géométrie": ["geo", "△"], "Algorithmique": ["pro", "{ }"],
  "Analyse": ["ana", "∫"], "Algèbre": ["alg", "∑"], "Probabilités": ["pro", "ℙ"], "Option Maths expertes": ["alg", "ℂ"], "Brevet": ["ana", "③"]
};
const domaine = nom => { const d = DOMAINES[nom] || ["ana", "π"]; return { classe: "d-" + d[0], symbole: d[1] }; };
const duTheme = theme => domaine(theme?.strand || theme?.category);
const svg = id => { const d = DESSINS[id]; return d ? '<svg class="vig" viewBox="0 0 64 48" aria-hidden="true" focusable="false">' + d() + "</svg>" : ""; };

const api = { svg, domaine, duTheme, ids: Object.keys(DESSINS), noms: Object.keys(DOMAINES) };
root.MathEvoVignettes = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
