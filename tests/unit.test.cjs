"use strict";
/* Tests unitaires sans dépendance : node --test tests/unit.test.cjs
   Les services Stripe et Supabase sont remplacés par des réponses fictives. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const Store = require("../store.js");

const root = path.resolve(__dirname, "..");
const blank = () => ({ solved: [], attempts: {}, reviews: {}, drafts: {}, notes: {}, streak: 0 });
function memory(initial = {}, options = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem(key, value) { if (options.full) throw new Error("QuotaExceededError"); data.set(key, String(value)); },
    removeItem: key => data.delete(key)
  };
}

test("une sauvegarde valide est complétée avec les champs manquants", () => {
  const { state, problem } = Store.load(memory({ [Store.KEY]: '{"solved":["a"]}' }), blank);
  assert.equal(problem, null);
  assert.deepEqual(state.solved, ["a"]);
  assert.deepEqual(state.drafts, {});
});

test("une sauvegarde illisible est mise de côté, pas perdue", () => {
  for (const raw of ["{abîmé", "[1,2]", "42"]) {
    const storage = memory({ [Store.KEY]: raw });
    const { problem } = Store.load(storage, blank);
    assert.equal(problem, "unreadable", raw);
    Store.persist(storage, blank());
    assert.equal(storage.data.get(Store.CORRUPT_KEY), raw);
  }
});

test("une valeur inattendue dans la sauvegarde est écartée, le reste est intact", () => {
  const training = {
    skills: { a: { n: 3, ok: 2, last: [1, 0, 1], d: 2, t: 5 } }, days: { "2026-12-24": 4 }, best: { Terminale: 12 }, corrigees: 2, jour: { k: "2026-12-24", lv: "Terminale", ok: true, s: 20 },
    lus: { "term-logarithm": { v: [0, 1], n: 6 } }, fiches: { "term-logarithm": { t: 5, su: 3, n: 8 } }, preuves: { "term-logarithm/x": { t: 5, ok: false } }, tampons: { "term-logarithm": 5 }, blancs: { "bac-1": { score: 12, at: 5 } },
    carnet: { "a:7": { id: "a", s: 7, d: 1, r: "3", t: 5, j: 20000, p: 1, n: 1 } }, controles: [{ t: 5, n: 12.5, nom: "Contrôle", f: "controle", ch: ["term-logarithm"], q: [["a", 7, 1, 2, "3"]] }], vraies: [{ t: 5, d: "2026-12-20", n: 14, ch: [] }], futur: { x: 1 }
  };
  const ouvre = t => Store.load(memory({ [Store.KEY]: JSON.stringify({ ...blank(), training: t }) }), blank).state.training;
  assert.deepEqual(ouvre(training), training, "une sauvegarde correcte ressort identique");
  for (const cle of Object.keys(training).filter(k => k !== "futur")) for (const absurde of ["x", 5, [null], [5, "a", {}], { a: null }, { a: "x" }, { a: {} }, [{ t: "x", n: "y", ch: 5 }]]) {
    const t = ouvre({ ...training, [cle]: absurde }); if (cle === "corrigees" && absurde === 5) continue;
    for (const autre of Object.keys(training)) if (autre !== cle) assert.deepEqual(t[autre], training[autre], cle + " ne doit pas toucher " + autre);
    if (Array.isArray(training[cle])) assert.deepEqual(t[cle], [], cle + " ← " + JSON.stringify(absurde));
    else if (["skills", "lus", "fiches", "carnet", "blancs", "days", "best", "tampons"].includes(cle)) assert.deepEqual(t[cle], {}, cle + " ← " + JSON.stringify(absurde));
  }
  for (const absurde of ["x", 5, [], null]) assert.deepEqual(ouvre(absurde), { skills: {}, days: {}, best: {} });
  // Une liste remplacée par autre chose reprend sa valeur de départ.
  const abime = Store.load(memory({ [Store.KEY]: JSON.stringify({ solved: "x", attempts: [1], reviews: null, drafts: { e: "texte" }, streak: 3 }) }), blank).state;
  assert.deepEqual(abime, { ...blank(), drafts: { e: "texte" }, streak: 3 });
});

test("un stockage saturé est signalé sans lever d'exception", () => {
  assert.equal(Store.persist(memory({}, { full: true }), blank()).ok, false);
});

test("les champs automatiques et les carnets vides ne comptent pas comme du travail", () => {
  const empty = { ...blank(), streak: 3, lastDay: "x", updatedAt: "y", notes: { "exercise:a": { text: "", pages: [null] } }, drafts: { a: " " } };
  assert.equal(Store.hasContent(empty), false);
  assert.equal(Store.fingerprint(empty), Store.fingerprint(blank()));
  assert.equal(Store.hasContent({ ...blank(), solved: ["a"] }), true);
});

test("synchronisation : les nouvelles activités comptent, sans changer l’empreinte des comptes existants", () => {
  const ancien = { solved: ["x-1"], training: { skills: { signes: { n: 3 } }, days: { "2026-12-20": 4 }, best: { mix: 8 } } };
  // Une activité vide ne compte pas : un compte déjà synchronisé n’a rien à renvoyer.
  assert.equal(Store.fingerprint(ancien), Store.fingerprint({ ...ancien, training: { ...ancien.training, lus: {}, controles: [], carnet: {}, fiches: {} } }));
  for (const [cle, valeur] of [["lus", { "term-sequences": { v: [0], n: 9 } }], ["controles", [{ n: 14 }]], ["vraies", [{ n: 12 }]], ["fiches", { limits: 1 }], ["preuves", { p1: 1 }], ["tampons", { limits: 1 }], ["carnet", { "a:1": { id: "a" } }]]) {
    assert.notEqual(Store.fingerprint(ancien), Store.fingerprint({ ...ancien, training: { ...ancien.training, [cle]: valeur } }), cle);
    assert.equal(Store.hasContent({ training: { [cle]: valeur } }), true, cle);
  }
});

test("synchronisation : un appareil vide n'écrase jamais le compte", () => {
  const cloud = { state: { ...blank(), solved: ["a"] }, updated_at: "t1" };
  const fresh = { ...blank(), updatedAt: new Date().toISOString(), streak: 1 };
  assert.equal(Store.decideSync({ local: fresh, cloud, meta: null, userId: "u" }), "pull");
});

test("synchronisation : au moindre doute, conflit", () => {
  const A = { ...blank(), solved: ["a"] }, B = { ...blank(), solved: ["b"] }, C = { ...blank(), solved: ["c"] };
  const cloud = state => ({ state, updated_at: "t1" });
  const meta = { userId: "u", cloudUpdatedAt: "t1", fingerprint: Store.fingerprint(A) };
  assert.equal(Store.decideSync({ local: B, cloud: cloud(C), meta: null, userId: "u" }), "conflict");
  assert.equal(Store.decideSync({ local: B, cloud: cloud(A), meta, userId: "u" }), "push");
  assert.equal(Store.decideSync({ local: A, cloud: { state: C, updated_at: "t2" }, meta, userId: "u" }), "pull");
  assert.equal(Store.decideSync({ local: B, cloud: { state: C, updated_at: "t2" }, meta, userId: "u" }), "conflict");
  assert.equal(Store.decideSync({ local: A, cloud: cloud(A), meta: null, userId: "u" }), "noop");
  assert.equal(Store.decideSync({ local: A, cloud: null, meta: null, userId: "u" }), "push");
  assert.equal(Store.decideSync({ local: A, cloud: null, meta, userId: "autre" }), "conflict");
});

/* ---- Worker de paiement ---- */
const env = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "anon-test", SUPABASE_SERVICE_ROLE_KEY: "service-test", STRIPE_SECRET_KEY: "cle-fictive", STRIPE_PRICE_MONTHLY: "price_m", STRIPE_PRICE_ANNUAL: "price_a", STRIPE_WEBHOOK_SECRET: "secret-fictif", APP_URL: "https://exemple.test/Maths2.0/app.html" };
const loadWorker = async () => (await import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(path.join(root, "backend/worker.js"), "utf8") + "\n//" + Math.random()).toString("base64"))).default;
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status });

