"use strict";
/* Toutes les expériences du labo, sans navigateur : chaque réglage extrême, chaque option et des réglages au hasard doivent donner
   des formules lisibles, des coordonnées finies et des points que l'on peut saisir. Puis les calculs du collège au supérieur. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const M = require("../lab/math.js");
const racine = path.resolve(__dirname, "..");
const near = (a, b, tol = 1e-9, nom = "") => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), nom + " " + a + " ≠ " + b);

const contexte = { console }; contexte.globalThis = contexte; vm.createContext(contexte);
const FICHIERS = /FILES=\[([^\]]*)\]/.exec(fs.readFileSync(path.join(racine, "lab-loader.js"), "utf8"))[1].match(/lab\/[a-z]+\.js/g);
for (const f of ["lab/math.js", ...FICHIERS]) vm.runInContext(fs.readFileSync(path.join(racine, f), "utf8"), contexte, { filename: f });
const EXPERIENCES = Array.from(contexte.MathEvoLab.experiences);

const MAUVAIS = /NaN|undefined|Infinity|\[object|\bnull\b/;
const neuf = e => { const s = {}; e.controls.forEach(c => { if (c.key) s[c.key] = Array.isArray(c.value) ? c.value.slice() : c.value; }); return Object.assign(s, e.state ? e.state() : {}); };
const regle = (e, s, cle, valeur) => { s[cle] = valeur; e.controls.find(c => c.key === cle)?.onChange?.(s); };
const equilibre = t => { const u = t.replace(/\\[{}]/g, ""); return u.split("{").length === u.split("}").length && (t.match(/\\left(?![a-z])/g) || []).length === (t.match(/\\right(?![a-z])/g) || []).length && (t.match(/\\begin/g) || []).length === (t.match(/\\end/g) || []).length; };

// Faux dessin : même interface que lab/plot.js, il ne fait que contrôler ce qu'on lui demande de tracer.
function dessin(e, s, ou) {
  const v = e.three ? null : e.view(s), nombre = x => assert.ok(Number.isFinite(x), ou + " : coordonnée " + x), point = p => { assert.ok(p.length >= 2, ou); Array.from(p).forEach(nombre); }, liste = l => Array.from(l).forEach(point), texte = t => { assert.equal(typeof t, "string", ou + " : texte " + t); assert.ok(!MAUVAIS.test(t), ou + " : " + t); };
  if (v) { [...v.x, ...v.y].forEach(nombre); assert.ok(v.x[1] > v.x[0] && v.y[1] > v.y[0], ou + " : cadre vide"); }
  const l = 760, h = 470, ux = v ? (v.equal ? Math.min(l / (v.x[1] - v.x[0]), h / (v.y[1] - v.y[0])) : l / (v.x[1] - v.x[0])) : 1, uy = v ? (v.equal ? ux : h / (v.y[1] - v.y[0])) : 1, cx = v ? (v.x[0] + v.x[1]) / 2 : 0, cy = v ? (v.y[0] + v.y[1]) / 2 : 0;
  let traces = 0; const trace = f => (...a) => { traces++; f(...a); };
  const P = {
    axes() {}, bounds: () => ({ xmin: cx - l / 2 / ux, xmax: cx + l / 2 / ux, ymin: cy - h / 2 / uy, ymax: cy + h / 2 / uy }), size: () => ({ width: l, height: h }),
    screen: (x, y) => [l / 2 + (x - cx) * ux, h / 2 - (y - cy) * uy], fromScreen: (x, y) => [cx + (x - l / 2) / ux, cy - (y - h / 2) / uy],
    fn: trace((f, o = {}) => { const b = P.bounds(), a = Math.max(b.xmin, o.from ?? -Infinity), c = Math.min(b.xmax, o.to ?? Infinity); for (let i = 1; i < 20; i++) { const y = f(a + (c - a) * i / 20); assert.equal(typeof y, "number", ou); } }),
    polyline: trace(liste), polygon: trace(liste), volume: trace(liste), segments: trace(l2 => Array.from(l2).forEach(liste)), arrow: trace((a, b, o) => { point(a); point(b); if (o?.label) texte(o.label); }), point: trace(p => { if (e.nouveau) point(p); }), text: trace((p, t) => { point(p); texte(t); }),
    line: trace((a, b) => e.three ? liste(a) : (point(a), point(b))), surface: trace(f => assert.ok(Number.isFinite(f(.3, .2)), ou)), project: ([x, y, z]) => ({ x, y: z, depth: y }), getView: () => ({ spanX: 10, spanY: 6 })
  };
  e.draw(P, s); return traces;
}
function controle(e, s, ou) {
  assert.ok(dessin(e, s, ou) >= 1, ou + " : dessin vide");
  const i = e.info(s);
  Array.from(i.formulas || []).forEach(f => { assert.equal(typeof f, "string", ou); assert.ok(!MAUVAIS.test(f), ou + " : " + f); assert.ok(equilibre(f), ou + " : " + f); assert.ok(!e.nouveau || !/\d,\d/.test(f.replace(/\\text\{[^}]*\}/g, "")), ou + " : virgule sans accolades, " + f); assert.ok(!/[+-]\s*[+](?!\\infty)|--|\+-/.test(f), ou + " : signes collés, " + f); });
  Array.from(i.steps || []).forEach(t => { assert.ok(t && !MAUVAIS.test(t), ou + " : " + t); });
  if (i.status) assert.ok(i.status.text && !MAUVAIS.test(i.status.text), ou + " : " + i.status.text);
  if (e.handles && !e.three) for (const h of Array.from(e.handles(s))) { assert.ok(h.id && Number.isFinite(h.x) && Number.isFinite(h.y), ou + " : poignée " + h.id); }
}

test("catalogue : identifiants uniques, textes complets, niveaux et sujets connus", () => {
  assert.equal(new Set(EXPERIENCES.map(e => e.id)).size, EXPERIENCES.length);
  assert.ok(EXPERIENCES.length >= 60, String(EXPERIENCES.length));
  for (const e of EXPERIENCES) {
    for (const k of ["title", "desc", "chapter", "question", "insight"]) assert.ok(e[k]?.length > 3, e.id + "." + k);
    assert.ok(["3ème", "Seconde", "Première", "Terminale", "Maths expertes", "L1", "L2", "Spé", "Approfondissement"].includes(e.level), e.id + " : " + e.level);
    assert.ok(["Analyse", "Algèbre", "Géométrie", "Probabilités"].includes(e.category), e.id + " : " + e.category);
    assert.equal(new Set(e.controls.map(c => c.key)).size, e.controls.length, e.id);
  }
  assert.equal(require("../plans.js").EXPERIENCES, EXPERIENCES.length, "nombre annoncé sur la page Abonnements");
  // Chaque chapitre du programme mène à une expérience qui existe.
  const lien = /const LAB_BY_TOPIC=(\{[^}]*\});/.exec(fs.readFileSync(path.join(racine, "app.js"), "utf8"))[1], carte = vm.runInNewContext("(" + lien + ")"), ids = new Set(EXPERIENCES.map(e => e.id));
  assert.ok(Object.keys(carte).length >= 76); for (const [t, id] of Object.entries(carte)) assert.ok(ids.has(id), t + " → " + id);
});

for (const e of EXPERIENCES) test("expérience « " + e.id + " » : réglages extrêmes et au hasard", () => {
  // Les expériences plus anciennes laissent volontairement hors du cadre certains points non définis.
  e.nouveau = !["taylor", "series", "fourier", "injectivity", "explorer", "limit", "continuity", "derivative", "slopefield"].includes(e.id);
  const curseurs = e.controls.filter(c => c.type === "range"), menus = e.controls.filter(c => c.type === "select"), cases = e.controls.filter(c => c.type === "toggle");
  const variantes = [[]].concat(menus.flatMap(c => Array.from(c.options).map(o => [[c.key, o[0]]])), cases.map(c => [[c.key, !c.value]]));
  for (const v of variantes) {
    const base = () => { const s = neuf(e); v.forEach(([k, x]) => regle(e, s, k, x)); return s; }, nom = e.id + " " + v.map(x => x.join("=")).join(" ");
    controle(e, base(), nom);
    for (const c of curseurs) for (const x of [c.min, c.max, c.min <= 0 && c.max >= 0 ? 0 : c.min + c.step]) { const s = base(); regle(e, s, c.key, x); controle(e, s, nom + " " + c.key + "=" + x); }
  }
  const r = (() => { let a = 7 + e.id.length * 31; return () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }; })();
  for (let t = 0; t < 60; t++) {
    const s = neuf(e), dit = [];
    for (const c of [...menus, ...cases, ...curseurs]) { if (r() < .25) continue; const x = c.type === "select" ? Array.from(c.options)[Math.floor(r() * c.options.length)][0] : c.type === "toggle" ? r() < .5 : Number((c.min + Math.floor(r() * ((c.max - c.min) / c.step + 1)) * c.step).toFixed(6)); regle(e, s, c.key, x); dit.push(c.key + "=" + x); }
    controle(e, s, e.id + " " + dit.join(" "));
  }
  // Points à saisir : chacun modifie l'expérience et la laisse dans un état correct.
  if (e.handles && !e.three) for (const h of Array.from(e.handles(neuf(e)))) {
    let bouge = false;
    for (const [dx, dy] of [[.9, .7], [-1.3, -.8], [30, 30], [-30, -30]]) { const s = neuf(e), avant = JSON.stringify(s), p = Array.from(e.handles(s)).find(x => x.id === h.id); p.move(p.x + dx, p.y + dy); if (JSON.stringify(s) !== avant) bouge = true; controle(e, s, e.id + " glisser " + h.id + " " + dx); }
    assert.ok(bouge, e.id + " : le point " + h.id + " ne bouge pas");
  }
});

test("chaque curseur, menu ou case change ce qui est affiché", () => {
  const morts = [];
  for (const e of EXPERIENCES) for (const c of e.controls) {
    if (!["range", "select", "toggle"].includes(c.type)) continue;
    const vue = s => { const t = []; const P = new Proxy({}, { get: (_, k) => k === "bounds" ? () => ({ xmin: -6, xmax: 6, ymin: -4, ymax: 4 }) : k === "size" ? () => ({ width: 760, height: 470 }) : k === "screen" ? (x, y) => [380 + 50 * x, 235 - 50 * y] : k === "fromScreen" ? (x, y) => [(x - 380) / 50, (235 - y) / 50] : k === "project" ? ([x, y, z]) => ({ x, y: z, depth: y }) : k === "getView" ? () => ({ spanX: 12, spanY: 8 }) : (...a) => { t.push(k, JSON.stringify(a.map(x => typeof x === "function" ? [-2, -.5, .5, 1, 2, 3].map(u => x(u, .3)) : x))); } }); e.draw(P, s); return t.join("|") + JSON.stringify(e.info(s)) + (e.three ? "" : JSON.stringify(e.view(s))); };
    const s = neuf(e); Object.entries({ "taylor.radius": { kind: "log" }, "fourier.A": { kind: "exponential" }, "series.p": { kind: "riemann" } }[e.id + "." + c.key] || c.prerequis || {}).forEach(([k, x]) => regle(e, s, k, x));
    assert.ok(!c.visible || c.visible(s), e.id + "." + c.key + " : réglage caché sans situation de départ connue");
    const avant = vue(s); regle(e, s, c.key, c.type === "range" ? (Math.abs(c.max - s[c.key]) > Math.abs(s[c.key] - c.min) ? c.max : c.min) : c.type === "toggle" ? !s[c.key] : Array.from(c.options).map(o => o[0]).find(x => x !== s[c.key]));
    if (vue(s) === avant) morts.push(e.id + "." + c.key);
  }
  assert.deepEqual(morts, []);
});

/* ---------- Calculs ---------- */
test("moyenne, médiane, PGCD et carrés d'Euclide", () => {
  near(M.moyenne([8, 10, 11, 12, 13, 14, 16]), 12); assert.equal(M.mediane([5, 1, 9]), 5); assert.equal(M.mediane([4, 1, 3, 2]), 2.5);
  for (let a = 1; a <= 40; a++) for (let b = 1; b <= 40; b++) {
    const e = M.euclide(a, b), g = M.pgcd(a, b); assert.equal(e.pgcd, g); assert.equal(e.carres.reduce((s, c) => s + c[2] ** 2, 0), a * b, "les carrés remplissent le rectangle");
    for (const [x, y, c] of e.carres) assert.ok(x >= 0 && y >= 0 && x + c <= a && y + c <= b); for (const [d, q, k, r] of e.divisions) assert.ok(d === q * k + r && r < q); assert.ok(e.divisions.length <= 8);
  }
});

