"use strict";
/* Suivi des parents : le résumé fabriqué côté élève (suivi.js), ce que le Worker en garde, et ce que l'application des parents en montre
   (parents/). Rien d'inventé, rien de périmé présenté comme récent, et une phrase « en clair » pour chaque chapitre. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const S = require("../suivi.js"), P = require("../parents/parents.js"), TX = require("../parents/textes.js"), NO = require("../parents/notions.js");
const racine = path.join(__dirname, ".."), lis = f => fs.readFileSync(path.join(racine, f), "utf8").replace(/\r\n/g, "\n");
const VENDREDI = new Date(2026, 11, 25, 18, 30), iso = (a, m, j, h = 12) => new Date(a, m - 1, j, h).toISOString();

/* ---------- Côté élève : le résumé ---------- */
test("jours travaillés : la plus complète des deux sources, jamais leur somme", () => {
  const j = S.journal({ "2026-12-24": 5, "2026-12-23": 2, "2026-12-22": 0, "pas une date": 9, "2026-12-21": -3 }, [...Array(7)].map(() => ({ timestamp: iso(2026, 12, 23) })).concat({ timestamp: "abîmé" }, { timestamp: iso(2026, 12, 20, 23) }, null));
  assert.deepEqual(j, { "2026-12-24": 5, "2026-12-23": 7, "2026-12-20": 1 });
  for (const vide of [undefined, null, {}]) assert.deepEqual(S.journal(vide, undefined), {});
});

test("sept jours et semaines : bornes, changement d'heure et d'année", () => {
  const j = { "2026-12-25": 3, "2026-12-19": 4, "2026-12-18": 9, "2026-12-14": 1 };
  assert.deepEqual(S.septJours(j, VENDREDI), ["2026-12-19", "2026-12-25"]);
  const w = S.semaines(j, VENDREDI);
  assert.deepEqual(w, [{ s: "2026-12-14", j: 3, n: 14 }, { s: "2026-12-21", j: 1, n: 3 }], "rien avant la première semaine de travail");
  // Six semaines autour des changements d'heure : toujours des lundis, à sept jours d'écart.
  for (const jour of [new Date(2026, 9, 28), new Date(2027, 2, 30), new Date(2027, 0, 2), new Date(2028, 1, 29)]) {
    const l = S.semaines({ "2026-01-01": 1 }, jour); assert.equal(l.length, 6);
    l.forEach((x, i) => { const [a, m, d] = x.s.split("-").map(Number), date = new Date(a, m - 1, d); assert.equal(date.getDay(), 1); if (i) { const [b, n, e] = l[i - 1].s.split("-").map(Number); assert.equal(Math.round((date - new Date(b, n - 1, e)) / 864e5), 7); } });
  }
  assert.deepEqual(S.semaines({}, VENDREDI), []);
});

test("un chapitre ne « bloque » jamais pour une seule erreur", () => {
  assert.equal(S.etatChapitre({ niveau: "emerging", essais: 1 }), "encours");
  assert.equal(S.etatChapitre({ niveau: "emerging", essais: 2 }), "bloque");
  assert.equal(S.etatChapitre({ reponses: 3, justes: 0, competences: 4 }), "encours", "trois réponses ne suffisent pas");
  assert.equal(S.etatChapitre({ reponses: 4, justes: 1, competences: 4 }), "bloque");
  assert.equal(S.etatChapitre({ reponses: 4, justes: 2, competences: 4 }), "encours");
  assert.equal(S.etatChapitre({ acquise: true, niveau: "proficient", essais: 5 }), "acquis");
  assert.equal(S.etatChapitre({ competences: 3, solides: 3, reponses: 9, justes: 9 }), "acquis");
  assert.equal(S.etatChapitre({ competences: 0, solides: 0 }), "", "un chapitre sans compétence n'est pas acquis d'office");
  assert.equal(S.etatChapitre({}), "");
});

