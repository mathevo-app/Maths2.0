/* Démonstrations à reconstituer : contenu bien formé, ordre vérifié, intrus expliqués, retours justes. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const D = require("../preuves.js"); require("../preuves-contenu.js");
const B = require("../chapitres.js"), V = require("../vignettes.js");
const root = path.resolve(__dirname, "..");
const files = [...fs.readFileSync(path.join(root, "app.html"), "utf8").matchAll(/<script defer src="([^"?]+)\?v=/g)].map(m => m[1]);
const ctx = { console, setTimeout, clearTimeout }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const file of files.slice(0, files.indexOf("corrections.js") + 1)) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file });
vm.runInContext("this.T = TOPICS;", ctx);
const TOPICS = Array.from(ctx.T);

test("contenu : identifiants uniques, chapitres connus, étapes et intrus complets", () => {
  assert.ok(D.preuves.length >= 60, D.preuves.length + " démonstrations");
  assert.equal(new Set(D.preuves.map(p => p.id)).size, D.preuves.length);
  for (const p of D.preuves) {
    assert.ok(TOPICS.some(t => t.id === p.theme), p.id);
    assert.ok(p.etapes.length >= 4 && p.etapes.length <= 7, p.id + " : " + p.etapes.length + " étapes");
    assert.ok(p.intrus.length >= 1 && p.intrus.length <= 2, p.id);
    p.intrus.forEach(x => assert.ok(x.raison.length > 15, p.id + " : intrus sans explication"));
    assert.ok(p.titre && p.enonce && p.idee, p.id);
    assert.equal(new Set([...p.etapes, ...p.intrus].map(e => e.t)).size, p.etapes.length + p.intrus.length, p.id + " : étape répétée");
    assert.equal(p.etapes[0].rang, 1, p.id);
  }
});

test("contenu : formules fermées et accolades équilibrées", () => {
  for (const p of D.preuves) for (const t of [p.titre, p.enonce, p.idee, ...p.etapes.map(e => e.t), ...p.intrus.flatMap(e => [e.t, e.raison])]) {
    assert.equal((t.match(/\$/g) || []).length % 2, 0, p.id + " : " + t);
    for (const [, f] of t.matchAll(/\$([^$]*)\$/g)) {
      assert.equal((f.match(/(?<!\\)\{/g) || []).length, (f.match(/(?<!\\)\}/g) || []).length, p.id + " : " + f);
      assert.equal((f.match(/\\left(?![a-z])/g) || []).length, (f.match(/\\right(?![a-z])/g) || []).length, p.id + " : " + f);
      assert.ok(!/\\\\[a-zA-Z]/.test(f), p.id + " : barre oblique doublée " + f);
    }
  }
});

test("chaque niveau a ses démonstrations", () => {
  for (const [niveau] of B.NIVEAUX) { const ids = new Set(B.range(TOPICS, niveau, V.noms).flatMap(([, l]) => l.map(t => t.id))); assert.ok(D.preuves.filter(p => ids.has(p.theme)).length >= 5, niveau); }
});

test("vérification : l'ordre exact est accepté, les étapes échangeables aussi", () => {
  for (const p of D.preuves) {
    const ordre = p.etapes.map((_, i) => String(i));
    assert.equal(D.verifie(p, ordre).complet, true, p.id);
    p.etapes.forEach((e, i) => { if (i && e.rang === p.etapes[i - 1].rang) { const autre = ordre.slice(); [autre[i - 1], autre[i]] = [autre[i], autre[i - 1]]; assert.equal(D.verifie(p, autre).complet, true, p.id + " : échange " + i); } });
    assert.equal(D.verifie(p, ordre.slice(0, -1)).type, "incomplet"); assert.equal(D.verifie(p, ordre.slice(0, -1)).justes, ordre.length - 1);
  }
});

test("vérification : une étape mal placée ou un intrus est signalé à sa place, avec une raison", () => {
  for (const p of D.preuves) {
    const ordre = p.etapes.map((_, i) => String(i));
    for (let i = 0; i + 1 < ordre.length; i++) if (p.etapes[i].rang !== p.etapes[i + 1].rang) { const faux = ordre.slice(); [faux[i], faux[i + 1]] = [faux[i + 1], faux[i]]; const r = D.verifie(p, faux); assert.equal(r.complet, false, p.id); assert.equal(r.type, "ordre"); assert.ok(r.erreur <= i, p.id); }
    const r = D.verifie(p, [ordre[0], "x0", ...ordre.slice(1)]); assert.deepEqual([r.type, r.erreur, r.justes], ["intrus", 1, 1]); assert.equal(r.raison, p.intrus[0].raison);
    assert.equal(D.verifie(p, [ordre[0], ordre[0]]).complet, false);
  }
  assert.equal(D.verifie(D.preuves[0], []).complet, false);
});

test("bandelettes : toutes les étapes et tous les intrus, une seule fois", () => {
  for (const p of D.preuves) { const b = D.bandelettes(p); assert.equal(b.length, p.etapes.length + p.intrus.length); assert.equal(new Set(b.map(x => x.cle)).size, b.length); }
});
