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
const schemasDe = topic => root.MathEvoSchemas?.catalogue.get(topic) || [];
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
    '<div class="tq-actions"><button type="button" class="text-btn" data-hint>' + icon("ampoule") + ' Un indice</button>' + (schemasDe(q.topic).length ? '<button type="button" class="text-btn" data-schema>' + icon("labo") + ' Un schéma</button>' : "") + '<button type="button" class="text-btn" data-giveup>Je ne sais pas</button></div>' +
    '<div class="tq-indice" hidden></div><div class="tq-schema" hidden></div><div class="tq-retour" role="status"></div></div>';
  const $ = s => host.querySelector(s), input = $("input"), retour = $(".tq-retour");

  function finish(ok, message, value) {
    done = true; pad?.ferme();
    host.firstElementChild.classList.add("finie");
    if (input && !input.value) $(".tq-form").hidden = true;
    host.querySelectorAll(".tq-form input,.tq-form button,.tq-choix button").forEach(el => { el.disabled = true; });
    $(".tq-actions").hidden = true;
    host.querySelectorAll("[data-choice]").forEach(b => { const c = q.choix[b.dataset.choice]; if (c.ok) b.classList.add("juste"); });
    const autonomous = ok && !helped && tries <= 1;
    o.record?.(q, ok, autonomous, value ?? "");
    retour.className = "tq-retour " + (ok ? "est-juste" : "est-faux");
    retour.innerHTML = '<div class="tq-verdict">' + icon(ok ? "coche" : "croix") + '<div><b>' + (ok ? (autonomous ? "Juste !" : "Juste.") : "Pas encore.") + '</b>' +
      (ok ? "" : '<span>La réponse est ' + rich("$" + q.tex + "$") + '.</span>') + (message ? '<span>' + says(message) + '</span>' : "") + '</div></div>' +
      '<details class="tq-correction"' + (ok ? "" : " open") + '><summary>' + (ok ? "Voir la méthode" : "La méthode") + '</summary>' + (root.MathEvoFigures?.question(q) || "") + '<ol>' + q.etapes.map(e => '<li>' + rich(e) + '</li>').join("") + '</ol></details>' +
      '<div class="tq-suite">' + (o.next ? '<button type="button" class="btn primary" data-next>' + esc(o.nextLabel || "Question suivante") + '</button>' : "") + (o.again ? '<button type="button" class="btn ghost" data-again>Une autre du même type</button>' : "") + (o.partage ? '<button type="button" class="btn ghost" data-partage>' + icon("duel") + ' Défier un ami</button>' : "") + '</div>';
    typeset(retour);
    const partage = retour.querySelector("[data-partage]"); if (partage) partage.onclick = () => o.partage(ok);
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
    finish(result.etat === "juste", result.message, value);
  }
  if (input) {
    $("form").addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
    pad = root.MathEvoClavier.branche({ input, boite: $(".tq-champ"), ecran: $(".tq-ecran"), touches: $(".tq-keys"), type: q.type, v: q.v, auto: !o.quiet });
    if (!o.quiet && !root.matchMedia("(pointer: coarse)").matches) input.focus({ preventScroll: true });
  }
  host.querySelectorAll("[data-choice]").forEach(b => { b.onclick = () => { if (done) return; b.classList.add("choisi"); submit(b.dataset.choice); }; });
  $("[data-hint]").onclick = () => { helped = true; const box = $(".tq-indice"); box.hidden = false; box.innerHTML = rich(q.aide); typeset(box); $("[data-hint]").hidden = true; };
  // Les schémas du cours du chapitre, l'un après l'autre : une aide pour se représenter la notion.
  const drawings = schemasDe(q.topic); let shown = 0;
  const draw = () => { const box = $(".tq-schema"); box.hidden = false; box.innerHTML = root.MathEvoSchemas.figure(drawings[shown % drawings.length]) + (drawings.length > 1 ? '<button type="button" class="text-btn" data-autre>Un autre schéma</button>' : ""); typeset(box); const other = box.querySelector("[data-autre]"); if (other) other.onclick = () => { shown++; draw(); }; };
  if ($("[data-schema]")) $("[data-schema]").onclick = () => { helped = true; $("[data-schema]").hidden = true; draw(); };
  $("[data-giveup]").onclick = () => { if (!done) { tries = 2; finish(false, ""); } };
  // Les touches et l'aide de saisie restent du texte : seuls l'énoncé et les choix contiennent des formules.
  typeset($(".tq-enonce"));
  if (q.type === "choix") typeset($(".tq-choix"));
}

