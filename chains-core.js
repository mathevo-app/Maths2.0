/* Structure « cours → exercice type corrigé → entraînement en chaîne », et parcours Maths Expertes.
   Chargé après exercise-families.js. Les fichiers chains-*.js suivants utilisent window.MathEvoContentKit.
   Ces cours et exercices sont rédigés en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const DIFFICULTY = { F: "Facile", I: "Intermédiaire", A: "Avancé" };
const KINDS = { app: "Application", comp: "Compréhension", dem: "Démonstration", meth: "Choix de méthode", piege: "Piège classique", syn: "Synthèse",
  pb: "Problème", vf: "Vrai ou faux", ouv: "Problème ouvert", algo: "Algorithmique", err: "Trouver l’erreur" };
window.CHAINS = {};

const topicOf = id => {
  const found = window.TOPICS.find(t => t.id === id);
  if (!found) throw new Error("Notion inconnue : " + id);
  return found;
};
const exerciseLevel = t => t.level === "Prépa" || t.level === "Lycée" ? "" : t.level;
const theorem = ([title, statement, steps]) => ({ title, statement, proof: steps.map(([head, body]) => "**" + head + ".** " + body).join("\n\n") });

/* Crée une notion, ou remplace le cours d'une notion existante (identifiant et exercices conservés). */
function course(c) {
  const data = {
    id: c.id, title: c.title, category: c.category, level: c.level, chapter: c.category + " — " + c.title, summary: c.summary,
    definitions: c.defs, properties: c.props, theorems: c.theorems.map(theorem), methods: c.methods, commonErrors: c.errors,
    example: c.example, prerequisites: c.needs || [], lessonSections: c.sections.map(([title, body]) => ({ title, body })),
    counterExamples: c.counter
  };
  const existing = window.TOPICS.find(t => t.id === c.id);
  if (existing) Object.assign(existing, data);
  else window.TOPICS.push(data);
  for (const [front, back] of c.cards || []) window.FLASHCARDS.push({ topic: c.id, front, back });
  (c.auto || []).forEach(([question, answer], i) => window.AUTOMATISMES.push({ id: "q2-" + c.id + "-" + i, topic: c.id, question, answer }));
}

/* Approfondit un cours existant sans rien retirer. */
function extend(id, more) {
  const t = topicOf(id);
  t.lessonSections = [...t.lessonSections, ...(more.sections || []).map(([title, body]) => ({ title, body }))];
  t.definitions = [...t.definitions, ...(more.defs || [])];
  t.properties = [...t.properties, ...(more.props || [])];
  t.theorems = [...t.theorems, ...(more.theorems || []).map(theorem)];
  t.methods = [...t.methods, ...(more.methods || [])];
  t.commonErrors = [...t.commonErrors, ...(more.errors || [])];
  t.counterExamples = [...(t.counterExamples || []), ...(more.counter || [])];
}

/* Les titres et les indices sont du texte : hors formules, « e^{2x} » ou « u_n » s'écrivent en exposants et indices. */
const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "−": "⁻", "-": "⁻", n: "ⁿ", x: "ˣ", i: "ⁱ", a: "ᵃ", k: "ᵏ", t: "ᵗ", r: "ʳ", u: "ᵘ", T: "ᵀ", "θ": "ᶿ" };
const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", "+": "₊", "−": "₋", n: "ₙ", k: "ₖ", i: "ᵢ" };
const raise = (mark, table) => (match, braced, single) => {
  const inner = braced ?? single, chars = [...inner];
  return chars.every(c => table[c]) ? chars.map(c => table[c]).join("") : mark + "(" + inner + ")";
};
const readable = text => String(text).split("$").map((part, i) => i % 2 ? part : part
  .replace(/\^(?:\{([^}]*)\}|(\d+|[A-Za-zθ]))/g, raise("^", SUP))
  .replace(/_(?:\{([^}]*)\}|(\d+|[nki]))/g, raise("_", SUB))).join("$");

function create(t, id, [d, kind, title, question, hint1, hint2, steps, check]) {
  window.EXERCISES.push({
    id, topic: t.id, category: t.category, level: exerciseLevel(t), difficulty: DIFFICULTY[d], kind: KINDS[kind],
    title: readable(title), question, hints: [readable(hint1), readable(hint2)], solutionSteps: steps, answer: steps[steps.length - 1],
    check: check || "Reprends chaque étape et vérifie que ses hypothèses sont bien réunies.", frOnly: true
  });
  return id;
}

/* items : le premier est l'exercice type, les suivants forment la chaîne, dans l'ordre.
   Chaque élément est soit l'identifiant d'un exercice déjà présent, soit
   [difficulté, nature, titre, énoncé, indice 1, indice 2, [étapes de la correction], vérification]. */
