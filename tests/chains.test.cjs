/* Structure « exercice type + chaîne », parcours Maths Expertes et contrôle indépendant de résultats. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { theme } = require("../theme-ui.js");

const root = path.resolve(__dirname, "..");
const context = {};
context.window = context;
vm.createContext(context);
for (const file of ["data.js", "curriculum.js", "course-revisions.js", "exercise-revisions.js", "content-extra.js", "automatismes.js", "levels-content.js", "exercise-families.js", "chains-core.js", "chains-expertes.js", "chains-prepa.js", "chains-lycee.js", "chains-suite.js", "chains-sup.js", "chains-proba.js", "chains-proba-spe.js", "chains-sup-plus.js", "chains-spe-plus.js", "chains-recurrence.js", "brevet-nombres.js", "brevet-fonctions.js", "brevet-geometrie.js", "problemes-3eme.js", "problemes-seconde-premiere.js", "problemes-terminale.js", "problemes-l1.js", "problemes-spe.js", "review-extra.js", "corrections.js"])
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
const { TOPICS, EXERCISES, CHAINS } = context;
const byId = id => EXERCISES.find(e => e.id === id);
const COMPLETE = Object.keys(CHAINS).filter(id => CHAINS[id].items.length >= 18);
const RANK = { "Facile": 0, "Intermédiaire": 1, "Avancé": 2 };

test("chaque thème a un exercice type corrigé et un entraînement", () => {
  for (const t of TOPICS) {
    const data = theme(t, EXERCISES, CHAINS);
    assert.ok(data && byId(data.type) && data.items.length >= 3, t.id);
    assert.ok(byId(data.type).solutionSteps.length >= 2, t.id + " : correction de l'exercice type");
    const sequence = [data.type, ...data.items];
    assert.equal(new Set(sequence).size, sequence.length, t.id + " : doublon");
    sequence.forEach(id => assert.equal(byId(id)?.topic, t.id, t.id + " : " + id));
  }
});

test("les chaînes complètes ont au moins vingt exercices, sans énoncé répété, du facile au difficile", () => {
  for (const id of COMPLETE) {
    const data = CHAINS[id];
    assert.ok(data.items.length >= 20, id + " : " + data.items.length);
    const items = data.items.map(byId);
    assert.equal(new Set(items.map(e => e.question)).size, items.length, id);
    const ranks = items.map(e => RANK[e.difficulty]);
    assert.deepEqual(ranks, ranks.slice().sort((a, b) => a - b), id + " : progression");
    assert.deepEqual([...new Set(ranks)], [0, 1, 2], id);
  }
});

test("formules équilibrées, chacune sur une seule ligne", () => {
  const texts = [];
  for (const e of EXERCISES.filter(e => e.frOnly)) texts.push([e.id, e.question], [e.id, e.check], ...e.solutionSteps.map(s => [e.id, s]));
  for (const t of TOPICS) {
    for (const s of t.lessonSections) texts.push([t.id, s.body]);
    for (const th of t.theorems) texts.push([t.id, th.statement], ...th.proof.split("\n\n").map(p => [t.id, p]));
    for (const x of [...t.properties, ...t.methods, ...t.commonErrors, ...(t.counterExamples || []), t.example, ...t.definitions.map(d => d[1])]) texts.push([t.id, x]);
  }
  for (const [id, text] of texts) {
    assert.ok(typeof text === "string" && text.length, id);
    assert.equal((text.match(/\$/g) || []).length % 2, 0, id + " : " + text);
    assert.ok(!text.split("$").some((part, i) => i % 2 === 1 && part.includes("\n")) && !/undefined|NaN|\[object/.test(text), id + " : " + text);
    const braces = text.replace(/\\[{}]/g, "");
    assert.equal(braces.split("{").length, braces.split("}").length, id + " : accolades " + text);
  }
});

test("Maths Expertes est séparé du parcours général de Terminale", () => {
  const level = e => { const t = TOPICS.find(t => t.id === e.topic); const raw = e.level || t.level; return raw === "Lycée" ? "Terminale" : raw; };
  const general = EXERCISES.filter(e => level(e) === "Terminale");
  for (const e of general) {
    assert.ok(!["term-complex", "complex", "exp-arithmetic", "exp-graphs"].includes(e.topic), e.id);
    assert.ok(!/\\mathbb\s*C|complexe|\[\d+\]|PGCD|\\equiv/.test(e.question), e.id + " : " + e.question);
  }
  assert.ok(general.length >= 100);
  // Les exercices déplacés sont toujours là, avec leur correction.
  for (const id of ["term-ex-7", "term-ex-8", "term-ex-16", "x-term-complex-4", "m4-71", "m4-72", "m4-73", "adv-complex-somme", "adv-trig-equation", "x-complex-5", "x-complex-6"]) {
    assert.equal(level(byId(id)), "Maths Expertes", id);
    assert.ok(byId(id).solutionSteps.length, id);
  }
  assert.deepEqual([...TOPICS.filter(t => t.level === "Maths Expertes").map(t => t.id)].sort(), ["complex", "exp-arithmetic", "exp-graphs", "term-complex"]);
});

/* Résultats recalculés sans reprendre le raisonnement des corrections. */
const near = (a, b, tolerance = 1e-5) => Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const mod = (a, n) => ((a % n) + n) % n;
const power = (a, k, n) => range(1, k).reduce(r => r * a % n, 1);
const integral = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const d = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const dd = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const ode = (residual, points = [0.3, 0.7, 1.1]) => points.every(x => Math.abs(residual(x)) < 1e-4);
const { exp, log, sin, cos, sqrt, PI, E, abs } = Math;

test("arithmétique", () => {
  assert.equal(gcd(252, 198), 18);
  for (const k of range(-3, 3)) assert.equal(252 * (8 + 11 * k) + 198 * (-10 - 14 * k), 36);
  assert.deepEqual([Math.floor(2025 / 37), 2025 % 37, Math.floor(-2025 / 37), mod(-2025, 37)], [54, 27, -55, 10]);
  assert.deepEqual(range(-200, 200).filter(n => n !== -2 && (n + 9) % (n + 2) === 0), [-9, -3, -1, 5]);
  assert.equal(power(2, 100, 7), 2);
  assert.equal(power(7, 2026, 10), 9);
  assert.deepEqual([gcd(1071, 462), 1071 * 462 / 21], [21, 23562]);
  assert.equal(13 * 17, 221);
  assert.deepEqual(range(0, 7).filter(x => x * x % 8 === 1), [1, 3, 5, 7]);
  assert.deepEqual(range(0, 9).filter(x => mod(6 * x - 4, 10) === 0), [4, 9]);
  assert.equal(17 * 38 % 43, 1);
  assert.equal(range(1, 2520).filter(k => 2520 % k === 0).length, 48);
  assert.deepEqual(range(0, 34).filter(x => x % 5 === 2 && x % 7 === 3), [17]);
  assert.equal(power(3, 1000, 13), 3);
  assert.deepEqual(range(1, 30).flatMap(x => range(0, 30).filter(y => x * x - y * y === 45).map(y => [x, y])), [[7, 2], [9, 6], [23, 22]]);
  assert.deepEqual([power(4, 3, 33), power(31, 7, 33)], [31, 4]);
});

