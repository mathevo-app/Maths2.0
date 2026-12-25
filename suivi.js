/* Suivi des parents, côté élève. La mini application des parents (dossier parents/) n'affiche que le résumé fabriqué ici, à partir
   de la vraie progression. Tant que le lien est actif, il part tout seul au Worker (/api/parent/link) quand l'élève avance.
   Sans lien, rien n'est envoyé. L'accès demande MathEvo Coach ou Élite : acces.js le dit, le Worker le vérifie.
   « journal », « septJours », « semaines », « etatChapitre », « notes », « echeance », « resume » et « fusionne » sont des fonctions
   pures, vérifiées par tests/suivi.test.cjs. */
(function (root) {
"use strict";
const PG = root.MathEvoProgression || (typeof require !== "undefined" ? require("./progression.js") : null);
const ISO = /^\d{4}-\d{2}-\d{2}$/, cle = PG.cle, decale = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), lundi = d => decale(d, -((d.getDay() + 6) % 7));
// Le Worker coupe un titre à 60 caractères : les plus longs perdent leur sous-titre plutôt qu'un mot au milieu.
const court = t => { const s = String(t || "").trim(); return s.length > 60 ? s.split(" : ")[0].slice(0, 60).trim() : s; };

/* Travail par jour : { "2026-12-25": questions travaillées }. Les bonnes réponses du jour et les tentatives enregistrées racontent la
   même chose de deux façons : on garde la plus complète des deux, jamais leur somme. */
function journal(jours, evenements) {
  const j = {}, t = {};
  for (const [k, n] of Object.entries(jours || {})) if (ISO.test(k) && Number(n) > 0) j[k] = Math.round(Number(n));
  for (const e of evenements || []) { const d = new Date(e?.timestamp); if (!Number.isNaN(d.getTime())) t[cle(d)] = (t[cle(d)] || 0) + 1; }
  for (const k of Object.keys(t)) j[k] = Math.max(j[k] || 0, t[k]);
  return j;
}
const fenetre7 = now => Array.from({ length: 7 }, (_, i) => cle(decale(now, i - 6)));
const septJours = (j, now = new Date()) => fenetre7(now).filter(k => j[k] > 0);
/* Les dernières semaines, du lundi au dimanche : { s: lundi, j: jours travaillés, n: questions }. Celles d'avant le tout premier jour de travail
   ne sont pas montrées : elles ne disent rien de l'élève. */
function semaines(j, now = new Date(), combien = 6) {
  const premier = Object.keys(j).sort()[0]; if (!premier) return [];
  return Array.from({ length: combien }, (_, i) => decale(lundi(now), (i - combien + 1) * 7)).filter(l => cle(decale(l, 6)) >= premier)
    .map(l => { const s = Array.from({ length: 7 }, (_, k) => j[cle(decale(l, k))] || 0); return { s: cle(l), j: s.filter(x => x > 0).length, n: s.reduce((a, b) => a + b, 0) }; });
}
/* Où en est un chapitre, pour un parent. « acquis » : notion acquise dans les exercices, ou toutes ses compétences solides à l'entraînement.
   « bloque » : au moins deux essais et le compte n'y est pas ; une seule erreur ne suffit jamais. « encours » : commencé. */
function etatChapitre({ acquise = false, niveau = "", essais = 0, solides = 0, competences = 0, justes = 0, reponses = 0 }) {
  if (acquise || competences > 0 && solides >= competences) return "acquis";
  if (niveau === "emerging" && essais >= 2 || reponses >= 4 && justes / reponses < .5) return "bloque";
  return essais > 0 || reponses > 0 ? "encours" : "";
}
/* Notes d'entraînement : contrôles blancs, devoirs, sujets complets et bacs blancs. Une interro éclair (cinq questions) n'est pas un contrôle. */
function notes(controles, bacs, titreDe = () => "") {
  const l = (Array.isArray(controles) ? controles : []).filter(c => c && Number.isFinite(c.t) && Number.isFinite(c.n) && c.f !== "eclair").map(c => {
    const ch = (c.ch || []).map(titreDe).filter(Boolean);
    return { t: c.t, title: (c.nom || "Contrôle") + (ch.length === 1 ? " : " + court(ch[0]) : ch.length ? " : " + ch.length + " chapitres" : ""), score: c.n };
  }).concat((bacs || []).filter(b => b && Number.isFinite(b.at) && Number.isFinite(b.score)).map(b => ({ t: b.at, title: b.title || "Bac blanc", score: b.score })));
  return l.sort((a, b) => b.t - a.t).slice(0, 4).map(x => ({ title: x.title.slice(0, 80), score: x.score, date: cle(new Date(x.t)) }));
}
/* La prochaine date qui compte : le contrôle noté sur l'accueil ou l'examen du plan de travail, le plus proche des deux. */
function echeance(controle, examen, now = new Date()) {
  const jour = cle(now), l = [];
  if (ISO.test(controle?.date || "") && controle.date >= jour) l.push({ goalDate: controle.date, goalKind: "controle", goalTopics: (controle.titres || []).slice(0, 5).map(court) });
  if (ISO.test(examen || "") && examen >= jour) l.push({ goalDate: examen, goalKind: "examen", goalTopics: [] });
  return l.sort((a, b) => a.goalDate.localeCompare(b.goalDate))[0] || { goalDate: "", goalKind: "", goalTopics: [] };
}
/* Le résumé partagé. chapitres : [{ titre, vu, etat }], ceux de l'année de l'élève. Les champs d'après « bacs » n'existent que depuis la mini
   application : un ancien Worker les ignore, et l'application des parents masque alors ce qui en dépend. */
function resume({ prenom = "", niveau = "", jours, evenements, chapitres = [], notes: marques = [], planPct = null, controle, examen, seances = 0, reussis = 0 }, now = new Date()) {
  const j = journal(jours, evenements), sept = septJours(j, now), par = etat => chapitres.filter(c => c.etat === etat).sort((a, b) => (b.vu || 0) - (a.vu || 0)).map(c => court(c.titre));
  const acquis = par("acquis"), bloques = par("bloque"), encours = par("encours"), travailles = Object.keys(j).sort();
  return {
    firstName: prenom, level: niveau, streak: PG.serie(j, now), sessions: seances, solvedTotal: reussis, solvedWeek: sept.reduce((n, k) => n + j[k], 0),
    masteryPct: niveau && chapitres.length ? Math.round(100 * acquis.length / chapitres.length) : 0, planPct, goalDate: echeance(controle, examen, now).goalDate,
    strong: acquis.slice(0, 6), fragile: [...bloques, ...encours].slice(0, 6), bacs: marques,
    days: sept, lastDay: travailles[travailles.length - 1] || "", weeks: semaines(j, now), blocked: Math.min(6, bloques.length),
    acquired: niveau ? acquis.length : null, chapters: niveau ? chapitres.length : null, goalKind: echeance(controle, examen, now).goalKind, goalTopics: echeance(controle, examen, now).goalTopics
  };
}
/* Le plan de travail et les bacs blancs restent sur l'appareil où ils ont été faits : un autre appareil ne doit pas les effacer du suivi. */
function fusionne(neuf, ancien, now = new Date()) {
  if (!ancien || typeof ancien !== "object") return neuf;
  const out = { ...neuf }, marque = b => b.title + "|" + b.date + "|" + b.score, deja = new Set(out.bacs.map(marque));
  if (out.planPct == null && Number.isFinite(ancien.planPct)) out.planPct = ancien.planPct;
  if (!out.goalDate && ISO.test(ancien.goalDate || "") && ancien.goalDate >= cle(now)) Object.assign(out, { goalDate: ancien.goalDate, goalKind: ancien.goalKind || "", goalTopics: ancien.goalTopics || [] });
  out.bacs = [...out.bacs, ...(Array.isArray(ancien.bacs) ? ancien.bacs : []).filter(b => b && !deja.has(marque(b)))].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 4);
  return out;
}

