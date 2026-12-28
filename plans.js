/* Les trois abonnements MathEvo (Premium, Coach, Élite) : une seule source pour les cartes de l'accueil,
   l'aperçu, la fenêtre de compte et l'espace Coaching. Les prix et les quotas du Worker (backend/worker.js,
   COACH_RULES) doivent rester identiques à ceux d'ici. « tarifs » : les quatre formules de chaque offre, au mois ou à l'année, avec
   ou sans engagement ; « price » est la moins chère au mois, celle qu'annonce « dès ». total : douze mois de la formule avec engagement. */
(function (root) {
  "use strict";

  const FOUNDERS = { places: 10, percent: 80 };

  const PLANS = {
    premium: {
      id: "premium", rank: 1, name: "MathEvo Premium", short: "Premium", glyph: "✦", price: "14,99 €", per: "/ mois",
      tarifs: { monthly_commit: "14,99 €", monthly_flex: "16,99 €", annual_commit: "125,99 €", annual_flex: "144,99 €", total: "179,88 €" },
      kicker: "OFFRE PREMIUM", tagline: "Tuteur IA, contrôles sans limite, exercices avancés",
      pitch: "L'essentiel pour progresser plus vite, avec un tuteur qui te fait trouver.",
      features: ["Tout le contenu gratuit", "Tuteur IA guidé", "Contrôles blancs sans limite", "Tous les sujets complets", "Exercices avancés avec corrections", "Fiches et corrigés à imprimer", "Démonstrations relues ligne par ligne (bêta)", "Examens blancs et colles préparés avec l’IA (bêta)", "Copies photographiées et PDF lus par l’IA"],
    },
    coach: {
      id: "coach", rank: 2, name: "MathEvo Coach", short: "Coach", glyph: "✧", price: "39,99 €", per: "/ mois",
      tarifs: { monthly_commit: "39,99 €", monthly_flex: "42,99 €", annual_commit: "335,99 €", annual_flex: "366,99 €", total: "479,88 €" },
      kicker: "OFFRE COACH", tagline: "Un plan sur mesure et Fabien à portée de question",
      pitch: "Tout Premium, plus un plan de travail construit pour toi et un vrai suivi.",
      features: ["Tout MathEvo Premium", "Plan de travail sur mesure, ajusté chaque semaine", "5 questions par mois à Fabien, réponse sous 48 h", "Bacs blancs chronométrés avec correction détaillée", "Replays de toutes les séances en direct", "Suivi parents : leur propre application, à jour toute seule"]
    },
    elite: {
      id: "elite", rank: 3, name: "MathEvo Élite", short: "Élite", glyph: "♛", price: "79,99 €", per: "/ mois",
      tarifs: { monthly_commit: "79,99 €", monthly_flex: "84,99 €", annual_commit: "671,99 €", annual_flex: "724,99 €", total: "959,88 €" },
      kicker: "OFFRE ÉLITE", tagline: "Tout MathEvo, avec Fabien à tes côtés",
      pitch: "L'accompagnement complet : bilan en visio, copies corrigées, séances en direct et garantie.",
      features: ["Tout MathEvo Coach", "Bilan mensuel de 30 min en visio avec Fabien", "15 questions par mois, réponse sous 24 h", "Séances en direct, avec inscription et replays", "1 copie de bac blanc corrigée par Fabien chaque mois", "Bilan du coach envoyé à tes parents", "Garantie progression (sous conditions)"]
    }
  };

  /* Tableau « Comparer les formules » : [groupe, [[libellé, gratuit, Premium, Coach, Élite, offert ?], …]].
     1 : inclus ; 0 : non inclus ; SANS_LIMITE : signe infini ; un autre texte : la précision à afficher. Les nombres entre
     accolades sont comptés dans le contenu (premium-preview.js) ; celui des expériences, chargées à la demande, est écrit ici et
     contrôlé par tests/labo.test.cjs. offert : ouvert à tous tant que la vente est fermée (acces.js applique ces limites). */
  const SANS_LIMITE = "sans limite";
  const EXPERIENCES = 62;
  const COMPARATIF = [
    ["Apprendre", [["{chapitres} chapitres de cours, de la 3ème à la prépa", 1, 1, 1, 1], ["Fiches de révision, avec un mode « Me tester »", 1, 1, 1, 1], ["Démonstrations à reconstituer étape par étape", 1, 1, 1, 1], ["Laboratoire : {experiences} expériences à manipuler", 1, 1, 1, 1]]],
    ["S’entraîner", [["Entraînement infini sur {competences} compétences", 1, 1, 1, 1], ["{exercices} exercices corrigés pas à pas", 1, 1, 1, 1], ["Carnet d’erreurs, qui ressort la question au bon moment", 1, 1, 1, 1], ["{avances} exercices avancés, avec corrections", 0, 1, 1, 1]]],
    ["Se tester", [["Interros éclair, notées et corrigées", SANS_LIMITE, SANS_LIMITE, SANS_LIMITE, SANS_LIMITE], ["Contrôles et devoirs surveillés, notés sur 20", "1 par semaine", SANS_LIMITE, SANS_LIMITE, SANS_LIMITE, true], ["Sujets complets corrigés, de la 3ème à la Spé", "{libres}", "{sujets}", "{sujets}", "{sujets}", true], ["Annales officielles", 1, 1, 1, 1], ["Fiches, contrôles et corrigés à imprimer", 0, 1, 1, 1, true], ["Examens blancs et colles préparés avec l’IA (bêta)", 0, 1, 1, 1]]],
    ["Être aidé", [["Tuteur IA guidé", 0, 1, 1, 1], ["Démonstrations relues ligne par ligne (bêta)", 0, 1, 1, 1], ["Copies photographiées et PDF lus par l’IA", 0, 1, 1, 1]]],
    ["Être accompagné", [["Plan de travail sur mesure", 0, 0, 1, 1], ["Questions à Fabien", 0, 0, "5 par mois", "15 par mois"], ["Séances en direct", 0, 0, "replays", "direct et replays"], ["Suivi parents : leur propre application", 0, 0, 1, 1], ["Bilan mensuel en visio", 0, 0, 0, 1], ["Copie corrigée par Fabien", 0, 0, 0, "1 par mois"], ["Garantie progression (sous conditions)", 0, 0, 0, 1]]]
  ];

  /* Les sept services du coaching, dans l'ordre où l'élève les voit. */
  const SERVICES = [
    { id: "plan", glyph: "◈", title: "Plan de travail sur mesure", min: "coach", text: "Ce que tu dois travailler, jour par jour, jusqu'à ta date d'examen, d'après tes vraies lacunes.", perTier: { coach: "Plan généré et ajusté chaque semaine", elite: "Plan généré, puis ajusté avec Fabien au bilan" } },
    { id: "questions", glyph: "?", title: "Questions à Fabien", min: "coach", text: "Tu bloques ? Écris ta question, Fabien te répond personnellement.", perTier: { coach: "5 questions par mois · réponse sous 48 h", elite: "15 questions par mois · réponse sous 24 h" } },
    { id: "bilan", glyph: "◉", title: "Bilan mensuel en visio", min: "elite", text: "30 minutes avec Fabien : on regarde tes erreurs, ton plan, et on repart avec une méthode.", perTier: { elite: "1 bilan par mois · 30 min" } },
    { id: "bacs", glyph: "▣", title: "Bacs blancs corrigés", min: "coach", text: "Un vrai sujet, en temps réel, avec la correction détaillée et le barème.", perTier: { coach: "Chronomètre, correction et auto-évaluation guidée", elite: "Et 1 copie corrigée par Fabien chaque mois" } },
    { id: "live", glyph: "●", title: "Séances en direct", min: "coach", text: "Des cours en groupe sur les chapitres qui tombent au bac, avec replay.", perTier: { coach: "Tous les replays", elite: "Inscription aux directs + replays" } },
    { id: "parents", glyph: "♥", title: "Suivi parents", min: "coach", text: "Une petite application pour tes parents : ils voient si tu travailles et où tu bloques, sans accès à ton compte.", perTier: { coach: "Leur application, à jour toute seule", elite: "Et le mot de Fabien après chaque bilan" } },
    { id: "garantie", glyph: "✔", title: "Garantie progression", min: "elite", text: "Tu respectes le programme et ta note ne progresse pas : le mois suivant t'est offert.", perTier: { elite: "Conditions claires, suivies dans l'application" } }
  ];

  /* Conditions de la garantie (à reprendre mot pour mot dans les CGV avant de vendre Élite). */
  const GUARANTEE = {
    months: 3, minGain: 2, planPct: 80, bilans: 2, bacs: 2,
    summary: "Sur 3 mois : au moins 80 % du plan réalisé, 2 bilans suivis et 2 bacs blancs passés. Si ton score au dernier bac blanc ne dépasse pas celui du premier d'au moins 2 points sur 20, le mois suivant est offert."
  };

  const rank = tier => (PLANS[tier] || {}).rank || 0;
  const atLeast = (tier, min) => rank(tier) >= rank(min);
  const founderLine = (left) => left > 0 && left < FOUNDERS.places ? "Plus que " + left + " place" + (left > 1 ? "s" : "") + " à −" + FOUNDERS.percent + " %" : "Les " + FOUNDERS.places + " premiers clients : −" + FOUNDERS.percent + " %";

  const api = Object.freeze({ PLANS, SERVICES, COMPARATIF, SANS_LIMITE, EXPERIENCES, FOUNDERS, GUARANTEE, rank, atLeast, founderLine, order: ["premium", "coach", "elite"] });
  root.MathEvoPlans = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
