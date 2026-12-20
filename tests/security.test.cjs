/* Audit de sécurité du 20 déc. 2026 : tests non destructifs, Stripe, Supabase et Gemini sont simulés.
   Lancer : node --test tests/security.test.cjs */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const read = file => fs.readFileSync(path.resolve(__dirname, "..", file), "utf8");
const billingSource = read("backend/worker.js"), tutorSource = read("backend/tutor-worker.js");
const load = async source => (await import("data:text/javascript," + encodeURIComponent(source + "\n//" + Math.random()))).default;

const env = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "a", SUPABASE_SERVICE_ROLE_KEY: "r", STRIPE_SECRET_KEY: "k", STRIPE_PRICE_MONTHLY_FLEX: "price_mf", STRIPE_PRICE_ELITE_MONTHLY: "price_elite", STRIPE_WEBHOOK_SECRET: "whsec-test", APP_URL: "https://app.test/app", ALLOWED_ORIGIN: "https://app.test", OWNER_USER_IDS: "owner1" };
const reply = (data, status = 200) => new Response(JSON.stringify(data), { status });
const later = () => new Date(Date.now() + 20 * 86400000).toISOString();

// ---- Worker de facturation simulé : tables en mémoire + abonnements Stripe modifiables ----
async function billing({ elite = ["u3"], stripeSubs = {} } = {}) {
  const worker = await load(billingSource), threads = [], subs = [], seen = [];
  for (const id of elite) subs.push({ user_id: id, status: "active", price_id: "price_elite", current_period_end: later(), stripe_customer_id: "cus_" + id, stripe_subscription_id: "sub_" + id });
  const fake = async (url, init = {}) => {
    const u = new URL(url), method = init.method || "GET";
    if (u.pathname === "/auth/v1/user") { const t = (init.headers.Authorization || "").slice(7); return t ? reply({ id: t, email: t + "@test.invalid" }) : reply({}, 401); }
    if (u.host === "sb.test") {
      const table = u.pathname.split("/").pop(), uid = (u.searchParams.get("user_id") || "").slice(3);
      if (table === "coach_threads") {
        if (method === "POST") { const row = { id: "00000000-0000-4000-8000-000000000001", created_at: new Date().toISOString(), status: "open", ...JSON.parse(init.body) }; threads.push(row); return reply([row]); }
        return reply(threads.filter(t => !uid || t.user_id === uid));
      }
      if (table === "user_subscriptions") {
        if (method === "POST") { const row = JSON.parse(init.body); seen.push(row); const i = subs.findIndex(r => r.user_id === row.user_id); if (i >= 0) subs.splice(i, 1); subs.push(row); return reply([row]); }
        return reply(subs.filter(r => r.user_id === uid));
      }
      return reply([]);
    }
    if (u.pathname.startsWith("/v1/subscriptions/")) { const s = stripeSubs[u.pathname.split("/").pop()]; return s ? reply(s) : reply({}, 404); }
    return reply({});
  };
  const call = async (route, { token, body = {}, headers = {}, method = "POST", raw } = {}) => {
    const real = globalThis.fetch, log = console.error; globalThis.fetch = fake; console.error = () => {};
    try {
      const init = { method, headers: { ...(token ? { Authorization: "Bearer " + token } : {}), ...headers } };
      if (method === "POST") init.body = raw ?? JSON.stringify(body);
      const r = await worker.fetch(new Request("https://w.test" + route, init), env);
      return { status: r.status, headers: r.headers, ...(await r.json().catch(() => ({}))) };
    } finally { globalThis.fetch = real; console.error = log; }
  };
  const hook = (type, object, { secret = env.STRIPE_WEBHOOK_SECRET, age = 0 } = {}) => {
    const body = JSON.stringify({ type, data: { object } }), t = Math.floor(Date.now() / 1000) - age;
    return call("/api/stripe-webhook", { raw: body, headers: { "Stripe-Signature": "t=" + t + ",v1=" + crypto.createHmac("sha256", secret).update(t + "." + body).digest("hex") } });
  };
  return { call, hook, threads, subs, seen, stripeSubs, premium: async id => (await call("/api/ai-entitlement", { token: id })).active };
}
const stripeSub = (over = {}) => ({ id: "sub_9", status: "active", customer: "cus_9", metadata: { supabase_user_id: "u9" }, current_period_end: Math.floor(Date.now() / 1000) + 20 * 86400, items: { data: [{ price: { id: "price_mf" } }] }, ...over });
const completed = { client_reference_id: "u9", subscription: "sub_9", customer: "cus_9" };