const record = (q, ok, autonomous, reponse, reprise) => App().recordTraining({ id: q.id, topic: q.topic, ok, autonomous, seed: q.seed, d: q.d, reponse, reprise });

/* ---------- Page ---------- */
let level = "", session = null, clock = null;
const stopClock = () => { clearInterval(clock); clock = null; };
const host = () => doc.getElementById("trainingRoot");

function dots(id) {
  const shown = stat(id).last.slice(-5);
  return '<span class="tr-carreaux" role="img" aria-label="' + (shown.length ? pluriel(shown.filter(Boolean).length, "réussite") + " sur les " + shown.length + " dernières" : "pas encore commencé") + '">' + Array.from({ length: 5 }, (_, i) => '<i class="' + (shown[i] === undefined ? "" : shown[i] ? "ok" : "non") + '"></i>').join("") + '</span>';
}

/* Les chapitres du niveau d'abord, puis les bases vues les années d'avant. Un chapitre se déplie pour montrer ses compétences. */
const V = root.MathEvoVignettes;
const OWN = { "3ème": ["3ème"], Seconde: ["Seconde"], "Première": ["Première", "Lycée"], Terminale: ["Terminale", "Lycée"], "Maths Expertes": ["Maths Expertes"], L1: ["L1"], Sup: ["L1", "Prépa"], "Spé": ["Spé", "Prépa"] };
const PROGRAMME = { "3ème": "Le programme de 3ème", Seconde: "Le programme de Seconde", "Première": "Le programme de Première", Terminale: "Le programme de Terminale", "Maths Expertes": "Le programme de Maths expertes", L1: "Le programme de Licence 1", Sup: "Le programme de Prépa Sup", "Spé": "Le programme de Prépa Spé" };
const topicOf = id => (root.TOPICS || []).find(t => t.id === id);
const pluriel = (n, s) => n + " " + s + (n > 1 ? "s" : "");
const plain = text => String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[$\\{}]/g, "").toLowerCase();
const nameOf = l => LABELS[l] || l;
const unfolded = new Set();
let domain = "", search = "", picking = false, lastChapter = "";

const solid = id => { const s = stat(id); return s.last.length >= 3 && rate(id) >= .7; };
function chapterMarkup([id, items]) {
  const t = topicOf(id), name = t?.title || "Bases", good = items.filter(s => solid(s.id)).length, seen = items.some(s => stat(s.id).n);
  return '<details class="tr-groupe ' + V.duTheme(t).classe + '" data-chapter="' + esc(id) + '" data-domain="' + esc(t?.strand || t?.category || "") + '" data-words="' + esc(plain(name)) + '"' + (unfolded.has(id) ? " open" : "") + '>' +
    '<summary><span class="tuile">' + V.svg(id) + '</span><span class="tr-nom"><h3>' + titre(name) + '</h3><small>' + (seen ? "<span>Compétences solides : " + good + " / " + items.length + "</span>" : items.length + (items.length > 1 ? " compétences" : " compétence")) + '</small></span><span class="tr-jauge" aria-hidden="true">' + items.map(s => '<i class="' + (solid(s.id) ? "ok" : stat(s.id).n ? "vu" : "") + '"></i>').join("") + '</span></summary>' +
    '<div class="tr-liste">' + items.map(s => '<button type="button" class="tr-comp" data-skill="' + s.id + '" data-words="' + esc(plain(s.titre)) + '"><span>' + titre(s.titre) + '</span>' + dots(s.id) + '</button>').join("") + '</div>' +
    '<div class="tr-pied">' + (items.length > 1 ? '<button type="button" class="btn ghost" data-whole="' + esc(id) + '">' + icon("melange") + '<span>Tout le chapitre</span></button>' : "") + (t ? '<button type="button" class="text-btn" data-lesson="' + esc(id) + '">' + icon("livre") + '<span>Voir le cours</span></button>' : "") + '</div></details>';
}

