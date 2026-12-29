"use strict";
/* Avis des élèves : les règles écrites dans la base (backend/schema.sql), la page branchée sur elles, et ce qu'il reste du jeu DÉRIVE retiré. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const racine = path.join(__dirname, ".."), lis = f => fs.readFileSync(path.join(racine, f), "utf8"), A = require("../avis.js");
const sql = lis("backend/schema.sql").replace(/\r\n/g, "\n"), bloc = sql.slice(sql.indexOf("-- ===== Avis des élèves"));
const corps = nom => { const i = bloc.indexOf("create or replace function public." + nom + "("); assert.ok(i >= 0, nom); return bloc.slice(i, bloc.indexOf("$$", bloc.indexOf("$$", i) + 2)); };

test("base : tables fermées au navigateur, fonctions protégées, seuls les avis publiés sont ouverts à tous", () => {
  for (const t of ["app_reviews", "app_owners"]) { assert.match(bloc, new RegExp("alter table public\\." + t + " enable row level security")); assert.match(bloc, new RegExp("revoke all on public\\." + t + " from anon, authenticated")); }
  const definies = bloc.split("create or replace function ").slice(1).map(f => f.slice(0, f.indexOf("$$"))).filter(f => f.includes("security definer"));
  assert.equal(definies.length, 7); for (const f of definies) assert.match(f, /set search_path = ''/, f);
  assert.match(bloc, /revoke all on function [^;]*public\.avis_decide[^;]*from public, anon, authenticated;/);
  assert.deepEqual(bloc.match(/grant execute on function [^;]* to anon[^;]*;/g), ["grant execute on function public.avis_publics() to anon, authenticated;"]);
  assert.doesNotMatch(corps("avis_publics"), /user_id|'id'/);
  assert.match(corps("avis_publics"), /where status = 'published'/);
});

test("base : un seul avis par compte, jamais celui du créateur, relecture réservée et jamais à l'aveugle", () => {
  assert.match(bloc, /user_id uuid not null unique references auth\.users\(id\) on delete cascade/);
  const envoie = corps("avis_envoie");
  for (const regle of [/Connecte-toi/, /avis_proprietaire\(\) then raise/, /p_note not in \(1, 2, 3, 4, 5\)/, /> 600/, /Écris seulement ton prénom/, /Retire les liens/, /on conflict \(user_id\) do update/, /status = 'pending', reason = null, reply = null/]) assert.match(envoie, regle);
  for (const f of ["avis_relecture", "avis_decide"]) assert.match(corps(f), /if not public\.avis_proprietaire\(\) then raise/);
  assert.match(corps("avis_decide"), /Choisis un motif de refus/); assert.match(corps("avis_decide"), /updated_at = p_version::timestamptz/);
  assert.match(corps("avis_retire"), /where user_id = auth\.uid\(\)/);
  assert.doesNotMatch(lis("backend/worker.js"), /api\/avis|app_reviews/);
});

/* La vraie page, avec un document et un compte simulés. */
async function page(rpc, userId = "u1") {
  const noeuds = {}, ecoute = {};
  const noeud = () => ({ innerHTML: "", textContent: "", className: "", dataset: {}, classList: { contains: () => false }, focus() {} });
  const document = { documentElement: { lang: "fr" }, getElementById: id => id === "view-avis" ? noeud() : (noeuds[id] = noeuds[id] || noeud()), querySelector: s => (noeuds[s] = noeuds[s] || noeud()), querySelectorAll: () => [], addEventListener: (nom, f) => { ecoute[nom] = f; } };
  const bac = { document, location: { hostname: "app.test", search: "?avisDemo=1" }, URLSearchParams, localStorage: { getItem: () => null, setItem() {} }, MathEvoIcon: () => "",
    MATHS2_CONFIG: { supabaseUrl: "https://sb.test", supabaseAnonKey: "cle" }, Maths2Account: { userId, verification: userId ? "confirme" : "visiteur", rpc },
    fetch: async (url, init) => { assert.equal(url, "https://sb.test/rest/v1/rpc/avis_publics"); assert.equal(init.headers.apikey, "cle"); return { ok: true, status: 200, json: async () => ({ count: 0, average: null, split: [0, 0, 0, 0, 0], reviews: [] }) }; } };
  vm.createContext(bac); vm.runInContext(lis("avis.js"), bac);
  const attends = async () => { for (let i = 0; i < 20; i++) await new Promise(r => setImmediate(r)); };
  bac.MathEvoAvis.show(); await attends();
  return { html: id => noeuds[id]?.innerHTML || "", dit: () => noeuds["#avisRoot #avMien .av-dit"]?.textContent, attends,
    note: n => ecoute.input({ target: { closest: () => true, name: "avNote", value: String(n) } }), envoie: () => ecoute.submit({ target: { id: "avForm" }, preventDefault() {} }) };
}

test("page : chaque appel à la base porte un nom et des paramètres qui existent", async () => {
  const appels = [], p = await page(async (nom, args) => { appels.push([nom, args]); return { data: { review: null, owner: false }, error: null }; });
  assert.match(p.html("avMien"), /Envoyer mon avis/); assert.equal(p.html("avAtelier"), "");
  p.note(4); p.envoie(); await p.attends();
  const envoi = appels.find(a => a[0] === "avis_envoie"); assert.deepEqual(Object.keys(envoi[1]), ["p_note", "p_message", "p_prenom"]); assert.equal(envoi[1].p_note, 4);
  for (const [nom, args] of appels) for (const cle of Object.keys(args)) assert.ok(corps(nom).includes(cle + " "), nom + " : " + cle);
  const js = lis("avis.js"); for (const action of ["mien", "envoie", "retire", "relecture", "decide"]) corps("avis_" + action), assert.ok(js.includes('appel("' + action + '"'), action);
  for (const cle of ["p_id", "p_version", "p_statut", "p_motif", "p_reponse"]) { assert.ok(js.includes(cle + ":"), cle); assert.ok(corps("avis_decide").includes(cle + " "), cle); }
});

test("page : le relecteur ne note pas, un visiteur doit se connecter, les refus de la base s'affichent", async () => {
  const chef = await page(async nom => ({ data: nom === "avis_mien" ? { review: null, owner: true } : { reviews: [], reasons: {} }, error: null }));
  assert.equal(chef.html("avMien"), ""); assert.match(chef.html("avAtelier"), /Avis à relire/);
  const visiteur = await page(async () => assert.fail("aucun appel sans compte"), "");
  assert.match(visiteur.html("avMien"), /Se connecter/);
  for (const [error, attendu] of [[{ code: "P0001", message: "Ton avis est trop long." }, "Ton avis est trop long."], [{ code: "PGRST301", message: "JWT expired" }, /injoignable/], [{ code: "", message: "TypeError: Failed to fetch" }, /connexion à internet/]]) {
    const p = await page(async nom => nom === "avis_mien" ? { data: { review: null, owner: false }, error: null } : { data: null, error });
    p.note(5); p.envoie(); await p.attends();
    typeof attendu === "string" ? assert.equal(p.dit(), attendu) : assert.match(p.dit(), attendu);
  }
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