test("webhook : un événement rejoué n'a pas d'effet en double", async () => {
  const w = await billing({ stripeSubs: { sub_9: stripeSub() } });
  assert.equal((await w.hook("checkout.session.completed", completed)).status, 200);
  assert.equal((await w.hook("checkout.session.completed", completed)).status, 200);
  assert.equal((await w.hook("customer.subscription.updated", stripeSub())).status, 200);
  assert.equal(w.subs.filter(r => r.user_id === "u9").length, 1, "une seule ligne d'abonnement");
  assert.equal(await w.premium("u9"), true);
});

test("webhook : un ancien événement « actif » reçu après la résiliation ne rouvre pas Premium", async () => {
  const w = await billing({ stripeSubs: { sub_9: stripeSub() } });
  await w.hook("customer.subscription.updated", stripeSub());
  assert.equal(await w.premium("u9"), true);
  w.stripeSubs.sub_9 = stripeSub({ status: "canceled" });          // Stripe a résilié depuis
  await w.hook("customer.subscription.deleted", stripeSub({ status: "canceled" }));
  await w.hook("customer.subscription.updated", stripeSub());      // événement ancien livré en retard : l'état est relu chez Stripe
  assert.equal(await w.premium("u9"), false);
});

test("webhook : signature absente, fausse ou trop ancienne refusée", async () => {
  const w = await billing({ stripeSubs: { sub_9: stripeSub() } });
  assert.equal((await w.hook("checkout.session.completed", completed, { secret: "autre" })).status, 400);
  assert.equal((await w.hook("checkout.session.completed", completed, { age: 3600 })).status, 400);
  assert.equal((await w.call("/api/stripe-webhook", { raw: JSON.stringify({ type: "checkout.session.completed", data: { object: completed } }) })).status, 400);
  assert.equal(await w.premium("u9"), false);
});

test("webhook : un abonnement au nom d'un autre compte n'est pas attribué", async () => {
  const w = await billing({ stripeSubs: { sub_9: stripeSub({ metadata: { supabase_user_id: "victime" } }) } });
  await w.hook("checkout.session.completed", { ...completed, client_reference_id: "attaquant" });
  assert.equal(await w.premium("attaquant"), false);
  assert.equal(await w.premium("victime"), false);
});

test("un utilisateur gratuit ne peut pas s'attribuer Premium par ses requêtes", async () => {
  const w = await billing();
  for (const body of [{ active: true, tier: "elite", status: "active" }, { user_id: "u3" }]) {
    const r = await w.call("/api/subscription", { token: "gratuit", body });
    assert.equal(r.active, false); assert.equal(r.tier, null);
  }
  assert.equal((await w.call("/api/subscription")).status, 401);
  assert.equal((await w.call("/api/portal", { token: "gratuit" })).status, 404, "pas d'abonnement : pas de portail");
});

test("coaching : le contenu envoyé est reconstruit, aucun HTML ni champ inattendu n'est conservé", async () => {
  const w = await billing();
  const evil = '"><img src=x onerror=alert(1)>';
  const body = { kind: "copie", title: "Copie : Bac blanc", payload: {
    bacId: "bac1", bacTitle: "Bac", selfScore: evil, note: "ok", injected: "<script>x</script>",
    photos: ["data:image/jpeg;base64,AAAA", 'data:image/jpeg;base64,AA" onerror="alert(1)', "javascript:alert(1)", "https://tracker.invalid/p.png", { toString: 1 }]
  } };
  assert.equal((await w.call("/api/coach/thread", { token: "u3", body })).status, 200);
  const stored = w.threads.at(-1).payload;
  assert.deepEqual(stored.photos, ["data:image/jpeg;base64,AAAA"]);
  assert.equal(stored.selfScore, 0, "un score non numérique devient 0");
  assert.equal(stored.injected, undefined);
  assert.ok(!JSON.stringify(stored).includes("onerror"));
  // Une copie sans aucune photo valide est refusée.
  const bad = await w.call("/api/coach/thread", { token: "u3", body: { ...body, payload: { photos: ["javascript:alert(1)"] } } });
  assert.equal(bad.status, 400);
});