async function call(request, { row = null, stripeStatus = "active", stripeFails = false, dbFails = false } = {}) {
  const writes = [], outgoing = [], realFetch = global.fetch, realError = console.error;
  console.error = () => {};
  global.fetch = async (url, options = {}) => {
    url = String(url);
    outgoing.push({ url, body: String(options.body || "") });
    if (url.includes("/auth/v1/user")) return reply({ id: "user-1", email: "eleve@exemple.test" });
    if (url.includes("/rest/v1/")) {
      if (dbFails) return reply({ message: "DETAIL-INTERNE" }, 500);
      if (options.method === "POST") { writes.push(JSON.parse(options.body)); return reply([]); }
      return reply(row ? [row] : []);
    }
    if (url.includes("/v1/subscriptions/")) return stripeFails ? reply({ error: { message: "panne" } }, 500) : reply({ status: stripeStatus, customer: "cus_1", items: { data: [{ price: { id: "price_m" }, current_period_end: 1900000000 }] } });
    if (/api\.stripe\.com\/v1\/(subscriptions|checkout\/sessions)\?/.test(url)) return reply({ data: [] });
    if (url.includes("api.stripe.com")) return reply({ id: "cus_new", url: "https://paiement.test/session" });
    throw new Error("Appel inattendu : " + url);
  };
  try {
    const response = await (await loadWorker()).fetch(request, env);
    return { status: response.status, headers: response.headers, body: await response.json().catch(() => null), writes, outgoing };
  } finally { global.fetch = realFetch; console.error = realError; }
}
const post = (route, body = {}, token = "jeton") => new Request("https://worker.test" + route, { method: "POST", headers: token ? { Authorization: "Bearer " + token } : {}, body: JSON.stringify(body) });
function webhook(type, object, secret = env.STRIPE_WEBHOOK_SECRET) {
  const body = JSON.stringify({ type, data: { object } }), time = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac("sha256", secret).update(time + "." + body).digest("hex");
  return new Request("https://worker.test/api/stripe-webhook", { method: "POST", headers: { "Stripe-Signature": "t=" + time + ",v1=" + signature }, body });
}
const completed = { client_reference_id: "user-1", subscription: "sub_1", customer: "cus_1" };