test("notes : contrôles, devoirs, sujets et bacs blancs, sans les interros éclair", () => {
  const t = j => new Date(2026, 11, j, 17).getTime(), titres = { a: "Suites numériques", b: "Limites et continuité en Terminale" };
  const l = S.notes([{ t: t(20), n: 14.5, nom: "Contrôle", f: "controle", ch: ["a"] }, { t: t(21), n: 3, nom: "Interro éclair", f: "eclair", ch: ["a"] }, { t: t(18), n: 9, nom: "Devoir surveillé", f: "devoir", ch: ["a", "b"] }, { t: t(1), n: 12, nom: "Sujet 0", f: "sujet", ch: [] }, { t: NaN, n: 4 }, null], [{ at: t(22), score: 11, title: "Bac blanc n°1" }, { at: t(2), score: 8, title: "Bac blanc n°2" }], id => titres[id]);
  assert.deepEqual(l, [{ title: "Bac blanc n°1", score: 11, date: "2026-12-22" }, { title: "Contrôle : Suites numériques", score: 14.5, date: "2026-12-20" }, { title: "Devoir surveillé : 2 chapitres", score: 9, date: "2026-12-18" }, { title: "Bac blanc n°2", score: 8, date: "2026-12-02" }]);
  assert.deepEqual(S.notes(undefined, undefined), []);
});

test("échéance : la plus proche, jamais une date passée", () => {
  const c = d => ({ date: d, titres: ["Suites numériques"] });
  assert.equal(S.echeance(c("2026-12-24"), "", VENDREDI).goalDate, "");
  assert.deepEqual(S.echeance(c("2026-12-25"), "2027-06-10", VENDREDI), { goalDate: "2026-12-25", goalKind: "controle", goalTopics: ["Suites numériques"] });
  assert.equal(S.echeance(c("2027-07-01"), "2027-06-10", VENDREDI).goalKind, "examen");
});

const LEA = { prenom: "Léa", niveau: "Terminale", jours: { "2026-12-25": 6, "2026-12-24": 11, "2026-12-23": 14, "2026-12-10": 9 }, evenements: [], notes: [{ title: "Contrôle : Suites numériques", score: 14.5, date: "2026-12-20" }], planPct: 80, controle: { date: "2026-12-30", titres: ["Suites numériques"] }, seances: 7, reussis: 6,
  chapitres: [{ titre: "Logarithme népérien", vu: 5, etat: "acquis" }, { titre: "Suites numériques", vu: 9, etat: "bloque" }, { titre: "Primitives et intégrales", vu: 8, etat: "encours" }, { titre: "Trigonométrie", vu: 0, etat: "" }] };
test("résumé : la semaine compte vraiment (elle valait toujours zéro avant), les difficultés passent devant", () => {
  const r = S.resume(LEA, VENDREDI);
  assert.equal(r.solvedWeek, 31); assert.equal(r.streak, 3); assert.equal(r.masteryPct, 25); assert.equal(r.acquired, 1); assert.equal(r.chapters, 4);
  assert.deepEqual(r.fragile, ["Suites numériques", "Primitives et intégrales"]); assert.equal(r.blocked, 1); assert.deepEqual(r.strong, ["Logarithme népérien"]);
  assert.deepEqual(r.days, ["2026-12-23", "2026-12-24", "2026-12-25"]); assert.equal(r.lastDay, "2026-12-25"); assert.equal(r.goalDate, "2026-12-30");
  const vide = S.resume({ prenom: "", niveau: "" }, VENDREDI);
  assert.equal(vide.solvedWeek, 0); assert.equal(vide.acquired, null, "sans niveau choisi, pas de « 0 chapitre sur 76 »"); assert.equal(vide.lastDay, "");
});

test("un autre appareil n'efface ni le plan de travail ni les bacs blancs", () => {
  const ancien = { planPct: 72, goalDate: "2027-01-08", goalKind: "examen", bacs: [{ title: "Bac blanc n°1", score: 12, date: "2026-12-12" }, { title: "Contrôle : Suites numériques", score: 14.5, date: "2026-12-20" }] };
  const neuf = S.resume({ ...LEA, planPct: null, controle: null }, VENDREDI), r = S.fusionne(neuf, ancien, VENDREDI);
  assert.equal(r.planPct, 72); assert.equal(r.goalDate, "2027-01-08"); assert.equal(r.bacs.length, 2, "pas de doublon"); assert.equal(r.bacs[0].date, "2026-12-20");
  assert.equal(S.fusionne(S.resume(LEA, VENDREDI), ancien, VENDREDI).planPct, 80, "le plan de cet appareil passe devant");
  assert.equal(S.fusionne(neuf, { ...ancien, goalDate: "2026-12-01" }, VENDREDI).goalDate, "", "une date passée ne revient pas");
  assert.equal(S.fusionne(neuf, null, VENDREDI), neuf);
});

