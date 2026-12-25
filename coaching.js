/* Espace Coaching (MathEvo Coach et Élite) : plan de travail, questions à Fabien, bilan mensuel, bacs blancs,
   séances en direct, espace parents, garantie progression, et espace propriétaire.
   Les échanges passent par le Worker (backend/worker.js, routes /api/coach/* et /api/parent/*).
   Ouvrir l'application avec ?coachDemo=1 pour essayer tout l'espace sans compte : rien n'est envoyé. */
(function (root) {
  "use strict";
  const doc = root.document;
  if (!doc) return;
  const P = root.MathEvoPlans, C = root.MathEvoCoachContent;
  const DEMO = new URLSearchParams(root.location.search).get("coachDemo") === "1";
  const bridge = () => root.MathEvoCoachBridge;
  const account = () => root.Maths2Account || {};
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = v => (root.MathEvoRender && root.MathEvoRender.richText) ? root.MathEvoRender.richText(String(v)) : esc(v);
  const $ = (sel, scope) => (scope || doc).querySelector(sel);
  const DAY = 86400000;
  const nb = (n, un, des) => n + " " + (n > 1 ? des : un);

  /* ---------- règles par palier (identiques à COACH_RULES du Worker) ---------- */
  const LIMITS = { question: { coach: 5, elite: 15 }, bilan: { elite: 1 }, copie: { elite: 1 }, garantie: { elite: 1 } };

  /* ---------- données locales : plan de travail, bacs blancs, dernier envoi aux parents ---------- */
  const KEY = "mathevo_coach_v1";
  const readLocal = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } };
  let data = readLocal(); data.bacs = data.bacs || {};
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* stockage plein : on s'en passe */ } };

  /* ---------- niveau d'accès ---------- */
  const tier = () => DEMO ? "elite" : (account().tier || null);
  const isOwner = () => DEMO || account().isOwner === true;
  const has = min => !!tier() && P.atLeast(tier(), min);

  /* ---------- dates ---------- */
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => ymd(new Date());
  const parseYmd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (d, o) => new Intl.DateTimeFormat("fr-FR", o).format(d);
  const dayLabel = s => fmt(parseYmd(s), { weekday: "long", day: "numeric", month: "long" });
  const when = iso => fmt(new Date(iso), { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
  const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };
  const weekStartOf = s => { const d = parseYmd(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };

  /* ---------- Worker (ou démonstration locale) ---------- */
  const DEMO_KEY = "mathevo_coach_demo_v1";
  function seedDemo() {
    const now = Date.now(), iso = ms => new Date(ms).toISOString();
    return {
      threads: [
        { id: "d1", kind: "question", title: "Question : limite de sin(x)/x", payload: { body: "Je ne vois pas pourquoi la limite vaut 1.", topic: "Limites" }, status: "done", reply: "Bonne question ! Reconnais un taux d'accroissement : (sin x − sin 0)/(x − 0). Que vaut la dérivée du sinus en 0 ?", reply_payload: {}, created_at: iso(now - 3 * DAY), replied_at: iso(now - 2 * DAY), user_email: "eleve@example.test" },
        { id: "d2", kind: "question", title: "Question : récurrence, l'hérédité", payload: { body: "Je bloque sur la rédaction de l'hérédité.", topic: "Suites" }, status: "open", reply: null, reply_payload: null, created_at: iso(now - 3600000), replied_at: null, user_email: "eleve@example.test" }
      ],
      live: [
        { id: "l1", title: "Étude de fonction : tout ce qui tombe au bac", description: "Méthode complète, avec un exercice corrigé en direct.", starts_at: iso(now + 3 * DAY), duration_min: 60, level: "Terminale", join_url: "https://meet.example.com/mathevo-demo", replay_url: null },
        { id: "l2", title: "Suites et récurrence : les pièges", description: "Les erreurs de rédaction les plus fréquentes.", starts_at: iso(now - 9 * DAY), duration_min: 60, level: "Terminale", join_url: null, replay_url: "https://example.com/replay-demo" }
      ],
      regs: [], parent: null
    };
  }
  const dread = () => { try { return JSON.parse(localStorage.getItem(DEMO_KEY) || "null") || seedDemo(); } catch (e) { return seedDemo(); } };
  const dwrite = v => { try { localStorage.setItem(DEMO_KEY, JSON.stringify(v)); } catch (e) { /* idem */ } };
  async function demoCall(path, body) {
    const db = dread(), now = Date.now();
    if (path === "/api/coach/state") {
      const usage = {}, limits = {};
      for (const k of Object.keys(LIMITS)) { usage[k] = db.threads.filter(t => t.kind === k && (k === "garantie" ? t.status === "open" : t.created_at >= monthStart())).length; limits[k] = LIMITS[k].elite || 0; }
      const live = db.live.map(s => {
        const start = Date.parse(s.starts_at), end = start + s.duration_min * 60000, registered = db.regs.includes(s.id);
        return { id: s.id, title: s.title, description: s.description, startsAt: s.starts_at, durationMin: s.duration_min, level: s.level, registered, live: true, joinUrl: registered && now >= start - 30 * 60000 && now <= end + 3600000 ? s.join_url : null, replayUrl: now > end ? s.replay_url : null };
      });
      return { tier: "elite", owner: true, threads: db.threads.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)), live, usage, limits };
    }
    if (path === "/api/coach/thread") {
      const k = body.kind;
      if (!LIMITS[k]) throw new Error("Demande inconnue.");
      const used = db.threads.filter(t => t.kind === k && (k === "garantie" ? t.status === "open" : t.created_at >= monthStart())).length;
      if (used >= LIMITS[k].elite) throw new Error(k === "garantie" ? "Une demande est déjà en cours d'examen." : "Tu as utilisé ton quota de ce mois-ci (démonstration).");
      db.threads.push({ id: "d" + (now % 1e9), kind: k, title: body.title, payload: body.payload || {}, status: "open", reply: null, reply_payload: null, created_at: new Date(now).toISOString(), replied_at: null, user_email: "eleve@example.test" });
      dwrite(db); return { ok: true };
    }
    if (path === "/api/coach/live/register") {
      db.regs = db.regs.filter(id => id !== body.sessionId); if (!body.cancel) db.regs.push(body.sessionId); dwrite(db); return { ok: true };
    }
    if (path === "/api/parent/link") {
      const act = body.action || "status";
      if (act === "revoke") db.parent = null;
      else if (act === "create" || !db.parent) db.parent = { token: "d3m0".repeat(12), email: body.email || "", weekly: !!body.weekly, snapshotAt: new Date(now).toISOString() };
      else { if (typeof body.email === "string") db.parent.email = body.email; if (typeof body.weekly === "boolean") db.parent.weekly = body.weekly; if (body.snapshot) db.parent.snapshotAt = new Date(now).toISOString(); }
      dwrite(db); return db.parent ? { exists: true, ...db.parent } : { exists: false };
    }
    if (path === "/api/parent/send") return { ok: true };
    if (path === "/api/coach/admin/list") return { threads: db.threads.filter(t => t.status === "open"), sessions: db.live.slice().sort((a, b) => b.starts_at.localeCompare(a.starts_at)) };
    if (path === "/api/coach/admin/reply") {
      const t = db.threads.find(x => x.id === body.id); if (t) { t.status = "done"; t.reply = body.reply; t.reply_payload = body.replyPayload || {}; t.replied_at = new Date(now).toISOString(); } dwrite(db); return { ok: true };
    }
    if (path === "/api/coach/admin/live") {
      if (body.action === "delete") db.live = db.live.filter(s => s.id !== body.id);
      else if (body.action === "update") { const s = db.live.find(x => x.id === body.id); if (s && body.replayUrl) s.replay_url = body.replayUrl; }
      else db.live.push({ id: "l" + (now % 1e9), title: body.title, description: body.description || "", starts_at: new Date(body.startsAt).toISOString(), duration_min: body.durationMin || 60, level: body.level || "", join_url: body.joinUrl || null, replay_url: null });
      dwrite(db); return { ok: true };
    }
    throw new Error("Route inconnue.");
  }
  const call = (path, body) => {
    if (DEMO) return demoCall(path, body || {});
    const a = account();
    if (!a.call) return Promise.reject(new Error("Le service de compte n'est pas encore configuré."));
    return a.call(path, body || {});
  };

  /* ---------- état de l'interface ---------- */
  let remote = null, remoteError = "", built = false, timerId = 0;
  const ui = { tab: "plan", status: "", kind: "", bac: null, evals: {}, run: null, owner: null, parent: null, planForm: null, photos: [], busy: false };

  const root_ = () => $("#coachRoot");
  const panelEl = () => $("#ccPanel");
  const say = (text, kind) => { ui.status = text || ""; ui.kind = kind || ""; const s = $("#ccStatus"); if (s) { s.textContent = ui.status; s.dataset.kind = ui.kind; } };

  async function refreshRemote() {
    if (!tier()) { remote = null; remoteError = ""; return; }
    try { remote = await call("/api/coach/state"); remoteError = ""; }
    catch (e) { remoteError = String(e.message || e); }
  }
  const threadsOf = kind => ((remote && remote.threads) || []).filter(t => t.kind === kind);
  const usage = kind => (remote && remote.usage && remote.usage[kind]) || 0;
  const limit = kind => (remote && remote.limits && remote.limits[kind]) ?? ((LIMITS[kind] || {})[tier()] || 0);

  /* ---------- niveau, notions et priorités ---------- */
  function scopeTopics() {
    const b = bridge(); if (!b) return [];
    const all = b.topics() || [], lvl = b.level(), name = lvl === "Sup" || lvl === "Spé" ? "Prépa" : lvl;
    const scoped = name ? all.filter(t => t.level === name) : all.filter(t => t.level !== "3ème");
    return scoped.length ? scoped : all;
  }
  function prioritised() {
    const b = bridge(), st = b.state(), now = Date.now(), goals = new Set((st.adaptive && st.adaptive.goals && st.adaptive.goals.topics) || []);
    return scopeTopics().map(t => {
      const due = !!(st.reviews && st.reviews[t.id] && st.reviews[t.id].due <= now), mastered = b.mastered(t.id), seen = !!(st.attempts && st.attempts[t.id] && st.attempts[t.id].total > 0);
      return { t, mastered, seen, due, score: (goals.has(t.id) ? 4 : 0) + (due ? 3 : 0) + (mastered ? 0 : 2) + (seen ? 0 : 1) };
    }).sort((a, b) => b.score - a.score || a.t.title.localeCompare(b.t.title, "fr"));
  }
  const defaultExam = () => { const g = bridge() && bridge().state().adaptive && bridge().state().adaptive.goals; return g && /^\d{4}-\d{2}-\d{2}$/.test(g.date || "") && g.date >= today() ? g.date : ""; };

  /* ---------- génération du plan de travail ---------- */
  function sessionDates(cfg) {
    const out = [], start = new Date(); start.setHours(0, 0, 0, 0);
    const end = cfg.examDate ? parseYmd(cfg.examDate) : new Date(start.getTime() + 84 * DAY);
    for (let d = new Date(start); d < end && out.length < 160; d = new Date(d.getTime() + DAY)) if (cfg.days.includes(d.getDay())) out.push(ymd(d));
    return out;
  }
  function buildPlan(cfg, previous) {
    const doneKeys = new Set(((previous && previous.tasks) || []).filter(t => t.done).map(t => t.topicId + "|" + t.kind));
    const dates = sessionDates(cfg), items = [], studied = [];
    const list = prioritised(), todo = list.filter(x => !x.mastered), keep = list.filter(x => x.mastered);
    const bacs = C.bacs.filter(b => !bridge().level() || b.level === bridge().level() || (b.level === "Terminale" && /^(Sup|Spé)$/.test(bridge().level()))).slice(0, 2);
    const kinds = [["cours", t => "Cours : " + t.title, "Lis la fiche et refais les exemples sans regarder"], ["exos", t => "3 exercices guidés : " + t.title, "Utilise les indices avant la correction"], ["chrono", t => "Exercices chronométrés : " + t.title, "Puis note tes erreurs dans ta fiche"]];
    for (const x of todo) for (const [kind, title, sub] of kinds) items.push({ topicId: x.t.id, kind, title: title(x.t), sub, topic: x.t.title });
    const queue = items.filter(i => !doneKeys.has(i.topicId + "|" + i.kind));
    const tasks = []; let qi = 0, ri = 0;
    const bacSlots = dates.length >= 8 ? [Math.round(dates.length * 0.55), dates.length - 2].slice(0, bacs.length) : [];
    dates.forEach((date, i) => {
      if (bacSlots.includes(i)) { const b = bacs[bacSlots.indexOf(i)]; tasks.push({ id: "b" + i, date, topicId: "bac:" + b.id, kind: "bac", title: "Bac blanc : " + b.title, sub: b.subtitle, minutes: b.duration }); return; }
      if (i % 4 === 3 && (studied.length || keep.length)) {
        const pool = studied.length ? studied : keep.map(k => k.t), t = pool[ri++ % pool.length];
        tasks.push({ id: "r" + i, date, topicId: t.id, kind: "revision", title: "Révision espacée : " + t.title, sub: "10 minutes de rappel, puis 2 exercices", minutes: Math.min(cfg.minutes, 30) }); return;
      }
      const it = queue[qi++]; if (!it) return;
      if (it.kind === "cours" && !studied.find(s => s.id === it.topicId)) studied.push(list.find(x => x.t.id === it.topicId).t);
      tasks.push({ id: "t" + i, date, topicId: it.topicId, kind: it.kind, title: it.title, sub: it.sub, minutes: cfg.minutes });
    });
    // On garde ce qui est déjà fait, même s'il n'est plus planifié.
    const prevDone = ((previous && previous.tasks) || []).filter(t => t.done);
    const outside = [...new Set(queue.slice(qi).map(i => i.topic))];
    return { examDate: cfg.examDate, days: cfg.days, minutes: cfg.minutes, createdAt: (previous && previous.createdAt) || Date.now(), adjustedAt: Date.now(), tasks: [...prevDone, ...tasks], outside };
  }
  const planPct = () => {
    const p = data.plan; if (!p) return null;
    const due = p.tasks.filter(t => t.date <= today()); if (!due.length) return 0;
    return Math.min(100, Math.round(100 * due.filter(t => t.done).length / due.length));
  };
  // Le plan est ajusté chaque semaine : ce qui n'est pas fait est replanifié, ce qui est acquis disparaît.
  function autoAdjust() {
    const p = data.plan; if (!p || Date.now() - (p.adjustedAt || 0) < 7 * DAY || !bridge()) return false;
    data.plan = buildPlan({ examDate: p.examDate && p.examDate >= today() ? p.examDate : "", days: p.days, minutes: p.minutes }, p); persist(); return true;
  }

  /* ---------- résumé de progression (parents, bilan, garantie) ---------- */
  function bacAttempts() { return Object.entries(data.bacs).flatMap(([id, v]) => (v.attempts || []).map(a => ({ ...a, id }))).sort((a, b) => a.at - b.at); }
  function buildSnapshot() {
    const b = bridge(), st = b.state(), scope = scopeTopics(), now = Date.now();
    const mastered = scope.filter(t => b.mastered(t.id)), fragile = scope.filter(t => !b.mastered(t.id) && st.attempts && st.attempts[t.id] && st.attempts[t.id].total > 0);
    const events = ((st.adaptive && st.adaptive.events) || []).filter(e => e.at > now - 7 * DAY).length;
    return {
      firstName: b.firstName(), level: b.level() || "", streak: st.streak || 0, sessions: st.sessions || 0, solvedTotal: (st.solved || []).length, solvedWeek: events,
      masteryPct: scope.length ? Math.round(100 * mastered.length / scope.length) : 0, planPct: planPct(), goalDate: (data.plan && data.plan.examDate) || defaultExam(),
      strong: mastered.slice(0, 6).map(t => t.title), fragile: fragile.slice(0, 6).map(t => t.title),
      bacs: bacAttempts().slice(-3).map(a => ({ title: (C.byId(a.id) || {}).title || "Bac blanc", score: a.score, date: ymd(new Date(a.at)) }))
    };
  }

  /* ---------- composants ---------- */
  const status = () => '<p class="cc-status" id="ccStatus" role="status" data-kind="' + esc(ui.kind) + '">' + esc(ui.status) + "</p>";
  const meter = (n, max) => '<div class="cc-meter" role="img" aria-label="' + n + ' sur ' + max + '"><span style="width:' + Math.min(100, max ? 100 * n / max : 0) + '%"></span></div>';
  function locked(svcId) {
    const s = P.SERVICES.find(x => x.id === svcId), min = s.min, plan = P.PLANS[min];
    const lines = Object.entries(s.perTier).map(([t, txt]) => "<li><b>" + P.PLANS[t].short + " :</b> " + esc(txt) + "</li>").join("");
    return '<section class="cc-card cc-lock-panel"><div class="cc-big" aria-hidden="true">' + s.glyph + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p><ul>" + lines + "</ul>" +
      '<p class="cc-muted">Disponible avec <b>' + plan.name + "</b> (" + plan.price + " / mois).</p>" +
      '<button type="button" class="cc-btn' + (min === "elite" ? " gold" : "") + '" data-act="plans">Découvrir ' + plan.name + " →</button></section>";
  }
  const quota = (kind, label) => {
    const l = limit(kind), u = usage(kind);
    return '<div class="cc-row" style="justify-content:space-between"><b>' + label + '</b><span class="cc-muted">' + u + " / " + l + " ce mois-ci</span></div>" + meter(u, l);
  };

  /* ---------- plan de travail ---------- */
  const DAYS = [["Lun", 1], ["Mar", 2], ["Mer", 3], ["Jeu", 4], ["Ven", 5], ["Sam", 6], ["Dim", 0]];
  const MINUTES = [30, 45, 60, 90];
  function planSetup(existing) {
    const f = ui.planForm || (ui.planForm = { exam: (existing && existing.examDate) || defaultExam(), days: (existing && existing.days) || [1, 3, 6], minutes: (existing && existing.minutes) || 45 });
    return '<section class="cc-card"><div class="cc-eyebrow">TON PLAN</div><h3>' + (existing ? "Modifier mes paramètres" : "Construisons ton plan") + "</h3>" +
      "<p>Dis-moi quand tu peux travailler. Le plan se construit à partir de tes vraies lacunes, et il est ajusté chaque semaine.</p>" +
      '<div class="cc-field"><label for="ccExam">Date de ton examen (facultatif)</label><input type="date" id="ccExam" min="' + today() + '" value="' + esc(f.exam) + '"></div>' +
      '<div class="cc-field"><label>Jours où tu travailles</label><div class="cc-chips" data-group="days">' + DAYS.map(([l, v]) => '<button type="button" class="cc-chip' + (f.days.includes(v) ? " on" : "") + '" data-act="chip-day" data-v="' + v + '">' + l + "</button>").join("") + "</div></div>" +
      '<div class="cc-field"><label>Durée d\'une séance</label><div class="cc-chips">' + MINUTES.map(m => '<button type="button" class="cc-chip' + (f.minutes === m ? " on" : "") + '" data-act="chip-min" data-v="' + m + '">' + m + " min</button>").join("") + "</div></div>" +
      '<div class="cc-row"><button type="button" class="cc-btn" data-act="plan-build">' + (existing ? "Régénérer mon plan" : "Générer mon plan") + "</button>" + (existing ? '<button type="button" class="cc-btn ghost" data-act="plan-cancel">Annuler</button>' : "") + "</div>" + status() + "</section>";
  }
  function taskRow(t, todayStr) {
    const late = !t.done && t.date < todayStr;
    return '<div class="cc-task' + (t.done ? " done" : "") + (t.date === todayStr ? " today" : "") + '"><input type="checkbox" data-act="toggle" data-id="' + esc(t.id) + '"' + (t.done ? " checked" : "") + ' aria-label="Fait">' +
      '<div class="cc-tt">' + esc(t.title) + "<small>" + esc(dayLabel(t.date)) + " · " + t.minutes + " min" + (late ? " · en retard" : "") + (t.sub ? " · " + esc(t.sub) : "") + '</small></div><span class="cc-kind k-' + t.kind + '">' + ({ cours: "COURS", exos: "EXOS", chrono: "CHRONO", revision: "RÉVISION", bac: "BAC BLANC" }[t.kind]) + "</span>" +
      '<button type="button" class="cc-btn small ghost" data-act="open-task" data-id="' + esc(t.id) + '">Ouvrir</button></div>';
  }
  function panelPlan() {
    if (!has("coach")) return locked("plan");
    if (!bridge()) return '<section class="cc-card"><p>Chargement…</p></section>';
    if (!data.plan || ui.planForm) return planSetup(data.plan);
    const p = data.plan, t0 = today(), pct = planPct(), tasks = p.tasks.slice().sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
    const wk = weekStartOf(t0), thisWeek = tasks.filter(t => weekStartOf(t.date) <= wk && (!t.done || weekStartOf(t.date) === wk)), later = tasks.filter(t => weekStartOf(t.date) > wk);
    const left = p.examDate ? Math.max(0, Math.ceil((parseYmd(p.examDate) - parseYmd(t0)) / DAY)) : null;
    const byWeek = {}; later.forEach(t => { (byWeek[weekStartOf(t.date)] = byWeek[weekStartOf(t.date)] || []).push(t); });
    return '<section class="cc-card"><div class="cc-row" style="gap:20px;flex-wrap:nowrap"><div class="cc-ring" style="--p:' + pct + '"><b>' + pct + '%</b></div><div style="flex:1"><div class="cc-eyebrow">TON PLAN DE TRAVAIL</div><h3>' + (left !== null ? left + " jour" + (left > 1 ? "s" : "") + " avant ton examen" : "Un plan jour par jour") + "</h3>" +
      '<p class="cc-muted">Réalisé jusqu\'ici : ' + pct + " % des séances prévues. Ajusté le " + fmt(new Date(p.adjustedAt), { day: "numeric", month: "long" }) + (tier() === "elite" ? ", et affiné avec Fabien lors de ton bilan." : ".") + '</p><div class="cc-row"><button type="button" class="cc-btn small" data-act="plan-adjust">Ajuster maintenant</button><button type="button" class="cc-btn small ghost" data-act="plan-edit">Mes paramètres</button></div></div></div>' + status() + "</section>" +
      '<section class="cc-card"><div class="cc-week">CETTE SEMAINE</div>' + (thisWeek.length ? thisWeek.map(t => taskRow(t, t0)).join("") : '<p class="cc-muted">Rien de prévu cette semaine : profites-en pour réviser.</p>') + "</section>" +
      (Object.keys(byWeek).length ? '<section class="cc-card"><div class="cc-week">SEMAINES SUIVANTES</div>' + Object.keys(byWeek).sort().slice(0, 12).map((w, i) => "<details" + (i === 0 ? " open" : "") + '><summary style="cursor:pointer;margin:6px 0 10px;font-weight:700">Semaine du ' + esc(fmt(parseYmd(w), { day: "numeric", month: "long" })) + ' <span class="cc-muted">· ' + nb(byWeek[w].length, "séance", "séances") + "</span></summary>" + byWeek[w].map(t => taskRow(t, t0)).join("") + "</details>").join("") + "</section>" : "") +
      (p.outside && p.outside.length ? '<section class="cc-card"><p class="cc-muted">Pas la place de tout voir avant ta date : <b>' + p.outside.slice(0, 6).map(esc).join(", ") + "</b>" + (p.outside.length > 6 ? "…" : "") + ". Ajoute un jour de travail pour les intégrer.</p></section>" : "");
  }

  /* ---------- questions à Fabien ---------- */
  function threadCard(t, extra) {
    const reply = t.reply ? '<div class="cc-reply"><b>RÉPONSE DE FABIEN · ' + esc(fmt(new Date(t.replied_at), { day: "numeric", month: "long" })) + "</b>" + esc(t.reply) + extra + "</div>" : "";
    return '<div class="cc-thread"><header><b>' + esc(t.title) + '</b><span class="cc-pill ' + t.status + '">' + (t.status === "done" ? "RÉPONDU" : "EN ATTENTE") + '</span></header><span class="cc-muted">' + esc(fmt(new Date(t.created_at), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })) + "</span>" +
      (t.payload && t.payload.body ? "<p style='margin-top:8px'>" + esc(t.payload.body) + "</p>" : "") + reply + "</div>";
  }
  function panelQuestions() {
    if (!has("coach")) return locked("questions");
    const left = limit("question") - usage("question"), sla = tier() === "elite" ? "24 h" : "48 h";
    const topics = scopeTopics().map(t => '<option>' + esc(t.title) + "</option>").join("");
    return '<section class="cc-card"><div class="cc-eyebrow">QUESTIONS À FABIEN</div><h3>Pose ta question</h3><p>Fabien te répond personnellement, sous ' + sla + ' en général. Plus ta question est précise (ce que tu as essayé, où tu bloques), plus la réponse t\'aidera.</p>' + quota("question", "Tes questions") +
      '<div style="margin-top:14px"><div class="cc-field"><label for="ccQTopic">Sujet</label><select id="ccQTopic"><option value="">Autre / général</option>' + topics + '</select></div>' +
      '<div class="cc-field"><label for="ccQTitle">Titre de ta question</label><input type="text" id="ccQTitle" maxlength="100" placeholder="Ex. : Je ne comprends pas l\'hérédité"></div>' +
      '<div class="cc-field"><label for="ccQBody">Ta question</label><textarea id="ccQBody" maxlength="1500" placeholder="Énoncé, ce que tu as essayé, l\'endroit où tu bloques…"></textarea></div>' +
      '<button type="button" class="cc-btn" data-act="ask"' + (left <= 0 ? " disabled" : "") + ">Envoyer à Fabien</button>" + (left <= 0 ? '<span class="cc-muted"> Quota du mois atteint : il repart le 1er.</span>' : "") + status() + "</div></section>" +
      '<section class="cc-card"><h3>Mes questions</h3>' + (threadsOf("question").length ? threadsOf("question").map(t => threadCard(t, "")).join("") : '<p class="cc-muted">Aucune question pour le moment.</p>') + "</section>";
  }

  /* ---------- bilan mensuel ---------- */
  const SLOTS = ["Matin", "Après-midi", "Soirée"];
  const DAYNAMES = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  function prepText() {
    const s = buildSnapshot();
    return ["FICHE DE PRÉPARATION DU BILAN", "Prénom : " + (s.firstName || "—") + " · niveau : " + (s.level || "—"), "Activité : " + nb(s.streak, "jour", "jours") + " de suite, " + nb(s.solvedWeek, "action", "actions") + " cette semaine, " + nb(s.solvedTotal, "exercice réussi", "exercices réussis") + " au total",
      "Maîtrise des notions du niveau : " + s.masteryPct + " %", "Plan de travail réalisé : " + (s.planPct === null ? "pas de plan" : s.planPct + " %"), "Points forts : " + (s.strong.join(", ") || "—"), "À consolider : " + (s.fragile.join(", ") || "—"),
      "Bacs blancs : " + (s.bacs.map(b => b.title + " " + b.score + "/20").join(" ; ") || "aucun")].join("\n");
  }
  function panelBilan() {
    if (!has("elite")) return locked("bilan");
    const s = buildSnapshot(), left = limit("bilan") - usage("bilan");
    const threads = threadsOf("bilan");
    return '<section class="cc-card cc-gold-card"><div class="cc-eyebrow">BILAN MENSUEL EN VISIO</div><h3>30 minutes avec Fabien</h3><p>On regarde tes erreurs, ton plan de travail et tes bacs blancs, puis tu repars avec une méthode et un plan ajusté. Tu as droit à un bilan par mois.</p>' + quota("bilan", "Ton bilan du mois") + "</section>" +
      '<section class="cc-card"><h4>Ta fiche de préparation (remplie automatiquement)</h4><div class="cc-grid3"><div class="cc-stat"><b>' + s.masteryPct + '%</b><span>des notions maîtrisées</span></div><div class="cc-stat"><b>' + (s.planPct === null ? "—" : s.planPct + "%") + '</b><span>du plan réalisé</span></div><div class="cc-stat"><b>' + s.solvedWeek + '</b><span>actions cette semaine</span></div></div>' +
      "<p style='margin-top:12px'><b>À consolider :</b> " + (s.fragile.length ? esc(s.fragile.join(", ")) : "rien de repéré pour l'instant") + '.</p><button type="button" class="cc-btn small ghost" data-act="copy-prep">Copier la fiche</button></section>' +
      '<section class="cc-card"><h4>Demander un créneau</h4><div class="cc-field"><label>Jours possibles</label><div class="cc-chips">' + DAYNAMES.map(d => '<button type="button" class="cc-chip" data-act="chip" data-g="bdays" data-v="' + d + '">' + d + "</button>").join("") + '</div></div><div class="cc-field"><label>Moments possibles</label><div class="cc-chips">' + SLOTS.map(d => '<button type="button" class="cc-chip" data-act="chip" data-g="bslots" data-v="' + d + '">' + d + "</button>").join("") + "</div></div>" +
      '<div class="cc-field"><label for="ccBGoal">Ce que tu veux voir en priorité</label><textarea id="ccBGoal" maxlength="1200" placeholder="Ex. : mes erreurs de signe en dérivation, le contrôle de vendredi…"></textarea></div><button type="button" class="cc-btn gold" data-act="bilan-send"' + (left <= 0 ? " disabled" : "") + ">Demander mon bilan</button>" + (left <= 0 ? '<span class="cc-muted"> Ton bilan du mois est déjà demandé.</span>' : "") + status() + "</section>" +
      '<section class="cc-card"><h3>Mes bilans</h3>' + (threads.length ? threads.map(t => {
        const rp = t.reply_payload || {};
        const extra = (rp.when ? "\n\nRendez-vous : " + when(rp.when) : "") + (rp.link ? "\nLien : " + rp.link : "");
        const body = threadCard({ ...t, payload: { body: "Jours : " + ((t.payload && t.payload.days) || []).join(", ") + " · " + ((t.payload && t.payload.slots) || []).join(", ") } }, extra);
        return body;
      }).join("") : '<p class="cc-muted">Aucun bilan pour le moment.</p>') + "</section>";
  }

  /* ---------- bacs blancs ---------- */
  const evalKey = (ex, q) => ex.id + "." + q.id;
  const fmtClock = sec => { const s = Math.abs(sec), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (sec < 0 ? "+" : "") + pad(h) + ":" + pad(m) + ":" + pad(s % 60); };
  const solHtml = lines => lines.map(l => /^def |^ {4}|\n {4}/.test(l) ? "<pre><code>" + esc(l) + "</code></pre>" : "<p>" + rich(l) + "</p>").join("");
  const bacScore = bac => bac.exercises.reduce((sum, ex) => sum + ex.questions.reduce((s, q) => s + q.pts * (ui.evals[evalKey(ex, q)] ?? 0), 0), 0);
  const perTheme = bac => bac.exercises.map(ex => ({ theme: ex.theme, got: ex.questions.reduce((s, q) => s + q.pts * (ui.evals[evalKey(ex, q)] ?? 0), 0), max: ex.points }));
  function bacList() {
    const lvl = bridge() && bridge().level();
    const bacs = C.bacs.slice().sort((a, b) => (b.level === lvl) - (a.level === lvl));
    return '<section class="cc-card"><div class="cc-eyebrow">BACS BLANCS</div><h3>Des sujets en conditions réelles</h3><p>Chronomètre, barème et correction détaillée. Tu passes le sujet sur ta copie, puis tu te corriges question par question : ta note et tes points faibles se calculent tout seuls.' + (tier() === "elite" ? " Tu peux aussi envoyer ta copie à Fabien, qui la corrige (1 par mois)." : "") + "</p></section>" +
      bacs.map(b => {
        const att = (data.bacs[b.id] && data.bacs[b.id].attempts) || [], best = att.length ? Math.max(...att.map(a => a.score)) : null;
        return '<button type="button" class="cc-bac" data-act="bac-open" data-id="' + b.id + '"><span class="cc-bac-n">' + (b.title.match(/n°(\d)/) || [0, "•"])[1] + '</span><span style="flex:1"><b>' + esc(b.title) + "</b><small>" + esc(b.level) + " · " + esc(b.subtitle) + " · " + Math.floor(b.duration / 60) + " h" + (b.duration % 60 ? pad(b.duration % 60) : "") + "</small></span>" + (best !== null ? '<span class="cc-pill done">MEILLEUR : ' + best.toFixed(1).replace(".", ",") + " / 20</span>" : '<span class="cc-pill open">NOUVEAU</span>') + "</button>";
      }).join("") +
      (bacAttempts().length ? '<section class="cc-card"><h4>Ton historique</h4>' + bacAttempts().slice().reverse().slice(0, 8).map(a => '<div class="cc-row" style="justify-content:space-between;padding:7px 0;border-top:1px dashed rgba(148,163,220,.2)"><span>' + esc((C.byId(a.id) || {}).title || "Bac blanc") + ' <span class="cc-muted">· ' + esc(fmt(new Date(a.at), { day: "numeric", month: "long" })) + '</span></span><b>' + a.score.toFixed(1).replace(".", ",") + " / 20</b></div>").join("") + "</section>" : "");
  }
  function bacIntro(bac) {
    const att = (data.bacs[bac.id] && data.bacs[bac.id].attempts) || [];
    return '<section class="cc-card"><div class="cc-eyebrow">' + esc(bac.level.toUpperCase()) + "</div><h3>" + esc(bac.title) + "</h3><p><b>" + esc(bac.subtitle) + "</b></p><p>" + esc(bac.consignes) + '</p><div class="cc-grid3"><div class="cc-stat"><b>' + Math.floor(bac.duration / 60) + "h" + (bac.duration % 60 ? pad(bac.duration % 60) : "") + "</b><span>de composition</span></div><div class=\"cc-stat\"><b>" + bac.exercises.length + "</b><span>exercices indépendants</span></div><div class=\"cc-stat\"><b>" + bac.total + "</b><span>points au total</span></div></div>" +
      '<ul style="margin:14px 0;padding-left:20px;line-height:1.8;font-size:13.5px">' + bac.exercises.map(e => "<li>" + esc(e.title) + " <span class=\"cc-muted\">· " + e.points + " points</span></li>").join("") + "</ul>" +
      '<div class="cc-row"><button type="button" class="cc-btn" data-act="bac-start">Démarrer le chronomètre</button><button type="button" class="cc-btn ghost" data-act="bac-back">Retour</button>' + (att.length ? '<button type="button" class="cc-btn ghost" data-act="bac-review">Revoir la correction sans chrono</button>' : "") + "</div></section>";
  }
  function bacSubject(bac, withSolutions) {
    return bac.exercises.map(ex => '<article class="cc-ex"><div class="cc-eyebrow">' + esc(ex.theme.toUpperCase()) + " · " + ex.points + " POINTS</div><h3>" + esc(ex.title) + "</h3><p>" + rich(ex.intro) + "</p>" +
      ex.questions.map(q => '<div class="cc-q"><div class="cc-qh"><span>QUESTION ' + q.id + ' · ' + esc(q.skill.toUpperCase()) + "</span><span>" + String(q.pts).replace(".", ",") + " pt" + (q.pts >= 2 ? "s" : "") + "</span></div><div>" + rich(q.text) + "</div>" +
        (withSolutions ? '<div class="cc-sol">' + solHtml(q.sol) + '</div><div class="cc-eval" data-key="' + evalKey(ex, q) + '"><button type="button" data-act="eval" data-v="1">✓ Réussi</button><button type="button" data-act="eval" data-v="0.5">◐ En partie</button><button type="button" data-act="eval" data-v="0">✗ Raté</button></div>' : "") + "</div>").join("") + "</article>").join("");
  }
  function bacRun(bac) {
    const total = bac.duration * 60;
    return '<div class="cc-timer" id="ccTimer"><span aria-hidden="true">⏱</span><span class="cc-clock" id="ccClock">' + fmtClock(total) + '</span><span class="cc-muted" style="flex:1">' + esc(bac.title) + " · écris sur ta copie, comme en vrai</span>" +
      '<button type="button" class="cc-btn small" data-act="bac-finish">Terminer et corriger</button></div>' + bacSubject(bac, false);
  }
  function bacCorrect(bac) {
    const done = Object.keys(ui.evals).length, nq = bac.exercises.reduce((n, e) => n + e.questions.length, 0), score = bacScore(bac);
    const bars = perTheme(bac).map(t => '<div class="cc-bar"><span>' + esc(t.theme) + "</span>" + meter(t.got, t.max) + "<em>" + t.got.toFixed(1).replace(".", ",") + " / " + t.max + "</em></div>").join("");
    const elite = tier() === "elite" ? '<section class="cc-card cc-gold-card"><div class="cc-eyebrow">COPIE CORRIGÉE PAR FABIEN</div><h3>Envoyer ma copie</h3><p>Prends ta copie en photo (3 pages maximum). Fabien la corrige et te rend une note avec des commentaires. ' + (limit("copie") - usage("copie") > 0 ? "Il te reste " + (limit("copie") - usage("copie")) + " copie ce mois-ci." : "Ton quota du mois est atteint.") + '</p><div class="cc-field"><input type="file" id="ccPhotos" accept="image/*" multiple></div><div class="cc-photos" id="ccPhotoList"></div><div class="cc-field" style="margin-top:10px"><label for="ccCNote">Un mot pour Fabien (facultatif)</label><textarea id="ccCNote" maxlength="600" placeholder="Ce qui t\'a posé problème…"></textarea></div><button type="button" class="cc-btn gold" data-act="copie-send"' + (limit("copie") - usage("copie") <= 0 ? " disabled" : "") + ">Envoyer ma copie</button></section>" : "";
    return '<section class="cc-card"><div class="cc-score"><div><div class="cc-eyebrow">TA NOTE</div><div class="cc-big"><span id="ccScore">' + score.toFixed(1).replace(".", ",") + '</span><small> / ' + bac.total + '</small></div><span class="cc-muted" id="ccEvalCount">' + done + " / " + nq + ' questions corrigées</span></div><div class="cc-bars" id="ccBars">' + bars + "</div></div>" +
      '<p class="cc-muted" style="margin-top:10px">Lis chaque correction, puis dis honnêtement comment tu t\'en es sorti : « Réussi » si tu avais tout, « En partie » si la méthode était bonne mais avec des erreurs, « Raté » sinon.</p><div class="cc-row"><button type="button" class="cc-btn" data-act="bac-save">Enregistrer ma note</button><button type="button" class="cc-btn ghost" data-act="bac-back">Quitter</button></div>' + status() + "</section>" + elite + bacSubject(bac, true);
  }
  function panelBacs() {
    if (!has("coach")) return locked("bacs");
    const bac = ui.bac && C.byId(ui.bac.id);
    if (!bac) return bacList();
    if (ui.bac.mode === "intro") return bacIntro(bac);
    if (ui.bac.mode === "run") return bacRun(bac);
    return bacCorrect(bac);
  }
  function startTimer(bac) {
    clearInterval(timerId);
    const el = () => $("#ccClock");
    const tick = () => {
      const c = el(); if (!c) { clearInterval(timerId); return; }
      const left = Math.round((ui.run.startedAt + bac.duration * 60000 - Date.now()) / 1000);
      c.textContent = fmtClock(left); $("#ccTimer").classList.toggle("low", left < 600);
    };
    tick(); timerId = setInterval(tick, 1000);
  }
  function compress(file) {
    return new Promise((resolve, reject) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 1400 / Math.max(img.width, img.height)), cv = doc.createElement("canvas");
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        let q = 0.72, out = cv.toDataURL("image/jpeg", q);
        while (out.length > 420000 && q > 0.4) { q -= 0.1; out = cv.toDataURL("image/jpeg", q); }
        resolve(out);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Image illisible.")); };
      img.src = url;
    });
  }

  /* ---------- séances en direct ---------- */
  function ics(s) {
    const f = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""), a = Date.parse(s.startsAt);
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MathEvo//Coaching//FR", "BEGIN:VEVENT", "UID:" + s.id + "@mathevo", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(a), "DTEND:" + f(a + s.durationMin * 60000), "SUMMARY:" + String(s.title).replace(/[,;\n]/g, " "), "DESCRIPTION:Séance en direct MathEvo. Le lien apparaît dans l'application 30 minutes avant.", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }
  function liveCard(s) {
    const d = new Date(s.startsAt), end = Date.parse(s.startsAt) + s.durationMin * 60000, past = end < Date.now(), elite = has("elite");
    let actions = "";
    if (!past && elite) actions = (s.registered ? '<button type="button" class="cc-btn small ghost" data-act="live-cancel" data-id="' + s.id + '">Inscrit ✓ · annuler</button>' : '<button type="button" class="cc-btn small" data-act="live-reg" data-id="' + s.id + '">Je m\'inscris</button>') + '<button type="button" class="cc-btn small ghost" data-act="live-ics" data-id="' + s.id + '">Ajouter à mon agenda</button>' + (s.joinUrl ? '<a class="cc-btn small gold" href="' + esc(s.joinUrl) + '" target="_blank" rel="noopener noreferrer">Rejoindre le direct</a>' : "");
    else if (!past) actions = '<span class="cc-muted">Direct réservé à MathEvo Élite · le replay sera ici après la séance.</span>';
    else actions = s.replayUrl ? '<a class="cc-btn small" href="' + esc(s.replayUrl) + '" target="_blank" rel="noopener noreferrer">Voir le replay</a>' : '<span class="cc-muted">Replay bientôt disponible.</span>';
    return '<div class="cc-live"><div class="cc-date"><b>' + d.getDate() + "</b><span>" + esc(fmt(d, { month: "short" }).toUpperCase()) + '</span></div><div class="cc-li"><b>' + (!past && s.joinUrl ? '<span class="cc-live-dot"></span>' : "") + esc(s.title) + "</b><small>" + esc(fmt(d, { weekday: "long", hour: "2-digit", minute: "2-digit" })) + " · " + s.durationMin + " min" + (s.level ? " · " + esc(s.level) : "") + "</small>" + (s.description ? "<small>" + esc(s.description) + "</small>" : "") + '</div><div class="cc-row">' + actions + "</div></div>";
  }
  function panelLive() {
    if (!has("coach")) return locked("live");
    const live = (remote && remote.live) || [], now = Date.now();
    const next = live.filter(s => Date.parse(s.startsAt) + s.durationMin * 60000 >= now), past = live.filter(s => Date.parse(s.startsAt) + s.durationMin * 60000 < now).reverse();
    return '<section class="cc-card"><div class="cc-eyebrow">SÉANCES EN DIRECT</div><h3>Les prochains directs</h3><p>' + (has("elite") ? "Inscris-toi : le lien de connexion apparaît ici 30 minutes avant le début. Tu retrouves le replay après la séance." : "Tu retrouves ici le replay de chaque séance. Les directs avec questions en temps réel sont réservés à MathEvo Élite.") + "</p>" +
      (next.length ? next.map(liveCard).join("") : '<p class="cc-muted">Aucune séance programmée pour le moment. Reviens bientôt !</p>') + "</section>" +
      (past.length ? '<section class="cc-card"><h3>Replays</h3>' + past.map(liveCard).join("") + "</section>" : "");
  }

  /* ---------- espace parents ---------- */
  const parentUrl = token => new URL("parent.html", root.location.href).href.split("?")[0] + "?t=" + token;
  function panelParents() {
    if (!has("coach")) return locked("parents");
    const l = ui.parent, s = buildSnapshot();
    const preview = '<div class="cc-preview"><div class="cc-eyebrow">CE QUE VOIENT TES PARENTS</div><b>' + esc(s.firstName || "Ton résumé") + "</b><p style='margin:6px 0 0'>" + nb(s.streak, "jour", "jours") + " de suite · " + nb(s.solvedWeek, "action", "actions") + " cette semaine · maîtrise " + s.masteryPct + " %" + (s.planPct !== null ? " · plan réalisé " + s.planPct + " %" : "") + (s.fragile.length ? "<br>À consolider : " + esc(s.fragile.join(", ")) : "") + "</p></div>";
    if (!l) return '<section class="cc-card"><div class="cc-eyebrow">ESPACE PARENTS</div><h3>Rassure tes parents, sans partager ton compte</h3><p>Tu génères un lien secret. Ils y voient ton résumé (régularité, progression, notions à consolider), jamais ton mot de passe ni tes copies. Tu peux le désactiver à tout moment.</p>' + preview +
      '<div class="cc-field" style="margin-top:14px"><label for="ccPEmail">E-mail d\'un parent (facultatif)</label><input type="email" id="ccPEmail" placeholder="parent@exemple.fr" autocomplete="off"></div><div class="cc-field"><label><input type="checkbox" id="ccPWeekly"> Envoyer un point par e-mail chaque semaine</label></div><button type="button" class="cc-btn" data-act="parent-create">Créer le lien</button>' + status() + "</section>";
    const url = parentUrl(l.token);
    return '<section class="cc-card"><div class="cc-eyebrow">ESPACE PARENTS</div><h3>Ton lien de suivi</h3><div class="cc-link"><span style="flex:1">' + esc(url) + '</span><button type="button" class="cc-btn small" data-act="parent-copy">Copier</button></div><p class="cc-muted" style="margin-top:8px">Dernière mise à jour : ' + (l.snapshotAt ? esc(fmt(new Date(l.snapshotAt), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })) : "jamais") + ". Quiconque a ce lien voit le résumé : ne le publie pas." + (has("elite") ? " Le mot de Fabien après chaque bilan y est ajouté." : "") + "</p>" + preview +
      '<div class="cc-grid2" style="margin-top:14px"><div class="cc-field"><label for="ccPEmail">E-mail d\'un parent</label><input type="email" id="ccPEmail" value="' + esc(l.email || "") + '" autocomplete="off"></div><div class="cc-field"><label>&nbsp;</label><label style="font-weight:500"><input type="checkbox" id="ccPWeekly"' + (l.weekly ? " checked" : "") + "> Point hebdomadaire par e-mail</label></div></div>" +
      '<div class="cc-row"><button type="button" class="cc-btn small" data-act="parent-save">Enregistrer</button><button type="button" class="cc-btn small ghost" data-act="parent-refresh">Mettre à jour le résumé</button><button type="button" class="cc-btn small ghost" data-act="parent-send">Envoyer maintenant</button><button type="button" class="cc-btn small ghost" data-act="parent-revoke">Désactiver le lien</button></div>' + status() + "</section>";
  }
  async function loadParent() { if (!has("coach")) return; try { const r = await call("/api/parent/link", { action: "status" }); ui.parent = r.exists ? r : null; } catch (e) { say(String(e.message || e), "error"); } }
  async function pushSnapshot(extra) { const r = await call("/api/parent/link", { action: extra && extra.action || "update", snapshot: buildSnapshot(), ...(extra || {}) }); ui.parent = r.exists ? r : null; data.parentPushedAt = Date.now(); persist(); return r; }

  /* ---------- garantie progression ---------- */
  function guaranteeState() {
    const G = P.GUARANTEE, since = Date.now() - G.months * 30 * DAY;
    const pct = planPct(), bilans = threadsOf("bilan").filter(t => t.status === "done" && Date.parse(t.replied_at) > since).length;
    const att = bacAttempts().filter(a => a.at > since), gain = att.length >= 2 ? att[att.length - 1].score - att[0].score : null;
    const criteria = [
      { ok: pct !== null && pct >= G.planPct, label: "Au moins " + G.planPct + " % de ton plan réalisé", detail: "Aujourd'hui : " + (pct === null ? "pas encore de plan" : pct + " %") },
      { ok: bilans >= G.bilans, label: G.bilans + " bilans mensuels suivis avec Fabien", detail: nb(bilans, "bilan réalisé", "bilans réalisés") + " sur " + G.months + " mois" },
      { ok: att.length >= G.bacs, label: G.bacs + " bacs blancs passés et enregistrés", detail: nb(att.length, "enregistré", "enregistrés") + " sur " + G.months + " mois" }
    ];
    const met = criteria.every(c => c.ok);
    return { G, criteria, met, gain, att, eligible: met && gain !== null && gain < G.minGain, achieved: met && gain !== null && gain >= G.minGain, pct, bilans };
  }
  function panelGarantie() {
    if (!has("elite")) return locked("garantie");
    const g = guaranteeState(), th = threadsOf("garantie")[0];
    const crit = g.criteria.map(c => '<div class="cc-crit' + (c.ok ? " ok" : "") + '"><span class="cc-ok">' + (c.ok ? "✓" : "·") + "</span><div>" + esc(c.label) + "<small>" + esc(c.detail) + "</small></div></div>").join("");
    const gainTxt = g.gain === null ? "Passe au moins 2 bacs blancs pour mesurer ta progression." : "Ta progression entre ton premier et ton dernier bac blanc : <b>" + (g.gain >= 0 ? "+" : "") + g.gain.toFixed(1).replace(".", ",") + (Math.abs(g.gain) >= 2 ? " points" : " point") + "</b> sur 20 (objectif : +" + g.G.minGain + ").";
    let action = "";
    if (th) action = '<div class="cc-thread"><header><b>Ta demande de garantie</b><span class="cc-pill ' + th.status + '">' + (th.status === "done" ? "TRAITÉE" : "EN COURS D'EXAMEN") + "</span></header>" + (th.reply ? '<div class="cc-reply"><b>RÉPONSE DE FABIEN</b>' + esc(th.reply) + "</div>" : '<p class="cc-muted">Fabien examine ton dossier (ton plan, tes bilans et tes bacs blancs).</p>') + "</div>";
    else if (g.eligible) action = '<p>Tu as respecté le programme, mais ton score n\'a pas progressé comme prévu : le mois suivant peut t\'être offert.</p><button type="button" class="cc-btn gold" data-act="garantie-send">Demander mon mois offert</button>';
    else if (g.achieved) action = '<p>🎉 <b>Objectif atteint.</b> Ta note a progressé de ' + g.gain.toFixed(1).replace(".", ",") + (Math.abs(g.gain) >= 2 ? " points" : " point") + ". Continue sur cette lancée !</p>";
    else action = '<p class="cc-muted">La demande s\'ouvre quand les trois conditions sont remplies et que ta progression est inférieure à +' + g.G.minGain + (g.G.minGain >= 2 ? " points" : " point") + ".</p>";
    return '<section class="cc-card cc-gold-card"><div class="cc-eyebrow">GARANTIE PROGRESSION</div><h3>Tu travailles, ta note monte. Sinon, le mois suivant est offert.</h3><p>' + esc(g.G.summary) + "</p>" + crit + "<p>" + gainTxt + "</p>" + action + status() + '<p class="cc-muted" style="margin-top:12px">Conditions complètes : voir les conditions générales de vente.</p></section>';
  }

  /* ---------- espace de Fabien ---------- */
  async function loadOwner() { try { ui.owner = await call("/api/coach/admin/list"); } catch (e) { say(String(e.message || e), "error"); } }
  function adminThread(t) {
    const p = t.payload || {}, ico = { question: "Question", bilan: "Bilan", copie: "Copie à corriger", garantie: "Garantie" }[t.kind];
    let body = "";
    if (t.kind === "question") body = "<p>" + esc(p.body || "") + "</p>";
    if (t.kind === "bilan") { const s = p.snapshot || {}; body = "<p>Jours : " + esc((p.days || []).join(", ")) + " · " + esc((p.slots || []).join(", ")) + "</p><p>" + esc(p.goal || "") + "</p><p class=\"cc-muted\">Maîtrise " + (s.masteryPct ?? "?") + " % · plan " + (s.planPct ?? "—") + " % · à consolider : " + esc((s.fragile || []).join(", ")) + "</p>"; }
    if (t.kind === "copie") body = "<p>" + esc(p.bacTitle || "") + " · auto-évaluation " + (p.selfScore ?? "?") + " / 20</p><p>" + esc(p.note || "") + '</p><div class="cc-photos">' + (p.photos || []).map((u, i) => '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="Page ' + (i + 1) + '"></a>').join("") + "</div>";
    if (t.kind === "garantie") body = "<pre style='white-space:pre-wrap;font-size:12px'>" + esc(JSON.stringify(p, null, 1)) + "</pre>";
    const extra = t.kind === "bilan" ? '<div class="cc-grid2"><div class="cc-field"><label>Rendez-vous</label><input type="datetime-local" data-f="when"></div><div class="cc-field"><label>Lien visio</label><input type="url" data-f="link" placeholder="https://…"></div></div><div class="cc-field"><label>Mot pour les parents (facultatif)</label><textarea data-f="parentNote" style="min-height:60px"></textarea></div>' : t.kind === "copie" ? '<div class="cc-field"><label>Note sur 20</label><input type="number" min="0" max="20" step="0.25" data-f="score"></div>' : "";
    return '<div class="cc-thread cc-admin-thread" data-id="' + esc(t.id) + '"><header><b>' + ico + " · " + esc(t.title) + '</b><span class="cc-muted">' + esc(t.user_email || "") + " · " + esc(fmt(new Date(t.created_at), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })) + "</span></header>" + body + extra + '<textarea data-f="reply" placeholder="Ta réponse…"></textarea><button type="button" class="cc-btn small" data-act="admin-reply">Répondre</button></div>';
  }
  function panelOwner() {
    if (!isOwner()) return "";
    const o = ui.owner; if (!o) return '<section class="cc-card"><p>Chargement…</p></section>';
    return '<section class="cc-card"><div class="cc-eyebrow">ESPACE FABIEN</div><h3>' + nb(o.threads.length, "demande", "demandes") + " en attente</h3>" + (o.threads.length ? o.threads.map(adminThread).join("") : '<p class="cc-muted">Tout est à jour.</p>') + status() + "</section>" +
      '<section class="cc-card"><h3>Programmer une séance en direct</h3><div class="cc-grid2"><div class="cc-field"><label>Titre</label><input type="text" id="ccLTitle" maxlength="120"></div><div class="cc-field"><label>Date et heure</label><input type="datetime-local" id="ccLWhen"></div><div class="cc-field"><label>Durée (min)</label><input type="number" id="ccLDur" value="60" min="10" max="240"></div><div class="cc-field"><label>Niveau</label><input type="text" id="ccLLevel" placeholder="Terminale"></div></div><div class="cc-field"><label>Lien de connexion (https)</label><input type="url" id="ccLJoin" placeholder="https://meet.google.com/…"></div><div class="cc-field"><label>Description</label><textarea id="ccLDesc" maxlength="600" style="min-height:60px"></textarea></div><button type="button" class="cc-btn" data-act="admin-live">Programmer</button></section>' +
      '<section class="cc-card"><h3>Séances</h3>' + (o.sessions.length ? o.sessions.map(s => '<div class="cc-row" style="justify-content:space-between;padding:8px 0;border-top:1px dashed rgba(148,163,220,.2)"><span><b>' + esc(s.title) + '</b> <span class="cc-muted">· ' + esc(when(s.starts_at)) + (s.replay_url ? " · replay ✓" : "") + '</span></span><span class="cc-row"><button type="button" class="cc-btn small ghost" data-act="admin-replay" data-id="' + s.id + '">Replay</button><button type="button" class="cc-btn small ghost" data-act="admin-del" data-id="' + s.id + '">Supprimer</button></span></div>').join("") : '<p class="cc-muted">Aucune séance.</p>') + "</section>";
  }

  /* ---------- page ---------- */
  const TABS = () => [
    ...P.SERVICES.map(s => ({ id: s.id, glyph: s.glyph, title: s.title, min: s.min })),
    ...(isOwner() ? [{ id: "owner", glyph: "★", title: "Espace Fabien", min: null }] : [])
  ];
  const ORDER = ["plan", "questions", "bilan", "bacs", "live", "parents", "garantie", "owner"];
  const PANELS = { plan: panelPlan, questions: panelQuestions, bilan: panelBilan, bacs: panelBacs, live: panelLive, parents: panelParents, garantie: panelGarantie, owner: panelOwner };
  function hero() {
    const t = tier(), plan = t && P.PLANS[t];
    const badge = plan ? '<span class="cc-badge t-' + t + '">' + plan.glyph + " " + plan.name.toUpperCase() + "</span>" : '<span class="cc-badge">✦ COACHING</span>';
    const text = has("coach") ? "Ton plan, tes questions, tes bacs blancs et Fabien à portée de main : tout ce qu'il faut pour transformer le travail en résultats." : "Plan de travail sur mesure, questions à Fabien, bacs blancs corrigés, directs, espace parents… Voici ce que débloquent MathEvo Coach et Élite.";
    return '<section class="cc-hero' + (t === "elite" ? " t-elite" : "") + '"><span class="cc-orb a"></span><span class="cc-orb b"></span>' + badge + "<h1>Ton espace <em>Coaching</em></h1><p>" + text + "</p>" +
      (has("coach") ? "" : '<div style="margin-top:16px"><button type="button" class="cc-btn gold" data-act="plans">Voir les abonnements →</button></div>') + "</section>";
  }
  function render() {
    const host = root_(); if (!host) return;
    const tabs = TABS().sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
    host.innerHTML = (DEMO ? '<div class="cc-demo">Mode démonstration : tout est simulé sur cet appareil, rien n\'est envoyé et aucun compte n\'est utilisé.</div>' : "") + hero() +
      '<div class="cc-tabs" role="tablist">' + tabs.map(t => '<button type="button" role="tab" class="cc-tab' + (ui.tab === t.id ? " on" : "") + '" data-tab="' + t.id + '"><i aria-hidden="true">' + t.glyph + "</i>" + esc(t.title) + (t.min && !has(t.min) ? ' <span class="cc-lock" aria-label="verrouillé">🔒</span>' : "") + "</button>").join("") + "</div>" +
      (remoteError && tier() ? '<div class="cc-demo" style="border-color:rgba(255,141,158,.6);color:#ffb3bf;background:rgba(255,92,122,.1)">Le service de coaching ne répond pas encore : ' + esc(remoteError) + "</div>" : "") +
      '<div class="cc-panel" id="ccPanel"></div>';
    renderPanel();
  }
  function renderPanel() {
    const el = panelEl(); if (!el) return;
    el.innerHTML = (PANELS[ui.tab] || panelPlan)();
    $$all(".cc-tab").forEach(b => b.classList.toggle("on", b.dataset.tab === ui.tab));
    if (ui.tab === "bacs" && ui.bac && ui.bac.mode === "run") startTimer(C.byId(ui.bac.id)); else clearInterval(timerId);
    if (ui.tab === "bacs" && bridge()) bridge().typeset(el);
    if (ui.tab === "bacs" && ui.bac && ui.bac.mode === "correct") syncEvalButtons();
  }
  const $$all = sel => [...doc.querySelectorAll(sel)];
  function syncEvalButtons() {
    $$all(".cc-eval").forEach(box => { const v = ui.evals[box.dataset.key]; box.querySelectorAll("button").forEach(b => b.classList.toggle("on", v !== undefined && Number(b.dataset.v) === v)); });
  }
  function updateScore() {
    const bac = C.byId(ui.bac.id); if (!bac) return;
    const nq = bac.exercises.reduce((n, e) => n + e.questions.length, 0), el = $("#ccScore"); if (!el) return;
    el.textContent = bacScore(bac).toFixed(1).replace(".", ",");
    $("#ccEvalCount").textContent = Object.keys(ui.evals).length + " / " + nq + " questions corrigées";
    $("#ccBars").innerHTML = perTheme(bac).map(t => '<div class="cc-bar"><span>' + esc(t.theme) + "</span>" + meter(t.got, t.max) + "<em>" + t.got.toFixed(1).replace(".", ",") + " / " + t.max + "</em></div>").join("");
  }
  async function openTab(id) {
    ui.tab = id; ui.status = ""; ui.kind = ""; renderPanel();
    if (id === "parents" && has("coach")) { await loadParent(); if (ui.parent && Date.now() - (data.parentPushedAt || 0) > 6 * 3600000) { try { await pushSnapshot({ action: "update" }); } catch (e) { /* la prochaine ouverture réessaiera */ } } if (ui.tab === "parents") renderPanel(); }
    if (id === "owner") { await loadOwner(); if (ui.tab === "owner") renderPanel(); }
  }

  /* ---------- actions ---------- */
  const busy = async (fn, ok) => {
    if (ui.busy) return; ui.busy = true;
    try { await fn(); if (ok) say(ok, "ok"); } catch (e) { say(String(e.message || e).slice(0, 220), "error"); } finally { ui.busy = false; }
  };
  const val = id => { const el = $("#" + id); return el ? el.value.trim() : ""; };
  const picked = g => $$all('[data-g="' + g + '"].on').map(b => b.dataset.v);
  const ACTIONS = {
    plans() { const b = bridge(); (root.MathEvoNav ? root.MathEvoNav.go("premium") : (root.location.hash = "premium")); },
    "chip-day"(el) { const f = ui.planForm, v = Number(el.dataset.v); f.days = f.days.includes(v) ? f.days.filter(x => x !== v) : [...f.days, v]; el.classList.toggle("on"); },
    "chip-min"(el) { ui.planForm.minutes = Number(el.dataset.v); $$all('[data-act="chip-min"]').forEach(b => b.classList.toggle("on", b === el)); },
    chip(el) { el.classList.toggle("on"); },
    "plan-edit"() { ui.planForm = null; ui.planForm = { exam: data.plan.examDate || "", days: data.plan.days, minutes: data.plan.minutes }; renderPanel(); },
    "plan-cancel"() { ui.planForm = null; renderPanel(); },
    "plan-build"() {
      const f = ui.planForm; f.exam = val("ccExam");
      if (!f.days.length) { say("Choisis au moins un jour de travail.", "error"); return; }
      if (f.exam && f.exam < today()) { say("La date d'examen est déjà passée.", "error"); return; }
      data.plan = buildPlan({ examDate: f.exam, days: f.days, minutes: f.minutes }, data.plan); persist(); ui.planForm = null; renderPanel();
    },
    "plan-adjust"() { data.plan = buildPlan({ examDate: data.plan.examDate, days: data.plan.days, minutes: data.plan.minutes }, data.plan); persist(); renderPanel(); say("Plan ajusté d'après ta progression du moment.", "ok"); },
    toggle(el) { const t = data.plan.tasks.find(x => x.id === el.dataset.id); if (t) { t.done = el.checked; persist(); renderPanel(); } },
    "open-task"(el) {
      const t = data.plan.tasks.find(x => x.id === el.dataset.id); if (!t) return; const nav = root.MathEvoNav, b = bridge();
      if (t.kind === "bac") { ui.bac = { id: t.topicId.slice(4), mode: "intro" }; openTab("bacs"); return; }
      if (t.kind === "cours" || t.kind === "revision") b.openTopic(t.topicId); else nav && nav.go("exercises");
    },
    ask() { busy(async () => {
      const title = val("ccQTitle"), body = val("ccQBody"); if (title.length < 3 || body.length < 10) throw new Error("Donne un titre et décris ta question (10 caractères minimum).");
      await call("/api/coach/thread", { kind: "question", title: "Question : " + title, payload: { body, topic: val("ccQTopic"), level: bridge().level() } });
      await refreshRemote(); renderPanel(); say("Question envoyée ✓ Fabien te répond ici et par e-mail.", "ok");
    }); },
    "copy-prep"() { navigator.clipboard.writeText(prepText()).then(() => say("Fiche copiée.", "ok"), () => say("Copie impossible sur cet appareil.", "error")); },
    "bilan-send"() { busy(async () => {
      const days = picked("bdays"), slots = picked("bslots"); if (!days.length) throw new Error("Choisis au moins un jour possible.");
      await call("/api/coach/thread", { kind: "bilan", title: "Bilan du mois de " + fmt(new Date(), { month: "long" }), payload: { days, slots, goal: val("ccBGoal"), snapshot: buildSnapshot() } });
      await refreshRemote(); renderPanel(); say("Demande envoyée ✓ Fabien te propose un créneau ici et par e-mail.", "ok");
    }); },
    "bac-open"(el) { ui.bac = { id: el.dataset.id, mode: "intro" }; ui.evals = {}; renderPanel(); window.scrollTo({ top: 0 }); },
    "bac-back"() { ui.bac = null; ui.evals = {}; ui.photos = []; clearInterval(timerId); renderPanel(); },
    "bac-start"() { const b = data.bacs[ui.bac.id] = data.bacs[ui.bac.id] || { attempts: [] }; ui.run = b.active = { startedAt: Date.now() }; persist(); ui.bac.mode = "run"; renderPanel(); window.scrollTo({ top: 0 }); },
    "bac-review"() { ui.bac.mode = "correct"; renderPanel(); },
    "bac-finish"() { if (!confirm("Terminer le sujet et afficher la correction ?")) return; const b = data.bacs[ui.bac.id]; ui.run = null; if (b) { b.lastDuration = b.active ? Math.round((Date.now() - b.active.startedAt) / 60000) : null; delete b.active; persist(); } ui.bac.mode = "correct"; renderPanel(); window.scrollTo({ top: 0 }); },
    eval(el) { const key = el.closest(".cc-eval").dataset.key; ui.evals[key] = Number(el.dataset.v); syncEvalButtons(); updateScore(); },
    "bac-save"() {
      const bac = C.byId(ui.bac.id), nq = bac.exercises.reduce((n, e) => n + e.questions.length, 0);
      if (Object.keys(ui.evals).length < nq && !confirm("Il reste des questions non corrigées (comptées 0). Enregistrer quand même ?")) return;
      const b = data.bacs[bac.id] = data.bacs[bac.id] || { attempts: [] };
      b.attempts.push({ at: Date.now(), score: Math.round(bacScore(bac) * 10) / 10, minutes: b.lastDuration || null, themes: perTheme(bac) }); persist();
      say("Note enregistrée ✓", "ok");
    },
    "copie-send"() { busy(async () => {
      const bac = C.byId(ui.bac.id); if (!ui.photos.length) throw new Error("Ajoute au moins une photo de ta copie.");
      await call("/api/coach/thread", { kind: "copie", title: "Copie : " + bac.title, payload: { bacId: bac.id, bacTitle: bac.title, selfScore: Math.round(bacScore(bac) * 10) / 10, note: val("ccCNote"), photos: ui.photos } });
      ui.photos = []; await refreshRemote(); renderPanel(); say("Copie envoyée ✓ Tu recevras ta note et les commentaires de Fabien ici.", "ok");
    }); },
    "live-reg"(el) { busy(async () => { await call("/api/coach/live/register", { sessionId: el.dataset.id }); await refreshRemote(); renderPanel(); }); },
    "live-cancel"(el) { busy(async () => { await call("/api/coach/live/register", { sessionId: el.dataset.id, cancel: true }); await refreshRemote(); renderPanel(); }); },
    "live-ics"(el) {
      const s = remote.live.find(x => x.id === el.dataset.id); if (!s) return;
      const a = doc.createElement("a"); a.href = URL.createObjectURL(new Blob([ics(s)], { type: "text/calendar" })); a.download = "mathevo-direct.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    "parent-create"() { busy(async () => { await pushSnapshot({ action: "create", email: val("ccPEmail"), weekly: !!($("#ccPWeekly") && $("#ccPWeekly").checked) }); renderPanel(); }, "Lien créé ✓"); },
    "parent-copy"() { navigator.clipboard.writeText(parentUrl(ui.parent.token)).then(() => say("Lien copié.", "ok"), () => say("Copie impossible : sélectionne le lien à la main.", "error")); },
    "parent-save"() { busy(async () => { await pushSnapshot({ action: "update", email: val("ccPEmail"), weekly: !!$("#ccPWeekly").checked }); renderPanel(); }, "Enregistré ✓"); },
    "parent-refresh"() { busy(async () => { await pushSnapshot({ action: "update" }); renderPanel(); }, "Résumé mis à jour ✓"); },
    "parent-send"() { busy(async () => { await pushSnapshot({ action: "update", email: val("ccPEmail") }); await call("/api/parent/send", {}); renderPanel(); }, "E-mail envoyé ✓"); },
    "parent-revoke"() { if (!confirm("Désactiver ce lien ? Tes parents ne pourront plus l'ouvrir.")) return; busy(async () => { await call("/api/parent/link", { action: "revoke" }); ui.parent = null; renderPanel(); }, "Lien désactivé."); },
    "garantie-send"() { busy(async () => {
      const g = guaranteeState(); if (!g.eligible) throw new Error("Les conditions ne sont pas encore toutes remplies.");
      await call("/api/coach/thread", { kind: "garantie", title: "Demande de garantie progression", payload: { snapshot: buildSnapshot(), planPct: g.pct, bilans: g.bilans, gain: g.gain, bacs: g.att.map(a => ({ at: a.at, score: a.score, id: a.id })) } });
      await refreshRemote(); renderPanel(); say("Demande envoyée ✓ Fabien examine ton dossier.", "ok");
    }); },
    "admin-reply"(el) { busy(async () => {
      const box = el.closest(".cc-admin-thread"), f = n => { const x = box.querySelector('[data-f="' + n + '"]'); return x ? x.value.trim() : ""; };
      const rp = {}; if (f("when")) rp.when = new Date(f("when")).toISOString(); if (f("link")) rp.link = f("link"); if (f("parentNote")) rp.parentNote = f("parentNote"); if (f("score")) rp.score = Number(f("score"));
      await call("/api/coach/admin/reply", { id: box.dataset.id, reply: f("reply"), replyPayload: rp }); await loadOwner(); renderPanel(); say("Réponse envoyée ✓", "ok");
    }); },
    "admin-live"() { busy(async () => {
      if (!val("ccLTitle") || !val("ccLWhen")) throw new Error("Titre et date obligatoires.");
      await call("/api/coach/admin/live", { action: "create", title: val("ccLTitle"), startsAt: new Date(val("ccLWhen")).toISOString(), durationMin: Number(val("ccLDur")) || 60, level: val("ccLLevel"), joinUrl: val("ccLJoin"), description: val("ccLDesc") });
      await loadOwner(); await refreshRemote(); renderPanel(); say("Séance programmée ✓", "ok");
    }); },
    "admin-replay"(el) { const url = prompt("Lien du replay (https) :"); if (!url) return; busy(async () => { await call("/api/coach/admin/live", { action: "update", id: el.dataset.id, replayUrl: url }); await loadOwner(); await refreshRemote(); renderPanel(); }, "Replay ajouté ✓"); },
    "admin-del"(el) { if (!confirm("Supprimer cette séance ?")) return; busy(async () => { await call("/api/coach/admin/live", { action: "delete", id: el.dataset.id }); await loadOwner(); await refreshRemote(); renderPanel(); }, "Séance supprimée."); }
  };

  function mount() {
    const host = root_(); if (!host || built) return; built = true;
    host.addEventListener("click", e => {
      const tab = e.target.closest("[data-tab]"); if (tab) { openTab(tab.dataset.tab); return; }
      const el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
      const fn = ACTIONS[el.dataset.act]; if (fn && el.tagName !== "INPUT") fn(el);
    });
    host.addEventListener("change", async e => {
      if (e.target.matches('input[data-act="toggle"]')) { ACTIONS.toggle(e.target); return; }
      if (e.target.id === "ccPhotos") {
        const files = [...e.target.files].slice(0, 3 - ui.photos.length);
        try { for (const f of files) ui.photos.push(await compress(f)); } catch (err) { say(String(err.message), "error"); }
        const list = $("#ccPhotoList"); if (list) list.innerHTML = ui.photos.map((u, i) => '<img src="' + u + '" alt="Page ' + (i + 1) + '">').join("");
      }
    });
  }
  async function show() {
    if (!built) mount();
    if (!has("coach") && !isOwner()) ui.tab = ui.tab || "plan";
    autoAdjust();
    render();
    await refreshRemote();
    render();
    if (ui.tab === "owner") openTab("owner");
  }
  function init() {
    if (root.MATHEVO_STORE_BUILD === true) { doc.querySelectorAll('[data-view="coach"]').forEach(n => n.remove()); const v = $("#view-coach"); if (v) v.remove(); return; }
    // Les cartes de l'accueil et de l'aperçu ouvrent les abonnements : on garde l'ancre du palier choisi.
    doc.addEventListener("click", e => { const f = e.target.closest("[data-plan-focus]"); if (f) root.MathEvoPremiumPreview && root.MathEvoPremiumPreview.focus && root.MathEvoPremiumPreview.focus(f.dataset.planFocus); }, true);
    doc.addEventListener("maths2:subscription-updated", () => { if ($("#view-coach") && $("#view-coach").classList.contains("active")) show(); else remote = null; });
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
  root.MathEvoCoaching = { show, buildPlan, guaranteeState, buildSnapshot, demo: DEMO };
})(window);
