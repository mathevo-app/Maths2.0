/* Problèmes rédigés (problemes-*.js) : chaque résultat chiffré est recalculé par une autre voie que la correction
   (dénombrement complet, intégration ou dérivation numérique, substitution, simulation exacte). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b)), a + " ≠ " + b);
const eq = (a, b) => assert.deepEqual(a, b);
const ok = value => assert.ok(value);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const total = (a, b, f) => range(a, b).reduce((s, k) => s + f(k), 0);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const D = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const DD = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const I = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const C = (n, k) => k < 0 || k > n ? 0 : range(1, k).reduce((r, i) => r * (n - k + i) / i, 1);
const fact = n => range(1, n).reduce((a, b) => a * b, 1);
const mul = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const power = (A, n) => range(1, n).reduce(P => mul(P, A), A.map((l, i) => l.map((_, j) => i === j ? 1 : 0)));
const det = M => M.length === 1 ? M[0][0] : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(l => l.filter((_, k) => k !== j))), 0);
const matNear = (A, B) => A.forEach((l, i) => l.forEach((x, j) => near(x, B[i][j])));
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const zmul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const zpow = (z, n) => range(1, n).reduce(r => zmul(r, z), [1, 0]);
const zNear = (z, w) => { near(z[0], w[0]); near(z[1], w[1]); };
const { sqrt, sin, cos, tan, exp, log, PI, E, abs, atan, asin } = Math;
const deg = PI / 180;

test("chaque thème complété a ses problèmes, avec énoncé, indices et correction", () => {
  const files = ["3eme", "seconde-premiere", "terminale", "l1", "spe"].map(n => fs.readFileSync(path.join(root, "problemes-" + n + ".js"), "utf8"));
  const rows = files.join("\n").split("\n").filter(l => /^[FIA] :: /.test(l));
  ok(rows.length >= 310);
  const titles = rows.map(r => r.split(" :: ")[2]);
  eq(titles.filter((t, i) => titles.indexOf(t) !== i), []);
  for (const row of rows) { const parts = row.split(" :: "); eq(parts.length, 7); ok(parts[6].split(" ;; ").length >= 2); }
});

test("3ème", () => {
  eq(range(1, 200).find(t => t % 12 === 0 && t % 18 === 0), 36); eq(range(0, 180).filter(t => t % 36 === 0).length, 6);
  eq(gcd(455, 385), 35); eq(455 / 35 * 385 / 35, 143); eq(7 * 13, 91);
  near(45 - 45 / 3 - (45 * 2 / 3) * 2 / 5, 18); near(2 / 3 + 1 / 4, 11 / 12); near(total(1, 9, n => 1 / (n * (n + 1))), 9 / 10);
  near(1.5e8 / 3e5, 500); near(0.1 * 2 ** 10, 102.4); eq(range(1, 30).find(n => 0.1 * 2 ** n > 1000), 14);
  for (const x of [4, -2, 7.5]) near(((x + 3) ** 2 - 9) / x, x + 6); eq(2027 ** 2 - 2026 ** 2, 4053); eq([25 - 16, 100 - 81, 441 - 400], [9, 19, 41]);
  near(8 + .15 * 60, 14 + .05 * 60); near(8 + .15 * 90, 21.5); near(14 + .05 * 90, 18.5); eq(38 + 18, 2 * (10 + 18)); eq(18 * 8, 144);
  const h = t => -5 * t * t + 10 * t + 15; eq([h(0), h(1), h(3)], [15, 20, 0]); near(h(2.2), -5 * (2.2 - 3) * (2.2 + 1));
  eq([3 * 7, 5 * 5], [21, 25]); near(25 - 3.3 * 6.7, (3.3 - 5) ** 2);
  eq(12 * 12, 7 * 12 + 60); eq([12 * 15, 7 * 15 + 60], [180, 165]); eq(500 - 25 * 20, 0); const f = x => -3 * x + 13; eq([f(2), f(5), f(4), f(-1)], [7, -2, 1, 16]);
  near(120 * .7 * .9, 75.6); near(8.4 * 25000 / 1e5, 2.1); near(240 / (120 / 60 + 120 / 40), 48);
  eq((5 * 12 + 18) / 6, 13); eq((4 * 1500 + 3 * 1700 + 2 * 2000 + 9000) / 10, 2410); near((12 * 11 + 18 * 14) / 30, 12.8); near((132 + 14 * 24) / 36, 13);
  let six = 0; for (const a of range(1, 6)) for (const b of range(1, 6)) if (a === 6 || b === 6) six++; eq(six, 11);
  near(sqrt(6.5 ** 2 - 2.5 ** 2), 6); near(sqrt(6.5 ** 2 - 3.9 ** 2), 5.2); eq(Math.round(sqrt(88 ** 2 + 49.5 ** 2) / 2.54), 40);
  const [A, M, N] = [[0, 0], [8, 4], [6, 8]], d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; eq([d2(A, M), d2(M, N), d2(A, N)], [80, 20, 100]);
  near(1.5 * 14 / 2, 10.5); near(4.5 / 7.5, 3.6 / 6); near(6 * 8 / 10, 4.8); near(sqrt(36 - 4.8 ** 2), 3.6);
  near(Math.round(asin(.6 / 7.5) / deg * 10) / 10, 4.6); near(Math.round((50 * tan(35 * deg) + 1.6) * 10) / 10, 36.6);
  const x = 100 * tan(20 * deg) / (tan(30 * deg) - tan(20 * deg)); eq(Math.round(x * tan(30 * deg)), 98); near(Math.round(x * 10) / 10, 170.6);
  near(16 * 24 / 150, 2.56); near(Math.hypot(3, -4), 5); near(Math.hypot(6, 8), 10);
  eq(Math.round(PI * 4 * 1.2 * 10) * 100, 15100); eq(Math.round(PI * 9 * 12 / 3 + 2 / 3 * PI * 27), 170); near(200 / 8, 25);
  eq([5, -3].map(n => 3 * (2 * n + 7)), [51, 3]); let S = 0, n = 1, turns = 0; do { S += n; n++; turns++; } while (S <= 50); eq([S, n, turns], [55, 11, 10]); near(400 / 6, 200 / 3);
});

test("Seconde", () => {
  eq([103 ** 2, 98 * 102, 1001 ** 2 - 999 ** 2], [10609, 9996, 4000]); eq(102 ** 2 - 98 ** 2, 800); eq((30 ** 2 - 4 ** 2) / 4, 17 * 13);
  near(1 / 2 - 1 / 4, 1 / 4); eq([4 + 25, (2 - 5) ** 2, 8 + 125], [29, 9, 133]); near(sqrt(7 + 4 * sqrt(3)) + sqrt(7 - 4 * sqrt(3)), 4); near(sqrt(7 - 4 * sqrt(3)), 2 - sqrt(3));
  near(5 + 2.5 * 5, 3.5 * 5); eq([3 * 1.5 + 2 * 3.5, 5 * 1.5 + 3.5], [11.5, 11]);
  for (const x of range(-40, 80).map(k => k / 8)) { eq((2 * x - 6) * (5 - x) >= 0, x >= 3 && x <= 5); if (x !== 2) eq((x + 1) / (x - 2) <= 2, x < 2 || x >= 5); if (x > 0) { eq(x * x > 4 * x, x > 4); eq(2 * x * x > 6 * x, x > 3); } }
  const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2, [A, B, Cc, Dd] = [[-1, 2], [3, 4], [5, 0], [1, -2]]; eq([d2(A, B), d2(B, Cc), d2(A, Cc), d2(Cc, Dd)], [20, 20, 40, 20]);
  eq(2 * -9 - 6 * -3, 0); eq([(2 + 6) / 2, (5 - 1) / 2], [4, 2]); eq([2 * 2 - 1, -2 + 5], [3, 3]);
  const dist = t => (t - 1) ** 2 + (t - 5) ** 2; ok(range(-50, 100).every(k => dist(k / 10) >= 8 - 1e-9)); eq(dist(3), 8); near(dist(1.7), 2 * 1.7 ** 2 - 12 * 1.7 + 26);
  ok((-2.3) ** 2 > (-2.1) ** 2 && 1 / 3.1 > 1 / 3.2 && (-1.5) ** 3 < (-1.4) ** 3);
  near(1.3 ** 2 - (2 * 1.3 + 3), (1.3 - 3) * (1.3 + 1)); eq(range(0, 5).map(x => x * x - 4 * x + 1), [1, -2, -3, -2, 1, 6]);
  const V = x => x * (12 - 2 * x) ** 2; eq([V(1), V(2), V(3)], [100, 128, 108]); for (const x of [.4, 3.3, 5.8]) near(128 - V(x), 4 * (x - 2) ** 2 * (8 - x));
  near((6 - 8) / 8, -.25); near(1.05 * 1.03 * .98, 1.05987); near(1 / 1.05987, .944, 1e-3); near(.55 + .445 - .22, .775); near(1 / 3 * 3 / 4 + 2 / 3 / 4, 5 / 12); near(228 / 400, .57);
  near(sqrt(2) * sqrt(8), 4); near((sqrt(5) - 1) * (sqrt(5) + 1), 4); near(2.3 * 1.1, 2.53); near(2.4 * 1.2, 2.88); near(4 / 11, .36363636363636, 1e-10);
  near(total(1, 99, n => 1 / (sqrt(n + 1) + sqrt(n))), 9);
  for (const x of range(-80, 80).map(k => k / 8)) eq(abs(x - 3) <= 2 && abs(x + 1) > 4, x > 3 && x <= 5);
});

test("Première", () => {
  const h = x => -.5 * x * x + 2 * x + 2.5; eq([h(0), h(2), h(5)], [2.5, 4.5, 0]); const B = x => -2 * x * x + 80 * x - 350; eq([B(5), B(35), B(20)], [0, 0, 450]);
  eq([6, -2].map(m => m * m - 4 * (m + 3)), [0, 0]); eq([2, -2, 3, -3].map(x => x ** 4 - 13 * x * x + 36), [0, 0, 0, 0]); eq([4 - 6 + 1, 2 - 3], [-1, -1]); eq([2 * (12 + 5), Math.hypot(12, 5)], [34, 13]);
  near(Math.acos(.6) / deg, 53.1, 1e-3); near(sqrt(144 + 400 - 480 * cos(60 * deg)), 17.4, 3e-3); near(50 * 20 * cos(60 * deg), 500);
  // Médiane : triangle de côtés 7, 5, 6 placé dans un repère.
  { const xa = (49 - 25 + 36) / 12, ya = sqrt(49 - xa * xa); near(Math.hypot(xa - 3, ya), 2 * sqrt(7)); }
  for (const t of [.3, 2, 4]) { const m = [1 + sqrt(5) * cos(t), 1 + sqrt(5) * sin(t)]; near((-1 - m[0]) * (3 - m[0]) + (2 - m[1]) * (0 - m[1]), 0); }
  near(1000 * 1.03 ** 10, 1343.92, 1e-5); eq(range(1, 40).find(n => 1000 * 1.03 ** n > 1500), 14); near(1700 * 1.04 ** 10, 2516.42, 1e-5); eq(range(0, 20).find(n => 1700 * 1.04 ** n > 1800 + 50 * n), 5);
  eq([total(1, 30, k => k), total(1, 20, k => k)], [465, 210]); { let u = 50, n = 0; while (u < 100) { u *= 1.1; n++; } eq(n, 8); }
  { let u = 50; for (const n of range(0, 20)) { near(u, 150 - 100 * .8 ** n); u = .8 * u + 30; } } near(total(1, 12, k => 4 ** -k), (1 - 4 ** -12) / 3);
  near(D(x => x * x * (3 * x + 1), 1.4), 9 * 1.4 ** 2 + 2.8); near(10 + 5 + 10, 25); near(D(q => q + 5 + 100 / q, 10), 0);
  const f = x => x ** 3 - 3 * x * x - 9 * x + 5; eq([f(-1), f(3), f(-3), f(5)], [10, -22, -22, 10]); near(D(f, .7), 3 * 1.7 * -2.3, 1e-5);
  near(D(x => x * (12 - 2 * x) ** 2, 1.1), 12 * (1.1 - 2) * (1.1 - 6), 1e-5); eq([3, -1].map(a => 2 * a - a * a), [-3, -3]);
  ok(range(0, 400).every(k => (k / 50 - 3) ** 2 + k / 50 >= 11 / 4 - 1e-9)); near(1 / (2 * sqrt(2.5)) * (sqrt(2.5) / (2.5 - 3)), -1);
  near(8 * exp(-1), 2.943, 1e-3); near(1 - exp(-.2), .181, 2e-3); ok(range(-50, 50).every(k => exp(k / 10) >= k / 10 + 1)); near(exp(0) + 1 - 2, 0);
  near(D(x => (x + 1) * exp(-x), .6), -.6 * exp(-.6)); const w = t => 20 - 18 * cos(PI * t / 6); [[0, 2], [3, 20], [6, 38], [4, 29], [8, 29], [12, 2]].forEach(([t, v]) => near(w(t), v));
  [0, 2 * PI / 3, 4 * PI / 3].forEach(x => near(2 * cos(x) ** 2 - cos(x) - 1, 0));
  near(.02 * .95 + .98 * .1, .117); near(.019 / .117, .1624, 1e-3); near(.6 * .02 + .4 * .05, .032); near(.02 / .032, .625); near(48 * .01 + 3 * .1 - 2 * .89, -1); near(.4 + .5 - .2, .7);
  { let same = 0, all = 0, second = 0; for (const i of range(0, 7)) for (const j of range(0, 7)) if (i !== j) { all++; if ((i < 5) === (j < 5)) same++; if (j < 5) second++; } near(same / all, 13 / 28); near(second / all, 5 / 8); }
  near((10 + 1 + 1 - 9) / 6, .5);
  eq([2 * 1 + 2 - 4, 2 * 0 + 4 - 4], [0, 0]); near(Math.hypot(4 - 1, 6 - 2), 5); near(Math.hypot(4 - 1, -2 - 2), 5); [[0, 0], [6, 0], [0, 8]].forEach(([x, y]) => eq(x * x + y * y - 6 * x - 8 * y, 0));
  eq(3 * 2 + 4 - 10, 0); near(Math.hypot(3, 4), abs(3 * 5 + 4 * 5 - 10) / 5); eq(dot([2 - 8, 2], [2, 6]), 0); eq(dot([2, 2], [-6, 6]), 0);
});

test("Terminale : suites et fonctions", () => {
  { let u = 0; for (const _ of range(1, 60)) u = sqrt(2 * u + 3); near(u, 3); } { let u = 2; for (const n of range(0, 25)) { near(u, (3 + 2 ** -n) / (1 + 2 ** -n)); u = (5 * u - 3) / (u + 1); } }
  near((2e8 + 1) / (1e8 + 3), 2); const H = n => total(1, n, k => 1 / k); ok(range(1, 60).every(n => H(2 * n) - H(n) >= .5 - 1e-12)); ok(range(0, 10).every(k => H(2 ** k) >= 1 + k / 2));
  near((1.5 + 2 / 1.5) / 2, 17 / 12); near((1.7 + 2 / 1.7) / 2 - sqrt(2), (1.7 - sqrt(2)) ** 2 / 3.4);
  const g = x => x * exp(x); near(DD(g, .4), 2.4 * exp(.4), 1e-5); ok(range(-20, 30).every(k => g(k / 10) >= k / 10 - 1e-12)); const p = x => x ** 3 + x - 1; ok(p(.68) < 0 && p(.69) > 0); near(p(.68), -.006, 1e-3); near(p(.69), .019, 1e-3);
  const q = x => x * x * exp(-x); near(D(q, 1.3), 1.3 * .7 * exp(-1.3)); near(q(2), .54, 3e-3); const count = k => { let c = 0; for (let x = -5; x < 40; x += .01) if ((q(x) - k) * (q(x + .01) - k) < 0) c++; return c; }; eq([count(.3), count(.8)], [3, 1]);
  { const r = (330 / (2 * PI)) ** (1 / 3); near(D(x => 2 * PI * x * x + 660 / x, r), 0, 1e-5); near(330 / (PI * r * r), 2 * r); near(r, 3.745, 1e-3); }
  ok(1.01 ** 2 - 1.02 < 1.0001e-4 && 1.01 - sqrt(1.02) < 5e-5 && 1.01 > sqrt(1.02));
  near(5730 * log(10 / 3) / log(2), 9953, 1e-4); near(log(5) + log(2), log(10)); near(80 + 10 * Math.log10(2), 83, 1e-3); ok(PI ** E < E ** PI); eq(2 ** 4, 4 ** 2); ok(range(1, 200).every(n => H(n) >= log(n + 1))); eq(Math.ceil(E ** 10 - 1), 22026);
  near(I(x => x + 2 - x * x, -1, 2), 4.5); near(I(t => 3 * t * (4 - t), 0, 4), 32); eq(3 * 2 * 2, 12); { const v = I(x => exp(-x * x), 0, 1); ok(v >= 1 - 1 / E && v <= 1); near(v, .75, 5e-3); }
  const J = n => I(x => x ** n * exp(x), 0, 1); near(J(0), E - 1); near(J(1), 1); near(J(2), E - 2); near(J(5), E - 5 * J(4)); near(I(log, 1, E), 1); near(I(x => log(x) ** 2, 1, E), E - 2);
  const T = t => 20 + 60 * exp(-.1 * t); near(D(T, 3), -.1 * (T(3) - 20)); near(T(10 * log(3)), 40); const y = x => exp(2 * x) - exp(x); near(D(y, .5), 2 * y(.5) + exp(.5)); near(y(0), 0);
  const m = t => 200 * (1 - exp(-.05 * t)); near(D(m, 7), 10 - .05 * m(7)); const z = t => 1 / (1 + 9 * exp(-t)); near(D(z, 1), z(1) * (1 - z(1))); near(z(0), .1); near(z(log(9)), .5);
});

test("Terminale : dénombrement, limites, probabilités, espace, équations, trigonométrie", () => {
  eq([10 ** 4, 10 * 9 * 8 * 7, 10 ** 4 - 9 ** 4], [10000, 5040, 3439]); eq([C(32, 5), C(4, 2) * C(28, 3), C(32, 5) - C(28, 5)], [201376, 19656, 103096]);
  const words = w => { const s = new Set(); const go = (p, r) => { if (!r.length) s.add(p); r.forEach((c, i) => go(p + c, r.filter((_, j) => j !== i))); }; go("", [...w]); return [...s]; };
  eq([words("MATHS").length, words("ELEVE").length, words("MATHS").filter(w => w[0] !== "A").length], [120, 20, 96]);
  { const paths = (x, y, via) => { let c = 0; const go = (a, b, seen) => { if (a > x || b > y) return; const s = seen || (a === 2 && b === 1); if (a === x && b === y) { if (!via || s) c++; return; } go(a + 1, b, s); go(a, b + 1, s); }; go(0, 0, false); return c; }; eq([paths(4, 3), paths(4, 3, true)], [35, 18]); }
  for (const n of range(1, 12)) eq(total(0, n, k => k * C(n, k)), n * 2 ** (n - 1));
  const f = x => (2 * x * x - 3 * x + 1) / (x * x - 4); near(f(1e7), 2, 1e-5); ok(f(2.0001) > 1e3 && f(1.9999) < -1e3 && f(-2.0001) > 1e3 && f(-1.9999) < -1e3); near(sqrt(1e10 + 1e5) - 1e5, .5, 1e-4);
  const e = x => exp(x) + x - 3; ok(e(.79) < 0 && e(.8) > 0); near(e(.79), -.007, 1e-3); near(e(.8), .026, 1e-3); near(D(x => 2 * log(x) + 3, 1), 2);
  const bin = (n, p, k) => C(n, k) * p ** k * (1 - p) ** (n - k); near(bin(12, .8, 11) + bin(12, .8, 12), .275, 1e-3); eq(range(1, 60).find(n => 1 - .7 ** n > .99), 13);
  near(total(1, 6, k => k * k / 6) - 3.5 ** 2, 35 / 12); near(35 / 120, 7 / 24); near(1 / (4 * 2000 * .0025), .05); near(bin(4, .5, 2), 3 / 8); near(total(0, 7, k => (2 * k - 7) ** 2 * bin(7, .5, k)), 7);
  eq([dot([1, 1, 1], [-1, 1, 0]), dot([1, 1, 1], [-1, 0, 1])], [0, 0]); near(Math.hypot(1 / 3, 1 / 3, 1 / 3), 1 / sqrt(3)); eq([[1 + 1, 2 - 1, 3 + 2], [1 + 1, -1 + 2, 6 - 1]], [[2, 1, 5], [2, 1, 5]]); eq(dot([1, -1, 2], [1, 2, -1]), -3);
  { const u = [-2, 3, 0], v = [-2, 0, 6], w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; near(Math.hypot(...w) / 2, 3 * sqrt(14)); near(6 / sqrt(14) * 3 * sqrt(14) / 3, 6); }
  eq([1, -1, 1].map((x, i) => 2 * x + [-1, 1, 1][i]), [1, -1, 3]); eq(2 * 3 - 1 + 2 * 5 - 15, 0); near(Math.hypot(2, -1, 2), 3); near(sqrt(25 - 9), 4);
  eq([-1, 2, 3].map(x => x ** 3 - 4 * x * x + x + 6), [0, 0, 0]); for (const x of range(-40, 50).map(k => k / 8 + .01)) { eq(x ** 3 - 4 * x * x + x + 6 > 0, (x > -1 && x < 2) || x > 3); eq((x * x - 5 * x + 6) / (x * x - 1) >= 0, x < -1 || (x > 1 && x <= 2) || x >= 3); }
  const phi = (1 + sqrt(5)) / 2; near(phi ** 3, 2 * phi + 1); near(1 / phi, phi - 1); near(1 / (phi - 1), phi); eq([2 + 3, 8 + 27], [5, 35]);
  const t = x => x + 2 * cos(x); near(D(t, PI / 6), 0); near(D(t, 5 * PI / 6), 0); near(Math.max(...range(0, 3141).map(k => t(k / 1000))), PI / 6 + sqrt(3), 1e-5);
  for (const k of range(1, 628)) { const x = k / 100; eq(sin(x) >= .5, x >= PI / 6 && x <= 5 * PI / 6); if (x < 6) ok(sin(x) <= x && cos(x) >= 1 - x * x / 2); } eq([1, 3, 5].map(h => Math.round(1e6 * (3 + 2 * sin(PI * h / 6))) / 1e6), [4, 5, 4]);
  near(11 / 32, 4 / 32 + 8 / 32 - 1 / 32); near(range(0, 4).reduce((p, k) => p * (365 - k) / 365, 1), .973, 1e-3); near(1 - range(0, 22).reduce((p, k) => p * (365 - k) / 365, 1), .507, 1e-3); eq(C(23, 2), 253); near(total(1, 30, k => .25 ** (k - 1) / 2), 2 / 3);
  { let win = 0; for (const car of range(0, 2)) if (car !== 0) win++; near(win / 3, 2 / 3); }
});

test("Maths expertes", () => {
  const poly = (co, z) => co.reduce((s, c) => { const p = zmul(s, z); return [p[0] + c, p[1]]; }, [0, 0]);
  [[2, 3], [2, -3]].forEach(z => zNear(poly([1, -4, 13], z), [0, 0])); zNear(zpow([1, 1], 8), [16, 0]); { const z = zpow([1, 1], 26); zNear(z, [0, 2 ** 13]); } eq(2026, 8 * 253 + 2);
  [[1, 0], [-1, 1], [-1, -1]].forEach(z => zNear(poly([1, 1, 0, -2], z), [0, 0])); near(Math.hypot(1 - 3, 0), 2); for (const x of [2, -.7]) near(Math.hypot(x - 1, -x), Math.hypot(x, -x + 1));
  zNear(zpow([1, sqrt(3)], 6), [64, 0]); eq(range(1, 12).filter(n => abs(zpow([1, sqrt(3)], n)[1]) < 1e-6), [3, 6, 9, 12]); zNear(zmul([2, 1], [0, 1]), [-1, 2]); zNear([0 + 2, 3 + 1], [2, 4]);
  [[2, 0], [-1, sqrt(3)], [-1, -sqrt(3)]].forEach(z => zNear(zpow(z, 3), [8, 0])); near(Math.hypot(3, sqrt(3)), 2 * sqrt(3)); near(cos(PI / 12), (sqrt(6) + sqrt(2)) / 4); near(sin(PI / 12), (sqrt(6) - sqrt(2)) / 4);
  ok(range(0, 60).every(n => (n ** 3 - n) % 6 === 0)); { const d = [3, 2, 7, 0, 1, 9, 0, 0, 2, 2, 3, 1, 2]; const S = c => c.reduce((s, x, i) => s + x * (i % 2 ? 3 : 1), 0); eq(S(d), 60); for (const i of range(0, 12)) for (const v of range(0, 9)) if (v !== d[i]) ok(S(d.map((x, j) => j === i ? v : x)) % 10 !== 0); }
  eq(17 * 5 - 12 * 7, 1); eq(range(1, 400).find(x => x % 17 === 3 && x % 12 === 4), 88); eq(range(1, 199).filter(x => x % 17 === 3 && x % 11 === 4), [37]);
  eq((3 + 3 + 2 + 2 + 4 + 4) / 2, 9); { let b = .1; for (const _ of range(1, 60)) b = .8 * b + .4 * (1 - b); near(b, 2 / 3); } const M = [[0, 1, 0], [1, 0, 1], [1, 1, 0]]; eq(power(M, 2), [[1, 0, 1], [1, 2, 0], [1, 1, 1]]); eq(power(M, 3), [[1, 2, 0], [2, 1, 2], [2, 2, 1]]);
  matNear(mul([[.4, .2, .4]], [[0, .5, .5], [0, 0, 1], [1, 0, 0]]), [[.4, .2, .4]]);
});

test("Licence 1 : analyse", () => {
  ok(range(500, 700).every(n => abs((3 * n + 1) / (n + 2) - 3) < .01)); { const u = n => total(0, n, k => 1 / fact(k)), v = n => u(n) + 1 / (n * fact(n)); for (const n of range(1, 8)) { ok(u(n) < E && E < v(n)); near(v(n + 1) - v(n), -1 / (n * (n + 1) * fact(n + 1)), 1e-9); } }
  { let u = 1.5; for (const _ of range(1, 200000)) u = sin(u); ok(u > 0 && u < .005); }
  const f = x => log(1 + x); ok(range(1, 100).every(k => { const x = k / 10; return x / (1 + x) < f(x) && f(x) < x; })); near(DD(x => x * x * exp(2 * x), .3), 4 * exp(.6) * (.09 + .6 + .5), 1e-5);
  { const g = x => x * x * exp(2 * x), t = .3, d3 = (DD(g, t + 1e-3) - DD(g, t - 1e-3)) / 2e-3; near(d3, 8 * exp(.6) * (.09 + .9 + 1.5), 1e-3); }
  near(I(x => 1 / (x * x - 1), 2, 3), .5 * log(1.5)); near(I(t => cos(t) ** 2, 0, PI / 2), PI / 4); const W = n => I(t => sin(t) ** n, 0, PI / 2); near(W(4), 3 * PI / 16); near(W(5), 8 / 15); near(W(7), 6 / 7 * W(5)); for (const n of [2, 5, 9]) near((n + 1) * W(n) * W(n + 1), PI / 2); near(W(400) / sqrt(PI / 800), 1, 2e-3);
  near(total(1, 200000, k => 1 / (200000 + k)), log(2), 1e-5); near(total(1, 200000, k => 200000 / (4e10 + k * k)), PI / 4, 1e-5);
  const a = x => x * x / 3 + 2 / (3 * x); near(D(a, 1.7), 1.7 - a(1.7) / 1.7); near(a(1), 1); const b = x => exp(x) * (cos(2 * x) + sin(2 * x)); near(DD(b, .4) - 2 * D(b, .4) + 5 * b(.4), 0, 1e-5); near(D(b, 0), 3);
  const c = x => x / 3 * exp(x); near(DD(c, .4) + D(c, .4) - 2 * c(.4), exp(.4), 1e-5); const r = t => t / 4 * sin(2 * t); near(DD(r, 1.2) + 4 * r(1.2), cos(2.4), 1e-5); const s = t => -cos(3 * t) / 5; near(DD(s, 1.2) + 4 * s(1.2), cos(3.6), 1e-5);
});

test("Licence 1 : algèbre linéaire", () => {
  eq([3, 1, 2].map((x, i) => x - 2 * [1, 1, 1][i]), [1, -1, 0]); { const p = ([x, y, z]) => [z - y, z - x, 2 * z - x - y], v = [4, -1, 7]; eq(p(p(v)), p(v)); eq(p([1, 1, 1]), [0, 0, 0]); const w = p(v); eq(w[0] + w[1] - w[2], 0); }
  for (const x of [0, 1.5, 4]) { near((x - 1) ** 2 + 2 * (x - 1) + 1, x * x); near(3 + (x - 1) + 2 * (x - 1) ** 2, 2 * x * x - 3 * x + 4); } eq([1 - 1, -1 + 1, 1 - 1], [0, 0, 0]);
  const A = [[1, -1, 0], [0, 1, -2], [0, 0, 1]]; eq(mul(A, [[2], [2], [1]]), [[0], [0], [1]]); const P = [[.2, .4], [.4, .8]]; matNear(mul(P, P), P); matNear(mul(P, [[2], [-1]]), [[0], [0]]);
  const n5 = power([[2, 1], [0, 2]], 5); eq(n5, [[32, 80], [0, 32]]); matNear(mul([[.5, -.25], [0, .5]], [[2, 1], [0, 2]]), [[1, 0], [0, 1]]);
  const B = [[0, 1, 1], [1, 0, 1], [1, 1, 0]], Id = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], lin = (M, a, b) => M.map((l, i) => l.map((x, j) => a * x + b * Id[i][j])); eq(power(B, 2), lin(B, 1, 2)); eq(power(B, 3), lin(B, 3, 2)); matNear(mul(B, lin(B, .5, -.5)), Id);
  for (const m of [-2, 0, 3]) eq(det([[1, 1, 1], [1, m, 1], [1, 1, m]]), (m - 1) ** 2); eq(mul([[3, -1, -1], [-1, 1, 0], [-1, 0, 1]], [[1, 1, 1], [1, 2, 1], [1, 1, 2]]), Id);
  eq(det([[1, 2, 4], [1, 5, 25], [1, 7, 49]]), 3 * 5 * 2); eq([0, 1, 2].map(x => 2 * x * x - 3 * x + 1), [1, 0, 3]);
  for (const n of [1, 2, 5]) matNear(power([[4, 1], [2, 3]], n), [[2 * 5 ** n + 2 ** n, 5 ** n - 2 ** n], [2 * 5 ** n - 2 * 2 ** n, 5 ** n + 2 * 2 ** n]].map(l => l.map(x => x / 3)));
  { let [x, y] = [0, 1]; const p = (1 + sqrt(5)) / 2, q = 1 - p; for (const n of range(0, 30)) { near((p ** n - q ** n) / sqrt(5), x); [x, y] = [y, x + y]; } } eq(mul([[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1], [1], [1]]), [[3], [3], [3]]);
  eq([1, 2, 3].map(x => x * x - 2 * x + 3), [2, 3, 6]); eq([3 * 1, 8 * 1, 2 * 5], [3, 2 * 4, 2 * 3 + 4]); for (const v of [[-2, 1, 0, 0], [0, 0, 1, 1]]) eq([[1, 2, -1, 1], [2, 4, 1, -1], [1, 2, 2, -2]].map(l => dot(l, v)), [0, 0, 0]);
  for (const m of [0, 2, 5]) near((m + 2) / (m + 2), 1); for (const m of [0, 2, 5]) { const x = 1 / (m + 2); near(m * x + x + x, 1); }
  for (const x of [0, 1, 3, -2]) near((x * x - 3 * x + 2) * (x + 3) + 7 * x - 6, x ** 3); for (const x of [.5, 2]) near(2 * x ** 3 - 3 * x * x + 1, (x - 1) ** 2 * (2 * x + 1)); eq(16 - 6, 10);
  for (const x of [.3, 1.9]) near(x ** 4 + 1, (x * x - sqrt(2) * x + 1) * (x * x + sqrt(2) * x + 1)); eq([dot([1, 1, 0], [1, -1, 2]), dot([1, -1, -1], [1, 1, 0]), dot([1, -1, -1], [1, 0, 1]), dot([1, -1, 2], [1, -1, -1])], [0, 0, 0, 0]);
  matNear(mul([[2 / 3, -1 / 3, -1 / 3], [-1 / 3, 2 / 3, -1 / 3], [-1 / 3, -1 / 3, 2 / 3]], [[1], [2], [3]]), [[-1], [0], [1]]); near(Math.hypot(2, 2, 2), 2 * sqrt(3)); eq(1 + 4 + 9, 14);
  const L = (a, b) => I(x => (x * x - a * x - b) ** 2, 0, 1); near(L(1, -1 / 6), 1 / 180); for (const [a, b] of [[1.05, -1 / 6], [1, -.2], [.95, -.14]]) ok(L(a, b) > 1 / 180);
});

test("Licence 1 : ensembles, complexes, probabilités ; Sup : séries et développements", () => {
  eq(range(0, 5).map(n => n % 2 ? -(n + 1) / 2 : n / 2), [0, -1, 1, -2, 2, -3]); near(I(x => cos(x) ** 3, 0, PI / 2), 2 / 3); near(cos(.7) ** 3, (cos(2.1) + 3 * cos(.7)) / 4);
  zNear(zpow([2, 1], 2), [3, 4]); for (const z of [[4, 1], [0, -1]]) { const s = zpow(z, 2); zNear([s[0] - 4 * z[0] + 1, s[1] - 4 * z[1] - 4], [0, 0]); }
  for (const th of [.4, 2]) near(total(0, 9, k => cos(k * th)), cos(4.5 * th) * sin(5 * th) / sin(th / 2)); for (const n of [2, 3, 5, 8]) near(range(1, n - 1).reduce((p, k) => p * sin(k * PI / n), 1), n / 2 ** (n - 1));
  near(1 / 3 / (1 / 3 + 2 / 3 / 8), .8); eq(range(1, 20).find(n => 2 ** n / (2 ** n + 2) > .99), 8);
  const perms = n => { const out = []; const go = (p, r) => { if (!r.length) out.push(p); r.forEach((x, i) => go([...p, x], r.filter((_, j) => j !== i))); }; go([], range(0, n - 1)); return out; }; { const all = perms(4), fixed = all.map(p => p.filter((x, i) => x === i).length); near(fixed.filter(x => x === 0).length / 24, 3 / 8); near(fixed.reduce((a, b) => a + b) / 24, 1); near(fixed.reduce((a, b) => a + b * b, 0) / 24, 2); }
  { let s = 0; for (const a of range(1, 6)) for (const b of range(1, 6)) s += Math.max(a, b); eq(s, 161); } for (const n of [2, 6, 9]) near(total(1, n, k => k * k / n) - ((n + 1) / 2) ** 2, (n * n - 1) / 12);
  { let xy = 0, s2 = 0, s1 = 0, all = 0; for (const i of range(0, 4)) for (const j of range(0, 4)) if (i !== j) { all++; const a = i < 2 ? 1 : 0, b = j < 2 ? 1 : 0; xy += a * b; s1 += a + b; s2 += (a + b) ** 2; } near(xy / all - .16, -3 / 50); near(s2 / all - (s1 / all) ** 2, 9 / 25); }
  near(total(1, 200000, n => 1 / (n * (n + 2))), .75, 1e-5); { const rest = PI ** 2 / 6 - total(1, 1000, k => 1 / k ** 2); ok(rest >= 1 / 1001 && rest <= 1 / 1000); }
  { let v = 0; const at = {}; for (const n of range(2, 40000)) { const s = n % 2 ? -1 : 1; v += s / (sqrt(n) + s); if (n === 400 || n === 40000) at[n] = v; } ok(at[400] - at[40000] > 4); }
  const h = 1e-2; near((exp(h) - 1 - h) / h ** 2, .5, 1e-2); near((sin(h) - h) / h ** 3, -1 / 6, 1e-3); near((tan(h) - sin(h)) / h ** 3, .5, 1e-3); near(log(cos(.05)), -(.05 ** 2) / 2 - .05 ** 4 / 12, 1e-8);
  near((sqrt(1e6 + 1e3 + 1) - 1e3 - .5) * 1e3, 3 / 8, 1e-2); near((E - (1 + 1e-4) ** 1e4) * 1e4, E / 2, 1e-3);
});

test("Spé", () => {
  const f = (x, y) => x ** 3 + y ** 3 - 3 * x * y; near(f(1, 1), -1); for (const t of range(0, 20)) ok(f(1 + .05 * cos(t), 1 + .05 * sin(t)) > -1); { const v = range(0, 6283).map(k => sqrt(8) * cos(k / 1000) + 2 * sqrt(2) * sin(k / 1000)); near(Math.max(...v), 4, 1e-5); near(Math.min(...v), -4, 1e-5); }
  const A = [[4, -2], [3, -1]]; matNear(power(A, 2), A.map((l, i) => l.map((x, j) => 3 * x - (i === j ? 2 : 0)))); for (const k of [3, 6]) matNear(power(A, k), A.map((l, i) => l.map((x, j) => (2 ** k - 1) * x + (i === j ? 2 - 2 ** k : 0))));
  const S = [[2, 1, 1], [1, 2, 1], [1, 1, 2]]; eq(det(S), 4); for (const k of [2, 4]) eq(power(S, k), S.map((l, i) => l.map((_, j) => (4 ** k - 1) / 3 + (i === j ? 1 : 0))));
  eq(mul([[5, 2], [2, 2]], [[2], [1]]), [[12], [6]]); eq(mul([[5, 2], [2, 2]], [[1], [-2]]), [[1], [-2]]); eq(mul([[1, 1, 0], [0, 1, 1]], [[1, 0], [1, 1], [0, 1]]), [[2, 1], [1, 2]]); eq(power([[2, 1], [1, 2]], 2), [[5, 4], [4, 5]]);
  eq(range(1, 12).filter(k => gcd(k, 12) === 1), [1, 5, 7, 11]); const mod = (a, n, m) => range(1, n).reduce(r => r * a % m, 1); eq([mod(2, 1000, 13), mod(2, 10, 341), mod(2, 340, 341)], [3, 1, 1]);
  for (const n of [3, 10]) near(Math.max(...range(0, 20000).map(k => (k / 20000) ** n * (1 - k / 20000))), (n / (n + 1)) ** n / (n + 1), 1e-6); near(I(x => 900 * x * exp(-30 * x), 0, 1), 1 - 31 * exp(-30)); near(20 * total(1, 400000, n => 1 / (n * n + 400)) + 20 / 400000, PI / 2, 3e-2);
  near(total(1, 80, n => n / 2 ** n), 2); for (const x of [.3, -.5]) near(total(1, 200, n => n * n * x ** n), x * (1 + x) / (1 - x) ** 3); near(total(0, 200000, n => (n % 2 ? -1 : 1) / (2 * n + 1)), PI / 4, 1e-5); { let c = 1, s = 0; for (const n of range(0, 200)) { s += c / 8 ** n; c = c * (4 * n + 2) / (n + 1); if (!Number.isFinite(c)) break; } near(s, sqrt(2)); }
  near(I(t => 1 / (1 + t * t) ** 2, 0, 200, 200000), PI / 4, 1e-5); for (const x of [.5, 2]) near(I(t => exp(-t * t) * cos(x * t), 0, 12), sqrt(PI) / 2 * exp(-x * x / 4));
  const x = t => 2 * exp(5 * t) + exp(2 * t), y = t => 2 * exp(5 * t) - 2 * exp(2 * t); near(D(x, .2), 4 * x(.2) + y(.2)); near(D(y, .2), 2 * x(.2) + 3 * y(.2)); eq([x(0), y(0)], [3, 0]); const u = t => exp(2 * t) * (1 + t), v = t => -exp(2 * t) * t; near(D(u, .4), 3 * u(.4) + v(.4)); near(D(v, .4), -u(.4) + v(.4)); eq(power([[1, 1], [-1, -1]], 2), [[0, 0], [0, 0]]);
  near(exp(-5), .0067, 1e-3); near(1 - (1 - .3) ** 2, .3 * 1.7); near(6 * total(1, 6, j => 1 / j), 14.7); near(1 - .8413, .159, 1e-3); near(2 * .9772 - 1, .954, 1e-3); near(I(t => t * 2 * exp(-t) * (1 - exp(-t)), 0, 60, 20000), 1.5); near(I(t => t ** 7, 0, 1), 1 / 8);
  near(atan(1), PI / 4);
});