const api = { journal, septJours, semaines, etatChapitre, notes, echeance, resume, fusionne, court };
root.MathEvoSuivi = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = root.MathEvoIcon, App = () => root.MathEvoApp, pont = () => root.MathEvoCoachBridge, Coach = () => root.MathEvoCoaching, compte = () => root.Maths2Account || {};

/* ---------- Le résumé, d'après ce que l'application a enregistré ---------- */
function collecte(now = new Date()) {
  const st = pont().state(), t = App().training(), lv = App().level(), A = root.MathEvoAdapter, E = root.MathEvoEntrainement, T = root.MathEvoTraining, B = root.MathEvoChapitres;
  const suivi = !!st.adaptive && st.adaptive.enabled !== false, evenements = suivi ? st.adaptive.events || [] : [], titres = new Map((root.TOPICS || []).map(x => [x.id, x.title])), vus = new Map();
  const vu = (id, quand) => { if (id && quand > (vus.get(id) || 0)) vus.set(id, quand); };
  evenements.forEach(e => vu(e.competencyId, Date.parse(e.timestamp) || 0));
  E.skills.forEach(s => vu(s.topic, t.skills[s.id]?.t || 0));
  const chapitres = App().program().map(c => {
    const m = suivi ? A.estimate(st.adaptive, c.id) : null, a = st.attempts?.[c.id], k = E.skills.filter(s => s.topic === c.id), dernieres = k.flatMap(s => t.skills[s.id]?.last || []);
    const essais = Math.max(m?.evidence.total || 0, suivi ? 0 : a?.total || 0);
    return { titre: c.title, groupe: c.group, vu: vus.get(c.id) || 0, etat: etatChapitre({ acquise: pont().mastered(c.id), niveau: m ? m.level : a?.total && a.lastScore < .5 ? "emerging" : "", essais, competences: k.length, solides: k.filter(s => T.solid(s.id)).length, reponses: dernieres.length, justes: dernieres.reduce((x, y) => x + y, 0) }) };
    // L'option Maths expertes ne compte que pour ceux qui la suivent ; sans niveau choisi, on ne montre que ce qui est commencé.
  }).filter(c => c.etat || lv && c.groupe !== B.EXPERTES);
  const but = App().goals(), C = Coach();
  return resume({
    prenom: pont().firstName(), niveau: lv, jours: t.days, evenements, chapitres, planPct: C.planPct(), examen: C.examen(), seances: st.sessions || 0, reussis: (st.solved || []).length,
    notes: notes(t.controles, C.bacs(), id => titres.get(id)), controle: { date: but.date, titres: but.topics.map(id => titres.get(id)).filter(Boolean) }
  }, now);
}

