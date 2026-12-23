/* Repères : chaque chapitre a son dessin, chaque domaine sa couleur, et le mode hors ligne garde les nouveaux fichiers. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const root = path.resolve(__dirname, ".."), read = name => fs.readFileSync(path.join(root, name), "utf8"), V = require("../vignettes.js");
const context = {}; context.window = context; vm.createContext(context);
const scripts = [...read("app.html").matchAll(/<script defer src="((?:data|curriculum|course-revisions|exercise-revisions|content-extra|automatismes|levels-content|exercise-families|chains-[a-z-]+|brevet-[a-z]+)\.js)/g)].map(m => m[1]);
scripts.forEach(file => vm.runInContext(read(file), context, { filename: file }));
const topics = vm.runInContext("TOPICS", context);

test("un dessin par chapitre, sans coordonnée invalide", () => {
  assert.ok(topics.length > 60, "chapitres chargés : " + topics.length);
  const missing = topics.filter(t => !V.svg(t.id)).map(t => t.id);
  assert.equal(missing.join(), "");
  for (const id of V.ids) assert.doesNotMatch(V.svg(id), /NaN|undefined|Infinity/, id);
  // Rien ne sort nettement du cadre de 64 × 48.
  for (const id of V.ids) for (const [, x, y] of V.svg(id).matchAll(/c[xX]="([-\d.]+)" cy="([-\d.]+)"/g)) assert.ok(x >= 2 && x <= 62 && y >= 2 && y <= 46, id + " : " + x + "," + y);
});
test("chaque domaine a une couleur définie dans reperes.css", () => {
  const css = read("reperes.css");
  for (const t of topics) { assert.ok(V.noms.includes(t.strand || t.category), t.id + " : " + (t.strand || t.category)); assert.ok(css.includes("." + V.duTheme(t).classe + "{"), t.id); }
});
test("les fichiers des repères sont gardés hors ligne", () => {
  for (const file of ["vignettes.js", "reperes.js", "reperes.css"]) assert.ok(read("sw.js").includes("./" + file + "?v="), file);
});