test("coaching : le type de demande est strictement vérifié", async () => {
  const w = await billing();
  for (const kind of ["__proto__", "constructor", "toString", "hasOwnProperty", "", 7, null, ["question"]]) {
    const r = await w.call("/api/coach/thread", { token: "u3", body: { kind, title: "Titre valide", payload: {} } });
    assert.equal(r.status, 400, JSON.stringify(kind));
  }
  assert.equal(w.threads.length, 0);
});

test("coaching : les routes privées exigent un compte, l'espace propriétaire exige le propriétaire", async () => {
  const w = await billing();
  for (const route of ["/api/coach/state", "/api/coach/thread", "/api/coach/live/register", "/api/parent/link", "/api/parent/send", "/api/coach/admin/list", "/api/coach/admin/reply", "/api/coach/admin/live"])
    assert.equal((await w.call(route)).status, 401, route);
  for (const route of ["/api/coach/admin/list", "/api/coach/admin/reply", "/api/coach/admin/live"])
    assert.equal((await w.call(route, { token: "u3" })).status, 403, route + " (compte Élite non propriétaire)");
  assert.equal((await w.call("/api/coach/admin/list", { token: "owner1" })).status, 200);
});

test("routes sensibles : entrées invalides et trop volumineuses rejetées", async () => {
  const w = await billing();
  assert.equal((await w.call("/api/checkout", { token: "u1", body: { plan: "__proto__" } })).status, 400);
  assert.equal((await w.call("/api/checkout", { token: "u1", body: { plan: "gratuit" } })).status, 400);
  assert.equal((await w.call("/api/feedback", { token: "u1", body: { category: "bug", message: "x" } })).status, 400);
  assert.equal((await w.call("/api/feedback", { token: "u1", body: { category: "inconnue", message: "message assez long" } })).status, 400);
  assert.equal((await w.call("/api/feedback", { token: "u1", raw: "x".repeat(20000) })).status, 413);
  assert.equal((await w.call("/api/account/delete", { token: "u1", body: { confirm: "oui" } })).status, 400, "suppression de compte : confirmation exigée");
  assert.equal((await w.call("/api/stripe-webhook", { raw: "x".repeat(1100000) })).status, 413);
});

test("CORS : une seule origine autorisée, le secret interne n'est jamais annoncé au navigateur", async () => {
  const w = await billing();
  const r = await w.call("/api/subscription", { token: "u1" });
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), "https://app.test");
  assert.ok(!/Tutor-Internal/i.test(r.headers.get("Access-Control-Allow-Headers") || ""));
  assert.ok(!/Stripe-Signature/i.test(r.headers.get("Access-Control-Allow-Headers") || ""));
  assert.equal(r.headers.get("X-Content-Type-Options"), "nosniff");
});

test("erreurs : aucune trace interne n'est renvoyée au navigateur", async () => {
  const w = await billing({ stripeSubs: {} });
  const r = await w.hook("checkout.session.completed", completed); // lecture Stripe impossible → erreur interne
  assert.equal(r.status, 500);
  assert.ok(!/Stripe|HTTP|stack|at /.test(JSON.stringify(r.error || "")), r.error);
});

// ---- Tuteur IA ----
async function tutor({ premium = true } = {}) {
  const worker = await load(tutorSource), calls = [];
  const tenv = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "a", GEMINI_API_KEY: "k", ALLOWED_ORIGIN: "https://site.test", BILLING: { fetch: async () => reply({ active: premium }) } };
  const fake = async (url, init) => {
    if (String(url).startsWith("https://sb.test")) { const t = init.headers.Authorization.slice(7); return t ? reply({ id: t }) : reply({}, 401); }
    calls.push(1); return reply({ choices: [{ message: { content: "ok" } }] });
  };
  const ask = async (token, extra = {}, headers = {}) => {
    const real = globalThis.fetch, log = console.error; globalThis.fetch = fake; console.error = () => {};
    try {
      const r = await worker.fetch(new Request("https://t.test/api/tutor", { method: "POST", headers: { ...(token ? { Authorization: "Bearer " + token } : {}), ...headers }, body: JSON.stringify({ mode: "tutor", text: "Aide-moi", ...extra }) }), tenv);
      return { status: r.status, headers: r.headers, ...(await r.json()) };
    } finally { globalThis.fetch = real; console.error = log; }
  };
  return { ask, calls };
}