// Filtre par domaine et recherche : seuls les chapitres concernés restent affichés.
function sift() {
  const box = host(), words = root.MathEvoChapitres.motsDe(search); let total = 0;
  box.querySelectorAll(".tr-groupe").forEach(group => {
    const inName = words.every(w => group.dataset.words.includes(w)); let hits = 0;
    group.querySelectorAll(".tr-comp").forEach(b => { const ok = !words.length || inName || words.every(w => (group.dataset.words + " " + b.dataset.words).includes(w)); b.hidden = !ok; if (ok) hits++; });
    group.hidden = !hits || (!!domain && !words.length && group.dataset.domain !== domain);
    group.open = words.length ? hits > 0 : unfolded.has(group.dataset.chapter);
    if (!group.hidden) total++;
  });
  box.querySelectorAll(".tr-partie").forEach(part => { part.hidden = !part.querySelector(".tr-groupe:not([hidden])"); });
  box.querySelectorAll("[data-domaine]").forEach(b => { const on = !words.length && b.dataset.domaine === domain; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
  box.querySelector(".tr-rien").hidden = total > 0;
}

function renderHome(options) {
  stopClock(); session = null; busy(false);
  const box = host(); if (!box) return;
  const mine = App().level();
  if (!level) level = mine || "Première";
  const list = skillsOf(level), chapters = new Map(), order = new Map((root.TOPICS || []).map((t, i) => [t.id, i]));
  list.forEach(s => { if (!chapters.has(s.topic)) chapters.set(s.topic, []); chapters.get(s.topic).push(s); });
  const rank = id => { const t = topicOf(id); return Math.max(0, V.noms.indexOf(t?.strand || t?.category)) * 1000 + (order.get(id) ?? 999); };
  const sorted = [...chapters].sort((a, b) => rank(a[0]) - rank(b[0]));
  const isOwn = ([id]) => (OWN[level] || [level]).includes(topicOf(id)?.level), own = sorted.filter(isOwn), past = sorted.filter(c => !isOwn(c));
  const domains = [...new Set(sorted.map(([id]) => { const t = topicOf(id); return t?.strand || t?.category; }).filter(Boolean))];
  if (!domains.includes(domain)) domain = "";
  const weak = list.filter(s => { const r = rate(s.id); return r !== null && r < .7; });
  const erreurs = root.MathEvoCarnet?.liste(store()).filter(e => E.skills.some(s => s.id === e.id)) || [], dues = erreurs.filter(e => e.j <= root.MathEvoCarnet.jour());
  const recent = list.filter(s => stat(s.id).t).sort((a, b) => stat(b.id).t - stat(a.id).t)[0];
  const part = (title, items) => items.length ? '<section class="tr-partie"><h3 class="tr-partie-titre">' + title + '</h3><div class="tr-chapitres">' + items.map(chapterMarkup).join("") + '</div></section>' : "";
  // Première et Terminale (et son option) d'abord, les autres niveaux ensuite.
  const devant = ["Première", "Terminale", "Maths Expertes"], autres = E.LEVELS.filter(l => !devant.includes(l)), ordre = [...devant, ...autres];
  box.innerHTML = '<div class="tr-niveau' + (picking ? " ouvert" : "") + '"><button type="button" class="tr-niveau-actuel" aria-expanded="' + picking + '" aria-controls="trNiveaux"><span>Niveau :</span> <b>' + nameOf(level) + '</b><i>Changer</i></button>' +
    '<div class="tr-niveaux" id="trNiveaux" role="group" aria-label="Niveau">' + ordre.map(l => (l === autres[0] ? '<span class="niv-aussi">Aussi</span>' : "") + '<button type="button" data-level="' + l + '"' + (l === level ? ' class="active" aria-pressed="true"' : "") + '>' + nameOf(l) + '</button>').join("") + '</div></div>' +
    '<h2 class="tr-titre premier">Lance une série</h2><div class="tr-modes">' +
      '<button type="button" class="tr-mode principal" data-mode="mix">' + icon("melange") + '<b>Mélange</b><span>10 questions sur tout le programme</span></button>' +
      '<button type="button" class="tr-mode" data-mode="clock">' + icon("chrono") + '<b>3 minutes chrono</b><span>' + (store().best?.[level] ? "Ton record : " + pluriel(store().best[level], "réponse") : "Le plus de bonnes réponses possible") + '</span></button>' +
      '<button type="button" class="tr-mode" data-mode="weak"' + (weak.length ? "" : " disabled") + '>' + icon("cible") + '<b>Mes points faibles</b><span>' + (weak.length ? pluriel(weak.length, "compétence") + " à consolider" : "Fais d’abord quelques questions") + '</span></button>' +
      '<button type="button" class="tr-mode" data-mode="carnet"' + (erreurs.length ? "" : " disabled") + '>' + icon("carnet") + '<b>Carnet d’erreurs</b><span>' + (dues.length ? pluriel(dues.length, "question") + " à reprendre aujourd’hui" : erreurs.length ? pluriel(erreurs.length, "question") + " en mémoire" : "Tes erreurs s’y rangent toutes seules") + '</span></button>' +
      '<button type="button" class="tr-mode" data-mode="controle">' + icon("note") + '<b>Contrôle blanc</b><span>Noté sur 20, comme en classe</span></button>' +
    '</div>' +
    (recent ? '<button type="button" class="tr-reprendre ' + V.duTheme(topicOf(recent.topic)).classe + '" data-skill="' + recent.id + '"><span class="tuile">' + V.svg(recent.topic) + '</span><span><small>Reprendre</small><b>' + titre(recent.titre) + '</b></span>' + icon("fleche") + '</button>' : "") +
    '<h2 class="tr-titre">Ou choisis un chapitre</h2>' +
    '<div class="tr-filtre"><input type="search" id="trSearch" placeholder="Chercher une compétence…" aria-label="Chercher une compétence" autocomplete="off" value="' + esc(search) + '">' +
      (domains.length > 1 ? '<div class="puces" role="group" aria-label="Domaine"><button type="button" data-domaine="">Tout</button>' + domains.map(d => { const o = V.domaine(d); return '<button type="button" class="' + o.classe + '" data-domaine="' + esc(d) + '"><i aria-hidden="true">' + o.symbole + '</i><span>' + esc(d) + '</span></button>'; }).join("") + '</div>' : "") + '</div>' +
    '<p class="tr-legende"><span><i></i><span>à découvrir</span></span><span><i class="vu"></i><span>en cours</span></span><span><i class="ok"></i><span>solide</span></span></p>' +
    part(PROGRAMME[level] || "Le programme", own) + part("Les bases des années d’avant", past) +
    '<p class="tr-rien subtle" hidden>Aucune compétence ne correspond à ta recherche.</p>';
  box.querySelector(".tr-niveau-actuel").onclick = event => { picking = !picking; box.querySelector(".tr-niveau").classList.toggle("ouvert", picking); event.currentTarget.setAttribute("aria-expanded", picking); };
  box.querySelectorAll("[data-level]").forEach(b => { b.onclick = () => { level = b.dataset.level; picking = false; domain = search = ""; renderHome(); }; });
  box.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => start({ mode: "skill", ids: [b.dataset.skill] }); });
  box.querySelectorAll("[data-whole]").forEach(b => { b.onclick = () => start({ mode: "chapter", ids: chapters.get(b.dataset.whole).map(s => s.id) }); });
  box.querySelectorAll("[data-lesson]").forEach(b => { b.onclick = () => App().openCourseTheme(b.dataset.lesson, "course"); });
  box.querySelectorAll("[data-domaine]").forEach(b => { b.onclick = () => { domain = b.dataset.domaine; search = box.querySelector("#trSearch").value = ""; sift(); }; });
  box.querySelectorAll(".tr-groupe>summary").forEach(s => s.addEventListener("click", () => { const g = s.parentElement; if (search) return; if (g.open) unfolded.delete(g.dataset.chapter); else unfolded.add(g.dataset.chapter); }));
  box.querySelector("#trSearch").oninput = event => { search = event.target.value; sift(); };
  sift();
  box.querySelectorAll(".tr-groupe,.tr-reprendre").forEach(typeset);
  const ids = list.map(s => s.id);
  box.querySelector('[data-mode="mix"]').onclick = () => start({ mode: "mix", ids });
  box.querySelector('[data-mode="clock"]').onclick = () => start({ mode: "clock", ids });
  box.querySelector('[data-mode="weak"]').onclick = () => start({ mode: "weak", ids: weak.map(s => s.id) });
  box.querySelector('[data-mode="carnet"]').onclick = () => showCarnet();
  box.querySelector('[data-mode="controle"]').onclick = () => root.MathEvoNav.go("controles");
  // Au retour d'une séance, on retrouve le chapitre d'où l'on vient, déplié.
  const back = options?.back && lastChapter && box.querySelector('[data-chapter="' + lastChapter + '"]');
  if (back && !back.hidden) back.scrollIntoView({ block: "center", behavior: "instant" }); else if (options?.back) root.scrollTo({ top: 0, behavior: "instant" });
}

