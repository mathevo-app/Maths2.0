/* Atelier de sujets : importer un sujet (lien, fichier, bibliothèque), le découper en exercices et travailler chacun
   avec l'IA. Les pages restent sur l'appareil (IndexedDB) ; seul le texte utile est gardé avec la progression locale.
   app.js fournit l'état et l'envoi à l'IA (MathEvoExamBridge). */
(function (root) {
"use strict";

/* ---------- Découpage en exercices (fonctions pures, testées) ---------- */
const TITLES = [
  /^\s*(exercice|exercise)\s*(?:n\s*[°o]\s*)?(\d{1,2}|[ivx]{1,5}|[a-h])\b/i,
  /^\s*(probl[èe]me)\s*(?:n\s*[°o]\s*)?(\d{1,2}|[ivx]{1,5}|[a-h])?\b/i,
  /^\s*(partie)\s*(\d{1,2}|[ivx]{1,5}|[a-h])\b/i
];
const pointsOf = line => { const m = line.match(/(\d{1,2}(?:[.,]\d+)?)\s*(?:points?|pts?)\b/i); return m ? Number(m[1].replace(",", ".")) : null; };

/* pages : [[ligne, …], …]. Rend [{ titre, points, pages: [1, 2], texte }]. Le premier type de titre qui apparaît au
   moins deux fois (ou une fois « Exercice ») sert de découpe ; sinon le sujet reste entier. */
function split(pages) {
  const lines = pages.flatMap((page, i) => page.map(text => ({ text, page: i + 1 })));
  const whole = [{ titre: "Sujet entier", points: null, pages: pages.map((_, i) => i + 1), texte: lines.map(l => l.text).join("\n") }];
  for (const pattern of TITLES) {
    const seen = new Set(), starts = [];
    lines.forEach((line, i) => {
      const m = line.text.match(pattern);
      // Un renvoi dans une phrase (« exercice 2 ci-dessous, on… ») n'est pas un titre.
      if (!m || line.text.length > 110 || /[a-zà-ÿ]{3,}\s+[a-zà-ÿ]{2,}\s+[a-zà-ÿ]{3,}\s+[a-zà-ÿ]{2,}\s+[a-zà-ÿ]{3,}\s+[a-zà-ÿ]{2,}/i.test(line.text.slice(m[0].length).replace(/\([^)]*\)/g, ""))) return;
      const key = (m[1] + (m[2] || "")).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key); starts.push(i);
    });
    if (starts.length < 2 && !(starts.length === 1 && pattern === TITLES[0])) continue;
    // Ce qui précède le premier exercice compte s’il s’agit d’une vraie partie (un QCM par exemple), pas de la page de garde.
    const before = lines.slice(0, starts[0]), first = before.findIndex(l => /^\s*(premi[èe]re partie|partie\s*(1|I|A)\b|automatismes)/i.test(l.text) && (l.page > 1 || lines[starts[0]].page === 1));
    const intro = first >= 0 ? before.slice(first) : [], size = intro.reduce((s, l) => s + l.text.length, 0);
    const opening = size > 200 ? [{ titre: /automatismes/i.test(intro.slice(0, 4).map(l => l.text).join(" ")) ? "Automatismes" : "Première partie", points: pointsOf(intro[0].text) ?? pointsOf(intro[1]?.text || ""), pages: [...new Set(intro.map(l => l.page))], texte: intro.map(l => l.text).join("\n") }] : [];
    return opening.concat(starts.map((start, n) => {
      const end = n + 1 < starts.length ? starts[n + 1] : lines.length, own = lines.slice(start, end);
      const m = own[0].text.match(pattern), points = pointsOf(own[0].text) ?? pointsOf(own[1]?.text || "");
      const name = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() + (m[2] ? " " + m[2].toUpperCase() : "");
      // Une page où il ne reste que l'en-tête avant l'exercice suivant ne lui appartient pas.
      const wanted = [...new Set(own.map(l => l.page))].filter((page, i, all) => i === 0 || i < all.length - 1 || own.filter(l => l.page === page).reduce((s, l) => s + l.text.length, 0) > 90);
      return { titre: name, points, pages: wanted, texte: own.map(l => l.text).join("\n") };
    }));
  }
  return whole;
}

