/* Aperçu de la version Premium, tant que la vente n'est pas ouverte : des exemples animés de chaque
   fonction, présentés comme tels. Rien n'est envoyé ni généré ici. */
(function (root) {
  "use strict";
  const doc = root.document;
  const stillness = () => doc.documentElement.dataset.motion === "off" || root.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let built = false;
  const icon = name => root.MathEvoIcon ? root.MathEvoIcon(name) : "";
  const ICONES = { premium: "tuteur", coach: "boussole", elite: "couronne" };
  const ICONES_SERVICES = { plan: "calendrier", questions: "bulle", bilan: "camera", bacs: "copie", live: "groupe", parents: "coeur", garantie: "bouclier" };

  const head = (icon, kicker, title, text) =>
    '<header class="pv-head"><span class="pv-icon" aria-hidden="true">' + icon + '</span><div><div class="pv-kicker">' + kicker + '</div><h3>' + title + '</h3><p>' + text + '</p></div></header>';

  // Trois exercices réellement présents dans la version Premium, à des niveaux différents.
  function advanced() {
    const all = (root.EXERCISES || []).filter(e => e.difficulty === "Avancé");
    const picked = ["Terminale", "L1", "Prépa"].map(level => all.find(e => e.level === level)).filter(Boolean);
    return { count: all.length, picked: picked.length ? picked : all.slice(0, 3) };
  }

  // Les trois abonnements, de plus en plus riches, puis les sept services du coaching.
  function plansMarkup() {
    const L = root.MathEvoPlans; if (!L) return "";
    const card = id => {
      const p = L.PLANS[id];
      return '<article class="pv-plan p-' + id + '" id="pvPlan-' + id + '">' + (id === "elite" ? '<span class="pv-ruban">Le plus complet</span>' : "") +
        '<header class="pv-tete"><span class="pv-embleme">' + icon(ICONES[id]) + '</span><div><span class="pv-kick">' + p.kicker + "</span><h4>" + p.name + "</h4></div>" +
        '<div class="pv-pr">' + (p.from ? "<small>dès</small> " : "") + "<b>" + p.price + "</b> <small>/ mois</small></div>" +
        '<span class="founder-badge pv-founder" data-founder="' + id + '">Les ' + L.FOUNDERS.places + " premiers clients : −" + L.FOUNDERS.percent + " %</span></header>" +
        '<div class="pv-corps"><p class="pv-pitch">' + esc(p.pitch) + "</p><ul>" + p.features.map(f => "<li>" + esc(f) + "</li>").join("") + "</ul></div></article>";
    };
    const services = L.SERVICES.map(s => '<div class="pv-service"><b><span aria-hidden="true">' + icon(ICONES_SERVICES[s.id]) + "</span>" + esc(s.title) + "</b><p>" + esc(s.text) + '</p><em class="m-' + s.min + '">' + (s.min === "elite" ? "Élite" : "Coach et Élite") + "</em></div>").join("");
    return '<section class="pv-offer pv-reveal" id="pvPlans"><div class="pv-kicker">LES ABONNEMENTS</div><h3 class="pv-grand">Choisis ton niveau d\'accompagnement</h3>' +
      '<p class="pv-intro">Gratuit pour commencer, Premium pour progresser plus vite, Coach et Élite pour être accompagné. Chaque offre inclut tout ce que donne la précédente.</p>' +
      '<div class="pv-plans">' + L.order.map(card).join("") + "</div>" +
      '<p class="pv-price" style="margin-top:18px">Premium : 14,99 € par mois avec engagement de 12 mois, 16,99 € sans engagement. Coach et Élite : mensuels, sans engagement.</p>' +
      '<button type="button" class="pv-soon" disabled>Bientôt disponible</button>' +
      '<div class="pv-actions"><button type="button" class="btn ghost" data-pv-go="courses">Continuer avec la version gratuite</button></div></section>' +
      comparatif(L) + '<section class="pv-offer pv-reveal pv-coaching"><h4 class="pv-grand">Le coaching, en sept services</h4><div class="pv-services">' + services + "</div></section>";
  }

  // Les quatre formules côte à côte, avec les nombres réellement comptés dans le contenu.
  function comparatif(L) {
    const total = (root.EXERCISES || []).length, avances = advanced().count, n = v => Number(v || 0).toLocaleString("fr-FR");
    const sujets = root.MathEvoSujetsBlancs?.SUJETS || [], offert = root.MathEvoAcces?.offertATous() === true;
    const nombres = { sujets: n(sujets.length), libres: n(sujets.filter(s => !s.premium).length), chapitres: n(root.TOPICS?.length), experiences: n(L.EXPERIENCES), niveauxDerive: n(L.NIVEAUX_DERIVE), competences: n(root.MathEvoEntrainement?.skills.length), exercices: n(total - avances), avances: n(avances) };
    const compte = t => t.replace(/\{(\w+)\}/g, (_, k) => nombres[k]);
    const cellule = (v, etoile) => "<td>" + (v === L.SANS_LIMITE ? '<span class="pv-infini">' + icon("infini") + '<span class="sr">Sans limite</span></span>' : v === 1 ? '<span class="pv-oui">' + icon("coche") + '<span class="sr">Inclus</span></span>' : v ? "<span>" + esc(compte(v)) + "</span>" : '<span class="pv-non"><span aria-hidden="true">–</span><span class="sr">Non inclus</span></span>') + (etoile ? ' <span class="pv-etoile" aria-hidden="true">✦</span>' : "") + "</td>";
    return '<section class="pv-offer pv-reveal pv-compare"><h4 class="pv-grand">Comparer les formules</h4>' + (offert ? '<p class="pv-legende"><span class="pv-etoile" aria-hidden="true">✦</span> <span>Offert sans limite à tous, en attendant l’ouverture des abonnements.</span></p>' : "") + '<table><thead><tr><td></td>' + ["Gratuit", "Premium", "Coach", "Élite"].map(x => '<th scope="col">' + x + "</th>").join("") + "</tr></thead>" +
      L.COMPARATIF.map(([groupe, lignes]) => '<tbody><tr class="pv-groupe"><th colspan="5" scope="rowgroup">' + esc(groupe) + "</th></tr>" + lignes.map(([nom, ...v]) => '<tr><th scope="row">' + esc(compte(nom)) + "</th>" + v.slice(0, 4).map((x, i) => cellule(x, offert && v[4] && !i)).join("") + "</tr>").join("") + "</tbody>").join("") + "</table></section>";
  }

  /* Une copie de démonstration : trois réponses, les coches du correcteur, puis la note (6 + 7 + 0 = 13). */
  function controles() {
    const rich = t => root.MathEvoRender.exerciseRichText(t).replace(/^<p>|<\/p>$/g, ""), rouge = d => '<svg class="rouge" viewBox="0 0 30 26" aria-hidden="true">' + d + "</svg>";
    const COCHE = rouge('<path d="M3 14.500C6.500 17 9 21 10.500 24 14 14 19.500 6.500 27.500 2"/>'), CROIX = rouge('<path d="M5 3.500C11 9 18 16 25 23"/><path d="M25 3C18.500 9.500 11.500 16.500 5 23.500"/>');
    const copie = [["Développer", "$(x+3)^2$", "$x^2+6x+9$", "6/6"], ["Dériver", "$x\\,\\mathrm{e}^x$", "$(x+1)\\,\\mathrm{e}^x$", "7/7"], ["Résoudre", "$2x-5=9$", "$x=2$", "0/7", "$x=7$"]];
    return '<article class="pv-card pv-reveal pv-large"><div>' + head(icon("note"), "CONTRÔLES BLANCS", "Autant de contrôles que tu veux", "Un sujet neuf à chaque fois, noté sur 20 et corrigé au stylo rouge.") +
      '<ul class="pv-coches">' + ["Contrôles et devoirs surveillés sans limite", "Tous les sujets complets, avec corrigé et barème", "Fiches, contrôles et corrigés à imprimer"].map(t => "<li>" + icon("coche") + "<span>" + t + "</span></li>").join("") + "</ul>" + (root.MathEvoAcces?.offertATous() ? '<span class="ac-marque">Premium, offert en ce moment</span>' : "") + "</div>" +
      '<div class="pv-stage pv-copie"><div class="copie-note" role="img" aria-label="Exemple de note : 13 sur 20"><svg class="copie-rond" viewBox="0 0 200 130" aria-hidden="true"><path d="M150 17C104 3 41 12 19 47c-19 32 12 66 71 70 56 4 96-22 95-57C184 28 140 9 92 12"/></svg><b>13</b><small>/20</small></div><ol>' +
      copie.map(([consigne, q, r, pts, juste], i) => '<li style="--i:' + i + '"><div><span>' + consigne + ' :</span> ' + rich(q) + '</div><p class="' + (juste ? "non" : "ok") + '">' + (juste ? CROIX : COCHE) + "<span>" + rich(r) + "</span>" + (juste ? '<b>' + rich(juste) + "</b>" : "") + "<i>" + pts + "</i></p></li>").join("") + "</ol></div></article>";
  }

  /* Le jeu : l'image mène au jeu pour un abonné, à l'explication pour les autres (acces.js). */
  const derive = () => '<article class="pv-card pv-reveal pv-large pv-derive"><div>' + head(icon("derive"), "LE JEU", "DÉRIVE : les maths se pilotent", "Tu surfes la courbe d’une fonction, tu voles sur des vecteurs, tu traverses la 4e dimension. Chaque geste est une idée de maths.") +
    '<ul class="pv-coches">' + ["165 niveaux en 3D, de la 3ème à la prépa spé", "Une jauge de vie, et les bonnes réponses expliquées", "Sur ordinateur et sur téléphone, même sans internet"].map(t => "<li>" + icon("coche") + "<span>" + t + "</span></li>").join("") + '</ul></div>' +
    '<button type="button" class="pv-jeu" data-reserve="derive"><img src="assets/derive.jpg?v=1" width="960" height="420" alt="Le jeu : un surfeur glisse sur une dune qui est la courbe d’une fonction" loading="lazy"><span>Jouer</span></button></article>';

  function markup() {
    const { count, picked } = advanced();
    const chat = [["eleve", "Je bloque : la limite de sin(x)/x en 0. J’obtiens 0/0, je fais quoi ?"],
      ["tuteur", "Bien vu, c’est une forme indéterminée. Reconnais-tu un taux d’accroissement ? Écris-le sous la forme (f(x) − f(0)) / (x − 0). Qui est f ?"],
      ["eleve", "f, c’est sinus !"],
      ["tuteur", "Exactement. Et vers quoi tend un taux d’accroissement quand f est dérivable en 0 ?"],
      ["eleve", "Vers f′(0) = cos 0 = 1."],
      ["tuteur", "Bravo, c’est toi qui l’as trouvé ✨"]];
    const proof = [["ok", "Soit x &lt; y."], ["ok", "f est croissante, donc f(x) ≤ f(y)."], ["ok", "g est croissante, donc g(x) ≤ g(y)."],
      ["non", "Donc f(x) g(x) ≤ f(y) g(y)."]];
    return '' +
      '<section class="pv-hero">' +
        '<span class="pv-orb o1"></span><span class="pv-orb o2"></span><span class="pv-orb o3"></span>' +
        '<span class="pv-glyph g1">∑</span><span class="pv-glyph g2">∫</span><span class="pv-glyph g3">π</span><span class="pv-glyph g4">∞</span>' +
        '<span class="pv-badge">✦ Bientôt disponible</span>' +
        '<h1>MathEvo <em>Premium, Coach et Élite</em></h1>' +
        '<p>Un tuteur qui te fait trouver, un plan de travail sur mesure, Fabien à portée de question, des bacs blancs corrigés. Choisis ton niveau d’accompagnement : voici ce que chaque abonnement apporte.</p>' +
      '</section>' +

      plansMarkup() +
      '<h4 class="pv-grand pv-titre">Premium, en exemples</h4>' + controles() + derive() +
      '<article class="pv-card pv-reveal">' + head("✳", "TUTEUR IA", "Il te fait trouver, il ne fait pas à ta place", "Des indices progressifs, au rythme de ton raisonnement.") +
        '<div class="pv-stage pv-chat">' + chat.map(([who, text], i) => '<p class="pv-msg ' + who + '" style="--i:' + i + '">' + text + '</p>').join("") + '</div></article>' +

      '<article class="pv-card pv-reveal">' + head("✓", "MATHEVO PROOF", "Ta démonstration relue ligne par ligne", "La première erreur de raisonnement est repérée et expliquée.") +
        '<div class="pv-stage pv-proof"><p class="pv-claim">« Le produit de deux fonctions croissantes est croissant. »</p>' +
        proof.map(([state, text], i) => '<div class="pv-line ' + state + '" style="--i:' + i + '"><b>L' + (i + 1) + '</b><span>' + text + '</span><i>' + (state === "ok" ? "✓" : "✗") + '</i></div>').join("") +
        '<div class="pv-why" style="--i:4">On ne multiplie des inégalités que si tous les membres sont positifs. Contre-exemple : f(x) = g(x) = x sur [−2 ; −1].</div></div></article>' +

      '<article class="pv-card pv-reveal">' + head("▲", "EXERCICES AVANCÉS", count + " exercices pour viser plus haut", "Avec leurs corrections, de la Terminale à la prépa.") +
        '<div class="pv-stage pv-stack">' + picked.map((e, i) => '<div class="pv-exo" style="--i:' + i + '"><span>' + esc(e.level) + ' · Avancé</span><b data-no-i18n>' + esc(e.title) + '</b><div class="pv-blur" aria-hidden="true"><u></u><u></u><u></u></div><i aria-hidden="true">🔒</i></div>').join("") + '</div></article>' +

      '<article class="pv-card pv-reveal">' + head("▣", "EXAMENS BLANCS", "Un sujet inédit, une note et un plan de progrès", "Barème détaillé et priorités pour la prochaine fois.") +
        '<div class="pv-stage pv-exam"><div class="pv-ring" role="img" aria-label="Exemple de note : 14 sur 20"><span><b>14</b>/20</span></div>' +
        '<div class="pv-bars">' + [["Calcul", 5, 6], ["Raisonnement", 6, 9], ["Rédaction", 3, 5]].map(([name, value, max], i) => '<div class="pv-bar" style="--i:' + i + ';--v:' + Math.round(100 * value / max) + '%"><span>' + name + '</span><em>' + value + ' / ' + max + '</em><u></u></div>').join("") +
        '<p>Priorité : justifier la continuité avant d’appliquer le théorème des valeurs intermédiaires.</p></div></div></article>' +

      '<article class="pv-card pv-reveal">' + head("✎", "COLLES DE PRÉPA", "Entraîne-toi comme à l’oral", "Question de cours, exercice et relance, en temps limité.") +
        '<div class="pv-stage pv-board"><div class="pv-timer">20:00</div>' +
        ['<b>Cours.</b> Énoncer et démontrer le théorème des accroissements finis.', '<b>Exercice.</b> Montrer que pour x &gt; 0 : x / (1 + x) &lt; ln(1 + x) &lt; x.', '<b>Relance.</b> En déduire la limite de (1 + 1/n)ⁿ.'].map((text, i) => '<p style="--i:' + i + '">' + text + '</p>').join("") + '</div></article>' +

      '<article class="pv-card pv-reveal">' + head("◎", "PHOTO ET PDF", "Ta copie ou ton sujet, analysés", "Une photo de ta feuille, et le tuteur la lit avec toi.") +
        '<div class="pv-stage pv-scan"><div class="pv-paper"><u style="--w:78%"></u><u style="--w:64%"></u><u style="--w:86%"></u><u class="bad" style="--w:52%"></u><u style="--w:70%"></u><u style="--w:40%"></u><span class="pv-beam"></span></div>' +
        '<div class="pv-note">⚠ Ligne 4 : le signe change quand on divise par un nombre négatif.</div></div></article>' +

      '<p class="pv-disclaimer">Les écrans ci-dessus sont des exemples illustratifs. Les fonctions d’IA sont en bêta, dépendent de la disponibilité du service et peuvent se tromper.</p>';
  }

  function show() {
    const host = doc.getElementById("premiumRoot");
    if (!host) return;
    if (!built) {
      built = true;
      host.innerHTML = markup();
      root.MathEvoRender?.typeset(host);
      host.addEventListener("click", event => {
        const target = event.target.closest("[data-pv-go]");
        if (target) root.location.hash = target.dataset.pvGo;
      });
    }
    // Chaque carte s'anime quand elle entre à l'écran ; sans animations, tout est affiché d'emblée.
    const cards = [...host.querySelectorAll(".pv-reveal")];
    if (stillness() || !root.IntersectionObserver) { host.classList.add("pv-still"); cards.forEach(card => card.classList.add("in")); return; }
    host.classList.remove("pv-still");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); } }), { threshold: 0, rootMargin: "0px 0px -60px 0px" }); // pas de pourcentage : sur téléphone, les offres sont bien plus hautes que l’écran
    cards.forEach(card => { card.classList.remove("in"); observer.observe(card); });
  }

  // Depuis l'accueil, on arrive directement sur la carte du palier choisi.
  function focus(id) {
    setTimeout(() => { const card = doc.getElementById("pvPlan-" + id); if (card) card.scrollIntoView({ block: "center", behavior: root.MathEvoPrefs?.scrollBehavior?.() || "smooth" }); }, 120);
  }
  root.MathEvoPremiumPreview = Object.freeze({ show, focus });
})(typeof globalThis !== "undefined" ? globalThis : this);
