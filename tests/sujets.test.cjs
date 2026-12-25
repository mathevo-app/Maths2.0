/* Sujets blancs (barèmes et résultats recalculés), découpage d'un PDF en exercices, et route du serveur qui va chercher
   un sujet public (réseau simulé). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { SUJETS } = require("../sujets-blancs-2.js"); // la première série et la seconde
const { split, linesOf, pointsOf } = require("../sujets.js");

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b)), a + " ≠ " + b);
const I = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const D = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const { sqrt, exp, log, cos, sin, tan, atan, PI, E } = Math;

test("sujets blancs : barèmes sur 20, énoncés et corrigés complets", () => {
  assert.equal(new Set(SUJETS.map(s => s.id)).size, SUJETS.length);
  for (const level of ["3ème", "Seconde", "Première", "Terminale", "L1", "Sup", "Spé"]) assert.ok(SUJETS.some(s => s.niveaux.includes(level)), "aucun sujet : " + level);
  for (const s of SUJETS) {
    near(s.parties.reduce((t, p) => t + p.points, 0), 20);
    for (const p of s.parties) {
      near(p.questions.reduce((t, q) => t + q[1], 0), p.points);
      for (const text of [p.intro || "", ...p.questions.flatMap(q => [q[0], q[2]])]) {
        assert.equal((text.match(/\$/g) || []).length % 2, 0, s.id + " : " + text);
        const braces = text.replace(/\\[{}]/g, "");
        assert.equal(braces.split("{").length, braces.split("}").length, s.id + " : " + text);
      }
    }
  }
});

test("sujets blancs : résultats recalculés", () => {
  near(3 / 4 + 1 / 6, 11 / 12); near(80 * .85, 68); near(Math.hypot(4.5, 6), 7.5); assert.equal(Math.round(atan(6 / 4.5) * 180 / PI), 53); near(13.5 - 1.5, 12); near(42 / 112, 3 / 8); near(.4 * 200, 30 + .25 * 200); near(30 + 75, 105);
  near(sqrt(50) - sqrt(18), 2 * sqrt(2)); near(4 * 2 + 2 * -4, 0); near((80 + 66 - 36) / 150, 11 / 15); near(180 * .9 / 150, 1.08); [1, 3].forEach(x => near(x * x - 4 * x + 3, 0));
  near(1.25 * .8, 1); { let u = 200; for (let n = 0; n < 15; n++) { near(u, 300 - 100 * .9 ** n); u = .9 * u + 30; } } const f = x => x ** 3 - 6 * x * x + 9 * x + 2; assert.deepEqual([0, 1, 2, 3, 5].map(f), [2, 6, 4, 2, 22]); near(D(f, 2), -3); { let c = 0; for (let x = 0; x < 5; x += .01) if ((f(x) - 5) * (f(x + .01) - 5) < 0) c++; assert.equal(c, 3); } near(.36 / .39, 12 / 13);
  const r = .04 * .95 + .96 * .02; near(r, .0572); near(.038 / r, .664, 1e-3); near(1 - (1 - r) ** 20 - 20 * r * (1 - r) ** 19, .319, 1e-3); { let n = 1; while (1 - (1 - r) ** n <= .99) n++; assert.equal(n, 79); } { let u = 1; for (let i = 0; i < 20000; i++) u = log(1 + u); assert.ok(u > 0 && u < 2e-4); }
  for (const [x, y, z] of [[1, 0, 2], [3, 1, 0], [0, 2, 1], [2, 3, -1]]) near(3 * x + 4 * y + 5 * z, 13); near(Math.hypot(3, 4, 5), 5 * sqrt(2)); near(sqrt(9 * 6 - 4) / 2, 5 * sqrt(2) / 2);
  { const a = [2, 1, -2], b = [-1, 2, -1], c = [4, 7, 2], det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); near(Math.abs(det) / 6, 25 / 3); }
  const g = x => (x + 2) * exp(-x); near(D(g, .7), -1.7 * exp(-.7)); near(g(-1), E); near(D(x => D(g, x, 1e-4), .7, 1e-4), .7 * exp(-.7), 1e-5); near(I(g, 0, 1), 3 - 4 / E);
  const mul = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0))), A = [[2, 0, 1], [1, 1, 1], [0, 0, 1]], N = [[1, 0, 1], [1, 0, 1], [0, 0, 0]]; assert.deepEqual(mul(N, N), N); let P = A; for (let n = 2; n < 7; n++) { P = mul(P, A); assert.deepEqual(P, N.map((l, i) => l.map((x, j) => (2 ** n - 1) * x + (i === j ? 1 : 0)))); } assert.deepEqual(mul(A, N.map((l, i) => l.map((x, j) => (i === j ? 1 : 0) - x / 2))), [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
  for (const x of [.4, 3]) near((x + 1) ** 2 + 2 * (x + 1) - x * x - 2 * x, 2 * x + 3); for (const t of [0, 1.5]) { assert.deepEqual([t + 1 - t, t + 2 - t, t + 4 - t], [1, 2, 4]); near(2 * (1 - t) + 2 * t, 2); near(4 * (1 - t) + 4 * t, 4); }
  near(sqrt(1e12 + 3e6) - 1e6, 1.5, 1e-4); near((1 - cos(1e-3)) / (1e-3 * sin(1e-3)), .5, 1e-5); { let u = 0, n = 0; while (Math.abs(u - 2) > 1e-3) { u = sqrt(u + 2); n++; } assert.ok(n <= 11); } near(I(x => x ? x * log(x) : 0, 0, 1, 40000), -.25, 1e-6); { const h = x => x * log(x); let c = 0; for (let x = .001; x < 3; x += .001) if ((h(x) + .25) * (h(x + .001) + .25) < 0) c++; assert.equal(c, 2); }
  const k = x => log(1 + x) / (1 + x), t = 1e-2; near((k(t) - t + 1.5 * t * t) / t ** 3, 11 / 6, 3e-2); near(I(k, 0, 1), log(2) ** 2 / 2);
  const J = n => I(x => (1 - x * x) ** n, 0, 1), fact = n => n <= 1 ? 1 : n * fact(n - 1); for (const n of [1, 2, 5]) near(J(n), 4 ** n * fact(n) ** 2 / fact(2 * n + 1)); { let s = 0; for (let n = 0; n < 60; n++) s += J(n) / 2 ** n; near(s, PI / 2); }
  near(1 / 2 + 1 / 2 + 1 / 5, 6 / 5); for (const p of [.3, .7]) { let same = 0, less = 0; for (let a = 1; a < 200; a++) { const w = (1 - p) ** (a - 1) * p; same += w * w; less += w * (1 - p) ** a; } near(same, p / (2 - p)); near(less, (1 - p) / (2 - p)); }
  void tan;
});

test("sujets blancs, seconde série : résultats recalculés", () => {
  const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), a + " ≠ " + b), fact = n => n < 2 ? 1 : n * fact(n - 1), C = (n, k) => k < 0 || k > n ? 0 : fact(n) / fact(k) / fact(n - k);
  // Brevet n° 2
  close(-7 - -3 * 2, -1); close((2 / 5) / (3 / 10), 4 / 3); close(5 * 4 - 3, 2 * 4 + 9); close(2 * 9 * 5, 90); for (const x of [.7, -3]) close((x + 4) * (x - 2), x * x + 2 * x - 8);
  assert.equal(Math.round(Math.hypot(4.2, .35) * 100), 421); assert.equal(Math.round(.35 / 4.2 * 1000), 83); assert.equal(Math.round(atan(.35 / 4.2) * 1800 / PI), 48);
  { let n = 1; while (2.5 * n + 30 >= 5 * n) n++; assert.equal(n, 13); } const cross = [14, 17, 15, 12, 19, 16, 15, 21, 15]; close(cross.reduce((a, b) => a + b) / 9, 16); assert.equal(cross.slice().sort((a, b) => a - b)[4], 15); close((144 + 26) / 10, 17);
  close(I(x => PI * (x / 12 * 3) ** 2, 0, 12), 36 * PI); close(I(x => PI * (9 - x * x), 0, 3), 18 * PI); assert.deepEqual([36 * PI, 54 * PI].map(v => Math.round(v * 10) / 10), [113.1, 169.6]);
  // Contrôle commun n° 2
  for (const x of [1.3, -2]) { close((2 * x - 3) ** 2 - (x + 1) * (x - 1), 3 * x * x - 12 * x + 10); close((3 * x - 4) * (3 * x + 4), 9 * x * x - 16); close((x - 1) ** 2 - 4, x * x - 2 * x - 3); close((x - 3) * (x + 1), x * x - 2 * x - 3); }
  for (const [x, ok] of [[-4, true], [-2, false], [0, false], [1, true], [5, true]]) assert.equal((x - 1) / (2 * x + 6) >= 0, ok);
  { const [A, B, K, D2] = [[-1, 2], [3, 4], [5, 0], [1, -2]], d = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2; assert.deepEqual([d(A, B), d(B, K), d(K, D2), d(D2, A), d(A, K), d(B, D2)], [20, 20, 20, 20, 40, 40]); for (const P of [A, K]) close(P[1], -P[0] / 3 + 5 / 3); }
  for (let x = -2; x <= 4; x += .01) assert.equal(x * x - 2 * x - 3 >= -3 - 1e-9, x <= 1e-9 || x >= 2 - 1e-9, "x = " + x);
  close(60 * 1.2 * .8, 57.6); close(1.25 * .8, 1); close(.16 + .36, .52);
  // Épreuve anticipée n° 2
  close(2 / 3 - 1 / 4, 5 / 12); close(cos(2 * PI / 3), -.5); { let u = 500; for (let n = 0; n < 20; n++) { close(u, 300 + 200 * .8 ** n); u = .8 * u + 60; } }
  { const f = x => (2 * x - 1) * exp(x); for (const x of [-1.2, .4]) close(D(f, x), (2 * x + 1) * exp(x), 1e-6); close(f(-.5), -2 * exp(-.5)); assert.ok(f(-.6) > f(-.5) && f(-.4) > f(-.5)); close(f(0), -1); close(D(f, 0), 1, 1e-6); }
  { const A = [1, 1], B = [5, 3], K = [2, 5], H = [17 / 5, 11 / 5]; close(4 * 1 + 2 * 4, 12); for (const P of [A, B, H]) close(P[0] - 2 * P[1] + 1, 0); for (const P of [K, H]) close(2 * P[0] + P[1] - 9, 0); close(Math.hypot(H[0] - K[0], H[1] - K[1]), 7 * sqrt(5) / 5); close(Math.abs(4 * 4 - 2 * 1) / 2, 7); }
  // Bac n° 2
  { let u = .5; const vus = []; for (let n = 0; n < 25; n++) { vus.push(u); close(u, 3 ** n / (1 + 3 ** n)); assert.ok(u > 0 && u < 1); u = 3 * u / (1 + 2 * u); } close(vus[1], .75); close(vus[2], .9); }
  { const P = k => C(10, k) * .25 ** k * .75 ** (10 - k), E1 = f => Array.from({ length: 11 }, (_, k) => f(k) * P(k)).reduce((a, b) => a + b), G = k => 2 * k - .5 * (10 - k), m = E1(G); close(E1(k => k), 2.5); close(E1(k => k * k) - 6.25, 1.875); close(P(0), .0563, 1e-2); assert.equal(Math.round(1000 * E1(k => k >= 5 ? 1 : 0)), 78); close(m, 1.25); close(E1(k => (G(k) - m) ** 2), 11.71875); let n = 1; while (11.71875 / (.25 * n) > .05) n++; assert.equal(n, 938); }
  { const H = [9 / 7, 6 / 7, 3 / 7]; for (const [x, y, z] of [[2, 0, 0], [0, 3, 0], [0, 0, 6], H]) close(3 * x + 2 * y + z, 6); close(Math.hypot(...H), 3 * sqrt(14) / 7); close(Math.hypot(18, 12, 6) / 2, 3 * sqrt(14)); close(3 * sqrt(14) * 3 * sqrt(14) / 7 / 3, 6); }
  { const f = x => (1 + log(x)) / x; for (const x of [.4, 2.5]) close(D(f, x), -log(x) / x ** 2, 1e-6); close(I(f, 1 / E, E), 2, 1e-7); let c = 0; for (let x = .05; x < 12; x += .001) if ((f(x) - .5) * (f(x + .001) - .5) < 0) c++; assert.equal(c, 2); assert.ok(f(1e6) < .5); }
  // Partiel de fondements
  for (let x = -3; x <= 5; x += .01) { const y = x * x - 2 * x, dans = (x > -1 && x < 0) || (x > 2 && x < 3); if (Math.min(...[-1, 0, 2, 3].map(b => Math.abs(x - b))) > 1e-3) assert.equal(y > 0 && y < 3, dans, "x = " + x); }
  { const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c]; let z = [1, 0]; for (let k = 0; k < 6; k++) z = mul(z, [1, sqrt(3)]); close(z[0], 64); close(z[1], 0); for (const r of [[2, 0], [1, 1]]) { const c = mul(r, r), l = mul([3, 1], r); close(c[0] - l[0] + 2, 0); close(c[1] - l[1] + 2, 0); } for (const r of [[sqrt(3), 1], [-sqrt(3), 1], [0, -2]]) { const c = mul(mul(r, r), r); close(c[0], 0); close(c[1], 8); } }
  for (const t of [.3, 2]) close(cos(t) ** 3, (cos(3 * t) + 3 * cos(t)) / 4);
  close(5 * 4 * 3 / (8 * 7 * 6), 5 / 28); close(5 / 8 * 3 / 7 + 3 / 8 * 2 / 7, 3 / 8); close((15 / 56) / (21 / 56), 5 / 7); assert.deepEqual([0, 1, 2, 3].map(k => C(3, k) * C(5, 3 - k)), [10, 30, 15, 1]); close((30 + 30 + 3) / 56, 9 / 8);
  for (const n of [1, 4, 7]) { let a = 0, b = 0, c = 0; for (let k = 1; k <= n; k++) { a += k * fact(k); c += 1 / (k * (k + 1)); } for (let k = 0; k <= n; k++) b += C(n, k) * 2 ** k; close(a, fact(n + 1) - 1); close(b, 3 ** n); close(c, n / (n + 1)); }
  // Devoir de Spé n° 2
  { const S = x => { let s = 0; for (let n = 1; n < 4000; n++) s += x ** n / (n * (n + 1)); return s; }; for (const x of [-.7, .2, .9]) close(S(x), 1 + (1 - x) / x * log(1 - x), 1e-8); close(S(-1), 1 - 2 * log(2), 1e-6); close(S(1), 1, 1e-3); }
  { const u = [0, 1, 5]; for (let n = 0; n < 12; n++) u.push(6 * u[n + 2] - 11 * u[n + 1] + 6 * u[n]); u.forEach((x, n) => close(x, 3 ** n - 2 ** n)); for (const l of [1, 2, 3]) { close(l ** 3 - 6 * l * l + 11 * l - 6, 0); close(6 - 11 * l + 6 * l * l, l ** 3); } }
  { const L = 2.3, p = .35, Po = (l, k) => exp(-l) * l ** k / fact(k); for (const k of [0, 2, 4]) { let s = 0; for (let n = k; n < 60; n++) s += Po(L, n) * C(n, k) * p ** k * (1 - p) ** (n - k); close(s, Po(L * p, k)); for (const l of [0, 3]) close(Po(L, k + l) * C(k + l, k) * p ** k * (1 - p) ** l, Po(L * p, k) * Po(L * (1 - p), l)); } }
});

test("découpage d'un sujet en exercices", () => {
  const bac = split([["BACCALAURÉAT GÉNÉRAL", "Le sujet comporte 4 exercices indépendants.", "Exercice 1 (5 points)", "Une usine fabrique…"], ["Partie B", "suite de l’exercice 1", "Exercice 2 5 points", "On considère la suite"], ["EXERCICE 3 (6 points)", "Dans l’espace"], ["Exercice 4", "(4 points)", "Soit f"]]);
  assert.deepEqual(bac.map(p => p.titre), ["Exercice 1", "Exercice 2", "Exercice 3", "Exercice 4"]);
  assert.deepEqual(bac.map(p => p.points), [5, 5, 6, 4]);
  assert.deepEqual(bac.map(p => p.pages), [[1], [2], [3], [4]]);
  const long = split([["Exercice 1", "x"], ["En-tête", "suite de l’exercice, avec assez de texte pour que la page compte vraiment dans l’envoi à l’IA, donc on la garde"], ["En-tête", "Exercice 2", "y"]]);
  assert.deepEqual(long.map(p => p.pages), [[1, 2], [3]]);
  assert.ok(bac[0].texte.includes("suite de l’exercice 1") && !bac[0].texte.includes("On considère la suite"));
  const eam = split([["Page de garde", "Le sujet comporte 6 pages"], ["PREMIÈRE PARTIE : AUTOMATISMES (6 points)", ...Array.from({ length: 9 }, (_, i) => "Question " + i + " : choisir la bonne réponse parmi les quatre")], ["DEUXIÈME PARTIE (14 points)", "Exercice 1 (5 points)", "a", "Exercice 2 (9 points)", "b"]]);
  assert.deepEqual(eam.map(p => [p.titre, p.points]), [["Automatismes", 6], ["Exercice 1", 5], ["Exercice 2", 9]]);
  assert.deepEqual(split([["Problème 1", "a"], ["Problème 2", "b"]]).map(p => p.titre), ["Problème 1", "Problème 2"]);
  assert.deepEqual(split([["Partie I", "a", "Partie II", "b"]]).map(p => p.titre), ["Partie I", "Partie II"]);
  assert.deepEqual(split([["Un devoir sans titre", "1. Calculer"]]).map(p => p.titre), ["Sujet entier"]);
  assert.equal(split([["Exercice 1", "x", "Exercice 2 : on reprend les données de l’exercice précédent pour étudier une autre situation avec soin", "y"]]).length, 1, "un renvoi dans une phrase n'est pas un titre");
  assert.equal(pointsOf("Exercice 2 (4,5 points)"), 4.5);
  assert.deepEqual(linesOf([{ str: "monde", transform: [1, 0, 0, 1, 50, 700], width: 30 }, { str: "Bonjour", transform: [1, 0, 0, 1, 10, 701], width: 35 }, { str: "fin", transform: [1, 0, 0, 1, 10, 600], width: 10 }]), ["Bonjour monde", "fin"]);
});

/* ---------- Serveur ---------- */
const PDF = new TextEncoder().encode("%PDF-1.7\n…");
async function importer(url, sites, { token = "bon", user = "u" + Math.random() } = {}) {
  const source = fs.readFileSync(path.resolve(__dirname, "..", "backend", "tutor-worker.js"), "utf8");
  const worker = (await import("data:text/javascript," + encodeURIComponent(source))).default;
  const env = { SUPABASE_URL: "https://base.supabase.co", SUPABASE_ANON_KEY: "k", BILLING: { fetch: async () => { throw new Error("inutile"); } } };
  const real = globalThis.fetch, asked = [];
  globalThis.fetch = async (target, options = {}) => {
    if (String(target).startsWith("https://base.supabase.co")) return new Response(JSON.stringify(options.headers.Authorization === "Bearer bon" ? { id: user } : {}), { status: options.headers.Authorization === "Bearer bon" ? 200 : 401 });
    asked.push([String(target), options]);
    const site = sites[String(target)];
    if (!site) throw new Error("site muet");
    return site();
  };
  try {
    const response = await worker.fetch(new Request("https://w.test/api/subject", { method: "POST", headers: token ? { Authorization: "Bearer " + token } : {}, body: JSON.stringify({ url }) }), env);
    const type = response.headers.get("Content-Type") || "";
    return { status: response.status, type, asked, headers: response.headers, ...(type.includes("json") ? await response.json() : { size: (await response.arrayBuffer()).byteLength }) };
  } finally { globalThis.fetch = real; }
}

