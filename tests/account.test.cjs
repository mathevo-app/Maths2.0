"use strict";
/* Exécute account.js avec un faux DOM et un faux Supabase : vérifie ce qui est réellement écrit. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const Store = require("../store.js");
const source = fs.readFileSync(path.resolve(__dirname, "..", "account.js"), "utf8");

async function run({ local, cloud, meta, changedDuringWrite = false }) {
  const data = new Map([["maths2_profile_v1", JSON.stringify({ firstName: "Test" })]]);
  if (local) data.set(Store.KEY, JSON.stringify(local));
  if (meta) data.set("maths2_sync_v1", JSON.stringify(meta));
  const writes = [], events = [];
  const element = () => ({ hidden: true, textContent: "", value: "", addEventListener() {}, focus() {} });
  const elements = { accountModal: element(), accountOpen: element(), accountStatus: element() };
  const session = { access_token: "jeton-fictif", user: { id: "user-1", email: "eleve@exemple.test", user_metadata: {} } };
  const table = {
    select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: cloud || null, error: null }) }) }),
    insert(row) { return { select: async () => { writes.push({ kind: "insert", row }); return { data: [{ updated_at: row.updated_at }], error: null }; } }; },
    update(row) {
      const filters = {};
      const chain = { eq(k, v) { filters[k] = v; return chain; }, select: async () => { writes.push({ kind: "update", row, filters }); return { data: changedDuringWrite ? [] : [{ updated_at: row.updated_at }], error: null }; } };
      return chain;
    }
  };
  const context = vm.createContext({
    console, setTimeout, clearTimeout, URLSearchParams, location: { search: "", hash: "" },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    localStorage: { getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k) },
    document: { getElementById: id => elements[id] || null, querySelectorAll: () => [], addEventListener() {}, dispatchEvent: e => events.push(e.type) },
    fetch: async () => new Response("{}", { status: 200 }),
    window: {
      MATHS2_CONFIG: { accountsEnabled: true, progressSyncEnabled: true, supabaseUrl: "https://sb.test", supabaseAnonKey: "publique", workerUrl: "" },
      MathEvoStore: Store,
      supabase: { createClient: () => ({ from: () => table, auth: { onAuthStateChange() {}, getSession: async () => ({ data: { session } }) } }) }
    }
  });
  vm.runInContext(source, context);
  await new Promise(resolve => setTimeout(resolve, 60));
  const saved = data.has(Store.KEY) ? JSON.parse(data.get(Store.KEY)) : null;
  return { saved, data, writes, events, message: elements.accountStatus.textContent };
}
const A = { solved: ["a"] }, B = { solved: ["b"] };

test("nouvel appareil : la progression en ligne est restaurée, rien n'est envoyé", async () => {
  const out = await run({ local: { streak: 1, updatedAt: new Date().toISOString() }, cloud: { state: A, updated_at: "t1" } });
  assert.deepEqual(out.saved.solved, ["a"]);
  assert.equal(out.writes.length, 0);
  assert.ok(out.events.includes("maths2:state-replaced"));
});

test("progressions différentes : aucun écrasement d'un côté ni de l'autre", async () => {
  const out = await run({ local: B, cloud: { state: A, updated_at: "t1" } });
  assert.deepEqual(out.saved.solved, ["b"]);
  assert.equal(out.writes.length, 0);
  assert.match(out.message, /Rien n'a été écrasé/);
});

test("seul l'appareil a changé : envoi conditionné à la version lue", async () => {
  const out = await run({ local: B, cloud: { state: A, updated_at: "t1" }, meta: { userId: "user-1", cloudUpdatedAt: "t1", fingerprint: Store.fingerprint(A) } });
  assert.equal(out.writes.length, 1);
  assert.equal(out.writes[0].filters.updated_at, "t1");
});

test("la version en ligne change pendant l'envoi : l'appareil ne se croit pas synchronisé", async () => {
  const meta = { userId: "user-1", cloudUpdatedAt: "t1", fingerprint: Store.fingerprint(A) };
  const out = await run({ local: B, cloud: { state: A, updated_at: "t1" }, meta, changedDuringWrite: true });
  assert.equal(out.data.get("maths2_sync_v1"), JSON.stringify(meta));
});

test("données d'un autre compte sur l'appareil : rien n'est envoyé", async () => {
  const out = await run({ local: B, cloud: null, meta: { userId: "autre", cloudUpdatedAt: "t0", fingerprint: "x" } });
  assert.equal(out.writes.length, 0);
});

test("la synchronisation est activée dans la configuration publiée, sans clé secrète", () => {
  assert.match(fs.readFileSync(path.resolve(__dirname, "..", "config.js"), "utf8"), /progressSyncEnabled:true/);
  assert.doesNotMatch(fs.readFileSync(path.resolve(__dirname, "..", "config.js"), "utf8"), /service_role|sb_secret|sk_live|sk_test/);
  // Les photos et pages manuscrites ne quittent pas l'appareil.
  const source = fs.readFileSync(path.resolve(__dirname, "..", "account.js"), "utf8");
  assert.ok(source.includes('LOCAL_ONLY=["notes","activeExam"'));
  assert.ok(source.includes("const local=forCloud(loaded.state)"));
});

/* ---------- Où en est la vérification de l'abonnement (acces.js s'en sert pour DÉRIVE et le suivi des parents) ---------- */
async function verification({ session = null, reponses = [], garde = null, sdk = true, jeton = null }) {
  const data = new Map([["maths2_profile_v1", JSON.stringify({ firstName: "Test" })]]), vues = [], compte = { access_token: "x", user: { id: "u1", email: "e@test.invalid", user_metadata: {} } };
  if (garde) data.set("mathevo_sub_cache_v1", JSON.stringify(garde)); if (jeton) data.set("sb-test-auth-token", JSON.stringify(jeton));
  const element = () => ({ hidden: true, textContent: "", value: "", addEventListener() {}, focus() {} }), elements = { accountModal: element(), accountOpen: element(), accountStatus: element() };
  const stockage = new Proxy({ getItem: k => data.has(k) ? data.get(k) : null, setItem: (k, v) => data.set(k, String(v)), removeItem: k => data.delete(k) }, { ownKeys: () => [...data.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) });
  const context = vm.createContext({ console: { ...console, warn() {} }, setTimeout: (f, t) => setTimeout(f, Math.min(t || 0, 5)), clearTimeout, URLSearchParams, location: { search: "", hash: "" }, CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } }, localStorage: stockage,
    document: { getElementById: id => elements[id] || null, querySelectorAll: () => [], addEventListener() {}, dispatchEvent: e => { if (e.type === "maths2:subscription-updated") vues.push(context.window.Maths2Account ? context.window.Maths2Account.verification + "/" + context.window.Maths2Account.tier : "?"); } },
    fetch: async url => { if (String(url).endsWith("/api/offers")) return new Response("{}"); const r = reponses.shift() ?? 500; return typeof r === "number" ? new Response(JSON.stringify({ error: "panne" }), { status: r }) : new Response(JSON.stringify(r)); },
    window: { MATHS2_CONFIG: { accountsEnabled: true, progressSyncEnabled: false, supabaseUrl: "https://sb.test", supabaseAnonKey: "publique", workerUrl: "https://w.test" }, MathEvoStore: Store, MathEvoPlans: require("../plans.js"), ...(sdk ? { supabase: { createClient: () => ({ auth: { onAuthStateChange() {}, getSession: async () => ({ data: { session: session ? compte : null } }) } }) } } : {}) } });
  vm.runInContext(source, context); const avant = context.window.Maths2Account.verification;
  await new Promise(resolve => setTimeout(resolve, 90)); const a = context.window.Maths2Account;
  return { avant, apres: a.verification, palier: a.tier, vues };
}
const PREMIUM = { active: true, tier: "premium", status: "active" };
test("vérification : « attente » d'abord, puis la réponse du serveur", async () => {
  assert.deepEqual(await verification({ session: true, reponses: [PREMIUM] }), { avant: "attente", apres: "confirme", palier: "premium", vues: ["confirme/premium"] });
  assert.deepEqual(await verification({ session: true, reponses: [{ active: false, tier: null }] }), { avant: "attente", apres: "confirme", palier: null, vues: ["confirme/null"] });
  const visiteur = await verification({}); assert.equal(visiteur.avant, "attente"); assert.equal(visiteur.apres, "visiteur");
});
test("vérification : un service en panne est un « échec », jamais un refus", async () => {
  const panne = await verification({ session: true, reponses: [500, 500, 500] }); assert.equal(panne.apres, "echec"); assert.equal(panne.palier, null);
  const memoire = await verification({ session: true, reponses: [500, 500, 500], garde: { userId: "u1", at: Date.now() - 864e5, subscription: { active: true, tier: "coach" } } }); assert.equal(memoire.apres, "echec"); assert.equal(memoire.palier, "coach");
  assert.equal((await verification({ session: true, reponses: [500, PREMIUM] })).apres, "confirme", "la deuxième tentative suffit");
});
test("vérification : hors ligne, un compte enregistré n'est pas un visiteur", async () => {
  const jeton = { access_token: "x", user: { id: "u1" } };
  assert.equal((await verification({ jeton })).apres, "echec", "session gardée, mais impossible à renouveler"); assert.equal((await verification({ sdk: false, jeton })).apres, "echec", "bibliothèque de comptes non chargée"); assert.equal((await verification({ sdk: false })).apres, "visiteur");
});
