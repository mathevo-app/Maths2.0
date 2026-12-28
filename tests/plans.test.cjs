/* Les quatre formules, l'engagement de 12 mois et la suppression de compte. Stripe et Supabase sont simulés. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const source = fs.readFileSync(path.resolve(__dirname, "..", "backend", "worker.js"), "utf8");
const env = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "a", SUPABASE_SERVICE_ROLE_KEY: "r", STRIPE_SECRET_KEY: "k", STRIPE_PRICE_MONTHLY: "price_mc", STRIPE_PRICE_MONTHLY_FLEX: "price_mf", STRIPE_PRICE_ANNUAL: "price_ac", STRIPE_PRICE_ANNUAL_FLEX: "price_af",
  STRIPE_PRICE_COACH_MONTHLY: "price_cmc", STRIPE_PRICE_COACH_MONTHLY_FLEX: "price_cmf", STRIPE_PRICE_COACH_ANNUAL: "price_cac", STRIPE_PRICE_COACH_ANNUAL_FLEX: "price_caf",
  STRIPE_PRICE_ELITE_MONTHLY: "price_emc", STRIPE_PRICE_ELITE_MONTHLY_FLEX: "price_emf", STRIPE_PRICE_ELITE_ANNUAL: "price_eac", STRIPE_PRICE_ELITE_ANNUAL_FLEX: "price_eaf", STRIPE_WEBHOOK_SECRET: "s", APP_URL: "https://app.test/app.html" };
const now = () => Math.floor(Date.now() / 1000);
const subscription = (price, over = {}) => ({ id: "sub_1", status: "active", customer: "cus_1", metadata: { supabase_user_id: "u1" }, start_date: now(), cancel_at_period_end: false, current_period_end: now() + 86400 * 30, items: { data: [{ price: { id: price } }] }, ...over });

async function world({ sub, row, portals = [] } = {}) {
  const worker = (await import("data:text/javascript," + encodeURIComponent(source + "\n//" + Math.random()))).default;
  const calls = [];
  const reply = (data, status = 200) => new Response(JSON.stringify(data), { status });
  const fake = async (url, init = {}) => {
    const u = new URL(url), method = init.method || "GET";
    if (u.pathname === "/auth/v1/user") return reply({ id: "u1", email: "t@test.invalid" });
    if (u.host === "sb.test") {
      if (method === "DELETE") { calls.push({ method, path: u.pathname }); return new Response(null, { status: 204 }); }
      if (method === "POST") return reply([JSON.parse(init.body)]);
      return reply(row ? [row] : []);
    }
    if (method === "GET" && u.pathname === "/v1/billing_portal/configurations") return reply({ data: portals });
    if (method === "GET" && u.pathname.startsWith("/v1/customers/")) return reply({ id: "cus_1" });
    if (method === "GET" && (u.pathname === "/v1/subscriptions" || u.pathname === "/v1/checkout/sessions")) return reply({ data: [] });
    if (method === "GET") return sub ? reply(sub) : reply({}, 404);
    calls.push({ method, path: u.pathname, body: init.body ? Object.fromEntries(new URLSearchParams(init.body)) : null });
    return reply({ id: u.pathname.includes("configurations") ? "bpc_new" : "cus_new", url: "https://stripe.test" });
  };
  const call = async (route, body = {}, headers = { Authorization: "Bearer u1" }) => {
    const real = globalThis.fetch, log = console.error;
    globalThis.fetch = fake; console.error = () => {};
    try {
      const response = await worker.fetch(new Request("https://w.test" + route, { method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body) }), env);
      return { status: response.status, ...(await response.json()) };
    } finally { globalThis.fetch = real; console.error = log; }
  };
  const hook = (type, object) => {
    const body = JSON.stringify({ type, data: { object } }), t = now();
    return call("/api/stripe-webhook", body, { "Stripe-Signature": "t=" + t + ",v1=" + crypto.createHmac("sha256", env.STRIPE_WEBHOOK_SECRET).update(t + "." + body).digest("hex") });
  };
  return { call, hook, calls, sent: suffix => calls.filter(c => c.path.endsWith(suffix)) };
}
const stored = (price, over = {}) => ({ stripe_customer_id: "cus_1", stripe_subscription_id: "sub_1", status: "active", price_id: price, ...over });

test("comparatif : une formule plus chère contient toujours ce que contient la précédente", () => {
  const { COMPARATIF, PLANS } = require("../plans.js"), vus = new Set();
  for (const [groupe, lignes] of COMPARATIF) for (const [nom, ...v] of lignes) {
    assert.ok(v.length === 4 || v.length === 5 && v[4] === true && v[0] !== v[1], nom); assert.ok(groupe && !vus.has(nom), nom); vus.add(nom);
    for (let i = 1; i < 4; i++) assert.ok(!v[i - 1] || v[i], nom + " : perdu en montant de formule");
    assert.ok(v[3], nom + " : absent de la formule la plus complète");
  }
  // Les quotas du tableau sont ceux des cartes.
  const ligne = nom => COMPARATIF.flatMap(g => g[1]).find(l => l[0] === nom);
  assert.ok(PLANS.coach.features.some(f => f.startsWith(ligne("Questions à Fabien")[3].replace(" par mois", " questions par mois")))); assert.ok(PLANS.elite.features.some(f => f.startsWith(ligne("Questions à Fabien")[4].replace(" par mois", " questions par mois"))));
});

test("chaque formule envoie son propre tarif à Stripe", async () => {
  for (const [plan, price] of [["monthly_flex", "price_mf"], ["monthly_commit", "price_mc"], ["annual_flex", "price_af"], ["annual_commit", "price_ac"],
    ["coach_monthly_flex", "price_cmf"], ["coach_monthly_commit", "price_cmc"], ["coach_annual_flex", "price_caf"], ["coach_annual_commit", "price_cac"],
    ["elite_monthly_flex", "price_emf"], ["elite_monthly_commit", "price_emc"], ["elite_annual_flex", "price_eaf"], ["elite_annual_commit", "price_eac"]]) {
    const w = await world();
    assert.equal((await w.call("/api/checkout", { plan })).status, 200, plan);
    assert.equal(w.sent("/checkout/sessions")[0].body["line_items[0][price]"], price, plan);
  }
});

test("une ancienne page ou une formule inconnue n'achète rien", async () => {
  for (const plan of ["monthly", "annual", "coach_monthly", "elite_monthly", undefined, "__proto__", "gratuit"]) {
    const w = await world();
    assert.equal((await w.call("/api/checkout", { plan })).status, 400, String(plan));
    assert.equal(w.calls.length, 0);
  }
});

test("annuel sans reconduction : l'arrêt est programmé à l'achat, pas pour les autres", async () => {
  for (const [price, expected] of [["price_af", 1], ["price_ac", 0], ["price_mf", 0], ["price_mc", 0], ["price_caf", 1], ["price_eaf", 1], ["price_cac", 0], ["price_eac", 0], ["price_cmf", 0], ["price_emc", 0]]) {
    const w = await world({ sub: subscription(price) });
    await w.hook("checkout.session.completed", { client_reference_id: "u1", subscription: "sub_1", customer: "cus_1" });
    const stops = w.sent("/subscriptions/sub_1");
    assert.equal(stops.length, expected, price);
    if (expected) assert.equal(stops[0].body.cancel_at_period_end, "true");
  }
});

test("engagement : résiliation masquée pendant 12 mois, puis rendue", async () => {
  const first = await world({ sub: subscription("price_mc"), row: stored("price_mc") });
  await first.call("/api/portal");
  assert.equal(first.sent("/billing_portal/configurations")[0].body["features[subscription_cancel][enabled]"], "false");
  assert.equal(first.sent("/billing_portal/sessions")[0].body.configuration, "bpc_new");
  const reused = await world({ sub: subscription("price_mc"), row: stored("price_mc"), portals: [{ id: "bpc_1", metadata: { mathevo: "committed" } }] });
  await reused.call("/api/portal");
  assert.equal(reused.sent("/billing_portal/configurations").length, 0);
  assert.equal(reused.sent("/billing_portal/sessions")[0].body.configuration, "bpc_1");
  for (const sub of [subscription("price_mc", { start_date: now() - 86400 * 400 }), subscription("price_mf")]) {
    const w = await world({ sub, row: stored("price_mc") });
    await w.call("/api/portal");
    assert.equal(w.sent("/billing_portal/sessions")[0].body.configuration, undefined);
  }
  const early = await world({ sub: subscription("price_mc"), row: stored("price_mc") });
  assert.equal((await early.call("/api/portal", { flow: "cancel" })).status, 409);
  assert.equal(early.sent("/billing_portal/sessions").length, 0);
  const broken = await world({ row: stored("price_mc") });
  assert.equal((await broken.call("/api/portal")).status, 500);
  assert.equal(broken.sent("/billing_portal/sessions").length, 0);
});

test("Coach et Élite : même engagement que Premium, et le bon prix sur la page de paiement", async () => {
  const { PLANS } = require("../plans.js");
  for (const [palier, commit, flex] of [["coach", "price_cmc", "price_cmf"], ["elite", "price_emc", "price_emf"]]) {
    const w = await world({ sub: subscription(commit), row: stored(commit) });
    assert.equal((await w.call("/api/portal", { flow: "cancel" })).status, 409, palier);
    await w.call("/api/portal"); assert.equal(w.sent("/billing_portal/sessions")[0].body.configuration, "bpc_new", palier);
    const libre = await world({ sub: subscription(flex), row: stored(flex) });
    assert.equal((await libre.call("/api/portal", { flow: "cancel" })).status, 200, palier);
    const achat = await world(); await achat.call("/api/checkout", { plan: palier + "_monthly_commit" });
    assert.ok(achat.sent("/checkout/sessions")[0].body["custom_text[submit][message]"].includes(PLANS[palier].tarifs.monthly_commit), palier);
  }
});

test("tarifs : la fenêtre de compte, la page Abonnements et le Worker annoncent les mêmes", () => {
  const { PLANS } = require("../plans.js"), page = fs.readFileSync(path.resolve(__dirname, "..", "app.html"), "utf8");
  const euros = t => Math.round(100 * Number(t.replace(" €", "").replace(",", "."))), bouton = plan => new RegExp('data-plan="' + plan + '"[^>]*>(.*?)</button>').exec(page)[1].replace(/\u00a0/g, " ");
  assert.deepEqual(["coach", "elite"].map(p => [PLANS[p].tarifs.monthly_flex, PLANS[p].tarifs.monthly_commit]), [["42,99 €", "39,99 €"], ["84,99 €", "79,99 €"]]);
  assert.equal(PLANS.premium.tarifs.monthly_flex, "16,99 €");
  for (const [palier, p] of Object.entries(PLANS)) {
    const t = p.tarifs, avant = palier === "premium" ? "" : palier + "_";
    assert.equal(p.price, t.monthly_commit); assert.equal(euros(t.total), 12 * euros(t.monthly_commit), palier);
    assert.ok(euros(t.annual_commit) < euros(t.annual_flex) && euros(t.annual_flex) < 12 * euros(t.monthly_commit), palier + " : l'année doit coûter moins que douze mois");
    for (const k of ["monthly_flex", "monthly_commit", "annual_flex", "annual_commit"]) assert.ok(bouton(avant + k).includes("· " + t[k]), avant + k);
    assert.ok(bouton(avant + "monthly_commit").includes(t.total), palier);
    for (const k of ["monthly_flex", "monthly_commit", "annual_flex", "annual_commit"]) assert.ok(source.includes(t[k].replace(" €", "")), palier + " " + k + " absent du Worker");
  }
  // Un même texte traduit sert aux trois offres : un prix écrit en dur y serait faux pour deux d'entre elles.
  for (const ligne of fs.readFileSync(path.resolve(__dirname, "..", "locales-extra.js"), "utf8").split("\n").filter(l => /^\["(Mensuel|Annuel) (avec|sans) engagement ·/.test(l))) assert.doesNotMatch(ligne, /\d/);
});

test("suppression de compte : confirmation exigée, jamais pendant un abonnement qui se renouvelle", async () => {
  const none = await world();
  assert.equal((await none.call("/api/account/delete", {})).status, 400);
  assert.equal(none.calls.length, 0);
  for (const sub of [subscription("price_mf"), subscription("price_mc", { cancel_at_period_end: true })]) {
    const w = await world({ sub, row: stored(sub.items.data[0].price.id) });
    assert.equal((await w.call("/api/account/delete", { confirm: "SUPPRIMER" })).status, 409);
    assert.equal(w.calls.length, 0);
  }
  const ending = await world({ sub: subscription("price_af", { cancel_at_period_end: true }), row: stored("price_af") });
  assert.equal((await ending.call("/api/account/delete", { confirm: "SUPPRIMER" })).status, 200);
  assert.deepEqual(ending.calls.map(c => c.method + " " + c.path), [
    "DELETE /v1/subscriptions/sub_1",
    "DELETE /rest/v1/beta_feedback", "DELETE /rest/v1/ai_message_usage", "DELETE /rest/v1/coach_threads", "DELETE /rest/v1/coach_live_registrations", "DELETE /rest/v1/parent_links", "DELETE /rest/v1/user_progress", "DELETE /rest/v1/user_subscriptions",
    "DELETE /auth/v1/admin/users/u1"
  ]);
});

test("protections : requêtes trop grosses et rafales refusées", async () => {
  const big = await world();
  assert.equal((await big.call("/api/checkout", { plan: "monthly_flex", note: "x".repeat(20000) })).status, 413);
  const w = await world();
  const statuses = [];
  for (let i = 0; i < 7; i++) statuses.push((await w.call("/api/checkout", { plan: "monthly_flex" })).status);
  assert.deepEqual(statuses.slice(-2), [429, 429]);
});
