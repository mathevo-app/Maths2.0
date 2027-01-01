/* La voix du tuteur : dicter sa question, écouter les réponses, et « appeler » le tuteur comme en colle.
   Tout passe par le navigateur (reconnaissance et synthèse vocales) : MathEvo n'enregistre aucun son.
   speakable() et pieces() sont des fonctions pures, testées par tests/voix.test.cjs. */
(function (root) {
  "use strict";

  /* ---------- Rendre un texte de maths lisible à voix haute ---------- */
  const GREEK = "alpha beta gamma delta epsilon theta lambda mu pi rho sigma tau phi psi omega".split(" ");
  const GROUP = "\\{((?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)\\}";
  const FRAC = new RegExp("\\\\[dt]?frac\\s*" + GROUP + "\\s*" + GROUP), SQRT = new RegExp("\\\\sqrt\\s*" + GROUP);

  function frenchMath(source) {
    let s = " " + source + " ";
    for (let i = 0; i < 8 && FRAC.test(s); i++) s = s.replace(FRAC, " $1 sur $2 ");
    for (let i = 0; i < 8 && SQRT.test(s); i++) s = s.replace(SQRT, " racine de $1 ");
    return s
      .replace(/\\mathbb\s*\{?([RNZQC])\}?/g, " $1 ")
      .replace(/\\(?:text|mathrm|operatorname|mathbf|vec|overrightarrow)\s*\{([^{}]*)\}/g, " $1 ")
      .replace(/\\(?:left|right|displaystyle|limits|,|;|!|quad|qquad)/g, " ")
      .replace(/\\lim\s*_\s*\{([^{}]*?)\\(?:to|rightarrow)([^{}]*)\}/g, " la limite quand $1 tend vers $2 de ")
      .replace(/\\int\s*_\s*\{?([^{}\s^]+)\}?\s*\^\s*\{?([^{}\s]+)\}?/g, " l'intégrale de $1 à $2 de ")
      .replace(/\\sum\s*_\s*\{([^{}]*)\}\s*\^\s*\{?([^{}\s]+)\}?/g, " la somme pour $1 jusqu'à $2 de ")
      .replace(/\\int\b/g, " l'intégrale de ").replace(/\\sum\b/g, " la somme de ")
      .replace(/\^\s*\{?\s*\\(?:prime)\s*\}?|'(?=\s*\()/g, " prime ")
      .replace(/\^\s*(?:\{\s*2\s*\}|2(?![0-9]))/g, " au carré ")
      .replace(/\^\s*(?:\{\s*3\s*\}|3(?![0-9]))/g, " au cube ")
      .replace(/\^\s*\{([^{}]*)\}/g, " puissance $1 ").replace(/\^\s*(\\?\w)/g, " puissance $1 ")
      .replace(/_\s*\{([^{}]*)\}/g, " indice $1 ").replace(/_\s*(\w)/g, " indice $1 ")
      .replace(/\\(?:to|rightarrow|longrightarrow)\b/g, " tend vers ")
      .replace(/\\(?:Rightarrow|implies|Longrightarrow)\b/g, " donc ")
      .replace(/\\(?:Leftrightarrow|iff|Longleftrightarrow)\b/g, " équivaut à ")
      .replace(/\\mapsto\b/g, " donne ")
      .replace(/\\infty\b/g, " l'infini ")
      .replace(/\\(?:leq|le)\b|≤/g, " inférieur ou égal à ").replace(/\\(?:geq|ge)\b|≥/g, " supérieur ou égal à ")
      .replace(/\\(?:neq|ne)\b|≠/g, " différent de ").replace(/\\approx\b|≈/g, " environ égal à ")
      .replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ").replace(/=/g, " égale ")
      .replace(/\\in\b|∈/g, " appartient à ").replace(/\\forall\b|∀/g, " pour tout ").replace(/\\exists\b|∃/g, " il existe ")
      .replace(/\\cup\b/g, " union ").replace(/\\cap\b/g, " inter ")
      .replace(/\\(?:times|cdot)\b|×/g, " fois ").replace(/\\pm\b|±/g, " plus ou moins ").replace(/\\circ\b/g, " rond ")
      .replace(/\\ln\b/g, " l n ").replace(/\\(?:exp)\b/g, " exponentielle ").replace(/\\(cos|sin|tan)\b/g, " $1 ")
      .replace(/\\(\w+)/g, (all, name) => GREEK.includes(name.toLowerCase()) ? " " + name.toLowerCase() + " " : " ")
      .replace(/!/g, " factorielle ").replace(/\+/g, " plus ").replace(/(^|[^a-zà-ÿ])-(?=[\s\w({\\])/gi, "$1 moins ")
      .replace(/[{}\\|&]/g, " ");
  }

  function speakable(text, language = "fr") {
    const math = language === "fr" ? frenchMath : s => s.replace(/\\[a-z]+/gi, " ").replace(/[{}\\^_]/g, " ");
    return String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$\n]+?)\$/g, (all, a, b, c, d) => " " + math(a ?? b ?? c ?? d) + " ")
      .replace(/^\s{0,3}(?:#{1,6}|>|[-*+•])\s+/gm, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*`#~]/g, "")
      .replace(/\p{Extended_Pictographic}/gu, "")
      .replace(/[ \t]+/g, " ").replace(/ +([,.])/g, "$1").replace(/\s*\n\s*/g, "\n").trim();
  }

  // Les navigateurs coupent les longues lectures : on lit phrase par phrase.
  function pieces(text, limit = 180) {
    const out = [];
    for (const sentence of String(text).split(/(?<=[.!?:;])\s+|\n+/)) {
      let rest = sentence.trim();
      while (rest.length > limit) {
        const at = rest.lastIndexOf(" ", limit);
        out.push(rest.slice(0, at > 0 ? at : limit)); rest = rest.slice(at > 0 ? at + 1 : limit).trim();
      }
      if (rest) out.push(rest);
    }
    return out;
  }

  const api = Object.freeze({ speakable, pieces });
  root.MathEvoVoix = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  /* ---------- Interface ---------- */
  const doc = root.document, bridge = root.MathEvoTutorBridge;
  if (!doc || !bridge) return;
  const Recognition = root.SpeechRecognition || root.webkitSpeechRecognition, synth = root.speechSynthesis;
  const LANGS = { fr: "fr-FR", en: "en-US", es: "es-ES", pt: "pt-PT", de: "de-DE", it: "it-IT" };
  const $ = selector => doc.querySelector(selector);
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const ICONS = {
    mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8",
    call: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    sound: "M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12",
    stop: "M7 7h10v10H7z",
    page: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"
  };
  const say = message => root.MathEvoTutorBridge.toast(message);
  const lang = () => LANGS[bridge.language()] || "fr-FR";

  const MIC_ERRORS = {
    "not-allowed": "Le micro est bloqué. Autorise-le dans les réglages du navigateur, puis réessaie.",
    "service-not-allowed": "La reconnaissance vocale est désactivée sur cet appareil (sur iPhone : active la dictée, ou ouvre MathEvo dans Safari).",
    "audio-capture": "Aucun micro détecté.",
    network: "La reconnaissance vocale a besoin d’une connexion Internet.",
    "language-not-supported": "Ton navigateur ne reconnaît pas cette langue."
  };

  /* Écoute continue. onText reçoit le texte entendu jusqu'ici ; le navigateur s'arrête seul après un silence, on le relance. */
  function listen({ onText, onError, patience = 30 }) {
    let active = true, done = "", current = "", recognition = null, failures = 0;
    const join = (a, b) => (a + " " + b).trim();
    function begin() {
      recognition = new Recognition();
      recognition.lang = lang(); recognition.continuous = true; recognition.interimResults = true;
      recognition.onresult = event => {
        if (!active) return;
        failures = 0;
        current = Array.from(event.results, result => result[0].transcript.trim()).join(" ");
        onText(join(done, current));
      };
      recognition.onerror = event => {
        if (!active || event.error === "no-speech" || event.error === "aborted") return;
        active = false; onError(MIC_ERRORS[event.error] || "Le micro s’est arrêté.");
      };
      recognition.onend = () => {
        done = join(done, current); current = "";
        if (!active) return;
        if (++failures > patience) { active = false; onError("Le micro s’est mis en veille."); return; }
        setTimeout(() => { if (active) begin(); }, 200);
      };
      try { recognition.start(); } catch { active = false; onError("Impossible de démarrer le micro."); }
    }
    begin();
    return { stop() { active = false; try { recognition.abort(); } catch { /* déjà arrêté */ } }, reset() { done = ""; current = ""; } };
  }

  /* Lecture à voix haute. Chaque appel annule la précédente. */
  let reading = 0, ended = null, speaking = null;
  function voiceFor(code) {
    const voices = synth.getVoices().filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(code.slice(0, 2)));
    return voices.find(v => /natural|neural|premium|enhanced|google/i.test(v.name)) || voices.find(v => v.lang.replace("_", "-") === code) || voices[0] || null;
  }
  function hush() { reading++; synth?.cancel(); const done = ended; ended = null; done?.(); }
  function read(text, onEnd) {
    if (!synth) { onEnd?.(); return; }
    hush();
    const turn = reading, code = lang(), queue = pieces(speakable(text, code.slice(0, 2))), voice = voiceFor(code);
    ended = onEnd || null;
    const next = () => {
      if (turn !== reading) return;
      const piece = queue.shift();
      if (!piece) { const done = ended; ended = null; done?.(); return; }
      const utterance = new SpeechSynthesisUtterance(piece);
      utterance.lang = code; utterance.rate = 1.05; if (voice) utterance.voice = voice;
      utterance.onend = next;
      utterance.onerror = event => { if (!/interrupted|canceled/.test(event.error)) next(); };
      speaking = utterance; // sans référence, Chrome peut oublier de prévenir la fin
      synth.speak(utterance);
    };
    speaking = null;
    next();
  }

  /* ---------- Micro de la zone de saisie ---------- */
  const input = $("#chatInput"), send = $("#sendChat"), compose = send?.parentElement, panel = $("#view-tutor .tutor-panel");
  if (!input || !compose || !panel) return;

  let dictation = null, micButton = null;
  function stopDictation() {
    dictation?.stop(); dictation = null;
    if (!micButton) return;
    micButton.classList.remove("on"); micButton.setAttribute("aria-pressed", "false");
    micButton.title = "Dicter ma question"; micButton.setAttribute("aria-label", micButton.title);
    $("#tutorStatus").textContent = "Relis ton message, puis envoie-le.";
  }
  if (Recognition) {
    micButton = doc.createElement("button");
    micButton.type = "button"; micButton.id = "tutorMic"; micButton.className = "voix-mic";
    micButton.title = "Dicter ma question"; micButton.setAttribute("aria-label", micButton.title); micButton.setAttribute("aria-pressed", "false");
    micButton.innerHTML = svg(ICONS.mic);
    compose.insertBefore(micButton, send);
    micButton.onclick = () => {
      if (dictation) { stopDictation(); return; }
      hush();
      const before = input.value.trim();
      micButton.classList.add("on"); micButton.setAttribute("aria-pressed", "true");
      micButton.title = "Arrêter le micro"; micButton.setAttribute("aria-label", micButton.title);
      $("#tutorStatus").textContent = "Je t’écoute… touche le micro quand tu as fini.";
      dictation = listen({
        onText: text => { input.value = (before + " " + text).trim(); input.scrollTop = input.scrollHeight; },
        onError: message => { stopDictation(); say(message); }
      });
    };
    send.addEventListener("click", () => { if (dictation) stopDictation(); }, true);
    input.addEventListener("keydown", event => { if (event.key === "Enter" && !event.shiftKey && dictation) stopDictation(); }, true);
  }

  /* ---------- « Écouter » sous chaque réponse ---------- */
  if (synth) {
    const chat = $("#chat");
    const decorate = () => chat.querySelectorAll(".chat-message.assistant").forEach(message => {
      if (message.dataset.voix || !message.rawText) return;
      message.dataset.voix = "1";
      const button = doc.createElement("button");
      button.type = "button"; button.className = "voix-ecouter";
      const paint = playing => { button.classList.toggle("on", playing); button.innerHTML = svg(playing ? ICONS.stop : ICONS.sound) + "<span>" + (playing ? "Arrêter" : "Écouter") + "</span>"; };
      paint(false);
      button.onclick = () => {
        if (button.classList.contains("on")) { hush(); return; }
        stopDictation(); paint(true); read(message.rawText, () => paint(false));
      };
      message.querySelector(".chat-message-body").append(button);
    });
    new MutationObserver(decorate).observe(chat, { childList: true });
    decorate();
  }

  /* ---------- L'appel ---------- */
  if (!Recognition || !synth) return;
  const SILENCE = 2600;
  const PATIENT = "Je t’écoute, prends ton temps. Touche « J’ai fini » à la fin.";
  const entry = doc.createElement("div");
  entry.className = "voix-appel-entree";
  entry.innerHTML = '<button type="button" class="voix-appel" data-style="aide">' + svg(ICONS.call) + '<span><b>Appeler le tuteur</b><small>Tu parles, il te répond</small></span></button>' +
    '<button type="button" class="voix-appel colle" data-style="colle">' + svg(ICONS.mic) + '<span><b>Colle à l’oral</b><small>Il t’interroge, comme en prépa</small></span></button>';
  panel.insertBefore(entry, $("#tutorContext"));

  const dialog = doc.createElement("dialog");
  dialog.className = "voix-dialog";
  dialog.setAttribute("aria-label", "Appel avec le tuteur");
  dialog.innerHTML =
    '<header><div><b data-v="titre"></b><small data-v="sujet"></small></div><span data-v="chrono">0:00</span></header>' +
    '<div class="voix-tete"><div class="voix-rond" data-v="rond">✳</div><p data-v="etat" role="status" aria-live="polite"></p></div>' +
    '<div class="voix-tableau" data-v="tableau"></div>' +
    '<div class="voix-feuille" data-v="feuille" hidden><label>Feuille montrée<select data-v="choix"></select></label><div id="voixFeuille"></div></div>' +
    '<p class="voix-moi" data-v="moi"></p>' +
    '<footer><button type="button" data-v="micro" class="voix-rondbtn" aria-pressed="false">' + svg(ICONS.mic) + '<span>Couper le micro</span></button>' +
    '<button type="button" data-v="page" class="voix-rondbtn" aria-pressed="false">' + svg(ICONS.page) + '<span>Ma page</span></button>' +
    '<button type="button" data-v="action" class="voix-action"></button>' +
    '<button type="button" data-v="fin" class="voix-rondbtn fin">' + svg(ICONS.call) + '<span>Raccrocher</span></button></footer>';
  doc.body.append(dialog);
  const el = name => dialog.querySelector('[data-v="' + name + '"]');

  let call = null;
  const STATES = { ecoute: "Je t’écoute…", reflexion: "Le tuteur réfléchit…", parle: "Le tuteur parle", muet: "Micro coupé", erreur: "" };
  const ACTIONS = { ecoute: "J’ai fini", reflexion: "Patiente…", parle: "Couper la parole", muet: "Reprendre", erreur: "Réessayer" };

  function setState(state, detail) {
    if (!call) return;
    call.state = state; dialog.dataset.state = state;
    el("etat").textContent = detail || STATES[state];
    el("action").textContent = ACTIONS[state];
    el("action").disabled = state === "reflexion";
  }
  function deafen() { clearTimeout(call?.timer); call?.ear?.stop(); if (call) call.ear = null; }
  // En colle, ou la feuille sous les yeux, on n'est jamais coupé : seul « J’ai fini » envoie.
  const patient = () => call.style === "colle" || call.page;
  function hear() {
    if (!call) return;
    deafen(); call.heard = ""; el("moi").textContent = "";
    if (call.muted) { setState("muet"); return; }
    setState("ecoute", patient() ? PATIENT : "");
    call.ear = listen({
      patience: 400, // écrire en silence pendant de longues minutes est normal
      onText: text => {
        call.heard = text; el("moi").textContent = text;
        clearTimeout(call.timer); if (!patient()) call.timer = setTimeout(submit, SILENCE);
      },
      onError: message => { deafen(); setState("erreur", message); }
    });
  }
  function board(text) {
    const host = el("tableau");
    host.innerHTML = bridge.richText(text); host.scrollTop = 0; bridge.typeset(host);
  }
  function speak(text) { setState("parle"); read(text, () => { if (call?.state === "parle") hear(); }); }

  async function ask(text, image) {
    if (!call) return;
    const mine = call;
    deafen(); setState("reflexion"); el("moi").textContent = text;
    const answer = await bridge.ask(text, mine.style, image);
    if (call !== mine) return;
    if (!answer.text) { mine.retry = [text, image]; setState("erreur", answer.error || "Le tuteur n’a pas répondu."); return; }
    mine.retry = null; board(answer.text); speak(answer.text);
  }
  async function submit() {
    if (!call || call.state !== "ecoute" || call.sending) return;
    const mine = call, text = mine.heard.trim();
    let image = null;
    mine.sending = true;
    try { if (mine.page) image = await bridge.sheetImage(mine.sheet); }
    catch { say("Ta page n’a pas pu être préparée : réessaie."); return; }
    finally { mine.sending = false; }
    if (call !== mine || mine.state !== "ecoute") return;
    if (image) ask(text || "Voici ma feuille.", image);
    else if (text) ask(text);
    else setState("ecoute", "Je n’ai encore rien entendu.");
  }

  /* La feuille : la même que dans le reste de l'application (colle, exercice, copie), ou celle de l'appel. */
  function openSheet(key) {
    if (call.sheet && call.sheet !== key) bridge.refreshSheet(call.sheet, "voixFeuille");
    call.sheet = key; bridge.openSheet("voixFeuille", key);
  }
  function showPage(open) {
    call.page = open; dialog.toggleAttribute("data-page", open);
    el("feuille").hidden = !open;
    el("page").setAttribute("aria-pressed", String(open));
    el("page").querySelector("span").textContent = open ? "Ranger" : "Ma page";
    if (open) {
      const { first, list } = bridge.sheets();
      const key = list.some(([k]) => k === call.sheet) ? call.sheet : first;
      el("choix").replaceChildren(...list.map(([value, label]) => new Option(label, value, false, value === key)));
      openSheet(key);
      clearTimeout(call.timer);
    }
    if (call.state === "ecoute") setState("ecoute", patient() ? PATIENT : "");
  }

  function hang() {
    if (!call) return;
    const ending = call; deafen(); call = null;
    clearInterval(ending.clock); hush(); if (ending.sheet) bridge.refreshSheet(ending.sheet, "voixFeuille"); bridge.endOral();
    dialog.removeAttribute("data-page"); el("feuille").hidden = true; el("page").setAttribute("aria-pressed", "false"); el("page").querySelector("span").textContent = "Ma page"; ending.lock?.release?.().catch(() => {});
    if (dialog.open) dialog.close();
  }

  async function start(style, oral) {
    if (!bridge.allowed()) return;
    stopDictation(); hush();
    // iPhone n'autorise la voix que si elle démarre pendant un toucher.
    synth.speak(new SpeechSynthesisUtterance(" "));
    const context = oral ? bridge.startOral() : bridge.context();
    call = { style, state: "", heard: "", muted: false, started: Date.now() };
    el("titre").textContent = style === "colle" ? "Colle à l’oral" : "Appel avec le tuteur";
    el("sujet").textContent = context?.title || context?.topic || context?.theme || "Mathématiques";
    el("chrono").textContent = "0:00"; el("moi").textContent = "";
    el("micro").setAttribute("aria-pressed", "false"); el("micro").querySelector("span").textContent = "Couper le micro";
    el("tableau").innerHTML = '<p class="voix-vide">Les formules du tuteur s’écrivent ici, comme au tableau.</p>';
    dialog.showModal();
    call.clock = setInterval(() => { const s = Math.floor((Date.now() - call.started) / 1000); el("chrono").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }, 1000);
    const mine = call;
    root.navigator.wakeLock?.request("screen").then(lock => { if (call === mine) mine.lock = lock; else lock.release(); }).catch(() => {});
    // L'oral d'une colle préparée : le colleur prend la parole, le sujet reste au tableau.
    if (oral) {
      const bonjour = "Bonjour. La préparation est terminée : vous commencez par la question de cours. Je vous écoute.";
      board(bonjour + "\n\n" + context.subject); speak(bonjour); return;
    }
    const typed = input.value.trim();
    // Une question déjà préparée (depuis un cours ou un exercice) ouvre l'appel.
    if (typed) { ask(typed); return; }
    if (style === "colle") { ask("Bonjour, je suis prêt pour ma colle."); return; }
    const hello = context ? "Bonjour ! Je t’écoute. Dis-moi ce que tu ne comprends pas." : "Bonjour ! Sur quoi est-ce que tu bloques ?";
    board(hello); speak(hello);
  }

  entry.querySelectorAll("[data-style]").forEach(button => { button.onclick = () => start(button.dataset.style); });
  el("fin").onclick = hang;
  dialog.addEventListener("close", hang);
  el("page").onclick = () => showPage(!call.page);
  el("choix").onchange = () => openSheet(el("choix").value);
  el("micro").onclick = () => {
    call.muted = !call.muted;
    el("micro").setAttribute("aria-pressed", String(call.muted));
    el("micro").querySelector("span").textContent = call.muted ? "Réactiver le micro" : "Couper le micro";
    if (call.muted && call.state === "ecoute") { deafen(); setState("muet"); }
    else if (!call.muted && call.state === "muet") hear();
  };
  el("action").onclick = () => {
    if (call.state === "ecoute") submit();
    else if (call.state === "parle") { hush(); hear(); }
    else if (call.state === "muet") { el("micro").click(); }
    else if (call.state === "erreur") { if (call.retry) ask(...call.retry); else hear(); }
  };
  /* ---------- Colle : la préparation chronométrée, puis l'oral ---------- */
  const generator = $("#view-colles .colle-generator");
  if (generator) {
    const DUREES = [10, 15, 20], CHOIX = "mathevo_prepa_colle";
    const bar = doc.createElement("div");
    bar.className = "colle-prep"; bar.hidden = true;
    bar.innerHTML = '<div class="colle-prep-temps"><b data-p="temps"></b><small data-p="info" role="status"></small></div>' +
      '<div class="colle-prep-durees">' + DUREES.map(m => '<button type="button" data-minutes="' + m + '">' + m + ' min</button>').join("") + '</div>' +
      '<button type="button" class="btn primary" data-p="oral"></button>';
    generator.before(bar);
    const part = name => bar.querySelector('[data-p="' + name + '"]');
    const favorite = () => Number(root.localStorage.getItem(CHOIX)) || 15;
    let live = null, lock = null, asking = false;
    const awake = on => {
      if (!on) { lock?.release().catch(() => {}); lock = null; return; }
      if (asking || (lock && !lock.released) || doc.hidden || !root.navigator.wakeLock) return;
      asking = true;
      root.navigator.wakeLock.request("screen").then(l => { lock = l; }).catch(() => {}).finally(() => { asking = false; });
    };
    const begin = (colle, minutes) => bridge.savePrep({ minutes, end: Date.now() + minutes * 60000 });
    const openOral = () => {
      const colle = bridge.colle();
      if (!colle || call) return;
      bridge.savePrep({ ...colle.prep, minutes: colle.prep?.minutes || favorite(), end: 0, done: true });
      live = null; root.MathEvoDevice?.exitFullscreen?.();
      start("colle", true);
    };
    const draw = () => {
      const colle = bridge.colle();
      bar.hidden = !colle;
      if (!colle) { live = null; awake(false); return; }
      // Un sujet qui vient d'être généré lance son chrono tout seul.
      if (!colle.prep && Date.now() - colle.createdAt < 60000) begin(colle, favorite());
      const prep = colle.prep, running = !!prep && !prep.done;
      const left = running ? Math.max(0, Math.ceil((prep.end - Date.now()) / 1000)) : 0;
      if (running && left) live = colle.id;
      awake(running && left > 0);
      part("temps").textContent = running ? Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") : prep ? "0:00" : (favorite() + ":00");
      part("info").textContent = running && left ? "Préparation : le colleur t’appelle à la fin." : prep ? "Préparation terminée." : "Prépare ta colle, puis passe à l’oral.";
      part("oral").textContent = running && left ? "Je suis prêt" : prep ? "Passer à l’oral" : "Lancer la préparation";
      bar.querySelectorAll("[data-minutes]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.minutes) === (prep?.minutes || favorite()))));
      // À zéro, il appelle de lui-même — seulement si le chrono tournait sous nos yeux.
      if (running && !left) {
        if (live === colle.id) openOral();
        else bridge.savePrep({ ...prep, end: 0, done: true });
      }
    };
    bar.querySelectorAll("[data-minutes]").forEach(button => {
      button.onclick = () => {
        const colle = bridge.colle(), minutes = Number(button.dataset.minutes);
        root.localStorage.setItem(CHOIX, String(minutes));
        if (colle?.prep && !colle.prep.done) bridge.savePrep({ minutes, end: colle.prep.end + (minutes - colle.prep.minutes) * 60000 });
        else if (colle?.prep) begin(colle, minutes);
        draw();
      };
    });
    part("oral").onclick = () => {
      synth.speak(new SpeechSynthesisUtterance(" "));
      const colle = bridge.colle();
      if (colle && !colle.prep) begin(colle, favorite()); else openOral();
      draw();
    };
    // Le toucher sur « Générer » autorise la voix pour plus tard (iPad).
    $("#generateColle")?.addEventListener("click", () => synth.speak(new SpeechSynthesisUtterance(" ")), true);
    new MutationObserver(draw).observe($("#colleSubject"), { childList: true });
    root.setInterval(draw, 1000);
    draw();
  }

  // Changer d'onglet dans l'application raccroche et coupe le micro.
  new MutationObserver(() => { if (!$("#view-tutor").classList.contains("active")) { stopDictation(); hush(); } }).observe($("#view-tutor"), { attributes: true, attributeFilter: ["class"] });
  root.addEventListener("pagehide", () => { hang(); hush(); });
})(typeof globalThis !== "undefined" ? globalThis : this);