// Les morceaux de texte d'une page PDF sont remis en lignes d'après leur hauteur.
function linesOf(items) {
  const rows = [];
  for (const item of items) {
    if (!item.str || !item.transform) continue;
    const y = item.transform[5], x = item.transform[4];
    let row = rows.find(r => Math.abs(r.y - y) < 3.5);
    if (!row) rows.push(row = { y, parts: [] });
    row.parts.push({ x, end: x + (item.width || 0), text: item.str });
  }
  return rows.sort((a, b) => b.y - a.y).map(row => {
    let text = "", last = null;
    for (const part of row.parts.sort((a, b) => a.x - b.x)) { text += (last !== null && part.x - last > 1.2 && !/\s$/.test(text) && !/^\s/.test(part.text) ? " " : "") + part.text; last = part.end; }
    return text.replace(/\s+/g, " ").trim();
  }).filter(Boolean);
}

const api = { split, linesOf, pointsOf };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.MathEvoSujets = api;
const doc = root.document;
if (!doc) return;

/* ---------- Bibliothèque : adresses officielles ou publiques, vérifiées le 22 déc. 2026 ---------- */
const GOUV = "https://www.education.gouv.fr/sites/default/files/document/";
const LIBRARY = [
  { niveaux: ["Première"], titre: "Épreuve anticipée 2026, avec spécialité maths", source: "education.gouv.fr", url: GOUV + "baccalaureat-general-2026-mathematiques-epreuve-anticipee-pour-les-candidats-avec-enseignements-de.pdf" },
  { niveaux: ["Première"], titre: "Épreuve anticipée 2026, sans spécialité maths", source: "education.gouv.fr", url: GOUV + "baccalaureat-general-2026-mathematiques-epreuve-anticipee-pour-les-candidats-sans-enseignements-de.pdf" },
  { niveaux: ["Première"], titre: "Épreuve anticipée 2026, voie technologique", source: "education.gouv.fr", url: GOUV + "baccalaureat-technologique-2026-mathematiques-epreuve-anticipee-517406.pdf" },
  { niveaux: ["Terminale"], titre: "Bac 2026 spécialité maths, jour 1", source: "sujetdebac.fr", url: "https://www.sujetdebac.fr/annales-pdf/2026/spe-mathematiques-2026-metropole-1-sujet-officiel.pdf" },
  { niveaux: ["Terminale"], titre: "Bac 2026 spécialité maths, jour 2", source: "sujetdebac.fr", url: "https://www.sujetdebac.fr/annales-pdf/2026/spe-mathematiques-2026-metropole-2-sujet-officiel.pdf" },
  { niveaux: ["Terminale"], titre: "Tous les sujets du bac 2026", source: "apmep.fr", url: "https://www.apmep.fr/Annee-2026", page: true },
  { niveaux: ["Terminale"], titre: "Tous les sujets du bac 2025", source: "apmep.fr", url: "https://www.apmep.fr/Annee-2025", page: true },
  { niveaux: ["Première"], titre: "Tous les sujets de l’épreuve anticipée 2026", source: "apmep.fr", url: "https://www.apmep.fr/Epreuve-anticipee-2026", page: true },
  { niveaux: ["3ème"], titre: "Tous les sujets du brevet 2026", source: "apmep.fr", url: "https://www.apmep.fr/Brevets-2026", page: true },
  { niveaux: ["3ème"], titre: "Tous les sujets du brevet 2025", source: "apmep.fr", url: "https://www.apmep.fr/Brevet-2025", page: true },
  { niveaux: ["Sup", "Spé"], titre: "Concours CCINP, filière MPI", source: "concours-commun-inp.fr", url: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-mpi.html", page: true },
  { niveaux: ["Sup", "Spé"], titre: "Concours CCINP, filière MP", source: "concours-commun-inp.fr", url: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-mp.html", page: true },
  { niveaux: ["Sup", "Spé"], titre: "Concours CentraleSupélec", source: "concours-centrale-supelec.fr", url: "https://www.concours-centrale-supelec.fr/sujets-rapports", page: true }
];

const B = () => root.MathEvoExamBridge, $ = id => doc.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const status = text => { const node = $("examImportStatus"); if (node) node.textContent = text; };

/* ---------- Pages gardées sur l'appareil ---------- */
const memory = new Map();
const base = () => new Promise((resolve, reject) => {
  const request = root.indexedDB.open("mathevo-sujets", 1);
  request.onupgradeneeded = () => request.result.createObjectStore("pages");
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
async function keepPages(id, pages) {
  memory.clear(); memory.set(id, pages);
  try {
    const db = await base(), t = db.transaction("pages", "readwrite"), store = t.objectStore("pages");
    // Un seul sujet à la fois : l'ancien libère la place.
    store.clear(); store.put(pages, id);
    await new Promise((resolve, reject) => { t.oncomplete = resolve; t.onerror = t.onabort = () => reject(t.error); });
    db.close();
  } catch (error) { console.warn("Pages du sujet gardées en mémoire seulement", error); }
}
async function readPages(id) {
  if (memory.has(id)) return memory.get(id);
  try {
    const db = await base(), request = db.transaction("pages").objectStore("pages").get(id);
    const pages = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    db.close();
    if (Array.isArray(pages)) memory.set(id, pages);
    return pages || [];
  } catch (error) { return []; }
}

/* ---------- Lecture d'un fichier ---------- */
const MAX_PAGES = 30, WIDTH = 1000;
async function pdfReady() {
  for (let i = 0; i < 40 && !root.pdfjsLib; i++) await new Promise(r => setTimeout(r, 200));
  if (!root.pdfjsLib) throw new Error("Le lecteur de PDF n’est pas chargé. Vérifie ta connexion, puis réessaie.");
  root.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  return root.pdfjsLib;
}
async function readPdf(data) {
  const lib = await pdfReady();
  let pdf;
  try { pdf = await lib.getDocument({ data, isEvalSupported: false }).promise; }
  catch (error) { throw new Error(/password/i.test(String(error?.name)) ? "Ce PDF est protégé par un mot de passe." : "Ce PDF n’a pas pu être lu."); }
  if (pdf.numPages > MAX_PAGES) throw new Error("Ce document a " + pdf.numPages + " pages : le maximum est " + MAX_PAGES + ".");
  const images = [], lines = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    status("Lecture de la page " + n + " sur " + pdf.numPages + "…");
    const page = await pdf.getPage(n), size = page.getViewport({ scale: 1 }), viewport = page.getViewport({ scale: Math.min(WIDTH / size.width, 1500 / size.height) });
    const canvas = doc.createElement("canvas"); canvas.width = Math.round(viewport.width); canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    images.push(canvas.toDataURL("image/jpeg", .72));
    lines.push(linesOf((await page.getTextContent()).items));
  }
  return { images, lines };
}
async function open(file, info) {
  const pdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
  if (file.size > (pdf ? 25 : 10) * 1024 * 1024) throw new Error(pdf ? "Fichier limité à 25 Mo." : "Fichier limité à 10 Mo.");
  const read = pdf ? await readPdf(await file.arrayBuffer()) : { images: [await B().resizeImage(file)], lines: [[]] };
  const id = "exam-" + Date.now(), text = read.lines.map(p => p.join("\n")).join("\n\n");
  await keepPages(id, read.images);
  // Le texte des formules est souvent abîmé dans un PDF : il accompagne les images, il ne les remplace pas.
  B().setExam({ id, source: "imported", title: info?.title || file.name || "Sujet importé", url: info?.url || "", level: B().level(), createdAt: Date.now(), pageCount: read.images.length, parts: split(read.lines).map(p => ({ ...p, texte: p.texte.slice(0, 7000) })), scanned: text.replace(/\s/g, "").length < 80 * read.images.length });
  current = 0;
  status((info?.title || file.name) + " · " + read.images.length + " page" + (read.images.length > 1 ? "s" : ""));
  B().toast("Sujet prêt.");
  $("examStudio")?.scrollIntoView({ block: "start", behavior: root.MathEvoPrefs.scrollBehavior() });
}

/* ---------- Import depuis un lien ---------- */
const serverUrl = () => String(root.MATHS4_AI_ENDPOINT || "").replace(/\/api\/tutor$/, "/api/subject");
async function direct(url) {
  const control = new AbortController(), timer = setTimeout(() => control.abort(), 8000);
  try {
    const response = await fetch(url, { mode: "cors", credentials: "omit", signal: control.signal });
    const blob = response.ok ? await response.blob() : null;
    if (!blob || !(await blob.slice(0, 1024).text()).includes("%PDF-")) return null;
    return new File([blob], "sujet.pdf", { type: "application/pdf" });
  } catch (error) { return null; } finally { clearTimeout(timer); }
}
class ImportError extends Error { constructor(message, action) { super(message); this.action = action; } }
async function throughServer(url) {
  const token = root.Maths2Account?.accessToken;
  if (!token) throw new ImportError("Ce site n’autorise pas l’import direct. Avec un compte gratuit, MathEvo va chercher le sujet pour toi.", "account");
  let response;
  try { response = await fetch(serverUrl(), { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ url }) }); }
  catch (error) { throw new ImportError("Le service d’import ne répond pas. Télécharge le sujet, puis choisis le fichier.", "file"); }
  const type = response.headers.get("Content-Type") || "";
  if (type.includes("json")) {
    const data = await response.json().catch(() => ({}));
    if (data.links) return { links: data.links };
    throw new ImportError(response.status === 404 && /route inconnue/i.test(data.error || "") ? "Le service d’import n’est pas encore activé. Télécharge le sujet, puis choisis le fichier." : data.error || "Import impossible.", response.status === 401 ? "account" : "file");
  }
  if (!response.ok) throw new ImportError("Import impossible pour le moment.", "file");
  const blob = await response.blob();
  return { file: new File([blob], type.includes("pdf") ? "sujet.pdf" : "sujet.jpg", { type: type.split(";")[0] }) };
}
let working = false;
async function importUrl(raw, title) {
  if (working) return;
  let url;
  try { url = new URL(String(raw).trim()); if (url.protocol !== "https:") throw 0; } catch (error) { B().toast("Colle une adresse complète, qui commence par https://."); return; }
  working = true; choices([]); notice("");
  $("examsImport")?.classList.add("is-loading");
  status("Je vais chercher le sujet…");
  try {
    const name = title || decodeURIComponent(url.pathname.split("/").pop() || url.hostname).replace(/\.pdf$/i, "").replace(/[-_]+/g, " ") || url.hostname;
    const file = await direct(url.href);
    const found = file ? { file } : await throughServer(url.href);
    if (found.links) { status(found.links.length + (found.links.length > 1 ? " sujets trouvés" : " sujet trouvé") + " sur cette page."); choices(found.links); }
    else await open(found.file, { title: name, url: url.href });
  } catch (error) {
    status("Import impossible"); notice(error.message || "Import impossible.", error.action, url.href);
  } finally { working = false; $("examsImport")?.classList.remove("is-loading"); }
}
function notice(message, action, url) {
  const box = $("examNotice"); if (!box) return;
  box.hidden = !message;
  box.innerHTML = message ? '<p>' + esc(message) + '</p><div class="tq-suite">' + (action === "account" ? '<button type="button" class="btn primary" data-import-account>Me connecter ou créer un compte</button>' : "") + (url ? '<a class="btn ghost" target="_blank" rel="noopener noreferrer" href="' + esc(url) + '">Ouvrir le sujet dans un onglet</a>' : "") + '</div>' : "";
  const account = box.querySelector("[data-import-account]"); if (account) account.onclick = () => $("accountOpen")?.click();
}
function choices(links) {
  const box = $("examChoices"); if (!box) return;
  box.hidden = !links.length;
  if (!links.length) { box.innerHTML = ""; return; }
  box.innerHTML = '<label class="tq-label" for="examFilter">Quel sujet veux-tu ouvrir ?</label><input id="examFilter" type="search" placeholder="Filtrer : 2026, métropole, corrigé…"><div class="sujet-liens">' + links.map((l, i) => '<button type="button" data-link="' + i + '">' + esc(l.title) + '</button>').join("") + '</div>';
  const plain = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  $("examFilter").oninput = event => { const words = plain(event.target.value).split(/\s+/).filter(Boolean); box.querySelectorAll("[data-link]").forEach(b => { const l = links[b.dataset.link], text = plain(l.title + " " + l.url); b.hidden = !words.every(w => text.includes(w)); }); };
  box.querySelectorAll("[data-link]").forEach(b => { b.onclick = () => importUrl(links[b.dataset.link].url, links[b.dataset.link].title); });
}

/* ---------- Atelier : le sujet, exercice par exercice ---------- */
let current = 0;
const ACTIONS = [
  ["start", "Par où commencer ?", "Un indice, sans la solution"],
  ["method", "Quelles méthodes utiliser ?", "Le cours et les réflexes nécessaires"],
  ["solve", "Corrigé détaillé", "Chaque question, rédigée et justifiée"],
  ["check", "Corriger ma réponse", "Ce que j’ai écrit dans ma copie"],
  ["twin", "Un exercice jumeau", "Pour refaire avec d’autres données"]
];
function render() {
  const exam = B()?.exam(), host = $("examStudio"); if (!host) return;
  library();
  const mine = exam && exam.parts;
  host.hidden = !mine;
  if (!mine) { host.innerHTML = ""; return; }
  current = Math.min(current, exam.parts.length - 1);
  const part = exam.parts[current];
  host.innerHTML = '<div class="studio-tete"><div><h2>' + esc(exam.title) + '</h2><p class="subtle">' + exam.pageCount + ' page' + (exam.pageCount > 1 ? "s" : "") + (exam.url ? ' · <a href="' + esc(exam.url) + '" target="_blank" rel="noopener noreferrer">voir la source</a>' : "") + '</p></div><button type="button" class="btn ghost" data-close>Fermer le sujet</button></div>' +
    (exam.parts.length > 1 ? '<div class="tr-niveaux studio-parties" role="group" aria-label="Exercices du sujet">' + exam.parts.map((p, i) => '<button type="button" data-part="' + i + '"' + (i === current ? ' class="active" aria-pressed="true"' : "") + '>' + esc(p.titre) + (p.points ? ' <small>' + String(p.points).replace(".", ",") + ' pt' + (p.points > 1 ? "s" : "") + '</small>' : "") + '</button>').join("") + '</div>' : "") +
    '<div class="studio-corps"><div class="studio-pages" id="studioPages" tabindex="0" aria-label="Pages du sujet"><p class="subtle">Chargement des pages…</p></div>' +
    '<div class="studio-aide"><h3>' + (exam.parts.length > 1 ? "Aide pour : " + esc(part.titre) : "Travailler ce sujet") + '</h3>' + ACTIONS.map(([key, title, text]) => '<button type="button" class="studio-action" data-ask="' + key + '"><b>' + title + '</b><span>' + text + '</span></button>').join("") + '<p class="subtle">Le tuteur lit les pages de l’exercice choisi. Il peut se tromper : vérifie ses calculs.</p></div></div>';
  host.querySelector("[data-close]").onclick = () => { B().setExam(null); };
  host.querySelectorAll("[data-part]").forEach(b => { b.onclick = () => { current = Number(b.dataset.part); render(); }; });
  host.querySelectorAll("[data-ask]").forEach(b => { b.onclick = () => ask(b.dataset.ask); });
  readPages(exam.id).then(pages => {
    const box = $("studioPages"); if (!box || B().exam()?.id !== exam.id) return;
    const wanted = part.pages.filter(n => pages[n - 1]);
    box.innerHTML = wanted.length ? wanted.map(n => '<img alt="Page ' + n + ' du sujet" src="' + pages[n - 1] + '">').join("") : '<p class="subtle">Les pages de ce sujet ne sont plus sur cet appareil. Importe-le de nouveau pour les revoir.</p>';
  });
}
async function ask(action) {
  const bridge = B(), exam = bridge.exam(), part = exam.parts[current];
  if (!bridge.allowed("L’aide sur les sujets")) return;
  const answer = String($("examAnswer")?.value || "").trim();
  if (action === "check" && !answer) { bridge.toast("Écris d’abord ta réponse dans « Ta copie », plus bas."); $("examAnswer")?.focus(); return; }
  const pages = await readPages(exam.id), own = part.pages.filter(n => pages[n - 1]).slice(0, 6);
  const image = own.length ? await bridge.sheet(own.map(n => ({ src: pages[n - 1], label: "SUJET · page " + n }))) : null;
  const name = "« " + part.titre + " » du sujet « " + exam.title + " »", only = exam.parts.length > 1 ? " Ne traite que cet exercice, même si d’autres apparaissent sur les pages." : "";
  const prompts = {
    start: "Je commence " + name + "." + only + " Dis-moi en une phrase ce qui est demandé, puis donne-moi un premier indice pour la première question, sans la solution.",
    method: "Pour " + name + ", indique question par question le chapitre concerné, le théorème ou la méthode à utiliser et le piège à éviter." + only + " Ne fais pas les calculs.",
    solve: "Rédige le corrigé complet de " + name + "." + only + " Reprends les questions dans l’ordre avec leur numéro, justifie chaque étape comme dans une copie d’examen et encadre chaque résultat. Si une partie de l’énoncé est illisible, dis-le au lieu de l’inventer.",
    check: "Corrige ma réponse à " + name + "." + only + " Attribue les points question par question" + (part.points ? " sur " + part.points + " points" : "") + ", cite la première erreur, explique-la, puis donne la correction et une priorité de travail.\n\nMa réponse :\n" + answer,
    twin: "Invente un exercice jumeau de " + name + " : mêmes notions, même difficulté, mêmes types de questions, mais avec d’autres données." + only + " Vérifie que les calculs tombent juste. Ne donne pas le corrigé, propose-le seulement à la fin."
  };
  bridge.ask({ text: prompts[action], image, solution: action === "solve", mode: action === "method" ? "concept" : action === "check" ? "exam" : "tutor",
    context: { type: "subject", title: part.titre + " · " + exam.title, level: exam.level, question: part.texte.slice(0, 6000), action } });
}

function library() {
  const host = $("examLibrary"); if (!host) return;
  const tous = B().sansNiveau(), level = tous ? "" : B().level(), list = tous ? LIBRARY : LIBRARY.filter(s => s.niveaux.includes(level));
  host.hidden = !list.length;
  if (host.dataset.level === level) return;
  host.dataset.level = level;
  host.innerHTML = '<h3>Ouvrir en un clic</h3><div class="sujet-cartes">' + list.map((s, i) => '<button type="button" data-lib="' + i + '"><b>' + esc(s.titre) + '</b><span>' + (s.page ? "Choisir dans la liste · " : "") + esc(s.source) + '</span></button>').join("") + '</div>';
  host.querySelectorAll("[data-lib]").forEach(b => { b.onclick = () => importUrl(list[b.dataset.lib].url, list[b.dataset.lib].titre); });
}

async function importFile(file) {
  notice(""); choices([]);
  try { status("Lecture du fichier…"); await open(file); } catch (error) { status("Import impossible"); notice(error.message || "Impossible de lire ce fichier."); }
}
Object.assign(api, { LIBRARY, render, importUrl, importFile, readPages });
})(typeof globalThis !== "undefined" ? globalThis : this);
