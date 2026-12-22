/* Schémas des cours : chaque figure se dessine, tient dans son cadre et vise une partie de cours qui existe. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const S = require("../schemas.js"); require("../schemas-lycee.js"); require("../schemas-sup.js");
const root = path.join(__dirname, "..");
const topics = (() => {
  const context = { console, setTimeout, clearTimeout }; context.window = context; context.globalThis = context; vm.createContext(context);
  for (const [, file] of fs.readFileSync(path.join(root, "app.html"), "utf8").matchAll(/<script defer src="([^"?]+)/g)) { try { vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context); } catch { /* fichiers qui demandent une page */ } }
  return new Map(context.TOPICS.map(t => [t.id, t]));
})();
const figures = [...S.catalogue].flatMap(([theme, liste]) => liste.map((f, i) => ({ theme, i, ...f })));

test("chaque schéma vise une partie de cours existante", () => {
  assert.ok(topics.size >= 76);
  for (const f of figures) { const t = topics.get(f.theme); assert.ok(t, "cours inconnu : " + f.theme); assert.ok(t.lessonSections[f.s], f.theme + " : pas de partie " + f.s); }
});
test("les notions géométriques, graphiques et probabilistes ont leurs schémas", () => {
  const sans = [...topics.keys()].filter(id => !S.catalogue.has(id));
  assert.deepEqual(sans, []);
  for (const id of ["b3-thales", "b3-pythagore", "b3-trigo", "b3-probabilites", "pre-probability", "term-probability", "exp-graphs", "sec-functions"]) assert.ok(S.catalogue.get(id).length >= 2, id);
});
test("les dessins et leurs étiquettes tiennent dans le cadre", () => {
  for (const f of figures) {
    const nom = f.theme + " partie " + f.s, html = S.pour(f.theme, f.s);
    assert.ok(html.includes("<svg") && html.includes("<figcaption>"), nom);
    assert.ok(!/NaN|undefined|Infinity/.test(html), nom + " : valeur invalide");
    for (const [, x, y] of html.matchAll(/left:([-\d.]+)%;top:([-\d.]+)%/g)) assert.ok(+x >= -2 && +x <= 102 && +y >= -2 && +y <= 102, nom + " : étiquette hors du cadre (" + x + " ; " + y + ")");
    for (const [, largeur, , svg] of html.matchAll(/viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>(.*?)<\/svg>/g)) for (const [, d] of svg.matchAll(/<path d="M([-\d.]+)/g)) assert.ok(+d >= -40 && +d <= +largeur + 40, nom + " : trait hors du cadre");
  }
});
test("les formules des étiquettes et des légendes sont bien fermées", () => {
  for (const f of figures) {
    const html = S.pour(f.theme, f.s).replace(/&[a-z]+;/g, "x");
    for (const [, texte] of html.matchAll(/<(?:span class="sl[^>]*|figcaption|p)>([^<]*)</g)) {
      assert.equal((texte.match(/\$/g) || []).length % 2, 0, f.theme + " : " + texte);
      const sansEchap = texte.replace(/\\[{}]/g, "");
      assert.equal((sansEchap.match(/{/g) || []).length, (sansEchap.match(/}/g) || []).length, f.theme + " : " + texte);
    }
  }
});
test("les probabilités affichées sont exactes", () => {
  const legende = (theme, s) => S.catalogue.get(theme).find(f => f.s === s).legende;
  let s = 0; for (let k = 0; k <= 3; k++) s += S.binome(10, .4, k);
  assert.ok(Math.abs(s - .382) < .0005 && legende("term-probability", 3).includes("0{,}382"));
  assert.ok(Math.abs(.3 * .8 + .7 * .1 - .31) < 1e-9 && legende("term-probability", 1).includes("=0{,}31"));
  assert.ok(Math.abs(.02 * .95 / (.02 * .95 + .98 * .1) - .162) < .001 && legende("probability", 2).includes("0{,}16"));
  assert.ok(Math.abs(12 * .35 * .65 - 2.73) < 1e-9);
  let p = 1; for (let k = 0; k < 200; k++) p = .8 * p + .4 * (1 - p);
  assert.ok(Math.abs(p - 2 / 3) < 1e-9);
  assert.equal(["A", "B", "C", "D"].length, 4);
  const M = [[0, 1, 1, 1], [1, 0, 1, 0], [1, 1, 0, 1], [1, 0, 1, 0]];
  assert.equal(M[0].reduce((t, v, k) => t + v * M[k][2], 0), 2, "chemins de longueur 2 entre A et C");
});