test("hasard : tirages reproductibles, fréquences proches des probabilités, barres dans le cadre", () => {
  assert.deepEqual(M.frequences("de", 500, 3), M.frequences("de", 500, 3)); assert.notDeepEqual(M.frequences("de", 500, 3), M.frequences("de", 500, 4));
  for (const cle of ["de", "somme", "piece"]) {
    const p = M.EPREUVES[cle].p; near(p.reduce((a, b) => a + b), 1);
    for (let s = 1; s <= 30; s++) { M.frequences(cle, 10000, s).forEach((f, i) => assert.ok(Math.abs(f - p[i]) < .025, cle + " série " + s)); const max = Math.max(...M.frequences(cle, 10, s)); assert.ok(max <= { de: .6, somme: .52, piece: 1 }[cle], cle + " série " + s + " : " + max); }
  }
});

test("inéquations de référence : comparées à un balayage", () => {
  for (const cle of Object.keys(M.REFERENCES)) for (const sens of ["le", "ge"]) for (let k = -4; k <= 4; k += .25) {
    const S = M.inequation(cle, sens, k), { f, domaine } = M.REFERENCES[cle];
    for (let x = -20.013; x < 20; x += .0713) {
      const y = f(x), vrai = x >= domaine[0] && Number.isFinite(y) && (sens === "le" ? y <= k : y >= k), dedans = S.some(([a, b, g, d]) => (x > a || (g && x === a)) && (x < b || (d && x === b)));
      assert.equal(dedans, vrai, cle + " " + sens + " " + k + " en " + x);
    }
    for (const [a, b, g, d] of S) for (const [v, ferme] of [[a, g], [b, d]]) if (Number.isFinite(v)) { if (ferme) near(f(v), v === 0 && cle === "racine" ? 0 : k === 0 && cle === "racine" ? 0 : f(v)); assert.equal(ferme, Number.isFinite(f(v)) && v >= domaine[0], cle + " " + sens + " " + k + " borne " + v); }
  }
});