test("serveur : un PDF public est rapporté, sans transmettre d'identifiant au site", async () => {
  const url = "https://www.education.gouv.fr/sujet.pdf";
  const r = await importer(url, { [url]: () => new Response(PDF, { headers: { "Content-Type": "application/pdf" } }) });
  assert.deepEqual([r.status, r.type, r.size], [200, "application/pdf", PDF.length]);
  assert.ok(r.headers.get("Access-Control-Allow-Origin") && r.headers.get("X-Content-Type-Options") === "nosniff");
  const sent = JSON.stringify(r.asked[0][1].headers);
  assert.ok(!/bon|Authorization|Cookie/i.test(sent), sent);
  assert.equal(r.asked[0][1].redirect, "manual");
  for (const value of Object.values(r.asked[0][1].headers)) assert.ok(/^[\x20-\x7e]+$/.test(value), "en-tête non ASCII, refusé par certains sites");
});

test("serveur : une page d'annales donne la liste de ses PDF", async () => {
  const url = "https://annales.fr/bac/index.html";
  const r = await importer(url, { [url]: () => new Response('<a href="/IMG/pdf/metropole_2026.pdf">M&eacute;tropole <b>2026</b></a><a href="asie-2026.pdf">pdf</a><a href="/IMG/pdf/metropole_2026.pdf">bis</a><a href="http://127.0.0.1/x.pdf">x</a><a href="page.html">autre</a><a href="/mp/2026-maths1.pdf">Rapport</a>', { headers: { "Content-Type": "text/html" } }) });
  assert.deepEqual(r.links, [{ url: "https://annales.fr/IMG/pdf/metropole_2026.pdf", title: "Métropole 2026" }, { url: "https://annales.fr/bac/asie-2026.pdf", title: "asie 2026" }, { url: "https://annales.fr/mp/2026-maths1.pdf", title: "2026 maths1 · Rapport" }]);
});