test("nombres complexes et matrices", () => {
  const mul = ([a, b], [c, e]) => [a * c - b * e, a * e + b * c];
  const pow = (z, n) => range(1, n).reduce(r => mul(r, z), [1, 0]);
  const same = (z, w) => near(z[0], w[0]) && near(z[1], w[1]);
  assert.ok(same(pow([sqrt(3), 1], 6), [-64, 0]));
  assert.ok(same(mul([1, 1], [1, -2]), [3, -1]));
  assert.ok(same(pow([1, 1], 4), [-4, 0]));
  const c = cos(2 * PI / 5);
  assert.ok(near(c, (sqrt(5) - 1) / 4));
  for (const t of [0.4, 1.9]) assert.ok(near(cos(3 * t), 4 * cos(t) ** 3 - 3 * cos(t)));
  const P = z => { const z2 = mul(z, z), z3 = mul(z2, z); return [z3[0] - 4 * z2[0] + 6 * z[0] - 4, z3[1] - 4 * z2[1] + 6 * z[1]]; };
  for (const z of [[2, 0], [1, 1], [1, -1]]) assert.ok(same(P(z), [0, 0]));
  const product = (A, B) => A.map(row => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
  assert.deepEqual(product([[1, 2], [0, 1]], [[1, 0], [3, 1]]), [[7, 2], [3, 1]]);
  assert.deepEqual(product([[0, 1, 1], [1, 0, 1], [1, 1, 0]], [[0, 1, 1], [1, 0, 1], [1, 1, 0]]), [[2, 1, 1], [1, 2, 1], [1, 1, 2]]);
  assert.ok(near(0.75 * 0.9 + 0.25 * 0.3, 0.75));
});

test("équations et systèmes différentiels", () => {
  const first = (y, p, q) => ode(x => d(y, x) + p(x) * y(x) - q(x));
  assert.ok(first(x => (1 + x * x) * exp(-x * x), x => 2 * x, x => 2 * x * exp(-x * x)));
  assert.ok(first(x => x - 1 + exp(-x), () => 1, x => x));
  assert.ok(first(x => (cos(x) + sin(x)) / 2, () => 1, cos));
  assert.ok(first(x => (sin(x) + 2) / x, x => 1 / x, x => cos(x) / x));
  assert.ok(first(x => (x + 3) / (1 + x * x), x => 2 * x / (1 + x * x), x => 1 / (1 + x * x)));
  assert.ok(first(x => exp(2 * x) - 1 + 4 * exp(x), () => -1, x => exp(2 * x) + 1));
  const second = (y, a, b, f) => ode(x => dd(y, x) + a * d(y, x) + b * y(x) - f(x));
  assert.ok(second(x => cos(2 * x) + sin(2 * x), 0, 4, () => 0));
  assert.ok(second(x => x * exp(x), -2, 1, () => 0));
  assert.ok(second(x => exp(-x) * (cos(2 * x) + sin(2 * x)), 2, 5, () => 0));
  assert.ok(second(x => -x * exp(x), -3, 2, exp));
  assert.ok(second(x => x / 2 * sin(x), 0, 1, cos));
  assert.ok(second(x => cos(x) * log(cos(x)) + x * sin(x), 0, 1, x => 1 / cos(x)));
  assert.ok(ode(x => x * x * dd(y => y * (2 + 3 * log(y)), x) - x * d(y => y * (2 + 3 * log(y)), x) + x * (2 + 3 * log(x))));
  assert.ok(ode(x => x * dd(exp, x) - (x + 1) * d(exp, x) + exp(x)));
  const gauss = x => exp(x * x / 2);
  assert.ok(ode(x => dd(gauss, x) - x * d(gauss, x) - gauss(x)));
  const system = (x, y, A) => ode(t => abs(d(x, t) - A[0][0] * x(t) - A[0][1] * y(t)) + abs(d(y, t) - A[1][0] * x(t) - A[1][1] * y(t)));
  assert.ok(system(t => exp(3 * t) + exp(-t), t => exp(3 * t) - exp(-t), [[1, 2], [2, 1]]));
  assert.ok(system(t => exp(2 * t) - exp(t), t => exp(2 * t), [[1, 1], [0, 2]]));
  assert.ok(system(t => exp(t) * cos(2 * t), t => exp(t) * sin(2 * t), [[1, -2], [2, 1]]));
  const T = t => 20 + 70 * exp(-log(2) / 10 * t);
  assert.ok(near(T(10), 55) && near(T(20), 37.5));
});

test("logarithme, intégrales et limites", () => {
  assert.ok(near(log(8) + log(0.5), 2 * log(2)));
  assert.ok(near(log(4) + log(1), log(4)));
  assert.ok(0.8 ** 21 < 0.01 && 0.8 ** 20 >= 0.01);
  assert.ok(1.03 ** 24 >= 2 && 1.03 ** 23 < 2);
  assert.ok(near(log(E * E) / (E * E) ** 1, 2 / (E * E)));
  assert.ok(near(log(sqrt(E)) / E, 1 / (2 * E)));
  assert.ok(near(integral(x => x * exp(x), 0, 1), 1));
  assert.ok(near(integral(x => 2 * x / (x * x + 1), 0, 1), log(2)));
  assert.ok(near(integral(x => x / (x * x + 1) ** 2, 0, 1), 1 / 4));
  assert.ok(near(integral(x => x * x + 1, 0, 2), 14 / 3));
  assert.ok(near(integral(log, 1, E), 1));
  assert.ok(near(integral(x => abs(x ** 3), -1, 1), 1 / 2));
  assert.ok(near(integral(x => x * sin(x), 0, PI), PI));
  assert.ok(near(integral(x => x / (1 + x), 0, 1), 1 - log(2)));
  assert.ok(near(integral(x => x * x * exp(x), 0, 1), E - 2));
  assert.ok(near(integral(x => exp(x) - x - 1, 0, 1), E - 5 / 2));
  assert.ok(near(sqrt(1e10 + 1e5) - 1e5, 0.5, 1e-4));
});

test("algèbre du lycée et dénombrement", () => {
  for (const x of [-4, -2 / 3]) assert.ok(near((2 * x + 3) ** 2 - (x - 1) ** 2, 0, 1e-9));
  for (const x of [0.5, 2.3]) {
    assert.ok(near((x + 1) * (x - 2) + (x + 1) * (3 * x + 5), (x + 1) * (4 * x + 3)));
    assert.ok(near((2 * x - 1) ** 2 - 16, (2 * x - 5) * (2 * x + 3)));
    assert.ok(near(2 * x * x - 8 * x + 6, 2 * (x - 2) ** 2 - 2));
  }
  for (const n of range(0, 6)) assert.equal(n * (n + 1) * (n + 2) * (n + 3) + 1, (n * n + 3 * n + 1) ** 2);
  assert.ok(near(sqrt(50) + sqrt(18), 8 * sqrt(2)));
  for (const x of [-3, -2, 2, 3]) assert.equal(x ** 4 - 13 * x ** 2 + 36, 0);
  assert.equal(9 - sqrt(9) - 6, 0);
  assert.equal(range(0, 9999).filter(n => String(n).padStart(4, "0").includes("7")).length, 3439);
  assert.deepEqual([3 + 3, 3 * 3], [6, 9]);
  assert.equal((3 - 2) ** 2 + (3 - 3) ** 2 <= 16, true);
  assert.equal(1 + 1 - 2, 0);
});

test("Terminale : suites et fonctions", () => {
  const iterate = (f, u0, n) => range(1, n).reduce(u => f(u), u0);
  for (const n of range(0, 12)) {
    assert.ok(near(iterate(u => u / 2 + 2, 5, n), 4 + 0.5 ** n));
    assert.ok(near(iterate(u => u / (1 + u), 1, n), 1 / (n + 1)));
  }
  assert.deepEqual(range(1, 3).map(n => iterate(u => 3 * u - 1, 2, n)), [5, 14, 41]);
  assert.ok(near(iterate(u => sqrt(u + 2), 0, 40), 2));
  for (const n of range(1, 9)) {
    assert.equal(range(1, n).reduce((s, k) => s + 2 * k - 1, 0), n * n);
    assert.ok(near(range(1, n).reduce((s, k) => s + 1 / (k * (k + 1)), 0), 1 - 1 / (n + 1)));
  }
  assert.ok(3 * 1.2 ** 20 >= 100 && 3 * 1.2 ** 19 < 100);
  assert.ok(near(1500 * 1.04 ** 2, 1622.4));
  const slopes = [
    [x => x ** 3 - 3 * x * x + 2, x => 3 * x * (x - 2)], [x => (2 * x - 1) / (x + 3), x => 7 / (x + 3) ** 2],
    [x => (3 * x - 2) ** 5, x => 15 * (3 * x - 2) ** 4], [x => exp(x * x - x), x => (2 * x - 1) * exp(x * x - x)],
    [x => sqrt(x * x + 1), x => x / sqrt(x * x + 1)], [x => (x - 1) * exp(x), x => x * exp(x)],
    [x => exp(x) / x, x => exp(x) * (x - 1) / (x * x)], [x => x * (12 - 2 * x) ** 2, x => (12 - 2 * x) * (12 - 6 * x)],
    [x => x / (x * x + 1), x => (1 - x * x) / (x * x + 1) ** 2]
  ];
  slopes.forEach(([f, df], i) => [0.4, 1.3, 2.2].forEach(x => assert.ok(near(d(f, x), df(x), 1e-4), "dérivée " + i)));
  for (const x of [-1, 0.5, 3]) assert.ok(near(x ** 3 - 3 * x * x + 2 - (-3 * x + 3), (x - 1) ** 3));
  const g = x => x ** 3 - 3 * x - 1;
  assert.equal(range(-300, 299).filter(k => g(k / 100) * g((k + 1) / 100) < 0).length, 3);
});

test("Terminale : probabilités", () => {
  const choose = (n, k) => range(1, k).reduce((r, i) => r * (n - k + i) / i, 1);
  const law = (n, p, k) => choose(n, k) * p ** k * (1 - p) ** (n - k);
  assert.ok(near(0.02 * 0.95 + 0.98 * 0.1, 0.117) && near(0.019 / 0.117, 19 / 117));
  assert.ok(abs(1 - 0.883 ** 10 - 0.712) < 5e-4);
  assert.ok(1 - 0.9 ** 29 >= 0.95 && 1 - 0.9 ** 28 < 0.95);
  assert.ok(abs(law(10, 0.1, 0) + law(10, 0.1, 1) - 0.736) < 5e-4);
  assert.ok(near(4 / 10 * 3 / 9, 2 / 15) && near(4 / 10 * 3 / 9 + 6 / 10 * 4 / 9, 2 / 5));
  assert.ok(near(0.4 * 0.05 / 0.032, 0.625));
  assert.ok(near(1 - 0.8 ** 3, 0.488));
  const values = range(0, 10).map(k => law(10, 0.3, k));
  assert.equal(values.indexOf(Math.max(...values)), 3);
  assert.equal(range(1, 6).flatMap(a => range(1, 6).filter(b => a + b === 7)).length, 6);
  assert.ok(near(2 * 0.3 + 5 * 0.2, 1.6) && near(20 * 0.3 * 0.7, 4.2));
});

test("Terminale : géométrie dans l'espace", () => {
  const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const minus = (a, b) => a.map((x, i) => x - b[i]);
  const norm = u => sqrt(dot(u, u));
  const A = [1, 0, 0], B = [0, 2, 0], C = [0, 0, 3], n = [6, 3, 2];
  assert.deepEqual([dot(n, minus(B, A)), dot(n, minus(C, A))], [0, 0]);
  const H = [36 / 49, 18 / 49, 12 / 49];
  assert.ok(near(dot(n, H), 6) && near(norm(H), 6 / 7));
  assert.equal(norm([2, -3, 6]), 7);
  assert.equal(3 * 1 - 0 + 2 * 1 - 5, 0);
  assert.ok(near(dot([1, 1, 0], [0, 1, 1]) / 2, 0.5));
  assert.deepEqual([1 + 1, 2 - 1, 1], [2, 1, 1 + 2 * 0]);
  assert.equal(dot([1, 1, -1], [1, 2, 3]), 0);
  for (const t of [-2, 0, 5]) { assert.equal(t + 1 + (2 - t), 3); assert.equal(t - 1 + (2 - t), 1); }
  assert.equal(dot(minus([3, 1, 2], [2, 2, 2]), [1, 1, 1]), 0);
  const K = [1 / 3, 7 / 3, 7 / 3];
  assert.ok(near(dot([2, -1, 2], K), 3) && near(norm(minus([1, 2, 3], K)), 1));
  assert.deepEqual([dot([-1, 1, 0], [1, 1, 1]), dot([-1, 0, 1], [1, 1, 1])], [0, 0]);
});

test("Terminale : convexité, variables aléatoires et coplanarité", () => {
  for (const x of [-2.5, -0.5, 0.5, 3]) {
    assert.ok(near(dd(y => y ** 4 - 6 * y * y, x), 12 * (x - 1) * (x + 1), 1e-3));
    assert.ok(near(dd(y => y * exp(-y), x), (x - 2) * exp(-x), 1e-3));
    assert.ok(exp(x / 2) <= (exp(x) + 1) / 2);
  }
  assert.deepEqual([1 - 6, 3 * 4 - 0], [-5, 12]);
  for (const x of [-0.9, 0.3, 2]) assert.ok((1 + x) ** 5 >= 1 + 5 * x);
  for (const n of range(1, 60)) assert.ok(range(1, n).reduce((s, k) => s + 1 / sqrt(k), 0) >= sqrt(n) - 1e-9);
  const sums = range(1, 6).flatMap(a => range(1, 6).map(b => a + b));
  const mean = sums.reduce((a, b) => a + b, 0) / 36;
  assert.ok(near(mean, 7) && near(sums.reduce((s, v) => s + (v - mean) ** 2, 0) / 36, 35 / 6));
  assert.ok(near(25 / 10 ** 2, 0.25) && near(sqrt(4 / 100), 0.2));
  assert.ok(0.25 / (2000 * 0.05 ** 2) <= 0.05 + 1e-12 && 0.25 / (1999 * 0.05 ** 2) > 0.05);
  const det = ([a, b, c]) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  assert.equal(det([[1, 0, 1], [0, 1, 1], [2, 3, 5]]), 0);
  assert.notEqual(det([[1, 1, 0], [0, 1, 1], [1, 0, 1]]), 0);
  assert.equal(det([[1, 1, 0], [0, 1, 1], [2, 3, 1]]), 0);
});

test("les exercices ajoutés à une chaîne ne renumérotent pas les anciens", () => {
  for (const id of ["term-sequences", "term-functions", "term-probability", "term-vectors"]) {
    assert.equal(CHAINS[id].type, "c-" + id + "-0");
    assert.ok(CHAINS[id].items.includes("c-" + id + "-3") && CHAINS[id].items.includes("c-" + id + "-n1"), id);
    assert.ok(CHAINS[id].items.length >= 23, id);
  }
});

test("Terminale : équations différentielles", () => {
  const solves = (y, rhs) => [0.2, 0.9, 1.6].every(x => near(d(y, x), rhs(x, y(x)), 1e-4));
  assert.ok(solves(x => x * x + 3 * x + 1, x => 2 * x + 3));
  assert.ok(solves(x => 3 * exp(2 * x) + 2, (x, y) => 2 * y - 4));
  assert.ok(solves(x => 6 * exp(x / 3) - 6, (x, y) => (y + 6) / 3));
  assert.ok(solves(x => 3 * exp((x - 2) / 2), (x, y) => y / 2));
  assert.ok(solves(x => exp(x) - x - 1, (x, y) => y + x));
  assert.ok(solves(x => (x + 4) * exp(-2 * x), (x, y) => -2 * y + exp(-2 * x)));
  assert.ok(solves(x => 20 + 60 * exp(-0.1 * x), (x, y) => -0.1 * (y - 20)));
  assert.ok(near(2 * exp(log(3)), 6));
  assert.ok(20 + 60 * exp(-0.1 * 13.9) < 35 && 20 + 60 * exp(-0.1 * 13.8) > 35);
  assert.ok(abs(log(2) / 0.03 - 23.1) < 0.05);
});

test("Terminale : dénombrement", () => {
  const choose = (n, k) => range(1, k).reduce((r, i) => r * (n - k + i) / i, 1);
  assert.deepEqual([26 ** 3, 7 * 6, choose(7, 3), 10 * 9 * 8], [17576, 42, 35, 720]);
  assert.equal(choose(6, 3) * choose(5, 2), 200);
  assert.equal(choose(4, 2) * choose(28, 3), 19656);
  assert.equal(choose(32, 5) - choose(28, 5), 103096);
  for (const x of [-1, 0.5, 3]) assert.ok(near((x + 2) ** 4, x ** 4 + 8 * x ** 3 + 24 * x * x + 32 * x + 16));
  assert.equal(choose(10, 2), 45);
  assert.equal(choose(6, 3) * 2 ** 3, 160);
  for (const n of range(1, 8)) {
    for (const k of range(1, n)) assert.equal(k * choose(n, k), n * choose(n - 1, k - 1));
    assert.equal(range(0, n).reduce((sum, k) => sum + (-1) ** k * choose(n, k), 0), 0);
  }
  const paths = (x, y) => x === 0 || y === 0 ? 1 : paths(x - 1, y) + paths(x, y - 1);
  assert.equal(paths(4, 3), 35);
});

test("Terminale : limites", () => {
  assert.ok(abs((2 * 1e12 + 3) / (1e18 + 1)) < 1e-5);
  assert.ok(near((2.000001 ** 2 - 4) / 0.000001, 4, 1e-5));
  assert.ok(near(sqrt(4 + 1e-8), 2));
  assert.equal((3 / 2) * 2 + 1, 4);
  assert.ok(near((exp(1e-6) - 1) / 1e-6, 1, 1e-5));
  assert.ok(sqrt(1e10 + 1) - sqrt(1e10) < 1e-4);
  assert.ok(cos(0) - 0 > 0 && cos(1) - 1 < 0);
});

test("lot 1 : polynômes, trigonométrie, probabilités, complexes et graphes", () => {
  for (const x of [-1, 0.5, 2]) assert.ok(near(2 * x ** 3 - 3 * x * x - 3 * x + 2, 0, 1e-9));
  for (const x of [-3, 1.7]) assert.ok(near(x ** 3 + 2 * x * x - 5 * x - 6, (x - 2) * (x + 1) * (x + 3)));
  for (const x of [-2, 1]) assert.equal(x ** 3 - 3 * x + 2, 0);
  assert.equal(2 ** 3 - 2 ** 2 - 4, 0);
  for (const x of [PI / 2, 7 * PI / 6, 11 * PI / 6]) assert.ok(abs(2 * sin(x) ** 2 - sin(x) - 1) < 1e-9);
  assert.ok(near(cos(2 * PI / 3), -0.5) && near(sin(2 * PI / 3), sqrt(3) / 2));
  assert.ok(near(sin(PI / 4) + cos(PI / 4), sqrt(2)));
  assert.ok(near(5 / 8 * 4 / 7, 5 / 14) && near(5 / 8 * 3 / 7 + 3 / 8 * 5 / 7, 15 / 28));
  assert.ok(near(1 - (5 / 6) ** 4, 671 / 1296) && near((1 / 6) / (1 - 25 / 36), 6 / 11));
  assert.ok(near(0.7 * 0.9 + 0.3 * 0.98, 0.924) && near(210 / 343, 30 / 49));
  assert.ok(2 ** 7 >= 100 && 2 ** 6 < 100);
  assert.ok(near(2 ** 12 * cos(12 * PI / 6), 4096));
  assert.ok(near(Math.hypot(1 + cos(PI / 3), sin(PI / 3)), sqrt(3)));
  const product = (A, B) => A.map(row => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
  const line = [[0, 1, 0], [1, 0, 1], [0, 1, 0]];
  assert.deepEqual(product(product(line, line), line), [[0, 2, 0], [2, 0, 2], [0, 2, 0]]);
  const P = [[0.5, 0.5], [0.2, 0.8]], two = product(product([[1, 0]], P), P)[0];
  assert.ok(near(two[0], 0.35) && near(two[1], 0.65));
  assert.ok(near(2 / 7 * 0.5 + 5 / 7 * 0.2, 2 / 7));
  let M = [[2, 1], [0, 1]];
  for (let n = 2; n <= 6; n++) { M = product(M, [[2, 1], [0, 1]]); assert.deepEqual(M, [[2 ** n, 2 ** n - 1], [0, 1]]); }
});

test("lot 2 : Seconde", () => {
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  assert.ok(near(dist([1, 1], [5, 3]), dist([5, 3], [3, 7])) && near(dist([1, 1], [3, 7]) ** 2, 40) && near(dist([5, 3], [-1, 5]) ** 2, 40));
  assert.deepEqual([(2 * -4 - 1) ** 2 - (-4 - 3) ** 2, 12 - 3 * 4], [32, 0]);
  assert.ok(near((-4 - 3) ** 2, (2 * -4 + 1) ** 2) && near((2 / 3 - 3) ** 2, (4 / 3 + 1) ** 2));
  assert.equal(20 + 0.5 * 50, 0.9 * 50);
  assert.deepEqual([dist([1, 1], [4, 5]), dist([1, 1], [-2, -3])], [5, 5]);
  const notes = [...Array(3).fill(8), ...Array(5).fill(10), ...Array(8).fill(12), ...Array(4).fill(14)];
  assert.ok(near(notes.reduce((a, b) => a + b) / notes.length, 11.3));
  assert.deepEqual([notes[9], notes[10], notes.filter(n => n >= 12).length], [12, 12, 12]);
  assert.ok(near((36 + 30) / 5, 13.2) && near(120 / 3, 40) && 12 * 5 - 11 * 4 === 16);
  assert.equal(range(1, 6).flatMap(a => range(1, 6).filter(b => a + b === 7)).length, 6);
  assert.equal(range(1, 3).flatMap(a => range(1, 3).filter(b => a + b > 4)).length, 3);
  assert.ok(near(27 / 99, 3 / 11) && 2 ** 3 * 9 * 5 === 360 && gcd(84, 126) === 42);
});

test("lot 3 : Première", () => {
  assert.ok(near(10 + 17 - 14, 4 + 9) && near(Math.acos(7 / sqrt(170)) * 180 / PI, 57.5, 1e-3));
  let u = 1000;
  for (let n = 1; n <= 8; n++) { u = 1.05 * u + 50; assert.ok(near(u, 2000 * 1.05 ** n - 1000)); }
  assert.ok(near(1 + 1 / 2 + 1 / 4 + 1 / 8 + 1 / 16 + 1 / 32, 63 / 32) && near(2000 * 0.9 ** 3, 1458));
  assert.equal(range(0, 10).reduce((s, n) => s + 3 + 2 * n, 0), 143);
  const f = x => (x * x + 3) / (x + 1);
  for (const x of [0, 1.5, 3]) assert.ok(near(d(f, x), (x - 1) * (x + 3) / (x + 1) ** 2, 1e-4));
  assert.ok(near(2 / sqrt(3) * (4 - 4 / 3), 16 / (3 * sqrt(3))));
  for (const x of [-1, 0.4, 2]) assert.ok(near(d(t => (2 - t) * exp(t), x), (1 - x) * exp(x), 1e-4));
  for (const x of [0, 1]) assert.ok(abs(exp(2 * x) - (E + 1) * exp(x) + E) < 1e-9);
  assert.ok(near(0.3 / 0.4, 0.75) && near(0.006 / 0.017, 6 / 17) && near(0.009 / 0.108, 1 / 12));
  for (const [x, y] of [[1, 2], [2, 1]]) assert.deepEqual([x + y, x * x + y * y], [3, 5]);
  assert.ok(near(3 * 6 / 5 + 4 * 8 / 5, 10) && near(Math.hypot(6 / 5, 8 / 5), 2));
  for (const p of [[0, 0], [4, 0], [0, 6]]) assert.ok(near(Math.hypot(p[0] - 2, p[1] - 3), sqrt(13)));
});

test("lot 4 : analyse de L1", () => {
  const factorial = n => range(1, n).reduce((a, b) => a * b, 1);
  const u = n => range(0, n).reduce((s, k) => s + 1 / factorial(k), 0), v = n => u(n) + 1 / (n * factorial(n));
  for (const n of range(1, 7)) assert.ok(u(n + 1) > u(n) && v(n + 1) < v(n));
  assert.ok(near(integral(Math.atan, 0, 1), PI / 4 - log(2) / 2));
  assert.ok(near(integral(x => abs(x), -1, 2), 5 / 2, 1e-4));
  assert.ok(near(integral(x => sqrt(1 - x * x), 0, 1, 200000), PI / 4, 1e-4));
  assert.ok(near(integral(x => x / sqrt(1 + x * x), 0, 1), sqrt(2) - 1));
  assert.ok(near(integral(x => x * log(x), 1, E), (E * E + 1) / 4));
  assert.ok(near(integral(x => 1 / ((x + 1) * (x + 2)), 0, 1), log(4 / 3)));
  assert.ok(near(integral(x => sin(x) ** 2, 0, PI), PI / 2));
  assert.ok(near(range(1, 4000).reduce((s, n) => s + 1 / (n * (n + 2)), 0), 3 / 4, 1e-3));
  const rest = n => PI * PI / 6 - range(1, n).reduce((s, k) => s + 1 / (k * k), 0);
  for (const n of [1, 5, 40]) assert.ok(rest(n) >= 1 / (n + 1) && rest(n) <= 1 / n);
  const t = 0.05;
  assert.ok(abs((log(1 + 1e-4) - sin(1e-4)) / 1e-8 + 0.5) < 1e-3);
  assert.ok(abs(Math.tan(t) - t - t ** 3 / 3) < 1e-6 && abs(log(cos(t)) + t * t / 2 + t ** 4 / 12) < 1e-8);
  assert.ok(abs(exp(t) * cos(t) - 1 - t) < 1e-4);
  assert.ok(abs(Math.atan(t) - t + t ** 3 / 3 - t ** 5 / 5) < 1e-9);
  assert.ok(abs(sqrt(1e6 + 1e3 + 1) - 1000 - 0.5 - 3 / 8000) < 1e-5);
  assert.ok(near(Math.pow(sin(0.01) / 0.01, 1e4), exp(-1 / 6), 1e-4));
  assert.ok(near(d(x => Math.pow(x, x), 1.7), (log(1.7) + 1) * Math.pow(1.7, 1.7), 1e-4));
});

test("lot 5 : algèbre de L1", () => {
  const product = (A, B) => A.map(row => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
  const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const A = [[1, 1, 0], [0, 1, 1], [1, 0, 1]];
  assert.equal(det3(A), 2);
  assert.deepEqual(product(A, [[1, -1, 1], [1, 1, -1], [-1, 1, 1]]), [[2, 0, 0], [0, 2, 0], [0, 0, 2]]);
  assert.equal(det3([[2, 0, 1], [1, 3, 0], [0, 1, 1]]), 7);
  assert.equal(det3([[1, 2, 4], [1, 5, 25], [1, 7, 49]]), (5 - 2) * (7 - 2) * (7 - 5));
  let M = [[4, 1], [2, 3]];
  for (let n = 1; n <= 5; n++) {
    const a = 2 ** n, b = 5 ** n;
    assert.deepEqual(M, [[(a + 2 * b) / 3, (b - a) / 3], [(2 * b - 2 * a) / 3, (2 * a + b) / 3]]);
    M = product(M, [[4, 1], [2, 3]]);
  }
  const fib = [0, 1];
  for (let n = 2; n < 15; n++) fib.push(fib[n - 1] + fib[n - 2]);
  fib.forEach((v, n) => assert.ok(near((((1 + sqrt(5)) / 2) ** n - ((1 - sqrt(5)) / 2) ** n) / sqrt(5), v)));
  for (const x of [-2, 0.5, 3]) assert.ok(near(x ** 4 + 4, (x * x - 2 * x + 2) * (x * x + 2 * x + 2)));
  for (const n of range(1, 8)) for (const x of [1, 2]) assert.equal(x ** n, (2 ** n - 1) * x + 2 - 2 ** n);
  assert.deepEqual([1 + 1 + 1, 1 + 2 + 3, 2 - 1 + 1], [3, 6, 2]);
  for (const [x, y] of [[1, 2], [2, 3], [3, 6]]) assert.equal(x * x - 2 * x + 3, y);
  for (const t of [-1, 0, 4]) assert.deepEqual([t + (1 - t), (1 - t) + (1 + t), (1 + t) + (2 - t), (2 - t) + t], [1, 2, 3, 2]);
  assert.deepEqual([1 - 3, 2 - 3, 6 - 3], [-2, -1, 3]);
  assert.deepEqual(product([[1, 2], [3, 5]], [[-5, 2], [3, -1]]), [[1, 0], [0, 1]]);
});

test("lot 6 : Prépa Spé", () => {
  const product = (A, B) => A.map(row => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
  const J = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
  assert.deepEqual(product(J, J), J.map((row, i) => row.map((v, j) => v + (i === j ? 2 : 0))));
  assert.deepEqual(product([[2, 1], [1, 2]], [[2, 1], [1, 2]]), [[5, 4], [4, 5]]);
  for (const n of range(0, 8)) assert.equal(3 ** (n + 2) - 2 ** (n + 2), 5 * (3 ** (n + 1) - 2 ** (n + 1)) - 6 * (3 ** n - 2 ** n));
  assert.deepEqual([2 * 2 - 1 - 3, 2 - 2, 4 - 2 + 1 - 6], [0, 0, -3]);
  assert.deepEqual(range(0, 11).filter(k => 3 * k % 12 === 0), [0, 4, 8]);
  assert.deepEqual(range(0, 5).filter(x => 4 * x % 6 === 2), [2, 5]);
  assert.deepEqual([3, 9, 27, 81].map(v => v % 10), [3, 9, 7, 1]);
  assert.ok(near(range(1, 60).reduce((s, n) => s + n * n / 2 ** n, 0), 6));
  assert.ok(near(range(0, 40).reduce((s, n) => s + (2 ** (n + 1) - 1) * 0.2 ** n, 0), 1 / (0.8 * 0.6)));
  assert.ok(near(range(1, 60).reduce((s, n) => s + 0.5 ** (n - 1) / n, 0), -log(0.5) / 0.5));
  assert.ok(near(integral(x => 7 * x * (1 - x * x) ** 7, 0, 1), 7 / 16));
  assert.ok(near(integral(t => t ** 4 * exp(-t), 0, 60), 24));
  assert.ok(near(integral(t => log(t) / (t * t), 1, 4000, 400000), 1, 1e-2));
  assert.ok(near(integral(t => 1 / ((1 + t) * (2 + t)), 0, 100000, 400000), log(2), 1e-3));
  const F = x => integral(t => exp(-t * t) * cos(x * t), 0, 8);
  assert.ok(near(d(F, 1.3), -1.3 / 2 * F(1.3), 1e-4));
  assert.ok(near(d(x => integral(t => exp(-x * t) * (t ? sin(t) / t : 1), 0, 60), 1.5), -1 / (1 + 1.5 ** 2), 1e-4));
  assert.ok(near(Math.hypot(1, 1) ** 2, 2));
});

test("les 53 thèmes ont chacun une chaîne d'au moins vingt exercices", () => {
  for (const topic of TOPICS) assert.ok(CHAINS[topic.id]?.items.length >= 20, topic.id + " : " + CHAINS[topic.id]?.items.length);
});

test("aucune notation brute dans les titres et les indices", () => {
  for (const e of EXERCISES.filter(e => e.frOnly)) for (const text of [e.title, ...e.hints]) {
    const plain = text.split("$").filter((_, i) => i % 2 === 0).join(" ");
    assert.ok(!/\^\{|_\{|\\[a-zA-Z]+/.test(plain), e.id + " : " + text);
  }
});

test("les cours de prépa sont approfondis, sans titre répété", () => {
  const ids = ["derivative", "integrals", "series", "taylor", "compactness", "vector-spaces", "basis", "linear-maps", "matrices", "eigenvalues", "polynomials", "linear-systems", "euclidean", "multivariable", "spe-reduction", "spe-symmetric", "spe-groups", "spe-function-series", "spe-power-series", "spe-integrals"];
  for (const id of ids) {
    const topic = TOPICS.find(t => t.id === id);
    assert.ok(topic.lessonSections.length >= 8 && topic.theorems.length >= 3, id + " : " + topic.lessonSections.length + " sections, " + topic.theorems.length + " théorèmes");
    for (const titles of [topic.lessonSections.map(s => s.title), topic.theorems.map(x => x.title)]) assert.equal(new Set(titles).size, titles.length, id + " : " + titles.join(" / "));
  }
});

test("cours : résultats numériques des exemples travaillés", () => {
  const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const [a, b] = [5, 2];
  assert.equal(det3([[a, b, b], [b, a, b], [b, b, a]]), (a + 2 * b) * (a - b) ** 2);
  const wallis = n => integral(x => sin(x) ** n, 0, PI / 2);
  for (const n of range(0, 5)) assert.ok(near((n + 2) * wallis(n + 2), (n + 1) * wallis(n)));
  for (const x of [-2, 0.5, 3]) assert.ok(near(x ** 6 - 1, (x - 1) * (x + 1) * (x * x - x + 1) * (x * x + x + 1)));
  for (const t of [-1, 0, 2]) assert.deepEqual([t + (1 - 2 * t) + t, t + 2 * (1 - 2 * t) + 3 * t, t + 3 * (1 - 2 * t) + 5 * t], [1, 2, 3]);
  assert.ok(near((-1) ** 2 - -1, 2) && near(0.25 - 0.5, -0.25));
});

test("les cours de Seconde et de Première sont étoffés, sans titre répété ni notion d'un niveau supérieur", () => {
  const topics = TOPICS.filter(t => ["Seconde", "Première"].includes(t.level));
  assert.equal(topics.length, 13);
  for (const topic of topics) {
    assert.ok(topic.lessonSections.length >= 7 && topic.theorems.length >= 3, topic.id);
    for (const titles of [topic.lessonSections.map(s => s.title), topic.theorems.map(x => x.title)]) assert.equal(new Set(titles).size, titles.length, topic.id + " : " + titles.join(" / "));
    const text = JSON.stringify([topic.lessonSections, topic.theorems, topic.methods, topic.commonErrors, topic.counterExamples]);
    assert.ok(!/\\\\ln|\\\\int|\\\\lim_\{x\\\\to\\\\infty|primitive|matrice/.test(text), topic.id + " : notion hors niveau");
  }
});

test("cours du lycée : résultats numériques des exemples rédigés", () => {
  assert.equal(2 * (7 + 4) + 3 * 7, 43);
  for (const x of [5, 9, 11]) assert.ok(x * (40 - 2 * x) <= 200);
  assert.equal(10 * 20, 200);
  assert.equal(range(0, 19).reduce((s, n) => s + 5 + 3 * n, 0), 670);
  assert.deepEqual([9 * 0.1 - 0.9, 81 * 0.1 + 0.9].map(v => Math.round(v * 1e9) / 1e9), [0, 9]);
  assert.ok(near(cos(5 * PI / 6), -sqrt(3) / 2) && near(sin(5 * PI / 6), 0.5));
  assert.equal(3 * 4 + 4 * 6 - 36, 0);
  assert.equal(1.5 * 0.5, 0.75);
});

test("plus aucun cours court : au moins six parties et deux théorèmes par thème, sans titre répété", () => {
  for (const topic of TOPICS) {
    assert.ok(topic.lessonSections.length >= 6 && topic.theorems.length >= 2, topic.id + " : " + topic.lessonSections.length + " parties, " + topic.theorems.length + " théorèmes");
    for (const titles of [topic.lessonSections.map(s => s.title), topic.theorems.map(x => x.title)]) assert.equal(new Set(titles).size, titles.length, topic.id + " : " + titles.join(" / "));
  }
});

test("Terminale et Maths Expertes : résultats des exemples rédigés", () => {
  for (const x of [-1, 2, 3]) assert.equal(x ** 3 - 4 * x * x + x + 6, 0);
  assert.ok(near(0.05 * 0.96 + 0.95 * 0.02, 0.067) && abs(0.048 / 0.067 - 0.72) < 0.005);
  assert.ok(100 * 0.9 ** 29 < 5 && 100 * 0.9 ** 28 >= 5);
  assert.ok(near(integral(x => 2 - x - x * x, -2, 1), 9 / 2));
  assert.ok(abs(-log(0.2) / 0.2 - 8.05) < 0.005);
  const choose = (n, k) => range(1, k).reduce((r, i) => r * (n - k + i) / i, 1);
  assert.deepEqual([choose(12, 4), choose(7, 4), choose(12, 4) - choose(7, 4)], [495, 35, 460]);
  for (const [a, b] of [[1, 0], [-1, 0], [0, 2], [0, -2]]) {
    const re = a * a - b * b, im = 2 * a * b;
    assert.ok(near(re * re - im * im + 3 * re - 4, 0, 1e-9) && near(2 * re * im + 3 * im, 0, 1e-9));
  }
  assert.ok(near(Math.hypot(cos(PI / 3) - 1, sin(PI / 3)), 1));
  assert.ok(near(0.4 * (2 / 3) + 0.4, 2 / 3));
});

test("chaque thème a ses automatismes et ses flashcards, chaque niveau ses questions de compréhension", () => {
  const { AUTOMATISMES, FLASHCARDS } = context;
  const skills = require("../skills.js");
  for (const t of TOPICS) {
    assert.ok(AUTOMATISMES.filter(q => q.topic === t.id).length >= 7, t.id + " : automatismes");
    assert.ok(FLASHCARDS.filter(c => c.topic === t.id).length >= 5, t.id + " : flashcards");
  }
  const ids = AUTOMATISMES.map(q => q.id);
  assert.equal(new Set(ids).size, ids.length, "identifiants d'automatismes uniques");
  for (const level of ["3ème", "Seconde", "Première", "Terminale", "Maths Expertes", "L1", "Spé"])
    assert.ok(TOPICS.some(t => t.level === level && skills.has(t.id)), level + " : compréhension");
  // Chaque question a quatre réponses distinctes dont une seule bonne.
  for (const chapter of Object.values(skills.CHAPTERS)) for (const step of chapter) for (const q of step.questions) {
    assert.equal(q.choices.length, 4, q.id);
    assert.equal(q.choices.filter(c => c.correct).length, 1, q.id);
    assert.equal(new Set(q.choices.map(c => c.text)).size, 4, q.id);
  }
});

test("pas de notions d'un autre niveau dans les révisions de Seconde et de Première", () => {
  const { AUTOMATISMES, FLASHCARDS } = context;
  const inLevel = (level, topic) => TOPICS.find(t => t.id === topic)?.level === level;
  const tooAdvanced = {
    Seconde: /\\(int|lim|ln|sum|binom|partial)|e\^|\\exp|dérivée|dériver|\\varepsilon|suite géométrique/i,
    "Première": /\\(int|partial|binom)|\\ln|logarithme|intégrale|\\varepsilon|espace vectoriel/i
  };
  for (const level of Object.keys(tooAdvanced)) {
    const texts = [...AUTOMATISMES.filter(q => inLevel(level, q.topic)).map(q => q.question + " " + q.answer), ...FLASHCARDS.filter(c => inLevel(level, c.topic)).map(c => c.front + " " + c.back)];
    for (const text of texts) assert.ok(!tooAdvanced[level].test(text), level + " : " + text.slice(0, 70));
  }
});

test("probabilités de L1 et de Spé : résultats recalculés", () => {
  const C = (n, k) => k < 0 || k > n ? 0 : range(1, k).reduce((r, i) => r * (n - k + i) / i, 1);
  const fact = n => range(1, n).reduce((r, i) => r * i, 1);
  // Dénombrement et probabilités élémentaires
  assert.ok(near(1 - (5 / 6) ** 4, 671 / 1296));
  assert.ok(near(C(4, 2) * C(28, 3) / C(32, 5), 351 / 3596));
  assert.equal(C(32, 5), 201376);
  assert.ok(near(8 * 4 * 7 * 6 / C(32, 5), 42 / 6293));
  assert.equal(10 * 9 * 8 * 7, 5040);
  assert.equal(range(1, 20).find(n => 1 - 2 ** -n >= 0.99), 7);
  assert.ok(near(0.5 + 0.4 + 0.3 - 0.45 + 0.05, 0.8));
  const anniv = n => 1 - range(0, n - 1).reduce((r, k) => r * (1 - k / 365), 1);
  assert.ok(anniv(23) > 0.5 && anniv(22) < 0.5 && near(anniv(23), 0.507, 1e-3));
  assert.ok(near(0.0095 / 0.059, 19 / 118));
  assert.ok(near(5 / 8 * 4 / 7 * 3 / 6 + 3 / 8 * 2 / 7 / 6, 11 / 56));
  assert.ok(near(0.5 * 2 / 3 + 0.5 / 3, 0.5) && near((0.5 * 2 / 3) / 0.5, 2 / 3));
  assert.ok(near((1 / 6) / (1 - 25 / 36), 6 / 11));
  assert.ok(near(0.01 / 0.029, 10 / 29));
  assert.ok(near(range(0, 12).reduce((s, k) => s + (-1) ** k / fact(k), 0), Math.exp(-1), 1e-6));
  // Variables finies
  const max4 = range(1, 4).map(k => (2 * k - 1) / 16);
  const e4 = max4.reduce((s, p, i) => s + (i + 1) * p, 0), e42 = max4.reduce((s, p, i) => s + (i + 1) ** 2 * p, 0);
  assert.ok(near(e4, 25 / 8) && near(e42 - e4 ** 2, 55 / 64));
  assert.ok(near(0.5 + 1.2 - 1.21, 0.49) && near(0.7 ** 10, 0.0282, 1e-2));
  assert.ok(near(C(5, 2) / 32, 5 / 16) && near(C(4, 2) * 6 / C(10, 3), 0.3));
  assert.ok(near(0.9 ** 20, 0.1216, 1e-3) && near(1 - 0.9 ** 20 - 20 * 0.1 * 0.9 ** 19, 0.608, 1e-3));
  assert.ok(near(3 * 0.4 * 0.6 * 7 / 9, 0.56));
  assert.ok(near(range(1, 3).reduce((s, k) => s + k * (k - 1), 0) / 1, 8) && near(range(2, 10).reduce((s, k) => s + k * (k - 1), 0) / C(10, 2), 22 / 3));
  assert.ok(near(range(1, 6).reduce((s, k) => s + ((7 - k) / 6) ** 2, 0), 91 / 36));
  assert.ok(near(35 / 12 * 2, 35 / 6));
  // Variables discrètes
  assert.ok(near(((5 / 6) * (1 / 6)) / (1 - 25 / 36), 5 / 11) && near((5 / 6) ** 10, 0.1615, 1e-3));
  assert.ok(near(0.75 ** 2 * 0.25, 9 / 64) && near(0.8 ** 5, 0.32768));
  const pois = (l, k) => Math.exp(-l) * l ** k / fact(k);
  assert.ok(near(pois(2, 0) + pois(2, 1), 3 * Math.exp(-2)) && near(pois(2, 2) + 0, pois(2, 2)));
  const exact = C(200, 3) * 0.01 ** 3 * 0.99 ** 197;
  assert.ok(near(exact, 0.1813, 2e-3) && near(pois(2, 3), 0.1804, 2e-3));
  assert.ok(near(1 + 3 / 2 + 3, 11 / 2));
  assert.ok(pois(4.5, 4) > pois(4.5, 5) && pois(4.5, 4) > pois(4.5, 3) && near(pois(4.5, 4), 0.190, 1e-2) && near(pois(4.5, 5), 0.171, 1e-2));
  assert.equal(100 / 0.05, 2000);
  assert.ok(near(0.4 - 0.7 * 0.6, -0.02) && near(0.1, 0.1));
  const lambda = 1.7;
  assert.ok(near(range(0, 60).reduce((s, k) => s + pois(lambda, k) / (k + 1), 0), (1 - Math.exp(-lambda)) / lambda));
  assert.ok(near(range(1, 4000).reduce((s, k) => s + 1 / (k * (k + 1)), 0), 1, 1e-3));
  // Variables à densité
  assert.ok(near(integral(x => 6 * x * (1 - x), 0, 1), 1) && near(integral(x => 6 * x * x * (1 - x), 0, 1), 0.5) && near(integral(x => 6 * x ** 3 * (1 - x), 0, 1), 0.3));
  assert.ok(near(integral(x => 3 / 8 * x * x, 0, 2), 1) && near(integral(x => 3 / 8 * x ** 3, 0, 2), 1.5) && near(integral(x => 3 / 8 * x * x, 0, 1), 1 / 8));
  assert.ok(near(integral(x => Math.exp(-x * x / 2) / Math.sqrt(2 * PI), -10, 10), 1, 1e-6) && near(integral(x => abs(x) * Math.exp(-x * x / 2) / Math.sqrt(2 * PI), -10, 10), Math.sqrt(2 / PI), 1e-6));
  assert.ok(near(integral(x => 2 / x ** 3, 1, 4000, 200000) + 2 / 4000 ** 2, 1, 1e-4) && near(integral(x => 2 / x ** 2, 1, 4000, 200000) + 2 / 4000, 2, 1e-4));
  assert.ok(near(integral(x => x / (2 * Math.sqrt(x)), 1e-9, 1), 1 / 3, 1e-3));
  assert.ok(near(integral(x => 2 * x * x, 0, 1), 2 / 3) && near(integral(x => 3 * x ** 3, 0, 1), 3 / 4));
  assert.ok(near(Math.exp(-1), 0.368, 1e-2) && near(1 - Math.exp(-1), 0.632, 1e-2) && Math.LN2 < 1);
  assert.ok(near((1 - 7 / 3) / (4 / 3), -1) && near((5 - 7 / 3) / (4 / 3), 2));
});

test("ensembles, complexes et espaces normés : résultats recalculés", () => {
  const mul = ([a, b], [c, e]) => [a * c - b * e, a * e + b * c];
  const pw = (z, n) => range(1, n).reduce(r => mul(r, z), [1, 0]);
  const div = (z, w) => { const d = w[0] ** 2 + w[1] ** 2; return [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d]; };
  const same = (z, w, t = 1e-9) => near(z[0], w[0], t) && near(z[1], w[1], t);
  // Complexes
  const quad = z => { const z2 = mul(z, z); return [z2[0] - 3 * z[0] + 3, z2[1] - 3 * z[1] + 1]; };
  assert.ok(same(quad([2, -1]), [0, 0]) && same(quad([1, 1]), [0, 0]));
  assert.ok(same(mul([2, 3], [1, -1]), [5, 1]) && same(div([1, 2], [3, -1]), [0.1, 0.7]));
  assert.ok(same(div(pw([1, sqrt(3)], 6), pw([1, -1], 4)), [-16, 0]));
  assert.ok(same(pw([-1, sqrt(3)], 3), [8, 0]) && same(pw([1, 1], 8), [16, 0]));
  assert.ok(same(mul([2, 1], [2, 1]), [3, 4]));
  for (const z of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) assert.ok(same(pw(z, 4), [-4, 0]));
  const j = [-0.5, sqrt(3) / 2];
  assert.ok(same(pw([1 + j[0], j[1]], 3), [-1, 0]) && near(Math.hypot(1 - j[0], -j[1]), sqrt(3)));
  for (const z of [[0, 1 / sqrt(3)], [0, -1 / sqrt(3)]]) assert.ok(same(pw(div([z[0] + 1, z[1]], [z[0] - 1, z[1]]), 3), [1, 0], 1e-9));
  for (const z of [[0, 0], [1, 0], j, mul(j, j)]) assert.ok(same([z[0], -z[1]], mul(z, z)));
  assert.ok(near(cos(2 * PI / 5) + cos(4 * PI / 5), -0.5) && near(cos(PI / 12), (sqrt(2) + sqrt(6)) / 4));
  for (const t of [0.7, 2.1]) {
    assert.ok(near(cos(t) ** 3, (cos(3 * t) + 3 * cos(t)) / 4) && near(cos(3 * t), 4 * cos(t) ** 3 - 3 * cos(t)));
    const n = 6; assert.ok(near(range(0, n).reduce((s, k) => s + cos(k * t), 0), cos(n * t / 2) * sin((n + 1) * t / 2) / sin(t / 2)));
  }
  // Ensembles
  assert.equal(4 ** 3, 64); assert.equal(4 * 3 * 2, 24);
  assert.equal(3 ** 4 - 3 * 2 ** 4 + 3, 36);
  const f = x => (2 * x + 1) / (x - 1), finv = y => (y + 1) / (y - 2);
  for (const x of [-3, 0, 2, 5.5]) assert.ok(near(finv(f(x)), x));
  // Espaces normés
  assert.deepEqual([3 + 4 + 12, sqrt(9 + 16 + 144), Math.max(3, 4, 12)], [19, 13, 12]);
  const m = (a, b) => { let best = -Infinity, low = Infinity; for (let k = 0; k < 20000; k++) { const t = 2 * PI * k / 20000; const v = a * cos(t) ** 2 + b * cos(t) * sin(t) + a * sin(t) ** 2; best = Math.max(best, v); low = Math.min(low, v); } return [low, best]; };
  const [lo, hi] = m(1, 1);
  assert.ok(near(lo, 0.5, 1e-6) && near(hi, 1.5, 1e-6));
  assert.ok(near(Math.hypot(12 / 5, 16 / 5), 4) && near(Math.hypot(3, 4) - 1, 4));
  assert.ok(near(integral(t => t ** 7, 0, 1), 1 / 8));
});

test("les titres d'exercices et de théorèmes sont du texte simple, sans formule à rendre", () => {
  for (const e of EXERCISES) assert.ok(!/[$\\]/.test(e.title), e.id + " : " + e.title);
  for (const t of TOPICS) {
    for (const h of t.theorems) assert.ok(!/[$\\]/.test(h.title), t.id + " : " + h.title);
    for (const d of t.definitions) assert.ok(!/[$\\]/.test(d[0]), t.id + " : " + d[0]);
    for (const s of t.lessonSections) assert.ok(!/[$\\]/.test(s.title), t.id + " : " + s.title);
  }
});