test("dépistage, loi binomiale, loi de Poisson et loi normale", () => {
  const d = M.depistage(.04, .95, .9); near(d.positif, .04 * .95 + .96 * .1); near(d.valeur, .038 / .134); near(d.vp + d.fn + d.fp + d.vn, 1); assert.equal(M.depistage(0, 1, 1).valeur, null);
  for (const [n, p] of [[1, .3], [20, .4], [60, .95], [300, .03]]) { let t = 0, e = 0; for (let k = 0; k <= n; k++) { const b = M.binomiale(n, p, k); t += b; e += k * b; } near(t, 1, 1e-9); near(e, n * p, 1e-9); }
  near(M.binomiale(10, .5, 5), 252 / 1024); assert.equal(M.binomiale(5, 0, 0), 1); assert.equal(M.binomiale(5, 1, 5), 1); assert.equal(M.binomiale(5, .5, 6), 0);
  { let t = 0, e = 0; for (let k = 0; k < 80; k++) { const q = M.poisson(4, k); t += q; e += k * q; } near(t, 1); near(e, 4); }
  near(M.repartition(0), .5); near(M.repartition(1.96), .9750021, 1e-6); near(M.repartition(1) - M.repartition(-1), .6826895, 1e-6); near(M.repartition(-9), 0, 1e-12);
  for (let n = 0; n <= 24; n++) { let s = 0; for (let k = 0; k <= n; k++) { s += M.coefficient(n, k); if (n && k) assert.equal(M.coefficient(n, k), M.coefficient(n - 1, k - 1) + M.coefficient(n - 1, k)); } assert.equal(s, 2 ** n); } assert.equal(M.coefficient(3, -1), 0);
});

