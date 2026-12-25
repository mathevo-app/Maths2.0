"use strict";
/* Ce qui est gratuit et ce qui est réservé à Premium (acces.js) : les trois états, la semaine qui commence le lundi,
   et l'accord entre les limites appliquées et celles annoncées sur la page Abonnements. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const A = require("../acces.js"), { FORMATS } = require("../controles.js"), P = require("../plans.js"), { SUJETS } = require("../sujets-blancs-2.js");
const JOUR = 86400000, le = (a, m, j, h = 12, mn = 0) => new Date(a, m - 1, j, h, mn).getTime();

test("état : abonné ouvert, vente fermée offert, vente ouverte limité", () => {
  assert.equal(A.etatDe({ vente: false }), "offert");
  assert.equal(A.etatDe({ vente: false, offert: true }), "offert");
  assert.equal(A.etatDe({ vente: false, offert: false }), "limite");
  for (const offert of [true, false, undefined]) {
    assert.equal(A.etatDe({ vente: true, offert }), "limite", "la vente ouverte met fin à l'offre");
    for (const vente of [true, false]) { assert.equal(A.etatDe({ premium: true, vente, offert }), "ouvert"); assert.equal(A.etatDe({ boutique: true, vente, offert }), "ouvert", "rien n'est vendu dans la version App Store"); }
  }
});

test("semaine : du lundi minuit au dimanche soir, changements d'heure et d'année compris", () => {
  for (let k = 0; k < 800; k++) for (const h of [0, 3, 23]) {
    const t = le(2026, 1, 1 + k, h, 59), d = new Date(A.lundi(t));
    assert.equal(d.getDay(), 1); assert.equal(d.getHours() + d.getMinutes(), 0);
    assert.ok(d.getTime() <= t && t - d.getTime() < 7 * JOUR + 3600000, new Date(t).toString());
  }
  assert.equal(A.lundi(le(2026, 12, 27, 23, 59)), le(2026, 12, 21, 0));
  assert.equal(A.lundi(le(2026, 12, 28, 0)), le(2026, 12, 28, 0));
  assert.equal(A.lundi(le(2027, 1, 1)), le(2026, 12, 28, 0));
});

test("version gratuite : un contrôle ou un devoir par semaine, les interros éclair ne comptent pas", () => {
  const vendredi = le(2026, 12, 25), copie = (f, t) => ({ f, t, n: 12 });
  assert.equal(A.restants([], vendredi), 1);
  assert.equal(A.restants(Array(9).fill(copie("eclair", vendredi)), vendredi), 1);
  assert.equal(A.restants([copie("controle", vendredi)], vendredi), 0);
  assert.equal(A.restants([copie("devoir", le(2026, 12, 21, 0))], vendredi), 0);
  assert.equal(A.restants([copie("controle", le(2026, 12, 20, 23, 59))], vendredi), 1, "la semaine d'avant ne compte plus");
  assert.equal(A.restants([copie("controle", vendredi), copie("devoir", vendredi)], vendredi), 0, "jamais négatif");
  assert.equal(A.restants([copie("controle", vendredi)], le(2026, 12, 28, 0)), 1, "un nouveau contrôle le lundi");
  // Une horloge déréglée ou une sauvegarde abîmée ne doit bloquer personne.
  assert.equal(A.restants([copie("controle", le(2031, 1, 1))], vendredi), 1);
  for (const mauvais of [undefined, null, "x", {}, [null], [{}], [{ f: "controle" }], [{ f: "controle", t: NaN }]]) assert.equal(A.restants(mauvais, vendredi), 1);
});

test("les limites appliquées sont celles qui sont annoncées", () => {
  const ligne = debut => P.COMPARATIF.flatMap(g => g[1]).find(l => l[0].startsWith(debut));
  assert.deepEqual(FORMATS.map(f => f.id).filter(id => !A.COMPTES.includes(id)), ["eclair"], "seule l'interro éclair est sans limite");
  assert.deepEqual(ligne("Contrôles et devoirs surveillés").slice(1), [A.PAR_SEMAINE + " par semaine", P.SANS_LIMITE, P.SANS_LIMITE, P.SANS_LIMITE, true]);
  assert.deepEqual(ligne("Interros éclair").slice(1), Array(4).fill(P.SANS_LIMITE));
  assert.deepEqual(ligne("Fiches, contrôles et corrigés à imprimer").slice(1), [0, 1, 1, 1, true]);
  assert.deepEqual(ligne("Sujets complets").slice(1), ["{libres}", "{sujets}", "{sujets}", "{sujets}", true]);
  // Chaque niveau garde au moins un sujet complet gratuit, et Premium en ajoute.
  for (const niveau of new Set(SUJETS.flatMap(s => s.niveaux))) for (const premium of [true, false]) assert.ok(SUJETS.some(s => s.niveaux.includes(niveau) && !!s.premium === premium), niveau + " : " + (premium ? "rien en plus" : "aucun sujet gratuit"));
  // La fenêtre de compte annonce la même chose que la page Abonnements.
  const page = fs.readFileSync(path.join(__dirname, "..", "app.html"), "utf8"), carte = /<article class="subscription-card premium">[\s\S]*?<\/ul>/.exec(page)[0];
  assert.deepEqual([...carte.matchAll(/<li>([^<]*)<\/li>/g)].map(m => m[1]), P.PLANS.premium.features);
});

test("réglages : l'offre de lancement s'arrête avec un seul mot dans config.js", () => {
  const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "config.js"), "utf8"), c);
  for (const cle of ["salesEnabled", "premiumOffert"]) assert.equal(typeof c.window.MATHS2_CONFIG[cle], "boolean", cle);
});

/* ---------- Services réservés quoi qu'il arrive : DÉRIVE (Premium) et le suivi des parents (Coach) ---------- */
const droit = (verification, palier, min, garde) => A.droitDe({ verification, palier, garde }, min);
test("droit d'accès : chaque palier ouvre ce qu'il doit ouvrir, et rien de plus", () => {
  const table = { premium: { derive: "oui", suivi: "non" }, coach: { derive: "oui", suivi: "oui" }, elite: { derive: "oui", suivi: "oui" }, null: { derive: "non", suivi: "non" } };
  for (const [palier, attendu] of Object.entries(table)) for (const [service, reponse] of Object.entries(attendu)) assert.equal(droit("confirme", palier === "null" ? null : palier, A.RESERVES[service]), reponse, palier + " → " + service);
  assert.equal(droit("visiteur", null, "premium"), "visiteur"); assert.equal(droit("visiteur", null, "coach"), "visiteur");
});