/* « items » : questions imposées { id, seed, d, reprise } (carnet d'erreurs, défi) ; sinon elles sont tirées parmi « ids ». */
function start({ mode, ids, items, defi, retour }) {
  if (items) ids = [...new Set(items.map(x => x.id))];
  const count = mode === "clock" ? 60 : 10, topics = [...new Set(ids.map(id => E.skills.find(s => s.id === id)?.topic))];
  lastChapter = topics.length === 1 && (mode === "skill" || mode === "chapter") ? topics[0] : "";
  if (lastChapter) unfolded.add(lastChapter);
  session = { mode, ids, defi: defi || null, retour: retour || "", debut: Date.now(), plan: items ? items.slice() : mode === "skill" ? Array(count).fill(ids[0]) : queue(ids, count), index: 0, results: [], until: mode === "clock" ? Date.now() + 180000 : 0 };
  stopClock();
  // Dans un défi, le chrono monte : le temps départage deux scores égaux.
  if (mode === "defi") clock = setInterval(() => { const node = doc.getElementById("trChrono"); if (!session || !doc.getElementById("view-training")?.classList.contains("active")) { stopClock(); return; } if (node) node.textContent = mmss(session.fini || (Date.now() - session.debut) / 1000); }, 500);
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

const mmss = s => Math.floor(s / 60) + ":" + String(Math.floor(s) % 60).padStart(2, "0");
const MODES = { carnet: "Carnet d’erreurs", defi: "Défi", mix: "Mélange", clock: "3 minutes chrono", weak: "Mes points faibles", chapter: "Tout le chapitre", skill: "Chapitre" };
function show() {
  busy(true);
  const s = session, box = host(), item = s.plan[s.index];
  if (item === undefined) { finish(); return; }
  const q = typeof item === "string" ? make(item) : E.question(item.id, item.seed, item.d || 1), good = s.results.filter(r => r.ok).length;
  box.innerHTML = '<div class="tr-seance"><div class="tr-barre"><button type="button" class="text-btn" data-quit>← Quitter</button>' +
    (s.mode === "clock" ? '<span class="tr-score"><b>' + good + '</b> ' + (good > 1 ? "justes" : "juste") + '</span><span class="tr-chrono" id="trChrono">' + mmss(Math.max(0, (s.until - Date.now()) / 1000)) + '</span>'
      : s.mode === "defi" ? '<span class="tr-rang">Question ' + (s.index + 1) + " / " + s.plan.length + '</span><span class="tr-chrono" id="trChrono">' + mmss((Date.now() - s.debut) / 1000) + '</span>'
      : '<span class="tr-rang">Question ' + (s.index + 1) + " / " + s.plan.length + '</span><span class="tr-carreaux grand" role="img" aria-label="Question ' + (s.index + 1) + ' sur ' + s.plan.length + '">' + s.plan.map((_, i) => '<i class="' + (s.results[i] ? (s.results[i].ok ? "ok" : "non") : i === s.index ? "ici" : "") + '"></i>').join("") + '</span>') + '</div>' +
    '<p class="tr-ou ' + V.duTheme(topicOf(q.topic)).classe + '"><span class="tuile">' + V.svg(q.topic) + '</span><span><small>' + (MODES[s.mode] || "Chapitre") + '</small><b>' + titre(topicTitle(q.topic) || "Bases") + '</b></span></p>' +
    '<article class="feuille"><p class="feuille-titre">' + titre(q.titre) + '</p><div id="trQuestion"></div></article></div>';
  typeset(box.querySelector(".feuille-titre")); typeset(box.querySelector(".tr-ou"));
  box.querySelector("[data-quit]").onclick = () => { if (s.results.length) finish(); else if (s.retour) auChapitre(s.retour); else renderHome({ back: true }); };
  mount(doc.getElementById("trQuestion"), q, {
    record: (question, ok, autonomous, value) => { if (s.index + 1 >= s.plan.length) s.fini = (Date.now() - s.debut) / 1000; record(question, ok, autonomous, value, item.reprise); s.results.push({ id: question.id, titre: question.titre, ok, seed: question.seed, d: question.d }); },
    next: () => { s.index++; show(); },
    nextLabel: s.index + 1 >= s.plan.length ? "Voir mon bilan" : "Question suivante",
    again: s.mode === "mix" || s.mode === "weak" || s.mode === "chapter" ? () => { s.plan.splice(s.index + 1, 0, q.id); s.index++; show(); } : null
  });
  if (s.index) root.scrollTo({ top: 0, behavior: "instant" });
}

// Retour à l'étape « S'entraîner » du chapitre d'où vient la séance.
const auChapitre = id => { session = null; App().openCourseTheme(id, "skills"); };
function finish() {
  stopClock();
  const s = session, box = host(); if (!s || !box) return;
  const good = s.results.filter(r => r.ok).length, total = s.results.length, missed = [...new Map(s.results.filter(r => !r.ok).map(r => [r.id, r.titre])).entries()];
  let record = false;
  if (s.mode === "clock") record = App().trainingBest(level, good);
  if (s.mode === "defi") { finishDefi(s, good, total); return; }
  if (s.mode === "carnet" && s.retour) { App().toast(good === total ? "Tout est corrigé, bien joué." : "Ce qui résiste reviendra demain."); auChapitre(s.retour); return; }
  if (s.mode === "carnet") { session = null; showCarnet({ good, total }); return; }
  const line = !total ? "Aucune question traitée." : good === total ? "Sans faute. Tu peux passer à plus difficile." : good >= total * .7 ? "C’est solide. Reprends seulement ce qui a résisté." : good >= total * .4 ? "Tu progresses. Relis la méthode, puis recommence." : "C’est le bon moment pour revoir le cours, puis revenir ici.";
  box.innerHTML = '<div class="tr-bilan feuille"><p class="feuille-titre">Bilan</p><p class="tr-note">' + good + '<small>/' + total + '</small></p><p><span>' + line + '</span>' + (record ? " <span>Nouveau record !</span>" : "") + '</p>' +
    (missed.length ? '<h3>À reprendre</h3><div class="tr-liste">' + missed.map(([id, nom]) => '<button type="button" class="tr-comp" data-skill="' + id + '"><span>' + titre(nom) + '</span>' + dots(id) + '</button>').join("") + '</div>' : "") +
    '<div class="tq-suite"><button type="button" class="btn primary" data-redo>Encore une série</button><button type="button" class="btn ghost" data-home>' + (s.retour ? "Revenir au chapitre" : "Choisir une compétence") + '</button>' + (root.MathEvoDefis && total >= 3 && s.mode !== "clock" ? '<button type="button" class="btn ghost" data-defi>' + icon("duel") + ' Défier un ami</button>' : "") + '</div></div>';
  const faits = s.results.map(r => ({ id: r.id, seed: r.seed, d: r.d })), secondes = Math.round(s.fini || (Date.now() - s.debut) / 1000), envoi = box.querySelector("[data-defi]");
  if (envoi) envoi.onclick = () => root.MathEvoDefis.partage({ items: faits, niveau: level, juste: good, secondes });
  box.querySelectorAll(".tr-liste").forEach(typeset);
  const again = { mode: s.mode, ids: s.ids, retour: s.retour }, retour = s.retour;
  if (retour) root.MathEvoParcours?.rafraichis(retour);
  session = null;
  box.querySelector("[data-redo]").onclick = () => start(again);
  box.querySelector("[data-home]").onclick = () => retour ? auChapitre(retour) : renderHome({ back: true });
  box.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => start({ mode: "skill", ids: [b.dataset.skill], retour }); });
  root.scrollTo({ top: 0, behavior: "instant" });
}

