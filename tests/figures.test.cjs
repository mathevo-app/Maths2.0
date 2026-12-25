/* Figures des corrections : chacune se calcule, tient dans son cadre et vise un exercice qui existe. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const F = require("../figures.js"); require("../figures-lycee.js"); require("../figures-sup.js");
const E = require("../entrainement.js"); globalThis.MathEvoEntrainement = E; require("../entrainement-lycee.js"); require("../entrainement-sup.js"); for (const file of ["3eme", "lycee", "terminale", "sup"]) require("../entrainement-plus-" + file + ".js");
const root = path.join(__dirname, "..");
const exercices = (() => {
  const context = { console, setTimeout, clearTimeout }; context.window = context; context.globalThis = context; vm.createContext(context);
  for (const [, file] of fs.readFileSync(path.join(root, "app.html"), "utf8").matchAll(/<script defer src="([^"?]+)/g)) { try { vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context); } catch { /* fichiers qui demandent une page */ } }
  return new Map(context.EXERCISES.map(e => [e.id, e]));
})();
function controle(html, nom) {
  assert.ok(html.includes("<svg") && html.includes("<figcaption>"), nom);
  assert.ok(!/NaN|undefined|Infinity|\bnull\b/.test(html), nom + " : valeur invalide");
  for (const [, x, y] of html.matchAll(/left:([-\d.]+)%;top:([-\d.]+)%/g)) assert.ok(+x >= -3 && +x <= 103 && +y >= -3 && +y <= 103, nom + " : étiquette hors du cadre (" + x + " ; " + y + ")");
  for (const [, texte] of html.replace(/&[a-z]+;/g, "x").matchAll(/<(?:span class="sl[^>]*|figcaption)>([^<]*)</g)) {
    assert.equal((texte.match(/\$/g) || []).length % 2, 0, nom + " : " + texte);
    const s = texte.replace(/\\[{}]/g, ""); assert.equal((s.match(/{/g) || []).length, (s.match(/}/g) || []).length, nom + " : " + texte);
  }
}
test("chaque figure de correction se calcule sans incohérence et vise un exercice existant", () => {
  assert.ok(F.catalogue.size >= 700);
  for (const [id, figs] of F.catalogue) { assert.ok(exercices.has(id), "exercice inconnu : " + id); for (const f of figs) controle(F.html(f.dessine, f.legende), id); }
});
test("la correction garde toutes ses étapes, dans l’ordre", () => {
  for (const id of F.catalogue.keys()) { const steps = (exercices.get(id).solutionSteps || []).filter(Boolean), s = steps.length ? steps : ["réponse"], p = F.etapes(id, s); assert.deepEqual([...p.filter(x => x.texte).flatMap(x => [...x.texte])], [...s], id); assert.equal(p.filter(x => x.html).length, F.catalogue.get(id).length, id); }
});
test("une figure fausse est refusée", () => {
  assert.throws(() => F.etude({ p: [1], sg: [["x", x => x]] }), /signe/);
  assert.throws(() => F.etude({ p: [1], f: ["f", x => x * x] }), /monotone/);
  assert.throws(() => F.thales({ AM: 2, AB: 5, AN: 3, AC: 6 }), /Thalès/);
  assert.throws(() => F.proba([["A", "0.7", 1], ["B", "0.6", 0]]), /1/);
});
test("les totaux des arbres sont exacts", () => {
  assert.equal(F.deux("1/2", "1/3", "1/5").total, "\\tfrac{4}{15}");
  assert.equal(F.deux("0.02", "0.95", "0.1").total, "0{,}117");
  assert.equal(F.rangees([6, 12, 3, 15, 9, 20]).mediane, 10.5);
});
test("l’entraînement infini dessine ses figures pour toutes les questions tirées", () => {
  const vues = new Set();
  for (const s of E.skills) for (let g = 1; g <= 40; g++) for (const d of [1, 2, 3]) { const q = E.question(s.id, g * 7919, d); if (!q.fig) continue; vues.add(s.id); const [nom, ...data] = q.fig, [dessin, legende] = F.auto[nom](...data); controle(F.html(dessin, legende), s.id + " " + g); }
  assert.ok(vues.size >= 30);
});