test("dans le doute, jamais « il te faut un abonnement »", () => {
  for (const min of ["premium", "coach"]) {
    assert.equal(droit("attente", null, min), "attente", "la réponse n'est pas encore arrivée"); assert.equal(droit("echec", null, min), "echec", "le service ne répond pas");
    // Un accès confirmé il y a peu suffit, sans attendre ni redemander.
    for (const etat of ["attente", "echec"]) { assert.equal(droit(etat, null, min, "elite"), "oui"); assert.equal(droit(etat, null, min, "coach"), "oui"); }
  }
  // Un ancien Premium qui vient peut-être de passer à Coach : on ne sait pas, donc on ne refuse pas.
  assert.equal(droit("echec", null, "coach", "premium"), "echec"); assert.equal(droit("attente", null, "coach", "premium"), "attente"); assert.equal(droit("echec", "premium", "coach", "premium"), "echec");
  // Une réponse du serveur l'emporte sur la mémoire : un abonnement terminé ferme la porte.
  assert.equal(droit("confirme", null, "premium", "elite"), "non"); assert.equal(droit("visiteur", null, "premium", "elite"), "visiteur");
});

test("dernier accès confirmé : quelques jours, pour le compte connecté sur cet appareil", () => {
  const t = le(2026, 12, 25), garde = (o = {}) => ({ userId: "u", at: t - 3 * JOUR, subscription: { active: true, tier: "coach" }, ...o });
  assert.equal(A.dernierAcces("u", garde(), t), "coach"); assert.equal(A.dernierAcces("u", garde({ subscription: { active: true } }), t), "premium", "un ancien Worker ne donnait pas le palier");
  assert.equal(A.dernierAcces("u", garde({ at: t - A.GARDE_JOURS * JOUR }), t), null); assert.equal(A.dernierAcces("autre", garde(), t), null); assert.equal(A.dernierAcces("", garde(), t), null, "déconnecté");
  for (const mauvais of [null, undefined, {}, "x", garde({ at: "hier" }), garde({ at: NaN }), garde({ subscription: null }), garde({ subscription: { active: false, tier: "elite" } })]) assert.equal(A.dernierAcces("u", mauvais, t), null);
});

test("vente fermée : l'offre « ouvert à tous » ne concerne ni DÉRIVE ni le suivi des parents", () => {
  const ligne = debut => P.COMPARATIF.flatMap(g => g[1]).find(l => l[0].startsWith(debut));
  assert.deepEqual(ligne("DÉRIVE").slice(1), [0, 1, 1, 1], "pas de cinquième colonne : jamais « offert en ce moment »"); assert.deepEqual(ligne("Suivi parents").slice(1), [0, 0, 1, 1]);
  assert.deepEqual(A.RESERVES, { derive: "premium", suivi: "coach" });
  assert.ok(P.PLANS.coach.features.some(f => f.startsWith("Suivi parents")) && !P.PLANS.premium.features.some(f => /parents/i.test(f)));
  const source = fs.readFileSync(path.join(__dirname, "..", "acces.js"), "utf8"), regle = source.slice(source.indexOf("function droit(min)"), source.indexOf("const SERVICES"));
  assert.doesNotMatch(regle, /salesEnabled|premiumOffert|offert/, "la règle d'accès ne dépend pas de la vente");
  // Les cartes Coach et Élite de la fenêtre de compte annoncent la même chose que la page Abonnements.
  const page = fs.readFileSync(path.join(__dirname, "..", "app.html"), "utf8");
  for (const palier of ["coach", "elite"]) assert.deepEqual([...new RegExp('data-tier-card="' + palier + '">[\\s\\S]*?</ul>').exec(page)[0].matchAll(/<li>([^<]*)<\/li>/g)].map(m => m[1]), P.PLANS[palier].features, palier);
  for (const [service, palier] of Object.entries(A.RESERVES)) assert.ok(page.includes('data-reserve="' + service + '"'), service + " : bouton absent du menu"), assert.ok(P.PLANS[palier]);
});
