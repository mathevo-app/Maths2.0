/* Carnet d'erreurs : chaque question manquée est gardée, puis revient le lendemain, trois jours et une semaine après.
   D'abord la même question, ensuite des jumelles (mêmes compétences, autres nombres). Trois réussites et elle sort du carnet.
   Fonctions pures sur state.training ; vérifiées par tests/controles.test.cjs. */
(function (root) {
"use strict";
const DELAIS = [1, 3, 7], MAX = 120, PAR_COMPETENCE = 3;
// Numéro du jour local : une erreur d'hier soir est à reprendre ce matin.
const jour = (t = Date.now()) => { const d = new Date(t); return Math.floor((t - d.getTimezoneOffset() * 60000) / 86400000); };
const carnet = t => t.carnet && typeof t.carnet === "object" && !Array.isArray(t.carnet) ? t.carnet : (t.carnet = {});
const court = v => String(v ?? "").slice(0, 100);

/* Enregistre une réponse. « reprise » est la clé de l'erreur quand la question vient du carnet. */
function note(t, { id, seed, d, reponse, ok, reprise }, now = Date.now()) {
  const c = carnet(t);
  if (reprise) {
    const e = c[reprise]; if (!e) return;
    if (!ok) Object.assign(e, { p: 0, j: jour(now) + DELAIS[0], n: (e.n || 1) + 1, s: seed, d, r: court(reponse) });
    else if (e.p + 1 >= DELAIS.length) { delete c[reprise]; t.corrigees = (Number(t.corrigees) || 0) + 1; }
    else { e.p++; e.j = jour(now) + DELAIS[e.p]; }
    return;
  }
  if (ok || !id || !seed) return;
  c[id + ":" + seed] = { id, s: seed, d: d || 1, r: court(reponse), t: now, j: jour(now) + DELAIS[0], p: 0, n: 1 };
  // Au plus trois questions par compétence : les plus anciennes laissent la place.
  const memes = Object.entries(c).filter(([, e]) => e.id === id).sort((a, b) => a[1].t - b[1].t);
  while (memes.length > PAR_COMPETENCE) delete c[memes.shift()[0]];
  const tout = Object.entries(c).sort((a, b) => a[1].t - b[1].t);
  while (tout.length > MAX) delete c[tout.shift()[0]];
}
const valide = e => !!e && typeof e.id === "string" && Number.isFinite(e.s);
// Toutes les erreurs, les plus urgentes d'abord.
const liste = t => Object.entries(carnet(t)).filter(([, e]) => valide(e)).map(([cle, e]) => ({ cle, ...e })).sort((a, b) => (a.j || 0) - (b.j || 0) || a.t - b.t);
const aReprendre = (t, now = Date.now()) => liste(t).filter(e => (e.j || 0) <= jour(now));
const graine = () => 1 + Math.floor(Math.random() * 2 ** 31);
// Première reprise : la même question. Ensuite, une jumelle.
const question = e => ({ id: e.id, seed: e.p ? graine() : e.s, d: e.d || 1, reprise: e.cle });
const quand = (e, now = Date.now()) => { const n = (e.j || 0) - jour(now); return n <= 0 ? "à reprendre" : n === 1 ? "demain" : "dans " + n + " jours"; };

const api = { DELAIS, jour, note, liste, aReprendre, question, quand };
root.MathEvoCarnet = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
