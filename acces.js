/* Ce que Premium ajoute aux contrôles blancs, aux sujets complets et à l'impression. Trois états :
   « ouvert » : abonné, ou version App Store (rien n'y est vendu, donc rien n'y est limité) ;
   « offert » : la vente est fermée, personne ne peut s'abonner, alors tout reste ouvert à tous ;
   « limite » : version gratuite, une fois la vente ouverte (salesEnabled) ou si premiumOffert vaut false dans config.js.
   Deux services échappent à cette offre et demandent toujours leur abonnement : le jeu DÉRIVE (Premium) et le suivi des parents (Coach).
   « etatDe », « lundi », « restants », « dernierAcces » et « droitDe » sont des fonctions pures, vérifiées par tests/acces.test.cjs. */
(function (root) {
"use strict";
const PAR_SEMAINE = 1, COMPTES = ["controle", "devoir"]; // l'interro éclair n'est jamais limitée
const etatDe = ({ premium, boutique, vente, offert }) => premium || boutique ? "ouvert" : vente || offert === false ? "limite" : "offert";
/* Lundi de la semaine d'un instant, à minuit, heure locale. */
const lundi = (t = Date.now()) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7).getTime(); };
/* Contrôles et devoirs encore possibles cette semaine en version gratuite. Une copie compte quand elle est rendue. */
const restants = (controles, now = Date.now()) => Math.max(0, PAR_SEMAINE - (Array.isArray(controles) ? controles : []).filter(c => c && COMPTES.includes(c.f) && Number.isFinite(c.t) && lundi(c.t) === lundi(now)).length);

/* ---------- Services réservés quoi qu'il arrive ---------- */
const P = root.MathEvoPlans || (typeof require !== "undefined" ? require("./plans.js") : null);
const RESERVES = { derive: "premium", suivi: "coach" };
/* Dernier accès confirmé par le serveur (gardé par account.js), valable quelques jours : une panne ou une coupure d'internet ne ferme
   pas la porte à un abonné. Il ne vaut que pour le compte encore connecté sur cet appareil. Le jeu applique la même règle (derive/). */
const GARDE_JOURS = 7;
const dernierAcces = (compte, garde, now = Date.now()) => compte && garde && garde.userId === compte && Number.isFinite(garde.at) && Math.abs(now - garde.at) < GARDE_JOURS * 864e5 && garde.subscription?.active === true ? garde.subscription.tier || "premium" : null;
/* Ce compte a-t-il le palier demandé ? « oui », « non », « visiteur », « attente » (réponse pas encore arrivée) ou « echec » (service muet).
   Seuls « non » et « visiteur » sont des certitudes : dans le doute, on ne dit jamais à un abonné qu'il lui faut un abonnement. */
const droitDe = ({ verification, palier, garde }, min) => palier && P.atLeast(palier, min) ? "oui" : verification === "confirme" ? "non" : verification === "visiteur" ? "visiteur" : garde && P.atLeast(garde, min) ? "oui" : verification === "echec" ? "echec" : "attente";

const api = { PAR_SEMAINE, COMPTES, RESERVES, GARDE_JOURS, etatDe, lundi, restants, dernierAcces, droitDe };
root.MathEvoAcces = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const icon = root.MathEvoIcon, boutique = root.MATHEVO_STORE_BUILD === true;
// Sur l'ordinateur de développement, app.html?essai=gratuit montre la version gratuite telle qu'elle sera une fois la vente ouverte.
const ESSAI = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(root.location.hostname) && new URLSearchParams(root.location.search).get("essai") === "gratuit";
const etat = () => {
  const c = root.MATHS2_CONFIG || {};
  return etatDe({ premium: root.Maths2Account?.isPremium === true, boutique, vente: ESSAI || c.salesEnabled !== false, offert: c.premiumOffert });
};
// La règle générale, quel que soit le compte de celui qui regarde : pour la page Abonnements.
const offertATous = () => { const c = root.MATHS2_CONFIG || {}; return !boutique && etatDe({ vente: ESSAI || c.salesEnabled !== false, offert: c.premiumOffert }) === "offert"; };
/* quoi : « controle » (avec son format), « sujet » ou « impression ». */
const permet = (quoi, format) => etat() !== "limite" || (quoi === "controle" && (!COMPTES.includes(format) || restants(root.MathEvoApp.training().controles) > 0));

