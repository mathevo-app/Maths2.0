/* Suivi des parents : petite application installable, reliée à MathEvo par un lien secret. Elle ne fait que lire le résumé que l'élève
   partage (route /api/parent/summary du Worker) : ni compte, ni mot de passe, rien à saisir d'autre que le lien.
   ?demo=1 : élève fictif, rien n'est demandé au serveur. ?apercu=1 : dans la page « Suivi parents » de l'élève, qui fournit les données.
   « jeton », « modele », « conseils », « texte » et « nomme » sont des fonctions pures, vérifiées par tests/suivi.test.cjs. */
(function (root) {
"use strict";
const TX = root.ParentsTextes || require("./textes.js"), NO = root.ParentsNotions || require("./notions.js");
const ISO = /^\d{4}-\d{2}-\d{2}$/, cle = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const decale = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), lundi = d => decale(d, -((d.getDay() + 6) % 7));
const jourDe = iso => { const [a, m, j] = iso.split("-").map(Number); return new Date(a, m - 1, j); };
// Jours entre deux instants, à minuit, heure locale (le changement d'heure ne fausse rien).
const ecart = (a, b) => Math.round((decale(a, 0) - decale(b, 0)) / 864e5);
/* Le jeton (48 caractères) dans une adresse, un message copié en entier, ou tout seul. */
const jeton = t => (/(?:^|[^0-9a-f])([0-9a-f]{48})(?![0-9a-f])/i.exec(String(t ?? "")) || ["", ""])[1].toLowerCase();

/* ---------- Ce que l'écran montre, d'après le résumé reçu ----------
   Un ancien Worker n'envoie pas les champs récents (days, weeks, blocked, acquired…) : ce qui en dépend vaut null, et reste masqué.
   Tout est rapporté au jour où le parent regarde : un résumé vieux de deux semaines ne parle pas de « cette semaine ». */
function modele(d, now = new Date()) {
  const s = d && d.snapshot && typeof d.snapshot === "object" ? d.snapshot : {}, nb = (v, max) => Number.isFinite(Number(v)) ? Math.max(0, Math.min(max, Math.round(Number(v)))) : 0;
  const mots = v => (Array.isArray(v) ? v : []).filter(x => typeof x === "string" && x.trim()), recu = new Date(d?.snapshotAt || s.generatedAt || NaN), connu = !Number.isNaN(recu.getTime());
  const age = connu ? Math.max(0, ecart(now, recu)) : null, riche = Array.isArray(s.days), faits = new Set(riche ? s.days : []);
  const sept = riche ? Array.from({ length: 7 }, (_, i) => cle(decale(now, i - 6))).map(k => ({ cle: k, fait: faits.has(k) })) : null, n = sept ? sept.filter(j => j.fait).length : 0;
  const questions = connu && age < 7 ? nb(s.solvedWeek, 5000) : 0, dernier = ISO.test(s.lastDay || "") ? s.lastDay : "";
  const verdict = !connu ? "v_debut" : riche ? n >= 4 ? "v_regulier" : n >= 2 ? "v_bien" : n ? "v_un" : dernier ? "v_calme" : "v_debut" : age > 7 ? "v_silence" : questions ? "v_travaille" : "v_calme";
  const but = ISO.test(s.goalDate || "") ? ecart(jourDe(s.goalDate), now) : -1, fragiles = mots(s.fragile), b = riche && Number.isFinite(s.blocked) ? Math.min(s.blocked, fragiles.length) : null;
  const recues = new Map((Array.isArray(s.weeks) ? s.weeks : []).filter(w => ISO.test(w?.s || "")).map(w => [w.s, nb(w.j, 7)])), premiere = [...recues.keys()].sort()[0], ici = cle(lundi(now));
  const semaines = premiere ? Array.from({ length: 6 }, (_, i) => cle(decale(lundi(now), (i - 5) * 7))).filter(k => k >= premiere).map(k => ({ s: k, j: recues.get(k) || 0, ici: k === ici })) : [];
  const h = (Array.isArray(s.history) ? s.history : []).filter(p => ISO.test(p?.s || "") && Number.isFinite(p.a)).sort((x, y) => x.s.localeCompare(y.s)), gain = h.length > 1 ? h[h.length - 1].a - h[0].a : 0;
  const total = Number.isFinite(s.chapters) && s.chapters > 0 ? s.chapters : null;
  return {
    prenom: String(s.firstName || "").trim(), niveau: String(s.level || "").trim(), recu: connu ? recu : null, age, riche, verdict, sept, n, dernier, questions,
    // La série d'hier compte encore aujourd'hui ; au-delà, elle est rompue.
    serie: connu && age <= 1 ? nb(s.streak, 3650) : 0, plan: Number.isFinite(s.planPct) ? nb(s.planPct, 100) : null,
    echeance: but >= 0 ? { date: s.goalDate, dans: but, sorte: ["controle", "examen"].includes(s.goalKind) ? s.goalKind : "date", titres: mots(s.goalTopics) } : null,
    bloques: b === null ? fragiles : fragiles.slice(0, b), consolider: b === null, encours: b === null ? [] : fragiles.slice(b),
    acquis: mots(s.strong), nbAcquis: total ? nb(s.acquired, total) : null, total, pct: nb(s.masteryPct, 100), evolution: gain > 0 ? { n: gain, depuis: h[0].s } : null,
    notes: (Array.isArray(s.bacs) ? s.bacs : []).filter(x => x && Number.isFinite(Number(x.score)) && String(x.title || "").trim()).map(x => ({ titre: String(x.title), note: Math.max(0, Math.min(20, Number(x.score))), date: ISO.test(x.date || "") ? x.date : "" })).sort((x, y) => y.date.localeCompare(x.date)),
    semaines: semaines.length > 1 ? semaines : [], mot: d?.coachNote && String(d.coachNote.text || "").trim() ? { texte: String(d.coachNote.text), date: d.coachNote.at || "" } : null
  };
}
/* Les idées pour aider, les plus utiles cette semaine d'abord. */
function conseils(m) {
  const l = [];
  if (m.echeance && m.echeance.dans <= 7) l.push("veille");
  if (["v_calme", "v_silence"].includes(m.verdict)) l.push("relance");
  if (m.verdict === "v_regulier") l.push("bravo");
  if (m.bloques.length) l.push("explique");
  if (["v_bien", "v_un", "v_travaille"].includes(m.verdict)) l.push("petit");
  for (const c of ["petit", "explique", "effort", "calme", "veille"]) if (!l.includes(c)) l.push(c);
  if (m.bloques.length) l.push("prof");
  return l;
}

/* ---------- Langue ---------- */
const INDEX = new Map(TX.LIGNES.map(l => [l[0], l.slice(1)])), CLAIR = new Map(NO.NOTIONS.map(l => [l[0], l.slice(1)]));
const colonne = langue => Math.max(0, TX.LANGUES.indexOf(langue));
function texte(langue, id, p = {}) {
  let s = INDEX.get(id)?.[colonne(langue)] ?? id;
  if (s.includes("||")) s = s.split("||")[new Intl.PluralRules(langue).select(Number(p.n) || 0) === "one" ? 0 : 1];
  return s.replace(/\{(\w+)\}/g, (tout, k) => p[k] ?? tout);
}
/* « de Léa », « d’Alice », « d’Hugo » mais « de Hamza » et « de Yanis ». */
function nomme(langue, prenom) {
  const absent = texte(langue, "enfant"), nom = String(prenom || "").trim().slice(0, 40) || absent, voyelle = /^(?:[aeiouàâäéèêëîïôöùûüœæ]|y(?![aeiouéèê])|h(?!a))/i.test(nom);
  return { nom, Nom: prenom && String(prenom).trim() ? nom : absent[0].toUpperCase() + absent.slice(1), de: (voyelle ? "d’" : "de ") + nom };
}
// Un titre a pu être raccourci à 60 caractères par le serveur.
const enClair = (langue, titre) => { const l = CLAIR.get(titre) || (titre.length > 50 ? NO.NOTIONS.find(x => x[0].startsWith(titre) || titre.startsWith(x[0]))?.slice(1) : null); return l ? l[colonne(langue)] : ""; };
const LOCALES = { fr: "fr-FR", en: "en-GB", es: "es-ES", pt: "pt-BR", de: "de-DE", it: "it-IT" };
const format = (langue, d, o) => { const t = new Intl.DateTimeFormat(LOCALES[langue] || "fr-FR", o).format(d); return langue === "fr" ? t.replace(/(^|\s)1 (?=\p{L})/u, "$11er ") : t; };

/* Élève fictif de la démonstration, rapporté à aujourd'hui. */
function demonstration(langue, now = new Date()) {
  const il = n => cle(decale(now, -n)), l = lundi(now), jours = [6, 4, 2, 1, 0].map(il);
  return {
    snapshot: {
      firstName: "Camille", level: "Terminale", streak: 3, solvedWeek: 58, masteryPct: 36, planPct: 82, goalDate: cle(decale(now, 5)), goalKind: "controle", goalTopics: ["Suites numériques", "Limites et continuité en Terminale"],
      strong: ["Dérivation et étude de fonctions", "Logarithme népérien", "Probabilités et loi binomiale", "Trigonométrie"], fragile: ["Limites et continuité en Terminale", "Suites numériques", "Primitives et intégrales", "Combinatoire et dénombrement"], blocked: 2,
      acquired: 5, chapters: 14, days: jours, lastDay: il(0), weeks: [2, 1, 3, 4, 3].map((j, i) => ({ s: cle(decale(l, (i - 5) * 7)), j, n: j * 12 })).concat({ s: cle(l), j: jours.filter(k => k >= cle(l)).length, n: 40 }),
      history: [{ s: cle(decale(l, -35)), a: 2 }, { s: cle(l), a: 5 }], bacs: [{ title: "Contrôle : Dérivation et étude de fonctions", score: 14.5, date: il(3) }, { title: "Bac blanc n°1", score: 12, date: il(12) }, { title: "Contrôle : 2 chapitres", score: 9.5, date: il(24) }]
    },
    snapshotAt: new Date(now.getTime() - 25 * 6e4).toISOString(), coachNote: { text: texte(langue, "d_mot"), at: decale(now, -9).toISOString() }
  };
}

const api = { jeton, modele, conseils, texte, nomme, enClair, format, demonstration, cle };
root.MathEvoParents = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

/* ---------- Démarrage ---------- */
const requete = new URLSearchParams(root.location.search), APERCU = requete.get("apercu") === "1" && root.parent !== root, DEMO = !APERCU && requete.get("demo") === "1";
const SERVEUR = String((root.MATHS2_CONFIG || {}).workerUrl || "").replace(/\/$/, ""), icon = root.MathEvoIcon;
const IOS = /iphone|ipad|ipod/i.test(root.navigator.userAgent) || /macintosh/i.test(root.navigator.userAgent) && root.navigator.maxTouchPoints > 1, TACTILE = root.matchMedia("(pointer:coarse)").matches;
const INSTALLEE = root.matchMedia("(display-mode:standalone)").matches || root.navigator.standalone === true;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const html = doc.documentElement; html.classList.toggle("apercu", APERCU);
const sombre = root.matchMedia("(prefers-color-scheme:dark)");
const teinte = t => { html.dataset.theme = t === "dark" ? "dark" : "light"; };
teinte(sombre.matches ? "dark" : "light"); if (!APERCU) sombre.addEventListener?.("change", e => teinte(e.matches ? "dark" : "light"));

/* Mémoire de cet appareil : les liens (un par enfant), la langue, et les dernières nouvelles pour le hors ligne. */
const CLE = "mathevo_parents_v1";
let memoire = { liens: [], actif: "", langue: "", recu: {} };
if (!APERCU && !DEMO) try { const m = JSON.parse(root.localStorage.getItem(CLE) || "null"); if (m && Array.isArray(m.liens)) memoire = { ...memoire, ...m, liens: m.liens.filter(l => jeton(l?.t) === l?.t), recu: m.recu && typeof m.recu === "object" ? m.recu : {} }; } catch (error) { /* stockage bloqué : le lien de l'adresse suffit */ }
const garde = () => { if (APERCU || DEMO) return; try { root.localStorage.setItem(CLE, JSON.stringify(memoire)); } catch (error) { /* idem */ } };
const langues = root.navigator.languages || [root.navigator.language || "fr"];
let langue = TX.LANGUES.includes(memoire.langue) ? memoire.langue : langues.map(l => String(l).slice(0, 2).toLowerCase()).find(l => TX.LANGUES.includes(l)) || "fr";
html.lang = langue;

function active(t) {
  if (!memoire.liens.some(l => l.t === t)) memoire.liens.push({ t, nom: "" });
  memoire.actif = t; garde(); adresse();
}
/* Le jeton reste dans l'adresse : elle peut être mise en favori. Sur iPhone, l'icône de l'écran d'accueil garde l'adresse affichée au moment
   où on l'ajoute, et l'application installée ne voit pas la mémoire de Safari : le jeton y est écrit dans la partie que Safari conserve toujours. */
function adresse() {
  if (APERCU || DEMO) return;
  const t = memoire.actif; try { root.history.replaceState({ onglet }, "", root.location.pathname + (t ? (IOS ? "?t=" : "#t=") + t : "")); } catch (error) { /* adresse inchangée */ }
}
if (!IOS && !APERCU) { const l = doc.createElement("link"); l.rel = "manifest"; l.href = "manifest.webmanifest"; doc.head.append(l); }

let onglet = "bref", donnees = null, souci = "", bandeau = "", occupe = false, demandeLe = 0, invite = null, m = null, noms = nomme(langue, "");
const T = (id, p) => esc(texte(langue, id, { ...noms, ...p }));
const F = (d, o) => esc(format(langue, d, o)), JOUR_MOIS = { day: "numeric", month: "long" }, LONG = { weekday: "long", day: "numeric", month: "long" };
const nombre = v => esc(new Intl.NumberFormat(LOCALES[langue], { maximumFractionDigits: 2 }).format(v));

/* ---------- Les écrans ---------- */
const carte = (titre, corps, classe = "", ico = "") => '<section class="carte ' + classe + '">' + (titre ? '<h2>' + (ico ? icon(ico) : "") + '<span>' + titre + '</span></h2>' : "") + corps + '</section>';
const chapitre = titre => { const c = enClair(langue, titre); return '<li><b lang="fr">' + esc(titre) + '</b>' + (c ? '<span>' + esc(c) + '</span>' : "") + '</li>'; };
function echeanceMarkup(grand) {
  const e = m.echeance; if (!e) return grand ? carte(T("e_date"), '<p class="fort">' + T("e_rien") + '</p><p>' + T("e_rien_d") + '</p>', "", "calendrier") : "";
  const quand = e.dans === 0 ? T("e_auj") : e.dans === 1 ? T("e_demain") : T("e_dans", { n: e.dans });
  return carte(T("e_" + e.sorte), '<p class="fort">' + F(jourDe(e.date), LONG) + ' <span class="pastille">' + quand + '</span></p>' + (e.titres.length ? '<p>' + T("e_sur") + ' <span lang="fr">' + e.titres.map(esc).join(", ") + '</span></p>' : ""), "", "calendrier");
}
const idee = (c, complet) => '<h3>' + T("h_" + c) + '</h3><p>' + T("h_" + c + "_t") + '</p>' + (complet === false ? "" : '<blockquote><small>' + T("a_dire") + '</small>' + T("h_" + c + "_p") + '</blockquote>');
const maj = () => { if (!m.recu) return ""; const heure = format(langue, m.recu, { hour: "2-digit", minute: "2-digit" }); return m.age === 0 ? T("maj_auj", { heure }) : m.age === 1 ? T("maj_hier", { heure }) : T("maj_date", { date: format(langue, m.recu, JOUR_MOIS) }); };

function bref() {
  const p = { n: m.n, date: m.dernier ? format(langue, jourDe(m.dernier), JOUR_MOIS) : m.recu ? format(langue, m.recu, JOUR_MOIS) : "" };
  const sous = m.verdict === "v_travaille" ? "" : m.verdict === "v_calme" && !m.dernier ? T("v_calme_s") : T(m.verdict + "_d", p);
  const bande = m.sept ? '<ol class="sept" aria-label="' + T("sept") + '">' + m.sept.map(j => { const d = jourDe(j.cle); return '<li class="' + (j.fait ? "oui" : "") + '"><i aria-hidden="true">' + (j.fait ? icon("coche") : "") + '</i><span aria-hidden="true">' + F(d, { weekday: "short" }).replace(/\.$/, "") + '</span><span class="sr">' + F(d, LONG) + " : " + T(j.fait ? "jour_oui" : "jour_non") + '</span></li>'; }).join("") + '</ol>' : "";
  const faits = [m.questions ? [nombre(m.questions), T("f_questions", { n: m.questions })] : null, m.serie > 1 ? [nombre(m.serie), T("f_serie", { n: m.serie })] : null, m.plan !== null ? [nombre(m.plan) + " %", T("f_plan")] : null].filter(Boolean);
  const vieux = m.age > 1 && faits.length ? '<p class="date">' + T("f_date", { date: format(langue, m.recu, JOUR_MOIS) }) + '</p>' : "";
  const tete = '<section class="verdict"><p class="main">' + T("sept") + '</p><h1>' + T(m.verdict, p) + '</h1>' + (sous ? '<p class="sous">' + sous + '</p>' : "") + bande + (faits.length ? '<div class="faits">' + faits.map(([v, t]) => '<p><b>' + v + '</b><span>' + t + '</span></p>').join("") + '</div>' + vieux : "") + '</section>';
  const rien = m.riche && !m.encours.length && !m.acquis.length ? "b_vide" : "b_rien";
  const bloque = carte(T(m.consolider ? "b_consolider" : "b_bloque"), (m.bloques.length ? '<ul class="chapitres">' + m.bloques.slice(0, 2).map(chapitre).join("") + '</ul>' : '<p>' + T(rien) + '</p>') + '<button type="button" class="lien" data-onglet="chapitres">' + T("b_voir") + icon("fleche") + '</button>', "", "cible");
  const mot = m.mot ? carte(T("m_fabien"), '<p class="mot">' + esc(m.mot.texte) + '</p>' + (Number.isNaN(Date.parse(m.mot.date)) ? "" : '<p class="date">' + F(new Date(m.mot.date), JOUR_MOIS) + '</p>'), "or", "bulle") : "";
  const geste = carte(T("g_titre"), idee(conseils(m)[0], false) + '<button type="button" class="lien" data-onglet="aider">' + T("g_tout") + icon("fleche") + '</button>', "", "coeur");
  return tete + installeMarkup() + '<div class="deux">' + bloque + echeanceMarkup() + mot + geste + semainesMarkup() + '</div>';
}
/* Un carreau par jour travaillé, une colonne par semaine : la régularité se voit d'un coup d'œil. */
function semainesMarkup() {
  if (!m.semaines.length) return "";
  const lu = m.semaines.map(s => texte(langue, "s_semaine", { date: format(langue, jourDe(s.s), JOUR_MOIS) }) + " : " + texte(langue, "s_jours", { n: s.j })).join(" ; ");
  return carte(T("s_titre"), '<p>' + T("s_aide") + '</p><div class="semaines" role="img" aria-label="' + esc(lu) + '">' + m.semaines.map(s => '<div class="' + (s.ici ? "ici" : "") + '"><b>' + s.j + '</b><span class="pile">' + Array.from({ length: 7 }, (_, i) => '<i class="' + (6 - i < s.j ? "oui" : "") + '"></i>').join("") + '</span><small>' + (s.ici ? T("s_ici") : F(jourDe(s.s), { day: "numeric", month: "short" })) + '</small></div>').join("") + '</div>', "large", "courbe");
}
function chapitres() {
  const bilan = m.total ? '<p class="grand">' + T("c_acquis_n", { n: m.nbAcquis, b: m.total }) + '</p><div class="jauge" role="img" aria-label="' + Math.round(100 * m.nbAcquis / m.total) + ' %"><i style="width:' + 100 * m.nbAcquis / m.total + '%"></i></div>'
    : m.pct ? '<p class="grand">' + T("c_pct", { n: m.pct }) + '</p><div class="jauge" role="img" aria-label="' + m.pct + ' %"><i style="width:' + m.pct + '%"></i></div>' : "";
  const l = (titre, liste, classe, ico, reste = 0) => liste.length ? carte(T(titre), '<ul class="chapitres">' + liste.map(chapitre).join("") + '</ul>' + (reste > 0 ? '<p class="date">' + T("c_autres", { n: reste }) + '</p>' : ""), classe, ico) : "";
  const rien = !m.bloques.length && !m.encours.length && !m.acquis.length;
  return '<h1>' + T("c_titre") + '</h1>' + (bilan ? carte("", bilan + (m.evolution ? '<p class="plus">' + icon("courbe") + '<span>' + T("c_evol", { n: m.evolution.n, date: format(langue, jourDe(m.evolution.depuis), JOUR_MOIS) }) + '</span></p>' : "") + '<p>' + T("c_normal") + '</p>', "bilan") : "") + (rien ? carte("", '<p>' + T("c_vide") + '</p>') : "") +
    '<div class="deux">' + l(m.consolider ? "b_consolider" : "b_bloque", m.bloques, "", "cible") + l("c_encours", m.encours, "", "crayon") + l("c_acquis", m.acquis, "vert", "coche", m.nbAcquis === null ? 0 : m.nbAcquis - m.acquis.length) + '</div>' +
    (m.riche && !rien ? '<details class="carte mots"><summary>' + T("c_mots") + '</summary><dl>' + [["b_bloque", "c_mot_bloque"], ["c_encours", "c_mot_encours"], ["c_acquis", "c_mot_acquis"]].map(([a, b]) => '<dt>' + T(a) + '</dt><dd>' + T(b) + '</dd>').join("") + '</dl></details>' : "");
}
function controles() {
  const l = m.notes.length ? '<p>' + T("n_aide") + '</p><ul class="notes">' + m.notes.map(x => '<li><div><b lang="fr">' + esc(x.titre) + '</b>' + (x.date ? '<span>' + F(jourDe(x.date), JOUR_MOIS) + '</span>' : "") + '</div><p><b>' + nombre(x.note) + '</b><small>/20</small></p><span class="jauge" aria-hidden="true"><i style="width:' + 5 * x.note + '%"></i></span></li>').join("") + '</ul>' : '<p class="fort">' + T("n_vide") + '</p><p>' + T("n_vide_d") + '</p>';
  return '<h1>' + T("o_controles") + '</h1><div class="deux">' + echeanceMarkup(true) + carte(T("n_titre"), l, "", "note") + '</div>';
}
const aider = () => '<h1>' + T("a_titre") + '</h1><p class="sous">' + T("a_intro") + '</p><div class="deux idees">' + conseils(m).map((c, i) => '<section class="carte' + (i ? "" : " premiere") + '">' + idee(c) + '</section>').join("") + '</div>';

const etapes = l => '<ol class="etapes">' + l.map(x => '<li>' + T(x) + '</li>').join("") + '</ol>', guide = () => etapes(IOS ? ["p_ios1", "p_ios2", "p_ios3"] : TACTILE ? ["p_and1", "p_and2", "p_and3"] : ["p_pc"]);
function installeMarkup() {
  if (APERCU || DEMO || INSTALLEE || memoire.tard && Date.now() - memoire.tard < 30 * 864e5) return "";
  return '<section class="carte installe"><h2>' + icon("telephone") + '<span>' + T("p_titre") + '</span></h2><p>' + T("p_texte") + '</p><div class="boutons">' + (invite ? '<button type="button" class="btn" data-a="installe">' + T("p_ajouter") + '</button>' : '<button type="button" class="btn" data-a="comment">' + T("p_comment") + '</button>') + '<button type="button" class="lien" data-a="tard">' + T("p_tard") + '</button></div><div class="comment" hidden>' + guide() + '</div></section>';
}
const saisie = () => '<form class="saisie" novalidate><label for="lienRecu">' + T("w_coller") + '</label><input id="lienRecu" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://…"><p class="faux" role="alert"></p><button class="btn">' + T("w_ouvrir") + '</button></form>';
function infos() {
  const l = (titre, c, ico) => '<h2>' + T(titre) + '</h2><ul class="puces">' + c.map(x => '<li>' + icon(ico) + '<span>' + T(x) + '</span></li>').join("") + '</ul>';
  const enfants = !DEMO && !APERCU ? '<section class="carte"><h2>' + T("i_liens") + '</h2>' + (memoire.liens.length > 1 ? '<div class="enfants">' + memoire.liens.map(x => '<button type="button" data-enfant="' + x.t + '" aria-pressed="' + (x.t === memoire.actif) + '">' + esc(x.nom || texte(langue, "enfant")) + '</button>').join("") + '</div>' : "") + '<details><summary>' + T("i_ajouter") + '</summary>' + saisie() + '</details><button type="button" class="lien" data-a="retire">' + T("i_retirer") + '</button></section>' : "";
  return '<h1>' + T("i_titre") + '</h1><p class="sous">' + T("i_partage") + '</p><div class="deux"><section class="carte">' + l("i_voyez", ["i_v1", "i_v2", "i_v3", "i_v4"], "coche") + '</section><section class="carte non">' + l("i_cache", ["i_c1", "i_c2", "i_c3"], "croix") + '</section>' + enfants +
    '<section class="carte"><h2><label for="langue">' + T("i_langue") + '</label></h2><select id="langue">' + TX.LANGUES.map(x => '<option value="' + x + '"' + (x === langue ? " selected" : "") + '>' + esc(texte(x, "langue")) + '</option>').join("") + '</select>' + (INSTALLEE || APERCU || DEMO ? "" : '<h2 class="suite">' + T("p_titre") + '</h2><p>' + T("p_texte") + '</p>' + guide()) + '<p class="date"><a href="../privacy.html#parents" target="_blank" rel="noopener">' + T("i_vie") + '</a></p></section></div>';
}
const ECRANS = { bref, chapitres, controles, aider, infos }, ONGLETS = [["bref", "maison"], ["chapitres", "livre"], ["controles", "note"], ["aider", "coeur"]];
/* Sans lien, ou quand le lien ne donne plus rien. */
const seul = (titre, corps, suite) => '<main class="seul" id="page"><img src="icon.svg" alt="" width="64" height="64"><h1>' + titre + '</h1>' + corps + suite + '</main>';
const exemple = () => '<a class="btn clair" href="?demo=1">' + T("w_exemple") + '</a>';
const accueil = () => seul(T("w_titre"), '<p class="sous">' + T("w_texte") + '</p>', saisie() + exemple() + '<p class="date">' + T("w_aide") + '</p>' + choixLangue());
const choixLangue = () => '<p class="langues">' + TX.LANGUES.map(x => '<button type="button" class="lien" data-langue="' + x + '" lang="' + x + '"' + (x === langue ? ' aria-current="true"' : "") + '>' + esc(texte(x, "langue")) + '</button>').join("") + '</p>';
const panne = () => seul(T(souci), '<p class="sous">' + T(souci + "_d") + '</p>', (souci === "x_lien" ? saisie() : '<button type="button" class="btn" data-a="actualise">' + T("x_encore") + '</button>') + (memoire.liens.length > 1 ? '<div class="enfants">' + memoire.liens.filter(x => x.t !== memoire.actif).map(x => '<button type="button" data-enfant="' + x.t + '">' + esc(x.nom || texte(langue, "enfant")) + '</button>').join("") + '</div>' : "") + choixLangue());

function dessine(sens = 0) {
  const app = doc.getElementById("app");
  noms = nomme(langue, donnees?.snapshot?.firstName);
  doc.title = (donnees ? texte(langue, "suivi", noms) : texte(langue, "app")) + " — MathEvo";
  if (!donnees) { app.className = "sans"; app.innerHTML = souci ? panne() : APERCU || memoire.actif ? '<p class="attente" role="status"><i aria-hidden="true"></i>' + T("charge") + '</p>' : accueil(); return; }
  m = modele(donnees); app.className = "avec";
  const y = sens ? 0 : root.scrollY, bouton = (id, ico) => '<button type="button" data-onglet="' + id + '"' + (onglet === id ? ' aria-current="page"' : "") + '>' + icon(ico) + '<span>' + T("o_" + id) + '</span></button>';
  app.innerHTML = '<header class="tete"><img src="icon.svg" alt="" width="40" height="40"><div><b>' + T("suivi") + '</b><small><span lang="fr">' + esc(m.niveau) + '</span>' + (m.niveau && m.recu ? " · " : "") + '<span>' + maj() + '</span></small></div><button type="button" class="rond' + (occupe ? " tourne" : "") + '" data-a="actualise" aria-label="' + T("actualiser") + '" title="' + T("actualiser") + '">' + icon("rafraichir") + '</button><button type="button" class="rond" data-onglet="infos"' + (onglet === "infos" ? ' aria-current="page"' : "") + ' aria-label="' + T("o_infos") + '" title="' + T("o_infos") + '">' + icon("info") + '</button></header>' +
    '<nav class="onglets" aria-label="' + T("app") + '">' + ONGLETS.map(([id, ico]) => bouton(id, ico)).join("") + '</nav>' +
    '<main id="page" tabindex="-1" class="' + (sens > 0 ? "droite" : sens < 0 ? "gauche" : "") + '">' + (DEMO ? '<p class="bandeau demo">' + T("d_bandeau") + '</p>' : "") + (bandeau ? '<p class="bandeau" role="status">' + T(bandeau) + '</p>' : "") + ECRANS[onglet]() + '</main>';
  root.scrollTo(0, y);
}
const RANG = ["bref", "chapitres", "controles", "aider", "infos"];
function va(id, histoire = true) {
  if (!ECRANS[id]) return;
  const sens = RANG.indexOf(id) - RANG.indexOf(onglet); onglet = id;
  // Le bouton « retour » du téléphone revient à l'écran précédent. Dans l'aperçu, l'historique appartient à MathEvo.
  if (histoire && sens && !APERCU) try { root.history.pushState({ onglet: id }, "", root.location.href); } catch (error) { /* sans historique */ }
  dessine(sens || .1); doc.getElementById("page")?.focus({ preventScroll: true });
}
root.addEventListener("popstate", event => { const t = jeton(root.location.hash) || jeton(root.location.search); if (t && t !== memoire.actif) { ouvre(t); return; } va(event.state?.onglet || "bref", false); });

/* ---------- Les nouvelles ---------- */
async function actualise() {
  if (APERCU || DEMO || occupe || !memoire.actif) return;
  const t = memoire.actif; occupe = true; demandeLe = Date.now(); doc.querySelector('[data-a="actualise"].rond')?.classList.add("tourne");
  const coupe = new AbortController(), minuterie = setTimeout(() => coupe.abort(), 15000);
  try {
    const r = await root.fetch(SERVEUR + "/api/parent/summary?t=" + t, { referrerPolicy: "no-referrer", cache: "no-store", signal: coupe.signal }), d = await r.json().catch(() => null);
    if (t !== memoire.actif) return;
    if (r.ok && d?.snapshot) { donnees = d; souci = ""; bandeau = ""; memoire.recu[t] = d; const l = memoire.liens.find(x => x.t === t); if (l) l.nom = String(d.snapshot.firstName || "").slice(0, 40); garde(); }
    // Lien coupé ou suivi en pause : ce qui avait été reçu ne doit plus être montré, même hors ligne.
    else if (r.status === 404 || r.status === 403) { donnees = null; bandeau = ""; souci = r.status === 404 ? "x_lien" : "x_pause"; delete memoire.recu[t]; garde(); }
    else throw new Error("réponse " + r.status);
  } catch (error) { if (donnees) bandeau = "x_cache"; else souci = root.navigator.onLine === false ? "x_hors" : "x_panne"; }
  finally { clearTimeout(minuterie); occupe = false; if (t === memoire.actif) dessine(); }
}
function ouvre(t) { onglet = "bref"; active(t); donnees = memoire.recu[t] || null; souci = ""; bandeau = ""; dessine(.1); actualise(); }
doc.addEventListener("visibilitychange", () => { if (doc.visibilityState === "visible" && Date.now() - demandeLe > 60000) actualise(); else if (doc.visibilityState === "visible" && donnees) dessine(); });
root.addEventListener("online", () => actualise());
setInterval(() => { if (doc.visibilityState === "visible" && Date.now() - demandeLe > 5 * 60000) actualise(); }, 60000);

/* ---------- Gestes ---------- */
function choisitLangue(l) { if (!TX.LANGUES.includes(l)) return; langue = l; memoire.langue = l; html.lang = l; garde(); if (DEMO) donnees = demonstration(langue); dessine(); }
const ACTIONS = {
  actualise: () => { if (DEMO || APERCU) dessine(); else { if (!donnees) { souci = ""; dessine(); } actualise(); } },
  comment: b => { const c = b.closest(".carte").querySelector(".comment"); c.hidden = !c.hidden; },
  tard: () => { memoire.tard = Date.now(); garde(); dessine(); },
  installe: async () => { const e = invite; invite = null; try { await e.prompt(); await e.userChoice; } catch (error) { /* fenêtre fermée */ } dessine(); },
  retire: () => { if (!root.confirm(texte(langue, "i_retirer_q"))) return; const t = memoire.actif; memoire.liens = memoire.liens.filter(l => l.t !== t); delete memoire.recu[t]; memoire.actif = memoire.liens[0]?.t || ""; garde(); adresse(); if (memoire.actif) ouvre(memoire.actif); else { donnees = null; souci = ""; dessine(); } }
};
doc.addEventListener("click", event => {
  const b = event.target.closest?.("[data-onglet],[data-a],[data-enfant],[data-langue]"); if (!b) return;
  if (b.dataset.onglet) va(b.dataset.onglet); else if (b.dataset.a) ACTIONS[b.dataset.a]?.(b); else if (b.dataset.enfant) ouvre(b.dataset.enfant); else choisitLangue(b.dataset.langue);
});
doc.addEventListener("change", event => { if (event.target.id === "langue") choisitLangue(event.target.value); });
doc.addEventListener("submit", event => {
  event.preventDefault(); const f = event.target, t = jeton(f.querySelector("input").value);
  if (t) ouvre(t); else { f.querySelector(".faux").textContent = texte(langue, "w_faux"); f.querySelector("input").focus(); }
});
root.addEventListener("beforeinstallprompt", event => { event.preventDefault(); invite = event; if (donnees && onglet === "bref") dessine(); });
root.addEventListener("appinstalled", () => { invite = null; memoire.tard = Date.now(); garde(); if (donnees) dessine(); });

/* ---------- En route ---------- */
if (APERCU) {
  // Les données viennent de la page de l'élève, sur la même adresse. Rien n'est demandé au serveur, rien n'est enregistré.
  root.addEventListener("message", event => { if (event.origin !== root.location.origin || event.source !== root.parent || event.data?.type !== "mathevo-suivi" || !event.data.donnees) return; donnees = event.data.donnees; if (TX.LANGUES.includes(event.data.langue)) { langue = event.data.langue; html.lang = langue; } teinte(event.data.theme); dessine(); });
  dessine(); root.parent.postMessage({ type: "mathevo-suivi-pret" }, root.location.origin);
} else if (DEMO) { donnees = demonstration(langue); dessine(); }
else {
  const t = jeton(root.location.hash) || jeton(root.location.search); if (t) active(t); else if (memoire.liens.length && !memoire.liens.some(l => l.t === memoire.actif)) memoire.actif = memoire.liens[0].t;
  adresse(); donnees = memoire.recu[memoire.actif] || null; dessine(); actualise();
  // Un nouveau lien ouvert alors que l'application est déjà là.
  root.addEventListener("hashchange", () => { const n = jeton(root.location.hash); if (n && n !== memoire.actif) ouvre(n); });
}
if (!APERCU && "serviceWorker" in root.navigator && /^https?:$/.test(root.location.protocol)) root.addEventListener("load", () => root.navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {}));
})(typeof globalThis !== "undefined" ? globalThis : this);
