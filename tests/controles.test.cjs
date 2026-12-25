/* Contrôles blancs, carnet d'erreurs et défis : barème exact, sujets équilibrés, notation, calendrier des reprises, liens. */
const test = require("node:test");
const assert = require("node:assert/strict");
const E = require("../entrainement.js");
require("../entrainement-lycee.js");
require("../entrainement-sup.js");
for (const file of ["3eme", "lycee", "terminale", "sup"]) require("../entrainement-plus-" + file + ".js");
const C = require("../controles.js"), N = require("../carnet.js"), D = require("../defis.js");
const topic = id => E.skills.find(s => s.id === id).topic;
const bonne = q => q.type === "choix" ? String(q.choix.findIndex(c => c.ok)) : q.type === "liste" ? q.rep.join(" ; ") : q.type === "complexe" ? q.rep[0] + (q.rep[1] < 0 ? "" : "+") + q.rep[1] + "i" : String(q.rep);

test("barème : la somme fait toujours 20, par demi-points, et le difficile vaut plus", () => {
  for (let n = 1; n <= 24; n++) for (let k = 0; k < 40; k++) {
    const r = E.rng(n * 1000 + k), ds = Array.from({ length: n }, () => r.int(1, 3)), pts = C.bareme(ds);
    assert.equal(pts.reduce((a, b) => a + b, 0), 20, ds.join());
    assert.ok(pts.every(p => p > 0 && Number.isInteger(p * 2)), pts.join());
    // Jamais plus d'un demi-point de décalage à cause des arrondis.
    ds.forEach((a, i) => ds.forEach((b, j) => { if (a > b) assert.ok(pts[i] >= pts[j] - .5, ds.join() + " : " + pts.join()); }));
  }
});

test("composition : bon nombre de questions, chapitres équilibrés et regroupés, difficulté croissante", () => {
  for (const level of E.LEVELS) {
    const ids = E.skills.filter(s => s.niveaux.includes(level)).map(s => s.id), chapitres = new Set(ids.map(topic));
    for (const f of C.FORMATS) for (let seed = 1; seed <= 25; seed++) {
      const items = C.compose(ids, f.questions, seed * 7919);
      assert.equal(items.length, f.questions, level);
      assert.equal(items.reduce((s, x) => s + x.pts, 0), 20);
      assert.equal(new Set(items.map(x => x.id)).size, items.length, "compétence répétée alors qu'il y en a d'autres : " + level);
      const parChapitre = new Map(); items.forEach(x => parChapitre.set(topic(x.id), (parChapitre.get(topic(x.id)) || 0) + 1));
      assert.equal(parChapitre.size, Math.min(f.questions, chapitres.size), "chapitres mal répartis : " + level);
      const suite = items.map(x => topic(x.id)); // un chapitre ne revient pas plus loin dans le sujet
      assert.equal(suite.filter((t, i) => t !== suite[i - 1]).length, parChapitre.size);
      items.forEach((x, i) => { if (i && suite[i] === suite[i - 1]) assert.ok(x.d >= items[i - 1].d); });
      assert.ok(items.some(x => x.d === 1) && items.some(x => x.d === 3));
    }
  }
  // Un seul chapitre, peu de compétences : on les reprend avec d'autres nombres.
  const peu = E.skills.filter(s => s.topic === "pre-quadratic").map(s => s.id).slice(0, 3), items = C.compose(peu, 10, 5);
  assert.equal(items.length, 10);
  assert.equal(new Set(items.map(x => x.id)).size, 3);
  assert.equal(new Set(items.map(x => x.seed)).size, 10);
  assert.deepEqual(C.compose([], 5, 1), []);
});

test("jumeau : mêmes compétences et même barème, autres nombres", () => {
  const items = C.compose(E.skills.filter(s => s.niveaux.includes("Première")).map(s => s.id), 10, 99), bis = C.jumeau(items);
  assert.deepEqual(bis.map(x => [x.id, x.d, x.pts]), items.map(x => [x.id, x.d, x.pts]));
  assert.ok(bis.every((x, i) => x.seed !== items[i].seed && x.seed > 0));
});

