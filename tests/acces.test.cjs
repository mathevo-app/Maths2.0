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
