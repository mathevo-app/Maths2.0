/* Chaque énoncé est traduit dans les 5 langues, avec les mêmes formules qu'en français. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const api = require("../content-i18n.js");

const root = path.resolve(__dirname, "..");
const context = {};
context.window = context;
context.self = context;
vm.createContext(context);
const load = file => vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
["data.js", "curriculum.js", "course-revisions.js", "exercise-revisions.js", "content-extra.js", "automatismes.js", "levels-content.js", "exercise-families.js", "chains-core.js", "chains-expertes.js", "chains-prepa.js", "chains-lycee.js", "chains-suite.js", "chains-sup.js", "chains-proba.js", "chains-proba-spe.js", "chains-sup-plus.js", "chains-spe-plus.js", "chains-recurrence.js", "brevet-nombres.js", "brevet-fonctions.js", "brevet-geometrie.js", "problemes-3eme.js", "problemes-seconde-premiere.js", "problemes-terminale.js", "problemes-l1.js", "problemes-spe.js", "review-extra.js", "corrections.js", "locales.js", "locales-extra.js", "locales-atelier.js"].forEach(load);
const LANGUAGES = ["en", "es", "pt", "de", "it"];
LANGUAGES.forEach(l => load("content-i18n/" + l + ".js"));
const exercises = Object.values(context.EXERCISES);

// Formules comparées sans les espaces ; virgule/point décimal et noms d'opérateurs selon l'usage local.
const formulas = text => (text.match(/\\\([\s\S]*?\\\)|\$[^$]*\$/g) || []).map(f => f
  .replace(/\\operatorname\{(?:Vect|Span|Gen)\}/g, "SPAN")
  .replace(/\\operatorname\{(?:rg|rank|car)\}/g, "RANK")
  .replace(/\{,\}/g, ",")
  .replace(/(\d)\.(\d)/g, "$1,$2")
  .replace(/\s+/g, "")).sort();

for (const language of LANGUAGES) {
  test(language + " : tous les exercices, mêmes formules", () => {
    const rows = api.parse(context.MathEvoContent[language]);
    assert.equal(rows.size, exercises.filter(e => !e.i18n && !e.frOnly).length);
    // Les exercices des chaînes sont rédigés en français uniquement.
    for (const exercise of exercises.filter(e => !e.frOnly)) {
      const row = rows.get(exercise.id) || { title: "", question: exercise.i18n?.[language] };
      assert.ok(row.question, exercise.id);
      assert.equal(!row.title, api.GENERATED.test(exercise.title), exercise.id + " : titre");
      assert.deepEqual(formulas(row.question), formulas(exercise.question), exercise.id + " : formules");
    }
  });
}

test("revenir au français restaure exactement l'original", () => {
  const copy = exercises.map(e => ({ id: e.id, title: e.title, question: e.question }));
  api.apply(copy, "de", context.MathEvoContent, text => text);
  assert.notEqual(copy[0].question, exercises[0].question);
  api.apply(copy, "fr", context.MathEvoContent, text => text);
  copy.forEach((e, i) => { assert.equal(e.question, exercises[i].question); assert.equal(e.title, exercises[i].title); });
});

test("dictionnaire : six colonnes remplies, aucune clé en double", () => {
  const seen = new Set();
  for (const row of context.MathEvoLocales) {
    assert.equal(row.length, 6, row[0]);
    assert.ok(row.every(v => typeof v === "string" && v.trim()), row[0]);
    assert.ok(!seen.has(row[0]), "doublon : " + row[0]);
    seen.add(row[0]);
  }
});
