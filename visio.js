/* Cours en visio : une page pour demander une séance en visioconférence (niveau, thème, durée, créneaux).
   La demande part avec le compte de l'élève, par le service de retours existant (catégorie « autre »).
   Aucun paiement ici, aucun tarif affiché : ils sont confirmés dans la réponse. */
(function (root) {
  "use strict";
  const doc = root.document;
  const LEVELS = ["Première", "Terminale", "3ème", "Seconde", "L1", "Prépa Sup", "Prépa Spé"];
  const TOPICS = ["Analyse", "Algèbre", "Probabilités", "Géométrie", "Préparation d'examen", "Autre"];
  const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const SLOTS = ["Matin", "Après-midi", "Soirée"];
  const FORMATS = [["Individuel", "Seul avec toi", "◉"], ["Petit groupe", "2 à 4 élèves", "◉◉"]];
  const DURATIONS = [["30", "30 min", "Un point précis"], ["60", "1 heure", "Un chapitre"], ["90", "1 h 30", "Un bilan complet"]];
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const chips = (name, values, type, selected) => '<div class="vs-chips" role="group" data-vs-group="' + name + '" data-type="' + type + '">' + values.map(value => {
    const [id, label] = Array.isArray(value) ? value : [value, value];
    return '<button type="button" class="vs-chip' + (selected === id ? " on" : "") + '" data-value="' + esc(id) + '" aria-pressed="' + (selected === id) + '">' + esc(label) + '</button>';
  }).join("") + '</div>';

  function markup() {
    return '' +
      '<section class="vs-hero"><span class="vs-orb a"></span><span class="vs-orb b"></span>' +
        '<span class="vs-badge">◉ Séance en direct</span>' +
        '<h1>Cours en <em>visio</em></h1>' +
        '<p>Surtout en Première et en Terminale : un échange en direct, sur ton chapitre, à ton rythme : on reprend ce qui bloque, on s’entraîne ensemble et on repart avec une méthode.</p>' +
        '<a class="btn primary vs-go" href="#vsForm" data-vs-scroll>Demander une séance <span>→</span></a>' +
      '</section>' +
      '<section class="vs-steps" aria-label="Comment ça se passe">' +
        [["1", "Tu décris ton besoin", "Niveau, thème, ce qui te bloque et tes disponibilités."], ["2", "On te répond", "Un créneau et le lien de visio te sont envoyés après ta demande."], ["3", "On travaille ensemble", "Écran partagé, exercices à la volée et récap écrit à la fin."]]
          .map(([n, title, text]) => '<article class="vs-step"><span>' + n + '</span><h3>' + title + '</h3><p>' + text + '</p></article>').join("") +
      '</section>' +
      '<section class="panel vs-form" id="vsForm" aria-labelledby="vsTitle">' +
        '<div class="eyebrow">TA DEMANDE</div><h2 id="vsTitle">Réserver une séance</h2>' +
        '<div class="vs-field"><label>Ton niveau</label>' + chips("level", LEVELS, "one", "") + '</div>' +
        '<div class="vs-field"><label>Le thème</label>' + chips("topic", TOPICS, "one", "") + '</div>' +
        '<div class="vs-field"><label>Format</label><div class="vs-cards" data-vs-group="format" data-type="one">' + FORMATS.map(([id, text, glyph]) =>
          '<button type="button" class="vs-card" data-value="' + id + '" aria-pressed="false"><span aria-hidden="true">' + glyph + '</span><b>' + id + '</b><small>' + text + '</small></button>').join("") + '</div></div>' +
        '<div class="vs-field"><label>Durée</label><div class="vs-cards" data-vs-group="duration" data-type="one">' + DURATIONS.map(([id, text, hint]) =>
          '<button type="button" class="vs-card" data-value="' + text + '" aria-pressed="false"><b>' + text + '</b><small>' + hint + '</small></button>').join("") + '</div></div>' +
        '<div class="vs-field"><label>Tes disponibilités</label>' + chips("days", DAYS, "many", "") + chips("slots", SLOTS, "many", "") + '</div>' +
        '<div class="vs-field"><label for="vsGoal">Ce que tu veux travailler</label><textarea id="vsGoal" rows="4" maxlength="1500" placeholder="Ex. : je n’arrive pas à rédiger les récurrences, contrôle sur les limites vendredi…"></textarea></div>' +
        '<p class="vs-status" id="vsStatus" role="status"></p>' +
        '<div class="vs-actions"><button type="button" class="btn primary" id="vsSend">Envoyer ma demande</button><button type="button" class="btn ghost" id="vsCopy">Copier ma demande</button></div>' +
        '<p class="vs-note">Envoyer une demande ne t’engage à rien et ne déclenche aucun paiement. Il faut être connecté : la réponse arrive sur ton compte et ton adresse e-mail.</p>' +
      '</section>' +
      '<section class="vs-faq"><details><summary>Quel outil de visio ?</summary><p>Le lien (Google Meet, Zoom ou équivalent) t’est envoyé avec le créneau. Un ordinateur ou une tablette est conseillé pour partager l’écran et écrire.</p></details>' +
      '<details><summary>Et si je dois annuler ?</summary><p>Préviens simplement en répondant au message de confirmation, de préférence 24 h avant.</p></details>' +
      '<details><summary>Puis-je venir avec un exercice précis ?</summary><p>Oui, c’est même idéal : écris-le dans « Ce que tu veux travailler » ou envoie-le dans le tuteur avant la séance.</p></details></section>';
  }

  function collect(root_) {
    const pick = name => [...root_.querySelectorAll('[data-vs-group="' + name + '"] .on')].map(node => node.dataset.value);
    return { level: pick("level")[0] || "", topic: pick("topic")[0] || "", format: pick("format")[0] || "", duration: pick("duration")[0] || "", days: pick("days"), slots: pick("slots"), goal: (root_.querySelector("#vsGoal")?.value || "").trim() };
  }
  function toText(data, email) {
    return ["[DEMANDE DE COURS EN VISIO]", "Niveau : " + (data.level || "non précisé"), "Thème : " + (data.topic || "non précisé"), "Format : " + (data.format || "non précisé"), "Durée : " + (data.duration || "non précisée"),
      "Jours : " + (data.days.join(", ") || "non précisés"), "Plages : " + (data.slots.join(", ") || "non précisées"), email ? "Contact : " + email : "", "", "Objectif :", data.goal || "(non précisé)"].filter(line => line !== "").join("\n");
  }

  function mount() {
    const view = doc.getElementById("view-visio");
    if (!view || view.dataset.ready) return;
    view.dataset.ready = "1";
    view.innerHTML = markup();
    const status = view.querySelector("#vsStatus");
    const say = (text, kind) => { status.textContent = text; status.dataset.kind = kind || ""; };
    // Niveau déjà choisi dans le menu : on le reprend.
    const preset = doc.getElementById("navLevel")?.selectedOptions?.[0]?.textContent?.trim();
    const map = { "Prépa Sup": "Prépa Sup", "Prépa Spé": "Prépa Spé" };
    const level = LEVELS.includes(map[preset] || preset) ? (map[preset] || preset) : "";
    if (level) view.querySelector('[data-vs-group="level"] [data-value="' + level + '"]')?.classList.add("on");
    view.addEventListener("click", event => {
      const choice = event.target.closest(".vs-chip, .vs-card");
      if (choice) {
        const group = choice.closest("[data-vs-group]");
        if (group.dataset.type === "one") group.querySelectorAll(".on").forEach(node => { node.classList.remove("on"); node.setAttribute("aria-pressed", "false"); });
        const on = group.dataset.type === "one" ? true : !choice.classList.contains("on");
        choice.classList.toggle("on", on);
        choice.setAttribute("aria-pressed", String(on));
        return;
      }
      if (event.target.closest("[data-vs-scroll]")) { event.preventDefault(); view.querySelector("#vsForm").scrollIntoView({ behavior: root.MathEvoPrefs?.scrollBehavior?.() || "smooth", block: "start" }); }
    });
    view.querySelector("#vsCopy").addEventListener("click", async () => {
      const text = toText(collect(view), root.Maths2Account?.email || "");
      try { await root.navigator.clipboard.writeText(text); say("Demande copiée : tu peux la coller dans un message.", "ok"); }
      catch (error) { say("Copie impossible sur cet appareil. Sélectionne et copie le texte à la main.", "error"); }
    });
    view.querySelector("#vsSend").addEventListener("click", async () => {
      const account = root.Maths2Account;
      const data = collect(view);
      if (!account?.email) { say("Connecte-toi à ton compte pour envoyer ta demande.", "error"); doc.getElementById("accountOpen")?.click(); return; }
      if (!data.level || !data.topic) { say("Choisis au moins ton niveau et un thème.", "error"); return; }
      if (!data.days.length) { say("Indique au moins un jour de disponibilité.", "error"); return; }
      if (root.MathEvoDevice?.isOffline?.()) { say("Tu es hors ligne : ta demande sera possible dès que la connexion revient.", "error"); return; }
      const button = view.querySelector("#vsSend");
      button.disabled = true; say("Envoi en cours…");
      try {
        await account.report("autre", toText(data, account.email));
        say("Demande envoyée ✓ Tu recevras une réponse avec un créneau. Rien n’est facturé.", "ok");
      } catch (error) {
        say("Envoi impossible pour le moment (" + String(error.message || error).slice(0, 100) + "). Utilise « Copier ma demande » et réessaie plus tard.", "error");
      } finally { button.disabled = false; }
    });
  }

  function init() {
    // Version App Store : aucun service vendu ni contact hors de l'application.
    if (root.MATHEVO_STORE_BUILD === true) { doc.querySelectorAll('[data-view="visio"]').forEach(node => node.remove()); doc.getElementById("view-visio")?.remove(); return; }
    mount();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
  root.MathEvoVisio = { mount, toText, collect };
})(window);
