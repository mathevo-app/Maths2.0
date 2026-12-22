/* Sujets blancs (barèmes et résultats recalculés), découpage d'un PDF en exercices, et route du serveur qui va chercher
   un sujet public (réseau simulé). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { SUJETS } = require("../sujets-blancs.js");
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
