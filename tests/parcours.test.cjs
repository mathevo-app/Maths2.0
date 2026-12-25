/* Parcours d'un chapitre (étapes, pages lues) et bibliothèque des chapitres (rangement, recherche, aperçus d'énoncés). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const P = require("../parcours.js"), B = require("../chapitres.js"), V = require("../vignettes.js");

const root = path.resolve(__dirname, "..");
const files = [...fs.readFileSync(path.join(root, "app.html"), "utf8").matchAll(/<script defer src="([^"?]+)\?v=/g)].map(m => m[1]);
const ctx = { console, setTimeout, clearTimeout }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const file of files.slice(0, files.indexOf("corrections.js") + 1)) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file });
vm.runInContext("this.T = TOPICS; this.X = EXERCISES;", ctx);
const TOPICS = Array.from(ctx.T), EXERCISES = Array.from(ctx.X);

test("étapes : rien au départ, tout à la fin, et jamais plus de 100 %", () => {
  const vide = P.etapes({ pages: 0, competences: 5, exercices: 30 });
  assert.deepEqual(vide.map(e => e.cle), ["course", "skills", "practice", "test"]);
  assert.equal(P.part(vide), 0); assert.equal(P.acquis(vide), false); assert.equal(P.suivante(vide).cle, "course");
  const fini = P.etapes({ lues: 10, pages: 10, solides: 5, competences: 5, reussis: 12, exercices: 30, note: 19 });
  assert.equal(P.part(fini), 1); assert.equal(P.acquis(fini), true); assert.equal(P.suivante(fini), null);
  const milieu = P.etapes({ lues: 10, pages: 10, solides: 2, competences: 5, reussis: 1, exercices: 30, note: 13.5 });
  assert.deepEqual(milieu.map(e => e.ok), [true, false, false, false]); assert.equal(P.suivante(milieu).cle, "skills");
  assert.equal(milieu[3].texte, "13,5/20");
  assert.ok(P.etapes({ lues: 40, pages: 10 })[0].r <= 1);
});

test("étapes : la note valide à 14/20, cinq exercices suffisent, une étape sans contenu disparaît", () => {
  const e = o => Object.fromEntries(P.etapes({ pages: 4, competences: 3, exercices: 30, ...o }).map(x => [x.cle, x.ok]));
  assert.equal(e({ note: 13.5 }).test, false); assert.equal(e({ note: 14 }).test, true); assert.equal(e({ note: 0 }).test, false);
  assert.equal(e({ reussis: 4 }).practice, false); assert.equal(e({ reussis: 5 }).practice, true);
  assert.equal(e({ reussis: 2, exercices: 2 }).practice, true, "un petit chapitre se termine aussi");
  assert.deepEqual(P.etapes({ pages: 3, competences: 0, exercices: 0 }).map(x => x.cle), ["course"]);
});

test("lecture : chaque page compte une fois, et un cours remanié garde la part déjà lue", () => {
  let l = P.lecture(null, 0, 5); assert.deepEqual(l, { v: [0], n: 5 });
  l = P.lecture(l, 0, 5); l = P.lecture(l, 3, 5); assert.deepEqual(l, { v: [0, 3], n: 5 });
  assert.deepEqual(P.lecture(l, 9, 5).v, [0, 3], "page inexistante ignorée");
  const complet = { v: [0, 1, 2, 3], n: 4 };
  assert.equal(P.lecture(complet, 0, 8).v.length, 8, "un cours fini le reste quand il est redécoupé");
  assert.ok(P.lecture({ v: [0, 1], n: 4 }, 0, 8).v.length >= 4);
  for (const abime of [undefined, 3, { v: "x" }, { v: [null, "2", 1], n: 3 }]) assert.ok(Array.isArray(P.lecture(abime, 1, 3).v));
});

test("bibliothèque : chaque chapitre se retrouve dans au moins un niveau, sans doublon, dans un domaine connu", () => {
  const vus = new Set();
  for (const [niveau] of B.NIVEAUX) {
    const groupes = B.range(TOPICS, niveau, V.noms), ids = groupes.flatMap(([, l]) => l.map(t => t.id));
    assert.ok(ids.length >= 6, niveau + " : " + ids.length); assert.equal(new Set(ids).size, ids.length, niveau);
    groupes.forEach(([g]) => assert.ok(V.noms.includes(g), "domaine sans couleur : " + g));
    ids.forEach(id => vus.add(id));
  }
  assert.deepEqual(TOPICS.filter(t => !vus.has(t.id)).map(t => t.id), []);
  assert.equal(B.range(TOPICS, "Terminale", V.noms).at(-1)[0], B.EXPERTES, "l'option vient en dernier");
});

test("recherche d'un chapitre : sans accents ni majuscules, par notion, le titre d'abord", () => {
  const ids = q => B.cherche(TOPICS, q).map(t => t.id);
  assert.ok(ids("PYTHAGORE").includes("b3-pythagore")); assert.equal(ids("pythagore")[0], "b3-pythagore");
  assert.ok(ids("derivee").length > 2); assert.deepEqual(ids("derivee"), ids("dérivée"));
  assert.ok(ids("l'espace").includes("term-vectors"));
  assert.deepEqual(ids("zzzz"), []); assert.deepEqual(ids("  "), []);
});

test("aperçu d'un énoncé : jamais de formule coupée, longueur raisonnable", () => {
  for (const e of EXERCISES) {
    const a = B.apercu(e.question);
    assert.equal((a.match(/\\\(/g) || []).length, (a.match(/\\\)/g) || []).length, e.id);
    assert.equal((a.match(/(?<!\\)\$/g) || []).length % 2, 0, e.id);
    assert.ok(a.replace(/\\\(.*?\\\)|\$[^$]*\$/g, "xxx").length <= 135, e.id + " : " + a.length);
    assert.ok(a.trim(), e.id);
  }
  assert.equal(B.apercu("Résoudre $x^2=4$."), "Résoudre $x^2=4$.");
  assert.ok(B.apercu("mot ".repeat(80)).endsWith("…"));
});

test("contenu : les indices et vérifications tutoient l'élève", () => {
  const vous = /(?<![\p{L}\\$-])(?!chez|assez|nez|rendez)[\p{L}]+ez(?![\p{L}])|(?<!rendez-)\bvous\b|\bvotre\b|\bvos\b/iu;
  const fautes = EXERCISES.flatMap(e => [...(e.hints || []), e.check || "", e.title].filter(t => vous.test(t)).map(t => e.id + " : " + t));
  assert.deepEqual(fautes, []);
});
