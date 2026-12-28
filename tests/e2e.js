/* Parcours de non-régression. Usage : servir le dépôt en local puis ouvrir /tests/e2e.html.
   Les appels à l'IA et au serveur de compte sont remplacés par des réponses fictives. */
(async () => {
  "use strict";
  const summary = document.getElementById("summary"), list = document.getElementById("results");
  // Ces tests effacent la progression : jamais ailleurs qu'en local.
  if (!["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
    summary.textContent = "Refusé : ces tests ne s'exécutent que sur un serveur local.";
    return;
  }
  const KEYS = ["maths4_studio_v1", "maths4_studio_v1__illisible", "maths4_studio_v1__avant_remplacement", "maths2_profile_v1", "maths2_sync_v1", "mathevo_prefs_v1", "mathevo_accueil_v1", "mathevo_avis_v1"];
  const original = KEYS.map(k => [k, localStorage.getItem(k)]);
  const frame = document.getElementById("app"), results = [], errors = [], aiCalls = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let w, d, aiReply = "Réponse fictive.", aiFails = false, aiStatus = 200, aiError = "";
  const q = s => d.querySelector(s), qq = s => [...d.querySelectorAll(s)];
  const state = () => JSON.parse(localStorage.getItem("maths4_studio_v1") || "{}");
  const view = () => q(".view.active")?.id.replace("view-", "");
  // Les paramètres s'ouvrent par le bouton de profil, au bas du menu.
  const nav = async name => { q(name === "settings" ? "button.profile" : '.nav-link[data-view="' + name + '"]').click(); await wait(200); };
  // Oublie le niveau de l'élève : les pages Cours et Révisions proposent alors tous les niveaux.
  const forgetLevel = async () => {
    frame.src = "about:blank"; await wait(200); const saved = state();
    if (saved.adaptive) { delete saved.adaptive.level; localStorage.setItem("maths4_studio_v1", JSON.stringify(saved)); }
    await boot();
  };
  const until = async selector => { for (let n = 0; n < 50 && !q(selector); n++) await wait(100); return q(selector); };
  const check = (condition, message) => { if (!condition) throw new Error(message); };

  async function boot(hash = "", width = 1200) {
    frame.style.width = width + "px";
    await new Promise(resolve => { frame.onload = resolve; frame.src = "../app.html?run=" + Math.random() + hash; });
    w = frame.contentWindow; d = frame.contentDocument;
    w.addEventListener("error", e => errors.push(e.message));
    w.addEventListener("unhandledrejection", e => errors.push(String(e.reason)));
    const realError = w.console.error.bind(w.console);
    w.console.error = (...args) => { errors.push(args.map(String).join(" ")); realError(...args); };
    w.confirm = () => true;
    const realFetch = w.fetch.bind(w);
    w.fetch = (url, options) => {
      if (!String(url).includes("workers.dev")) return realFetch(url, options);
      aiCalls.push(JSON.parse(options?.body || "{}"));
      return aiFails ? Promise.reject(new Error("panne simulée")) : Promise.resolve(new w.Response(JSON.stringify(aiStatus === 200 ? { reply: aiReply } : { error: aiError }), { status: aiStatus }));
    };
    await wait(900);
    const welcome = q("#welcomeModal"); if (welcome) welcome.hidden = true;
  }
  const premium = () => { w.Maths2Account = { isPremium: true, accessToken: "jeton-fictif", scheduleSync() {} }; };
  async function openExercise() {
    await nav("home"); q("#dailyStart").click(); await wait(500);
    // Sans profil adaptatif, le bouton ouvre la liste : on choisit alors un exercice comme un élève.
    if (!q("#selfAnswer")) {
      await nav("exercises");
      for (const selector of ["#exerciseNiveaux [data-niveau='L1']", "[data-ex-topic='limits']", "#exerciseList .ex-cartes [data-ex]"]) { q(selector)?.click(); await wait(250); }
      await wait(300);
    }
    check(q("#selfAnswer"), "aucun exercice ouvert");
  }
  const openCourse = async id => { await nav("courses"); const title = w.TOPICS.find(t => t.id === id).title; const search = q("#courseSearch"); search.value = title; search.dispatchEvent(new w.Event("input")); await wait(120); q('[data-topic="' + id + '"]').click(); await wait(500); };
  const setLevel = async level => { q("#navLevel").value = level; q("#navLevel").dispatchEvent(new w.Event("change")); await wait(400); };
  async function attachProofPhoto() {
    const canvas = d.createElement("canvas"); canvas.width = 40; canvas.height = 40;
    const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
    const transfer = new w.DataTransfer(); transfer.items.add(new w.File([blob], "copie.png", { type: "image/png" }));
    q("#proofPhoto").files = transfer.files; q("#proofPhoto").dispatchEvent(new w.Event("change")); await wait(500);
  }
  // ?only=mission|paramètres : ne lance que les étapes dont le nom commence ainsi (utile pour répartir le parcours).
  const only = new URLSearchParams(location.search).get("only")?.split("|");
  async function test(name, fn) {
    if (only && !only.some(prefix => name.startsWith(prefix))) return;
    if (!w) await boot();
    const before = errors.length;
    try {
      await fn();
      // Avis du navigateur quand une transition visuelle entre deux pages est abandonnée par un rechargement rapide du test.
      const added = errors.slice(before).filter(message => !/Transition was skipped/.test(message));
      check(!added.length, "erreurs de console : " + added.slice(0, 3).join(" | "));
      results.push({ name, ok: true });
    } catch (error) { results.push({ name, ok: false, detail: error.message }); }
    const item = document.createElement("li"), last = results.at(-1);
    item.className = last.ok ? "ok" : "ko";
    item.textContent = (last.ok ? "✓ " : "✗ ") + name + (last.detail ? " — " + last.detail : "");
    list.append(item);
  }

  KEYS.forEach(k => localStorage.removeItem(k));
  localStorage.setItem("mathevo_accueil_v1", "1"); // l'écran « Bonjour ! » de la première visite masquerait la recherche
  localStorage.setItem("maths2_profile_v1", JSON.stringify({ firstName: "Test", guest: true }));
  try {
    await test("démarrage sans erreur", async () => { await boot(); check(view() === "home", "vue " + view()); check(q("#dailyTitle").textContent.length > 5, "recommandation vide"); });

    await test("navigation : toutes les vues et adresse à jour", async () => {
      for (const name of ["courses", "exercises", "tutor", "visuals", "review", "progress", "home"]) {
        await nav(name); check(view() === name, name + " non affichée"); check(w.location.hash === "#" + name, "adresse " + w.location.hash);
      }
    });
    await test("navigation : Précédent et Suivant", async () => {
      await nav("courses"); await nav("review");
      w.history.back(); await wait(500); check(view() === "courses", "après Précédent : " + view());
      w.history.forward(); await wait(500); check(view() === "review", "après Suivant : " + view());
    });
    await test("navigation : un lien direct ouvre la vue", async () => { await boot("#progress"); check(view() === "progress", "vue " + view()); });

    await test("exercice : réponse, indice, correction et enregistrement", async () => {
      await openExercise();
      q("#hintBtn").click(); q("#solutionBtn").click(); await wait(200);
      q('.rating-btn[data-score="2"]').click(); await wait(200);
      const event = state().adaptive.events.at(-1);
      check(event.source === "exercise" && event.independent === false, "une réponse aidée doit être enregistrée comme aidée");
    });
    await test("brouillon : conservé même si la page est quittée aussitôt", async () => {
      await openExercise();
      const field = q("#selfAnswer"), id = state().adaptive && null;
      field.value = "brouillon-urgent"; field.dispatchEvent(new w.Event("input"));
      await boot();
      check(Object.values(state().drafts || {}).includes("brouillon-urgent"), "brouillon perdu" + (id || ""));
    });
    await test("le sélecteur de difficulté change la liste", async () => {
      await openExercise(); q("#exerciseBack").click(); await wait(200);
      const all = qq("#exerciseList .exercise-item").length; q('#exerciseFiltres [data-ex-diff="Intermédiaire"]').click(); await wait(300);
      const shown = qq("#exerciseList .difficulty").map(e => e.textContent);
      check(shown.length && shown.length < all && shown.every(t => t === "Intermédiaire"), "liste : " + shown.join(","));
      check(q('#exerciseFiltres [data-ex-diff="Intermédiaire"]').getAttribute("aria-pressed") === "true", "filtre non signalé");
    });
    await test("exercices avancés verrouillés sans Premium", async () => {
      q('#exerciseFiltres [data-ex-diff="Avancé"]').click(); await wait(300);
      const cards = qq("#exerciseList .exercise-item"); check(cards.length && cards.every(c => c.classList.contains("ferme") && c.textContent.includes("Premium")), "verrou absent");
      cards[0].click(); await wait(500); check(view() === "premium" && !q("#selfAnswer"), "un exercice avancé s'ouvre sans Premium : " + view());
    });

    await test("une photo de preuve ne part pas avec le tuteur", async () => {
      await openExercise(); premium(); await attachProofPhoto(); aiCalls.length = 0;
      await nav("tutor"); q("#chatInput").value = "question générale"; q("#sendChat").click(); await wait(500);
      check(aiCalls.length === 1 && !aiCalls[0].image, "image jointe au tuteur");
    });
    const fakeAnalysis = ["## LIGNES", "L1 | juste | aucun |", "L2 | fausse | calcul | Le calcul de cette ligne est faux (réponse fictive).", "## PREMIERE_ERREUR", "L2", "## EXPLICATION", "Explication fictive.", "## INDICE_1", "Indice fictif ?", "## INDICE_2", "Autre indice.", "## CORRECTION", "SOLUTION-FICTIVE", "## REDACTION", "Remarque.", "## PROFIL", '{"verdict":"erronee","confiance":"haute","types_erreur":["calcul"]}'].join("\n");
    const edit = value => { const area = q("#proofTranscript"); area.value = value; area.dispatchEvent(new w.Event("input")); };
    await test("Proof étape 1 : la photo part seule, pour retranscription, sans historique", async () => {
      await openExercise(); await attachProofPhoto(); aiCalls.length = 0;
      aiReply = "## TRANSCRIPTION\nL1 : Soit $x>0$.\nL2 : alors [ambigu : 2x ou 2z] $>0$";
      q("#sendProofReview").click(); await wait(900);
      check(aiCalls.length === 1, "envois : " + aiCalls.length); check(String(aiCalls[0].image).startsWith("data:image/"), "photo absente");
      check(aiCalls[0].messages.length === 1, "historique joint"); check(aiCalls[0].text.includes("N'évalue rien"), "consigne de retranscription absente");
      check(!q("#proofConfirm").hidden && q("#proofTranscript").value.includes("[ambigu"), "retranscription non affichée");
      check(q("#proofConfirm .proof-photo"), "photo non affichée pour comparaison");
    });
    await test("Proof : impossible d'analyser avec un doute de lecture ou sans confirmation", async () => {
      q("#proofCertify").click(); await wait(150); check(q("#proofAnalyse").disabled, "analyse possible malgré le doute");
      edit("Soit $x>0$.\nalors $2x<0$"); await wait(150); check(q("#proofAnalyse").disabled, "confirmation non redemandée après modification");
      q("#proofCertify").click(); await wait(150); check(!q("#proofAnalyse").disabled, "bouton bloqué");
    });
    await test("Proof : la retranscription en cours survit à un rechargement", async () => {
      await boot(); premium(); await openExercise();
      const saved = Object.keys(state().proofDrafts || {}); check(saved.length === 1, "brouillon perdu");
      check(!JSON.stringify(state().proofDrafts).includes("data:image"), "photo enregistrée");
    });
    await test("Proof étape 2 : seul le texte confirmé est analysé, ligne par ligne", async () => {
      const id = Object.keys(state().proofDrafts)[0];
      if (!q("#proofTranscript")) { q("#exerciseBack").click(); await wait(200); q('#exerciseList [data-ex="' + id + '"]')?.click(); await wait(500); }
      check(q("#proofTranscript"), "panneau absent"); aiCalls.length = 0; aiReply = fakeAnalysis;
      const events = state().adaptive.events.length;
      q("#proofCertify").click(); await wait(150); q("#proofAnalyse").click(); await wait(1200);
      check(aiCalls.length === 1 && !aiCalls[0].image, "image jointe à l'analyse"); check(aiCalls[0].text.includes("L2 : alors $2x<0$"), "texte confirmé absent");
      check(qq("#proofReport .proof-line").length === 2, "analyse par ligne absente"); check(q("#proofReport .proof-first b").textContent === "L2", "première erreur non mise en évidence");
      check(!q("#proofReport").textContent.includes("SOLUTION-FICTIVE"), "correction visible trop tôt");
      check(state().adaptive.events.length === events, "profil modifié sans confirmation");
    });
    await test("Proof : indices puis correction à la demande, puis confirmation", async () => {
      q("#proofReport [data-proof-hint]").click(); q("#proofReport [data-proof-solution]").click(); await wait(300);
      check(q("#proofReport").textContent.includes("SOLUTION-FICTIVE"), "correction absente");
      const events = state().adaptive.events.length; q("#proofReport [data-proof-accept]").click(); await wait(300);
      check(state().adaptive.events.length >= events && state().adaptive.events.at(-1).source === "proof", "non enregistré");
    });
    await test("Proof : « l'IA a mal lu » ramène au texte sans toucher au profil", async () => {
      const events = JSON.stringify(state().adaptive.events); q("#proofReport [data-proof-misread]").click(); await wait(500);
      check(q("#proofTranscript")?.value.includes("2x<0"), "texte non repris"); check(JSON.stringify(state().adaptive.events) === events, "profil modifié");
      q("#proofDiscard").click(); await wait(200); check(q("#proofConfirm").hidden, "abandon inopérant");
    });
    await test("Proof : réponse contradictoire affichée comme non retenue", async () => {
      q("#selfAnswer").value = "ligne un\nligne deux"; q("#selfAnswer").dispatchEvent(new w.Event("input")); aiCalls.length = 0;
      q("#sendProofReview").click(); await wait(300); check(aiCalls.length === 0, "texte envoyé avant confirmation");
      aiReply = fakeAnalysis.replace('"erronee"', '"valide"'); q("#proofCertify").click(); await wait(150); q("#proofAnalyse").click(); await wait(1200);
      check(q("#proofReport").textContent.includes("Analyse non retenue") && !q("#proofReport [data-proof-accept]"), "verdict contradictoire accepté");
    });
    await test("tuteur : niveau, paliers d'indices et solution sur demande", async () => {
      premium(); aiReply = "Réponse fictive."; await nav("tutor"); q("#clearChat").click(); aiCalls.length = 0;
      q("#chatInput").value = "je ne comprends pas la continuité"; q("#sendChat").click(); await wait(600);
      check(aiCalls[0].text.includes("Palier 0") && aiCalls[0].text.includes("Extrait du cours MathEvo « Continuité »"), "consignes initiales");
      q("#tutorHint").click(); await wait(600); check(aiCalls[1].text.includes("Palier 1"), "palier 1");
      q("#tutorHint").click(); await wait(600); check(aiCalls[2].text.includes("Palier 2"), "palier 2");
      w.confirm = () => false; q("#tutorSolution").click(); await wait(300); check(aiCalls.length === 3, "solution envoyée sans confirmation");
      w.confirm = () => true; q("#tutorSolution").click(); await wait(600); check(aiCalls[3].text.includes("demande explicitement la solution"), "solution");
      q("#chatInput").value = "autre question"; q("#sendChat").click(); await wait(600); check(!aiCalls[4].text.includes("demande explicitement la solution"), "mode solution resté actif");
    });
    await test("cours : toutes les fiches affichent démonstrations en étapes et contre-exemples sans formule cassée", async () => {
      await boot(); const problems = [];
      for (const t of w.TOPICS) {
        await nav("courses"); const input = q("#courseSearch"); input.value = t.title; input.dispatchEvent(new w.Event("input")); await wait(60);
        const item = q('[data-topic="' + t.id + '"]'); if (!item) { problems.push(t.id + " introuvable"); continue; }
        item.click(); await wait(450);
        const detail = q("#courseDetail"); qq("#courseDetail details").forEach(x => x.open = true);
        const cards = qq("#courseDetail .theorem-card").length, expected = t.theorems.length;
        if (cards !== expected) problems.push(t.id + " : " + cards + "/" + expected + " théorèmes");
        if (qq("#courseDetail ol.proof-steps").length !== expected) problems.push(t.id + " : étapes");
        if (!detail.querySelector(".lesson-counter")) problems.push(t.id + " : contre-exemples");
        if (detail.querySelector("mjx-merror, [data-mjx-error]")) problems.push(t.id + " : formule en erreur");
        const copy = detail.cloneNode(true); copy.querySelectorAll("mjx-container").forEach(n => n.remove());
        if (/\\[a-zA-Z]{2,}|\$/.test(copy.textContent)) problems.push(t.id + " : LaTeX brut « " + copy.textContent.match(/.{0,20}(\\[a-zA-Z]{2,}|\$).{0,20}/)[0] + " »");
      }
      check(!problems.length, problems.slice(0, 8).join(" ; "));
    });
    await test("nouveaux exercices : énoncé, indices et correction rendus", async () => {
      const problems = []; await boot(); premium();
      for (const e of w.EXERCISES.filter(x => x.id.startsWith("adv-") || /^x-(pre|term|sec|b3)-.*-7$/.test(x.id)).slice(0, 40)) {
        w.MathEvoApp.openExercise(e.id); await until("#solutionBtn"); await wait(250); for (let n = 0; n < (e.hints || []).length; n++) q("#hintBtn").click();
        q("#solutionBtn").click(); await wait(200); q("#solutionBox [data-tout]")?.click(); await wait(450);
        const box = q("#exerciseDetail");
        if (q("#solutionBox").hidden || qq("#solutionBox .sol-pas").some(p => p.hidden)) problems.push(e.id + " : correction incomplète");
        if (box.querySelector("mjx-merror, [data-mjx-error]")) problems.push(e.id + " : formule en erreur");
        const copy = box.cloneNode(true); copy.querySelectorAll("mjx-container, textarea").forEach(n => n.remove());
        const left = copy.querySelector(".question-box").textContent + copy.querySelector("#solutionBox").textContent + (copy.querySelector("#hintBox")?.textContent || "");
        if (/\\[a-zA-Z]{2,}|\$/.test(left)) problems.push(e.id + " : LaTeX brut " + left.match(/.{0,20}(\\[a-zA-Z]{2,}|\$).{0,20}/)[0]);
      }
      check(!problems.length, problems.slice(0, 8).join(" ; "));
    });

    await test("une photo jointe au tuteur ne part pas avec un examen", async () => {
      await nav("tutor"); const canvasPhoto = "x";
      const canvas = d.createElement("canvas"); canvas.width = 20; canvas.height = 20;
      const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
      const transfer = new w.DataTransfer(); transfer.items.add(new w.File([blob], canvasPhoto + ".png", { type: "image/png" }));
      q("#tutorImage").files = transfer.files; q("#tutorImage").dispatchEvent(new w.Event("change")); await wait(500);
      aiCalls.length = 0; q("#startIntelligentExam").click(); await wait(900);
      check(aiCalls.length === 1 && !aiCalls[0].image, "photo envoyée avec la génération d'examen");
    });
    await test("panne IA : message d'erreur et bouton réactivé", async () => {
      aiFails = true; const before = errors.length;
      await nav("tutor"); q("#chatInput").value = "test"; q("#sendChat").click(); await wait(500);
      aiFails = false; errors.length = before;
      check(!q("#sendChat").disabled, "bouton bloqué"); check(q("#tutorStatus").textContent.includes("Échec"), "pas de message");
    });

    await test("deux onglets : une modification extérieure n'est pas écrasée", async () => {
      await boot();
      const external = state(); external.drafts = { ...(external.drafts || {}), "m4-1": "écrit-ailleurs" };
      localStorage.setItem("maths4_studio_v1", JSON.stringify(external));
      await wait(500); await nav("review"); await nav("home"); q("#adLevel").value = "L1"; q("#adLevel").dispatchEvent(new w.Event("change")); await wait(300);
      check(state().drafts["m4-1"] === "écrit-ailleurs", "modification de l'autre onglet perdue");
    });
    await test("phase 5 : la recommandation affiche ses raisons et son accompagnement", async () => {
      await boot(); await nav("home");
      check(qq("#dailyWhy .ad-factors li").length >= 1, "aucune raison affichée"); check(qq("#dailyMeta span").length === 4, "type et accompagnement absents");
      for (const name of ["next", "reviews", "goals"]) check(q('[data-ad-card="' + name + '"]'), "carte absente : " + name);
    });
    await test("phase 5 : ajouter puis retirer un objectif, avec échéance", async () => {
      const add = q("#adGoalAdd"); add.value = "eigenvalues"; add.dispatchEvent(new w.Event("change")); await wait(400);
      check(state().adaptive.goals.topics[0] === "eigenvalues" && q(".ad-goal").textContent.includes("prérequis"), "objectif non enregistré");
      const date = q("#adGoalDate"); date.value = "2030-01-01"; date.dispatchEvent(new w.Event("change")); await wait(400);
      await boot(); check(state().adaptive.goals.date === "2030-01-01" && q("#adGoalDate").value === "2030-01-01", "échéance perdue au rechargement");
      q("[data-ad-goal-remove]").click(); await wait(400); check(!state().adaptive.goals.topics.length, "objectif non retiré");
    });
    await test("phase 5 : la file de travail ouvre l'exercice annoncé", async () => {
      const button = q('[data-ad-card="next"] [data-ad-exercise]'); check(button, "file vide"); button.click(); await wait(500);
      check(view() === "exercises" && q("#selfAnswer") && q(".ad-support"), "exercice ou accompagnement absent");
    });
    await test("phase 5 : le temps affiché est mesuré et enregistré avec la tentative", async () => {
      await wait(11000); q('.rating-btn[data-score="0"]').click(); await wait(300);
      const event = state().adaptive.events.at(-1); check(event.durationSec >= 10 && event.durationSec <= 30, "durée : " + event.durationSec);
    });
    await test("phase 5 : fiche de compétence avec erreurs, temps, stabilité et prochaine révision", async () => {
      const box = q("#errorTypePanel"); box.querySelector('input[value="hypothese"]').click(); box.querySelector("button").click(); await wait(300);
      check(state().adaptive.events.at(-1).errorTags.includes("hypothese"), "cause non enregistrée");
      await nav("progress"); const worked = w.TOPICS.find(t => t.id === state().adaptive.events.at(-1).competencyId).title; const card = qq("#masteryList .ad-mastery").find(x => x.querySelector("summary b").textContent === worked)?.querySelector(".ad-profile"); check(card, "fiche absente : " + worked);
      for (const text of ["Hypothèse oubliée", "Temps médian", "Stabilité", "Prochaine révision", "Confiance"]) check(card.textContent.includes(text), "manque : " + text);
    });
    await test("phase 5 : en autonomie, le premier indice demande une confirmation", async () => {
      await boot(); const s = state(), now = Date.now(), pick = w.EXERCISES.filter(e => e.topic === "limits" && e.difficulty !== "Avancé").slice(0, 2);
      s.adaptive.events = pick.map((e, i) => ({ competencyId: "limits", itemId: e.id, correct: true, independent: true, hintLevel: 0, errorTags: [], source: "exercise", difficulty: e.difficulty, timestamp: new Date(now - 1000 + i).toISOString() }));
      localStorage.setItem("maths4_studio_v1", JSON.stringify(s)); await boot(); await openExercise();
      const other = w.EXERCISES.find(e => e.topic === "limits" && e.difficulty === "Facile" && !pick.includes(e));
      q("#exerciseBack").click(); await wait(200); await nav("courses"); await nav("progress"); await nav("home");
      q('[data-ad-course="limits"]')?.click(); await wait(400); q("#courseDetail [data-ex], #courseDetail #topicPractice")?.click();
      if (!q(".ad-support-autonomy")) { w.MathEvoApp.openExercise((other || pick[0]).id); await wait(500); }
      check(q(".ad-support-autonomy, .ad-support-transfer"), "mode autonomie non affiché : " + q(".ad-support")?.textContent);
      q("#hintBtn").click(); await wait(100); check(q("#hintBox").hidden, "indice affiché sans confirmation");
      q("#hintBtn").click(); await wait(200); check(!q("#hintBox").hidden, "indice inaccessible");
      s.adaptive.events = []; await boot();
    });
    await test("phase 5 : tableau de bord et fiches sans débordement à 375 px", async () => {
      await boot("", 375); await nav("home"); qq("#adaptiveCockpit details").forEach(x => x.open = true); await wait(200);
      check(d.documentElement.scrollWidth - d.documentElement.clientWidth <= 1, "accueil déborde");
      await nav("progress"); qq("#masteryList details").forEach(x => x.open = true); await wait(200);
      check(d.documentElement.scrollWidth - d.documentElement.clientWidth <= 1, "progression déborde"); await boot();
    });
    await test("profil désactivé : aucune tentative analysée", async () => {
      q("#adEnabled").click(); await wait(300);
      const events = state().adaptive.events.length, attempts = JSON.stringify(state().attempts);
      await openExercise(); q('.rating-btn[data-score="0"]').click(); await wait(200);
      check(state().adaptive.events.length === events && JSON.stringify(state().attempts) === attempts, "tentative enregistrée");
      await nav("home"); q("#adEnabled").click(); await wait(300);
    });
    await test("effacement du suivi complet, notes conservées", async () => {
      await openExercise(); const note = q("#exerciseNotebook .notebook-text"); note.value = "note-gardée"; note.dispatchEvent(new w.Event("input"));
      q('.rating-btn[data-score="1"]').click(); await wait(600); await nav("home"); q("#adErase").click(); await wait(400);
      const s = state();
      check(!s.adaptive.events.length && !Object.keys(s.attempts).length && !s.proofReviews.length && !s.diagnostic, "suivi restant");
      check(JSON.stringify(s.notes).includes("note-gardée"), "note effacée");
      check(localStorage.getItem("maths4_studio_v1__avant_remplacement") === null, "copie du suivi conservée");
    });

    /* ---------- Labo visuel ---------- */
    let lab;
    async function openLab() {
      await nav("visuals");
      for (let n = 0; n < 150 && !w.MathEvoLabInstance; n++) await wait(100);
      lab = w.MathEvoLabInstance; check(lab, "labo non chargé"); await wait(200);
      // Le navigateur suspend requestAnimationFrame dans un panneau masqué : on le remplace pour tester l'animation.
      w.requestAnimationFrame = callback => w.setTimeout(() => callback(w.performance.now()), 16);
      w.cancelAnimationFrame = id => w.clearTimeout(id);
    }
    const picture = () => { lab.flush(); return lab.canvas.toDataURL() + "|" + q("#labInfo").dataset.html + "|" + q("#labStatus").textContent; };
    const readable = () => q("#labInfo").textContent + " " + q("#labStatus").textContent + " " + (q("#labInfo").dataset.html || "");
    const badText = () => /NaN|undefined|Infinity|\[object/.test(readable());
    const input = (element, value, type) => { element.value = value; element.dispatchEvent(new w.Event(type || "input", { bubbles: true })); };
    const control = key => q('[data-control="' + key + '"]');
    const definition = key => lab.current.controls.find(c => c.key === key);
    // Contrôles qui n'agissent que dans une situation précise : on l'installe avant de les tester.
    const prerequisites = { "taylor.radius": { kind: "log" }, "fourier.A": { kind: "exponential" }, "series.p": { kind: "riemann" } };
    const before = (item, c) => prerequisites[item.id + "." + c.key] || c.prerequis || {};

    await test("labo : catalogue, onglets, recherche et chargement à la demande", async () => {
      await boot(); check(!w.MathEvoLab, "le labo est chargé avant d'être ouvert");
      await openLab(); const counts = []; for (const group of ["college", "lycee", "superieur"]) { q('[data-lab-groupe="' + group + '"]').click(); await wait(100); counts.push(qq(".lab-card").length); }
      check(counts.reduce((a, b) => a + b) === lab.list().length && counts.every(n => n >= 15), "cartes : " + counts.join(" + ") + " pour " + lab.list().length);
      input(q(".lab-search"), "gram schmidt"); check(qq(".lab-card").length === 1, "recherche"); input(q(".lab-search"), "derivee"); check(qq(".lab-card").length > 1, "recherche sans accent"); input(q(".lab-search"), "zzz"); check(!qq(".lab-card").length && q(".lab-catalogue").textContent.includes("Aucune expérience"), "recherche vide");
      input(q(".lab-search"), ""); lab.open("pythagore"); await wait(200); q("[data-lab-cours]").click(); await wait(500); check(view() === "courses" && q("#courseDetail h2").textContent.includes("Pythagore"), "le lien vers le cours ne mène nulle part");
    });

    await test("labo : les expériences s'ouvrent, dessinent et affichent des formules valides", async () => {
      await openLab(); const problems = [];
      for (const item of lab.list()) {
        if (!lab.open(item.id)) { problems.push(item.id + " introuvable"); continue; }
        lab.flush(); await wait(120);
        const c = lab.canvas, pixels = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, colors = new Set();
        for (let k = 0; k < pixels.length; k += 4 * 97) colors.add((pixels[k] >> 4) + "," + (pixels[k + 1] >> 4) + "," + (pixels[k + 2] >> 4));
        if (colors.size < 4) problems.push(item.id + " : dessin vide");
        if (badText()) problems.push(item.id + " : valeur invalide affichée");
        if (q("#labRoot mjx-merror, #labRoot [data-mjx-error]")) problems.push(item.id + " : formule en erreur");
        const copy = q("#labInfo").cloneNode(true); copy.querySelectorAll("mjx-container").forEach(n => n.remove());
        if (/\\[a-zA-Z]{2,}/.test(copy.textContent)) problems.push(item.id + " : LaTeX brut " + copy.textContent.match(/.{0,20}\\[a-zA-Z]{2,}.{0,20}/)[0]);
      }
      check(!problems.length, problems.slice(0, 8).join(" ; "));
    });

    await test("labo : chaque contrôle modifie réellement la représentation", async () => {
      await openLab(); const dead = []; let tested = 0;
      for (const item of lab.list()) {
        lab.open(item.id);
        for (const c of lab.current.controls) {
          lab.open(item.id); w.confirm = () => true;
          for (const [key, value] of Object.entries(before(item, c))) { lab.set(key, value); }
          const box = control(c.key); if (!box || box.hidden) { dead.push(item.id + "." + c.key + " masqué"); continue; }
          const initial = picture();
          if (c.type === "range") { const current = Number(lab.state[c.key]); const target = Math.abs(c.max - current) > Math.abs(current - c.min) ? c.max : c.min; input(box.querySelector("input"), target); }
          else if (c.type === "select") { const select = box.querySelector("select"); const other = [...select.options].map(o => o.value).find(v => v !== select.value); input(select, other, "change"); }
          else if (c.type === "toggle") box.querySelector("input").click();
          else if (c.type === "text") input(box.querySelector("input"), "x^2-1");
          else if (c.type === "matrix") input(box.querySelectorAll("input")[0], "-3");
          tested++;
          if (picture() === initial) dead.push(item.id + "." + c.key);
          if (c.type === "matrix") {
            for (let index = 1; index < 4; index++) { const previous = picture(); input(box.querySelectorAll("input")[index], String(-3 - index)); tested++; if (picture() === previous) dead.push(item.id + "." + c.key + "[" + index + "]"); }
            const presets = box.querySelector("[data-preset]");
            if (presets) { const previous = picture(); input(presets, "2", "change"); tested++; if (picture() === previous) dead.push(item.id + ".exemples"); }
          }
        }
      }
      w.labControlsTested = tested;
      check(!dead.length, dead.length + " contrôle(s) sans effet : " + dead.slice(0, 12).join(", "));
      check(tested > 90, "trop peu de contrôles testés : " + tested);
    });

    await test("labo : valeurs extrêmes, toutes les options et cas dégénérés sans valeur invalide", async () => {
      await openLab(); const problems = [];
      const verify = label => { picture(); if (badText()) problems.push(label + " : " + readable().match(/.{0,40}(NaN|undefined|Infinity|\[object).{0,20}/)[0]); };
      for (const item of lab.list()) {
        lab.open(item.id); const selects = lab.current.controls.filter(c => c.type === "select");
        const variants = [null].concat(selects.flatMap(c => c.options.map(o => [c.key, o[0]])));
        for (const variant of variants) {
          lab.open(item.id); if (variant) input(control(variant[0]).querySelector("select"), variant[1], "change");
          for (const c of lab.current.controls.filter(c => c.type === "range")) for (const edge of [c.min, c.max, c.min <= 0 && c.max >= 0 ? 0 : c.min]) {
            if (control(c.key).hidden) continue; input(control(c.key).querySelector("input"), edge); verify(item.id + " " + (variant ? variant.join("=") : "") + " " + c.key + "=" + edge);
          }
        }
        const matrix = lab.list() && lab.current.controls.find(c => c.type === "matrix");
        if (matrix) for (const values of [[0, 0, 0, 0], [1, 0, 0, 1], [1, 1, 0, 1], [0, -1, 1, 0], [1, 2, 2, 4], [9, 9, 9, 9], [-9, 0, 0, -9]]) { lab.set(matrix.key, values); verify(item.id + " A=" + values); }
        for (const key of ["u", "v", "v1", "v2", "x"]) if (Array.isArray(lab.state[key])) { lab.open(item.id); lab.set(key, [0, 0]); verify(item.id + " " + key + "=0"); }
      }
      check(!problems.length, [...new Set(problems)].slice(0, 8).join(" ; "));
    });

    const fire = (target, type, x, y, id, pointerType) => { const r = target.getBoundingClientRect(); target.dispatchEvent(new w.PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id || 1, pointerType: pointerType || "touch", button: 0, clientX: r.left + x, clientY: r.top + y })); };
    await test("labo : chaque point manipulable se déplace au doigt (pointeur simulé)", async () => {
      await openLab(); const stuck = []; let tested = 0;
      for (const item of lab.list()) {
        lab.open(item.id); if (lab.current.three) continue;
        const ids = lab.handles().map(h => h.id);
        for (const id of ids) {
          lab.open(item.id); lab.flush();
          const h = lab.handles().find(x => x.id === id), start = lab.plot.screen(h.x, h.y), before = JSON.stringify(lab.state, (k, v) => k === "cache" || k === "intersections" ? undefined : v);
          // Deux points superposés : le premier de la liste est saisi, ce qui reste un déplacement.
          const view = JSON.stringify(lab.plot.getView());
          fire(lab.canvas, "pointerdown", start[0], start[1]); fire(lab.canvas, "pointermove", start[0] + 45, start[1] - 35); fire(lab.canvas, "pointerup", start[0] + 45, start[1] - 35);
          lab.flush(); tested++;
          const after = JSON.stringify(lab.state, (k, v) => k === "cache" || k === "intersections" ? undefined : v);
          if (after === before || JSON.stringify(lab.plot.getView()) !== view) stuck.push(item.id + "." + id);
        }
      }
      w.labHandlesTested = tested;
      check(!stuck.length, "points immobiles ou vue déplacée à la place : " + stuck.join(", ")); check(tested >= 25, "points testés : " + tested);
    });

    await test("labo : au doigt, saisir un point bloque le défilement, toucher le fond ne le bloque pas", async () => {
      await openLab(); lab.open("derivative"); lab.flush();
      const touch = (x, y) => { const r = lab.canvas.getBoundingClientRect(); const t = new w.Touch({ identifier: 1, target: lab.canvas, clientX: r.left + x, clientY: r.top + y }); const e = new w.TouchEvent("touchstart", { bubbles: true, cancelable: true, touches: [t] }); lab.canvas.dispatchEvent(e); return e.defaultPrevented; };
      const h = lab.handles()[0], p = lab.plot.screen(h.x, h.y);
      check(touch(p[0], p[1]) === true, "le point ne retient pas le geste"); check(touch(8, 8) === false, "le fond bloque la page");
      check(lab.canvas.style.touchAction === "pan-y", "touch-action 2D");
    });

    await test("labo : zoom, pincement, déplacement et recentrage en 2D", async () => {
      await openLab(); lab.open("integral"); lab.flush();
      const span = () => lab.plot.getView().spanX, initial = span(), size = lab.plot.size();
      q('[data-view-action="in"]').click(); check(span() < initial, "zoom avant"); q('[data-view-action="out"]').click(); q('[data-view-action="out"]').click(); check(span() > initial, "zoom arrière"); q('[data-view-action="reset"]').click(); check(Math.abs(span() - initial) < 1e-9, "recentrage");
      lab.canvas.dispatchEvent(new w.WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: -200, clientX: lab.canvas.getBoundingClientRect().left + 100, clientY: lab.canvas.getBoundingClientRect().top + 100 })); check(span() < initial, "molette"); q('[data-view-action="reset"]').click();
      fire(lab.canvas, "pointerdown", 100, 100, 1); fire(lab.canvas, "pointerdown", 200, 100, 2); fire(lab.canvas, "pointermove", 320, 100, 2); fire(lab.canvas, "pointerup", 100, 100, 1); fire(lab.canvas, "pointerup", 320, 100, 2);
      check(span() < initial * 0.8, "pincement : " + span()); q('[data-view-action="reset"]').click();
      const cx = lab.plot.getView().cx; fire(lab.canvas, "pointerdown", size.width - 30, 25, 3, "mouse"); fire(lab.canvas, "pointermove", size.width - 110, 25, 3, "mouse"); fire(lab.canvas, "pointerup", size.width - 110, 25, 3, "mouse");
      check(lab.plot.getView().cx > cx, "déplacement du fond");
    });

    await test("labo : rotation et zoom 3D au doigt et aux boutons", async () => {
      await openLab();
      for (const id of ["surface3d", "complex3d"]) {
        lab.open(id); lab.flush(); const before = picture(), camera = lab.plot.getView();
        fire(lab.canvas, "pointerdown", 100, 100); fire(lab.canvas, "pointermove", 180, 130); fire(lab.canvas, "pointerup", 180, 130);
        check(lab.plot.getView().azimuth !== camera.azimuth && picture() !== before, id + " : rotation");
        const z = lab.plot.getView().zoom; fire(lab.canvas, "pointerdown", 100, 100, 1); fire(lab.canvas, "pointerdown", 200, 100, 2); fire(lab.canvas, "pointermove", 300, 100, 2); fire(lab.canvas, "pointerup", 100, 100, 1); fire(lab.canvas, "pointerup", 300, 100, 2);
        check(lab.plot.getView().zoom > z, id + " : pincement");
        for (const action of ["left", "up", "in"]) { const p = picture(); q('[data-view-action="' + action + '"]').click(); check(picture() !== p, id + " bouton " + action); }
        q('[data-view-action="reset"]').click(); check(Math.abs(lab.plot.getView().azimuth - camera.azimuth) < 1e-9, id + " recentrage");
        check(lab.canvas.style.touchAction === "none", "touch-action 3D");
      }
    });

    await test("labo : les animations démarrent, se mettent en pause et s'arrêtent en quittant", async () => {
      await openLab(); const failed = [];
      for (const item of lab.list()) {
        lab.open(item.id); const button = q("[data-play]"); if (!button) continue;
        const key = button.dataset.play, start = lab.state[key]; button.click(); for (let n = 0; n < 15 && lab.state[key] === start; n++) await wait(100);
        if (lab.state[key] === start) failed.push(item.id + " immobile");
        button.click(); const paused = lab.state[key]; await wait(120); if (lab.state[key] !== paused) failed.push(item.id + " pause inopérante");
      }
      lab.open("sequence"); q("[data-play]").click(); await nav("home"); check(!lab.animating(), "animation active après avoir quitté le labo");
      check(!failed.length, failed.join(", "));
    });

    await test("labo : précision du tracé et valeurs affichées", async () => {
      await openLab();
      const colored = (x, y, rgb) => { const [px, py] = lab.plot.screen(x, y), ratio = lab.canvas.width / lab.plot.size().width, r = Math.ceil(3 * ratio); const data = lab.canvas.getContext("2d").getImageData(Math.round(px * ratio) - r, Math.round(py * ratio) - r, 2 * r + 1, 2 * r + 1).data; for (let k = 0; k < data.length; k += 4) if (Math.abs(data[k] - rgb[0]) < 45 && Math.abs(data[k + 1] - rgb[1]) < 45 && Math.abs(data[k + 2] - rgb[2]) < 45) return true; return false; };
      const blue = [31, 79, 216];
      lab.open("derivative"); lab.set("tangent", false); lab.set("h", 0); lab.set("a", -2);
      for (const x of [-1.3, -0.6, 0.9, 1.7]) check(colored(x, x * x, blue), "x² absent en " + x);
      check(!colored(1.7, 1.7 * 1.7 + 0.5, blue), "tracé trop épais");
      lab.open("integral"); lab.set("method", "midpoint"); lab.set("n", 120); check(readable().includes("2{,}666667") || readable().includes("2,666667"), "intégrale de x² sur [0,2]");
      lab.open("kernel"); check(readable().includes("1+1=2"), "théorème du rang");
      lab.open("diagonalization"); lab.set("power", 3); check(/14&13/.test(readable().replace(/\s|amp;/g, "")), "A³ attendue [[14,13],[13,14]]"); check(q(".lab-video video source").getAttribute("src").includes("diagonalization_journey"), "vidéo Manim absente");
      lab.open("sequence"); lab.set("epsilon", 0.1); lab.set("rank", 11); check(q("#labStatus").dataset.ok === "1", "N=11 doit convenir"); lab.set("rank", 10); check(q("#labStatus").dataset.ok === "0", "N=10 ne doit pas convenir");
      lab.open("explorer"); input(control("f").querySelector("input"), "sin("); lab.flush(); check(q("#labStatus").dataset.ok === "0", "erreur de saisie non signalée");
      lab.open("trig"); input(control("angle").querySelector("input"), 150); lab.flush(); check(control("remarkable").querySelector("select").value === "150", "menu des angles non synchronisé"); input(control("angle").querySelector("input"), 151); lab.flush(); check(control("remarkable").querySelector("select").value === "", "angle quelconque mal indiqué");
    });

    await test("labo : performance de dessin de chaque expérience", async () => {
      await openLab(); const times = [];
      for (const item of lab.list()) {
        lab.open(item.id); lab.flush(); let total = 0;
        for (let n = 0; n < 8; n++) { lab.flush(); total += lab.lastDrawTime; }
        times.push({ id: item.id, ms: total / 8 });
      }
      times.sort((a, b) => b.ms - a.ms); window.labTimes = times; w.labTimes = times;
      check(times[0].ms < 60, "dessin trop lent : " + times.slice(0, 4).map(t => t.id + " " + t.ms.toFixed(1) + " ms").join(", "));
    });

    await test("labo : 62 expériences sans débordement à 375 px", async () => {
      await boot("", 375); await openLab(); const wide = [];
      for (const item of lab.list()) {
        lab.open(item.id); lab.flush(); await wait(150);
        const extra = d.documentElement.scrollWidth - d.documentElement.clientWidth; if (extra > 1) wide.push(item.id + " +" + extra);
        if (lab.canvas.getBoundingClientRect().width > 375) wide.push(item.id + " graphique trop large");
      }
      check(!wide.length, wide.join(", "));
    });

    await test("cours : chaque lien vers le labo ouvre la bonne expérience", async () => {
      for (const [id, experience] of [["limits", "limit"], ["b3-pythagore", "pythagore"], ["pre-probability", "depistage"], ["term-vectors", "espace"]]) {
        await boot(); await openCourse(id); check(q("#topicVisual"), id + " : bouton absent"); q("#topicVisual").click();
        for (let n = 0; n < 50 && w.MathEvoLabInstance?.current?.id !== experience; n++) await wait(100);
        check(view() === "visuals" && w.MathEvoLabInstance.current?.id === experience, id + " : expérience ouverte " + w.MathEvoLabInstance?.current?.id);
      }
    });

    await test("vidéos : l'onglet Animations a disparu et l'ancien lien mène au labo", async () => {
      await boot("#animations"); check(!q('.nav-link[data-view="animations"]') && !q("#view-animations"), "ancienne page présente");
      check(view() === "visuals", "ancien lien : " + view());
    });
    await test("vidéos : chacune des 7 expériences concernées affiche la sienne, lisible", async () => {
      await boot(); await openLab(); const expected = { sequence: "epsilon_n", derivative: "derivative_tangent", integral: "riemann", complex3d: "euler", fourier: "fourier", schmidt: "gram", diagonalization: "diagonalization" };
      const problems = [];
      for (const item of lab.list()) {
        lab.open(item.id); const source = q(".lab-video source")?.getAttribute("src") || "";
        if (!expected[item.id]) { if (source) problems.push(item.id + " : vidéo inattendue"); continue; }
        if (!source.includes(expected[item.id])) { problems.push(item.id + " : " + source); continue; }
        const video = q(".lab-video video"); if (video.preload !== "none") problems.push(item.id + " : chargement anticipé");
        video.preload = "metadata"; video.load();
        for (let n = 0; n < 60 && !video.duration; n++) await wait(100);
        if (!(video.duration > 5) || !video.videoWidth) problems.push(item.id + " : vidéo illisible");
        await wait(200); if (q(".lab-video mjx-merror, .lab-video [data-mjx-error]") || !q(".lab-video mjx-container")) problems.push(item.id + " : formule non composée");
      }
      check(!problems.length, problems.join(" ; "));
    });
    await test("vidéos : dans les bons cours, avec vitesse réglable et pause en quittant", async () => {
      await boot(); const links = w.MathEvoVideos.BY_TOPIC, problems = [];
      for (const t of w.TOPICS) {
        await nav("courses"); const search = q("#courseSearch"); search.value = t.title; search.dispatchEvent(new w.Event("input")); await wait(60);
        q('[data-topic="' + t.id + '"]').click(); await wait(links[t.id] ? 500 : 80);
        const found = q("#courseDetail .video-block")?.dataset.video;
        if (found !== links[t.id]) problems.push(t.id + " : " + found + " au lieu de " + links[t.id]);
        if (found && (q("#courseDetail .course-video mjx-merror") || !q("#courseDetail .course-video .video-equation mjx-container"))) problems.push(t.id + " : formule");
      }
      check(!problems.length, problems.join(" ; "));
      const input = q("#courseSearch"); input.value = "Dérivation"; input.dispatchEvent(new w.Event("input")); await wait(100); q('[data-topic="derivative"]').click(); await wait(500);
      const video = q("#courseDetail video"); q('#courseDetail [data-video-rate="0.5"]').click(); check(video.playbackRate === 0.5, "vitesse inchangée");
      video.preload = "auto"; video.load(); for (let n = 0; n < 60 && video.readyState < 2; n++) await wait(100);
      check(video.playbackRate === 0.5, "vitesse perdue au chargement"); video.muted = true; await video.play(); await wait(300); check(!video.paused, "lecture impossible");
      await nav("home"); await wait(200); check(video.paused, "lecture non interrompue");
    });
    /* ---------- Mission produit : tuteur, diagnostic, tableau de bord ---------- */
    const send = async text => { q("#chatInput").value = text; q("#sendChat").click(); await wait(700); };
    // Répond à toutes les questions d'un diagnostic ; « failStep » : numéro d'étape à rater.
    async function runDiagnostic(host, failStep) {
      for (let n = 0; n < 12 && q(host + " .skill-choice:not(:disabled)"); n++) {
        const step = Number(q(host + " .eyebrow").textContent.match(/ÉTAPE (\d+)/)?.[1]);
        q(host + (step === failStep ? " .skill-choice:not([data-correct])" : " .skill-choice[data-correct]")).click(); await wait(120);
        check(!q(host + " .skill-feedback").hidden, "pas d'explication");
        q(host + " [data-skill-next]").click(); await wait(200);
      }
    }

    await test("mission : le tableau de bord répond à trois questions", async () => {
      await boot(); check(qq(".summary-card").length === 3 && !q(".stats-grid"), "résumé absent");
      check(q('[data-summary="next"] h3').textContent.length > 3, "pas de prochaine action");
      q("#summaryStart").click(); await wait(500); check(view() === "exercises" && q("#selfAnswer"), "exercice non ouvert");
    });
    await test("mission : invité, le tuteur explique la connexion sans perdre le message ni appeler l'IA", async () => {
      await boot(); await nav("tutor"); check(!q("#tutorGate").hidden, "aucune annonce"); aiCalls.length = 0;
      await send("question invité"); check(aiCalls.length === 0, "appel sans connexion");
      check(q('.chat-problem[data-problem="auth"] [data-problem-account]'), "message de connexion absent");
      check(q("#chatInput").value === "question invité", "message perdu");
    });
    await test("mission : refus pour crédits, message clair, saisie conservée, historique propre et réessai", async () => {
      premium(); aiCalls.length = 0; aiStatus = 400; aiError = "Tu n'as pas assez de crédits."; await send("question A");
      check(q('.chat-problem[data-problem="credits"]'), "refus non reconnu"); check(q(".chat-problem").textContent.includes("Aucun paiement"), "rassurance absente");
      check(q("#chatInput").value === "question A" && !qq("#chat .chat-message.user").length, "saisie non restaurée");
      check(!/worker|cors|cloudflare/i.test(q(".chat-problem p").textContent), "jargon technique");
      aiStatus = 200; aiReply = "Réponse après réessai."; q("[data-problem-retry]").click(); await wait(800);
      check(aiCalls.length === 2 && aiCalls[1].messages.length === 1 && aiCalls[1].messages[0].text === "question A", "historique pollué : " + JSON.stringify(aiCalls[1]?.messages));
      check(!q(".chat-problem") && q("#chat").textContent.includes("Réponse après réessai"), "réessai sans effet");
    });
    await test("mission : après un examen, une autre question n'écrase pas le sujet", async () => {
      q("#clearChat").click(); aiReply = "SUJET-EXAMEN-UNIQUE"; w.location.hash = "exams"; await wait(400); q("#startIntelligentExam").click(); await wait(900);
      check(state().activeExam.subjectText === "SUJET-EXAMEN-UNIQUE", "sujet non enregistré");
      await nav("tutor"); aiReply = "Réponse ordinaire."; aiCalls.length = 0; await send("peux-tu m'aider sur les limites ?");
      check(state().activeExam.subjectText === "SUJET-EXAMEN-UNIQUE", "sujet écrasé");
      check(!aiCalls[0].context && view() === "tutor" && !JSON.stringify(aiCalls[0].messages).includes("SUJET-EXAMEN"), "contexte d'examen resté actif");
    });
    await test("mission : verdict séparé et calculs de l'IA contrôlés", async () => {
      q("#clearChat").click(); aiReply = "VERDICT | resultat: juste | raisonnement: incomplet\nIl manque une hypothèse.\nCONTROLE | derivee | sin(x^2) | cos(x^2)\nCONTROLE | egal | (x+1)^2 | x^2+2x+1"; await send("voici ma preuve");
      check(q(".tutor-verdict.is-open"), "verdict absent"); check(qq(".check-contradiction").length === 1 && qq(".check-ok").length === 1, "contrôles : " + q(".tutor-checks")?.textContent);
      check(!q("#chat .chat-message.assistant .chat-message-content").textContent.includes("CONTROLE |"), "lignes techniques visibles");
    });
    await test("mission : la langue des explications est transmise et mémorisée", async () => {
      const select = q("#tutorLanguage"); select.value = "en"; select.dispatchEvent(new w.Event("change")); aiReply = "Answer."; aiCalls.length = 0; await send("explain limits");
      check(aiCalls[0].text.includes("Réponds en anglais"), "consigne absente"); check(state().prefs.aiLanguage === "en", "non mémorisée");
      select.value = "auto"; select.dispatchEvent(new w.Event("change"));
    });
    await test("mission : diagnostic de diagonalisation, blocage localisé et remédiation", async () => {
      await boot(); premium(); await openCourse("eigenvalues"); q("#topicDiagnose").click(); await wait(700); check(q("#courseSkill .skill-card mjx-container") && !q("#courseSkill mjx-merror"), "formules non composées");
      await runDiagnostic("#courseSkill", 2);
      check(q("#courseSkill h3").textContent.includes("polynôme caractéristique"), "blocage : " + q("#courseSkill h3")?.textContent);
      check(q("#courseSkill [data-skill-course]") && q("#courseSkill [data-skill-lab]") && q("#courseSkill .skill-remedy"), "remédiation absente");
      const events = state().adaptive.events.filter(e => e.itemId.startsWith("q:eig-pol"));
      check(events.length >= 2 && events.slice(-2).every(e => e.source === "recall" && !e.correct && e.errorTags.length), "réponses non enregistrées");
      q("#courseSkill [data-skill-exercise]").click(); await wait(600); check(view() === "exercises" && q("#selfAnswer"), "pas d'exercice de vérification");
    });
    await test("mission : une réussite non comprise est comptée « avec aide »", async () => {
      q('.rating-btn[data-score="2"]').click(); await wait(300);
      const recorded = state().adaptive.events.filter(e => e.source === "exercise").at(-1); check(recorded.independent === true, "enregistrement initial");
      check(q("#skillPanel .skill-choice"), "question de compréhension absente");
      q("#skillPanel .skill-choice:not([data-correct])").click(); await wait(300);
      const after = state().adaptive.events.filter(e => e.source === "exercise").at(-1);
      check(after.itemId === recorded.itemId && after.independent === false && !state().solved.includes(after.itemId), "réussite restée complète");
    });
    await test("mission : le contexte de l'exercice suit, démarche comprise, et peut être retiré", async () => {
      const field = q("#selfAnswer"); field.value = "mon début de raisonnement"; field.dispatchEvent(new w.Event("input"));
      q("#askTutor").click(); await wait(400); check(view() === "tutor" && !q("#tutorContext").hidden && q("#tutorContext").textContent.includes("ta démarche est incluse"), "contexte invisible");
      aiReply = "Indice."; aiCalls.length = 0; q("#sendChat").click(); await wait(700);
      check(aiCalls[0].context.draft === "mon début de raisonnement" && aiCalls[0].context.question && aiCalls[0].context.topic === "eigenvalues", "contexte incomplet");
      q("#tutorContext [data-context-remove]").click(); aiCalls.length = 0; await send("question libre"); check(!aiCalls[0].context && q("#tutorContext").hidden, "contexte non retiré");
    });
    await test("mission : révisions de compréhension jusqu'au bilan", async () => {
      await forgetLevel(); await nav("review"); q('#reviewNiveaux [data-niveau="L1"]').click(); await wait(200);
      q('[data-review-mode="comprehension"]').click(); await wait(300);
      for (let n = 0; n < 10 && q("#reviewCard .skill-choice:not(:disabled)"); n++) { q("#reviewCard .skill-choice[data-correct]").click(); await wait(80); q("#reviewCard [data-skill-next]").click(); await wait(150); }
      check(q("#reviewCard").textContent.includes("8 réponses justes sur 8"), "bilan : " + q("#reviewCard").textContent.slice(0, 120));
    });
    await test("mission : tuteur, diagnostic et tableau de bord sans débordement à 375 px", async () => {
      await boot("", 375); premium(); const wide = [];
      const measure = name => { const extra = d.documentElement.scrollWidth - d.documentElement.clientWidth; if (extra > 1) wide.push(name + " +" + extra); };
      await nav("home"); measure("accueil");
      await nav("tutor"); aiReply = "VERDICT | resultat: faux | raisonnement: invalide\nTexte.\nCONTROLE | egal | (x+1)^2+sin(x)+exp(x)+ln(x)+sqrt(x)+x^2+x^3+x^4 | x^2+1+x+x+x+x+x+x+x+x+x+x+x+x+x"; await send("test mobile"); measure("tuteur");
      for (const id of ["eigenvalues", "limits", "derivative", "integrals", "linear-maps", "vector-spaces"]) {
        await openCourse(id); q("#topicDiagnose").click(); await wait(500); q("#courseSkill .skill-choice:not([data-correct])").click(); await wait(300); measure("diagnostic " + id);
        if (q("#courseSkill mjx-merror")) wide.push(id + " : formule en erreur");
      }
      check(!wide.length, wide.join(", ")); await boot();
    });
    /* ---------- Paramètres ---------- */
    const html = () => d.documentElement;
    const pick = async (name, value) => { const input = q('input[name="pref-' + name + '"][value="' + value + '"]'); input.click(); await wait(150); };
    const setLanguage = async code => { const select = q("#prefLanguage"); select.value = code; select.dispatchEvent(new w.Event("change")); await wait(400); };
    const prefs = () => JSON.parse(localStorage.getItem("mathevo_prefs_v1"));

    await test("paramètres : accessibles depuis le menu et le profil", async () => {
      await boot(); await nav("settings"); check(view() === "settings" && qq(".setting-panel").length === 8, "page absente : " + qq(".setting-panel").length);
      await nav("home"); q("button.profile").click(); await wait(300); check(view() === "settings", "profil inopérant");
    });
    await test("paramètres : thème, contraste, taille et animations s'appliquent et persistent", async () => {
      await nav("settings"); await pick("theme", "light"); check(html().dataset.theme === "light" && w.getComputedStyle(html()).filter === "none" && w.getComputedStyle(d.body).backgroundColor === "rgb(246, 248, 253)", "thème clair");
      await pick("contrast", "high"); await pick("text", "large"); await pick("motion", "off");
      check(w.getComputedStyle(q("#view-settings")).zoom === "1.15", "taille : " + w.getComputedStyle(q("#view-settings")).zoom);
      check(w.getComputedStyle(q(".setting-option")).transitionDuration === "0s" && w.MathEvoPrefs.scrollBehavior() === "auto", "animations actives");
      await boot("#settings");
      check(html().dataset.theme === "light" && html().dataset.contrast === "high" && html().dataset.text === "large" && html().dataset.motion === "off", "perdu au rechargement");
      check(q('input[name="pref-theme"][value="light"]').checked, "choix non coché");
      await pick("theme", "system"); check(["light", "dark"].includes(html().dataset.theme), "thème système");
      await pick("theme", "dark"); await pick("contrast", "normal"); await pick("text", "normal"); await pick("motion", "on");
      check(w.getComputedStyle(html()).filter === "none", "filtre resté actif");
      check(q('head script[src^="prefs.js"]').compareDocumentPosition(q('head link[href^="style.css"]')) & 4, "préférences appliquées après le style");
    });
    await test("paramètres : cinq langues traduites, retour exact au français, choix conservé", async () => {
      await boot("#settings"); const french = () => qq(".nav-link").map(b => b.textContent.trim()).join("|") + q("#view-settings h1").textContent;
      const original = french(), problems = [];
      for (const [code, word] of [["en", "Settings"], ["es", "Ajustes"], ["pt", "Configurações"], ["de", "Einstellungen"], ["it", "Impostazioni"]]) {
        await setLanguage(code);
        if (q("#view-settings h1").textContent !== word || html().lang !== code) problems.push(code + " : " + q("#view-settings h1").textContent);
        const index = w.MathEvoI18n.buildIndex(w.MathEvoLocales), walker = d.createTreeWalker(q("#view-settings"), 4);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const text = n.nodeValue.trim();
          if (w.MathEvoLocales.some(row => row[0] === text && row[w.MathEvoI18n.ORDER.indexOf(code) + 1] !== text)) problems.push(code + " non traduit : " + text);
        }
      }
      await setLanguage("en"); await boot("#home");
      check(q('.nav-link[data-view="courses"]').textContent.includes("Courses") && q('[data-summary="known"] .eyebrow').textContent === "WHAT I HAVE MASTERED", "accueil non traduit après rechargement");
      check(q("#crumb").textContent === "Home", "fil d'Ariane : " + q("#crumb").textContent);
      await nav("settings"); await setLanguage("fr"); check(french() === original, "retour au français inexact : " + french());
      check(!problems.length, problems.slice(0, 6).join(" ; "));
    });
    await test("paramètres : le tuteur suit la langue de l'interface et ses erreurs sont traduites", async () => {
      await nav("settings"); await setLanguage("es"); premium(); await nav("tutor"); q("#clearChat").click(); aiReply = "Respuesta."; aiCalls.length = 0;
      q("#chatInput").value = "ayuda con límites"; q("#sendChat").click(); await wait(700); check(aiCalls[0].text.includes("Réponds en espagnol"), "langue non transmise");
      aiStatus = 500; aiError = ""; q("#chatInput").value = "otra"; q("#sendChat").click(); await wait(700); aiStatus = 200;
      check(q(".chat-problem b").textContent === "Tutor temporalmente averiado", "erreur : " + q(".chat-problem b")?.textContent);
      await nav("settings"); await setLanguage("fr");
    });
    await test("paramètres : invité puis connecté, enregistrement sur le compte et échec géré", async () => {
      await boot("#settings"); check(q('[data-setting="account"]').textContent.includes("Mode invité") && !q('[data-action="signout"]'), "invité");
      const saved = []; let fail = false;
      w.Maths2Account = { isPremium: false, accessToken: "jeton-fictif", email: "eleve@example.test", scheduleSync() {}, savePreferences: async p => { if (fail) throw new Error("panne"); saved.push(p); } };
      d.dispatchEvent(new w.CustomEvent("maths2:subscription-updated")); await wait(200);
      check(q('[data-setting="account"]').textContent.includes("eleve@example.test") && q('[data-action="signout"]'), "état connecté");
      await pick("text", "small"); await wait(1100); check(saved.length === 1 && saved[0].text === "small" && !JSON.stringify(saved[0]).includes("jeton"), "non enregistré sur le compte");
      fail = true; await pick("text", "normal"); await wait(1100); check(q(".setting-status").textContent.includes("a échoué") && prefs().text === "normal", "échec mal géré");
      d.dispatchEvent(new w.CustomEvent("maths2:preferences", { detail: { theme: "light", language: "fr", updatedAt: Date.now() + 5000 } })); await wait(200);
      check(html().dataset.theme === "light", "réglage du compte ignoré"); await pick("theme", "dark");
    });
    await test("paramètres : anglais et allemand en grand texte sans débordement à 375 px", async () => {
      const wide = [];
      for (const code of ["en", "de"]) {
        localStorage.setItem("mathevo_prefs_v1", JSON.stringify({ language: code, text: "large", theme: "dark" }));
        await boot("", 375);
        const measure = name => { const extra = d.documentElement.scrollWidth - d.documentElement.clientWidth; if (extra > 2) wide.push(code + " " + name + " +" + extra); };
        for (const name of ["home", "settings", "tutor", "courses", "exercises", "review", "progress"]) { await nav(name); await wait(200); measure(name); }
        q("#accountOpen").click(); await wait(200); const dialog = q("#accountModal .account-dialog"); if (dialog.scrollWidth - dialog.clientWidth > 2) wide.push(code + " compte"); q("#accountClose").click();
      }
      localStorage.setItem("mathevo_prefs_v1", JSON.stringify({ language: "fr" })); await boot();
      check(!wide.length, wide.join(", "));
    });
    await test("exercices : chaque niveau montre ses chapitres, chaque chapitre ses exercices du plus simple au plus difficile", async () => {
      await boot(); premium(); w.document.dispatchEvent(new w.CustomEvent("maths2:subscription-updated"));
      const problems = [], topicOf = new Map(w.EXERCISES.map(e => [e.id, e.topic])), rank = { Facile: 0, "Intermédiaire": 1, "Avancé": 2 }; let seen = 0;
      for (const [level] of w.MathEvoChapitres.NIVEAUX) {
        await nav("home"); await nav("exercises"); q("#exerciseBackThemes")?.offsetParent && q("#exerciseBackThemes").click(); await wait(100);
        q('#exerciseNiveaux [data-niveau="' + level + '"]').click(); await wait(150);
        const wanted = w.MathEvoChapitres.range(w.TOPICS, level).flatMap(g => g[1]).map(t => t.id), shown = qq("#exerciseThemes [data-ex-topic]").map(b => b.dataset.exTopic);
        if (wanted.length !== shown.length || wanted.some(id => !shown.includes(id))) problems.push(level + " : " + shown.length + " chapitres au lieu de " + wanted.length);
        for (const id of [shown[0], shown[Math.floor(shown.length / 2)], shown.at(-1)]) {
          q('#exerciseThemes [data-ex-topic="' + id + '"]').click(); await wait(200); seen++;
          const cards = qq("#exerciseList .ex-cartes [data-ex]"), levels = cards.map(c => rank[c.querySelector(".difficulty").textContent]);
          if (cards.length < 5 || cards.some(c => topicOf.get(c.dataset.ex) !== id)) problems.push(id + " : liste fausse (" + cards.length + ")");
          if (levels.some((x, i) => i && x < levels[i - 1])) problems.push(id + " : ordre de difficulté");
          if (q("#exerciseList mjx-merror")) problems.push(id + " : formule en erreur");
          q("#exerciseBackThemes").click(); await wait(120);
        }
      }
      check(seen === 21, "chapitres ouverts : " + seen); check(!problems.length, problems.slice(0, 6).join(" ; "));
    });
    await test("exercices : liste classée sans débordement à 375 px, exercice ouvrable", async () => {
      await boot("", 375); await openExercise(); q("#exerciseBack").click(); await wait(300);
      check(q("#exerciseTopicHeading h2").textContent.length > 3 && qq("#exerciseFiltres [data-ex-diff]").length > 1, "chapitre ou filtres absents");
      check(d.documentElement.scrollWidth - d.documentElement.clientWidth <= 1, "débordement");
      q("#exerciseList [data-ex]").click(); await wait(300); check(q("#selfAnswer"), "exercice non ouvert"); await boot();
    });
    await test("exercices : la recherche trouve un énoncé, un domaine filtre la grille, la flèche revient au chapitre", async () => {
      await boot(); await setLevel("Terminale"); await nav("exercises"); const search = q("#exerciseSearch"), type = async text => { search.value = text; search.dispatchEvent(new w.Event("input")); await wait(350); };
      const all = qq("#exerciseThemes [data-ex-topic]").length; q('#exerciseThemes [data-dom-choix="Probabilités"]').click(); await wait(200);
      check(qq("#exerciseThemes [data-ex-topic]").length < all, "filtre par domaine sans effet"); q('#exerciseThemes [data-dom-choix=""]').click(); await wait(200);
      await type("DERIVEE"); check(qq("#exerciseThemes [data-ex]").length > 3, "recherche sans accent : aucun résultat"); await type("zzzz"); check(!q("#exerciseThemes [data-ex]") && q("#exerciseThemes .bib-vide"), "message absent"); await type("");
      check(qq("#exerciseThemes [data-ex-topic]").length === all, "recherche mémorisée à tort");
      q('#exerciseThemes [data-ex-topic="term-sequences"]').click(); await wait(250); q("#exerciseList .ex-cartes [data-ex]").click(); await wait(400); check(q("#selfAnswer"), "exercice non ouvert");
      const number = () => q("#exerciseDetail").textContent.match(/Exercice (\d+)/)?.[1], first = Number(number()); q('#exerciseDetail [data-nav="next"]').click(); await wait(400); check(q("#selfAnswer") && Number(number()) === first + 1, "exercice suivant : " + first + " puis " + number()); q("#exerciseBack").click(); await wait(300); check(qq("#exerciseList .exercise-item").length > 3 && !q("#selfAnswer"), "retour au chapitre");
    });
    await test("révisions : une carte mémoire se retourne et s'évalue", async () => {
      await forgetLevel(); await nav("review"); check(!q("[data-review-mode]"), "révision proposée sans niveau"); q('#reviewNiveaux [data-niveau="L1"]').click(); await wait(200);
      const select = q("#reviewPortee"), whole = Number(q('[data-review-mode="memorisation"] i').textContent.match(/\d+/)[0]); select.value = "t:limits"; select.dispatchEvent(new w.Event("change")); await wait(200);
      check(Number(q('[data-review-mode="memorisation"] i').textContent.match(/\d+/)[0]) < whole, "le chapitre choisi ne change rien");
      q('[data-review-mode="memorisation"]').click(); await wait(300); const before = state().reviewCount || 0, total = Number(q(".review-counter").textContent.match(/\/ (\d+)/)[1]);
      check(q(".review-counter").textContent.includes("Limites"), "autre chapitre : " + q(".review-counter").textContent);
      for (let n = 0; n < total; n++) { q("#flipCard").click(); q('#reviewCard [data-quality="' + (n ? 3 : 1) + '"]').click(); await wait(60); }
      await wait(200); check(state().reviewCount === before + total, "révision non comptée"); check(q(".rv-score").textContent.replace(/\s+/g, " ").trim() === (total - 1) + " sur " + total, "bilan : " + q(".rv-score")?.textContent);
      q("[data-refaire]").click(); await wait(200); check(q(".review-counter").textContent.includes("1 / 1"), "les cartes manquées ne reviennent pas"); q("#reviewBackModes").click(); await wait(200);
      check(q("#reviewStart").checkVisibility() && !q("#reviewSession").checkVisibility(), "retour impossible");
      // Une carte arrivée à échéance est proposée dès l'ouverture.
      frame.src = "about:blank"; await wait(200); const saved = state(); Object.values(saved.cardReviews).forEach(c => { c.due = 1; }); localStorage.setItem("maths4_studio_v1", JSON.stringify(saved)); await boot(); await nav("review");
      check(q('[data-rv="cartes"]') && q(".rv-jour").textContent.includes(total + " cartes à revoir"), "cartes à revoir absentes : " + q(".rv-jour").textContent.slice(0, 80)); q('[data-rv="cartes"]').click(); await wait(300); check(q("#flipCard"), "séance non lancée");
    });

    await test("sauvegarde illisible : copie conservée et application utilisable", async () => {
      frame.src = "about:blank"; await wait(300);
      localStorage.setItem("maths4_studio_v1", "{abîmé");
      await boot(); check(view() === "home", "application bloquée");
      check(localStorage.getItem("maths4_studio_v1__illisible") === "{abîmé", "copie absente");
    });

    /* ---------- Accueil, entraînement infini et sujets (22 déc. 2026) ---------- */
    const expected = item => item.type === "liste" ? item.rep.join(" ; ") : item.type === "complexe" ? item.rep[0] + "+" + item.rep[1] + "i" : String(item.rep);
    const today = () => Object.values(state().training?.days || {}).reduce((a, b) => a + b, 0);
    await test("accueil : une question du niveau de l'élève, corrigée sur place", async () => {
      await boot(); await setLevel("Terminale"); await nav("home");
      check(q("#homeQuestion .tq") && q("#homeQuestionTitle").textContent.length > 3, "question absente");
      check(qq("#homeProgram .prog-chapitre").length >= 8 && q(".epreuve"), "programme absent");
      const before = today(); const give = q("#homeQuestion [data-giveup]"); give.click(); await wait(500);
      check(q("#homeQuestion .est-faux") && qq("#homeQuestion .tq-correction li").length, "méthode absente");
      check(today() === before, "un abandon ne doit pas compter comme une réussite");
      q("#homeQuestion [data-next]").click(); await wait(300); check(q("#homeQuestion [data-giveup]"), "pas de nouvelle question");
    });
    await test("entraînement : dix questions justes, bilan sans faute et progression enregistrée", async () => {
      await nav("training"); const real = w.MathEvoEntrainement.corrige; check(q('[data-skill="racines-trinome"]'), "compétence absente"); q('[data-skill="racines-trinome"]').click(); await wait(300);
      const before = today(); let turns = 0;
      for (; turns < 12 && q("#trQuestion"); turns++) {
        // La bonne réponse est recalculée depuis l'énoncé affiché (graine de la question).
        const seed = Number(q("#trQuestion input").id.replace("tq-", "")), found = [1, 2, 3].map(level => w.MathEvoEntrainement.question("racines-trinome", seed, level)).find(item => real(item, expected(item)).etat === "juste" && q("#trQuestion .tq-enonce").textContent.length);
        const level = state().training?.skills?.["racines-trinome"]?.d || 1; const item = w.MathEvoEntrainement.question("racines-trinome", seed, level); void found;
        q("#trQuestion input").value = expected(item); q("#trQuestion form").requestSubmit(); await wait(250);
        check(q("#trQuestion .est-juste"), "réponse juste refusée : " + item.q + " → " + expected(item));
        q("#trQuestion [data-next]").click(); await wait(500);
      }
      check(turns === 10 && q(".tr-note")?.textContent.startsWith("10"), "bilan : " + turns + " / " + q(".tr-note")?.textContent);
      check(today() === before + 10 && state().training.skills["racines-trinome"].ok >= 10, "progression non enregistrée");
    });
    await test("entraînement : une réponse illisible ou incomplète laisse une seconde chance", async () => {
      await nav("training"); q('[data-home]')?.click(); await wait(200); q('[data-skill="racines-trinome"]').click(); await wait(300);
      q("#trQuestion input").value = "???"; q("#trQuestion form").requestSubmit(); await wait(200);
      check(q("#trQuestion .est-presque") && !q("#trQuestion input").disabled, "la saisie est bloquée");
      q("[data-quit]").click(); await wait(200); check(q(".tr-modes"), "retour impossible");
    });
    await test("clavier : pavé LaTeX sur téléphone, réponse juste avec les touches", async () => {
      await boot("", 375); await setLevel("Terminale"); await nav("training"); (await until('[data-skill="racines-trinome"]')).click(); const field = await until("#trQuestion .tq-champ");
      const press = element => element.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, cancelable: true })), pad = () => q("#mathPad");
      check(q("#trQuestion input").inputMode === "none", "le clavier du téléphone s'ouvrirait aussi");
      press(field); await wait(400); check(pad() && !pad().hidden && w.getComputedStyle(q(".dv-tabbar")).display === "none", "pavé absent");
      check(qq("#mathPad [data-touche] mjx-container").length > 18, "touches sans LaTeX : " + qq("#mathPad [data-touche] mjx-container").length);
      check(field.getBoundingClientRect().bottom <= pad().getBoundingClientRect().top + 1, "champ caché par le pavé");
      check(d.documentElement.scrollWidth - d.documentElement.clientWidth <= 1, "débordement");
      const seed = Number(q("#trQuestion input").id.replace("tq-", "")), item = w.MathEvoEntrainement.question("racines-trinome", seed, state().training?.skills?.["racines-trinome"]?.d || 1);
      for (const character of item.rep.join(";").replace(/-/g, "−")) { press(q('#mathPad [data-touche="' + character + '"]')); pad().dispatchEvent(new w.PointerEvent("pointerup")); }
      await wait(200); check(q("#trQuestion .tq-ecran mjx-container") && q("#trQuestion .tq-ecran rect[data-bgcolor]"), "réponse non dessinée");
      q('#mathPad [data-pad="valider"]').click(); await wait(400); check(q("#trQuestion .est-juste") && pad().hidden, "réponse refusée : " + q("#trQuestion input").value);
      q("#trQuestion [data-next]").click(); await wait(500); check(!pad().hidden, "le pavé ne revient pas à la question suivante");
      q('#mathPad [data-pad="abc"]').click(); await wait(200); check(pad().hidden && q("#trQuestion input").inputMode === "text" && q("#trQuestion .tq-pave"), "retour au clavier du téléphone impossible");
      q("#trQuestion .tq-pave").click(); await wait(200); check(!pad().hidden, "pavé perdu"); w.localStorage.removeItem("mathevo_clavier"); await boot();
    });
    await test("repères : la barre du téléphone dit où l'on est et sa flèche remonte d'un cran", async () => {
      await boot("", 375); await setLevel("Terminale"); const place = async () => { await wait(250); return [q("#lieuTitre").textContent, q("#lieuDetail").textContent, !q("#lieuRetour").hidden].join("|"); };
      check(await place() === "Accueil|Terminale|false", "accueil : " + await place());
      await nav("exercises"); q("[data-ex-topic='term-sequences']").click(); check(await place() === "Exercices|Terminale · Suites numériques|true", "exercices : " + await place());
      q("#lieuRetour").click(); check(await place() === "Exercices|Terminale|false", "retour : " + await place());
      await nav("courses"); q("[data-topic='term-sequences']").click(); check(await place() === "Cours|Suites numériques|true", "cours : " + await place()); q("#lieuRetour").click(); check(await place() === "Cours|Terminale|false" && q("#courseThemes").checkVisibility(), "la flèche des cours ne revient pas aux chapitres");
      await nav("exams"); await wait(200); check(q('.dv-tab.active')?.dataset.dvView === "menu", "aucun onglet allumé sur Examens");
    });
    await test("entraînement : recherche, domaines et schéma du cours", async () => {
      await nav("training"); const input = await until("#trSearch"), seen = () => qq(".tr-comp").filter(b => b.getClientRects().length).map(b => b.dataset.skill);
      input.value = "RACINES trinome"; input.dispatchEvent(new w.Event("input")); check(seen().join() === "racines-trinome", "recherche : " + seen().join());
      input.value = ""; input.dispatchEvent(new w.Event("input")); q('[data-domaine="Probabilités"]').click(); check(qq(".tr-groupe").filter(g => !g.hidden).every(g => g.dataset.domain === "Probabilités"), "filtre inefficace");
      q('[data-skill="racines-trinome"]').click(); await wait(300); q("#trQuestion [data-schema]").click(); await until("#trQuestion .tq-schema .sl mjx-container"); check(q("#trQuestion .tq-schema svg path"), "schéma absent");
      q("[data-quit]").click(); await wait(200); check(q('[data-chapter="pre-quadratic"]').open || q(".tr-modes"), "chapitre refermé"); await boot();
    });
    await test("cours : les schémas sont en place, étiquetés en LaTeX", async () => {
      await boot(); const missing = [];
      for (const id of ["b3-thales", "term-probability", "exp-graphs", "limits", "spe-normed"]) {
        await nav("courses"); const input = q("#courseSearch"), topic = w.TOPICS.find(t => t.id === id); input.value = topic.title; input.dispatchEvent(new w.Event("input")); await wait(80);
        q('[data-topic="' + id + '"]').click(); await until("#courseDetail .schema .sl mjx-container"); await wait(300);
        const figures = qq("#courseDetail .schema"); if (figures.length < 2 || figures.some(f => !f.querySelector("svg path,svg circle") || !f.querySelector(".sl mjx-container"))) missing.push(id + " (" + figures.length + ")");
      }
      check(!missing.length, missing.join(", "));
    });
    await test("LaTeX : l'interface du labo et les compétences n'ont plus de maths en texte simple", async () => {
      await nav("visuals"); await until("#labRoot .lab-card"); w.MathEvoLabInstance.open("sequence"); await until("#labRoot .lab-choix mjx-container");
      const plain = qq("#labRoot h2, #labRoot label, #labRoot .lab-key li, #labRoot .lab-question").filter(e => /[ε√ⁿ₀-₉≤≥]/.test([...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join("")));
      check(!plain.length, plain.map(e => e.textContent).slice(0, 3).join(" | "));
      const choice = qq("#labRoot [data-choix]")[2]; choice.click(); await wait(200); check(choice.getAttribute("aria-checked") === "true" && w.MathEvoLabInstance.state.kind === choice.dataset.choix, "choix sans effet"); w.MathEvoLabInstance.catalogue();
    });
    await test("corrections : les figures sont à leur place et composées", async () => {
      await boot(); w.MathEvoApp.setLevel("Première"); w.MathEvoApp.openExercise ? w.MathEvoApp.openExercise("c-pre-quadratic-8") : (w.location.hash = "exercise/c-pre-quadratic-8");
      (await until("#solutionBtn")).click(); await wait(200); q("#solutionBox [data-tout]")?.click(); const figure = await until("#solutionBox .schema-correction"); await until("#solutionBox .sl mjx-container");
      check(figure.querySelectorAll(".schema-dessin").length === 2, "tableau et parabole attendus");
      const step = figure.closest(".sol-pas"); check(step && step.textContent.replace(figure.textContent, "").trim().length > 10 && q("#solutionBox .sol-fin").checkVisibility(), "la figure doit être dans une étape, et la vérification à la fin");
    });
    await test("tuteur : le plein écran s'ouvre, se ferme et suit l'onglet", async () => {
      await boot("#tutor", 390); q("#view-tutor").classList.remove("tutor-locked"); await wait(100);
      q("#tutorFull").click(); await wait(300); const box = q(".tutor-panel").getBoundingClientRect();
      check(box.left === 0 && box.top === 0 && Math.abs(box.width - w.innerWidth) < 2 && Math.abs(box.height - w.innerHeight) < 2, "ne remplit pas l’écran : " + [box.left, box.top, box.width, box.height, w.innerWidth, w.innerHeight, q("#view-tutor").className, w.document.documentElement.className].join(" "));
      q("#tutorFull").click(); check(!w.document.documentElement.classList.contains("tuteur-plein"), "ne se ferme pas");
      q("#tutorFull").click(); w.location.hash = "home"; await wait(500); check(!w.document.documentElement.classList.contains("tuteur-plein"), "reste ouvert sur un autre onglet");
      await boot();
    });
    await test("abonnements : les trois offres s'affichent sur un petit téléphone", async () => {
      const height = frame.style.height; frame.style.height = "560px";
      try {
        await boot("", 375); q(".nav-premium").click(); const offer = await until("#pvPlans"); await wait(400);
        check(offer.getBoundingClientRect().top < 900, "offres trop loin : " + Math.round(offer.getBoundingClientRect().top));
        w.scrollTo(0, offer.getBoundingClientRect().top + w.scrollY - 80); await wait(1300);
        check(qq(".pv-plan").length === 3 && w.getComputedStyle(offer).opacity === "1", "offres invisibles");
      } finally { frame.style.height = height; }
      await boot();
    });
    await test("onglets : les blocs arrivent en cascade, sauf si les animations sont coupées", async () => {
      for (const [name, selector] of [["home", ".porte"], ["training", ".tr-mode"], ["courses", ".bib-groupe"], ["review", ".rv-mode"], ["progress", ".pg-carte"], ["controles", ".cb-format"], ["visuals", ".lab-chapter"]]) { await nav(name); const element = await until("#view-" + name + " " + selector); check(w.getComputedStyle(element).animationName === "ds-rise", name + " : " + w.getComputedStyle(element).animationName); }
      w.MathEvoPrefs.set({ motion: "off" }); await nav("home"); check(w.getComputedStyle(q("#view-home .porte")).animationName === "none", "animation malgré le réglage"); w.MathEvoPrefs.set({ motion: "on" });
    });
    await test("sujet blanc : corrigé, notation et note sur 20 enregistrée", async () => {
      await nav("exams"); (await until("[data-blanc]")).click(); await until("[data-correct]"); check(!q(".blanc-corrige"), "corrigé visible trop tôt"); check(q("#blancChrono").textContent.includes(":"), "chronomètre absent");
      q("[data-correct]").click(); await wait(500); check(q("[data-save]").disabled, "note incomplète acceptée");
      qq(".blanc-notes").forEach(group => group.children[0].click()); check(q("#blancNote").textContent === "20" && !q("[data-save]").disabled, "total : " + q("#blancNote").textContent);
      q("[data-save]").click(); await wait(300); check(Object.values(state().training.blancs)[0].score === 20 && q("[data-blanc]").textContent.includes("20/20"), "note perdue");
    });
    await test("sujet en ligne : sans compte, l'import explique comment continuer", async () => {
      await boot(); await nav("exams"); w.Maths2Account = { isPremium: false, scheduleSync() {} };
      await w.MathEvoSujets.importUrl("https://exemple.invalid/sujet.pdf"); await wait(200);
      check(q("#examNotice [data-import-account]") && q('#examNotice a[href="https://exemple.invalid/sujet.pdf"]'), "aucune solution proposée");
      check(!/cors|worker|fetch/i.test(q("#examNotice").textContent), "jargon affiché");
    });

    // Remplit la copie affichée ; « faux(i) » dit quelles questions rater.
    const fillPaper = async wrong => {
      const paper = JSON.parse(localStorage.getItem("mathevo_copie_v1")), E = w.MathEvoEntrainement;
      qq(".cq").forEach((box, i) => { const x = paper.items[i], item = E.question(x.id, x.seed, x.d);
        if (item.type === "choix") { const k = item.choix.findIndex(c => !!c.ok === !wrong(i)); box.querySelectorAll("[data-choix]")[k].click(); }
        else { const field = box.querySelector("input"); field.value = wrong(i) ? "123456" : expected(item); field.dispatchEvent(new w.Event("input", { bubbles: true })); } });
      await wait(200); return paper;
    };
    await test("contrôle blanc : copie rendue, note exacte, erreurs au carnet, jumeau", async () => {
      // Le carnet repart vide : les parcours d'entraînement y ont peut-être déjà laissé une erreur.
      await boot(); frame.src = "about:blank"; await wait(200); const neuf = state(); if (neuf.training) { neuf.training.carnet = {}; localStorage.setItem("maths4_studio_v1", JSON.stringify(neuf)); }
      await boot(); await setLevel("Terminale"); await nav("controles"); q('[data-chap="term-logarithm"]').click(); q('[data-format="' + w.MathEvoControles.FORMATS[0].id + '"]').click(); q("[data-distribuer]").click(); await until(".cq");
      check(q("#cbTemps").textContent.includes(":"), "chronomètre absent"); const paper = await fillPaper(i => i === 0);
      const total = paper.items.reduce((sum, x) => sum + x.pts, 0); check(total === 20, "barème : " + total);
      // La copie survit à un rechargement.
      await boot(); await nav("controles"); check(q("[data-reprendre]"), "copie perdue au rechargement"); q("[data-reprendre]").click(); await wait(400); check(qq(".cq").length === paper.items.length, "copie incomplète");
      q("[data-rendre]").click(); await wait(1800); const mark = state().training.controles.at(-1);
      check(mark.n === 20 - paper.items[0].pts, "note : " + mark.n + " au lieu de " + (20 - paper.items[0].pts)); check(qq(".cq.corrige.ok").length === paper.items.length - 1 && q(".cq.corrige.non"), "corrigé faux");
      check(Object.keys(state().training.carnet || {}).length === 1, "erreur absente du carnet"); check(!q(".copie mjx-merror"), "formule en erreur");
      q("[data-jumeau]").click(); await wait(700); const twin = JSON.parse(localStorage.getItem("mathevo_copie_v1")); check(twin.items.every((x, i) => x.id === paper.items[i].id && x.seed !== paper.items[i].seed), "le jumeau n'a pas les mêmes compétences avec d'autres nombres");
      q("[data-quitter]").click(); await wait(300);
    });
    /* Premium : trois états (acces.js). La progression d'avant est remise en place ensuite. */
    const aCote = async fn => {
      const saved = localStorage.getItem("maths4_studio_v1");
      try { await boot(); await setLevel("Terminale"); await fn(); }
      finally { frame.src = "about:blank"; await wait(200); localStorage.removeItem("mathevo_copie_v1"); if (saved === null) localStorage.removeItem("maths4_studio_v1"); else localStorage.setItem("maths4_studio_v1", saved); await boot(); }
    };
    const vente = () => { w.MATHS2_CONFIG.salesEnabled = true; d.dispatchEvent(new w.CustomEvent("maths2:subscription-updated")); };
    const visible = s => !!q(s)?.checkVisibility(), fenetre = () => q(".ac-fenetre");
    await test("premium : vente fermée, tout reste ouvert à tous et c'est écrit", async () => aCote(async () => {
      let printed = 0; w.print = () => { printed++; };
      await nav("controles"); check(q(".ac-phrase").textContent.includes("offerte à tous"), "offre non dite"); check(!q(".cb-format.ferme") && !visible(".ac-cadenas"), "quelque chose est verrouillé");
      q("[data-imprimer]").click(); await wait(900); check(printed === 1 && !fenetre(), "impression refusée"); w.dispatchEvent(new w.Event("afterprint"));
      for (let n = 0; n < 2; n++) { q('[data-format="controle"]').click(); q("[data-distribuer]").click(); await until(".cq"); q("[data-rendre]").click(); await wait(700); check(q(".corrigee"), "contrôle " + (n + 1) + " refusé"); q("[data-nouveau]").click(); await wait(200); }
      await nav("exams"); check(q('[data-blanc="bac-2"] .ac-marque').textContent.includes("offert") && !q('[data-blanc="bac-1"] .ac-marque'), "étiquettes : " + q("#blancs").textContent);
      q('[data-blanc="bac-2"]').click(); await wait(300); check(q("[data-correct]") && !fenetre(), "sujet offert refusé"); q("[data-leave]").click();
      await nav("premium"); await until(".pv-compare"); check(q(".pv-legende") && qq(".pv-compare table .pv-etoile").length === 3, "tableau : " + qq(".pv-compare table .pv-etoile").length + " étoiles");
    }));
    await test("premium : vente ouverte, la version gratuite a un contrôle par semaine et une autre voie à chaque refus", async () => aCote(async () => {
      let printed = 0; w.print = () => { printed++; }; vente();
      await nav("controles"); check(q(".ac-phrase").textContent.includes("par semaine") && !q(".cb-format.ferme"), "limite non annoncée"); check(visible(".ac-cadenas"), "cadenas absent du bouton d'impression");
      q("[data-imprimer]").click(); await wait(300); check(fenetre()?.textContent.includes("impression") && !printed, "impression permise"); q(".at-fermer").click();
      q('[data-format="controle"]').click(); q("[data-distribuer]").click(); await until(".cq"); check(qq(".cq").length === 10, "premier contrôle refusé"); q("[data-rendre]").click(); await wait(700);
      q("[data-jumeau]").click(); await wait(300); check(fenetre()?.textContent.includes("lundi"), "deuxième contrôle permis"); check(q(".corrigee"), "la correction a disparu"); q(".at-fermer").click();
      q("[data-nouveau]").click(); await wait(200); check(qq(".cb-format.ferme").length === 2 && q('[data-format="eclair"]').getAttribute("aria-checked") === "true", "formats : " + q(".cb-formats").textContent);
      q('[data-format="devoir"]').click(); await wait(200); check(fenetre(), "devoir permis"); q(".ac-fenetre [data-autre]").click(); await until(".cq"); check(!fenetre() && qq(".cq").length === 5, "pas d'interro éclair à la place"); q("[data-rendre]").click(); await wait(700);
      q("[data-jumeau]").click(); await wait(400); check(!fenetre() && qq(".cq").length === 5 && !q(".corrigee"), "les interros éclair doivent rester sans limite"); q("[data-quitter]").click();
      await nav("exams"); q('[data-blanc="bac-2"]').click(); await wait(300); check(fenetre() && !q("[data-correct]"), "sujet Premium ouvert"); q(".at-fermer").click(); q('[data-blanc="bac-1"]').click(); await wait(300); check(q("[data-correct]"), "sujet gratuit refusé"); q("[data-leave]").click();
      w.MathEvoApp.openCourseTheme("term-logarithm", "test"); await until('[data-lance="controle"]'); check(q('[data-lance="controle"]').classList.contains("ferme"), "chapitre : contrôle non verrouillé"); q('[data-lance="controle"]').click(); await wait(200); check(fenetre(), "chapitre : contrôle permis");
      q(".ac-fenetre [data-voir]").click(); await wait(500); check(!fenetre() && (view() === "premium" || visible(".account-dialog")), "« Voir Premium » ne mène nulle part : " + view());
    }));
    await test("premium : un abonné n'a ni limite ni étiquette, même confirmé après l'ouverture", async () => aCote(async () => {
      let printed = 0; w.print = () => { printed++; }; vente(); await nav("controles"); check(q(".ac-phrase"), "limite absente avant la confirmation");
      premium(); d.dispatchEvent(new w.CustomEvent("maths2:subscription-updated")); await wait(300);
      check(!q(".ac-phrase") && !visible(".ac-cadenas") && w.document.documentElement.dataset.acces === "ouvert", "la page n'a pas suivi l'abonnement");
      for (let n = 0; n < 2; n++) { q('[data-format="devoir"]').click(); q("[data-distribuer]").click(); await until(".cq"); check(qq(".cq").length === 16, "devoir refusé"); q("[data-rendre]").click(); await wait(900); q("[data-nouveau]").click(); await wait(200); }
      check(!q(".cb-format.ferme"), "abonné limité"); q("[data-imprimer]").click(); await wait(900); check(printed === 1 && !fenetre(), "impression refusée à un abonné"); w.dispatchEvent(new w.Event("afterprint"));
      await nav("exams"); check(!q("#blancs .ac-marque"), "étiquette inutile"); q('[data-blanc="bac-2"]').click(); await wait(300); check(q("[data-correct]"), "sujet refusé à un abonné"); q("[data-leave]").click();
    }));
    /* Le suivi des parents : réservé même quand la vente est fermée, sans jamais refuser dans le doute. */
    const compte = (verification, tier = null) => { w.Maths2Account = { isPremium: !!tier, tier, verification, userId: "essai", accessToken: null, scheduleSync() {}, openOffers() {}, verifie() {}, ouvre() { q("#accountModal").hidden = false; } }; d.dispatchEvent(new w.CustomEvent("maths2:subscription-updated")); };
    const verrou = nom => visible(".nav-" + nom + " .nav-verrou"), ouvre = async nom => { q(".at-fermer")?.click(); q(".nav-" + nom).click(); await wait(250); return fenetre()?.textContent.replace(/\s+/g, " ") || ""; };
    await test("réservés : visiteur, compte gratuit et Premium, chaque refus explique et mène aux abonnements", async () => {
      await boot(); compte("visiteur"); check(verrou("suivi"), "suivi sans cadenas"); check(!q(".nav-derive"), "DÉRIVE encore au menu");
      let t = await ouvre("suivi"); check(/MathEvo Coach/.test(t) && q('.ac-fenetre a[href="parents/?demo=1"]') && view() === "home", "suivi, visiteur : " + t);
      compte("confirme"); t = await ouvre("suivi"); check(/MathEvo Coach/.test(t) && !/Se connecter/.test(t), "suivi, compte gratuit : " + t);
      q(".ac-fenetre [data-voir]").click(); await wait(500); check(!fenetre() && view() === "premium", "« Voir MathEvo Coach » mène à " + view());
      compte("confirme", "premium"); check(verrou("suivi"), "cadenas d'un abonné Premium"); t = await ouvre("suivi"); check(/MathEvo Coach/.test(t), "suivi, Premium : " + t); q(".at-fermer").click();
      compte("confirme", "coach"); check(!verrou("suivi"), "cadenas d'un abonné Coach"); await boot();
    });
    await test("réservés : réponse en attente ou service muet, jamais « il te faut un abonnement »", async () => {
      await boot(); compte("attente"); check(!verrou("suivi"), "cadenas affiché avant la réponse");
      let t = await ouvre("suivi"); check(/Un instant/.test(t) && !/demande/.test(t), "en attente : " + t);
      compte("confirme", "coach"); await wait(400); check(!fenetre() && view() === "suivi", "la suite ne se fait pas toute seule : " + view());
      await nav("home"); compte("echec"); t = await ouvre("suivi"); check(/Impossible de vérifier/.test(t) && !/demande l’abonnement/.test(t) && q(".ac-fenetre [data-encore]"), "service muet : " + t); await boot();
    });
    await test("suivi parents : créer le lien, voir l'application des parents, couper (démonstration)", async () => {
      localStorage.removeItem("mathevo_coach_demo_v1"); await boot("&coachDemo=1#suivi"); await until("#suiviRoot [data-sv=cree]"); check(view() === "suivi" && !q(".sv-actif"), "un lien existe déjà");
      const parents = () => q(".sv-telephone iframe").contentDocument; for (let n = 0; n < 40 && !parents()?.querySelector(".verdict"); n++) await wait(100); check(parents().querySelector(".onglets"), "aperçu vide");
      q("[data-sv=cree]").click(); await until(".sv-actif"); check(q(".sv-adresse input").value.endsWith("/parents/?demo=1"), "adresse : " + q(".sv-adresse input").value);
      q("[data-sv=coupe]").click(); await until("[data-sv=cree]"); check(!q(".sv-actif"), "lien toujours actif"); localStorage.removeItem("mathevo_coach_demo_v1"); await boot();
    });
    await test("carnet : une erreur revient, se refait et disparaît de la liste du jour", async () => {
      await boot(); frame.src = "about:blank"; await wait(200); const saved = state(); Object.values(saved.training.carnet).forEach(e => { e.j = 1; }); localStorage.setItem("maths4_studio_v1", JSON.stringify(saved)); await boot();
      check(q("[data-home-carnet]"), "l'accueil ne rappelle pas l'erreur"); q("[data-home-carnet]").click(); await wait(400); check(view() === "training" && qq(".ce-erreur").length === 1, "carnet non ouvert");
      q(".ce [data-tout]").click(); const field = await until("#trQuestion"); check(field, "séance non lancée");
      const session = () => q("#trQuestion"); q("#trQuestion [data-giveup]").click(); await wait(300); check(session().querySelector(".est-faux"), "correction absente"); q("[data-quit]")?.click(); await wait(300);
    });
    await test("fiches : liste, recherche, test de mémoire", async () => {
      await boot(); await setLevel("Terminale"); await nav("fiches"); check(qq("#fiGrille [data-fiche]").length === 16 || qq("#view-fiches .prog-chapitre").length === 16, "fiches de Terminale : " + qq("#view-fiches .prog-chapitre").length);
      const search = q("#fiCherche"); search.value = "dérivée du logarithme"; search.dispatchEvent(new w.Event("input")); await wait(500); check(q("#fiGrille mjx-container"), "recherche de formule sans résultat"); search.value = ""; search.dispatchEvent(new w.Event("input")); await wait(200);
      w.MathEvoFiches.ouvre("term-logarithm"); await until("#view-fiches .fi-corps mjx-container"); const lines = qq("#view-fiches .fi-ligne").length; check(lines >= 6 && !q("#view-fiches mjx-merror"), "fiche : " + lines + " lignes");
      q("[data-tester]").click(); await wait(200); check(qq(".fi-cache").length === lines, "formules non cachées");
      for (let n = 0; n < lines; n++) { q(".fi-ligne:not(.vue) .fi-cache").click(); await wait(30); q('.fi-ligne.vue:not(.sue):not(.ratee) .fi-juge [data-su="' + (n ? 1 : 0) + '"]').click(); await wait(30); }
      await wait(200); check(q(".fi-bilan") && !q(".fi-bilan").hidden && q(".fi-bilan").textContent.includes(String(lines - 1)), "bilan du test : " + q(".fi-bilan")?.textContent);
    });
    await test("démonstrations : étape au mauvais endroit refusée, bonne copie acceptée et retenue", async () => {
      await boot(); await nav("preuves"); check(qq("#view-preuves .pv-carte").length >= 5, "liste vide"); w.MathEvoPreuves.ouvre("term-sequences/bernoulli"); await until("#pvPile .pv-bande"); const put = key => q('#pvPile .pv-bande[data-cle="' + key + '"]').click();
      check(!q("#view-preuves mjx-merror"), "formule en erreur"); put("1"); await wait(60); q("[data-verifier]").click(); await wait(400); check(q("#pvVerdict").classList.contains("aie"), "un mauvais départ est accepté");
      qq("#pvCopie .pv-bande").forEach(b => b.click()); await wait(100); const steps = qq("#pvPile .pv-bande").map(b => b.dataset.cle).filter(k => /^\d+$/.test(k)).sort((a, b) => a - b); for (const k of steps) { put(k); await wait(30); }
      q("[data-verifier]").click(); await wait(500); check(q("#pvFin").textContent.length > 40 && Object.keys(state().training.preuves || {}).length === 1, "démonstration juste non reconnue : " + q("#pvVerdict").textContent);
    });
    await test("recherche : raccourci clavier, chapitre, formule et page", async () => {
      await boot(); await setLevel("Terminale"); d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true, cancelable: true })); const field = await until(".rc-barre input"); check(field, "Ctrl+K sans effet");
      const type = async text => { field.value = text; field.dispatchEvent(new w.Event("input")); await wait(500); }; await type("logarithme"); check(q(".rc-liste, .rc-resultats, [role=listbox]").textContent.includes("Logarithme népérien"), "chapitre introuvable");
      await type("contrôle"); field.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })); await wait(500); check(view() === "controles", "Entrée n'ouvre pas le premier résultat : " + view()); check(!q(".rc-barre input")?.checkVisibility(), "fenêtre restée ouverte");
    });
    await test("prochain contrôle : date et chapitres donnent un plan sur l'accueil", async () => {
      await boot(); await setLevel("Terminale"); await nav("home"); q('.ag-carte[data-agenda="ouvre"]').click(); const date = await until("#agDate"); const day = new Date(Date.now() + 6 * 86400000); date.value = day.getFullYear() + "-" + String(day.getMonth() + 1).padStart(2, "0") + "-" + String(day.getDate()).padStart(2, "0"); date.dispatchEvent(new w.Event("change", { bubbles: true })); date.dispatchEvent(new w.Event("input", { bubbles: true }));
      qq(".ag-fenetre [data-chap]").slice(0, 2).forEach(b => b.click()); q(".ag-fenetre [data-ok]").click(); await wait(500);
      check(q(".ag-plan") && q(".ag-plan").textContent.includes("étapes sur 8"), "plan absent : " + q(".ag-plan")?.textContent.slice(0, 90)); check(q(".ag-jours").textContent.includes("6"), "compte à rebours : " + q(".ag-jours").textContent);
      check(state().adaptive.goals.topics.length === 2, "objectifs non enregistrés"); q(".ag-plan [data-agenda-etape]").click(); await wait(600); check(view() !== "home", "l'étape du jour n'ouvre rien");
    });
    await test("progression : note de classe ajoutée, courbe et tableau des chapitres", async () => {
      await boot(); await setLevel("Terminale"); await nav("progress"); check(qq("#progressRoot .pg-case, #progressRoot table button").length >= 64, "tableau des chapitres incomplet"); q("[data-pg='note']").click(); const field = await until("#pgNote"); field.value = "13.5"; q(".at-fenetre [data-ok]").click(); await wait(500);
      check(state().training.vraies.at(-1).n === 13.5, "note non enregistrée"); check(q("#pgNotes").textContent.includes("13,5"), "note non affichée");
      q("[data-pg='note']").click(); (await until("#pgNote")).value = "16"; q("#pgDate").value = "2026-10-02"; q(".at-fenetre [data-ok]").click(); await wait(500); check(q("#pgNotes .pg-graphe svg path.trace"), "courbe absente avec deux notes");
      for (let n = 0; n < 2; n++) { const table = q("#pgNotes details"); table.open = true; q("[data-pg='retire']").click(); await wait(300); } check(!(state().training.vraies || []).length, "note non retirée");
    });
    await test("défi : le lien reçu redonne les mêmes questions et désigne le vainqueur", async () => {
      await boot(); const items = ["ln-equation", "seuil", "ln-simplifier"].map((id, i) => ({ id, d: 1, seed: 1000 + i })), code = w.MathEvoDefis.code({ items, niveau: "Terminale", juste: 1, secondes: 90, nom: "Léa" });
      frame.src = "about:blank"; await wait(150); await new Promise(resolve => { frame.onload = resolve; frame.src = "../app.html?defi=" + code; }); w = frame.contentWindow; d = frame.contentDocument; await wait(1600); const go = [...d.querySelectorAll(".btn.primary")].find(b => b.textContent.includes("Relever le défi")); check(go && d.body.textContent.includes("Léa te défie"), "défi non affiché"); go.click();
      for (let n = 0; n < 3; n++) { await until("#trQuestion input, #trQuestion [data-choice]"); await wait(150); const item = w.MathEvoEntrainement.question(items[n].id, items[n].seed, 1); check(q("#trQuestion .tq-enonce"), "question absente"); if (item.type === "choix") q('#trQuestion [data-choice="' + item.choix.findIndex(c => c.ok) + '"]').click(); else { q("#trQuestion input").value = expected(item); q("#trQuestion form").requestSubmit(); } await wait(300); check(q("#trQuestion .est-juste"), "la question " + (n + 1) + " n'est pas celle du défi"); q("#trQuestion [data-next]").click(); await wait(400); }
      check(q("#trainingRoot").textContent.includes("Léa"), "résultat du défi absent"); await boot();
    });
    await test("parcours : pages lues, étapes et chapitre qui avance", async () => {
      await boot(); await setLevel("Terminale"); await openCourse("term-logarithm"); const pages = qq("#courseDetail .course-page").length; check(pages > 3, "cours en une seule page"); for (let n = 0; n < pages; n++) { q(".course-page-next").click(); await wait(60); }
      await wait(700); check(state().training.lus?.["term-logarithm"]?.v.length === pages, "pages lues : " + JSON.stringify(state().training?.lus) + " / " + pages); await wait(300); check(q('#courseDetail [data-theme-tab="skills"]').classList.contains("active"), "la dernière page ne mène pas à l'entraînement");
      q('#courseDetail [data-theme-tab="practice"]').click(); await wait(400); check(q("#courseDetail [data-type-solution], #courseDetail [data-tous-exercices]"), "étape Approfondir vide"); q('#courseDetail [data-theme-tab="test"]').click(); await wait(400); check(q("#courseDetail [data-distribuer], #courseDetail .btn.primary"), "étape Se tester vide");
    });
    await test("téléphone : les longues égalités passent à la ligne au lieu de défiler", async () => {
      await boot("", 360); await nav("exams"); w.MathEvoApp.setLevel("Terminale"); await nav("exams"); (await until('[data-blanc="bac-2"]')).click(); (await until("[data-correct]")).click(); await wait(2500);
      const wide = qq("#blancs mjx-container").filter(m => m.clientWidth > 40 && (m.querySelector("svg")?.getBoundingClientRect().width || 0) > m.clientWidth + 1); check(wide.length <= 2, wide.length + " formules débordent"); await boot();
    });

    for (const width of [375, 768]) {
      await test("affichage " + width + " px : aucune vue ne déborde", async () => {
        await boot("", width); const wide = [];
        const measure = name => { const extra = d.documentElement.scrollWidth - d.documentElement.clientWidth; if (extra > 1) wide.push(name + " +" + extra); };
        for (const name of ["home", "courses", "fiches", "preuves", "training", "exercises", "controles", "tutor", "visuals", "review", "progress", "visio", "coach", "premium"]) { await nav(name); await wait(250); measure(name); }
        w.MathEvoFiches.ouvre("term-vectors"); await wait(700); measure("fiche"); w.MathEvoPreuves.ouvre(w.MathEvoPreuves.duTheme("term-logarithm")[0].id); await wait(700); measure("démonstration");
        for (const name of ["exams", "colles", "suivi", "avis"]) { w.location.hash = name; await wait(500); check(view() === name, name); measure(name); }
        await openExercise(); q("#solutionBtn").click(); await wait(600); measure("correction");
        check(!wide.length, wide.join(", "));
      });
    }
    await test("affichage 375 px : toutes les fiches de cours, démonstrations ouvertes, ne débordent pas", async () => {
      await boot("", 375); const wide = [];
      for (const t of w.TOPICS) {
        await nav("courses"); const input = q("#courseSearch"); input.value = t.title; input.dispatchEvent(new w.Event("input")); await wait(60);
        q('[data-topic="' + t.id + '"]').click(); await wait(350); qq("#courseDetail details").forEach(x => x.open = true); await wait(300);
        const extra = d.documentElement.scrollWidth - d.documentElement.clientWidth; if (extra > 1) wide.push(t.id + " +" + extra);
      }
      check(!wide.length, wide.join(", "));
    });
    await test("menu : peu de lignes, une rubrique ouverte à la fois, toutes les pages accessibles", async () => {
      await boot(); await nav("home"); const lignes = () => qq(".sidebar .nav-link").filter(b => b.checkVisibility({ visibilityProperty: true })), ouvertes = () => qq(".nav-group.open").map(g => g.querySelector(".nav-sub").id).join();
      check(ouvertes() === "" && lignes().length === 7, "au repos : " + lignes().map(b => b.textContent.trim()).join(", "));
      q("[aria-controls=navApprendre]").click(); await wait(400); check(ouvertes() === "navApprendre" && lignes().length === 11 && view() === "home", "Apprendre : " + ouvertes());
      q("[aria-controls=navTester]").click(); await wait(400); check(ouvertes() === "navTester" && q("[aria-controls=navApprendre]").getAttribute("aria-expanded") === "false", "deux rubriques ouvertes : " + ouvertes());
      q("[aria-controls=navTester]").click(); await wait(400); check(ouvertes() === "", "rubrique restée ouverte");
      w.MathEvoNav.go("review"); await wait(300); check(ouvertes() === "navEntrainer" && q(".nav-sublink.active").dataset.view === "review", "page en cours non montrée : " + ouvertes());
      const vues = qq(".sidebar [data-view]").map(b => b.dataset.view), manque = ["home", "courses", "fiches", "preuves", "visuals", "training", "exercises", "review", "controles", "exams", "colles", "progress", "tutor", "visio", "coach", "suivi", "avis", "premium"].filter(v => !vues.includes(v)); check(!manque.length, "absent du menu : " + manque);
      q("#reportOpen").click(); check(!q("#reportModal").hidden, "signalement fermé"); q("#reportClose").click(); await nav("home");
    });
    await test("bienvenue : prénom, niveau, objectif, ressenti, puis l'espace de l'élève", async () => {
      const garde = ["mathevo_accueil_v1", "maths2_profile_v1"].map(k => [k, localStorage.getItem(k)]);
      try {
        await boot("&accueil=1", 375); const intro = () => q("#intro"), etape = async s => { for (let n = 0; n < 40 && intro()?.dataset.step !== s; n++) await wait(100); check(intro()?.dataset.step === s, "étape attendue " + s + ", vue " + intro()?.dataset.step); await wait(250); check(intro().scrollWidth <= intro().clientWidth + 1, s + " déborde"); };
        await etape("name"); check(/^Bon(jour|soir) !$/.test(q("#intro h1").textContent), "salutation"); q("#intro input").value = ""; q("#intro .in-form .in-btn").click(); check(q("#intro .in-error").textContent, "prénom vide accepté");
        q("#intro input").value = "Léa"; q("#intro .in-form .in-btn").click(); await etape("level"); check(q("#intro h2").textContent.includes("Léa") && qq("#intro .in-card").map(c => c.dataset.pick).join() === "Première,Terminale" && qq("#intro [data-pick]").length === 7, "niveaux");
        q('#intro [data-pick="Terminale"]').click(); await etape("goal"); q('#intro [data-pick="examen"]').click(); await etape("feeling"); q('#intro [data-pick="moyen"]').click(); await etape("quizIntro"); q("#intro [data-act=pass]").click(); await etape("loading"); await etape("result"); check(qq("#intro .in-rec").length === 3, "exercices conseillés");
        q("#intro [data-act=home]").click(); await wait(800); check(!intro() && q("#navLevel").value === "Terminale" && q("#view-home h1").textContent.includes("Léa"), "accueil : " + q("#view-home h1").textContent);
      } finally { garde.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v)); }
    });
    await test("accompagnement : le cap en Première et en Terminale, les autres niveaux en plus", async () => {
      await boot();
      for (const niveau of ["Terminale", "3ème", "Première", "L1", "Terminale"]) {
        await setLevel(niveau); await nav("home");
        const cible = niveau === "Première" || niveau === "Terminale", cap = q("#homeRoot .cap"), suite = qq("#homeNext");
        check(!!cap === cible, niveau + " : compte à rebours");
        check(suite.length === 1 && (cible ? cap.nextElementSibling === suite[0] : suite[0].parentElement.id === "view-home"), niveau + " : place de la prochaine étape");
        if (cible) check(cap.textContent.includes(niveau) && /Chapitres maîtrisés : 0 \/ \d+|Chapitres maîtrisés : \d+ \/ \d+/.test(cap.textContent), niveau + " : contenu " + cap.textContent);
      }
      q('#homeRoot [data-cap="exams"]').click(); await wait(400); check(view() === "exams", "sujets : " + view());
      await nav("home"); q('#homeRoot [data-cap="visio"]').click(); await wait(400); check(view() === "visio", "visio : " + view());
      check(qq("#navLevel option").slice(1, 3).map(o => o.value).join() === "Première,Terminale", "menu des niveaux");
    });
    await test("examens : la page suit la classe de l'élève, par le menu, l'accueil, un lien ou un rechargement", async () => {
      await boot(); const attendu = { "3ème": /Brevet blanc/, Seconde: /Contrôle commun/, Terminale: /Bac blanc/, L1: /Partiel|Licence|L1/ }, vus = () => q("#blancs").innerText;
      for (const [niveau, titre] of Object.entries(attendu)) {
        await setLevel(niveau); await nav("home"); w.MathEvoNav.go("exams"); await wait(300); check(titre.test(vus()), niveau + ", par un lien : " + vus().slice(0, 80));
        await boot("#exams"); await wait(300); check(view() === "exams" && titre.test(vus()), niveau + ", après rechargement : " + vus().slice(0, 80));
      }
      await setLevel("3ème"); check(/Brevet blanc/.test(vus()) && !/Bac blanc|Partiel/.test(vus()), "classe changée sur place");
      await setLevel(""); check(/Brevet blanc/.test(vus()) && /Bac blanc/.test(vus()), "sans classe : tous les sujets"); await setLevel("L1");
    });
    await test("téléphone : les messages passent au-dessus de la barre du bas et restent le temps d'être lus", async () => {
      await boot("", 375); w.MathEvoApp.toast("Premier message."); await wait(2000); const long = "Enregistré comme « avec aide » : un indice ou la correction a été consulté."; w.MathEvoApp.toast(long); await wait(1500);
      const m = q("#toast"), barre = q(".dv-tabbar").getBoundingClientRect(); check(m.classList.contains("show") && m.textContent === long, "message effacé trop tôt");
      const z = m.getBoundingClientRect(); check(barre.height > 0 && z.bottom <= barre.top && z.left >= 0 && z.right <= 375, "message caché : bas " + z.bottom + ", barre " + barre.top);
    });
    await test("accueil : l'invitation à donner son avis attend un vrai usage et un service ouvert", async () => {
      await boot("", 375); await setLevel("3ème"); await nav("home"); check(!q("#homeAvis").firstChild, "invitation à un débutant");
      const jours = w.MathEvoApp.training().days, garde = { ...jours }; ["2026-12-01", "2026-12-02", "2026-12-03"].forEach(k => { jours[k] = 20; });
      const refait = async () => { q("#homeAvis").replaceChildren(); await w.MathEvoAvis.invite(q("#homeAvis")); await wait(200); };
      const vrai = w.fetch; w.fetch = (u, o) => /api\/avis$/.test(u) ? Promise.resolve(new w.Response(JSON.stringify({ count: 0, average: null, split: [0, 0, 0, 0, 0], reviews: [] }), { status: 200 })) : vrai(u, o);
      await refait(); check(qq("#homeAvis [data-note]").length === 5 && !qq("#homeAvis mjx-container").length, "invitation absente");
      q("#homeAvis [data-note='2']").click(); await wait(400); check(view() === "avis", "une étoile ouvre la page"); check(JSON.parse(localStorage.getItem("mathevo_avis_v1")).fois === 1, "relance non notée");
      await nav("home"); await refait(); check(!q("#homeAvis").firstChild, "invitation répétée");
      Object.keys(jours).forEach(k => delete jours[k]); Object.assign(jours, garde); localStorage.removeItem("mathevo_avis_v1");
    });
    await test("menu mobile : ouverture, choix d'une vue, fermeture", async () => {
      await boot("", 375); q("#mobileMenu").click(); await wait(200); check(q("#sidebar").classList.contains("open"), "menu fermé");
      await nav("review"); check(!q("#sidebar").classList.contains("open") && view() === "review", "menu resté ouvert");
    });
  } finally {
    frame.src = "about:blank";
    await wait(300);
    original.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
    const failed = results.filter(r => !r.ok);
    summary.textContent = results.length - failed.length + " réussis sur " + results.length + (failed.length ? " — " + failed.length + " échec(s)" : "");
    window.e2eReport = { total: results.length, failed };
  }
})();
