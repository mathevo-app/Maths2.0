/* Défis entre amis : un lien contient les questions exactes (compétence, difficulté, graine) et le score à battre.
   Rien ne passe par un serveur ; le prénom n'est dans le lien que si l'élève signe son défi.
   « code » et « lit » sont des fonctions pures, vérifiées par tests/controles.test.cjs. */
(function (root) {
"use strict";
const E = root.MathEvoEntrainement || (typeof require !== "undefined" ? require("./entrainement.js") : null);
const SITE = "https://mathevo.mathevoapp.workers.dev/app", MAX = 20;
// Quatre caractères désignent une compétence (unicité vérifiée par les tests).
const cle = id => { let h = 2166136261; for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0; return (h % 1679616).toString(36).padStart(4, "0"); };
const entier = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
function code({ items, niveau, juste, secondes, nom }) {
  return ["1", E.LEVELS.indexOf(niveau) + 1, entier(juste, MAX), entier(secondes, 86399).toString(36), items.slice(0, MAX).map(x => cle(x.id) + x.d + Number(x.seed).toString(36)).join("."), encodeURIComponent(String(nom || "").replace(/[<>"&~]/g, "").trim().slice(0, 24))].join("~");
}
/* Rend { items, niveau, juste, secondes, nom }, ou null si le lien est abîmé. */
function lit(texte) {
  const p = String(texte || "").split("~"); if (p[0] !== "1" || p.length < 5) return null;
  const parCle = new Map(E.skills.map(s => [cle(s.id), s.id]));
  const items = p[4].split(".").slice(0, MAX).map(m => { const id = parCle.get(m.slice(0, 4)), d = Number(m[4]), seed = parseInt(m.slice(5), 36); return id && d >= 1 && d <= 3 && Number.isInteger(seed) && seed > 0 && seed < 2 ** 32 ? { id, d, seed } : null; });
  if (!items.length || items.includes(null)) return null;
  let nom = ""; try { nom = decodeURIComponent(p[5] || "").replace(/[<>"&~]/g, "").trim().slice(0, 24); } catch (error) { /* prénom illisible : on s'en passe */ }
  return { items, niveau: E.LEVELS[Number(p[1]) - 1] || "", juste: Math.min(items.length, entier(p[2], MAX)), secondes: entier(parseInt(p[3], 36), 86399), nom };
}
const duree = s => s < 60 ? s + " s" : Math.floor(s / 60) + " min" + (s % 60 ? " " + String(s % 60).padStart(2, "0") + " s" : "");

const api = { cle, code, lit, duree };
root.MathEvoDefis = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), icon = root.MathEvoIcon;
const adresse = () => /^https?:$/.test(root.location.protocol) && root.MATHEVO_STORE_BUILD !== true ? root.location.origin + root.location.pathname : SITE;
const prenom = () => { try { return String(JSON.parse(root.localStorage.getItem("maths2_profile_v1") || "{}").firstName || "").trim().slice(0, 24); } catch (error) { return ""; } };

/* Petite fenêtre, fermée par Échap, par la croix ou en touchant le fond. */
function fenetre(html, etiquette, apres) {
  const avant = doc.activeElement, box = doc.createElement("div");
  box.className = "at-voile"; box.innerHTML = '<div class="at-fenetre" role="dialog" aria-modal="true" aria-label="' + esc(etiquette) + '"><button type="button" class="at-fermer" aria-label="Fermer">×</button>' + html + '</div>';
  const ferme = () => { doc.removeEventListener("keydown", touche); box.remove(); apres?.(); avant?.focus?.({ preventScroll: true }); };
  const touche = event => {
    if (event.key === "Escape") { event.stopPropagation(); ferme(); }   // Tab : voir « gardeClavier » dans app.js
  };
  box.addEventListener("pointerdown", event => { if (event.target === box) ferme(); });
  box.querySelector(".at-fermer").onclick = ferme; doc.addEventListener("keydown", touche); doc.body.append(box);
  (box.querySelector("[data-focus]") || box.querySelector(".at-fermer")).focus({ preventScroll: true });
  return { box, ferme };
}

/* ---------- Envoyer un défi ---------- */
function partage({ items, niveau, juste, secondes }) {
  const n = items.length;
  const { box, ferme } = fenetre('<h2>Défie un ami</h2><p>Il aura exactement les mêmes ' + n + ' questions que toi.</p><p class="df-score"><small>À battre</small><b>' + juste + "/" + n + '</b><span>en ' + duree(secondes) + '</span></p>' +
    '<label class="df-nom">Signe ton défi (facultatif)<input type="text" maxlength="24" autocomplete="off" value="' + esc(prenom()) + '" placeholder="Ton prénom ou un surnom"></label><p class="subtle">Le lien contient les questions, ton score et cette signature. Rien d’autre.</p>' +
    '<div class="tq-suite">' + (root.navigator.share ? '<button type="button" class="btn primary" data-envoyer data-focus>Envoyer le défi</button><button type="button" class="btn ghost" data-copier>Copier le lien</button>' : '<button type="button" class="btn primary" data-copier data-focus>Copier le lien du défi</button>') + '</div><p class="df-etat" role="status"></p>', "Défier un ami");
  const lien = () => adresse() + "?defi=" + code({ items, niveau, juste, secondes, nom: box.querySelector("input").value }), etat = box.querySelector(".df-etat");
  const texte = () => "Je te défie sur MathEvo : " + juste + "/" + n + " en " + duree(secondes) + ". Tu fais mieux ?";
  const copie = async () => {
    const url = lien();
    try { await root.navigator.clipboard.writeText(url); etat.textContent = "Lien copié : colle-le dans un message."; }
    catch (error) { etat.innerHTML = 'Copie ce lien : <input type="text" readonly value="' + esc(url) + '">'; etat.querySelector("input").select(); }
  };
  box.querySelector("[data-copier]").onclick = copie;
  const envoi = box.querySelector("[data-envoyer]");
  if (envoi) envoi.onclick = async () => { try { await root.navigator.share({ title: "Défi MathEvo", text: texte(), url: lien() }); ferme(); } catch (error) { if (error?.name !== "AbortError") copie(); } };
}

/* ---------- Recevoir un défi ---------- */
let recu = null;
const nomDe = d => d.nom || "Un ami";
function lisAdresse() {
  const brut = new URLSearchParams(root.location.search).get("defi"); if (!brut) return null;
  // Le paramètre est retiré de l'adresse : un rechargement ne relance pas le défi.
  try { const u = new URL(root.location.href); u.searchParams.delete("defi"); root.history.replaceState(root.history.state, "", u.pathname + u.search + u.hash); } catch (error) { /* adresse inchangée */ }
  return lit(brut);
}
function accueille(d) {
  const n = d.items.length, sujets = [...new Set(d.items.map(x => E.skills.find(s => s.id === x.id)?.topic))].map(id => (root.TOPICS || []).find(t => t.id === id)?.title).filter(Boolean);
  const { box, ferme } = fenetre('<p class="feuille-titre">Défi</p><h2><span>' + esc(nomDe(d)) + '</span> <span>te défie !</span></h2><p><span>' + n + (n > 1 ? " questions" : " question") + '</span>' + (d.niveau ? " · <span>" + esc(root.MathEvoTraining.nameOf(d.niveau)) + "</span>" : "") + (sujets.length && sujets.length < 3 ? " · " + esc(sujets.join(", ")) : "") + '</p><p class="df-score"><small>À battre</small><b>' + d.juste + "/" + n + '</b><span>en ' + duree(d.secondes) + '</span></p><p class="subtle">Vous avez exactement les mêmes questions. Le chrono démarre quand tu commences.</p><div class="tq-suite"><button type="button" class="btn primary" data-relever data-focus>Relever le défi</button><button type="button" class="btn ghost" data-tard>Plus tard</button></div>', "Défi reçu");
  box.classList.add("at-defi");
  box.querySelector("[data-relever]").onclick = () => { ferme(); root.MathEvoNav.go("training"); root.MathEvoTraining.startDefi(d); };
  box.querySelector("[data-tard]").onclick = ferme;
}
/* Verdict : d'abord le nombre de bonnes réponses, puis le temps. */
const gagne = (juste, secondes, d) => juste > d.juste || (juste === d.juste && secondes < d.secondes) ? 1 : juste === d.juste && secondes === d.secondes ? 0 : -1;

recu = lisAdresse();
Object.assign(api, {
  partage, fenetre, gagne, nomDe,
  // Un défi attend : l'accueil guidé de la première visite passe après (onboarding.js).
  enAttente: () => !!recu,
  ouvre: () => { if (!recu) return false; const d = recu; recu = null; accueille(d); return true; }
});
const demarre = () => setTimeout(() => api.ouvre(), 350);
if (doc.readyState === "complete") demarre(); else root.addEventListener("load", demarre, { once: true });
void icon;
})(typeof globalThis !== "undefined" ? globalThis : this);
