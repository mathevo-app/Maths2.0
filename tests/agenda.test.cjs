/* Prochain contrôle (jours restants, plan du jour) et question du jour commune à tous les élèves d'un niveau. */
const test = require("node:test");
const assert = require("node:assert/strict");
const A = require("../agenda.js"), H = require("../accueil.js"), P = require("../parcours.js");
const E = require("../entrainement.js"); require("../entrainement-lycee.js"); require("../entrainement-sup.js");
for (const file of ["3eme", "lycee", "terminale", "sup"]) require("../entrainement-plus-" + file + ".js");

test("jours restants : à minuit, heure locale, et changement d'heure compris", () => {
  const le = (a, m, j, h = 12) => new Date(a, m - 1, j, h);
  assert.equal(A.joursAvant("2027-01-12", le(2027, 1, 12, 23)), 0);
  assert.equal(A.joursAvant("2027-01-12", le(2027, 1, 11, 0)), 1);
  assert.equal(A.joursAvant("2027-01-12", le(2027, 1, 13)), -1);
  assert.equal(A.joursAvant("2027-04-01", le(2027, 3, 25)), 7, "passage à l'heure d'été");
  for (const faux of ["", null, "12/01/2027", "2027-02-31", "2027-13-01"]) assert.equal(A.joursAvant(faux, le(2027, 1, 1)), null, String(faux));
  assert.deepEqual([A.compte(0), A.compte(1), A.compte(5)], ["aujourd’hui", "demain", "dans 5 jours"]);
});

const neuf = id => ({ id, etapes: P.etapes({ pages: 8, competences: 5, exercices: 30 }) });
test("plan : les étapes sont réparties sur les jours restants, le contrôle d'entraînement en dernier", () => {
  const p = A.plan([neuf("a"), neuf("b")], 4);
  assert.equal(p.reste, 8); assert.equal(p.total, 8); assert.equal(p.aujourdhui.length, 2);
  assert.deepEqual(p.aujourdhui.map(x => x.id + x.cle), ["acourse", "askills"]);
  const tout = A.plan([neuf("a"), neuf("b")], 2).aujourdhui.concat(); assert.equal(tout.length, 4);
  assert.equal(A.plan([neuf("a"), neuf("b"), neuf("c")], 1).aujourdhui.length, 4, "jamais plus de quatre étapes affichées");
  assert.equal(A.plan([neuf("a")], 0).aujourdhui.length, 4, "le jour même, on montre ce qui reste");
  assert.equal(A.plan([neuf("a")], 30).aujourdhui.length, 1, "loin du contrôle, une étape par jour suffit");
});
test("plan : ce qui est fait disparaît, un chapitre fini ne demande plus rien", () => {
  const fini = { id: "a", etapes: P.etapes({ lues: 8, pages: 8, solides: 5, competences: 5, reussis: 5, exercices: 30, note: 16 }) };
  assert.deepEqual(A.plan([fini], 3), { reste: 0, aujourdhui: [], total: 4 });
  const presque = { id: "b", etapes: P.etapes({ lues: 8, pages: 8, solides: 5, competences: 5, reussis: 5, exercices: 30, note: 12 }) }, p = A.plan([fini, presque], 3);
  assert.deepEqual([p.reste, p.aujourdhui[0].id, p.aujourdhui[0].cle], [1, "b", "test"]);
  p.aujourdhui.forEach(x => assert.ok(x.minutes >= 5 && x.minutes % 5 === 0));
});

test("question du jour : la même pour tous, différente chaque jour, bien répartie", () => {
  for (const niveau of E.LEVELS) {
    const ids = E.skills.filter(s => s.niveaux.includes(niveau)).map(s => s.id), vues = [], graines = new Set();
    for (let k = 0; k < 120; k++) {
      const d = new Date(2027, 0, 1 + k), cle = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), q = H.duJour(ids, cle, niveau);
      assert.deepEqual(H.duJour([...ids].reverse(), cle, niveau), q, "l'ordre du catalogue ne doit rien changer");
      assert.ok(q.d >= 1 && q.d <= 3 && Number.isInteger(q.seed) && q.seed > 0); vues.push(q.id); graines.add(q.seed);
      assert.equal(E.question(q.id, q.seed, q.d).verif(), true, q.id);
    }
    assert.ok(new Set(vues).size >= Math.min(ids.length, 120) * .45, niveau + " : " + new Set(vues).size + " compétences sur " + ids.length);
    assert.equal(graines.size, 120); assert.ok(vues.filter((x, i) => i && x === vues[i - 1]).length <= 12, niveau);
  }
  assert.equal(H.duJour([], "2027-01-01", "L1"), null);
  assert.deepEqual(["2027-01-04", "2027-01-06", "2027-01-10"].map(j => H.duJour(["a"], j, "L1").d), [1, 2, 3], "plus relevée le week-end");
});

test("accompagnement : le rythme à tenir avant l'épreuve", () => {
  const { rythme, CAPS } = require("../accueil.js");
  assert.equal(rythme(12, 0), "");
  assert.equal(rythme(0, 100), "Programme bouclé : place aux sujets complets.");
  assert.match(rythme(12, 40), /^Dernière ligne droite/);
  assert.equal(rythme(12, 170), "Un chapitre par semaine suffit pour finir six semaines avant l’épreuve.");
  assert.equal(rythme(6, 170), "Un chapitre toutes les 3 semaines suffit pour finir six semaines avant l’épreuve.");
  assert.equal(rythme(20, 112), "2 chapitres par semaine pour finir six semaines avant l’épreuve.");
  assert.deepEqual(Object.keys(CAPS), ["Première", "Terminale"]);
  for (const c of Object.values(CAPS)) assert.match(c.date, /^\d{4}-\d{2}-\d{2}$/);
});