const FENETRES = {
  controle: ["Ton contrôle de la semaine est fait", "La version gratuite en donne un par semaine, contrôle ou devoir surveillé : le prochain t’attend lundi. Avec Premium, tu en fais autant que tu veux."],
  sujet: ["Ce sujet est réservé à Premium", "Premium ouvre tous les sujets complets, avec leur corrigé et leur barème. Les autres sujets de cette page restent gratuits."],
  impression: ["L’impression est réservée à Premium", "Avec Premium, tu imprimes tes fiches, tes contrôles et tes sujets avec leur corrigé, ou tu les enregistres en PDF."]
};
/* Explique la limite et ce qu'on peut faire à la place : autre = { nom, va }. */
function propose(quoi, autre) {
  const [titre, texte] = FENETRES[quoi];
  const { box, ferme } = root.MathEvoDefis.fenetre('<span class="ac-marque">Premium</span><h2>' + titre + '</h2><p>' + texte + '</p><div class="tq-suite"><button type="button" class="btn primary" data-voir>Voir Premium</button>' + (autre ? '<button type="button" class="btn ghost" data-autre>' + autre.nom + '</button>' : "") + '</div>', titre);
  box.classList.add("ac-fenetre");
  box.querySelector("[data-voir]").onclick = () => { ferme(); root.Maths2Account?.openOffers ? root.Maths2Account.openOffers() : root.MathEvoNav.go("premium"); };
  if (autre) box.querySelector("[data-autre]").onclick = () => { ferme(); autre.va(); };
}
/* Étiquette d'un contenu Premium : rien pour un abonné. */
const marque = () => { const e = etat(); return e === "ouvert" ? "" : '<span class="ac-marque">' + (e === "offert" ? "Premium, offert en ce moment" : "Premium") + '</span>'; };
/* Petit cadenas des boutons d'impression : affiché par atelier.css, seulement en version gratuite limitée. */
const cadenas = () => boutique ? "" : '<span class="ac-cadenas">' + icon("cadenas") + '<span class="sr">Premium</span></span>';
/* Sous le choix du format : ce que l'élève a le droit de faire cette semaine. */
function phrase() {
  const e = etat(); if (e === "ouvert") return "";
  return '<p class="ac-phrase">' + icon("etoile") + '<span>' + (e === "offert" ? "Contrôles et devoirs sans limite : une fonction Premium, offerte à tous en ce moment."
    : restants(root.MathEvoApp.training().controles) ? "Version gratuite : un contrôle ou un devoir par semaine, et des interros éclair sans limite."
    : "Ton contrôle de la semaine est fait, le prochain t’attend lundi. Les interros éclair restent sans limite.") + '</span></p>';
}