test("tuteur : sans compte ou sans Premium, aucun appel à l'IA payante", async () => {
  const anon = await tutor(), free = await tutor({ premium: false });
  assert.equal((await anon.ask("")).status, 401);
  assert.equal((await free.ask("u1")).status, 403);
  assert.equal(anon.calls.length + free.calls.length, 0);
});

test("tuteur : un compte Premium est limité côté serveur, indépendamment du navigateur", async () => {
  const t = await tutor(), results = [];
  for (let i = 0; i < 35; i++) results.push((await t.ask("abuseur")).status);
  assert.equal(results.filter(s => s === 200).length, 30);
  assert.equal(results.filter(s => s === 429).length, 5);
  assert.equal(t.calls.length, 30, "les requêtes refusées ne coûtent rien");
  assert.equal((await t.ask("autre-eleve")).status, 200, "la limite est propre à chaque compte");
});

test("tuteur : taille, image et en-têtes", async () => {
  const t = await tutor();
  assert.equal((await t.ask("u5", {}, { "Content-Length": "99999999" })).status, 413);
  assert.equal((await t.ask("u5", { text: "x".repeat(30000) })).status, 413);
  assert.equal((await t.ask("u5", { image: "https://exemple.invalid/a.png" })).status, 400);
  assert.equal((await t.ask("u5", { image: "data:text/html;base64,PHNjcmlwdD4=" })).status, 400);
  const ok = await t.ask("u5");
  assert.equal(ok.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(ok.headers.get("Access-Control-Allow-Origin"), "https://site.test");
});

// ---- Contrôles statiques (schéma, migration, interface) ----
test("migration : les fonctions de quota et les tables privées sont fermées au navigateur", () => {
  const sql = read("backend/migrations/2026-12-20-security-hardening.sql");
  assert.match(sql, /revoke execute on function public\.reserve_ai_message\(uuid\) from public, anon, authenticated/);
  assert.match(sql, /revoke execute on function public\.release_ai_message\(uuid\) from public, anon, authenticated/);
  assert.match(sql, /revoke all on public\.coach_threads[^;]*from anon, authenticated/);
  assert.doesNotMatch(sql, /\bdrop\s+(table|column)|\bdelete\s+from|\btruncate\b/i, "aucune suppression de données");
});

test("schéma : RLS activée partout, aucune règle d'écriture ouverte sur les abonnements", () => {
  const sql = read("backend/schema.sql");
  const tables = [...sql.matchAll(/create table if not exists public\.(\w+)/g)].map(m => m[1]);
  assert.ok(tables.length >= 7);
  for (const table of tables) assert.match(sql, new RegExp("alter table public\\." + table + " enable row level security"), table);
  assert.doesNotMatch(sql, /using\s*\(\s*true\s*\)|with check\s*\(\s*true\s*\)/i);
});

test("interface propriétaire : champs non filtrés échappés, seules des images data: affichées", () => {
  const js = read("coaching.js");
  assert.match(js, /esc\(p\.selfScore \?\? "\?"\)/);
  assert.match(js, /esc\(s\.masteryPct \?\? "\?"\)/);
  assert.match(js, /\.filter\(safeImage\)/);
  assert.match(js, /const safeImage = u => typeof u === "string" && \/\^data:image/);
});

test("aucune clé privée dans la configuration publique", () => {
  const cfg = read("config.js");
  assert.doesNotMatch(cfg, /service_role|sb_secret|sk_live|sk_test|whsec_|eyJ[A-Za-z0-9_-]{20,}\./);
  assert.match(cfg, /sb_publishable_/, "la clé publique anon est la seule clé Supabase présente");
});
