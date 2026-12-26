"use strict";
/* DÉRIVE dans MathEvo : le jeu en ligne est réservé à Premium. La règle est écrite deux fois, dans l'application (acces.js) et dans le jeu
   (derive/, fabriqué ailleurs) : ces tests vérifient qu'elles disent la même chose, et que le jeu publié est bien la version verrouillée. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const A = require("../acces.js"), P = require("../plans.js");
const racine = path.join(__dirname, ".."), lis = f => fs.readFileSync(path.join(racine, f), "utf8"), jeu = lis("derive/index.html"), JOUR = 864e5;
const partie = nom => { const i = jeu.indexOf("// ==== " + nom + " ===="); assert.ok(i > 0, nom); return jeu.slice(i, jeu.indexOf("// ==== ", i + 10)); };

test("le jeu publié est la version web, avec son verrou et son retour vers MathEvo", () => {
  assert.match(jeu, /window\.DERIVE_WEB=1/); const v = partie("22b-verrou.js");
  assert.match(v, /demande l'abonnement MathEvo Premium/); assert.match(v, /Impossible de vérifier ton abonnement/); assert.match(v, /← MathEvo/); assert.match(v, /\?jeu=derive#account/);
  assert.match(partie("99-demarrage.js"), /\(VERROU\?VERROU\.ouvre\(\):Promise\.resolve\(\)\)\.then\(demarre\)/, "le jeu ne démarre pas avant le verrou");
  // Le verrou n'existe que dans la version web : le même code, en local, laisse jouer.
  assert.match(v, /const VERROU=APPLI\.on\?/); assert.match(partie("22-appli.js"), /const APPLI=\{on:!!window\.DERIVE_WEB/);
});

test("même règle dans le jeu et dans l'application", () => {
  const regle = vm.runInNewContext(jeu.match(/\/\*verrou\*\/([\s\S]*?)\/\*fin verrou\*\//)[1] + ";({ accesGarde, VERROU_JOURS })"), t = Date.UTC(2026, 11, 25, 20);
  assert.equal(regle.VERROU_JOURS, A.GARDE_JOURS);
  const g = (o = {}) => ({ userId: "u1", at: t - JOUR, subscription: { active: true, tier: "premium" }, ...o });
  const cas = [["u1", g(), true], ["u1", g({ at: t - 6.9 * JOUR }), true], ["u1", g({ at: t - 7.1 * JOUR }), false], ["u1", g({ at: t + 9 * JOUR }), false], ["u2", g(), false], ["", g(), false], [undefined, g(), false], ["u1", null, false], ["u1", {}, false],
    ["u1", g({ subscription: { active: false } }), false], ["u1", g({ subscription: null }), false], ["u1", g({ subscription: { active: "oui" } }), false], ["u1", g({ at: "hier" }), false], ["u1", g({ subscription: { active: true, tier: "elite", owner: true } }), true]];
  for (const [compte, garde, attendu] of cas) { assert.equal(regle.accesGarde(compte, garde, t), attendu, JSON.stringify([compte, garde])); assert.equal(A.dernierAcces(compte, garde, t) !== null, attendu, JSON.stringify([compte, garde])); }
});

test("le jeu utilise les mêmes comptes que l'application, sans adresse recopiée", () => {
  const app = lis("app.html").match(/src="(https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^"]+)" integrity="([^"]+)"/), v = partie("22b-verrou.js");
  assert.ok(v.includes('LIB=["' + app[1] + '","' + app[2] + '"]'), "bibliothèque de comptes différente de celle d'app.html : reconstruire le jeu");
  assert.match(v, /script\("\.\.\/config\.js"\)/); assert.doesNotMatch(v, /supabase\.co|workers\.dev|sb_publishable/);
  for (const cle of ["mathevo_sub_cache_v1"]) { assert.ok(v.includes(cle)); assert.ok(lis("account.js").includes(cle)); assert.ok(lis("acces.js").includes(cle)); }
});

test("annonces : le vrai nombre de niveaux, dans Premium et au-dessus, jamais « offert »", () => {
  // Chaque niveau a un identifiant et un niveau scolaire (de 0, la 3ème, à 5, la prépa spé) : on compte les identifiants, sans doublon.
  const anciens = f => [...partie(f).matchAll(/\["([a-z0-9]+)",[0-5],"/g)].map(m => m[1]), neufs = f => [...partie(f).matchAll(/\{id:"([a-z0-9]+)",\s*ec:[0-5],/g)].map(m => m[1]);
  const ids = [...anciens("17z-parcours.js"), ...anciens("29z-parcours-vol.js"), ...["17k-niveaux3.js", "25d-vol-niveaux3.js", "29c-vertige-niveaux.js"].flatMap(neufs)];
  assert.equal(new Set(ids).size, ids.length, "deux niveaux ont le même identifiant : la sauvegarde les confondrait"); assert.equal(ids.length, P.NIVEAUX_DERIVE);
  for (const f of ["acces.js", "premium-preview.js", "derive/index.html"]) assert.ok(lis(f).includes(P.NIVEAUX_DERIVE + " niveaux"), f);
  const ligne = P.COMPARATIF.flatMap(g => g[1]).find(l => l[0].startsWith("DÉRIVE")); assert.deepEqual(ligne.slice(1), [0, 1, 1, 1]);
  assert.equal(A.RESERVES.derive, "premium"); assert.ok(P.PLANS.premium.features.some(f => f.startsWith("DÉRIVE")));
});

test("duel : la même adresse publique que l'application, un code sans ambiguïté, et rien d'un inconnu n'arrive dans la page", () => {
  const cfg = {}; vm.runInNewContext(lis("config.js"), { window: cfg }); const src = partie("31-liaison.js"), page = partie("32-duel.js");
  const D = vm.runInNewContext("const {floor,round,abs,min,max,pow}=Math,mel=(a,b,u)=>a+(b-a)*u;" + src + ";({ DUEL_SERVEUR, DUEL_ADRESSE, DUELV, LETTRES, litEtat, litCode, PSEUDOS, REACTIONS })", { window: {}, performance, crypto: globalThis.crypto, setTimeout, clearTimeout, setInterval, clearInterval, WebSocket: class {} });
  assert.equal(D.DUEL_SERVEUR.url, cfg.MATHS2_CONFIG.supabaseUrl); assert.equal(D.DUEL_SERVEUR.cle, cfg.MATHS2_CONFIG.supabaseAnonKey); assert.match(D.DUEL_ADRESSE, /^https:\/\/mathevo\.mathevoapp\.workers\.dev\/derive\/$/);
  assert.doesNotMatch(D.LETTRES, /[ILO01]/); assert.equal(D.litCode("abcde"), "ABCDE"); assert.equal(D.litCode("<img>"), null);
  const bon = { v: D.DUELV, i: "abcdefghjk", s: 1, n: 1, r: 0, f: 0, p: 2 }; assert.equal(D.litEtat(bon).p, 2);
  for (const sale of [null, [], "x", { ...bon, i: "<b>" }, { ...bon, p: 999 }, { ...bon, f: "3" }, { ...bon, n: NaN }]) assert.equal(D.litEtat(sale), null);
  // Un champ inconnu ou un texte ne ressort jamais de la lecture : la page n'affiche que ses propres phrases.
  const e = D.litEtat({ ...bon, nom: "Paul", o: 1, R: { u: "surf", w: "<script>", g: 1, go: 0 } }); assert.ok(!("nom" in e)); assert.equal(e.R, null);
  assert.match(page, /DUEL_Q=\d/); assert.match(lis("privacy.html"), /pendant un duel/);
});

test("l'image du jeu est gardée hors ligne, à la même adresse partout : la fenêtre ne montre jamais un cadre vide", () => {
  const image = lis("acces.js").match(/assets\/derive\.jpg\?v=\w+/)[0], garde = JSON.parse(lis("sw.js").match(/const CORE = (\[[^\]]*\]);/)[1]);
  assert.ok(garde.includes("./" + image)); assert.ok(lis("premium-preview.js").includes('src="' + image + '"')); assert.ok(fs.statSync(path.join(racine, "assets/derive.jpg")).size < 60000);
});
