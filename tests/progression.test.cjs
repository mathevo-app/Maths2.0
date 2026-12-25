/* Page Progression : année scolaire, calendrier, série de jours, moyenne et priorités. */
const test = require("node:test");
const assert = require("node:assert/strict");
const P = require("../progression.js");
const le = (a, m, j, h = 12) => new Date(a, m - 1, j, h);

test("année scolaire : bascule le 1er septembre", () => {
  assert.equal(P.annee(le(2026, 12, 25)).nom, "2026-2027"); assert.equal(P.annee(le(2027, 6, 30)).nom, "2026-2027");
  assert.equal(P.annee(le(2027, 8, 31)).nom, "2026-2027"); assert.equal(P.annee(le(2027, 9, 1)).nom, "2027-2028");
});

test("calendrier : semaines complètes du lundi au dimanche, chaque jour une seule fois, changements d'heure compris", () => {
  for (const an of [2024, 2025, 2026, 2027, 2031]) {
    const s = P.calendrier({ [an + "-12-24"]: 7 }, le(an, 12, 25)), plats = s.flat();
    assert.ok(s.every(x => x.length === 7 && x[0].date.getDay() === 1 && x[6].date.getDay() === 0));
    assert.equal(new Set(plats.map(x => x.cle)).size, plats.length);
    assert.equal(plats.filter(x => x.etat === "ici").length, 1); assert.equal(plats.find(x => x.etat === "ici").cle, an + "-12-25");
    assert.equal(plats.find(x => x.cle === an + "-12-24").n, 7);
    assert.equal(plats.find(x => x.cle === an + "-12-26").etat, "futur");
    const dans = plats.filter(x => x.etat !== "hors"); assert.equal(dans[0].cle, an + "-09-01"); assert.equal(dans.at(-1).cle, (an + 1) + "-07-05");
  }
  assert.deepEqual([0, 1, 4, 5, 9, 10, 40].map(P.palier), [0, 1, 1, 2, 2, 3, 3]);
});

test("série : la journée en cours ne la casse pas, un trou la termine", () => {
  const j = { "2026-12-22": 3, "2026-12-23": 1, "2026-12-24": 9 };
  assert.equal(P.serie(j, le(2026, 12, 25, 8)), 3); assert.equal(P.serie({ ...j, "2026-12-25": 2 }, le(2026, 12, 25)), 4);
  assert.equal(P.serie(j, le(2026, 12, 26)), 0); assert.equal(P.serie({}, le(2026, 12, 26)), 0);
  assert.equal(P.serie({ "2026-12-31": 1, "2027-01-01": 1 }, le(2027, 1, 1)), 2, "passage d'année");
});

test("moyenne et priorités", () => {
  assert.equal(P.moyenne([]), null); assert.equal(P.moyenne([12, 15.5, 14]), 13.8);
  assert.deepEqual(P.priorites({}), []);
  const l = P.priorites({ dues: 4, competences: [{ id: "a", n: 5, r: .4 }, { id: "b", n: 3, r: .2 }, { id: "c", n: 1, r: 0 }, { id: "d", n: 9, r: .9 }], chapitres: [{ id: "x", part: .3, etape: "skills" }, { id: "y", part: .8, etape: "test" }, { id: "z", part: 1 }] });
  assert.deepEqual(l, [{ type: "carnet", n: 4 }, { type: "competence", id: "b" }, { type: "chapitre", id: "y", etape: "test" }]);
  assert.deepEqual(P.priorites({ chapitres: [{ id: "x", part: 0, etape: "course" }] }), [{ type: "chapitre", id: "x", etape: "course" }], "au tout début : le premier chapitre");
});
