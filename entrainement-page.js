/* Page « Entraînement infini » et question du jour de l'accueil. Les questions viennent de entrainement*.js ;
   la progression est enregistrée par app.js (MathEvoApp.training). */
(function (root) {
"use strict";
const E = root.MathEvoEntrainement, icon = root.MathEvoIcon, doc = root.document;
if (!E || !doc) return;
const R = () => root.MathEvoRender, App = () => root.MathEvoApp;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = text => R().exerciseRichText(String(text).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»"));
const typeset = host => R().typesetExercise(host);
const titre = text => R().mathText(text);
const store = () => App().training();
const topicTitle = id => (root.TOPICS || []).find(t => t.id === id)?.title || "";
const LABELS = { Sup: "Prépa Sup", "Spé": "Prépa Spé", "Maths Expertes": "Maths expertes" };

/* ---------- Compétences d'un niveau ---------- */
const skillsOf = level => E.skills.filter(s => s.niveaux.includes(level) || (level === "Spé" && s.niveaux.includes("Sup")));
const stat = id => store().skills[id] || { n: 0, ok: 0, last: [], d: 1 };
const rate = id => { const s = stat(id); return s.last.length ? s.last.reduce((a, b) => a + b, 0) / s.last.length : null; };
const newSeed = () => 1 + Math.floor(Math.random() * 2 ** 31);
const make = id => E.question(id, newSeed(), stat(id).d || 1);

// Une question de chaque compétence, d'abord les moins vues et les moins réussies, avec une part de hasard.
function queue(ids, count) {
  const weight = id => { const s = stat(id), r = rate(id); return (r === null ? .55 : r) + Math.min(s.n, 20) / 60 + Math.random() * .5; };
  const sorted = ids.map(id => [weight(id), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const out = [];
  while (out.length < count && sorted.length) out.push(...sorted.slice(0, count - out.length));
  return out;
}

/* ---------- Une question : énoncé, réponse, correction ---------- */
const HINTS = {
  nombre: "Au clavier, tape par exemple <kbd>3/4</kbd> <kbd>-2,5</kbd> <kbd>sqrt(2)</kbd> <kbd>2pi/3</kbd>", expr: "Au clavier, tape par exemple <kbd>3x^2-2x</kbd> <kbd>e^(2x)</kbd> <kbd>ln(x)</kbd> <kbd>sqrt(x)</kbd>", liste: "Sépare les valeurs par un point-virgule : <kbd>2 ; -3</kbd>", complexe: "Écris la réponse sous cette forme : <kbd>3-2i</kbd>"
};
const says = text => /[$\\]/.test(text) ? rich(text) : esc(text);

function mount(host, q, options) {
  const o = options || {};
  let done = false, tries = 0, helped = false, pad = null;
  host.innerHTML = '<div class="tq" data-type="' + q.type + '">' +
    '<div class="tq-enonce">' + rich(q.q) + '</div>' +
    (q.type === "choix"
      ? '<div class="tq-choix" role="group" aria-label="Réponses possibles">' + q.choix.map((c, i) => '<button type="button" data-choice="' + i + '"><i aria-hidden="true">' + "ABCD"[i] + '</i><span>' + says(c.texte) + '</span></button>').join("") + '</div>'
      : '<form class="tq-form" novalidate><label class="tq-label" for="tq-' + q.seed + '">Ta réponse</label><div class="tq-line"><div class="tq-champ"><input id="tq-' + q.seed + '" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="tqh-' + q.seed + '"><div class="tq-ecran" aria-hidden="true" hidden></div></div><button type="submit" class="btn primary">Valider</button></div>' +
        '<div class="tq-keys" role="group" aria-label="Touches mathématiques"></div>' +
        '<p class="tq-aide-saisie" id="tqh-' + q.seed + '">' + HINTS[q.type] + '</p></form>') +
    '<div class="tq-actions"><button type="button" class="text-btn" data-hint>' + icon("ampoule") + ' Un indice</button><button type="button" class="text-btn" data-giveup>Je ne sais pas</button></div>' +
    '<div class="tq-indice" hidden></div><div class="tq-retour" role="status"></div></div>';
  const $ = s => host.querySelector(s), input = $("input"), retour = $(".tq-retour");

  function finish(ok, message) {
    done = true; pad?.ferme();
    host.firstElementChild.classList.add("finie");
    if (input && !input.value) $(".tq-form").hidden = true;
    host.querySelectorAll(".tq-form input,.tq-form button,.tq-choix button").forEach(el => { el.disabled = true; });
    $(".tq-actions").hidden = true;
    host.querySelectorAll("[data-choice]").forEach(b => { const c = q.choix[b.dataset.choice]; if (c.ok) b.classList.add("juste"); });
    const autonomous = ok && !helped && tries <= 1;
    o.record?.(q, ok, autonomous);
    retour.className = "tq-retour " + (ok ? "est-juste" : "est-faux");
    retour.innerHTML = '<div class="tq-verdict">' + icon(ok ? "coche" : "croix") + '<div><b>' + (ok ? (autonomous ? "Juste !" : "Juste.") : "Pas encore.") + '</b>' +
      (ok ? "" : '<span>La réponse est ' + rich("$" + q.tex + "$") + '.</span>') + (message ? '<span>' + says(message) + '</span>' : "") + '</div></div>' +
      '<details class="tq-correction"' + (ok ? "" : " open") + '><summary>' + (ok ? "Voir la méthode" : "La méthode") + '</summary>' + (root.MathEvoFigures?.question(q) || "") + '<ol>' + q.etapes.map(e => '<li>' + rich(e) + '</li>').join("") + '</ol></details>' +
      '<div class="tq-suite">' + (o.next ? '<button type="button" class="btn primary" data-next>' + esc(o.nextLabel || "Question suivante") + '</button>' : "") + (o.again ? '<button type="button" class="btn ghost" data-again>Une autre du même type</button>' : "") + '</div>';
    typeset(retour);
    const next = retour.querySelector("[data-next]");
    if (next) { next.onclick = o.next; if (!o.quiet) next.focus({ preventScroll: true }); }
    const again = retour.querySelector("[data-again]");
    if (again) again.onclick = o.again;
    if (!o.quiet) retour.scrollIntoView({ block: "nearest", behavior: root.MathEvoPrefs.scrollBehavior() });
  }
  function submit(value) {
    if (done) return;
    const result = E.corrige(q, value);
    if (result.etat === "illisible" || result.etat === "presque") {
      retour.className = "tq-retour est-presque";
      retour.innerHTML = '<p>' + says(result.message) + '</p>';
      typeset(retour); input?.focus(); return;
    }
    tries++;
    finish(result.etat === "juste", result.message);
  }
  if (input) {
    $("form").addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
    pad = root.MathEvoClavier.branche({ input, boite: $(".tq-champ"), ecran: $(".tq-ecran"), touches: $(".tq-keys"), type: q.type, v: q.v, auto: !o.quiet });
    if (!o.quiet && !root.matchMedia("(pointer: coarse)").matches) input.focus({ preventScroll: true });
  }
  host.querySelectorAll("[data-choice]").forEach(b => { b.onclick = () => { if (done) return; b.classList.add("choisi"); submit(b.dataset.choice); }; });
  $("[data-hint]").onclick = () => { helped = true; const box = $(".tq-indice"); box.hidden = false; box.innerHTML = rich(q.aide); typeset(box); $("[data-hint]").hidden = true; };
  $("[data-giveup]").onclick = () => { if (!done) { tries = 2; finish(false, ""); } };
  // Les touches et l'aide de saisie restent du texte : seuls l'énoncé et les choix contiennent des formules.
  typeset($(".tq-enonce"));
  if (q.type === "choix") typeset($(".tq-choix"));
}

const record = (q, ok, autonomous) => App().recordTraining({ id: q.id, topic: q.topic, ok, autonomous });

/* ---------- Page ---------- */
let level = "", session = null, clock = null;
const stopClock = () => { clearInterval(clock); clock = null; };
const host = () => doc.getElementById("trainingRoot");

function dots(id) {
  const shown = stat(id).last.slice(-5);
  return '<span class="tr-carreaux" role="img" aria-label="' + (shown.length ? shown.filter(Boolean).length + " réussite(s) sur les " + shown.length + " dernières" : "pas encore commencé") + '">' + Array.from({ length: 5 }, (_, i) => '<i class="' + (shown[i] === undefined ? "" : shown[i] ? "ok" : "non") + '"></i>').join("") + '</span>';
}

function renderHome() {
  stopClock(); session = null; busy(false);
  const box = host(); if (!box) return;
  const mine = App().level();
  if (!level) level = mine || "Première";
  const list = skillsOf(level), groups = new Map();
  list.forEach(s => { const key = topicTitle(s.topic) || "Bases"; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(s); });
  const weak = list.filter(s => { const r = rate(s.id); return r !== null && r < .7; });
  box.innerHTML = '<div class="tr-niveaux" role="group" aria-label="Niveau">' + E.LEVELS.map(l => '<button type="button" data-level="' + l + '"' + (l === level ? ' class="active" aria-pressed="true"' : "") + '>' + (LABELS[l] || l) + '</button>').join("") + '</div>' +
    '<div class="tr-modes">' +
      '<button type="button" class="tr-mode principal" data-mode="mix">' + icon("melange") + '<b>Mélange</b><span>10 questions sur tout le programme</span></button>' +
      '<button type="button" class="tr-mode" data-mode="clock">' + icon("chrono") + '<b>3 minutes chrono</b><span>' + (store().best?.[level] ? "Ton record : " + store().best[level] + " bonne(s) réponse(s)" : "Le plus de bonnes réponses possible") + '</span></button>' +
      '<button type="button" class="tr-mode" data-mode="weak"' + (weak.length ? "" : " disabled") + '>' + icon("cible") + '<b>Mes points faibles</b><span>' + (weak.length ? weak.length + " compétence(s) à consolider" : "Fais d’abord quelques questions") + '</span></button>' +
    '</div>' +
    '<h2 class="tr-titre">Ou choisis une compétence</h2>' +
    [...groups].map(([name, items]) => '<section class="tr-groupe"><h3>' + titre(name) + '</h3><div class="tr-liste">' + items.map(s => '<button type="button" class="tr-comp" data-skill="' + s.id + '"><span>' + titre(s.titre) + '</span>' + dots(s.id) + '</button>').join("") + '</div></section>').join("");
  box.querySelectorAll("[data-level]").forEach(b => { b.onclick = () => { level = b.dataset.level; renderHome(); }; });
  box.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => start({ mode: "skill", ids: [b.dataset.skill] }); });
  box.querySelectorAll(".tr-groupe").forEach(typeset);
  const ids = list.map(s => s.id);
  box.querySelector('[data-mode="mix"]').onclick = () => start({ mode: "mix", ids });
  box.querySelector('[data-mode="clock"]').onclick = () => start({ mode: "clock", ids });
  box.querySelector('[data-mode="weak"]').onclick = () => start({ mode: "weak", ids: weak.map(s => s.id) });
}

function start({ mode, ids }) {
  const count = mode === "clock" ? 60 : 10;
  session = { mode, ids, plan: mode === "skill" ? Array(count).fill(ids[0]) : queue(ids, count), index: 0, results: [], until: mode === "clock" ? Date.now() + 180000 : 0 };
  stopClock();
  if (mode === "clock") clock = setInterval(() => {
    const left = Math.max(0, session ? session.until - Date.now() : 0), node = doc.getElementById("trChrono");
    if (node) node.textContent = Math.floor(left / 60000) + ":" + String(Math.floor(left / 1000) % 60).padStart(2, "0");
    if (!session || !doc.getElementById("view-training")?.classList.contains("active")) { stopClock(); return; }
    if (left <= 0) finish();
  }, 250);
  show();
}

// Pendant une séance, le titre de la page s'efface : il ne reste que la question.
const busy = on => doc.getElementById("view-training")?.classList.toggle("en-seance", on);

function show() {
  busy(true);
  const s = session, box = host(), id = s.plan[s.index];
  if (id === undefined) { finish(); return; }
  const q = make(id), good = s.results.filter(r => r.ok).length;
  box.innerHTML = '<div class="tr-seance"><div class="tr-barre"><button type="button" class="text-btn" data-quit>← Quitter</button>' +
    (s.mode === "clock" ? '<span class="tr-score"><b>' + good + '</b> juste(s)</span><span class="tr-chrono" id="trChrono">3:00</span>'
      : '<span class="tr-carreaux grand" role="img" aria-label="Question ' + (s.index + 1) + ' sur ' + s.plan.length + '">' + s.plan.map((_, i) => '<i class="' + (s.results[i] ? (s.results[i].ok ? "ok" : "non") : i === s.index ? "ici" : "") + '"></i>').join("") + '</span>') + '</div>' +
    '<article class="feuille"><p class="feuille-titre">' + titre(q.titre) + '</p><div id="trQuestion"></div></article></div>';
  typeset(box.querySelector(".feuille-titre"));
  box.querySelector("[data-quit]").onclick = () => { if (s.results.length) finish(); else renderHome(); };
  mount(doc.getElementById("trQuestion"), q, {
    record: (question, ok, autonomous) => { record(question, ok, autonomous); s.results.push({ id: question.id, titre: question.titre, ok }); },
    next: () => { s.index++; show(); },
    nextLabel: s.index + 1 >= s.plan.length ? "Voir mon bilan" : "Question suivante",
    again: s.mode === "mix" || s.mode === "weak" ? () => { s.plan.splice(s.index + 1, 0, q.id); s.index++; show(); } : null
  });
  if (s.index) root.scrollTo({ top: 0, behavior: "instant" });
}

function finish() {
  stopClock();
  const s = session, box = host(); if (!s || !box) return;
  const good = s.results.filter(r => r.ok).length, total = s.results.length, missed = [...new Map(s.results.filter(r => !r.ok).map(r => [r.id, r.titre])).entries()];
  let record = false;
  if (s.mode === "clock") record = App().trainingBest(level, good);
  const line = !total ? "Aucune question traitée." : good === total ? "Sans faute. Tu peux passer à plus difficile." : good >= total * .7 ? "C’est solide. Reprends seulement ce qui a résisté." : good >= total * .4 ? "Tu progresses. Relis la méthode, puis recommence." : "C’est le bon moment pour revoir le cours, puis revenir ici.";
  box.innerHTML = '<div class="tr-bilan feuille"><p class="feuille-titre">Bilan</p><p class="tr-note">' + good + '<small>/' + total + '</small></p><p>' + line + (record ? " Nouveau record !" : "") + '</p>' +
    (missed.length ? '<h3>À reprendre</h3><div class="tr-liste">' + missed.map(([id, nom]) => '<button type="button" class="tr-comp" data-skill="' + id + '"><span>' + titre(nom) + '</span>' + dots(id) + '</button>').join("") + '</div>' : "") +
    '<div class="tq-suite"><button type="button" class="btn primary" data-redo>Encore une série</button><button type="button" class="btn ghost" data-home>Choisir une compétence</button></div></div>';
  box.querySelectorAll(".tr-liste").forEach(typeset);
  const again = { mode: s.mode, ids: s.ids };
  session = null;
  box.querySelector("[data-redo]").onclick = () => start(again);
  box.querySelector("[data-home]").onclick = renderHome;
  box.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => start({ mode: "skill", ids: [b.dataset.skill] }); });
  root.scrollTo({ top: 0, behavior: "instant" });
}

root.MathEvoTraining = {
  show: () => { if (!session) { level = App().level() || level; renderHome(); } },
  leave: () => { stopClock(); session = null; },
  // Séance sur un chapitre, depuis un cours ou un exercice.
  forTopic: id => E.skills.filter(s => s.topic === id),
  startTopic: id => { const ids = E.skills.filter(s => s.topic === id).map(s => s.id); if (!ids.length) return false; level = App().level() || E.skills.find(s => s.id === ids[0]).niveaux[0]; start({ mode: ids.length > 1 ? "mix" : "skill", ids }); return true; },
  skillsOf, mount, make, record,
  daily: lvl => make(queue(skillsOf(lvl).map(s => s.id), 1)[0])
};
})(typeof globalThis !== "undefined" ? globalThis : this);