/* Étape « S'entraîner » de la page d'un chapitre : ses compétences, et ce qu'il reste à consolider. */
function panneau(host, id) {
  const items = E.skills.filter(s => s.topic === id), good = items.filter(s => solid(s.id)).length, C = root.MathEvoCarnet;
  const dues = C ? C.aReprendre(store()).filter(e => items.some(s => s.id === e.id)) : [];
  host.innerHTML = '<div class="pc-bloc"><h3>' + (good === items.length ? "Toutes les compétences sont solides" : good ? "Encore " + pluriel(items.length - good, "compétence") + " à consolider" : pluriel(items.length, "compétence") + " à maîtriser") + '</h3><p class="subtle">Les nombres changent à chaque fois et chaque réponse est corrigée tout de suite. Avec au moins trois bonnes réponses, une compétence devient solide.</p>' +
    '<div class="tq-suite"><button type="button" class="btn primary" data-tout>' + icon("melange") + ' Tout le chapitre, 10 questions</button>' + (dues.length ? '<button type="button" class="btn ghost" data-dues>' + icon("carnet") + ' Reprendre ' + pluriel(dues.length, "erreur") + '</button>' : "") + '</div>' +
    '<div class="tr-liste">' + items.map(s => '<button type="button" class="tr-comp' + (solid(s.id) ? " solide" : "") + '" data-skill="' + s.id + '"><span>' + titre(s.titre) + '</span>' + dots(s.id) + '</button>').join("") + '</div></div>';
  const lance = o => { root.MathEvoNav.go("training"); start({ ...o, retour: id }); };
  host.querySelector("[data-tout]").onclick = () => lance({ mode: items.length > 1 ? "chapter" : "skill", ids: items.map(s => s.id) });
  const reprendre = host.querySelector("[data-dues]"); if (reprendre) reprendre.onclick = () => lance({ mode: "carnet", items: dues.slice(0, 10).map(C.question) });
  host.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => lance({ mode: "skill", ids: [b.dataset.skill] }); });
  typeset(host);
}