test("serveur : adresses internes refusées, y compris après une redirection", async () => {
  for (const url of ["http://site.fr/a.pdf", "https://localhost/a.pdf", "https://127.0.0.1/a.pdf", "https://0x7f.1/a.pdf", "https://[::1]/a.pdf", "https://10.0.0.8/a.pdf", "https://serveur/a.pdf", "https://nas.local/a.pdf", "https://moi:secret@site.fr/a.pdf", "https://site.fr:8443/a.pdf", "https://mathevo-billing.mathevoapp.workers.dev/a.pdf", "file:///etc/passwd", "n'importe quoi"]) {
    const r = await importer(url, {});
    assert.deepEqual([r.status, r.asked.length], [400, 0], url);
  }
  const start = "https://site.fr/a.pdf";
  const r = await importer(start, { [start]: () => new Response(null, { status: 302, headers: { Location: "https://169.254.169.254/latest" } }) });
  assert.deepEqual([r.status, r.asked.length], [400, 1]);
});

test("serveur : redirection normale suivie, boucle arrêtée", async () => {
  const a = "https://site.fr/a.pdf", b = "https://cdn.site.fr/b.pdf";
  assert.equal((await importer(a, { [a]: () => new Response(null, { status: 301, headers: { Location: b } }), [b]: () => new Response(PDF, { headers: { "Content-Type": "application/octet-stream" } }) })).type, "application/pdf");
  const loop = await importer(a, { [a]: () => new Response(null, { status: 302, headers: { Location: a } }) });
  assert.equal(loop.status, 502); assert.ok(loop.asked.length <= 7);
});

test("serveur : refus du site, fichier trop lourd, mauvais type, compte obligatoire", async () => {
  const url = "https://site.fr/a.pdf";
  const refused = await importer(url, { [url]: () => new Response("non", { status: 403 }) });
  assert.deepEqual([refused.status, refused.code], [502, "refused"]);
  assert.equal((await importer(url, { [url]: () => new Response(null, { status: 404 }) })).status, 404);
  assert.equal((await importer(url, { [url]: () => new Response(PDF, { headers: { "Content-Type": "application/pdf", "Content-Length": "99999999" } }) })).status, 413);
  assert.equal((await importer(url, { [url]: () => new Response(new Uint8Array(21 * 1024 * 1024), { headers: { "Content-Type": "application/pdf" } }) })).status, 413);
  assert.equal((await importer(url, { [url]: () => new Response("MZ programme", { headers: { "Content-Type": "application/octet-stream" } }) })).status, 415);
  assert.equal((await importer(url, {})).status, 504);
  for (const token of ["", "faux"]) { const r = await importer(url, {}, { token }); assert.deepEqual([r.status, r.asked.length], [401, 0]); }
  for (const r of [refused]) assert.ok(!/cors|worker|proxy|fetch/i.test(r.error), "jargon montré à l'élève");
});