/* ---------- L'envoi automatique ---------- */
const CLE = "mathevo_suivi_v1", MINUTE = 60000, ECART = 5 * MINUTE, DEPART = 12000, HEURE = 60 * MINUTE;
// Ce que cet appareil sait du lien : { u: compte, actif, vu: dernière question au serveur, e: dernier résumé envoyé, t: son heure }.
const lis = () => { try { const m = JSON.parse(root.localStorage.getItem(CLE) || "{}"); return m && m.u === compte().userId ? m : {}; } catch (error) { return {}; } };
const retiens = ajout => { try { root.localStorage.setItem(CLE, JSON.stringify({ ...lis(), ...ajout, u: compte().userId })); } catch (error) { /* stockage plein : on redemandera au serveur */ } };
const appel = (chemin, corps) => Coach().appel(chemin, corps);
const demo = () => Coach()?.demo === true;
const abonne = () => demo() || !!compte().tier && root.MathEvoPlans.atLeast(compte().tier, "coach");
const service = () => compte().services?.parents || null; // nul tant que le nouveau Worker n'est pas en place
const empreinte = s => JSON.stringify(s);
// lien : undefined tant qu'on ne sait pas, null s'il n'y en a pas. ancien : le résumé trouvé sur le serveur à la première mise à jour.
let lien, minuterie = 0, occupe = false, ancien, erreur = null;