/* ---------- Carnet d'erreurs ---------- */
function showCarnet(fait) {
  stopClock(); session = null; busy(true);
  const C = root.MathEvoCarnet, box = host(), list = C.liste(store()).filter(e => E.skills.some(s => s.id === e.id)), dues = list.filter(e => e.j <= C.jour()), lot = (dues.length ? dues : list).slice(0, 10), corrigees = Number(store().corrigees) || 0;
  const parChapitre = new Map(); list.forEach(e => { const t = E.skills.find(s => s.id === e.id).topic; if (!parChapitre.has(t)) parChapitre.set(t, []); parChapitre.get(t).push(e); });
  const ligne = e => { const q = E.question(e.id, e.s, e.d || 1); return '<li class="ce-erreur"><div class="ce-enonce">' + rich(q.q) + '</div><div class="ce-rep">' + (e.r ? '<span>Tu avais répondu</span> <b class="non">' + (q.type === "choix" ? says(q.choix[Number(e.r)]?.texte || "") : "$" + esc(root.MathEvoClavier.enTex(e.r)) + "$") + '</b>' : '<span>Tu n’avais pas répondu.</span>') + '</div><div class="ce-pied"><span class="ce-etapes" role="img" aria-label="' + pluriel(e.p || 0, "réussite") + ' sur ' + C.DELAIS.length + '">' + C.DELAIS.map((_, k) => '<i class="' + (k < (e.p || 0) ? "ok" : "") + '"></i>').join("") + '</span><small>' + C.quand(e) + '</small><button type="button" class="text-btn" data-refaire="' + esc(e.cle) + '">Refaire maintenant</button></div></li>'; };
  box.innerHTML = '<div class="tr-seance ce"><div class="tr-barre"><button type="button" class="text-btn" data-quit>← Entraînement</button></div>' +
    '<article class="feuille ce-tete"><p class="feuille-titre">Carnet d’erreurs</p>' + (fait ? '<p class="ce-fait"><b>' + fait.good + "/" + fait.total + '</b> ' + (fait.good === fait.total ? "Tout est corrigé, bien joué." : "Ce qui résiste reviendra demain.") + '</p>' : "") +
      '<p>' + (list.length ? "Chaque question manquée revient le lendemain, puis trois jours et une semaine après, avec d’autres nombres. Trois réussites, et elle sort du carnet." : "Ton carnet est vide. Les questions que tu manques à l’entraînement ou en contrôle viendront se ranger ici, et reviendront au bon moment.") + '</p>' +
      '<div class="ce-chiffres"><span><b>' + dues.length + '</b> à reprendre aujourd’hui</span><span><b>' + list.length + '</b> en mémoire</span><span><b>' + corrigees + '</b> ' + (corrigees > 1 ? "corrigées" : "corrigée") + ' pour de bon</span></div>' +
      (list.length ? '<div class="tq-suite"><button type="button" class="btn primary" data-tout>' + (dues.length ? "Reprendre " + pluriel(lot.length, "question") : "M’avancer : reprendre " + pluriel(lot.length, "question")) + '</button></div>' : '<div class="tq-suite"><button type="button" class="btn primary" data-quit2>Faire une série</button></div>') + '</article>' +
    [...parChapitre].map(([t, l]) => '<section class="ce-chapitre ' + V.duTheme(topicOf(t)).classe + '"><h3><span class="tuile">' + V.svg(t) + '</span>' + titre(topicTitle(t) || "Bases") + ' <small>' + pluriel(l.length, "question") + '</small></h3><ul>' + l.slice(0, 6).map(ligne).join("") + '</ul></section>').join("") + '</div>';
  const lance = es => start({ mode: "carnet", items: es.map(C.question) });
  box.querySelectorAll("[data-quit],[data-quit2]").forEach(b => { b.onclick = () => renderHome({ back: true }); });
  const tout = box.querySelector("[data-tout]"); if (tout) tout.onclick = () => lance(lot);
  box.querySelectorAll("[data-refaire]").forEach(b => { b.onclick = () => { const e = list.find(x => x.cle === b.dataset.refaire); if (e) lance([e]); }; });
  typeset(box); root.scrollTo({ top: 0, behavior: "instant" });
}

