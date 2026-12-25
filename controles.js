/* Contrôles blancs : un sujet tiré au sort dans l'entraînement infini, fait en temps limité sur une copie, noté sur 20 et
   corrigé au stylo rouge. Le même sujet se refait à l'infini avec d'autres nombres (« jumeau »), et s'imprime avec son corrigé.
   Composition et notation : fonctions pures, vérifiées par tests/controles.test.cjs. */
(function (root) {
"use strict";
const E = root.MathEvoEntrainement || (typeof require !== "undefined" ? require("./entrainement.js") : null);
const FORMATS = [
  { id: "eclair", nom: "Interro éclair", questions: 5, minutes: 10, texte: "Pour vérifier un point précis" },
  { id: "controle", nom: "Contrôle", questions: 10, minutes: 30, texte: "Le format le plus courant en classe" },
  { id: "devoir", nom: "Devoir surveillé", questions: 16, minutes: 55, texte: "Une heure de cours, comme le jour J" }
];
const format = id => FORMATS.find(f => f.id === id) || FORMATS[1];

/* ---------- Composition ---------- */
// De plus en plus difficile : 40 % de questions simples, 40 % intermédiaires, 20 % exigeantes.
const difficulte = (i, n) => i < Math.round(n * .4) ? 1 : i < Math.round(n * .8) ? 2 : 3;
// Barème sur « total », par demi-points : une question difficile vaut davantage, et la somme est exacte.
function bareme(ds, total = 20) {
  if (!ds.length) return [];
  const poids = ds.map(d => [1, 1.35, 1.7][d - 1]), somme = poids.reduce((a, b) => a + b, 0), brut = poids.map(p => p / somme * total * 2), pts = brut.map(Math.floor);
  let reste = total * 2 - pts.reduce((a, b) => a + b, 0);
  const ordre = brut.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  for (let k = 0; reste > 0; k++, reste--) pts[ordre[k % ordre.length][1]]++;
  return pts.map(x => x / 2);
}
const graine = () => 1 + Math.floor(Math.random() * 2 ** 31);
/* ids : compétences possibles. Rend la liste des questions { id, seed, d, pts }, rangées par chapitre. */
function compose(ids, n, seed = graine()) {
  const r = E.rng(seed), chapitre = id => E.skills.find(s => s.id === id)?.topic || "", groupes = new Map();
  r.shuffle([...new Set(ids)]).forEach(id => { const t = chapitre(id); if (!groupes.has(t)) groupes.set(t, []); groupes.get(t).push(id); });
  const files = r.shuffle([...groupes.values()]), choisis = [];
  // Un chapitre après l'autre, sans reprendre une compétence tant qu'il en reste d'autres.
  for (let tour = 0; choisis.length < n && files.length; tour++) {
    let pris = false;
    for (const f of files) if (choisis.length < n && f[tour]) { choisis.push(f[tour]); pris = true; }
    if (!pris) tour = -1;
  }
  const items = choisis.map((id, i) => ({ id, d: difficulte(i, choisis.length), seed: 1 + r.int(0, 2 ** 31 - 2) })), pts = bareme(items.map(x => x.d));
  items.forEach((x, i) => { x.pts = pts[i]; });
  const rang = new Map(); items.forEach(x => { const t = chapitre(x.id); if (!rang.has(t)) rang.set(t, rang.size); });
  return items.map((x, i) => [rang.get(chapitre(x.id)), x.d, i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(x => x[3]);
}
// Mêmes compétences, même barème, autres nombres.
const jumeau = items => items.map(x => ({ id: x.id, d: x.d, pts: x.pts, seed: graine() }));

/* ---------- Notation ---------- */
// « presque » (valeur approchée, fraction à simplifier, solution oubliée) : la moitié des points.
function corrige(items, reponses) {
  return items.map((x, i) => {
    const q = E.question(x.id, x.seed, x.d), texte = String(reponses[i] ?? "").trim();
    const res = texte === "" ? { etat: "vide", message: "" } : E.corrige(q, texte);
    return { ...x, q, reponse: texte, etat: res.etat, message: res.message, points: res.etat === "juste" ? x.pts : res.etat === "presque" ? x.pts / 2 : 0 };
  });
}
// Note arrondie au demi-point, comme sur une vraie copie.
const note = corriges => Math.round(corriges.reduce((s, c) => s + c.points, 0) * 2) / 2;
const appreciation = n => n >= 20 ? "Sans faute. Bravo !" : n >= 18 ? "Excellent travail." : n >= 16 ? "Très bon contrôle." : n >= 14 ? "Bon travail, c’est solide." : n >= 12 ? "Assez bien. Reprends les points marqués." : n >= 10 ? "La moyenne est là. Revois les méthodes ci-dessous." : n >= 6 ? "Des choses sont comprises. On reprend la méthode, puis un jumeau." : "Rien d’inquiétant : relis le cours, puis refais un jumeau.";
const fr = x => String(x).replace(".", ",");

const api = { FORMATS, format, bareme, compose, jumeau, corrige, note, appreciation };
root.MathEvoControles = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
const doc = root.document;
if (!doc) return;

/* ---------- Page ---------- */
const App = () => root.MathEvoApp, V = root.MathEvoVignettes, icon = root.MathEvoIcon, CLE = "mathevo_copie_v1";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = t => root.MathEvoRender.exerciseRichText(String(t).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»"));
const titre = t => root.MathEvoRender.mathText(t), typeset = h => root.MathEvoRender.typesetExercise(h);
const says = t => /[$\\]/.test(t) ? rich(t) : esc(t);
const permis = f => root.MathEvoAcces.permet("controle", f);
const host = () => doc.getElementById("controlesRoot"), topicOf = id => (root.TOPICS || []).find(t => t.id === id), skillOf = id => E.skills.find(s => s.id === id);
const pluriel = (n, s, p) => n + " " + (n > 1 ? p || s + "s" : s);
const prenom = () => { try { return String(JSON.parse(root.localStorage.getItem("maths2_profile_v1") || "{}").firstName || "").trim().slice(0, 40); } catch (error) { return ""; } };
const niveau = () => App().level() || root.MathEvoTraining?.level() || "Première";
const store = () => { const t = App().training(); if (!Array.isArray(t.controles)) t.controles = []; return t; };
let choix = { chapitres: new Set(), format: "controle" }, copie = null, horloge = null, dernierNiveau = "";

/* Chapitres du niveau : ceux de l'année d'abord. */
function chapitres(lv) {
  const own = new Set(App().program().map(t => t.id)), liste = new Map();
  root.MathEvoTraining.skillsOf(lv).forEach(s => { if (!liste.has(s.topic)) liste.set(s.topic, []); liste.get(s.topic).push(s.id); });
  const tous = [...liste].map(([id, ids]) => ({ id, ids, t: topicOf(id) })).filter(c => c.t);
  // Même ordre que partout ailleurs : domaine par domaine, puis l'ordre du programme.
  const ordre = new Map((root.TOPICS || []).map((t, i) => [t.id, i])), rang = c => Math.max(0, V.noms.indexOf(c.t.strand || c.t.category)) * 1000 + (ordre.get(c.id) ?? 999);
  tous.sort((a, b) => rang(a) - rang(b));
  const mine = tous.filter(c => own.has(c.id));
  return { mine: mine.length ? mine : tous, autres: mine.length ? tous.filter(c => !own.has(c.id)) : [] };
}
const faibles = lv => root.MathEvoTraining.skillsOf(lv).filter(s => { const l = App().training().skills[s.id]?.last || []; return l.length && l.reduce((a, b) => a + b, 0) / l.length < .7; }).map(s => s.id);

/* Copie en cours : gardée sur l'appareil, pour la retrouver après un rechargement. */
const garde = () => { try { copie && !copie.rendue ? root.localStorage.setItem(CLE, JSON.stringify({ ...copie, corriges: undefined })) : root.localStorage.removeItem(CLE); } catch (error) { /* stockage indisponible */ } };
function reprend() {
  try {
    const c = JSON.parse(root.localStorage.getItem(CLE) || "null");
    if (!c || !Array.isArray(c.items) || !c.items.length || Date.now() - c.debut > 86400000 || !c.items.every(x => skillOf(x.id) && Number.isFinite(x.seed))) return null;
    return { ...c, reponses: Array.isArray(c.reponses) ? c.reponses.map(String) : [] };
  } catch (error) { return null; }
}

function accueil() {
  arrete(); copie = null; mode("");
  const box = host(), lv = niveau(), t = store();
  if (dernierNiveau !== lv) { dernierNiveau = lv; choix.chapitres = new Set(); }
  if (!permis(choix.format)) choix.format = "eclair";
  const { mine, autres } = chapitres(lv), encours = reprend(), weak = faibles(lv), passes = t.controles.slice().reverse();
  const puce = c => { const on = choix.chapitres.has(c.id); return '<button type="button" class="cb-chap ' + V.duTheme(c.t).classe + '" data-chap="' + esc(c.id) + '" aria-pressed="' + on + '"><span class="tuile">' + V.svg(c.id) + '</span><span>' + esc(c.t.title) + '</span><i aria-hidden="true">' + icon("coche") + '</i></button>'; };
  box.innerHTML = (encours ? '<div class="cb-reprise"><div><b>Une copie t’attend</b><span>' + esc(encours.nom) + " · " + pluriel(encours.reponses.filter(Boolean).length, "réponse") + " sur " + encours.items.length + '</span></div><button type="button" class="btn primary" data-reprendre>Reprendre ma copie</button><button type="button" class="text-btn" data-jeter>L’abandonner</button></div>' : "") +
    '<div class="cb-grille"><div class="cb-choix">' +
      '<h2 class="cb-etape"><i>1</i> Sur quels chapitres ?</h2>' +
      '<div class="puces cb-raccourcis"><button type="button" data-raccourci="tout">Tout le programme</button><button type="button" data-raccourci="faibles"' + (weak.length < 3 ? ' disabled title="Fais d’abord quelques questions"' : "") + '>Mes points faibles</button></div>' +
      '<div class="cb-chaps">' + mine.map(puce).join("") + '</div>' +
      (autres.length ? '<details class="cb-autres"' + (autres.some(c => choix.chapitres.has(c.id)) ? " open" : "") + '><summary>Ajouter des bases des années d’avant</summary><div class="cb-chaps">' + autres.map(puce).join("") + '</div></details>' : "") +
      '<h2 class="cb-etape"><i>2</i> Quel format ?</h2>' +
      '<div class="cb-formats" role="radiogroup" aria-label="Format">' + FORMATS.map(f => '<button type="button" role="radio" class="cb-format' + (permis(f.id) ? "" : " ferme") + '" data-format="' + f.id + '" aria-checked="' + (choix.format === f.id) + '"><b>' + f.nom + '</b><span>' + f.questions + " questions · " + f.minutes + ' min</span><small>' + (permis(f.id) ? f.texte + '</small>' : 'Disponible lundi</small>' + icon("cadenas")) + '</button>').join("") + '</div>' + root.MathEvoAcces.phrase() +
      '<div class="cb-lance"><button type="button" class="btn primary" data-distribuer>' + icon("copie") + ' Distribuer la copie</button>' + (root.MathEvoImpression?.possible() ? '<button type="button" class="btn ghost" data-imprimer><span>Imprimer le sujet et son corrigé</span>' + root.MathEvoAcces.cadenas() + '</button>' : "") + '<p class="subtle" id="cbResume"></p></div>' +
    '</div><aside class="cb-notes"><h2>Tes notes</h2>' + (passes.length ? courbe(t.controles) + '<ul>' + passes.slice(0, 8).map((c, i) => { const k = t.controles.length - 1 - i; return '<li>' + (c.q ? '<button type="button" data-revoir="' + k + '">' : '<div>') + '<span class="cb-rond">' + fr(c.n) + '</span><span><b>' + esc(c.nom || "Contrôle") + '</b><small>' + new Date(c.t).toLocaleDateString(root.MathEvoPrefs.get().language, { day: "numeric", month: "long" }) + ((c.ch || []).length ? " · " + esc(resume(c.ch)) : "") + '</small></span>' + (c.q ? '</button>' : '</div>') + '</li>'; }).join("") + '</ul>' : '<div class="cb-vide"><span class="cb-rond grand">?</span><p>Ta première note s’affichera ici. Chaque contrôle est différent, même sur les mêmes chapitres.</p></div>') + '</aside></div>';
  const maj = () => {
    const ids = competences(lv, mine, weak), f = format(choix.format), node = doc.getElementById("cbResume");
    box.querySelectorAll("[data-chap]").forEach(b => b.setAttribute("aria-pressed", choix.chapitres.has(b.dataset.chap)));
    box.querySelectorAll("[data-format]").forEach(b => b.setAttribute("aria-checked", b.dataset.format === choix.format));
    box.querySelector('[data-raccourci="tout"]').classList.toggle("active", !choix.chapitres.size && !choix.faibles);
    box.querySelector('[data-raccourci="faibles"]').classList.toggle("active", !!choix.faibles);
    node.textContent = f.questions + " questions sur " + (choix.faibles ? "tes points faibles" : choix.chapitres.size ? pluriel(choix.chapitres.size, "chapitre") : "tout le programme") + ", " + f.minutes + " minutes, note sur 20.";
    return ids;
  };
  box.querySelectorAll("[data-chap]").forEach(b => { b.onclick = () => { choix.faibles = false; choix.chapitres.has(b.dataset.chap) ? choix.chapitres.delete(b.dataset.chap) : choix.chapitres.add(b.dataset.chap); maj(); }; });
  box.querySelectorAll("[data-raccourci]").forEach(b => { b.onclick = () => { choix.chapitres = new Set(); choix.faibles = b.dataset.raccourci === "faibles"; maj(); }; });
  box.querySelectorAll("[data-format]").forEach(b => { b.onclick = () => { if (!permis(b.dataset.format)) { lance({ ...sujet(lv, maj()), format: b.dataset.format }); return; } choix.format = b.dataset.format; maj(); }; });
  box.querySelector("[data-distribuer]").onclick = () => lance(sujet(lv, maj()));
  const p = box.querySelector("[data-imprimer]"); if (p) p.onclick = () => imprime(sujet(lv, maj()));
  box.querySelectorAll("[data-revoir]").forEach(b => { b.onclick = () => revoir(Number(b.dataset.revoir)); });
  if (encours) {
    box.querySelector("[data-reprendre]").onclick = () => { copie = encours; affiche(); };
    box.querySelector("[data-jeter]").onclick = () => { if (!confirm("Abandonner cette copie ? Tes réponses seront perdues.")) return; copie = null; garde(); accueil(); };
  }
  maj();
}
const competences = (lv, mine, weak) => choix.faibles && weak.length ? weak : choix.chapitres.size ? root.MathEvoTraining.skillsOf(lv).filter(s => choix.chapitres.has(s.topic)).map(s => s.id) : mine.flatMap(c => c.ids);
const resume = ids => { const noms = ids.map(id => topicOf(id)?.title).filter(Boolean); return noms.length > 2 ? noms.length + " chapitres" : noms.join(", "); };
function sujet(lv, ids) {
  const f = format(choix.format), items = compose(ids, f.questions);
  return { nom: f.nom, format: f.id, niveau: lv, minutes: f.minutes, items };
}
// Un contrôle sur un seul chapitre, depuis la page du cours.
function surChapitre(id, fmt) {
  const ids = E.skills.filter(s => s.topic === id).map(s => s.id); if (!ids.length) return false;
  const f = format(fmt || "eclair");
  return lance({ nom: f.nom, format: f.id, niveau: niveau(), minutes: f.minutes, items: compose(ids, f.questions), retour: id });
}
// Les mêmes compétences, en format court.
const enEclair = s => { const f = format("eclair"); return { ...s, nom: f.nom, format: f.id, minutes: f.minutes, items: compose(s.items.map(x => x.id), f.questions) }; };
/* Toute copie neuve passe par ici : d'abord la limite de la version gratuite (acces.js), puis la copie déjà commencée. */
function lance(s) {
  if (!permis(s.format)) { root.MathEvoAcces.propose("controle", { nom: "Faire une interro éclair", va: () => lance(enEclair(s)) }); return false; }
  if (reprend()?.reponses.some(x => x.trim()) && !confirm("Une copie est déjà commencée. L’abandonner pour ce nouveau contrôle ?")) return false;
  copie = null; if (!doc.getElementById("view-controles").classList.contains("active")) root.MathEvoNav.go("controles");
  distribue(s); return true;
}
/* Étape « Se tester » de la page d'un chapitre : la meilleure note, un contrôle à lancer, les notes déjà obtenues. */
function panneau(box, id) {
  const passes = store().controles.map((c, k) => ({ ...c, k })).filter(c => (c.ch || []).includes(id) && c.ch.length <= 2).reverse(), best = passes.reduce((m, c) => Math.max(m, c.n), -1), but = root.MathEvoParcours.NOTE;
  box.innerHTML = '<div class="pc-bloc pc-test"><div class="pc-meilleure"><span class="cb-rond grand">' + (best < 0 ? "?" : fr(best)) + '</span><small>' + (best < 0 ? "Pas encore de note" : "Ta meilleure note") + '</small></div><div><h3>' + (best >= but ? "Chapitre validé en contrôle" : "Vérifie que tout est en place") + '</h3><p class="subtle">Un sujet tiré au sort, noté sur 20 et corrigé comme une vraie copie. L’étape est validée à partir de ' + but + '/20.</p><div class="cb-formats">' +
    FORMATS.slice(0, 2).map(f => '<button type="button" class="cb-format' + (permis(f.id) ? "" : " ferme") + '" data-lance="' + f.id + '"><b>' + f.nom + '</b><span>' + f.questions + " questions · " + f.minutes + ' min</span>' + (permis(f.id) ? "" : '<small>Disponible lundi</small>' + icon("cadenas")) + '</button>').join("") + '</div>' + (root.MathEvoAcces.etat() === "limite" ? root.MathEvoAcces.phrase() : "") + '</div></div>' +
    (passes.length ? '<div class="cb-notes pc-notes"><h3>Tes notes sur ce chapitre</h3><ul>' + passes.slice(0, 5).map(c => '<li><' + (c.q ? 'button type="button" data-revoir="' + c.k + '"' : "div") + '><span class="cb-rond">' + fr(c.n) + '</span><span><b>' + esc(c.nom || "Contrôle") + '</b><small>' + new Date(c.t).toLocaleDateString(root.MathEvoPrefs.get().language, { day: "numeric", month: "long" }) + '</small></span></' + (c.q ? "button" : "div") + '></li>').join("") + '</ul></div>' : "");
  box.querySelectorAll("[data-lance]").forEach(b => { b.onclick = () => surChapitre(id, b.dataset.lance); });
  box.querySelectorAll("[data-revoir]").forEach(b => { b.onclick = () => { const k = Number(b.dataset.revoir); root.MathEvoNav.go("controles"); revoir(k, id); }; });
}

/* ---------- La copie ---------- */
function distribue(s) { copie = { ...s, reponses: Array(s.items.length).fill(""), debut: Date.now() }; garde(); affiche(); }
const mode = m => { const v = doc.getElementById("view-controles"); if (v) v.dataset.mode = m; };
const arrete = () => { clearInterval(horloge); horloge = null; };
const jourFr = t => new Date(t).toLocaleDateString(root.MathEvoPrefs?.get().language || "fr");
// Les questions sont regroupées par chapitre : ce sont les exercices du contrôle.
function exercices(items) { const g = []; items.forEach((x, i) => { const t = skillOf(x.id)?.topic; if (!g.length || g[g.length - 1].t !== t) g.push({ t, l: [] }); g[g.length - 1].l.push(i); }); return g; }
const tete = (c, droite) => '<header class="copie-tete"><div class="copie-qui"><p><span>Nom</span><b>' + (esc(prenom()) || "…") + '</b></p><p><span>Classe</span><b>' + esc(root.MathEvoTraining.nameOf?.(c.niveau) || c.niveau) + '</b></p><p><span>Date</span><b>' + jourFr(c.debut || Date.now()) + '</b></p></div><h2>' + esc(c.nom) + ' de mathématiques</h2>' + droite + '</header>';

function affiche() {
  arrete(); mode("copie"); root.scrollTo({ top: 0, behavior: "instant" });
  const box = host(), c = copie, qs = c.items.map(x => E.question(x.id, x.seed, x.d)), exos = exercices(c.items);
  box.innerHTML = '<div class="cb-barre"><button type="button" class="text-btn" data-quitter>← Quitter</button><span class="cb-temps"><b id="cbTemps"></b><i aria-hidden="true"><s id="cbJauge"></s></i></span><span class="cb-fait" id="cbFait"></span><button type="button" class="btn primary" data-rendre>Rendre ma copie</button></div>' +
    '<article class="copie feuille">' + tete(c, '<div class="copie-cadre"><span>Note</span><b>&nbsp;/20</b></div>') +
    exos.map((g, k) => '<section class="copie-exo"><h3>Exercice ' + (k + 1) + ' <small><span>' + esc(topicOf(g.t)?.title || "") + '</span> · <span>' + pointsDe(g.l.reduce((s, i) => s + c.items[i].pts, 0)) + '</span></small></h3>' + g.l.map(i => champ(qs[i], i, c.items[i])).join("") + '</section>').join("") +
    '<div class="copie-fin"><button type="button" class="btn primary" data-rendre>Rendre ma copie</button><p class="subtle">Relis-toi avant de rendre. Ce que tu n’as pas rempli compte zéro.</p></div></article>';
  const maj = () => { const n = c.reponses.filter(x => String(x).trim()).length; doc.getElementById("cbFait").textContent = n + " / " + c.items.length + " réponses"; garde(); };
  const pads = [];
  box.querySelectorAll(".cq").forEach(bloc => {
    const i = Number(bloc.dataset.i), q = qs[i], input = bloc.querySelector("input");
    if (!input) {
      bloc.querySelectorAll("[data-choix]").forEach(b => { b.onclick = () => { const v = c.reponses[i] === b.dataset.choix ? "" : b.dataset.choix; c.reponses[i] = v; bloc.querySelectorAll("[data-choix]").forEach(x => x.setAttribute("aria-checked", v !== "" && x === b)); maj(); }; });
      return;
    }
    const alerte = bloc.querySelector(".cq-lecture");
    const pad = root.MathEvoClavier.branche({ input, boite: bloc.querySelector(".tq-champ"), ecran: bloc.querySelector(".tq-ecran"), touches: bloc.querySelector(".tq-keys"), type: q.type, v: q.v, auto: false }); pads.push(pad);
    const lit = () => { if (c.reponses[i] !== input.value) { c.reponses[i] = input.value; maj(); } };
    input.addEventListener("input", lit); input.addEventListener("blur", () => {
      lit();
      // On signale seulement une réponse illisible, jamais une réponse fausse.
      const res = input.value.trim() ? E.corrige(q, input.value) : null; alerte.textContent = res?.etat === "illisible" ? res.message : "";
    });
    // Les touches du pavé écrivent sans événement « input » : on relit après chaque appui.
    bloc.querySelector(".tq-ecran") && new MutationObserver(lit).observe(bloc.querySelector(".tq-ecran"), { childList: true, characterData: true, subtree: true });
    bloc.querySelector("form").addEventListener("submit", event => { event.preventDefault(); lit(); const suite = [...box.querySelectorAll(".cq input")], next = suite[suite.indexOf(input) + 1]; if (next) next.focus(); else { pad?.ferme?.(); input.blur(); } });
  });
  box.querySelectorAll("[data-rendre]").forEach(b => { b.onclick = () => {
    const vides = c.reponses.filter(x => !String(x).trim()).length;
    if (vides && !confirm((vides > 1 ? "Il reste " + vides + " questions sans réponse." : "Il reste 1 question sans réponse.") + " Rendre quand même ta copie ?")) return;
    pads.forEach(p => p?.ferme?.()); rend();
  }; });
  box.querySelector("[data-quitter]").onclick = () => { garde(); accueil(); root.scrollTo({ top: 0, behavior: "instant" }); };
  const total = c.minutes * 60, tic = () => {
    const node = doc.getElementById("cbTemps"); if (!node) { arrete(); return; }
    const reste = Math.round(total - (Date.now() - c.debut) / 1000), t = Math.abs(reste);
    node.textContent = (reste < 0 ? "+ " : "") + Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
    doc.getElementById("cbJauge").style.width = Math.max(0, Math.min(100, 100 * reste / total)) + "%";
    node.closest(".cb-temps").dataset.etat = reste < 0 ? "fini" : reste < total * .15 ? "court" : "";
  };
  tic(); horloge = setInterval(tic, 1000); maj(); typeset(box.querySelector(".copie"));
}
const pointsDe = p => fr(p) + (p >= 2 ? " points" : " point");
function champ(q, i, x) {
  const v = copie.reponses[i] || "";
  return '<div class="cq tq" data-i="' + i + '"><span class="cq-num">' + (i + 1) + '</span><span class="cq-pts">' + fr(x.pts) + ' pt' + (x.pts >= 2 ? "s" : "") + '</span><div class="cq-corps"><div class="tq-enonce">' + rich(q.q) + '</div>' + (q.type === "choix"
    ? '<div class="tq-choix" role="radiogroup" aria-label="Réponses possibles">' + q.choix.map((c, k) => '<button type="button" role="radio" data-choix="' + k + '" aria-checked="' + (v === String(k)) + '"><i aria-hidden="true">' + "ABCD"[k] + '</i><span>' + says(c.texte) + '</span></button>').join("") + '</div>'
    : '<form class="cq-form" novalidate><div class="tq-champ"><input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Réponse à la question ' + (i + 1) + '" value="' + esc(v) + '"><div class="tq-ecran" aria-hidden="true" hidden></div></div><div class="tq-keys" role="group" aria-label="Touches mathématiques"></div><p class="cq-lecture" role="status"></p></form>') + '</div></div>';
}

/* ---------- La correction ---------- */
function rend() {
  arrete(); const c = copie; c.rendue = Date.now(); garde();
  const corriges = corrige(c.items, c.reponses), n = note(corriges), t = store();
  corriges.forEach(x => App().recordTraining({ id: x.id, topic: skillOf(x.id)?.topic, ok: x.etat === "juste", autonomous: true, seed: x.seed, d: x.d, reponse: x.reponse }));
  t.controles.push({ t: c.rendue, n, nom: c.nom, f: c.format, lv: c.niveau, mn: Math.max(1, Math.round((c.rendue - c.debut) / 60000)), ch: [...new Set(c.items.map(x => skillOf(x.id)?.topic))].filter(Boolean), q: c.items.map((x, i) => [x.id, x.seed, x.d, x.pts, String(c.reponses[i] || "").slice(0, 60)]) });
  while (t.controles.length > 80) t.controles.shift();
  t.controles.slice(0, -20).forEach(x => { delete x.q; }); // les vieilles copies ne gardent que leur note
  App().save(); if (c.retour) root.MathEvoParcours?.rafraichis(c.retour);
  montre(c, corriges, n, true);
}
function revoir(k, retour) {
  const x = store().controles[k]; if (!x?.q) return;
  const items = x.q.filter(a => Array.isArray(a) && skillOf(a[0])).map(([id, seed, d, pts]) => ({ id, seed, d, pts })), reponses = x.q.filter(a => Array.isArray(a) && skillOf(a[0])).map(a => String(a[4] || ""));
  const c = { nom: x.nom || "Contrôle", format: x.f, niveau: x.lv, minutes: format(x.f).minutes, items, reponses, debut: x.t - (x.mn || 1) * 60000, rendue: x.t, retour };
  montre(c, corrige(items, reponses), x.n, false);
}
const COCHE = '<svg class="rouge" viewBox="0 0 30 26" aria-hidden="true"><path d="M3 14.500C6.500 17 9 21 10.500 24 14 14 19.500 6.500 27.500 2"/></svg>', CROIX = '<svg class="rouge" viewBox="0 0 30 26" aria-hidden="true"><path d="M5 3.500C11 9 18 16 25 23"/><path d="M25 3C18.500 9.500 11.500 16.500 5 23.500"/></svg>', DEMI = '<svg class="rouge" viewBox="0 0 30 26" aria-hidden="true"><path d="M3 15c5-7 9-7 12-2s7 5 12-2"/></svg>';
// Rond tracé à la main autour de la note.
const ROND = '<svg class="copie-rond" viewBox="0 0 200 130" aria-hidden="true"><path d="M150 17C104 3 41 12 19 47c-19 32 12 66 71 70 56 4 96-22 95-57C184 28 140 9 92 12"/></svg>';
function montre(c, corriges, n, neuve) {
  mode("corrige"); root.scrollTo({ top: 0, behavior: "instant" });
  const box = host(), exos = exercices(c.items), rates = corriges.filter(x => x.etat !== "juste"), retard = Math.round((c.rendue - c.debut) / 60000 - c.minutes), prec = store().controles.filter(x => x.t < c.rendue).slice(-1)[0];
  const ligne = x => { const i = corriges.indexOf(x), ok = x.etat === "juste", demi = x.etat === "presque", q = x.q;
    const mien = x.etat === "vide" ? '<em>Pas de réponse</em>' : q.type === "choix" ? says(q.choix[Number(x.reponse)]?.texte || "") : x.etat === "illisible" ? esc(x.reponse) : "$" + esc(root.MathEvoClavier.enTex(x.reponse)) + "$";
    const mot = x.etat === "vide" ? "" : q.type === "choix" && !ok ? q.choix[Number(x.reponse)]?.note || "" : x.message || "";
    return '<div class="cq corrige ' + (ok ? "ok" : demi ? "demi" : "non") + '"><span class="cq-num">' + (i + 1) + '</span><span class="cq-pts">' + (ok ? COCHE : demi ? DEMI : CROIX) + '<b>' + fr(x.points) + '</b>/' + fr(x.pts) + '</span><div class="cq-corps"><div class="tq-enonce">' + rich(q.q) + '</div>' +
      '<div class="cq-reponse"><span>Ta réponse</span> <b>' + mien + '</b></div>' + (ok ? "" : '<div class="cq-reponse attendue"><span>' + (demi ? "Forme attendue" : "Bonne réponse") + '</span> <b>' + (q.type === "choix" ? says(q.choix.find(k => k.ok).texte) : rich("$" + q.tex + "$")) + '</b></div>') + (mot && !ok ? '<div class="cq-mot">' + says(mot) + '</div>' : "") +
      '<details class="tq-correction"' + (ok ? "" : " open") + '><summary>' + (ok ? "Voir la méthode" : "La méthode") + '</summary>' + (root.MathEvoFigures?.question(q) || "") + '<ol>' + q.etapes.map(e => '<li>' + rich(e) + '</li>').join("") + '</ol></details></div></div>'; };
  const bilan = exos.map(g => { const l = g.l.map(i => corriges[i]), p = l.reduce((s, x) => s + x.points, 0), m = l.reduce((s, x) => s + x.pts, 0); return { t: g.t, p, m, r: p / m }; });
  box.innerHTML = '<div class="cb-barre"><button type="button" class="text-btn" data-retour>' + (c.retour ? "← Revenir au chapitre" : "← Mes contrôles") + '</button><span></span>' + (root.MathEvoImpression?.possible() ? '<button type="button" class="btn ghost" data-imprimer><span>Imprimer</span>' + root.MathEvoAcces.cadenas() + '</button>' : "") + '</div>' +
    '<article class="copie feuille corrigee' + (neuve ? " neuve" : "") + '">' + tete(c, '<div class="copie-note" role="status" aria-label="Note : ' + fr(n) + ' sur 20">' + ROND + '<b>' + fr(n) + '</b><small>/20</small></div>') +
    '<p class="copie-mot"><span>' + esc(appreciation(n)) + '</span>' + (retard > 0 ? " <span>Copie rendue avec " + pluriel(retard, "minute") + " de retard.</span>" : "") + '</p>' +
    '<section class="copie-bilan"><h3>Ce que dit ta copie</h3>' + (neuve && prec ? '<p>' + (n > prec.n ? "En progrès : " + pluriel(Math.round((n - prec.n) * 10) / 10, "point").replace(".", ",") + " de plus que la dernière fois." : n === prec.n ? "La même note que la dernière fois." : "La dernière fois, tu avais eu " + fr(prec.n) + "/20.") + '</p>' : "") +
      '<ul>' + bilan.map(b => '<li><span>' + esc(topicOf(b.t)?.title || "") + '</span><i aria-hidden="true"><s class="' + (b.r >= .7 ? "ok" : b.r >= .4 ? "moyen" : "non") + '" style="width:' + Math.max(4, Math.round(b.r * 100)) + '%"></s></i><b>' + fr(b.p) + "/" + fr(b.m) + '</b></li>').join("") + '</ul></section>' +
    exos.map((g, k) => '<section class="copie-exo"><h3>Exercice ' + (k + 1) + ' <small>' + esc(topicOf(g.t)?.title || "") + '</small></h3>' + g.l.map(i => ligne(corriges[i])).join("") + '</section>').join("") + '</article>' +
    '<section class="cb-suite"><h2>Et maintenant ?</h2>' + (rates.length ? '<p>' + (!neuve ? "À retravailler d’après cette copie :" : rates.length > 1 ? "Les " + rates.length + " questions manquées sont dans ton carnet d’erreurs : elles reviendront demain." : "La question manquée est dans ton carnet d’erreurs : elle reviendra demain.") + '</p><div class="tr-liste">' + [...new Map(rates.map(x => [x.id, x])).values()].slice(0, 6).map(x => '<button type="button" class="tr-comp" data-travail="' + x.id + '"><span>' + titre(x.q.titre) + '</span><i aria-hidden="true">→</i></button>').join("") + '</div>' : '<p>Tout est juste. Essaie un format plus long, ou un autre chapitre.</p>') +
      '<div class="tq-suite"><button type="button" class="btn primary" data-jumeau>Refaire un contrôle jumeau</button><button type="button" class="btn ghost" data-nouveau>Un autre contrôle</button>' + (root.MathEvoDefis ? '<button type="button" class="btn ghost" data-defi>Défier un ami avec ce sujet</button>' : "") + '</div></section>';
  box.querySelector("[data-nouveau]").onclick = () => { accueil(); root.scrollTo({ top: 0, behavior: "instant" }); };
  box.querySelector("[data-retour]").onclick = c.retour ? () => App().openCourseTheme(c.retour, "test") : box.querySelector("[data-nouveau]").onclick;
  box.querySelector("[data-jumeau]").onclick = () => lance({ nom: c.nom, format: c.format, niveau: c.niveau, minutes: c.minutes, items: jumeau(c.items), retour: c.retour });
  const p = box.querySelector("[data-imprimer]"); if (p) p.onclick = () => imprime(c, corriges, n);
  const d = box.querySelector("[data-defi]"); if (d) d.onclick = () => root.MathEvoDefis.partage({ items: c.items, niveau: c.niveau, juste: corriges.filter(x => x.etat === "juste").length, secondes: Math.round((c.rendue - c.debut) / 1000) });
  box.querySelectorAll("[data-travail]").forEach(b => { b.onclick = () => root.MathEvoTraining.startSkill(b.dataset.travail); });
  typeset(box);
}

/* ---------- Notes : petite courbe ---------- */
function courbe(liste) {
  const l = liste.slice(-14); if (l.length < 2) return "";
  const w = 260, h = 96, X = i => 14 + i * (w - 28) / (l.length - 1), Y = n => 10 + (20 - n) / 20 * (h - 20), pts = l.map((c, i) => [X(i), Y(c.n)]);
  return '<svg class="cb-courbe" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Évolution de tes notes : ' + l.map(c => fr(c.n)).join(", ") + '"><path class="moy" d="M8 ' + Y(10) + "H" + (w - 8) + '"/><text x="' + (w - 6) + '" y="' + (Y(10) - 4) + '" text-anchor="end">10</text><path class="trace" d="M' + pts.map(p => p.map(v => Math.round(v * 10) / 10).join(" ")).join("L") + '"/>' + pts.map((p, i) => '<circle cx="' + Math.round(p[0] * 10) / 10 + '" cy="' + Math.round(p[1] * 10) / 10 + '" r="' + (i === pts.length - 1 ? 5 : 3.2) + '"/>').join("") + "</svg>";
}

/* ---------- Impression ---------- */
function imprime(c, corriges, n) {
  const qs = c.items.map(x => E.question(x.id, x.seed, x.d)), exos = exercices(c.items);
  const enTete = suite => '<header class="imp-tete"><div><p>Nom : ' + (corriges ? esc(prenom()) : "…………………………………") + '</p><p>Classe : ' + (corriges ? esc(c.niveau) : "………………") + '</p></div><h1>' + esc(c.nom) + ' de mathématiques' + suite + '</h1><div class="imp-note">' + (n === undefined ? "&nbsp;" : fr(n)) + ' / 20</div></header>';
  const corps = (f, blanc) => exos.map((g, k) => '<section><h2>Exercice ' + (k + 1) + " · " + esc(topicOf(g.t)?.title || "") + '</h2><ol>' + g.l.map(i => '<li value="' + (i + 1) + '"><div class="imp-q">' + rich(qs[i].q) + '<small>' + fr(c.items[i].pts) + ' pt' + (c.items[i].pts >= 2 ? "s" : "") + '</small></div>' + (qs[i].type === "choix" ? '<ul class="imp-choix">' + qs[i].choix.map((x, k2) => '<li>' + "ABCD"[k2] + '. ' + says(x.texte) + '</li>').join("") + '</ul>' : "") + f(i) + '</li>').join("") + '</ol></section>').join("");
  const lignes = i => qs[i].type === "choix" ? "" : '<div class="imp-lignes"></div>';
  const solution = i => '<div class="imp-corrige"><b>Réponse : ' + (qs[i].type === "choix" ? says(qs[i].choix.find(k => k.ok).texte) : rich("$" + qs[i].tex + "$")) + '</b><ul>' + qs[i].etapes.map(e => '<li>' + rich(e) + '</li>').join("") + '</ul></div>';
  const pied = '<footer>' + c.minutes + ' minutes · sujet créé avec MathEvo</footer>';
  root.MathEvoImpression.imprime('<article class="imp">' + enTete("") + corps(lignes) + pied + '</article><article class="imp">' + enTete(" · corrigé") + corps(solution) + pied + '</article>', c.nom + " MathEvo");
}

Object.assign(api, { show: () => { if (copie && !copie.rendue) affiche(); else accueil(); }, leave: () => { arrete(); garde(); mode(""); if (copie?.rendue) copie = null; }, enCours: () => !!copie && !copie.rendue, surChapitre, panneau, courbe,
  // Meilleure note obtenue sur un chapitre, quand il était le seul du contrôle ou l'un des deux au plus.
  meilleure: id => store().controles.filter(c => (c.ch || []).includes(id) && c.ch.length <= 2).reduce((m, c) => Math.max(m, c.n), -1) });
})(typeof globalThis !== "undefined" ? globalThis : this);