test("webhook : si Stripe ne répond pas, rien n'est accordé et l'évènement sera renvoyé", async () => {
  const out = await call(webhook("checkout.session.completed", completed), { stripeFails: true });
  assert.equal(out.status, 500);
  assert.equal(out.writes.length, 0);
});

test("webhook : le statut écrit est celui relu chez Stripe, quel que soit l'évènement", async () => {
  const stale = await call(webhook("customer.subscription.updated", { id: "sub_1", status: "active", metadata: { supabase_user_id: "user-1" } }), { stripeStatus: "canceled" });
  assert.equal(stale.status, 200);
  assert.equal(stale.writes[0].status, "canceled");
  assert.ok(stale.writes[0].current_period_end);
});

test("webhook : un ancien abonnement terminé ne remplace pas un abonnement actif", async () => {
  const out = await call(webhook("customer.subscription.deleted", { id: "sub_ancien", metadata: { supabase_user_id: "user-1" } }), { row: { stripe_subscription_id: "sub_1", status: "active" }, stripeStatus: "canceled" });
  assert.equal(out.writes.length, 0);
});

test("webhook : une signature fausse est rejetée", async () => {
  const out = await call(webhook("checkout.session.completed", completed, "autre-secret"));
  assert.equal(out.status, 400);
  assert.equal(out.writes.length, 0);
});

test("achat : refusé pour tout abonnement déjà ouvert", async () => {
  for (const status of ["active", "trialing", "past_due", "unpaid", "incomplete", "paused"]) {
    const out = await call(post("/api/checkout", { plan: "annual_commit" }), { row: { status, stripe_customer_id: "cus_1" } });
    assert.equal(out.status, 409, status);
    assert.ok(!out.outgoing.some(c => c.url.includes("checkout/sessions")), status);
  }
});

test("achat : possible après résiliation, avec une adresse de retour valide", async () => {
  const out = await call(post("/api/checkout", { plan: "annual_commit" }), { row: { status: "canceled", stripe_customer_id: "cus_1" } });
  assert.equal(out.status, 200);
  const sent = new URLSearchParams(out.outgoing.find(c => c.url.endsWith("/checkout/sessions")).body);
  assert.equal(sent.get("success_url"), env.APP_URL + "?payment=success");
  assert.equal(sent.get("line_items[0][price]"), "price_a");
});

test("accès : sans jeton 401 ; un impayé n'est pas Premium mais reste gérable", async () => {
  assert.equal((await call(post("/api/subscription", {}, ""))).status, 401);
  const out = await call(post("/api/subscription"), { row: { status: "past_due", stripe_customer_id: "cus_1" } });
  assert.equal(out.body.active, false);
  assert.equal(out.body.manageable, true);
});

test("erreurs internes non divulguées et origine CORS sans chemin", async () => {
  const out = await call(post("/api/subscription"), { dbFails: true });
  assert.equal(out.status, 500);
  assert.ok(!JSON.stringify(out.body).includes("DETAIL-INTERNE"));
  assert.equal(out.headers.get("access-control-allow-origin"), "https://exemple.test");
});

/* ---- Absence de secrets dans les fichiers publiés ---- */
test("aucun motif de clé secrète dans les fichiers du site", () => {
  const forbidden = /sk_(live|test)_[A-Za-z0-9]{8}|rk_live_|whsec_[A-Za-z0-9]{8}|sb_secret_[A-Za-z0-9]|sk-ant-[A-Za-z0-9]|sk-proj-[A-Za-z0-9]|eyJ[A-Za-z0-9_-]{20,}\.eyJ/;
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.name === ".git" ? [] : e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
  const hits = walk(root).filter(f => /\.(js|cjs|html|json|md|sql|yml|css)$/.test(f) && !f.endsWith("unit.test.cjs")).filter(f => forbidden.test(fs.readFileSync(f, "utf8")));
  assert.deepEqual(hits, []);
});
