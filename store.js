/* Données de l'étudiant : lecture, écriture, sauvegardes de secours et règle de synchronisation.
   Aucune dépendance à l'interface ; testé par tests/unit.test.cjs. */
(function (root) {
  "use strict";

  const KEY = "maths4_studio_v1";
  const CORRUPT_KEY = KEY + "__illisible";
  const BEFORE_REPLACE_KEY = KEY + "__avant_remplacement";

  const isObject = value => !!value && typeof value === "object" && !Array.isArray(value);

  /* Entraînement et parcours : une valeur inattendue (sauvegarde abîmée, fichier importé) est écartée ici, une fois pour toutes,
     au lieu de bloquer la page qui la lit. Une donnée correcte ressort identique ; un champ inconnu est conservé. */
  const isNumber = v => typeof v === "number" && Number.isFinite(v), isMark = v => isNumber(v) && v >= 0 && v <= 20;
  const table = keep => v => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([, x]) => keep(x)));
  const list = keep => v => (Array.isArray(v) ? v : []).filter(x => isObject(x) && keep(x)).map(x => ({ ...x, ch: (Array.isArray(x.ch) ? x.ch : []).filter(id => typeof id === "string") }));
  const TRAINING = {
    skills: v => Object.fromEntries(Object.entries(table(x => isObject(x) && isNumber(x.n))(v)).map(([id, x]) => [id, "last" in x && !Array.isArray(x.last) ? { ...x, last: [] } : x])),
    days: table(isNumber), best: table(isNumber), tampons: table(isNumber), preuves: table(isObject), blancs: table(x => isObject(x) && isNumber(x.score)),
    lus: table(x => isObject(x) && Array.isArray(x.v) && isNumber(x.n)), fiches: table(x => isObject(x) && isNumber(x.su) && isNumber(x.n) && x.n > 0),
    carnet: table(x => isObject(x) && typeof x.id === "string" && isNumber(x.s)),
    controles: v => list(x => isNumber(x.t) && isMark(x.n))(v).map(x => { if ("q" in x && !Array.isArray(x.q)) delete x.q; return x; }), vraies: list(x => isNumber(x.t) && isMark(x.n))
  };
  function cleanTraining(training) {
    if (!isObject(training)) return { skills: {}, days: {}, best: {} };
    const clean = { ...training };
    for (const [key, fix] of Object.entries(TRAINING)) if (key in clean) clean[key] = fix(clean[key]);
    if ("corrigees" in clean && !isNumber(clean.corrigees)) delete clean.corrigees;
    if ("jour" in clean && !isObject(clean.jour)) delete clean.jour;
    return clean;
  }
  /* État de départ complété par la sauvegarde ; une liste ou un tableau remplacé par autre chose reprend sa valeur de départ. */
  function complete(start, saved) {
    const state = { ...start, ...saved };
    for (const key of Object.keys(start)) if (Array.isArray(start[key]) ? !Array.isArray(state[key]) : isObject(start[key]) && !isObject(state[key])) state[key] = start[key];
    if ("training" in state) state.training = cleanTraining(state.training);
    return state;
  }

  /* Une sauvegarde illisible est mise de côté au lieu d'être écrasée au premier enregistrement. */
  function load(storage, blank) {
    let raw = null;
    try { raw = storage.getItem(KEY); }
    catch (error) { return { state: blank(), problem: "unavailable" }; }
    if (raw === null || raw === "") return { state: blank(), problem: null };
    try {
      const parsed = JSON.parse(raw);
      if (!isObject(parsed)) throw new TypeError("format");
      return { state: complete(blank(), parsed), problem: null };
    } catch (error) {
      try { storage.setItem(CORRUPT_KEY, raw); }
      catch (copyError) { return { state: blank(), problem: "unreadable-not-saved" }; }
      return { state: blank(), problem: "unreadable" };
    }
  }

  function persist(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); return { ok: true }; }
    catch (error) { return { ok: false, error }; }
  }

  // Copie de secours avant un import ou un remplacement par la version en ligne.
  function backupBeforeReplace(storage) {
    try {
      const raw = storage.getItem(KEY);
      if (raw) storage.setItem(BEFORE_REPLACE_KEY, raw);
      return true;
    } catch (error) { return false; }
  }

  const nonEmpty = value => Array.isArray(value) ? value.length > 0 : isObject(value) && Object.keys(value).length > 0;
  const usedNotes = notes => Object.fromEntries(Object.entries(notes || {}).filter(([, n]) => n && (String(n.text || "").trim() || (n.pages || []).some(Boolean))));
  const usedDrafts = drafts => Object.fromEntries(Object.entries(drafts || {}).filter(([, d]) => String(d || "").trim()));

  // Les champs que l'application modifie seule (date, série de jours) ne comptent pas comme du travail.
  // Pages lues, fiches testées, démonstrations, contrôles, notes de classe, carnet : même règle, seulement s’ils existent.
  const PARCOURS = ["lus", "fiches", "preuves", "controles", "vraies", "tampons", "carnet", "corrigees"];
  const parcours = training => Object.fromEntries(PARCOURS.filter(k => nonEmpty(training?.[k])).map(k => [k, training[k]]));
  function workOf(state) {
    const s = state || {};
    return {
      solved: s.solved || [], attempts: s.attempts || {}, reviews: s.reviews || {}, cardReviews: s.cardReviews || {},
      drafts: usedDrafts(s.drafts), notes: usedNotes(s.notes), proofReviews: s.proofReviews || [],
      events: s.adaptive?.events || [], goals: s.adaptive?.goals?.topics || [], goalDate: s.adaptive?.goals?.date || "", diagnostic: s.diagnostic || null, activeExam: s.activeExam || null,
      activeColle: s.activeColle || null, examDraft: s.examDraft || "", colleDraft: s.colleDraft || "",
      // Ajouté seulement s'il est utilisé : l'empreinte des comptes déjà synchronisés ne change pas.
      ...(nonEmpty(s.training?.skills) ? { training: s.training.skills } : {}),
      ...(nonEmpty(parcours(s.training)) ? { parcours: parcours(s.training) } : {})
    };
  }

  const hasContent = state => Object.values(workOf(state)).some(value => typeof value === "string" ? value.trim() !== "" : nonEmpty(value));

  const stable = value => Array.isArray(value) ? "[" + value.map(stable).join(",") + "]"
    : isObject(value) ? "{" + Object.keys(value).sort().map(k => JSON.stringify(k) + ":" + stable(value[k])).join(",") + "}"
      : JSON.stringify(value === undefined ? null : value);

  function fingerprint(state) {
    const text = stable(workOf(state));
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
    return text.length + ":" + hash.toString(16);
  }

  /* Décide quoi faire entre cet appareil et le compte. Au moindre doute : « conflict », et rien n'est écrit.
     meta décrit la dernière synchronisation réussie de cet appareil. */
  function decideSync({ local, cloud, meta, userId }) {
    const localHas = hasContent(local), cloudHas = !!cloud && hasContent(cloud.state);
    if (meta?.userId && meta.userId !== userId && localHas) return "conflict";
    if (!cloud) return localHas ? "push" : "noop";
    if (!localHas) return cloudHas ? "pull" : "noop";
    if (!cloudHas) return "push";
    if (fingerprint(local) === fingerprint(cloud.state)) return "noop";
    if (meta?.userId === userId) {
      const localChanged = fingerprint(local) !== meta.fingerprint;
      const cloudChanged = cloud.updated_at !== meta.cloudUpdatedAt;
      if (localChanged && !cloudChanged) return "push";
      if (cloudChanged && !localChanged) return "pull";
    }
    return "conflict";
  }

  const api = Object.freeze({ KEY, CORRUPT_KEY, BEFORE_REPLACE_KEY, load, complete, persist, backupBeforeReplace, hasContent, fingerprint, decideSync });
  root.MathEvoStore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
