/* Accueil guidé de la première visite : salutation et prénom, niveau, objectif, ressenti, mini-questionnaire,
   puis des exercices conseillés. Se rejoue avec « ?accueil=1 » (lien « Revoir l’introduction » en bas de page).
   Le prénom reste sur l'appareil ; seul le niveau est enregistré dans la progression. */
(() => {
  "use strict";
  const KEY = "mathevo_accueil_v1", PROFILE_KEY = "maths2_profile_v1", QUESTIONS = 4;
  const read = key => { try { return localStorage.getItem(key); } catch (error) { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch (error) { /* stockage bloqué */ } };
  const readProfile = () => { try { return JSON.parse(read(PROFILE_KEY)) || {}; } catch (error) { return {}; } };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = () => document.documentElement.dataset.motion === "off" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Couleurs : les encres du cahier (cahier.css), jamais de code couleur ici.
  const icon = name => window.MathEvoIcon?.(name) || "";
  const maths = text => '<i class="in-maths">' + text + '</i>';
  const visage = bouche => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M9.200 9.600v.8M14.800 9.600v.8"/><path d="' + bouche + '"/></svg>';
  const LEVELS = [
    { id: "Première", label: "Première", desc: "Épreuve anticipée en juin", icon: maths("f′"), color: "blue" },
    { id: "Terminale", label: "Terminale", desc: "Cap sur le bac", icon: maths("ln"), color: "purple" },
    { id: "3ème", label: "3ème", desc: "Cap sur le brevet", icon: maths("π"), color: "amber" },
    { id: "Seconde", label: "Seconde", desc: "Lycée", icon: maths("x²"), color: "green" },
    { id: "L1", label: "Licence 1", desc: "Université", icon: maths("∑"), color: "blue" },
    { id: "Sup", label: "Prépa Sup", desc: "Première année", icon: maths("∫"), color: "green" },
    { id: "Spé", label: "Prépa Spé", desc: "Cap sur les concours", icon: maths("∂"), color: "amber" }
  ];
  const goalsFor = level => [
    { id: "controles", icon: icon("note"), label: "Réussir mes contrôles", desc: "Ne plus stresser le jour J", color: "blue" },
    { id: "examen", icon: icon("copie"), label: level === "Sup" || level === "Spé" ? "Préparer les concours" : level === "L1" ? "Réussir mes partiels" : level === "3ème" ? "Réussir le brevet" : level === "Première" ? "Réussir l’épreuve anticipée" : "Préparer le bac", desc: "Viser haut, avec méthode", color: "purple" },
    { id: "lacunes", icon: icon("puzzle"), label: "Combler mes lacunes", desc: "Reprendre les bases, à mon rythme", color: "green" },
    { id: "loin", icon: icon("drapeau"), label: "Aller plus loin", desc: "Des défis à ma hauteur", color: "amber" }
  ];
  const FEELINGS = [
    { id: "dur", icon: visage("M9 15.800c1.600-1.700 4.400-1.700 6 0"), label: "J’ai du mal", desc: "Je décroche souvent", color: "amber" },
    { id: "moyen", icon: visage("M9 15c1-.900 2-.900 3 0s2 .900 3 0"), label: "Ça dépend", desc: "Certains chapitres passent, d’autres non", color: "blue" },
    { id: "aise", icon: visage("M8.700 13.800c1.600 2.600 5 2.600 6.600 0"), label: "Je suis à l’aise", desc: "J’aime quand ça résiste un peu", color: "green" }
  ];

  let root = null, stage = null, step = 0, busy = false;
  let answers = {};

  const evening = () => { const hour = new Date().getHours(); return hour >= 18 || hour < 5; };
  const rise = index => ' class="in-rise" style="--i:' + index + '"';
  const heading = (title, lead) => '<h2 class="in-rise" style="--i:0" tabindex="-1">' + title + '</h2>' + (lead ? '<p class="in-lead in-rise" style="--i:1">' + lead + '</p>' : "");
  const cards = (items, kind, selected) => '<div class="in-grid in-grid-' + kind + '">' + items.map((item, i) =>
    '<button type="button" class="in-card in-rise' + (selected === item.id ? " picked" : "") + '" style="--i:' + (i + 2) + '" data-encre="' + item.color + '" data-pick="' + esc(item.id) + '">' +
    '<span class="in-icon">' + item.icon + '</span><span class="in-texte"><b>' + item.label + '</b><small>' + item.desc + '</small></span></button>').join("") + '</div>';

  /* Le paysage du bas : des collines qui sont de vraies courbes, le soleil le jour, la lune le soir. Un point suit la
     courbe en cloche avec sa tangente. Simple décor, caché aux lecteurs d'écran. */
  function paysage() {
    const W = 1440, H = 340, cloche = x => 250 - 170 * Math.exp(-(((x - 830) / 185) ** 2)) - 62 * Math.exp(-(((x - 150) / 170) ** 2)) - 78 * Math.exp(-(((x - 1370) / 150) ** 2)), sinus = x => 266 + 25 * Math.sin((x - 130) / 98), pre = x => 306 + 17 * Math.cos(x / 176);
    const trace = (y, de = 0, a = W) => { let d = ""; for (let x = de; x <= a; x += 10) d += (d ? "L" : "M") + x + " " + y(x).toFixed(1); return d; };
    const colline = (y, encre) => '<g data-encre="' + encre + '"><path class="in-fond" d="' + trace(y) + "V" + H + 'H0Z"/><path class="in-trait" pathLength="1" d="' + trace(y) + '"/></g>';
    const nuit = evening(), rayons = Array.from({ length: 12 }, (_, i) => '<path d="M0 -60V-' + (i % 2 ? 71 : 77) + '" transform="rotate(' + i * 30 + ')"/>').join("");
    const astre = nuit ? '<path class="in-lune" d="M14 -44A46 46 0 1 0 44 16 36 36 0 0 1 14 -44Z"/>' : '<circle r="45"/><g class="in-rayons">' + rayons + '</g>';
    const etoiles = nuit ? '<g class="in-etoiles">' + [[150, 60, "+"], [330, 130, "×"], [505, 40, "+"], [905, 44, "×"], [1010, 70, "+"], [1180, 30, "×"], [1330, 120, "+"]].map(([x, y, s], i) => '<text x="' + x + '" y="' + y + '" style="--d:' + i * .7 + 's">' + s + '</text>').join("") + '</g>' : "";
    const x0 = 690, pente = Math.atan((cloche(x0 + 1) - cloche(x0 - 1)) / 2) * 180 / Math.PI;
    const point = '<g class="in-point"' + (still() ? ' transform="translate(' + x0 + " " + cloche(x0).toFixed(1) + ") rotate(" + pente.toFixed(1) + ')"' : "") + '><path d="M-62 0H62"/><circle r="6.500"/>' +
      (still() ? "" : '<animateMotion dur="18s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyPoints="0;1;0" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" path="' + trace(cloche, 570, 930) + '"/>') + '</g>';
    return '<svg class="in-paysage" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + etoiles +
      '<g transform="translate(590 150)"><g class="in-astre">' + astre + '</g></g>' + colline(cloche, "blue") + point + colline(sinus, "purple") + colline(pre, "green") + '</svg>';
  }

  function pickable(el, key, next) {
    el.querySelectorAll("[data-pick]").forEach(button => button.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      answers[key] = button.dataset.pick;
      el.querySelectorAll("[data-pick]").forEach(other => other.classList.toggle("picked", other === button));
      setTimeout(() => { busy = false; go(next); }, still() ? 0 : 320);
    }));
  }

  /* ---------- Écrans ---------- */
  const STEPS = {
    name: {
      progress: 1,
      html: () => '<img class="in-logo in-rise" style="--i:0" src="assets/icon.svg?v=2" alt="" width="60" height="60">' +
        '<h1 class="in-bonjour" tabindex="-1"><span>' + (evening() ? "Bonsoir" : "Bonjour") + ' !</span></h1>' +
        '<p class="in-lead in-rise" style="--i:6">Moi, c’est <strong>MathEvo</strong>. Comment t’appelles-tu ?</p>' +
        '<form class="in-form in-rise" style="--i:8" novalidate><input type="text" maxlength="40" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" spellcheck="false" placeholder="Ton prénom" aria-label="Ton prénom" value="' + esc(answers.name || "") + '"><button class="in-btn" type="submit">Continuer</button></form>' +
        '<p class="in-error" role="alert"></p>' +
        '<button type="button" class="in-link in-rise" style="--i:10" data-act="login">J’ai déjà un compte</button>',
      bind: el => {
        const form = el.querySelector("form"), input = el.querySelector("input");
        form.addEventListener("submit", event => {
          event.preventDefault();
          const name = input.value.trim();
          if (!name) { el.querySelector(".in-error").textContent = "Écris ton prénom pour continuer."; input.focus(); return; }
          answers.name = name;
          go("level");
        });
        el.querySelector('[data-act="login"]').addEventListener("click", () => finish({ account: true }));
        // Au doigt, le clavier cacherait la moitié de l'écran : il ne s'ouvre que si l'élève touche la ligne.
        if (window.matchMedia?.("(pointer: fine)").matches) setTimeout(() => input.focus({ preventScroll: true }), still() ? 0 : 900);
      }
    },
    level: {
      progress: 2, back: "name",
      html: () => heading("Enchanté, <em>" + esc(answers.name || "toi") + "</em> !", "Tu es en quelle classe ? MathEvo t’accompagne surtout en Première et en Terminale.") + cards(LEVELS.slice(0, 2), "level", answers.level) +
        '<p class="in-aussi in-rise" style="--i:4">Aussi dans MathEvo</p><div class="in-autres in-rise" style="--i:5">' + LEVELS.slice(2).map(l => '<button type="button" class="in-autre' + (answers.level === l.id ? " picked" : "") + '" data-pick="' + esc(l.id) + '">' + l.label + '</button>').join("") + '</div>',
      bind: el => pickable(el, "level", "goal")
    },
    goal: {
      progress: 3, back: "level",
      html: () => heading("Quel est ton <em>objectif</em> ?", "Je choisirai tes exercices en fonction.") + cards(goalsFor(answers.level), "goal", answers.goal),
      bind: el => pickable(el, "goal", "feeling")
    },
    feeling: {
      progress: 4, back: "goal",
      html: () => heading("Et les maths, <em>en ce moment</em> ?", "Aucune mauvaise réponse.") + cards(FEELINGS, "feeling", answers.feeling),
      bind: el => pickable(el, "feeling", "quizIntro")
    },
    quizIntro: {
      progress: 5, back: "feeling",
      html: () => '<div class="in-rond in-rise" style="--i:0" aria-hidden="true">' + icon("ampoule") + '</div>' +
        heading("Petit défi de <em>" + QUESTIONS + " questions</em>", "Pour repérer ce qu’il faut travailler en premier. Ce n’est pas une note : si tu ne sais pas, dis-le.") +
        '<button type="button" class="in-btn in-rise" style="--i:2" data-act="start">C’est parti</button>' +
        '<button type="button" class="in-link in-rise" style="--i:3" data-act="pass">Passer le défi</button>',
      bind: el => {
        el.querySelector('[data-act="start"]').addEventListener("click", () => { answers.quiz = buildQuiz(answers.level); answers.index = 0; go(answers.quiz.length ? "question" : "loading"); });
        el.querySelector('[data-act="pass"]').addEventListener("click", () => { answers.quiz = []; go("loading"); });
      }
    },
    question: {
      progress: 5, back: "quizIntro",
      html: () => {
        const item = answers.quiz[answers.index];
        return '<div class="in-kicker in-rise" style="--i:0">Question ' + (answers.index + 1) + " sur " + answers.quiz.length + " · " + esc(item.title) + '</div>' +
          '<div class="in-question in-rise" style="--i:1" tabindex="-1">' + esc(item.question) + '</div>' +
          '<div class="in-choices">' + item.choices.map((choice, i) => '<button type="button" class="in-choice in-rise" style="--i:' + (i + 2) + '" data-choice="' + i + '"><i>' + "ABCD"[i] + '</i><span>' + esc(choice.text) + '</span></button>').join("") + '</div>' +
          '<button type="button" class="in-link in-rise" style="--i:6" data-choice="-1">Je ne sais pas</button>' +
          '<div class="in-feedback" role="status"></div>';
      },
      bind: el => {
        const item = answers.quiz[answers.index];
        let answered = false;
        el.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = item.choices[Number(button.dataset.choice)];
          item.correct = !!chosen?.correct;
          el.querySelectorAll("[data-choice]").forEach(other => {
            other.disabled = true;
            const choice = item.choices[Number(other.dataset.choice)];
            if (choice?.correct) other.classList.add("right");
            else if (other === button && chosen) other.classList.add("wrong");
          });
          const right = item.choices.find(choice => choice.correct);
          const last = answers.index === answers.quiz.length - 1;
          const box = el.querySelector(".in-feedback");
          box.innerHTML = '<div class="in-note ' + (item.correct ? "good" : "info") + '"><b>' + (item.correct ? "Bien joué !" : "Pas grave, voici pourquoi") + '</b><span>' + esc((chosen && !chosen.correct ? chosen.note + " " : "") + (right?.note || "")) + '</span></div>' +
            '<button type="button" class="in-btn">' + (last ? "Voir mon parcours" : "Question suivante") + '</button>';
          typeset(box);
          box.querySelector("button").addEventListener("click", () => {
            if (last) return go("loading");
            answers.index++;
            go("question");
          });
          box.scrollIntoView({ block: "nearest", behavior: still() ? "auto" : "smooth" });
        }));
      }
    },
    loading: {
      progress: 6,
      html: () => '<svg class="in-loader" viewBox="0 0 220 130" aria-hidden="true"><path class="in-axes" d="M14 112H208M32 124V10"/><path class="in-courbe" pathLength="1" d="M32 104C78 104 84 58 112 58s34 26 54 10 24-44 36-50"/></svg>' + heading("Je prépare ton <em>parcours</em>…", "Quelques exercices choisis pour toi."),
      bind: () => { const mine = root; setTimeout(() => { if (root === mine) go("result"); }, still() ? 100 : 1900); }
    },
    result: {
      progress: 6,
      html: () => {
        const total = answers.quiz.length, score = answers.quiz.filter(item => item.correct).length;
        const list = recommend();
        const message = !total ? "Voici de quoi bien démarrer." : score === total ? "Sans faute ! On passe à la vitesse supérieure." : score >= total / 2 ? "Belle base. On consolide les points qui ont résisté." : "On reprend pas à pas, en commençant par l’essentiel.";
        const signedIn = !!window.Maths2Account?.accessToken;
        return (total ? '<div class="in-ring in-rise" style="--i:0;--offset:' + (327 - 327 * score / total) + '"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="value" cx="60" cy="60" r="52"/></svg><b>' + score + "/" + total + '</b></div>' : '<div class="in-rond in-rise" style="--i:0" aria-hidden="true">' + icon("drapeau") + '</div>') +
          '<h2 class="in-rise" style="--i:1" tabindex="-1">Ton parcours est prêt, <em>' + esc(answers.name || "à toi de jouer") + '</em> !</h2>' +
          '<p class="in-lead in-rise" style="--i:2">' + message + '</p>' +
          '<div class="in-recs">' + list.map((rec, i) => '<button type="button" class="in-rec in-rise" style="--i:' + (i + 3) + '" data-ex="' + esc(rec.id) + '"><i>' + (i + 1) + '</i><span><b>' + esc(rec.topic) + '</b><small>' + esc(rec.difficulty + " · " + rec.reason) + '</small></span><em>Commencer</em></button>').join("") + '</div>' +
          '<button type="button" class="in-btn in-rise" style="--i:6" data-act="home">Découvrir mon espace</button>' +
          (signedIn ? "" : '<button type="button" class="in-link in-rise" style="--i:7" data-act="signup">Créer un compte pour garder ma progression</button>');
      },
      bind: el => {
        el.querySelectorAll("[data-ex]").forEach(button => button.addEventListener("click", () => finish({ exercise: button.dataset.ex })));
        el.querySelector('[data-act="home"]').addEventListener("click", () => finish({}));
        el.querySelector('[data-act="signup"]')?.addEventListener("click", () => finish({ account: true }));
        if (answers.quiz.length && answers.quiz.every(item => item.correct)) burst();
      }
    }
  };

  /* ---------- Questionnaire et conseils ---------- */
  const scopeOf = level => window.MathEvoAdapter?.scopeForLevel(window.TOPICS || [], level) || [];

  // Une question par chapitre, tirée de la première étape (la plus accessible) des questions de compréhension.
  function buildQuiz(level) {
    const chapters = window.MathEvoSkills?.CHAPTERS || {};
    return shuffle(scopeOf(level).filter(id => chapters[id]?.[0]?.questions?.length)).slice(0, QUESTIONS).map(id => {
      const first = chapters[id][0], question = shuffle(first.questions)[0];
      return { topic: id, title: (window.TOPICS || []).find(t => t.id === id)?.title || first.title, question: question.q, choices: shuffle(question.choices), correct: false };
    });
  }

  // Trois exercices : d'abord les notions ratées, puis le reste du programme. Jamais d'exercice Premium (« Avancé »).
  function recommend() {
    const missed = answers.quiz.filter(item => !item.correct).map(item => item.topic);
    const passed = answers.quiz.filter(item => item.correct).map(item => item.topic);
    const others = scopeOf(answers.level).filter(id => !missed.includes(id) && !passed.includes(id));
    const order = answers.goal === "loin" ? [...passed, ...missed, ...others] : [...missed, ...others, ...passed];
    const out = [];
    for (const id of order) {
      const gentle = missed.includes(id) || answers.feeling === "dur" || answers.goal === "lacunes";
      const wanted = gentle ? "Facile" : "Intermédiaire";
      const open = (window.EXERCISES || []).filter(e => e.topic === id && e.difficulty !== "Avancé");
      const exercise = open.find(e => e.difficulty === wanted) || open[0];
      if (!exercise) continue;
      const reason = missed.includes(id) ? "à retravailler d’après ton défi" : passed.includes(id) ? "pour aller plus loin" : "au programme de ton niveau";
      out.push({ id: exercise.id, topic: (window.TOPICS || []).find(t => t.id === id)?.title || exercise.title, difficulty: exercise.difficulty, reason });
      if (out.length === 3) break;
    }
    return out;
  }

  /* ---------- Navigation ---------- */
  function typeset(element) { try { window.MathEvoRender?.typeset(element); } catch (error) { console.warn(error); } }

  function paint(name) {
    const screen = STEPS[name];
    step = name;
    const el = document.createElement("section");
    el.className = "in-step in-step-" + name;
    el.innerHTML = screen.html();
    stage.replaceChildren(el);
    root.scrollTop = 0;
    root.dataset.step = name;
    root.querySelectorAll(".in-progress i").forEach((square, i) => square.classList.toggle("on", i < screen.progress));
    const back = root.querySelector(".in-back");
    back.style.visibility = screen.back ? "visible" : "hidden";
    root.querySelector(".in-skip").style.visibility = name === "result" || name === "loading" ? "hidden" : "visible";
    screen.bind(el);
    typeset(el);
    if (name !== "name") el.querySelector("[tabindex='-1']")?.focus({ preventScroll: true });
  }

  function go(name) {
    const current = stage.firstElementChild;
    if (!current || still()) return paint(name);
    busy = true;
    current.classList.add("leave");
    const mine = root;
    setTimeout(() => { busy = false; if (root === mine) paint(name); }, 240);
  }

  // Pluie de symboles pour fêter un sans-faute.
  function burst() {
    if (still()) return;
    const layer = document.createElement("div");
    layer.className = "in-burst";
    layer.setAttribute("aria-hidden", "true");
    const symbols = ["∑", "∫", "π", "√", "∞", "★"];
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement("i");
      piece.textContent = symbols[i % symbols.length];
      piece.style.cssText = "left:" + Math.random() * 100 + "%;--d:" + (Math.random() * .6) + "s;--x:" + (Math.random() * 160 - 80) + "px;color:var(--" + LEVELS[i % LEVELS.length].color + "-fill)";
      layer.appendChild(piece);
    }
    root.appendChild(layer);
    setTimeout(() => layer.remove(), 3200);
  }

  function save() {
    if (answers.name) {
      const profile = readProfile();
      const next = { ...profile, firstName: answers.name, guest: profile.guest !== false };
      write(PROFILE_KEY, JSON.stringify(next));
      document.dispatchEvent(new CustomEvent("maths2:profile-updated", { detail: next }));
    }
    if (answers.level) window.MathEvoApp?.setLevel(answers.level);
  }

  function finish({ exercise, account }) {
    if (!root) return;
    write("mathevo_nouveautes", "2026-12"); // tout est nouveau pour un nouveau venu ; écrit avant « save », qui redessine l'accueil
    save();
    write(KEY, "1");
    const closing = root;
    root = null;
    closing.classList.add("closing");
    document.body.classList.remove("intro-open");
    document.querySelector(".app-shell")?.removeAttribute("inert");
    const url = new URL(location.href);
    if (url.searchParams.has("accueil")) { url.searchParams.delete("accueil"); history.replaceState(history.state, "", url.pathname + url.search + url.hash); }
    setTimeout(() => closing.remove(), still() ? 0 : 550);
    if (exercise) window.MathEvoApp?.openExercise(exercise);
    if (account) document.getElementById("accountOpen")?.click();
  }

  function start() {
    if (root) return;
    const profile = readProfile();
    answers = { name: String(profile.firstName || ""), quiz: [] };
    root = document.createElement("div");
    root.id = "intro";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", "Bienvenue sur MathEvo");
    root.innerHTML = paysage() +
      '<header class="in-top"><button type="button" class="in-back" aria-label="Revenir en arrière"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><div class="in-progress" aria-hidden="true">' + "<i></i>".repeat(6) + '</div><button type="button" class="in-skip">Passer</button></header>' +
      '<main class="in-stage"></main>';
    document.body.appendChild(root);
    document.body.classList.add("intro-open");
    document.querySelector(".app-shell")?.setAttribute("inert", "");
    stage = root.querySelector(".in-stage");
    root.querySelector(".in-back").addEventListener("click", () => { if (!busy && STEPS[step].back) go(STEPS[step].back); });
    root.querySelector(".in-skip").addEventListener("click", () => finish({}));
    paint("name");
  }

  window.MathEvoIntro = Object.freeze({ start });

  // Pas d'introduction au retour d'un paiement ou d'un lien reçu par e-mail : la personne vient pour autre chose.
  const params = new URLSearchParams(location.search);
  const busyElsewhere = /access_token|type=recovery|error_description|#account/.test(location.hash) || ["code", "payment", "demoTutor"].some(name => params.has(name)) || !!window.MathEvoDefis?.enAttente?.();
  if (params.get("accueil") === "1" || (!read(KEY) && !busyElsewhere)) start();
})();