/* ---------- Côté parent : ce qui s'affiche ---------- */
const recu = (r, quand = VENDREDI) => ({ snapshot: r, snapshotAt: quand.toISOString(), coachNote: null });
const ANCIENS = ["days", "lastDay", "weeks", "blocked", "acquired", "chapters", "goalKind", "goalTopics", "history"], ancienWorker = r => Object.fromEntries(Object.entries(r).filter(([k]) => !ANCIENS.includes(k)));
test("lien : reconnu dans une adresse, un message entier ou seul ; rien d'autre n'est accepté", () => {
  const t = "0123456789abcdef".repeat(3);
  for (const x of [t, t.toUpperCase(), "#t=" + t, "?t=" + t + "&x=1", "Voici mon suivi MathEvo : https://mathevo.mathevoapp.workers.dev/parents/#t=" + t + "\nBisous", "https://mathevo.mathevoapp.workers.dev/parent.html?t=" + t]) assert.equal(P.jeton(x), t, x);
  for (const x of ["", null, undefined, t + "0", t.slice(1), "d3m0".repeat(12), "https://mathevo.mathevoapp.workers.dev/app"]) assert.equal(P.jeton(x), "", String(x));
});

test("nouveau Worker : régularité, difficultés, chapitres et échéance", () => {
  const m = P.modele(recu(S.resume(LEA, VENDREDI)), VENDREDI);
  assert.equal(m.verdict, "v_bien"); assert.equal(m.n, 3); assert.equal(m.questions, 31); assert.equal(m.serie, 3);
  assert.deepEqual(m.bloques, ["Suites numériques"]); assert.deepEqual(m.encours, ["Primitives et intégrales"]); assert.equal(m.nbAcquis, 1); assert.equal(m.total, 4);
  assert.deepEqual(m.echeance, { date: "2026-12-30", dans: 5, sorte: "controle", titres: ["Suites numériques"] });
  assert.equal(m.semaines.length, 3); assert.equal(m.semaines[2].ici, true); assert.equal(m.semaines[1].j, 0, "une semaine sans travail se voit");
});

test("ancien Worker : tout marche, et ce qu'il n'envoie pas reste masqué", () => {
  const m = P.modele(recu(ancienWorker(S.resume(LEA, VENDREDI))), VENDREDI);
  assert.equal(m.riche, false); assert.equal(m.sept, null); assert.deepEqual(m.semaines, []); assert.equal(m.total, null); assert.equal(m.evolution, null);
  assert.equal(m.verdict, "v_travaille"); assert.equal(m.consolider, true); assert.deepEqual(m.bloques, ["Suites numériques", "Primitives et intégrales"]); assert.deepEqual(m.encours, []); assert.equal(m.echeance.sorte, "date");
});

test("un vieux résumé ne parle jamais de « cette semaine »", () => {
  const r = S.resume(LEA, VENDREDI), dans = n => new Date(2026, 11, 25 + n, 9);
  assert.equal(P.modele(recu(r), dans(1)).serie, 3, "la série d'hier compte encore"); assert.equal(P.modele(recu(r), dans(2)).serie, 0);
  assert.deepEqual([4, 5, 6, 7].map(n => P.modele(recu(r), dans(n)).n), [3, 2, 1, 0], "les jours sortent un à un de la semaine");
  const trois = P.modele(recu(r), dans(21)); assert.equal(trois.verdict, "v_calme"); assert.equal(trois.n, 0); assert.equal(trois.questions, 0); assert.equal(trois.dernier, "2026-12-25"); assert.equal(trois.echeance, null);
  assert.equal(P.modele(recu(ancienWorker(r)), dans(21)).verdict, "v_silence");
  assert.equal(P.modele(recu(S.resume({ prenom: "Léa", niveau: "Terminale" }, VENDREDI)), VENDREDI).verdict, "v_debut");
});

