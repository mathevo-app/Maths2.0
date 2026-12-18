/* Paliers Premium / Coach / Élite : accès, quotas, espace parents, espace propriétaire et offre de lancement.
   Stripe et Supabase sont simulés. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.resolve(__dirname, "..", "backend", "worker.js"), "utf8");
const baseEnv = { SUPABASE_URL: "https://sb.test", SUPABASE_ANON_KEY: "a", SUPABASE_SERVICE_ROLE_KEY: "r", STRIPE_SECRET_KEY: "k", STRIPE_PRICE_MONTHLY: "price_m", STRIPE_PRICE_MONTHLY_FLEX: "price_mf", STRIPE_PRICE_ANNUAL: "price_a", STRIPE_PRICE_ANNUAL_FLEX: "price_af", STRIPE_PRICE_COACH_MONTHLY: "price_coach", STRIPE_PRICE_ELITE_MONTHLY: "price_elite", STRIPE_WEBHOOK_SECRET: "w", APP_URL: "https://app.test/app", ALLOWED_ORIGIN: "https://app.test", OWNER_USER_IDS: "owner1", STRIPE_COUPON_COACH: "FOUND_COACH" };
const later = () => new Date(Date.now() + 20 * 86400000).toISOString();
const uuid = n => "00000000-0000-4000-8000-" + String(n).padStart(12, "0");

async function world(prices = {}, over = {}) {
  const worker = (await import("data:text/javascript," + encodeURIComponent(source + "\n//" + Math.random()))).default;
  const tables = { coach_threads: [], coach_live_sessions: [], coach_live_registrations: [], parent_links: [], user_subscriptions: [] };
  for (const [uid, price] of Object.entries(prices)) tables.user_subscriptions.push({ user_id: uid, status: "active", price_id: price, current_period_end: later(), stripe_customer_id: "cus_" + uid, stripe_subscription_id: "sub_" + uid });
  let seq = 0; const stripeCalls = [];
  const reply = (d, s = 200) => new Response(JSON.stringify(d), { status: s });
  const rowsFor = (table, params) => tables[table].filter(r => [...params.entries()].every(([k, v]) => {
    if (["select", "order", "limit", "on_conflict"].includes(k)) return true;
    const [op, val] = [v.slice(0, v.indexOf(".")), v.slice(v.indexOf(".") + 1)];
    if (op === "eq") return String(r[k]) === val;
    if (op === "gte") return String(r[k]) >= val;
    if (op === "not") return val === "is.null" ? r[k] != null : true;
    return true;
  }));
  const fake = async (url, init = {}) => {
    const u = new URL(url), method = init.method || "GET";
    if (u.pathname === "/auth/v1/user") { const t = (init.headers.Authorization || "").slice(7); return t ? reply({ id: t.startsWith("u") || t === "owner1" ? t : t, email: t + "@test.invalid" }) : reply({}, 401); }
    if (u.host === "sb.test") {
      const table = u.pathname.split("/").pop();
      if (!tables[table]) return reply([]);
      if (method === "GET") return reply(rowsFor(table, u.searchParams));
      if (method === "POST") { const row = { id: uuid(++seq), created_at: new Date().toISOString(), status: "open", ...JSON.parse(init.body) }; if (table === "user_subscriptions") tables[table] = tables[table].filter(r => r.user_id !== row.user_id); if (table === "coach_live_registrations") tables[table] = tables[table].filter(r => !(r.session_id === row.session_id && r.user_id === row.user_id)); tables[table].push(row); return reply([row]); }
      if (method === "PATCH") { const hit = rowsFor(table, u.searchParams); hit.forEach(r => Object.assign(r, JSON.parse(init.body))); return reply(hit); }
      if (method === "DELETE") { const hit = new Set(rowsFor(table, u.searchParams)); tables[table] = tables[table].filter(r => !hit.has(r)); return new Response(null, { status: 204 }); }
    }
    if (u.pathname.startsWith("/v1/coupons/")) return over.couponGone ? reply({ error: {} }, 404) : reply({ id: "FOUND_COACH", valid: true, max_redemptions: 10, times_redeemed: over.redeemed ?? 3 });
    if (u.pathname.startsWith("/v1/customers/") && method === "GET") return reply({ id: "cus_x" });
    if (method === "GET" && (u.pathname === "/v1/subscriptions" || u.pathname === "/v1/checkout/sessions")) return reply({ data: [] });
    if (method === "POST") { stripeCalls.push({ path: u.pathname, body: Object.fromEntries(new URLSearchParams(init.body)) }); return reply({ id: "cus_new", url: "https://stripe.test/pay" }); }
    return reply({});
  };
  const call = async (route, body = {}, token = "u1", method = "POST", env = baseEnv) => {
    const real = globalThis.fetch, log = console.error; globalThis.fetch = fake; console.error = () => {};
    try {
      const init = { method, headers: token ? { Authorization: "Bearer " + token } : {} };
      if (method === "POST") init.body = JSON.stringify(body);
      const r = await worker.fetch(new Request("https://w.test" + route, init), { ...env, ...(over.env || {}) });
      return { status: r.status, ...(await r.json()) };
    } finally { globalThis.fetch = real; console.error = log; }
  };
  return { call, tables, stripeCalls };
}
const q = (title = "Une question") => ({ kind: "question", title, payload: { body: "Je bloque sur la récurrence." } });

test("le palier suit le tarif Stripe de l'abonnement", async () => {
  const w = await world({ u1: "price_mf", u2: "price_coach", u3: "price_elite" });
  assert.equal((await w.call("/api/subscription", {}, "u1")).tier, "premium");
  assert.equal((await w.call("/api/subscription", {}, "u2")).tier, "coach");
  assert.equal((await w.call("/api/subscription", {}, "u3")).tier, "elite");
  const none = await w.call("/api/subscription", {}, "u9");
  assert.equal(none.active, false); assert.equal(none.tier, null);
  const owner = await w.call("/api/subscription", {}, "owner1");
  assert.equal(owner.tier, "elite"); assert.equal(owner.owner, true);
});

test("Premium n'ouvre aucun service de coaching, Coach ouvre les questions seulement", async () => {
  const w = await world({ u1: "price_mf", u2: "price_coach" });
  assert.equal((await w.call("/api/coach/thread", q(), "u1")).status, 403);
  assert.equal((await w.call("/api/coach/thread", q(), "u9")).status, 403);
  assert.equal((await w.call("/api/coach/thread", q(), "u2")).status, 200);
  assert.equal((await w.call("/api/coach/thread", { kind: "bilan", title: "Bilan du mois", payload: {} }, "u2")).status, 403);
  assert.equal((await w.call("/api/coach/thread", { kind: "copie", title: "Ma copie", payload: {} }, "u2")).status, 403);
  assert.equal((await w.call("/api/coach/live/register", { sessionId: uuid(1) }, "u2")).status, 403);
});

test("quotas mensuels : 5 questions pour Coach, 15 pour Élite, 1 bilan pour Élite", async () => {
  const w = await world({ u2: "price_coach", u3: "price_elite" });
  for (let i = 0; i < 5; i++) assert.equal((await w.call("/api/coach/thread", q("Question " + i), "u2")).status, 200);
  const sixth = await w.call("/api/coach/thread", q("Question 6"), "u2");
  assert.equal(sixth.status, 429); assert.match(sixth.error, /5 questions/);
  for (let i = 0; i < 15; i++) assert.equal((await w.call("/api/coach/thread", q("Question " + i), "u3")).status, 200);
  assert.equal((await w.call("/api/coach/thread", q("Question 16"), "u3")).status, 429);
  assert.equal((await w.call("/api/coach/thread", { kind: "bilan", title: "Bilan de décembre", payload: { days: ["Lundi"] } }, "u3")).status, 200);
  assert.equal((await w.call("/api/coach/thread", { kind: "bilan", title: "Bilan bis", payload: {} }, "u3")).status, 429);
  const state = await w.call("/api/coach/state", {}, "u3");
  assert.equal(state.usage.question, 15); assert.equal(state.limits.question, 15); assert.equal(state.limits.bilan, 1);
});

test("une copie corrigée par Fabien : Élite seulement, et les photos ne reviennent pas à l'élève", async () => {
  const w = await world({ u2: "price_coach", u3: "price_elite" });
  const body = { kind: "copie", title: "Copie : Bac blanc n°1", payload: { photos: ["data:image/jpeg;base64,AAAA"], selfScore: 12 } };
  assert.equal((await w.call("/api/coach/thread", body, "u2")).status, 403);
  assert.equal((await w.call("/api/coach/thread", body, "u3")).status, 200);
  const state = await w.call("/api/coach/state", {}, "u3");
  const t = state.threads[0]; assert.equal(t.payload.photos, undefined); assert.equal(t.payload.photoCount, 1);
  assert.equal((await w.call("/api/coach/thread", body, "u3")).status, 429);
});

test("espace propriétaire : refusé aux autres, réponse enregistrée pour Fabien", async () => {
  const w = await world({ u3: "price_elite" });
  await w.call("/api/coach/thread", q("Aide"), "u3");
  assert.equal((await w.call("/api/coach/admin/list", {}, "u3")).status, 403);
  const list = await w.call("/api/coach/admin/list", {}, "owner1");
  assert.equal(list.threads.length, 1);
  const id = list.threads[0].id;
  assert.equal((await w.call("/api/coach/admin/reply", { id, reply: "Voici l'astuce." }, "u3")).status, 403);
  assert.equal((await w.call("/api/coach/admin/reply", { id, reply: "Voici l'astuce." }, "owner1")).status, 200);
  const state = await w.call("/api/coach/state", {}, "u3");
  assert.equal(state.threads[0].status, "done"); assert.equal(state.threads[0].reply, "Voici l'astuce.");
});

test("séances en direct : inscription Élite, lien visible seulement dans la fenêtre, replay dès Coach", async () => {
  const w = await world({ u2: "price_coach", u3: "price_elite" });
  const soon = new Date(Date.now() + 10 * 60000).toISOString(), past = new Date(Date.now() - 5 * 86400000).toISOString(), far = new Date(Date.now() + 5 * 86400000).toISOString();
  assert.equal((await w.call("/api/coach/admin/live", { action: "create", title: "Direct imminent", startsAt: soon, joinUrl: "https://meet.test/a" }, "owner1")).status, 200);
  assert.equal((await w.call("/api/coach/admin/live", { action: "create", title: "Direct lointain", startsAt: far, joinUrl: "https://meet.test/b" }, "owner1")).status, 200);
  assert.equal((await w.call("/api/coach/admin/live", { action: "create", title: "Direct passé", startsAt: past, replayUrl: "https://replay.test/c" }, "owner1")).status, 200);
  assert.equal((await w.call("/api/coach/admin/live", { action: "create", title: "Lien non sûr", startsAt: far, joinUrl: "javascript:alert(1)" }, "owner1")).status, 200);
  assert.equal(w.tables.coach_live_sessions.find(s => s.title === "Lien non sûr").join_url, null);
  const [a, b] = w.tables.coach_live_sessions;
  assert.equal((await w.call("/api/coach/live/register", { sessionId: a.id }, "u3")).status, 200);
  const el = (await w.call("/api/coach/state", {}, "u3")).live;
  assert.equal(el.find(s => s.title === "Direct imminent").joinUrl, "https://meet.test/a");
  assert.equal(el.find(s => s.title === "Direct lointain").joinUrl, null);
  assert.equal(el.find(s => s.title === "Direct passé").replayUrl, "https://replay.test/c");
  const co = (await w.call("/api/coach/state", {}, "u2")).live;
  assert.equal(co.find(s => s.title === "Direct imminent").joinUrl, null);
  assert.equal(co.find(s => s.title === "Direct passé").replayUrl, "https://replay.test/c");
  void b;
});

test("espace parents : lien secret, résumé public sans compte, désactivation", async () => {
  const w = await world({ u2: "price_coach" });
  assert.equal((await w.call("/api/parent/link", { action: "create" }, "u9")).status, 403);
  const made = await w.call("/api/parent/link", { action: "create", email: "parent@test.fr", snapshot: { firstName: "Léa", streak: 4, masteryPct: 55, fragile: ["Limites", "<b>x</b>"], planPct: 80, evil: "ignoré" } }, "u2");
  assert.equal(made.exists, true); assert.match(made.token, /^[0-9a-f]{48}$/);
  const open = await w.call("/api/parent/summary?t=" + made.token, {}, null, "GET");
  assert.equal(open.status, 200); assert.equal(open.snapshot.firstName, "Léa"); assert.equal(open.snapshot.evil, undefined); assert.equal(open.snapshot.streak, 4);
  assert.equal(JSON.stringify(open).includes("parent@test.fr"), false);
  assert.equal((await w.call("/api/parent/summary?t=" + "0".repeat(48), {}, null, "GET")).status, 404);
  assert.equal((await w.call("/api/parent/summary?t=abc", {}, null, "GET")).status, 404);
  const send = await w.call("/api/parent/send", {}, "u2");
  assert.equal(send.status, 503);
  await w.call("/api/parent/link", { action: "revoke" }, "u2");
  assert.equal((await w.call("/api/parent/summary?t=" + made.token, {}, null, "GET")).status, 404);
});

test("garantie : une seule demande ouverte à la fois, Élite seulement", async () => {
  const w = await world({ u2: "price_coach", u3: "price_elite" });
  const body = { kind: "garantie", title: "Demande de garantie", payload: { gain: 0.5 } };
  assert.equal((await w.call("/api/coach/thread", body, "u2")).status, 403);
  assert.equal((await w.call("/api/coach/thread", body, "u3")).status, 200);
  assert.equal((await w.call("/api/coach/thread", body, "u3")).status, 429);
});

test("offre de lancement : places restantes annoncées, coupon appliqué au paiement", async () => {
  const w = await world();
  const offers = await w.call("/api/offers", {}, null, "GET");
  assert.equal(offers.founders.coach, 7); assert.equal(offers.founders.elite, null); assert.equal(offers.founderPlaces, 10);
  assert.deepEqual(offers.available, { coach: true, elite: true });
  const pay = await w.call("/api/checkout", { plan: "coach_monthly" }, "u7");
  assert.equal(pay.status, 200);
  const session = w.stripeCalls.find(c => c.path === "/v1/checkout/sessions");
  assert.equal(session.body["line_items[0][price]"], "price_coach");
  assert.equal(session.body["discounts[0][coupon]"], "FOUND_COACH");
  const elite = await w.call("/api/checkout", { plan: "elite_monthly" }, "u8");
  assert.equal(elite.status, 200);
  const s2 = w.stripeCalls.filter(c => c.path === "/v1/checkout/sessions").pop();
  assert.equal(s2.body["line_items[0][price]"], "price_elite"); assert.equal(s2.body["discounts[0][coupon]"], undefined);
});

test("coupon épuisé : le paiement continue au prix normal", async () => {
  const w = await world({}, { redeemed: 10 });
  assert.equal((await w.call("/api/offers", {}, null, "GET")).founders.coach, null);
  assert.equal((await w.call("/api/checkout", { plan: "coach_monthly" }, "u7")).status, 200);
  assert.equal(w.stripeCalls.find(c => c.path === "/v1/checkout/sessions").body["discounts[0][coupon]"], undefined);
});

test("bacs blancs : chaque exercice vaut 5 points, chaque sujet 20", () => {
  const C = require("../coaching-content.js");
  assert.ok(C.bacs.length >= 3);
  for (const bac of C.bacs) {
    let total = 0;
    for (const ex of bac.exercises) {
      const sum = ex.questions.reduce((s, qn) => s + qn.pts, 0);
      assert.equal(Math.round(sum * 100) / 100, ex.points, bac.id + " " + ex.id);
      assert.ok(ex.questions.every(qn => qn.sol.length && qn.text && qn.skill));
      total += sum;
    }
    assert.equal(Math.round(total * 100) / 100, bac.total, bac.id);
  }
});

test("les paliers du site correspondent à ceux du Worker", () => {
  const P = require("../plans.js");
  assert.deepEqual(P.order, ["premium", "coach", "elite"]);
  assert.equal(P.PLANS.coach.checkout, "coach_monthly"); assert.equal(P.PLANS.elite.checkout, "elite_monthly");
  assert.ok(P.atLeast("elite", "coach") && P.atLeast("coach", "premium") && !P.atLeast("premium", "coach") && !P.atLeast(null, "premium"));
  assert.match(P.founderLine(4), /Plus que 4 places à −80 %/); assert.match(P.founderLine(null), /10 premiers clients : −80 %/);
  assert.match(source, /question:\{min:"coach",limit:\{coach:5,elite:15\}/);
});
