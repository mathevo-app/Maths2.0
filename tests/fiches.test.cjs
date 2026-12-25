/* Fiches de révision : une fiche par chapitre, formules bien formées, égalités recalculées, recherche. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const F = require("../fiches.js"); for (const f of ["college", "lycee", "sup"]) require("../fiches-" + f + ".js");
const root = path.resolve(__dirname, "..");
const files = [...fs.readFileSync(path.join(root, "app.html"), "utf8").matchAll(/<script defer src="([^"?]+)\?v=/g)].map(m => m[1]);
const ctx = { console, setTimeout, clearTimeout }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const file of files.slice(0, files.indexOf("corrections.js") + 1)) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file });
vm.runInContext("this.T = TOPICS;", ctx);
const TOPICS = Array.from(ctx.T);
const COMMANDES = new Set(("arg div langle rangle alpha approx arccos arcsin arctan begin beta bigcap bigcup Big big binom cdot cdots chi circ cos cup cap dbinom deg delta Delta det dfrac dim displaystyle dots ell end equiv exists exp forall frac gamma Gamma geqslant iff implies in infty int lambda ldots left leftarrow leftrightarrow leqslant lim ll ln longrightarrow mapsto max mathbb mathcal mathrm mathsf mid min mu nabla ne nearrow neg neq notin operatorname oplus Omega overline overrightarrow parallel partial perp phi varphi pi pm prod qquad quad right searrow sigma sim simeq sin sqrt subset sum sup tan text theta times to underbrace varepsilon vec wedge widehat").split(" "));

test("une fiche pour chaque chapitre, avec au moins six lignes complètes", () => {
  assert.deepEqual(TOPICS.filter(t => !F.fiches.has(t.id)).map(t => t.id), []);
  assert.deepEqual([...F.fiches.keys()].filter(k => !TOPICS.some(t => t.id === k)), []);
  for (const [id, lignes] of F.fiches) {
    assert.ok(lignes.length >= 6 && lignes.length <= 14, id + " : " + lignes.length);
    assert.equal(new Set(lignes.map(l => l.nom)).size, lignes.length, id + " : nom répété");
    lignes.forEach(l => assert.ok(l.nom && l.corps, id + " : ligne incomplète " + l.nom));
  }
});

test("formules bien formées : dollars, accolades, délimiteurs, commandes connues", () => {
  for (const [id, lignes] of F.fiches) for (const l of lignes) {
    const texte = l.corps + " " + l.condition, ou = id + " · " + l.nom;
    assert.equal((texte.match(/\$/g) || []).length % 2, 0, ou);
    for (const [, f] of texte.matchAll(/\$([^$]*)\$/g)) {
      assert.ok(f.trim(), ou + " : formule vide");
      assert.equal((f.match(/(?<!\\)\{/g) || []).length, (f.match(/(?<!\\)\}/g) || []).length, ou + " : accolades " + f);
      assert.equal((f.match(/\\left(?![a-z])/g) || []).length, (f.match(/\\right(?![a-z])/g) || []).length, ou + " : \\left sans \\right " + f);
      assert.equal((f.match(/\\begin/g) || []).length, (f.match(/\\end/g) || []).length, ou);
      for (const [, nom] of f.replace(/\\\\/g, " ").matchAll(/\\([a-zA-Z]+)/g)) assert.ok(COMMANDES.has(nom), ou + " : commande \\" + nom);
    }
  }
});

test("plusieurs formules sur une ligne : séparées sans couper une accolade", () => {
  assert.equal(F.morceaux("a=b\\qquad c=d"), "$a=b$ $c=d$");
  assert.equal(F.morceaux("\\displaystyle\\lim_{x\\to0}f\\quad\\sum u"), "$\\displaystyle\\lim_{x\\to0}f$ $\\displaystyle \\sum u$");
  assert.equal(F.morceaux("\\begin{cases}a\\quad b\\end{cases}"), "$\\begin{cases}a\\quad b\\end{cases}$");
  assert.equal(F.morceaux("\\text{x \\quad y}"), "$\\text{x \\quad y}$");
});

test("recherche dans le formulaire : par nom, par famille de mots, par chapitre", () => {
  const noms = q => F.trouve(TOPICS, q).map(x => x.t.id + "/" + x.l.nom);
  assert.ok(noms("al-kashi").some(n => n.startsWith("pre-scalar/")));
  assert.ok(noms("dérivée").some(n => n.startsWith("term-functions/")), "« dérivée » doit trouver « Dérivation »");
  assert.deepEqual(noms("derivee"), noms("dérivée"));
  assert.ok(noms("volume boule").length || noms("boule").includes("b3-espace/Boule"));
  assert.equal(F.trouve(TOPICS, "discriminant")[0].l.nom, "Discriminant");
  assert.deepEqual(noms(""), []); assert.deepEqual(noms("qsdfgh"), []);
});

/* Recalcul : les grandes formules sont vérifiées par un autre chemin que celui de la fiche. */
test("les formules clés sont justes : recalcul numérique", () => {
  const pres = (a, b, quoi, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), quoi + " : " + a + " ≠ " + b);
  const derive = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h), integre = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
  const fact = n => n < 2 ? 1 : n * fact(n - 1), C = (n, k) => fact(n) / fact(k) / fact(n - k);
  for (const x of [.3, .7, 1.4]) {
    pres(derive(Math.atan, x), 1 / (1 + x * x), "arctan'"); pres(derive(Math.tan, x), 1 + Math.tan(x) ** 2, "tan'");
    pres(derive(t => Math.sqrt(t), x), 1 / (2 * Math.sqrt(x)), "racine'"); pres(derive(t => t * Math.log(t) - t, x), Math.log(x), "primitive de ln");
    pres(derive(t => -Math.log(Math.abs(Math.cos(t))), x), Math.tan(x), "primitive de tan"); pres(derive(t => Math.atan(t / 2) / 2, x), 1 / (x * x + 4), "primitive de 1/(x²+a²)");
  }
  for (const x of [.3, .7]) { pres(derive(Math.asin, x), 1 / Math.sqrt(1 - x * x), "arcsin'"); pres(derive(Math.acos, x), -1 / Math.sqrt(1 - x * x), "arccos'"); }
  // Développements limités : l'erreur est bien d'ordre supérieur au dernier terme écrit.
  const ordre = (f, p, n, quoi) => { const e = x => Math.abs(f(x) - p(x)) / Math.abs(x) ** n; assert.ok(e(.02) < e(.08) + 1e-9 && e(.02) < .05, quoi); };
  ordre(Math.tan, x => x + x ** 3 / 3, 4, "DL tan"); ordre(Math.atan, x => x - x ** 3 / 3, 4, "DL arctan"); ordre(x => Math.sqrt(1 + x), x => 1 + x / 2 - x * x / 8, 2, "DL racine");
  ordre(Math.cos, x => 1 - x * x / 2 + x ** 4 / 24, 5, "DL cos"); ordre(Math.sin, x => x - x ** 3 / 6 + x ** 5 / 120, 6, "DL sin"); ordre(x => Math.log(1 + x), x => x - x * x / 2 + x ** 3 / 3, 3, "DL ln");
  // Lois usuelles : espérance et variance refaites à partir de la définition.
  const moments = (vals) => { const s = vals.reduce((a, [, p]) => a + p, 0), e = vals.reduce((a, [x, p]) => a + x * p, 0), v = vals.reduce((a, [x, p]) => a + x * x * p, 0) - e * e; pres(s, 1, "somme des probabilités", 1e-9); return [e, v]; };
  const egal = ([e, v], E, V, quoi) => { pres(e, E, quoi + " espérance"); pres(v, V, quoi + " variance"); };
  egal(moments(Array.from({ length: 10 }, (_, k) => [k, C(9, k) * .3 ** k * .7 ** (9 - k)])), 9 * .3, 9 * .3 * .7, "binomiale");
  egal(moments(Array.from({ length: 7 }, (_, k) => [k + 1, 1 / 7])), 4, 48 / 12, "uniforme");
  egal(moments(Array.from({ length: 400 }, (_, k) => [k + 1, .8 ** k * .2])), 5, .8 / .04, "géométrique");
  egal(moments(Array.from({ length: 60 }, (_, k) => [k, Math.exp(-3 + k * Math.log(3)) / fact(k)])), 3, 3, "Poisson");
  pres(moments(Array.from({ length: 4 }, (_, k) => [k, C(4, k) * C(6, 3 - k) / C(10, 3)]))[0], 3 * 4 / 10, "sans remise");
  pres(integre(x => x * 2 * Math.exp(-2 * x), 0, 25), .5, "exponentielle E", 1e-4); pres(integre(x => x * x * 2 * Math.exp(-2 * x), 0, 25) - .25, .25, "exponentielle V", 1e-4);
  pres(integre(x => Math.exp(-x * x), -9, 9), Math.sqrt(Math.PI), "Gauss"); pres(integre(x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), -1.96, 1.96), .95, "1,96", 1e-3);
  // Géométrie et algèbre.
  pres(integre(x => Math.PI * (9 - x * x), -3, 3), 4 / 3 * Math.PI * 27, "boule"); pres(integre(x => Math.PI * (x / 5 * 2) ** 2, 0, 5), Math.PI * 4 * 5 / 3, "cône");
  const [b, c, A] = [5, 7, 1.1], a2 = (c - b * Math.cos(A)) ** 2 + (b * Math.sin(A)) ** 2; pres(b * b + c * c - 2 * b * c * Math.cos(A), a2, "Al-Kashi");
  const M = [2, -1, 5], P = [1, -2, 2, 4], d = P[0] * M[0] + P[1] * M[1] + P[2] * M[2] + P[3], H = M.map((m, i) => m - d / 9 * P[i]); pres(Math.hypot(...M.map((m, i) => m - H[i])), Math.abs(d) / 3, "distance point-plan"); pres(P[0] * H[0] + P[1] * H[1] + P[2] * H[2] + 4, 0, "projeté");
  for (const t of [.4, 2.1]) { pres(Math.hypot(1 + Math.cos(t), Math.sin(t)), Math.abs(2 * Math.cos(t / 2)), "1 + e^{iθ}"); pres(Math.hypot(1 - Math.cos(t), -Math.sin(t)), Math.abs(2 * Math.sin(t / 2)), "1 − e^{iθ}"); }
  pres(C(9, 3) + C(9, 4), C(10, 4), "Pascal"); pres(Array.from({ length: 9 }, (_, k) => C(8, k)).reduce((x, y) => x + y), 256, "2^n");
  let S = 0; for (let k = 1; k <= 200000; k++) S += 1 / k; pres(S - Math.log(200000), .5772156649, "harmonique", 1e-4);
});