/* ---------- DÉRIVE et le suivi des parents ---------- */
const json = cle => { try { return JSON.parse(root.localStorage.getItem(cle) || "null"); } catch (error) { return null; } };
// Compte connecté sur cet appareil : la session de Supabase reste enregistrée même hors ligne.
const compteGarde = () => { try { const cle = Object.keys(root.localStorage).find(k => /^sb-.+-auth-token$/.test(k)); return cle ? json(cle)?.user?.id || "" : ""; } catch (error) { return ""; } };
const DEMO_COACH = new URLSearchParams(root.location.search).get("coachDemo") === "1";
function droit(min) {
  if (boutique) return "non";
  if (DEMO_COACH && min === "coach") return "oui"; // tout y est simulé, rien n'est envoyé
  const a = root.Maths2Account;
  return droitDe({ verification: a?.verification || "attente", palier: a?.tier, garde: dernierAcces(compteGarde(), json("mathevo_sub_cache_v1")) }, min);
}
const SERVICES = {
  derive: {
    palier: "premium", nom: "MathEvo Premium", titre: "DÉRIVE demande l’abonnement MathEvo Premium",
    texte: "Surfe la courbe d’une fonction, vole sur des vecteurs, traverse la 4e dimension : 165 niveaux où chaque geste est une idée de maths.",
    image: "assets/derive.jpg?v=1", va: () => { root.location.href = "derive/"; }
  },
  suivi: {
    palier: "coach", nom: "MathEvo Coach", titre: "Le suivi parents demande MathEvo Coach",
    texte: "Tes parents ont leur propre petite application : en dix secondes, ils voient si tu travailles et où tu bloques, sans accès à ton compte. Tu choisis de partager, et tu coupes quand tu veux.",
    exemple: ["Voir un exemple", "parents/?demo=1"], va: () => root.MathEvoNav.go("suivi")
  }
};
let voulu = "", fermeVoulu = null;
/* Après la connexion, on arrive là où l'élève voulait aller. S'il ferme la fenêtre de compte sans se connecter, on n'y pense plus. */
function attendConnexion(id) {
  voulu = id;
  const modal = doc.getElementById("accountModal"); if (!modal) return;
  new MutationObserver((_, garde) => { if (!modal.hidden) return; garde.disconnect(); if (voulu === id && droit(SERVICES[id].palier) === "visiteur") voulu = ""; }).observe(modal, { attributes: true, attributeFilter: ["hidden"] });
}
/* Un clic sur un service réservé. Tant que la réponse n'est pas arrivée, on le dit, et la suite se fait toute seule. */
function demande(id) {
  const s = SERVICES[id]; if (!s || boutique) return;
  fermeVoulu?.(); voulu = "";
  if (doc.body.classList.contains("sidebar-open")) doc.getElementById("sidebarBackdrop")?.click();
  const d = droit(s.palier);
  if (d === "oui") { s.va(); return; }
  const bientot = (root.MATHS2_CONFIG || {}).salesEnabled === false, F = root.MathEvoDefis.fenetre;
  const marque = '<span class="ac-marque">' + s.nom + '</span>', tete = s.image && (d === "non" || d === "visiteur") ? '<img class="ac-image" src="' + s.image + '" width="960" height="420" alt="">' : "";
  const corps = d === "attente" ? marque + '<h2>Un instant…</h2><p role="status">Je vérifie ton abonnement.</p><div class="ac-attente" aria-hidden="true"><i></i></div>'
    : d === "echec" ? marque + '<h2>Impossible de vérifier ton abonnement</h2><p>' + (root.navigator.onLine === false ? "Tu es hors ligne. Reconnecte-toi à internet, puis réessaie." : "Le service ne répond pas pour le moment. Ce n’est pas ton compte : réessaie dans un instant.") + '</p><div class="tq-suite"><button type="button" class="btn primary" data-encore data-focus>Réessayer</button></div>'
    : tete + marque + '<h2>' + s.titre + '</h2><p>' + s.texte + '</p>' + (bientot ? '<p class="ac-bientot">Les abonnements ne sont pas encore ouverts : c’est pour bientôt.</p>' : "") +
      '<div class="tq-suite"><button type="button" class="btn primary" data-voir data-focus>Voir ' + s.nom + '</button>' + (s.exemple ? '<a class="btn ghost" href="' + s.exemple[1] + '" target="_blank" rel="noopener">' + s.exemple[0] + '</a>' : "") + '</div>' +
      (d === "visiteur" ? '<p class="ac-connexion">Déjà abonné ? <button type="button" class="text-btn" data-connexion>Se connecter</button></p>' : "");
  const { box, ferme } = F(corps, s.titre, () => { if (fermeVoulu === ferme) { fermeVoulu = null; if (d === "attente" || d === "echec") voulu = ""; } });
  fermeVoulu = ferme; box.classList.add("ac-fenetre"); box.dataset.droit = d;
  if (d === "attente") {
    voulu = id;
    // Sans réponse au bout de dix secondes, on le dit au lieu de faire patienter pour rien.
    setTimeout(() => { if (voulu === id && box.isConnected && droit(s.palier) === "attente") { const p = box.querySelector("[role=status]"); if (p) p.textContent = "Le service met du temps à répondre. Laisse cette fenêtre ouverte, ou réessaie plus tard."; } }, 10000);
  }
  const clic = (sel, f) => { const b = box.querySelector(sel); if (b) b.onclick = f; };
  clic("[data-encore]", () => { ferme(); root.Maths2Account?.verifie?.(); setTimeout(() => demande(id), 60); });
  clic("[data-voir]", () => { ferme(); if (bientot || !root.Maths2Account?.openOffers) root.MathEvoNav.go("premium"); else root.Maths2Account.openOffers(); root.MathEvoPremiumPreview?.focus(s.palier); });
  clic("[data-connexion]", () => { ferme(); root.Maths2Account?.ouvre?.(); attendConnexion(id); });
}
/* Le menu suit : un cadenas doré sur ce qui demande un abonnement, rien tant qu'on ne sait pas. */
function suitReserves() {
  if (boutique) return;
  for (const [id, s] of Object.entries(SERVICES)) { const d = droit(s.palier); doc.documentElement.dataset[id] = d === "visiteur" ? "non" : d; }
  if (!voulu) return;
  const id = voulu, d = droit(SERVICES[id].palier); if (d === "attente") return;
  const modal = doc.getElementById("accountModal");
  if (modal && !modal.hidden) { if (d === "visiteur" || d === "echec") return; modal.hidden = true; } // toujours en train de se connecter
  demande(id);
}
doc.addEventListener("click", event => {
  const b = event.target.closest?.("[data-reserve]"); if (!b) return;
  event.preventDefault(); event.stopImmediatePropagation(); demande(b.dataset.reserve);
}, true);
// Arrivée depuis le jeu verrouillé (« Se connecter ») : on y retourne dès que l'abonnement est confirmé.
if (new URLSearchParams(root.location.search).get("jeu") === "derive") {
  attendConnexion("derive");
  try { const u = new URL(root.location.href); u.searchParams.delete("jeu"); root.history.replaceState(root.history.state, "", u.pathname + u.search + u.hash); } catch (error) { /* adresse inchangée */ }
}

/* L'abonnement est confirmé après l'ouverture de l'application : ce qui est affiché suit, sans toucher à une copie en cours. */
let connu = "";
function suit() {
  suitReserves();
  const e = etat(); if (e === connu) return;
  const premiere = !connu; connu = e; doc.documentElement.dataset.acces = e;
  if (premiere) return;
  const page = doc.getElementById("view-controles"); if (page?.classList.contains("active") && !page.dataset.mode) root.MathEvoControles.show();
  root.MathEvoSujetsBlancs?.render();
}
suit();
doc.addEventListener("maths2:subscription-updated", suit);

Object.assign(api, { etat, offertATous, permet, propose, marque, cadenas, phrase, droit, demande });
})(typeof globalThis !== "undefined" ? globalThis : this);
