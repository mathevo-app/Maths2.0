"use strict";
/* Avis des élèves : les routes du Worker (Supabase simulé), la page, et ce qu'il reste du jeu DÉRIVE retiré. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const racine = path.join(__dirname, ".."), lis = f => fs.readFileSync(path.join(racine, f), "utf8"), source = lis("backend/worker.js"), A = require("../avis.js");
const env = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "a", SUPABASE_SERVICE_ROLE_KEY: "r", STRIPE_SECRET_KEY: "k", APP_URL: "https://app.test/app", ALLOWED_ORIGIN: "https://app.test", OWNER_USER_IDS: "fabien" };

async function monde() {
  const worker = (await import("data:text/javascript," + encodeURIComponent(source + "\n//" + Math.random()))).default; let table = [], n = 0;
  const rep = (d, s = 200) => new Response(JSON.stringify(d), { status: s });
  const filtre = p => table.filter(r => ["id", "user_id", "status", "updated_at"].every(k => !p.has(k) || p.get(k) === "eq." + r[k]));
  const faux = async (url, init = {}) => {
    const u = new URL(url), m = init.method || "GET";
    if (u.pathname === "/auth/v1/user") { const t = (init.headers.Authorization || "").slice(7); return t ? rep({ id: t }) : rep({}, 401); }
    assert.ok(u.pathname.endsWith("/app_reviews"), url);
    if (m === "GET") return rep(filtre(u.searchParams).sort((a, b) => b.updated_at.localeCompare(a.updated_at)));
    if (m === "DELETE") { const x = filtre(u.searchParams); table = table.filter(r => !x.includes(r)); return new Response(null, { status: 204 }); }
    const corps = JSON.parse(init.body);
    if (m === "PATCH") { const x = filtre(u.searchParams); x.forEach(r => Object.assign(r, corps)); return rep(x); }
    assert.equal(u.searchParams.get("on_conflict"), "user_id"); let r = table.find(x => x.user_id === corps.user_id);
    if (!r) table.push(r = { id: "00000000-0000-4000-8000-" + String(++n).padStart(12, "0") }); return rep([Object.assign(r, corps)]);
  };
  const appel = async (route, corps, jeton, method = "POST") => {
    const vrai = globalThis.fetch, log = console.error; globalThis.fetch = faux; console.error = () => {};
    try { const r = await worker.fetch(new Request("https://w.test/api/avis" + route, { method, headers: jeton ? { Authorization: "Bearer " + jeton } : {}, ...(method === "POST" ? { body: JSON.stringify(corps || {}) } : {}) }), env); return { http: r.status, ...(await r.json()) }; }
    finally { globalThis.fetch = vrai; console.error = log; }
  };
  return { appel, publics: () => appel("", null, "", "GET"), table: () => table };
}
const bon = (o = {}) => ({ rating: 4, message: "Utile pour réviser.", firstName: "Léa", ...o });

test("un avis attend sa relecture, puis il est publié sans rien dire du compte", async () => {
  const w = await monde(); assert.deepEqual(await w.publics(), { http: 200, count: 0, average: null, split: [0, 0, 0, 0, 0], reviews: [] });
  assert.equal((await w.appel("/envoie", bon(), "u1")).review.status, "pending"); assert.equal((await w.publics()).count, 0);
  const [r] = (await w.appel("/relecture", {}, "fabien")).reviews; assert.equal((await w.appel("/decide", { id: r.id, version: r.version, status: "published", reply: "Merci" }, "fabien")).http, 200);
  await w.appel("/envoie", bon({ rating: 1, firstName: "", message: "" }), "u2"); const s = (await w.appel("/relecture", {}, "fabien")).reviews.find(x => x.rating === 1); await w.appel("/decide", { id: s.id, version: s.version, status: "published" }, "fabien");
  const p = await w.publics(); assert.equal(p.count, 2); assert.equal(p.average, 2.5); assert.deepEqual(p.split, [1, 0, 0, 1, 0]);
  for (const x of p.reviews) assert.deepEqual(Object.keys(x).sort(), ["date", "firstName", "message", "rating", "reply"]); assert.doesNotMatch(JSON.stringify(p), /u1|u2|0000-4000/);
});

test("un seul avis par compte ; modifié, il repasse en relecture ; retiré, il disparaît", async () => {
  const w = await monde(); await w.appel("/envoie", bon(), "u1"); w.table()[0].status = "published"; w.table()[0].reply = "Merci";
  const r = (await w.appel("/envoie", bon({ rating: 2 }), "u1")).review; assert.equal(w.table().length, 1); assert.equal(r.status, "pending"); assert.equal(r.reply, "", "la réponse portait sur l'ancien texte"); assert.equal((await w.publics()).count, 0);
  assert.equal((await w.appel("/mien", {}, "u2")).review, null); await w.appel("/retire", {}, "u2"); assert.equal(w.table().length, 1); await w.appel("/retire", {}, "u1"); assert.equal(w.table().length, 0);
});

test("refusés : note absente ou truquée, coordonnées, nom complet, visiteur, propriétaire", async () => {
  const w = await monde(), refuse = async (o, jeton = "u" + Math.random()) => (await w.appel("/envoie", bon(o), jeton)).http;
  for (const rating of [0, 6, 4.5, "5", null, undefined]) assert.equal(await refuse({ rating }), 400, String(rating));
  for (const message of ["voir https://x.test", "www.x.test", "écris à a@b.fr", "appelle le 06 12 34 56 78", "x".repeat(601)]) assert.equal(await refuse({ message }), 400, message.slice(0, 30));
  for (const firstName of ["Léa Martin", "lea2008", "<b>", "x".repeat(21)]) assert.equal(await refuse({ firstName }), 400, firstName);
  assert.equal(await refuse({}, ""), 401); assert.equal(await refuse({}, "fabien"), 403); assert.equal(w.table().length, 0);
  for (const firstName of ["Jean-Noël", "D’Arcy", ""]) assert.equal(await refuse({ firstName, message: "20/20 au contrôle, 2x+1=5" }), 200, firstName);
});

test("relecture : propriétaire seulement, motif obligatoire, jamais un texte modifié entre-temps", async () => {
  const w = await monde(); await w.appel("/envoie", bon(), "u1"); const [r] = (await w.appel("/relecture", {}, "fabien")).reviews, d = (o, j = "fabien") => w.appel("/decide", { id: r.id, version: r.version, status: "refused", reason: "pub", ...o }, j);
  assert.equal((await w.appel("/relecture", {}, "u1")).http, 403); assert.equal((await d({}, "u1")).http, 403);
  for (const o of [{ reason: "" }, { reason: "mauvaise note" }, { reason: "toString" }, { status: "pending" }, { id: "1&user_id=eq.u1" }]) assert.equal((await d(o)).http, 400, JSON.stringify(o));
  assert.equal((await d({ version: "2020-01-01T00:00:00.000Z" })).http, 409); assert.equal(w.table()[0].status, "pending");
  assert.equal((await d({})).http, 200); const m = (await w.appel("/mien", {}, "u1")).review; assert.equal(m.status, "refused"); assert.equal(m.reason, "Publicité ou lien");
});

test("page : répartition, démonstration réservée au poste local, traductions, confidentialité", () => {
  assert.deepEqual(A.barres([1, 0, 0, 0, 3]).map(b => b.part), [75, 0, 0, 0, 25]); assert.ok(A.barres([0, 0, 0, 0, 0]).every(b => b.part === 0));
  const js = lis("avis.js"); assert.match(js, /const DEMO = \/\^\(localhost/); assert.match(js, /ces avis sont fictifs/);
  const loc = lis("locales-atelier.js"); for (const n of A.NOMS.slice(1)) assert.ok(loc.includes('["' + n + '",'), n);
  assert.match(lis("privacy.html"), /<p id="avis">/); assert.match(lis("backend/schema.sql"), /app_reviews enable row level security/); assert.match(lis("app.html"), /data-view="avis"/);
});

test("invitation : après un vrai usage, deux fois au plus, sans jamais trier les contents", () => {
  const t0 = Date.UTC(2027, 0, 20), jour = 864e5, i = (jours, memo) => A.peutInviter({ jours, memo, maintenant: t0 }), actif = { a: 12, b: 10, c: 8 };
  assert.equal(i(actif), true); assert.equal(i({}), false); assert.equal(i(undefined), false); assert.equal(i({ a: 60 }), false, "un seul jour"); assert.equal(i({ a: 5, b: 5, c: 5 }), false, "trop peu"); assert.equal(i({ a: 40, b: 0, c: 0 }), false);
  assert.equal(i(actif, { fini: true }), false); assert.equal(i(actif, { tard: t0 - 3 * jour, fois: 1 }), false); assert.equal(i(actif, { tard: t0 - 15 * jour, fois: 1 }), true); assert.equal(i(actif, { tard: t0 - 90 * jour, fois: 2 }), false);
  const js = lis("avis.js"), bloc = js.slice(js.indexOf("Invitation sur l'accueil ----")); assert.doesNotMatch(bloc.slice(0, bloc.indexOf("const ouverte")), /Number\(b\.dataset\.note\)\s*[<>]/, "aucun tri selon la note");
  assert.match(lis("accueil.js"), /id="homeAvis"/);
});

test("DÉRIVE retiré : plus aucune annonce, l'ancienne adresse ramène à MathEvo", () => {
  for (const f of ["app.html", "plans.js", "premium-preview.js", "recherche.js", "acces.js", "privacy.html", "locales-atelier.js"]) assert.doesNotMatch(lis(f), /DÉRIVE|data-reserve="derive"/, f);
  assert.match(lis("derive/index.html"), /url=\.\.\/app\.html/); assert.match(lis("derive/sw.js"), /registration\.unregister\(\)/);
});