async function interroge() {
  const r = await appel("/api/parent/link", { action: "status" });
  lien = r.exists ? r : null; erreur = null;
  if (!demo()) retiens({ actif: !!lien, vu: Date.now() });
  return lien;
}
// Résumé tel que les parents le reçoivent, demandé au serveur avec le lien lui-même.
async function relis() {
  if (demo() || !lien) return null;
  const base = String((root.MATHS2_CONFIG || {}).workerUrl || "").replace(/\/$/, "");
  const r = await root.fetch(base + "/api/parent/summary?t=" + encodeURIComponent(lien.token), { referrerPolicy: "no-referrer" });
  return r.ok ? r.json() : null;
}
async function envoie(action, options = {}) {
  const s = collecte();
  // Une fois par compte et par ouverture, on relit le serveur pour reprendre ce qui n'existe que sur un autre appareil.
  if (lien && ancien === undefined) ancien = (await relis().catch(() => null))?.snapshot || null;
  const r = await appel("/api/parent/link", { action, snapshot: fusionne(s, ancien), ...options });
  lien = r.exists ? r : null; erreur = null;
  if (!demo()) retiens({ actif: !!lien, vu: Date.now(), e: empreinte(s), t: Date.now() });
  return lien;
}
async function pousse() {
  minuterie = 0;
  if (occupe || demo() || !abonne() || !compte().accessToken || root.navigator.onLine === false) return;
  // Un appareil vide (navigation privée, première ouverture) n'efface pas le suivi avec des zéros.
  if (!root.MathEvoStore.hasContent(pont().state())) return;
  const m = lis(); if (m.e === empreinte(collecte()) && new Date(m.t).toDateString() === new Date().toDateString()) return;
  occupe = true;
  // Le lien a pu être coupé depuis un autre appareil, et l'ancien Worker en recréerait un : on vérifie d'abord.
  try { if (service()?.version >= 2 && lien || await interroge()) await envoie("update"); } catch (error) { retiens({ vu: Date.now() + 23 * HEURE }); } // service muet : prochaine question demain
  finally { occupe = false; if (page()) dessine(); }
}
const programme = attente => { if (!minuterie) minuterie = setTimeout(pousse, attente); };
/* La progression vient d'être enregistrée (app.js). Cinq minutes au moins séparent deux envois. */
function avance() { const m = lis(); if (m.actif && abonne() && !demo()) programme(Math.max(DEPART, (m.t || 0) + ECART - Date.now())); }
let connu = "";
function compteChange() {
  const u = abonne() && !demo() ? compte().userId : "";
  const autre = u !== connu;
  if (autre) { connu = u; lien = undefined; ancien = undefined; erreur = null; clearTimeout(minuterie); minuterie = 0; }
  if (page()) { if (autre || !u) show(); else dessine(); }
  if (!u) return;
  const m = lis();
  // Pas de lien connu : il a pu être créé depuis un autre appareil, on redemande au plus une fois par heure. La progression du compte se
  // synchronise d'abord, d'où l'attente.
  if (m.actif || !(Date.now() - m.vu < HEURE)) programme(DEPART);
}
doc.addEventListener("maths2:subscription-updated", compteChange);
doc.addEventListener("maths2:services", () => { if (page()) dessine(); });
// Application quittée ou mise en arrière-plan : ce qui attendait part tout de suite.
doc.addEventListener("visibilitychange", () => { if (doc.visibilityState === "hidden" && minuterie && lis().actif) { clearTimeout(minuterie); pousse(); } });

