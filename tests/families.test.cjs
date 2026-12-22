/* Exercices générés : chaque jeu de données est recontrôlé, aucune valeur oubliée, aucun doublon. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { families } = require("../exercise-families.js");

const root = path.resolve(__dirname, "..");
const context = {};
context.window = context;
vm.createContext(context);
for (const file of ["data.js", "curriculum.js", "course-revisions.js", "exercise-revisions.js", "content-extra.js", "automatismes.js", "levels-content.js", "exercise-families.js", "chains-core.js", "chains-expertes.js", "chains-prepa.js", "chains-lycee.js", "chains-suite.js", "chains-sup.js", "chains-proba.js", "chains-proba-spe.js", "chains-sup-plus.js", "chains-spe-plus.js", "chains-recurrence.js", "brevet-nombres.js", "brevet-fonctions.js", "brevet-geometrie.js", "problemes-3eme.js", "problemes-seconde-premiere.js", "problemes-terminale.js", "problemes-l1.js", "problemes-spe.js", "review-extra.js", "corrections.js"])
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });

test("chaque jeu de données passe son contrôle indépendant", () => {
  families.forEach((family, f) => family.data.forEach(data => assert.ok(family.ok(data), "famille " + f + " (" + family.topic + ") : " + JSON.stringify(data))));
});

test("aucun texte incomplet ni écriture fautive", () => {
  for (const e of context.EXERCISES.filter(e => e.i18n)) {
    const texts = [e.question, e.answer, e.check, ...e.hints, ...e.solutionSteps, ...Object.values(e.i18n)];
    for (const text of texts) {
      assert.ok(text && !/«\w+»|undefined|NaN|Infinity|\+-|--\d|\+\+/.test(text), e.id + " : " + text);
      assert.equal((text.match(/\$/g) || []).length % 2, 0, e.id + " : dollars " + text);
    }
  }
});

test("identifiants et énoncés uniques ; Seconde, Première et Spé bien fournies ; plus de L2", () => {
  const all = context.EXERCISES;
  assert.equal(new Set(all.map(e => e.id)).size, all.length);
  const generated = all.filter(e => e.i18n);
  assert.equal(new Set(generated.map(e => e.topic + e.question)).size, generated.length);
  assert.ok(!context.TOPICS.some(t => t.level === "L2") && !all.some(e => e.level === "L2"));
  for (const t of context.TOPICS.filter(t => ["Seconde", "Première", "Spé"].includes(t.level)))
    assert.ok(all.filter(e => e.topic === t.id).length >= 4, t.id);
});