test("notation : copie parfaite 20, copie blanche 0, moitié des points pour « presque »", () => {
  for (const level of E.LEVELS) {
    const items = C.compose(E.skills.filter(s => s.niveaux.includes(level)).map(s => s.id), 16, 4242), qs = items.map(x => E.question(x.id, x.seed, x.d));
    const parfait = C.corrige(items, qs.map(bonne));
    const refusees = parfait.filter(x => x.etat !== "juste" && !(x.q.forme || x.q.simplifie)); // « x^2+… » est la forme développée d'une factorisation
    assert.deepEqual(refusees.map(x => x.id), [], level);
    assert.ok(C.note(parfait) >= 14, level + " : " + C.note(parfait));
    assert.equal(C.note(C.corrige(items, [])), 0);
    assert.ok(C.corrige(items, []).every(x => x.etat === "vide" && x.points === 0));
  }
  const demi = { id: "x", etat: "presque" }; void demi;
  const choisi = E.skills.find(s => s.id === "fraction-somme") || E.skills.find(s => s.topic === "b3-calcul");
  let vu = false;
  for (let seed = 1; seed < 400 && !vu; seed++) for (const s of [choisi]) {
    const q = E.question(s.id, seed, 1); if (q.type !== "nombre" || !q.simplifie || Number.isInteger(q.rep)) continue;
    const m = q.tex.match(/^(-?)\\dfrac\{(\d+)\}\{(\d+)\}$/); if (!m) continue;
    const [c] = C.corrige([{ id: s.id, seed, d: 1, pts: 3 }], [m[1] + 2 * m[2] + "/" + 2 * m[3]]);
    assert.equal(c.etat, "presque"); assert.equal(c.points, 1.5); vu = true;
  }
  assert.ok(vu, "aucune fraction à simplifier trouvée");
  assert.equal(C.note([{ points: 1.25 }, { points: 1 }]), 2.5);
  for (let n = 0; n <= 20; n += .5) assert.ok(C.appreciation(n).length > 10);
});

test("carnet : le lendemain, trois jours, une semaine, puis la question sort", () => {
  const t = {}, J = 86400000, t0 = new Date(2026, 0, 10, 22, 30).getTime();
  N.note(t, { id: "a", seed: 5, d: 2, reponse: "3x", ok: false }, t0);
  assert.equal(N.liste(t).length, 1);
  assert.equal(N.aReprendre(t, t0).length, 0, "pas le soir même");
  const matin = new Date(2026, 0, 11, 7, 0).getTime();
  assert.equal(N.aReprendre(t, matin).length, 1, "dès le lendemain matin");
  let e = N.aReprendre(t, matin)[0], q = N.question(e);
  assert.deepEqual([q.id, q.seed, q.d, q.reprise], ["a", 5, 2, "a:5"], "d'abord la même question");
  N.note(t, { id: "a", seed: 5, d: 2, ok: true, reprise: e.cle }, matin);
  assert.equal(N.aReprendre(t, matin + 2 * J).length, 0);
  e = N.aReprendre(t, matin + 3 * J)[0]; assert.ok(e);
  q = N.question(e); assert.notEqual(q.seed, 5, "ensuite une jumelle");
  // Une rechute : tout recommence, avec la question qui a posé problème.
  N.note(t, { id: "a", seed: q.seed, d: 2, reponse: "zut", ok: false, reprise: e.cle }, matin + 3 * J);
  e = N.liste(t)[0]; assert.deepEqual([e.p, e.s, e.n, e.r], [0, q.seed, 2, "zut"]);
  let now = matin + 4 * J;
  for (const attente of [3, 7]) { e = N.aReprendre(t, now)[0]; N.note(t, { id: "a", seed: 1, d: 2, ok: true, reprise: e.cle }, now); assert.equal(N.aReprendre(t, now + (attente - 1) * J).length, 0); now += attente * J; }
  e = N.aReprendre(t, now)[0]; N.note(t, { id: "a", seed: 1, d: 2, ok: true, reprise: e.cle }, now);
  assert.equal(N.liste(t).length, 0); assert.equal(t.corrigees, 1);
});