/* ---------- La page « Suivi parents » ---------- */
const hote = () => doc.getElementById("suiviRoot"), page = () => !!doc.getElementById("view-suivi")?.classList.contains("active");
const adresse = () => new URL(demo() ? "parents/?demo=1" : "parents/#t=" + lien.token, root.location.href).href;
const ACQUIS = [["coche", "Ton prénom et ton niveau"], ["coche", "Les jours où tu as travaillé, et le nombre de questions de la semaine"], ["coche", "Les chapitres acquis, en cours, et ceux qui résistent"], ["coche", "Tes notes aux contrôles blancs et aux bacs blancs"], ["coche", "La date de ton prochain contrôle ou examen, et ses chapitres"], ["coche", "La part de ton plan de travail déjà faite"], ["coche", "Le mot de Fabien après un bilan, avec MathEvo Élite"]];
const JAMAIS = [["croix", "Ton compte et ton mot de passe"], ["croix", "Tes réponses, tes copies et tes brouillons"], ["croix", "Tes conversations avec le tuteur et avec Fabien"], ["croix", "Tes notes de classe"], ["croix", "Les heures auxquelles tu travailles"]];
const liste = (titre, l, c) => '<div class="sv-liste ' + c + '"><h3>' + titre + '</h3><ul>' + l.map(([i, t]) => "<li>" + icon(i) + "<span>" + t + "</span></li>").join("") + "</ul></div>";
// Une coupure de réseau donne un message du navigateur, en anglais : on la dit autrement.
const clair = e => /fetch|network|load failed/i.test(String(e?.message || e)) ? "Le service ne répond pas pour le moment. Ce n’est pas ton compte : réessaie dans un instant." : String(e?.message || e).slice(0, 220);
let mot = ["", ""], travail = false;
const dit = (texte, genre = "") => { mot = [texte, genre]; const p = hote()?.querySelector(".sv-mot"); if (p) { p.textContent = texte; p.dataset.genre = genre; } };
const quand = iso => new Intl.DateTimeFormat(root.MathEvoPrefs.get().language, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

function verrouMarkup(droit) {
  const attente = droit === "attente", muet = droit === "echec";
  return '<section class="panel sv-verrou"><span class="ac-marque">MathEvo Coach</span><h2>' + (attente ? "Un instant…" : muet ? "Impossible de vérifier ton abonnement" : "Le suivi parents demande MathEvo Coach") + '</h2><p>' +
    (attente ? "Je vérifie ton abonnement." : muet ? "Le service ne répond pas pour le moment. Ce n’est pas ton compte : réessaie dans un instant." : "Tes parents ont leur propre petite application : en dix secondes, ils voient si tu travailles et où tu bloques, sans accès à ton compte. Tu choisis de partager, et tu coupes quand tu veux.") + '</p>' +
    (attente ? "" : '<div class="tq-suite"><button type="button" class="btn primary" data-reserve="suivi">' + (muet ? "Réessayer" : "En savoir plus") + '</button><a class="btn ghost" href="parents/?demo=1" target="_blank" rel="noopener">Voir un exemple</a></div>') +
    // L'abonnement est terminé mais un ancien lien existe encore : il doit pouvoir disparaître.
    (lien ? '<p class="sv-ancien"><span>Un ancien lien de suivi existe encore, en pause.</span> <button type="button" class="text-btn" data-sv="coupe">Le supprimer</button></p><p class="sv-mot" role="status"></p>' : "") + '</section>';
}
function lienMarkup() {
  if (erreur) return '<section class="panel sv-carte"><h2>Le service de suivi ne répond pas</h2><p>' + esc(erreur) + '</p>' + (compte().isOwner && !demo() ? '<p class="sv-proprio">Fabien, si ce message reste : la table « parent_links » manque sans doute encore dans Supabase. La marche à suivre est dans backend/COACHING.md, étape 1.</p>' : "") + '<div class="tq-suite"><button type="button" class="btn primary" data-sv="recharge">Réessayer</button></div></section>';
  if (lien === undefined) return '<section class="panel sv-carte"><p class="subtle" role="status">Chargement…</p></section>';
  if (!lien) return '<section class="panel sv-carte"><h2>Crée le lien de tes parents</h2><p>Ils l’ouvrent sur leur téléphone et l’ajoutent à l’écran d’accueil : ils ont leur application, sans compte ni mot de passe.</p><div class="tq-suite"><button type="button" class="btn primary" data-sv="cree">Créer le lien</button></div><p class="sv-mot" role="status"></p><p class="subtle">Rien n’est partagé tant que ce lien n’existe pas.</p></section>';
  const maj = lien.snapshotAt ? '<span>Dernière mise à jour :</span> <time>' + esc(quand(lien.snapshotAt)) + '</time>' : "<span>Pas encore de mise à jour.</span>";
  return '<section class="panel sv-carte"><p class="sv-actif"><i aria-hidden="true"></i><span>Suivi actif</span></p><h2>Envoie ce lien à tes parents</h2>' +
    '<div class="sv-adresse"><input type="text" readonly value="' + esc(adresse()) + '" aria-label="Lien de suivi" data-no-i18n><button type="button" class="btn ghost" data-sv="copie">' + icon("lien") + '<span>Copier</span></button></div>' +
    '<div class="tq-suite">' + (root.navigator.share ? '<button type="button" class="btn primary" data-sv="partage">' + icon("partage") + '<span>Envoyer à mes parents</span></button>' : '<a class="btn primary" data-sv="courriel" href="' + esc(courriel()) + '">' + icon("partage") + '<span>Envoyer par e-mail</span></a>') + '<a class="btn ghost" href="' + esc(adresse()) + '" target="_blank" rel="noopener">Ouvrir comme eux</a></div>' +
    '<p class="sv-mot" role="status"></p><p class="sv-maj">' + maj + '</p><p class="subtle">Le suivi se met à jour tout seul quand tu travailles. Ce lien est secret : toute personne qui l’a voit ce résumé.</p>' + (service()?.mail ? courrielMarkup() : "") +
    '<div class="sv-actions"><button type="button" class="text-btn" data-sv="maj">Mettre à jour maintenant</button><button type="button" class="text-btn" data-sv="change">Changer de lien</button><button type="button" class="text-btn" data-sv="coupe">Couper le suivi</button></div></section>';
}
// Le message part vers une autre application : il est traduit ici, dans la langue de l'élève.
const tr = t => root.MathEvoI18n?.texte ? root.MathEvoI18n.texte(t) : t;
const texteEnvoi = () => tr("Voici mon suivi MathEvo : tu y vois si j’avance en maths, sans compte ni mot de passe. Ouvre-le sur ton téléphone et ajoute-le à l’écran d’accueil.");
const courriel = () => "mailto:?subject=" + encodeURIComponent(tr("Mon suivi MathEvo")) + "&body=" + encodeURIComponent(texteEnvoi() + "\n\n" + adresse());
// Envoi par MathEvo : proposé seulement quand le serveur sait écrire aux parents (domaine vérifié).
const courrielMarkup = () => '<div class="sv-courriel"><label for="svMail">E-mail d’un parent <small>(facultatif)</small></label><div class="sv-adresse"><input type="email" id="svMail" value="' + esc(lien.email || "") + '" placeholder="parent@exemple.fr" autocomplete="off"><button type="button" class="btn ghost" data-sv="mail">Envoyer le point</button></div><label class="sv-case"><input type="checkbox" id="svHebdo"' + (lien.weekly ? " checked" : "") + '> <span>Un point par e-mail chaque semaine</span></label></div>';

let cadre = null;
function dessine() {
  const h = hote(); if (!h) return;
  const droit = root.MathEvoAcces.droit("coach");
  if (droit !== "oui") { cadre = null; h.innerHTML = verrouMarkup(droit); dit(...mot); return; }
  if (!h.querySelector(".sv-page")) {
    h.innerHTML = (demo() ? '<div class="cc-demo">Mode démonstration : tout est simulé sur cet appareil, rien n\'est envoyé et aucun compte n\'est utilisé.</div>' : "") +
      '<div class="sv-page"><div class="sv-gauche"><div id="svLien"></div><section class="panel sv-carte">' + liste("Ce qu’ils voient", ACQUIS, "oui") + liste("Ce qu’ils ne voient jamais", JAMAIS, "non") + '</section></div>' +
      '<section class="sv-apercu" aria-label="Aperçu"><h2>Ce que voient tes parents</h2><p class="subtle">Exactement leur application, avec tes vrais chiffres.</p><div class="sv-telephone"><iframe title="Application des parents" src="parents/?apercu=1"></iframe></div></section></div>';
    cadre = h.querySelector("iframe");
  }
  // Ne pas redessiner ce qui n'a pas changé : une saisie en cours serait perdue.
  const place = h.querySelector("#svLien"), html = lienMarkup();
  if (place.dataset.html !== html) { place.dataset.html = html; place.innerHTML = html; }
  dit(...mot); montre();
}
/* L'aperçu est la vraie application des parents, dans un cadre. Avec un lien actif, il affiche ce que le serveur donne aux parents ;
   sinon, le résumé qui partirait, réduit à ce que le serveur sait garder. */
let recu = null, montree = "";
async function montre() {
  if (!cadre?.contentWindow || !cadre.dataset.pret) return;
  const poste = () => cadre?.contentWindow?.postMessage({ type: "mathevo-suivi", donnees: recu, langue: root.MathEvoPrefs.get().language, theme: doc.documentElement.dataset.theme }, root.location.origin);
  // Rien de neuf : pas de nouvelle question au serveur.
  const cleVue = [compte().userId, lien?.token, lien?.snapshotAt, service()?.version].join("|");
  if (recu && montree === cleVue) { poste(); return; }
  montree = cleVue;
  let donnees = null;
  if (lien && !demo()) { try { donnees = await relis(); } catch (error) { /* hors ligne : on montre le résumé de l'appareil */ } }
  if (!donnees) {
    const s = collecte();
    if (!demo() && !(service()?.version >= 2)) for (const k of ["days", "lastDay", "weeks", "blocked", "acquired", "chapters", "goalKind", "goalTopics"]) delete s[k];
    donnees = { snapshot: s, snapshotAt: new Date().toISOString(), coachNote: demo() ? { text: "Beau travail ce mois-ci : la méthode est là. On continue sur les suites la semaine prochaine.", at: new Date().toISOString() } : null };
  }
  recu = donnees; poste();
}
root.addEventListener("message", event => {
  if (event.origin !== root.location.origin || !cadre || event.source !== cadre.contentWindow || event.data?.type !== "mathevo-suivi-pret") return;
  cadre.dataset.pret = "1"; montre();
});
root.MathEvoPrefs?.onChange(() => { if (!page()) return; const p = hote()?.querySelector("#svLien"); if (p) p.dataset.html = ""; dessine(); });

const agit = async (f, ok) => {
  if (travail) return; travail = true; dit("");
  try { await f(); dessine(); if (ok) dit(ok, "ok"); } catch (error) { dit(clair(error), "erreur"); } finally { travail = false; }
};
const ACTIONS = {
  recharge: () => { erreur = null; lien = undefined; dessine(); charge(); },
  cree: () => agit(() => envoie("create"), "Ton lien est prêt."),
  maj: () => agit(() => envoie("update"), "Le suivi est à jour."),
  change: () => { if (confirm("Changer de lien ? L’ancien ne marchera plus : il faudra envoyer le nouveau à tes parents.")) agit(() => envoie("create"), "Voici ton nouveau lien. L’ancien ne marche plus."); },
  coupe: () => { if (confirm("Couper le suivi ? Tes parents ne verront plus rien, et le résumé est effacé du serveur.")) agit(async () => { await appel("/api/parent/link", { action: "revoke" }); lien = null; ancien = null; if (!demo()) retiens({ actif: false, vu: Date.now(), e: "", t: 0 }); }, "Le suivi est coupé."); },
  copie: async () => { try { await root.navigator.clipboard.writeText(adresse()); dit("Lien copié.", "ok"); } catch (error) { hote().querySelector(".sv-adresse input").select(); dit("Copie impossible : le lien est sélectionné, copie-le à la main.", "erreur"); } },
  partage: async () => { try { await root.navigator.share({ title: tr("Mon suivi MathEvo"), text: texteEnvoi(), url: adresse() }); } catch (error) { if (error?.name !== "AbortError") ACTIONS.copie(); } },
  mail: () => agit(async () => { await envoie("update", { email: doc.getElementById("svMail").value.trim(), weekly: doc.getElementById("svHebdo").checked }); await appel("/api/parent/send", {}); }, "E-mail envoyé.")
};
doc.addEventListener("click", event => { const b = event.target.closest?.("#suiviRoot [data-sv]"); if (b && ACTIONS[b.dataset.sv]) ACTIONS[b.dataset.sv](); });
doc.addEventListener("change", event => { if (event.target.id === "svHebdo") agit(() => envoie("update", { email: doc.getElementById("svMail").value.trim(), weekly: event.target.checked }), "Enregistré."); });

async function charge() {
  if (root.MathEvoAcces.droit("coach") !== "oui") {
    // Abonnement terminé : un lien encore présent doit pouvoir être supprimé. Un ancien Worker refuse la question, tant pis.
    if (compte().verification === "confirme" && lis().actif) { try { await interroge(); if (page()) dessine(); } catch (error) { /* rien à supprimer */ } }
    return;
  }
  if (!demo() && !compte().accessToken) { erreur = root.navigator.onLine === false ? "Tu es hors ligne. Reconnecte-toi à internet, puis réessaie." : "Reconnecte-toi à ton compte MathEvo, puis réessaie."; dessine(); return; }
  try { await interroge(); if (page()) dessine(); } catch (error) { erreur = clair(error); if (page()) dessine(); return; }
  if (lien && !demo()) { try { const m = lis(); if (m.e !== empreinte(collecte()) || Date.now() - (m.t || 0) > ECART) await envoie("update"); if (page()) dessine(); } catch (error) { /* la prochaine ouverture réessaiera */ } }
}
function show() { mot = ["", ""]; dessine(); charge(); }
const leave = () => { mot = ["", ""]; };
Object.assign(api, { collecte, avance, show, leave, dernier: () => recu });
if (root.MATHEVO_STORE_BUILD === true) { doc.querySelectorAll('[data-view="suivi"],[data-reserve]').forEach(n => n.remove()); doc.getElementById("view-suivi")?.remove(); }
})(typeof globalThis !== "undefined" ? globalThis : this);
