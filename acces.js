/* Ce que Premium ajoute aux contrôles blancs, aux sujets complets et à l'impression. Trois états :
   « ouvert » : abonné, ou version App Store (rien n'y est vendu, donc rien n'y est limité) ;
   « offert » : la vente est fermée, personne ne peut s'abonner, alors tout reste ouvert à tous ;
   « limite » : version gratuite, une fois la vente ouverte (salesEnabled) ou si premiumOffert vaut false dans config.js.
   « etatDe », « lundi » et « restants » sont des fonctions pures, vérifiées par tests/acces.test.cjs. */
(function (root) {
"use strict";
const PAR_SEMAINE = 1, COMPTES = ["controle", "devoir"]; // l'interro éclair n'est jamais limitée
const etatDe = ({ premium, boutique, vente, offert }) => premium || boutique ? "ouvert" : vente || offert === false ? "limite" : "offert";
/* Lundi de la semaine d'un instant, à minuit, heure locale. */
const lundi = (t = Date.now()) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7).getTime(); };
/* Contrôles et devoirs encore possibles cette semaine en version gratuite. Une copie compte quand elle est rendue. */
const restants = (controles, now = Date.now()) => Math.max(0, PAR_SEMAINE - (Array.isArray(controles) ? controles : []).filter(c => c && COMPTES.includes(c.f) && Number.isFinite(c.t) && lundi(c.t) === lundi(now)).length);

const api = { PAR_SEMAINE, COMPTES, etatDe, lundi, restants };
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

/* L'abonnement est confirmé après l'ouverture de l'application : ce qui est affiché suit, sans toucher à une copie en cours. */
let connu = "";
function suit() {
  const e = etat(); if (e === connu) return;
  const premiere = !connu; connu = e; doc.documentElement.dataset.acces = e;
  if (premiere) return;
  const page = doc.getElementById("view-controles"); if (page?.classList.contains("active") && !page.dataset.mode) root.MathEvoControles.show();
  root.MathEvoSujetsBlancs?.render();
}
suit();
doc.addEventListener("maths2:subscription-updated", suit);

Object.assign(api, { etat, offertATous, permet, propose, marque, cadenas, phrase });
})(typeof globalThis !== "undefined" ? globalThis : this);