test("données abîmées ou malveillantes : rien ne casse, tout est borné", () => {
  for (const d of [null, undefined, {}, { snapshot: "x" }, { snapshot: { days: "x", weeks: [null, 3, { s: "hier" }], bacs: [null, {}, { title: "A", score: "abc" }], strong: [1, null, ""], history: [{ s: "2026-12-21" }], goalDate: "demain", solvedWeek: -4, masteryPct: 900 }, snapshotAt: "n'importe quoi" }]) {
    const m = P.modele(d, VENDREDI); assert.ok(m.verdict); assert.ok(m.pct >= 0 && m.pct <= 100); assert.deepEqual(m.notes, []); assert.ok(P.conseils(m).length >= 4);
  }
  assert.equal(P.modele({ snapshot: { bacs: [{ title: "Contrôle", score: 57 }] }, snapshotAt: VENDREDI.toISOString() }, VENDREDI).notes[0].note, 20);
});

test("conseils : d'abord ce qui sert cette semaine, sans jamais féliciter à tort", () => {
  const m = o => ({ verdict: "v_bien", bloques: [], echeance: null, ...o });
  assert.equal(P.conseils(m({ echeance: { dans: 3 } }))[0], "veille"); assert.equal(P.conseils(m({ verdict: "v_calme" }))[0], "relance"); assert.equal(P.conseils(m({ verdict: "v_regulier" }))[0], "bravo");
  assert.ok(!P.conseils(m({ verdict: "v_un" })).includes("bravo")); assert.ok(!P.conseils(m({})).includes("relance")); assert.ok(!P.conseils(m({})).includes("prof")); assert.ok(P.conseils(m({ bloques: ["Suites"] })).includes("prof"));
  for (const v of ["v_regulier", "v_bien", "v_un", "v_calme", "v_silence", "v_debut", "v_travaille"]) { const l = P.conseils(m({ verdict: v, bloques: ["x"], echeance: { dans: 1 } })); assert.equal(new Set(l).size, l.length, v); }
});