/* ---------- Défi : verdict ---------- */
function finishDefi(s, good, total) {
  const D = root.MathEvoDefis, box = host(), d = s.defi, secondes = Math.round(s.fini || (Date.now() - s.debut) / 1000), complet = total >= s.plan.length, v = complet ? D.gagne(good, secondes, d) : -1, nom = esc(D.nomDe(d)), rates = s.results.filter(r => !r.ok);
  session = null;
  const carte = (qui, j, t, on) => '<div class="df-joueur' + (on ? " gagne" : "") + '"><span>' + qui + '</span><b>' + j + "/" + s.plan.length + '</b><small>' + D.duree(t) + '</small></div>';
  box.innerHTML = '<div class="tr-bilan feuille"><p class="feuille-titre">Verdict</p><h2 class="df-verdict">' + (!complet ? "Défi abandonné" : v > 0 ? "Tu gagnes !" : v === 0 ? "Égalité parfaite" : "<span>" + nom + "</span> <span>garde l’avantage</span>") + '</h2><div class="df-duel">' + carte("Toi", good, secondes, v > 0) + '<i aria-hidden="true">contre</i>' + carte(nom, d.juste, d.secondes, v < 0) + '</div>' +
    (rates.length ? '<h3>Ce qui t’a échappé</h3><div class="tr-liste">' + [...new Map(rates.map(r => [r.id, r.titre]))].map(([id, n]) => '<button type="button" class="tr-comp" data-skill="' + id + '"><span>' + titre(n) + '</span>' + dots(id) + '</button>').join("") + '</div>' : "") +
    '<div class="tq-suite">' + (complet ? '<button type="button" class="btn primary" data-renvoi>' + icon("duel") + (v > 0 ? " Renvoyer le défi" : " Défier un autre ami") + '</button>' : "") + '<button type="button" class="btn ' + (complet ? "ghost" : "primary") + '" data-encore>Retenter ma chance</button><button type="button" class="btn ghost" data-app>Découvrir MathEvo</button></div></div>';
  box.querySelectorAll(".tr-liste").forEach(typeset);
  const renvoi = box.querySelector("[data-renvoi]"); if (renvoi) renvoi.onclick = () => D.partage({ items: d.items, niveau: d.niveau || level, juste: good, secondes });
  box.querySelector("[data-encore]").onclick = () => startDefi(d);
  // Un nouveau venu passe par l'accueil guidé ; un élève retrouve sa page.
  box.querySelector("[data-app]").onclick = () => { let vu = true; try { vu = !!root.localStorage.getItem("mathevo_accueil_v1"); } catch (error) { /* stockage indisponible */ } root.MathEvoNav.go("home"); if (!vu) root.MathEvoIntro?.start(); };
  box.querySelectorAll("[data-skill]").forEach(b => { b.onclick = () => start({ mode: "skill", ids: [b.dataset.skill] }); });
  root.scrollTo({ top: 0, behavior: "instant" });
}
function startDefi(d) { if (d.niveau && !App().level()) level = d.niveau; start({ mode: "defi", items: d.items, defi: d }); }

root.MathEvoTraining = {
  nameOf, startDefi, showCarnet, panneau, solid,
  startSkill: id => { if (!E.skills.some(s => s.id === id)) return false; root.MathEvoNav.go("training"); start({ mode: "skill", ids: [id] }); return true; },
  show: () => { if (!session) { level = App().level() || level; renderHome(); } },
  // Où en est l'élève, pour la barre du haut.
  level: () => nameOf(level),
  inSession: () => !!session,
  leave: () => { stopClock(); session = null; },
  // Séance sur un chapitre, depuis un cours ou un exercice.
  forTopic: id => E.skills.filter(s => s.topic === id),
  startTopic: id => { const ids = E.skills.filter(s => s.topic === id).map(s => s.id); if (!ids.length) return false; level = App().level() || E.skills.find(s => s.id === ids[0]).niveaux[0]; start({ mode: ids.length > 1 ? "chapter" : "skill", ids }); return true; },
  skillsOf, mount, make, record,
  daily: lvl => make(queue(skillsOf(lvl).map(s => s.id), 1)[0])
};
})(typeof globalThis !== "undefined" ? globalThis : this);
