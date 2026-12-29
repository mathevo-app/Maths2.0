/* Page « Avis » : la note en étoiles, l'avis de l'élève connecté et, pour le compte propriétaire, la relecture avant publication.
   Tout passe par les fonctions avis_* de la base (backend/schema.sql) : le navigateur n'a jamais accès à la table. Aucun avis n'est écrit ici : ceux de la
   démonstration (app.html?avisDemo=1) n'existent que sur l'ordinateur de développement, et sont annoncés comme fictifs. */
(function (root) {
"use strict";
const MAX = 600, NOMS = ["", "Très déçu", "Déçu", "Moyen", "Bien", "Excellent"];
/* Largeur, en %, de chaque barre de la répartition (de 5 étoiles à 1). */
const barres = split => { const total = split.reduce((a, b) => a + b, 0); return [5, 4, 3, 2, 1].map(n => ({ n, combien: split[n - 1], part: total ? Math.round(100 * split[n - 1] / total) : 0 })); };
/* Invitation sur l'accueil : après trois jours et trente bonnes réponses, deux fois au plus. La même pour tous : elle ne
   demande jamais si l'élève est content avant de lui proposer de donner son avis. */
const peutInviter = ({ jours, memo = {}, maintenant = Date.now() }) => {
  const l = Object.values(jours || {}).map(Number).filter(n => n > 0);
  return !memo.fini && l.length >= 3 && l.reduce((a, b) => a + b, 0) >= 30 && (!memo.tard || (memo.fois || 1) < 2 && maintenant - memo.tard > 14 * 864e5);
};
const api = { MAX, NOMS, barres, peutInviter };
root.MathEvoAvis = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;
if (root.MATHEVO_STORE_BUILD === true) { doc.querySelectorAll('[data-view="avis"]').forEach(n => n.remove()); doc.getElementById("view-avis")?.remove(); return; }

const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = root.MathEvoIcon, $ = s => doc.querySelector("#avisRoot " + s);
const DEMO = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(root.location.hostname) ? new URLSearchParams(root.location.search).get("avisDemo") : null;
const compte = () => DEMO ? { verification: "confirme", userId: "demo" } : root.Maths2Account || { verification: "attente" };
const tr = t => root.MathEvoI18n?.texte ? root.MathEvoI18n.texte(t) : t;
const langue = () => doc.documentElement.lang || "fr";
const etoiles = n => '<span class="av-etoiles" role="img" aria-label="' + n + ' sur 5">' + [1, 2, 3, 4, 5].map(i => '<i class="' + (i <= Math.round(n) ? "pleine" : "") + '">' + icon("etoile") + "</i>").join("") + "</span>";
const jour = d => new Date(d).toLocaleDateString(langue(), { day: "numeric", month: "long", year: "numeric" });

/* publics et mien : undefined tant qu'on ne sait pas. panne : « bientot » (base pas encore prête), « echec » (service muet).
   proprio : c'est la base qui dit si ce compte relit les avis. */
let publics, mien, relecture, proprio = false, motifs = {}, panne = "", panneMien = false, edition = false, brouillon = null, pour = "", travail = false, noteVoulue = 0;

async function lisPublics() {
  if (DEMO) return demo("publics");
  const { supabaseUrl: base, supabaseAnonKey: cle } = root.MATHS2_CONFIG || {}; if (!base || !cle) throw Object.assign(new Error(), { bientot: true });
  const r = await fetch(base.replace(/\/$/, "") + "/rest/v1/rpc/avis_publics", { method: "POST", headers: { apikey: cle, "Content-Type": "application/json" }, body: "{}" }), data = await r.json().catch(() => null);
  if (r.status === 404) throw Object.assign(new Error(), { bientot: true });
  if (!r.ok || !Array.isArray(data?.reviews)) throw new Error();
  return data;
}
const ARGUMENTS = {
  envoie: c => ({ p_note: c.rating, p_message: c.message, p_prenom: c.firstName }),
  decide: c => ({ p_id: c.id, p_version: c.version, p_statut: c.status, p_motif: c.reason || "", p_reponse: c.reply })
};
async function appel(action, corps = {}) {
  if (DEMO) return demo(action, corps);
  const { data, error } = await compte().rpc("avis_" + action, ARGUMENTS[action]?.(corps) || {});
  if (!error) return data;
  // Les refus écrits dans la base (P0001, PT4xx) sont faits pour être lus ; le reste, non.
  if (/^(P0001|PT\d{3})$/.test(error.code)) throw new Error(error.message);
  throw new Error(error.code ? "Ton compte est injoignable pour le moment. Réessaie dans un instant." : "Vérifie ta connexion à internet, puis réessaie.");
}

/* ---------- Affichage ---------- */
const carte = (r, dessous = "") => '<article class="av-avis"><header>' + etoiles(r.rating) + '<b>' + (r.firstName ? '<span data-no-i18n>' + esc(r.firstName) + '</span>' : "Élève") + '</b><time data-no-i18n>' + esc(jour(r.date)) + '</time></header>' +
  (r.message ? '<p data-no-i18n>' + esc(r.message) + '</p>' : "") + (r.reply ? '<div class="av-reponse"><b>Réponse de Fabien</b><p data-no-i18n>' + esc(r.reply) + '</p></div>' : "") + dessous + '</article>';

function tete() {
  if (panne) return '<section class="panel av-vide"><h2>' + (panne === "bientot" ? "Les avis ouvrent bientôt" : "Impossible de charger les avis") + '</h2><p>' + (panne === "bientot" ? "Tu pourras noter MathEvo ici dans quelque temps." : "Vérifie ta connexion à internet, puis réessaie.") + '</p>' + (panne === "echec" ? '<button type="button" class="btn ghost" data-av="recharge">Réessayer</button>' : "") + '</section>';
  if (!publics) return '<section class="panel av-vide"><p role="status">Chargement des avis…</p></section>';
  if (!publics.count) return '<section class="panel av-vide">' + etoiles(0) + '<h2>Pas encore d’avis</h2><p>Sois le premier à donner le tien : il aidera les autres élèves, et il aide Fabien à améliorer MathEvo.</p></section>';
  return '<section class="panel av-bilan"><div class="av-note"><b data-no-i18n>' + publics.average.toLocaleString(langue(), { minimumFractionDigits: 1 }) + '</b>' + etoiles(publics.average) + '<small>' + publics.count + ' avis</small></div><ul>' +
    barres(publics.split).map(b => '<li><span data-no-i18n>' + b.n + ' ★</span><i><u style="width:' + b.part + '%"></u></i><em data-no-i18n>' + b.combien + '</em></li>').join("") + '</ul></section>';
}
const ETATS = { pending: "Ton avis est en cours de relecture. Il sera publié ensuite.", published: "Ton avis est publié. Merci !", refused: "Ton avis n’a pas été publié. Tu peux le modifier." };
function monAvis() {
  const c = compte(); if (panne || !publics || proprio) return "";
  if (!c.userId && c.verification === "attente") return "";
  if (!c.userId) return '<section class="panel av-mien"><h2>Donne ton avis</h2><p>' + (c.verification === "echec" ? "Ton compte est injoignable pour le moment. Réessaie dans un instant." : "Il faut un compte MathEvo gratuit : c’est ce qui garantit un seul avis par personne.") + '</p>' + (c.verification === "echec" ? "" : '<button type="button" class="btn primary" data-av="connexion">Se connecter</button>') + '</section>';
  if (panneMien) return '<section class="panel av-mien"><h2>Ton avis</h2><p>Impossible de charger ton avis.</p><button type="button" class="btn ghost" data-av="recharge">Réessayer</button></section>';
  if (mien === undefined) return "";
  if (mien && !edition) return '<section class="panel av-mien"><h2>Ton avis</h2><p class="av-etat ' + mien.status + '">' + ETATS[mien.status] + '</p>' + (mien.status === "refused" && mien.reason ? '<p><span>Motif</span> : <span>' + esc(mien.reason) + '</span></p>' : "") + carte(mien) +
    '<div class="tq-suite"><button type="button" class="btn secondary" data-av="modifie">Modifier</button><button type="button" class="btn ghost" data-av="retire">Retirer mon avis</button></div><p class="av-dit" role="status"></p></section>';
  const b = brouillon || (brouillon = { rating: mien?.rating || noteVoulue, message: mien?.message || "", firstName: mien?.firstName || "" });
  return '<section class="panel av-mien"><h2>' + (mien ? "Modifier ton avis" : "Donne ton avis") + '</h2><form id="avForm" novalidate><fieldset class="av-choix"><legend>Ta note</legend><div>' +
    [1, 2, 3, 4, 5].map(n => '<label title="' + NOMS[n] + '"><input type="radio" name="avNote" value="' + n + '"' + (b.rating === n ? " checked" : "") + ' aria-label="' + n + ' sur 5"><span aria-hidden="true">' + icon("etoile") + '</span></label>').join("") + '</div><output>' + NOMS[b.rating] + '</output></fieldset>' +
    '<label for="avTexte">Ton avis (facultatif)</label><textarea id="avTexte" rows="4" maxlength="' + MAX + '" placeholder="Ce qui t’aide, ce qui te manque…">' + esc(b.message) + '</textarea>' +
    '<label for="avNom">Ton prénom (facultatif)</label><input id="avNom" type="text" maxlength="20" autocomplete="off" placeholder="Élève" value="' + esc(b.firstName) + '">' +
    '<p class="subtle">Ton avis sera visible par tout le monde. N’écris ni ton nom de famille, ni ton lycée.</p>' +
    '<div class="tq-suite"><button type="submit" class="btn primary">Envoyer mon avis</button>' + (mien ? '<button type="button" class="btn ghost" data-av="annule">Annuler</button>' : "") + '</div><p class="av-dit" role="status"></p></form></section>';
}
function atelier() {
  if (!proprio || panne) return "";
  const l = relecture || [], attente = l.filter(r => r.status === "pending"), faits = l.filter(r => r.status !== "pending");
  const outils = r => '<div class="av-decide" data-id="' + esc(r.id) + '" data-version="' + esc(r.version) + '"><textarea rows="2" maxlength="' + MAX + '" placeholder="Répondre (facultatif, visible par tous)" aria-label="Ta réponse">' + esc(r.reply) + '</textarea><div class="tq-suite"><button type="button" class="btn primary" data-av="publie">' + (r.status === "published" ? "Enregistrer la réponse" : "Publier") + '</button>' +
    '<select aria-label="Motif de refus"><option value="">Refuser : choisis un motif</option>' + Object.entries(motifs).map(([k, v]) => '<option value="' + k + '">' + esc(v) + '</option>').join("") + '</select><button type="button" class="btn ghost" data-av="refuse">Refuser</button></div></div>';
  return '<section class="panel av-relecture"><h2>Avis à relire</h2><p>Une mauvaise note n’est pas un motif de refus : publie-la et réponds. Écarter les avis négatifs est une pratique trompeuse, interdite par la loi.</p><p class="av-dit" role="status"></p>' +
    (relecture === undefined ? "<p>Chargement des avis…</p>" : attente.length ? attente.map(r => carte({ ...r, reply: "" }, outils(r))).join("") : "<p>Rien à relire pour le moment.</p>") +
    (faits.length ? '<details><summary>Avis déjà traités</summary>' + faits.map(r => carte({ ...r, reply: "" }, '<p class="av-etat ' + r.status + '">' + (r.status === "published" ? "Publié" : "Refusé") + '</p>' + outils(r))).join("") + '</details>' : "") + '</section>';
}
const liste = () => panne || !publics?.count ? "" : '<section class="av-liste"><h2>Les avis des élèves</h2>' + publics.reviews.map(r => carte(r)).join("") + (publics.count > publics.reviews.length ? '<p class="subtle">Seuls les plus récents sont affichés.</p>' : "") + '</section>';
const regles = '<details class="av-regles"><summary>Comment ces avis sont gérés</summary><ul><li>Un seul avis par compte MathEvo. Avoir un compte est vérifié, être abonné ne l’est pas.</li><li>Fabien relit chaque avis avant de le publier. Une mauvaise note n’est jamais une raison de refus : seuls les insultes, les informations personnelles, la publicité et le hors-sujet sont refusés, et l’élève voit le motif.</li><li>Les avis sont classés du plus récent au plus ancien, avec la date de leur dernière modification. La note est la moyenne des avis publiés.</li><li>Personne ne reçoit d’avantage pour laisser un avis. Tu peux modifier ou retirer le tien quand tu veux.</li></ul></details>';

const pose = (id, html) => { const n = doc.getElementById(id); if (n && n.dataset.html !== html) { n.dataset.html = html; n.innerHTML = html; } };
function dessine() {
  const hote = doc.getElementById("avisRoot"); if (!hote) return;
  if (!doc.getElementById("avTete")) hote.innerHTML = (DEMO ? '<p class="av-demo" data-no-i18n>Démonstration locale : ces avis sont fictifs et n’existent pas sur le site.</p>' : "") + '<div class="av-page"><div id="avTete"></div><div id="avMien"></div><div id="avAtelier"></div><div id="avListe"></div>' + regles + '</div>';
  pose("avTete", tete()); pose("avMien", monAvis()); pose("avAtelier", atelier()); pose("avListe", liste());
}
const dit = (ou, texte, genre = "") => { const p = $(ou + " .av-dit"); if (p) { p.textContent = texte; p.className = "av-dit " + genre; } };

/* ---------- Chargement et actions ---------- */
async function charge() {
  panne = ""; panneMien = false;
  try { publics = await lisPublics(); } catch (error) { panne = error.bientot ? "bientot" : "echec"; }
  dessine(); if (!panne) await chargeCompte();
}
async function chargeCompte() {
  const id = compte().userId || "";
  if (id !== pour) { pour = id; mien = relecture = undefined; proprio = false; edition = false; brouillon = null; }
  if (id) try {
    const r = await appel("mien"); if (pour !== id) return; mien = r.review; proprio = r.owner === true;
    if (proprio) { const l = await appel("relecture"); if (pour !== id) return; relecture = l.reviews; motifs = l.reasons; }
    panneMien = false;
  } catch (error) { if (proprio) { relecture = []; dessine(); dit("#avAtelier", error.message, "erreur"); return; } panneMien = true; }
  dessine();
}
async function agit(ou, f) {
  if (travail) return; travail = true;
  try { await f(); } catch (error) { dit(ou, error instanceof TypeError ? "Vérifie ta connexion à internet, puis réessaie." : error.message, "erreur"); } finally { travail = false; }
}
const decide = (bouton, status) => agit("#avAtelier", async () => {
  const z = bouton.closest(".av-decide"), reason = z.querySelector("select").value;
  if (status === "refused" && !reason) { dit("#avAtelier", "Choisis un motif de refus.", "erreur"); return; }
  await appel("decide", { id: z.dataset.id, version: z.dataset.version, status, reason, reply: z.querySelector("textarea").value });
  await charge(); dit("#avAtelier", status === "refused" ? "Avis refusé." : "Avis publié.", "ok");
});
const ACTIONS = {
  recharge: () => charge(),
  connexion: () => root.Maths2Account?.ouvre?.(),
  modifie: () => { edition = true; brouillon = null; dessine(); $("#avTexte")?.focus(); },
  annule: () => { edition = false; brouillon = null; dessine(); },
  retire: () => { if (root.confirm(tr("Retirer ton avis ? Il sera effacé."))) agit("#avMien", async () => { await appel("retire"); mien = null; edition = false; brouillon = null; await charge(); }); },
  publie: b => decide(b, "published"),
  refuse: b => decide(b, "refused")
};
doc.addEventListener("click", event => { const b = event.target.closest?.("#avisRoot [data-av]"); if (b) ACTIONS[b.dataset.av]?.(b); });
// Ce qui est tapé reste, même si la page se redessine (compte confirmé après coup, langue changée).
doc.addEventListener("input", event => {
  if (!event.target.closest?.("#avForm") || !brouillon) return;
  if (event.target.name === "avNote") { brouillon.rating = Number(event.target.value); $(".av-choix output").textContent = NOMS[brouillon.rating]; }
  else brouillon[event.target.id === "avNom" ? "firstName" : "message"] = event.target.value;
});
doc.addEventListener("submit", event => {
  if (event.target.id !== "avForm") return;
  event.preventDefault();
  if (!brouillon.rating) { dit("#avMien", "Choisis une note de 1 à 5 étoiles.", "erreur"); return; }
  agit("#avMien", async () => { mien = (await appel("envoie", brouillon)).review; retiens({ fini: true }); edition = false; brouillon = null; await charge(); });
});
/* ---------- Invitation sur l'accueil ---------- */
const CLE = "mathevo_avis_v1";
const memo = () => { try { return JSON.parse(root.localStorage.getItem(CLE)) || {}; } catch (error) { return {}; } };
const retiens = m => { try { root.localStorage.setItem(CLE, JSON.stringify(m)); } catch (error) { /* stockage indisponible : la question pourra revenir */ } };
let invitable = null; // une seule vérification par visite : service ouvert, et pas encore d'avis de cet élève
async function verifieInvitation() {
  await lisPublics();
  if (!compte().userId) return true;
  const r = await appel("mien");
  if (r.owner) return false; // on ne demande pas au créateur de noter son application
  if (r.review) { retiens({ fini: true }); return false; }
  return true;
}
api.invite = async hote => {
  if (!hote || hote.firstChild || !DEMO && !peutInviter({ jours: root.MathEvoApp?.training().days, memo: memo() })) return;
  invitable = invitable || verifieInvitation().catch(() => false);
  if (!await invitable || !hote.isConnected || hote.firstChild) return;
  hote.innerHTML = '<section class="panel av-invite" aria-labelledby="avInvite"><div><h2 id="avInvite">Que penses-tu de MathEvo ?</h2><p>Touche une étoile. Ton avis aide les autres élèves, et il aide Fabien à améliorer l’application.</p></div><div class="av-touche">' +
    [1, 2, 3, 4, 5].map(n => '<button type="button" data-note="' + n + '" title="' + NOMS[n] + '" aria-label="' + n + ' sur 5">' + icon("etoile") + '</button>').join("") + '</div><div class="av-choisir"><button type="button" class="text-btn" data-plus="tard">Plus tard</button><button type="button" class="text-btn" data-plus="fini">Ne plus me le demander</button></div></section>';
  hote.onclick = event => {
    const b = event.target.closest("[data-note],[data-plus]"); if (!b) return;
    // Une étoile touchée sans aller au bout ne relance pas l'élève dès le lendemain.
    retiens(b.dataset.plus === "fini" ? { fini: true } : { tard: Date.now(), fois: (memo().fois || 0) + 1 });
    invitable = Promise.resolve(false); hote.innerHTML = "";
    if (b.dataset.note) { noteVoulue = Number(b.dataset.note); brouillon = null; root.MathEvoNav.go("avis"); }
  };
};
const ouverte = () => !!doc.getElementById("view-avis")?.classList.contains("active");
doc.addEventListener("maths2:subscription-updated", () => { if (ouverte() && publics) chargeCompte(); });
api.show = () => { dessine(); charge(); };
if (ouverte()) api.show(); // page ouverte directement par son adresse, avant l'arrivée de ce fichier

/* ---------- Démonstration locale ---------- */
let faux = null;
async function demo(action, corps = {}) {
  const hier = n => new Date(Date.now() - n * 864e5).toISOString();
  faux = faux || [{ id: "1", rating: 5, message: "Avis fictif : les corrections étape par étape m’aident beaucoup.", firstName: "Exemple", date: hier(2), status: "published", reply: "" }, { id: "2", rating: 3, message: "Avis fictif : bien, mais j’aimerais plus de sujets.", firstName: "", date: hier(5), status: "published", reply: "Réponse fictive : d’autres sujets arrivent." }, { id: "3", rating: 2, message: "Avis fictif : en attente de relecture.", firstName: "Exemple", date: hier(0), status: "pending", reply: "" }];
  const moi = () => faux.find(r => r.id === "moi") || null, vus = () => faux.filter(r => r.status === "published");
  if (action === "publics") { const l = vus(); return { count: l.length, average: l.length ? Math.round(10 * l.reduce((n, r) => n + r.rating, 0) / l.length) / 10 : null, split: [1, 2, 3, 4, 5].map(n => l.filter(r => r.rating === n).length), reviews: l }; }
  if (action === "envoie") { faux = faux.filter(r => r.id !== "moi"); faux.unshift({ ...corps, id: "moi", date: hier(0), status: "pending", reply: "" }); }
  if (action === "retire") faux = faux.filter(r => r.id !== "moi");
  if (action === "decide") Object.assign(faux.find(r => r.id === corps.id), { status: corps.status, reply: corps.reply });
  return { review: moi(), owner: DEMO === "fabien", reviews: faux.map(r => ({ ...r, version: r.date })), reasons: { insulte: "Propos insultants ou haineux", perso: "Information personnelle", horssujet: "Sans rapport avec MathEvo", pub: "Publicité ou lien" } };
}
})(typeof globalThis !== "undefined" ? globalThis : this);
