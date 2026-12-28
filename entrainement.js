/* Entraînement infini : questions fabriquées à la demande et corrigées tout de suite.
   Ce fichier contient les outils (tirage, écriture des formules, lecture de la réponse). Les questions sont dans
   entrainement-lycee.js et entrainement-sup.js. Fonctions pures, vérifiées par tests/entrainement.test.cjs. */
(function (root) {
"use strict";
const compile = (root.MathEvoLabMath || (typeof require !== "undefined" ? require("./lab/math.js") : {})).compile;
const LEVELS = ["3ème", "Seconde", "Première", "Terminale", "Maths Expertes", "L1", "Sup", "Spé"];

/* ---------- Tirage au sort reproductible ---------- */
function rng(seed) {
  let s = (seed >>> 0) || 1;
  const next = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (a, b) => a + Math.floor(next() * (b - a + 1));
  const nz = (a, b) => { let v; do v = int(a, b); while (v === 0); return v; };
  const pick = list => list[int(0, list.length - 1)];
  const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Valeur tirée jusqu'à ce qu'elle convienne.
  const until = (make, ok) => { for (let i = 0; i < 400; i++) { const v = make(); if (ok(v)) return v; } throw new Error("tirage impossible"); };
  return { next, int, nz, pick, shuffle, until };
}

/* ---------- Écriture des formules ---------- */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const reduce = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const F = (n, d = 1) => { const [a, b] = reduce(n, d); return b === 1 ? String(a) : (a < 0 ? "-" : "") + "\\dfrac{" + Math.abs(a) + "}{" + b + "}"; };
const dec = x => String(Math.round(x * 1e8) / 1e8).replace(".", "{,}");
const pm = n => (n < 0 ? "-" : "+") + Math.abs(n);
const par = n => n < 0 ? "(" + n + ")" : String(n);
// Somme de termes [[coefficient, partie littérale], …], coefficients entiers.
const sum = terms => terms.filter(([c]) => c !== 0).map(([c, v], i) => {
  const abs = Math.abs(c);
  return (c < 0 ? "-" : i ? "+" : "") + (v ? (abs === 1 ? "" : abs) + v : abs);
}).join("") || "0";
// Polynôme donné par ses coefficients, du plus haut degré au terme constant.
const poly = (coefs, x = "x") => sum(coefs.map((c, i) => { const k = coefs.length - 1 - i; return [c, k === 0 ? "" : k === 1 ? x : x + "^" + (k > 9 ? "{" + k + "}" : k)]; }));
const val = (coefs, x) => coefs.reduce((s, c) => s * x + c, 0);
const fact = r => r === 0 ? "x" : "(x" + pm(-r) + ")";
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const factorial = n => n <= 1 ? 1 : n * factorial(n - 1);
const matrix = rows => "\\begin{pmatrix}" + rows.map(r => r.join("&")).join("\\\\") + "\\end{pmatrix}";
const vec = (...c) => "\\begin{pmatrix}" + c.join("\\\\") + "\\end{pmatrix}";
const close = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const simpson = (f, a, b, n = 2000) => { let s = f(a) + f(b); const h = (b - a) / n; for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const slope = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

/* ---------- Catalogue ---------- */
const skills = [];
/* niveaux : un ou plusieurs niveaux ; make(r, d) rend une question :
   { q, type, rep, tex, aide, etapes, … } avec type = nombre | expr | liste | complexe | choix ; d = 1, 2 ou 3. */
const skill = (id, niveaux, topic, titre, make) => skills.push({ id, niveaux: [].concat(niveaux), topic, titre, make });

// Question à choix : [texte, explication] ; le premier choix est le bon.
const choix = (r, good, bad) => {
  const seen = new Set([good[0]]);
  const others = bad.filter(b => !seen.has(b[0]) && seen.add(b[0])).slice(0, 3);
  return r.shuffle([{ texte: good[0], ok: true, note: good[1] || "" }, ...others.map(b => ({ texte: b[0], ok: false, note: b[1] || "" }))]);
};

function question(id, seed, d = 1) {
  const item = skills.find(s => s.id === id);
  if (!item) throw new Error("Compétence inconnue : " + id);
  const out = item.make(rng(seed), d);
  // Une erreur classique qui donnerait par hasard la bonne valeur n’est pas signalée.
  if (out.pieges) out.pieges = out.pieges.filter(([v]) => typeof out.rep !== "number" || !close(v, out.rep, 1e-9));
  return { ...out, id, seed, d, topic: item.topic, titre: item.titre };
}

/* ---------- Lecture d'une réponse ---------- */
const clean = text => String(text ?? "").trim()
  .replace(/[×⋅·]/g, "*").replace(/[÷:]/g, "/").replace(/[−–—]/g, "-").replace(/\u00a0|\u202f/g, " ")
  .replace(/√\s*\(/g, "sqrt(").replace(/√\s*(\d+(?:[.,]\d+)?|[a-z])/gi, "sqrt($1)")
  .replace(/\\/g, "").replace(/(\d)\s+(?=\d{3}(\D|$))/g, "$1")
  // Le clavier écrit 3/(4) et x^(2) : autour d'un seul nombre ou d'une seule lettre, ces parenthèses sont neutres.
  .replace(/([/^])\((\d+(?:[.,]\d+)?|[a-zπ])\)(?![\d.,^²³])/gi, "$1$2").replace(/(^|[-+*;=(])\((\d+(?:[.,]\d+)?|[a-zπ])\)(?=\/)/gi, "$1$2");
const unit = text => text.replace(/\s*(%|€|euros?|cm²|cm³|cm2|cm3|m²|m³|cm|km\/h|km|m|°|degrés?|h|min|s|g|kg|L|ans?)\s*$/i, "");

function evaluate(text, vars = []) {
  const f = compile(clean(text), vars.length ? vars : ["x"]);
  return f;
}
function toNumber(text, keepUnit) {
  // « S = {2} » et « 1,5 x 10^3 », comme sur une copie.
  let source = clean(text).replace(/^[a-zA-Z](?:_?\w)?\s*=\s*/, "").replace(/^\{([^{}]*)\}$/, "$1").replace(/(\d)\s*x\s*(?=10\s*\^)/gi, "$1*");
  if (!keepUnit) source = unit(source);
  if (/[a-df-hj-oq-wyz]/i.test(source.replace(/sqrt|exp|ln|log|pi|cos|sin|tan|arctan|abs/g, ""))) throw new Error("Écris seulement un nombre.");
  const value = compile(source, ["x"])({ x: NaN });
  if (!Number.isFinite(value)) throw new Error("Je n’arrive pas à lire ce nombre.");
  return value;
}
// « 2 ; -3 », « 2 et -3 », « x = 2 ou x = -3 », « (2, 5) » n'est pas accepté avec une virgule : elle est décimale.
// « S = {-3 ; 2} » est accepté. Une virgule suivie d'un espace ou d'un signe moins ne peut pas être décimale : elle sépare deux valeurs.
const splitList = text => clean(text).replace(/^S\s*=\s*/i, "").replace(/^[{(\[]|[})\]]$/g, "").split(/\s*(?:;|,(?=\s|-)|\bet\b|\bou\b)\s*/i).map(s => s.trim()).filter(Boolean);
function toComplex(text) {
  const source = unit(clean(text)).replace(/^z\s*=\s*/, "").replace(/\s+/g, "");
  if (!source) throw new Error("Écris un nombre complexe, par exemple 3-2i.");
  // Partie réelle et partie imaginaire sont lues comme des nombres : i est remplacé par 0, puis par 1.
  const f = compile(source.replace(/i/g, "(t)"), ["t"]);
  const re = f({ t: 0 }), one = f({ t: 1 }), two = f({ t: 2 });
  if (![re, one, two].every(Number.isFinite) || !close(two - re, 2 * (one - re), 1e-9)) throw new Error("Écris ta réponse sous la forme a+bi.");
  return [re, one - re];
}

const SAMPLES = [0.37, 1.23, 2.41, 3.7, 0.81, 5.3, -0.83, -1.9, -3.3];
function sameFunction(user, target, name) {
  let tested = 0;
  for (const x of SAMPLES) {
    const expected = target({ [name]: x });
    if (!Number.isFinite(expected) || Math.abs(expected) > 1e9) continue;
    const got = user({ [name]: x });
    if (!Number.isFinite(got) || !close(got, expected, 1e-6)) return false;
    tested++;
  }
  return tested >= 3;
}
const wellShaped = (text, forme) => {
  const s = clean(text).replace(/\s+/g, "");
  // Une fonction (ln, exp…) garde ses parenthèses : elles ne trahissent pas un produit non développé.
  if (forme === "developpee") return !/\(/.test(s.replace(/(sqrt|exp|ln|log|cos|sin|tan)\([^()]*\)/g, ""));
  if (forme === "factorisee") return /\)\(|\)\^|\)\*\(|[a-z0-9]\(|\)\*?[a-z0-9]|\)²/i.test(s) && !/\)[+-][^()]*$/.test(s) && !/^[^()]*[+-]\(/.test(s.replace(/^-/, ""));
  return true;
};
const irreducible = text => { const m = clean(text).replace(/\s+/g, "").match(/^-?\(?(-?\d+)\)?\/\(?(-?\d+)\)?$/); return !m || gcd(Number(m[1]), Number(m[2])) === 1; };

/* Rend { etat: "juste" | "faux" | "presque" | "illisible", message }. « presque » laisse une nouvelle chance. */
function corrige(item, answer) {
  if (item.type === "choix") {
    const chosen = item.choix[Number(answer)];
    if (!chosen) return { etat: "illisible", message: "Choisis une réponse." };
    return { etat: chosen.ok ? "juste" : "faux", message: chosen.ok ? "" : chosen.note };
  }
  const text = String(answer ?? "").trim();
  if (!text) return { etat: "illisible", message: "Écris ta réponse." };
  if (text.length > 100) return { etat: "illisible", message: "Réponse trop longue." };
  try {
    if (item.type === "nombre") {
      const value = toNumber(text);
      const right = item.arrondi === undefined ? close(value, item.rep, 1e-7) : Math.abs(value - item.rep) <= 0.5 * 10 ** -item.arrondi + 1e-9;
      if (!right) {
        if (item.arrondi === undefined && Math.abs(value - item.rep) < 0.006 * Math.max(1, Math.abs(item.rep)) && !Number.isInteger(item.rep)) return { etat: "presque", message: "C’est une valeur approchée : donne la valeur exacte." };
        return { etat: "faux", message: item.pieges?.find(([v]) => close(v, value, 1e-6))?.[1] || "" };
      }
      if (item.simplifie && !irreducible(text)) return { etat: "presque", message: "Le résultat est juste, mais la fraction peut encore se simplifier." };
      return { etat: "juste", message: "" };
    }
    if (item.type === "liste") {
      if (/^(aucune?|vide|∅|pas de solution)/i.test(text)) return { etat: item.rep.length ? "faux" : "juste", message: "" };
      const values = splitList(text).map(part => toNumber(part.replace(/^[a-z]\s*=\s*/i, "")));
      const wanted = item.rep.slice();
      if (item.ordre) return { etat: values.length === wanted.length && values.every((v, i) => close(v, wanted[i], 1e-7)) ? "juste" : "faux", message: values.length !== wanted.length ? "J’attends " + wanted.length + " nombres, séparés par des points-virgules." : "" };
      const right = values.length && values.every(v => wanted.some(w => close(v, w, 1e-7))) && wanted.every(w => values.some(v => close(v, w, 1e-7)));
      if (!right && values.length && values.every(v => wanted.some(w => close(v, w, 1e-7)))) return { etat: "presque", message: "Oui, mais il manque une valeur." };
      return { etat: right ? "juste" : "faux", message: "" };
    }
    if (item.type === "complexe") {
      const [re, im] = toComplex(text);
      return { etat: close(re, item.rep[0], 1e-7) && close(im, item.rep[1], 1e-7) ? "juste" : "faux", message: "" };
    }
    const name = item.v || "x";
    const source = clean(text).replace(/^[a-zA-Z]'?\s*(\([a-z]\)|_\w)?\s*=\s*/, "").split(name.toUpperCase()).join(name);
    const user = compile(source, [name]), target = compile(item.rep, [name]);
    if (!sameFunction(user, target, name)) return { etat: "faux", message: "" };
    if (item.forme && !wellShaped(source, item.forme)) return { etat: "presque", message: item.forme === "developpee" ? "C’est égal, mais pas encore développé et réduit." : "C’est égal, mais ce n’est pas encore un produit de facteurs." };
    return { etat: "juste", message: "" };
  } catch (error) {
    return { etat: "illisible", message: String(error.message || "Je n’arrive pas à lire cette réponse.") };
  }
}

const api = { LEVELS, skills, skill, question, corrige, rng, choix, compile, outils: { gcd, reduce, F, dec, pm, par, sum, poly, val, fact, binom, factorial, matrix, vec, close, simpson, slope } };
root.MathEvoEntrainement = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