/* ---------- Textes ---------- */
test("textes des parents : six langues complètes, mêmes variables, singulier et pluriel partout", () => {
  const vus = new Set(), variables = s => [...new Set(s.match(/\{\w+\}/g) || [])].map(x => x.toLowerCase()).filter(x => x !== "{de}").sort().join();
  for (const [cle, ...l] of TX.LIGNES) {
    assert.ok(!vus.has(cle), "doublon : " + cle); vus.add(cle);
    assert.equal(l.length, 6, cle); assert.ok(l.every(x => typeof x === "string" && x.trim()), cle);
    assert.equal(new Set(l.map(x => x.includes("||"))).size, 1, cle + " : pluriel oublié dans une langue");
    if (!["suivi"].includes(cle)) for (const x of l) assert.equal(variables(x), variables(l[0]), cle + " : « " + x + " »");
  }
  // Toutes les clés utilisées par l'application existent.
  const code = lis("parents/parents.js");
  for (const [, cle] of code.matchAll(/\bT\("(\w+)"/g)) if (!cle.endsWith("_")) assert.ok(vus.has(cle), "clé absente : " + cle);
  for (const c of ["veille", "relance", "bravo", "explique", "petit", "effort", "calme", "prof"]) for (const s of ["", "_t", "_p"]) assert.ok(vus.has("h_" + c + s), c + s);
  for (const l of TX.LANGUES) assert.equal(P.texte(l, "s_jours", { n: 1 }).includes("1"), true);
  assert.equal(P.texte("fr", "c_acquis_n", { n: 0, b: 22 }), "0 chapitre acquis sur 22"); assert.equal(P.texte("en", "c_acquis_n", { n: 0, b: 22 }), "0 topics mastered out of 22");
});

test("ton : on vouvoie le parent, sans reproche, sans promesse et sans mot de surveillance", () => {
  for (const [cle, fr] of TX.LIGNES) {
    if (!cle.endsWith("_p")) assert.doesNotMatch(fr, /(^|[\s«’'])(tu|toi|ton|ta|tes)(?=[\s,.?!’'])/i, cle + " tutoie : " + fr); // « _p » : une phrase à dire à son enfant
    assert.doesNotMatch(fr, /surveill|contrôler votre|garanti|paresse|mauvais|échec|honte|puni/i, cle + " : " + fr);
  }
  assert.equal(P.nomme("fr", "Alice").de, "d’Alice"); assert.equal(P.nomme("fr", "Léa").de, "de Léa"); assert.equal(P.nomme("fr", "Hugo").de, "d’Hugo"); assert.equal(P.nomme("fr", "Hamza").de, "de Hamza"); assert.equal(P.nomme("fr", "").Nom, "Votre enfant");
});

test("chaque chapitre de MathEvo a sa phrase « en clair », dans les six langues", () => {
  const c = vm.createContext({ window: {}, console });
  for (const f of ["data.js", "curriculum.js", "course-revisions.js", "exercise-revisions.js", "content-extra.js", "automatismes.js", "levels-content.js", "exercise-families.js", "chains-core.js", "chains-expertes.js", "chains-prepa.js", "chains-lycee.js", "chains-suite.js", "chains-sup.js", "chains-proba.js", "chains-proba-spe.js", "chains-sup-plus.js", "chains-spe-plus.js", "chains-recurrence.js", "brevet-nombres.js", "brevet-fonctions.js", "brevet-geometrie.js"]) vm.runInContext(lis(f), c, { filename: f });
  const titres = new Set(c.window.TOPICS.map(t => S.court(t.title))), ecrits = NO.NOTIONS.map(l => l[0]);
  assert.deepEqual([...titres].filter(t => !ecrits.includes(t)), [], "chapitres sans phrase"); assert.deepEqual(ecrits.filter(t => !titres.has(t)), [], "phrases sans chapitre"); assert.equal(new Set(ecrits).size, ecrits.length);
  for (const l of NO.NOTIONS) { assert.equal(l.length, 7, l[0]); assert.ok(l.every(x => x.trim().length > 5), l[0]); assert.ok(l[1].length <= 125, l[0] + " : trop long pour un coup d'œil"); }
  for (const t of titres) { assert.ok(t.length <= 60, "le serveur couperait « " + t + " »"); assert.ok(P.enClair("pt", t)); }
});

test("dates : « 1er janvier » en français, et la démonstration est toujours d'actualité", () => {
  assert.equal(P.format("fr", new Date(2027, 0, 1), { day: "numeric", month: "long" }), "1er janvier"); assert.equal(P.format("fr", new Date(2027, 0, 21), { day: "numeric", month: "long" }), "21 janvier");
  for (let k = 0; k < 400; k += 13) for (const h of [0, 12, 23]) { const now = new Date(2026, 11, 25 + k, h, 40), m = P.modele(P.demonstration("fr", now), now); assert.equal(m.verdict, "v_regulier"); assert.equal(m.echeance.dans, 5); assert.equal(m.age <= 1, true); assert.equal(m.semaines.length, 6); assert.ok(m.semaines[5].j <= 7 && m.evolution.n === 3); }
});

/* ---------- Vie privée, installation et caches ---------- */
test("page des parents : privée, sans rien d'extérieur, couleurs de MathEvo", () => {
  const page = lis("parents/index.html"), css = lis("parents/parents.css"), code = lis("parents/parents.js");
  assert.match(page, /name="robots" content="noindex,nofollow/); assert.match(page, /name="referrer" content="no-referrer"/); assert.match(page, /default-src 'self'; script-src 'self';/);
  assert.doesNotMatch(page.replace(/<meta property="og:image"[^>]*>/, ""), /(?:src|href)="https?:/); assert.doesNotMatch(css, /url\(["']?https?:/); assert.doesNotMatch(code, /https?:\/\/(?!…)[a-z]/);
  assert.doesNotMatch(page, /rel="manifest"/, "sur iPhone, un manifeste ferait perdre le lien secret à l'installation");
  const jetons = (texte, bloc) => Object.fromEntries([...texte.match(bloc)[0].matchAll(/--([\w-]+):([^;}]+)/g)].map(m => [m[1], m[2].trim()])), base = lis("cahier.css");
  for (const bloc of [/:root\{[\s\S]*?\n\}/, /html\[data-theme="dark"\]\{[\s\S]*?\n\}/]) { const a = jetons(css, bloc), b = jetons(base, bloc); for (const [k, v] of Object.entries(a)) if (!["trait", "haut", "bas"].includes(k)) assert.equal(v, b[k], "--" + k); }
  const m = JSON.parse(lis("parents/manifest.webmanifest")); assert.equal(m.scope, "./"); assert.equal(m.start_url, "./"); assert.equal(m.display, "standalone"); for (const i of m.icons) assert.ok(fs.existsSync(path.join(racine, "parents", i.src)), i.src);
});

test("anciens liens parent.html?t=… : redirigés, jeton compris", () => {
  const script = lis("parent.html").match(/<script>([\s\S]*?)<\/script>/)[1], t = "0123456789abcdef".repeat(3), va = (search, hash = "") => { let cible = ""; vm.runInNewContext(script, { location: { search, hash, replace: u => { cible = u; } } }); return cible; };
  assert.equal(va("?t=" + t), "parents/#t=" + t); assert.equal(va("?x=1&t=" + t.toUpperCase()), "parents/#t=" + t); assert.equal(va("", "#t=" + t), "parents/#t=" + t); assert.equal(va("?t=abc"), "parents/"); assert.equal(va('?t="><script>'), "parents/");
});

test("trois applications, trois caches : aucune n'efface ceux des autres", async () => {
  const noms = ["mathevo-runtime-vieux", "mathevo-cdn-v1", "derive-aaaa", "parents-bbbb", "autre"];
  const active = async fichier => {
    const restes = new Set(noms), ecoute = {}, base = "https://x.test/" + (path.posix.dirname(fichier) === "." ? "" : path.posix.dirname(fichier) + "/");
    const c = vm.createContext({ URL, Promise, console, caches: { keys: async () => [...restes], delete: async k => restes.delete(k), open: async () => ({}) }, self: { location: new URL(base + "sw.js"), registration: { scope: base }, clients: { claim: async () => {}, matchAll: async () => [] }, addEventListener: (n, f) => { ecoute[n] = f; } } });
    vm.runInContext(lis(fichier), c); let fin; ecoute.activate({ waitUntil: p => { fin = p; } }); await fin; return { restes: [...restes], ecoute };
  };
  assert.deepEqual((await active("sw.js")).restes, ["mathevo-cdn-v1", "derive-aaaa", "parents-bbbb"]);
  assert.deepEqual((await active("parents/sw.js")).restes, ["mathevo-runtime-vieux", "mathevo-cdn-v1", "derive-aaaa", "autre"]);
  assert.deepEqual((await active("derive/sw.js")).restes, ["mathevo-runtime-vieux", "mathevo-cdn-v1", "parents-bbbb", "autre"]);
  // MathEvo laisse passer les pages de ses voisines, sans les copier (le jeu pèse 2,7 Mo) ni les précharger.
  const { ecoute } = await active("sw.js"), demande = url => { let prise = false; ecoute.fetch({ request: { method: "GET", url, mode: "cors", headers: { has: () => false } }, respondWith: p => { prise = true; Promise.resolve(p).catch(() => {}); }, waitUntil() {} }); return prise; };
  for (const u of ["https://x.test/derive/", "https://x.test/derive/index.html", "https://x.test/parents/", "https://x.test/parents/parents.js?v=1"]) assert.equal(demande(u), false, u);
  const core = JSON.parse(lis("sw.js").match(/const CORE = (\[[^\]]*\]);/)[1]); assert.ok(!core.some(u => /\/(derive|parents)\//.test(u)));
  // Tout ce que l'application des parents précharge existe, dans la version demandée par sa page.
  const suivi = JSON.parse(lis("parents/sw.js").match(/CORE = (\[[^\]]*\]);/)[1]), page = lis("parents/index.html"); assert.ok(suivi.length > 8);
  for (const u of suivi) { const f = u.split("?")[0]; assert.ok(u === "./" || fs.existsSync(path.join(racine, "parents", f)), u); if (u.includes("?v=")) assert.ok(page.includes('"' + u + '"'), u); }
});

test("confidentialité : la page dit tout ce qui est partagé, et la page de l'élève aussi", () => {
  const p = lis("privacy.html"); assert.match(p, /<section id="parents">/);
  for (const mot of ["prénom", "niveau", "jours travaillés", "questions", "chapitres acquis", "notes d’entraînement", "plan de travail", "prochain contrôle", "effacé du serveur", "secret"]) assert.ok(p.includes(mot), mot);
  // Chaque champ du résumé correspond à une ligne connue : un champ ajouté sans être annoncé fait échouer ce test.
  assert.deepEqual(Object.keys(S.resume(LEA, VENDREDI)).sort(), ["acquired", "bacs", "blocked", "chapters", "days", "firstName", "fragile", "goalDate", "goalKind", "goalTopics", "lastDay", "level", "masteryPct", "planPct", "sessions", "solvedTotal", "solvedWeek", "streak", "strong", "weeks"].sort());
});