test("carnet : au plus trois questions par compétence, cent vingt en tout, données abîmées ignorées", () => {
  const t = {};
  for (let i = 1; i <= 9; i++) N.note(t, { id: "a", seed: i, d: 1, ok: false }, i * 1000);
  assert.deepEqual(N.liste(t).map(e => e.s).sort(), [7, 8, 9]);
  for (let i = 1; i <= 400; i++) N.note(t, { id: "c" + (i % 90), seed: 1000 + i, d: 1, ok: false }, 1e6 + i);
  assert.ok(N.liste(t).length <= 120);
  N.note(t, { id: "", seed: 3, ok: false }); N.note(t, { id: "z", ok: false }); N.note(t, { id: "z", seed: 4, ok: true });
  assert.ok(!N.liste(t).some(e => e.id === "z"));
  assert.deepEqual(N.liste({ carnet: { x: null, y: { id: 3 }, z: 5 } }), []);
  assert.deepEqual(N.liste({ carnet: [1, 2] }), []);
  assert.equal(N.quand({ j: N.jour() }), "à reprendre"); assert.equal(N.quand({ j: N.jour() + 1 }), "demain"); assert.equal(N.quand({ j: N.jour() + 4 }), "dans 4 jours");
});

test("carnet : le jour change à minuit, heure locale", () => {
  assert.equal(N.jour(new Date(2026, 5, 2, 0, 1).getTime()) - N.jour(new Date(2026, 5, 1, 23, 59).getTime()), 1);
  assert.equal(N.jour(new Date(2026, 5, 2, 23, 59).getTime()), N.jour(new Date(2026, 5, 2, 0, 1).getTime()));
});

test("défi : chaque compétence a sa clé, et le lien rend exactement les mêmes questions", () => {
  const cles = E.skills.map(s => D.cle(s.id));
  assert.equal(new Set(cles).size, cles.length, "deux compétences ont la même clé");
  assert.ok(cles.every(c => /^[0-9a-z]{4}$/.test(c)));
  for (const level of E.LEVELS) {
    const items = C.compose(E.skills.filter(s => s.niveaux.includes(level)).map(s => s.id), 16, 77), texte = D.code({ items, niveau: level, juste: 12, secondes: 754, nom: "Éloïse & Co <b>~" }), lu = D.lit(decodeURIComponent(encodeURIComponent(texte)));
    assert.deepEqual(lu.items, items.map(({ id, seed, d }) => ({ id, d, seed })));
    assert.deepEqual([lu.niveau, lu.juste, lu.secondes, lu.nom], [level, 12, 754, "Éloïse  Co b"]);
    assert.ok(texte.length < 330, texte.length + " caractères");
    // Le lien passe par URLSearchParams sans perte.
    assert.deepEqual(D.lit(new URL("https://exemple.fr/app?defi=" + texte).searchParams.get("defi")).items, lu.items);
  }
});

test("défi : un lien abîmé ou trafiqué est refusé sans erreur", () => {
  const bon = D.code({ items: [{ id: E.skills[0].id, d: 2, seed: 123456 }], niveau: "Première", juste: 1, secondes: 20, nom: "" });
  assert.ok(D.lit(bon));
  for (const mauvais of [null, "", "x", "2~1~1~1~aaaa1b", bon.slice(0, 8), bon.replace(/~[^~]*~$/, "~zzzz2abc~"), bon.replace(/^1~/, "9~"), "1~3~1~k~~", "1~3~1~k~" + D.cle(E.skills[0].id) + "9abc~", "1~3~1~k~" + D.cle(E.skills[0].id) + "2~", "~~~~~", "1~3~1~k~<script>~"]) assert.equal(D.lit(mauvais), null, String(mauvais));
  assert.equal(D.lit(bon.replace(/^1~3~1/, "1~3~99")).juste, 1, "le score annoncé ne dépasse pas le nombre de questions");
  assert.equal(D.lit(bon.replace(/~$/, "~%E0%A4%A")).nom, "", "prénom illisible : ignoré");
});

test("défi : durées lisibles", () => {
  assert.deepEqual([D.duree(9), D.duree(60), D.duree(65), D.duree(754)], ["9 s", "1 min", "1 min 05 s", "12 min 34 s"]);
});