test("graphes : la puissance de la matrice compte exactement les chaînes", () => {
  const m = [[0, 1, 1, 0, 1], [1, 0, 1, 0, 0], [1, 1, 0, 1, 0], [0, 0, 1, 0, 1], [1, 0, 0, 1, 0]];
  for (let n = 1; n <= 5; n++) { const p = M.puissanceMatrice(m, n); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const c = M.chaines(m, i, j, n); assert.equal(c.length, p[i][j]); c.forEach(x => assert.ok(x.length === n + 1 && x.slice(1).every((v, k) => m[x[k]][v] === 1))); } }
});

test("normes, aires de Riemann, tortue et suites récurrentes", () => {
  for (const v of [[3, 4], [-1, .5]]) { near(M.norme(v, 1), Math.abs(v[0]) + Math.abs(v[1])); near(M.norme(v, 2), Math.hypot(...v)); near(M.norme(v, 400), M.norme(v, Infinity), 1e-2); }
  for (const [a, A] of [[.5, 9], [1, 5], [2, 50], [3, 4]]) { const n = 20000, h = (A - 1) / n; let s = 0; for (let i = 0; i < n; i++) s += h / (1 + (i + .5) * h) ** a; near(M.aireRiemann(a, A), s, 1e-5, "α = " + a); }
  for (let n = 3; n <= 12; n++) if (360 % n === 0) { const t = M.tortue(n, 60, 360 / n); assert.ok(t.ferme); near(t.points[n][0], 0, 1e-9); near(t.points[n][1], 0, 1e-9); } assert.equal(M.tortue(5, 60, 71).ferme, false); assert.ok(M.tortue(5, 60, 144).ferme);
  { const u = M.recurrence(x => .6 * x + 1.5, -3, 20); u.forEach((x, n) => near(x, 3.75 - 6.75 * .6 ** n)); } near(M.recurrence(Math.cos, 1, 200).at(-1), 0.7390851332151607);
});