function chain(topicId, items) {
  const t = topicOf(topicId);
  const ids = items.map((item, i) => {
    if (typeof item === "string") {
      const existing = window.EXERCISES.find(e => e.id === item);
      if (!existing) throw new Error("Exercice inconnu : " + item);
      return item;
    }
    return create(t, "c-" + topicId + "-" + i, item);
  });
  window.CHAINS[topicId] = { type: ids[0], items: ids.slice(1) };
}

/* Complète une chaîne déjà publiée. Les identifiants existants ne changent pas (la progression des élèves
   y est rattachée) ; les ajouts se placent à la fin de leur niveau de difficulté. */
function add(topicId, items) {
  const t = topicOf(topicId), data = window.CHAINS[topicId];
  const order = Object.values(DIFFICULTY);
  const rank = id => order.indexOf(window.EXERCISES.find(e => e.id === id).difficulty);
  const added = items.map((item, i) => create(t, "c-" + topicId + "-n" + (i + 1), item));
  data.items = [...data.items, ...added].sort((a, b) => rank(a) - rank(b));
}

/* Écriture compacte, un exercice par ligne :
   difficulté :: nature :: titre :: énoncé :: indice 1 :: indice 2 :: étape ;; étape */
const CODES = { a: "app", c: "comp", d: "dem", m: "meth", p: "piege", s: "syn", b: "pb", v: "vf", o: "ouv", y: "algo", e: "err" };
const rows = text => text.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
  const part = line.split(" :: ");
  if (part.length !== 7 || !DIFFICULTY[part[0]] || !CODES[part[1]]) throw new Error("Ligne mal formée : " + line.slice(0, 80));
  const [d, k, title, question, hint1, hint2, steps] = part;
  return [d, CODES[k], title, question, hint1, hint2, steps.split(" ;; ")];
});

// Rang de difficulté d'un exercice. La liste ne fait que s'allonger ici : chaque exercice n'est lu qu'une fois.
const ORDER = Object.values(DIFFICULTY), ranks = new Map(); let read = 0;
function rank(id) {
  for (; read < window.EXERCISES.length; read++) { const e = window.EXERCISES[read]; if (!ranks.has(e.id)) ranks.set(e.id, ORDER.indexOf(e.difficulty)); }
  return ranks.get(id);
}

/* Complète un thème. La première ligne est l'exercice type ; aux suivantes s'ajoutent les exercices déjà
   écrits pour ce thème (et une seule variante de chaque famille générée), sauf les doublons écartés. */
function fill(topicId, text, skip = []) {
  const parsed = rows(text);
  if (window.CHAINS[topicId]) return add(topicId, parsed);
  const t = topicOf(topicId);
  const reuse = window.EXERCISES.filter(e => e.topic === topicId && !e.frOnly && (!e.i18n || e.id.endsWith("-0")) &&
    !skip.includes(e.id) && (t.level === "Maths Expertes" || e.level !== "Maths Expertes")).map(e => e.id);
  const [type, ...written] = parsed.map((item, i) => create(t, "c-" + topicId + "-" + i, item));
  window.CHAINS[topicId] = { type, items: [...reuse, ...written].sort((a, b) => rank(a) - rank(b)) };
}

/* Problèmes complets, ajoutés à la suite d'un thème (fichiers problemes-*.js). Même écriture compacte ; « ¶ » passe à la
   ligne dans l'énoncé. Les identifiants commencent par « p- » : ils ne changent pas ceux des exercices déjà publiés. */
function problems(topicId, text) {
  const t = topicOf(topicId), data = window.CHAINS[topicId];
  const known = window.EXERCISES.filter(e => e.id.startsWith("p-" + topicId + "-")).length;
  const added = rows(text).map((item, i) => create(t, "p-" + topicId + "-" + (known + i + 1), item.map(part => typeof part === "string" ? part.replace(/\s*¶\s*/g, "\n\n") : part)));
  if (!data) return;
  data.items = [...data.items, ...added].sort((a, b) => rank(a) - rank(b));
}

window.MathEvoContentKit = Object.freeze({ course, extend, chain, add, fill, problems });

/* ───────── Parcours Maths Expertes (option de Terminale) ───────── */
// Les nombres complexes et les formules d'addition relèvent de l'option, pas de la spécialité.
const EXPERT_TOPICS = ["term-complex", "complex"];
const EXPERT_EXERCISES = ["adv-trig-equation"];
for (const id of EXPERT_TOPICS) {
  const t = topicOf(id);
  t.level = "Maths Expertes";
  t.category = "Algèbre";
}
topicOf("complex").title = "Complexes : module et argument";
for (const e of window.EXERCISES) {
  if (EXPERT_TOPICS.includes(e.topic)) { e.level = "Maths Expertes"; e.category = "Algèbre"; }
  // Rattaché aux nombres complexes, chapitre où figurent les formules d'addition.
  else if (EXPERT_EXERCISES.includes(e.id)) { e.topic = "term-complex"; e.level = "Maths Expertes"; e.category = "Algèbre"; }
}
})();
