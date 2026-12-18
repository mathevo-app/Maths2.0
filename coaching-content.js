/* Bacs blancs de MathEvo Coach / Élite : sujets chronométrés, barème et correction détaillée.
   Les textes utilisent la syntaxe $…$ de l'application. Chaque résultat numérique a été recalculé. */
(function (root) {
  "use strict";

  const BACS = [
    {
      id: "terminale-1", level: "Terminale", title: "Bac blanc n°1", subtitle: "Exponentielle, probabilités, suites, géométrie dans l'espace", duration: 240, total: 20,
      consignes: "Calculatrice autorisée. Les quatre exercices sont indépendants. Justifie chaque réponse et encadre tes résultats.",
      exercises: [
        {
          id: "e1", title: "Exercice 1 — Une fonction avec une exponentielle", theme: "Étude de fonction", points: 5,
          intro: "On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (2x + 1)\\,\\mathrm{e}^{-x}$.",
          questions: [
            { id: "1", pts: 1, text: "Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$.", skill: "Limites",
              sol: ["En $-\\infty$ : $2x + 1$ tend vers $-\\infty$ et $\\mathrm{e}^{-x}$ tend vers $+\\infty$, donc par produit $f$ tend vers $-\\infty$.", "En $+\\infty$ : on développe, $f(x) = 2x\\,\\mathrm{e}^{-x} + \\mathrm{e}^{-x}$. Par croissances comparées $x\\,\\mathrm{e}^{-x}$ tend vers $0$, et $\\mathrm{e}^{-x}$ aussi : $\\lim_{x \\to +\\infty} f(x) = 0$.", "Barème : 0,5 par limite correctement justifiée (la forme indéterminée en $+\\infty$ doit être levée)."] },
            { id: "2", pts: 1.5, text: "Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de $f$. Préciser le maximum.", skill: "Dérivation",
              sol: ["$f$ est dérivable sur $\\mathbb{R}$, c'est un produit : $f'(x) = 2\\mathrm{e}^{-x} + (2x + 1) \\times (-\\mathrm{e}^{-x}) = (1 - 2x)\\,\\mathrm{e}^{-x}$.", "Comme $\\mathrm{e}^{-x} > 0$, le signe de $f'$ est celui de $1 - 2x$ : positif pour $x < \\dfrac{1}{2}$, négatif ensuite.", "$f$ est donc croissante sur $\\left]-\\infty\\,;\\,\\dfrac{1}{2}\\right]$ et décroissante sur $\\left[\\dfrac{1}{2}\\,;\\,+\\infty\\right[$. Maximum : $f\\left(\\dfrac{1}{2}\\right) = 2\\mathrm{e}^{-1/2} \\approx 1{,}213$.", "Barème : 0,5 pour la dérivée, 0,5 pour le signe, 0,5 pour le tableau avec les limites et le maximum."] },
            { id: "3", pts: 1.5, text: "Montrer que l'équation $f(x) = 1$ admet exactement deux solutions, dont l'une est $0$. Donner un encadrement d'amplitude $10^{-2}$ de l'autre.", skill: "Valeurs intermédiaires",
              sol: ["$f(0) = 1 \\times \\mathrm{e}^0 = 1$ : $0$ est solution, et $0 < \\dfrac{1}{2}$.", "Sur $\\left]-\\infty\\,;\\,\\dfrac{1}{2}\\right]$, $f$ est continue et strictement croissante, de $-\\infty$ à $1{,}213$. La valeur $1$ est atteinte une seule fois : c'est $x = 0$.", "Sur $\\left[\\dfrac{1}{2}\\,;\\,+\\infty\\right[$, $f$ est continue et strictement décroissante de $1{,}213$ vers $0$. Comme $0 < 1 < 1{,}213$, le théorème des valeurs intermédiaires (corollaire sur la stricte monotonie) donne une unique solution $\\beta$.", "À la calculatrice : $f(1{,}25) \\approx 1{,}0028 > 1$ et $f(1{,}26) \\approx 0{,}9985 < 1$, donc $1{,}25 < \\beta < 1{,}26$.", "Barème : 0,5 pour $x = 0$, 0,5 pour l'existence et l'unicité de $\\beta$ (hypothèses citées), 0,5 pour l'encadrement."] },
            { id: "4", pts: 1, text: "Calculer $f''(x)$ et étudier la convexité de $f$. Que se passe-t-il en $x = \\dfrac{3}{2}$ ?", skill: "Convexité",
              sol: ["$f'(x) = (1 - 2x)\\,\\mathrm{e}^{-x}$ donc $f''(x) = -2\\mathrm{e}^{-x} - (1 - 2x)\\mathrm{e}^{-x} = (2x - 3)\\,\\mathrm{e}^{-x}$.", "Le signe de $f''$ est celui de $2x - 3$ : $f$ est concave sur $\\left]-\\infty\\,;\\,\\dfrac{3}{2}\\right]$ et convexe sur $\\left[\\dfrac{3}{2}\\,;\\,+\\infty\\right[$.", "$f''$ s'annule en changeant de signe en $\\dfrac{3}{2}$ : la courbe admet un point d'inflexion, d'ordonnée $f\\left(\\dfrac{3}{2}\\right) = 4\\mathrm{e}^{-3/2} \\approx 0{,}893$.", "Barème : 0,5 pour $f''$, 0,5 pour la conclusion avec le changement de signe."] }
          ]
        },
        {
          id: "e2", title: "Exercice 2 — Probabilités", theme: "Probabilités", points: 5,
          intro: "Un site marchand constate que $70\\,\\%$ des visiteurs viennent d'un téléphone et $30\\,\\%$ d'un ordinateur. Un visiteur sur téléphone achète dans $4\\,\\%$ des cas, un visiteur sur ordinateur dans $10\\,\\%$ des cas. On note $M$ : « le visiteur est sur mobile » et $A$ : « le visiteur achète ».",
          questions: [
            { id: "1", pts: 1.5, text: "Représenter la situation par un arbre pondéré et calculer $P(A)$.", skill: "Probabilités totales",
              sol: ["Arbre : $P(M) = 0{,}7$, $P(\\overline{M}) = 0{,}3$, $P_M(A) = 0{,}04$, $P_{\\overline{M}}(A) = 0{,}10$.", "$M$ et $\\overline{M}$ forment une partition : $P(A) = P(M \\cap A) + P(\\overline{M} \\cap A) = 0{,}7 \\times 0{,}04 + 0{,}3 \\times 0{,}10 = 0{,}028 + 0{,}030 = 0{,}058$.", "Barème : 0,5 pour l'arbre, 0,5 pour la formule des probabilités totales citée, 0,5 pour le calcul."] },
            { id: "2", pts: 1, text: "Un visiteur a acheté. Quelle est la probabilité qu'il soit sur mobile ? Arrondir à $10^{-3}$.", skill: "Probabilités conditionnelles",
              sol: ["$P_A(M) = \\dfrac{P(M \\cap A)}{P(A)} = \\dfrac{0{,}028}{0{,}058} \\approx 0{,}483$.", "Interprétation : parmi les acheteurs, environ $48\\,\\%$ viennent d'un mobile, alors que les mobiles représentent $70\\,\\%$ du trafic."] },
            { id: "3", pts: 1.5, text: "On observe $50$ visiteurs, supposés indépendants. Soit $X$ le nombre d'acheteurs. Justifier que $X$ suit une loi binomiale, donner $E(X)$ et calculer $P(X = 0)$ à $10^{-3}$ près.", skill: "Loi binomiale",
              sol: ["On répète $50$ épreuves identiques et indépendantes, chacune à deux issues (achat ou non), avec une probabilité de succès constante $p = 0{,}058$ : $X \\sim \\mathcal{B}(50\\,;\\,0{,}058)$.", "$E(X) = 50 \\times 0{,}058 = 2{,}9$ : en moyenne, un peu moins de $3$ achats pour $50$ visiteurs.", "$P(X = 0) = 0{,}942^{50} \\approx 0{,}050$.", "Barème : 0,5 pour les quatre éléments de justification, 0,5 pour $E(X)$, 0,5 pour $P(X = 0)$."] },
            { id: "4", pts: 1, text: "Combien de visiteurs faut-il observer au minimum pour que la probabilité d'avoir au moins un achat soit supérieure ou égale à $0{,}95$ ?", skill: "Seuil avec logarithme",
              sol: ["Pour $n$ visiteurs : $P(X \\geq 1) = 1 - 0{,}942^n \\geq 0{,}95 \\iff 0{,}942^n \\leq 0{,}05$.", "On passe au logarithme ; $\\ln(0{,}942) < 0$, donc l'inégalité change de sens : $n \\geq \\dfrac{\\ln 0{,}05}{\\ln 0{,}942} \\approx 50{,}1$.", "Il faut donc $n \\geq 51$ visiteurs. Vérification : $0{,}942^{50} \\approx 0{,}0504 > 0{,}05$ et $0{,}942^{51} \\approx 0{,}0475 \\leq 0{,}05$."] }
          ]
        },
        {
          id: "e3", title: "Exercice 3 — Suites", theme: "Suites", points: 5,
          intro: "On considère la suite $(u_n)$ définie par $u_0 = 10$ et, pour tout entier $n$, $u_{n+1} = 0{,}5\\,u_n + 3$.",
          questions: [
            { id: "1", pts: 0.5, text: "Calculer $u_1$, $u_2$ et $u_3$.", skill: "Calcul de termes",
              sol: ["$u_1 = 0{,}5 \\times 10 + 3 = 8$ ; $u_2 = 0{,}5 \\times 8 + 3 = 7$ ; $u_3 = 0{,}5 \\times 7 + 3 = 6{,}5$."] },
            { id: "2", pts: 1.5, text: "Démontrer par récurrence que, pour tout $n$, $u_n > 6$.", skill: "Récurrence",
              sol: ["Initialisation : $u_0 = 10 > 6$.", "Hérédité : on suppose $u_n > 6$ pour un entier $n$ fixé. Alors $0{,}5\\,u_n > 3$, donc $u_{n+1} = 0{,}5\\,u_n + 3 > 6$.", "Conclusion : la propriété est vraie au rang $0$ et héréditaire, donc vraie pour tout $n$.", "Barème : 0,5 initialisation, 0,5 hérédité (hypothèse bien utilisée), 0,5 conclusion."] },
            { id: "3", pts: 1, text: "Étudier le sens de variation de $(u_n)$ et en déduire qu'elle converge.", skill: "Monotonie et convergence",
              sol: ["$u_{n+1} - u_n = 0{,}5\\,u_n + 3 - u_n = 3 - 0{,}5\\,u_n = -0{,}5\\,(u_n - 6) < 0$ d'après la question précédente.", "La suite est strictement décroissante et minorée par $6$ : par le théorème de convergence monotone, elle converge."] },
            { id: "4", pts: 1.5, text: "On pose $v_n = u_n - 6$. Montrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et donner la limite de $(u_n)$.", skill: "Suite auxiliaire",
              sol: ["$v_{n+1} = u_{n+1} - 6 = 0{,}5\\,u_n + 3 - 6 = 0{,}5\\,u_n - 3 = 0{,}5\\,(u_n - 6) = 0{,}5\\,v_n$.", "$(v_n)$ est géométrique de raison $0{,}5$ et de premier terme $v_0 = 4$ : $v_n = 4 \\times 0{,}5^n$, donc $u_n = 6 + 4 \\times 0{,}5^n$.", "Comme $-1 < 0{,}5 < 1$, $0{,}5^n$ tend vers $0$ : $\\lim u_n = 6$."] },
            { id: "5", pts: 0.5, text: "Écrire en Python une fonction qui renvoie le plus petit entier $n$ tel que $u_n - 6 < 0{,}001$, et donner sa valeur.", skill: "Python et seuil",
              sol: ["def seuil():\n    n, u = 0, 10\n    while u - 6 >= 0.001:\n        u = 0.5 * u + 3\n        n = n + 1\n    return n", "On résout $4 \\times 0{,}5^n < 0{,}001$ : $n \\geq 12$. Vérification : $4 \\times 0{,}5^{12} \\approx 0{,}00098 < 0{,}001$ et $4 \\times 0{,}5^{11} \\approx 0{,}00195$. La fonction renvoie $12$."] }
          ]
        },
        {
          id: "e4", title: "Exercice 4 — Géométrie dans l'espace", theme: "Géométrie dans l'espace", points: 5,
          intro: "$ABCDEFGH$ est un cube d'arête $1$. On se place dans le repère orthonormé $\\left(A\\,;\\,\\overrightarrow{AB},\\,\\overrightarrow{AD},\\,\\overrightarrow{AE}\\right)$. On a donc $B(1\\,;\\,0\\,;\\,0)$, $C(1\\,;\\,1\\,;\\,0)$, $D(0\\,;\\,1\\,;\\,0)$, $E(0\\,;\\,0\\,;\\,1)$ et $G(1\\,;\\,1\\,;\\,1)$.",
          questions: [
            { id: "1", pts: 1.5, text: "Déterminer une équation cartésienne du plan $(BDG)$.", skill: "Équation de plan",
              sol: ["$\\overrightarrow{BD}(-1\\,;\\,1\\,;\\,0)$ et $\\overrightarrow{BG}(0\\,;\\,1\\,;\\,1)$ ne sont pas colinéaires. On cherche $\\vec{n}(a\\,;\\,b\\,;\\,c)$ orthogonal aux deux : $-a + b = 0$ et $b + c = 0$. Avec $a = 1$ : $\\vec{n}(1\\,;\\,1\\,;\\,-1)$.", "Le plan a donc une équation $x + y - z + d = 0$. Avec $B$ : $1 + d = 0$, donc $d = -1$ : $x + y - z - 1 = 0$.", "Vérification avec $D$ : $0 + 1 - 0 - 1 = 0$ ; avec $G$ : $1 + 1 - 1 - 1 = 0$."] },
            { id: "2", pts: 1.5, text: "Montrer que $(EC)$ est orthogonale au plan $(BDG)$ et déterminer les coordonnées de leur point d'intersection $K$.", skill: "Orthogonalité et intersection",
              sol: ["$\\overrightarrow{EC}(1\\,;\\,1\\,;\\,-1)$ est égal au vecteur normal $\\vec{n}$ : la droite $(EC)$ est orthogonale au plan.", "Représentation paramétrique de $(EC)$ : $x = t$, $y = t$, $z = 1 - t$. On remplace dans l'équation du plan : $t + t - (1 - t) - 1 = 0$, soit $3t = 2$, $t = \\dfrac{2}{3}$.", "D'où $K\\left(\\dfrac{2}{3}\\,;\\,\\dfrac{2}{3}\\,;\\,\\dfrac{1}{3}\\right)$."] },
            { id: "3", pts: 1.5, text: "Calculer la distance $EK$, puis le volume du tétraèdre $EBDG$.", skill: "Distance et volume",
              sol: ["$EK = \\dfrac{2}{3}\\,EC = \\dfrac{2}{3}\\sqrt{3} = \\dfrac{2\\sqrt{3}}{3} \\approx 1{,}155$ : c'est la distance de $E$ au plan $(BDG)$.", "Le triangle $BDG$ est équilatéral de côté $BD = \\sqrt{2}$, donc d'aire $\\dfrac{\\sqrt{3}}{4} \\times 2 = \\dfrac{\\sqrt{3}}{2}$.", "$V = \\dfrac{1}{3} \\times \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{2\\sqrt{3}}{3} = \\dfrac{1}{3}$."] },
            { id: "4", pts: 0.5, text: "Déterminer, au degré près, l'angle entre les droites $(EC)$ et $(AG)$.", skill: "Angles",
              sol: ["$\\overrightarrow{AG}(1\\,;\\,1\\,;\\,1)$ et $\\overrightarrow{EC}(1\\,;\\,1\\,;\\,-1)$ : produit scalaire $1 + 1 - 1 = 1$, normes $\\sqrt{3}$ chacun.", "$\\cos\\theta = \\dfrac{1}{3}$, donc $\\theta \\approx 71^\\circ$ (valeur exacte $70{,}5^\\circ$)."] }
          ]
        }
      ]
    },

    {
      id: "terminale-2", level: "Terminale", title: "Bac blanc n°2", subtitle: "Logarithme et intégrale, jeu de dés, suites, exponentielle", duration: 240, total: 20,
      consignes: "Calculatrice autorisée. Les quatre exercices sont indépendants. Donne les valeurs exactes avant les valeurs approchées.",
      exercises: [
        {
          id: "e1", title: "Exercice 1 — Fonction logarithme et intégrale", theme: "Logarithme et intégrale", points: 5,
          intro: "On considère la fonction $f$ définie sur $]0\\,;\\,+\\infty[$ par $f(x) = \\dfrac{\\ln x}{x^2}$.",
          questions: [
            { id: "1", pts: 1, text: "Déterminer les limites de $f$ en $0$ et en $+\\infty$.", skill: "Limites",
              sol: ["En $0^+$ : $\\ln x$ tend vers $-\\infty$ et $\\dfrac{1}{x^2}$ vers $+\\infty$, donc $f$ tend vers $-\\infty$.", "En $+\\infty$ : $f(x) = \\dfrac{\\ln x}{x} \\times \\dfrac{1}{x}$. Par croissances comparées $\\dfrac{\\ln x}{x} \\to 0$, et $\\dfrac{1}{x} \\to 0$ : $\\lim_{+\\infty} f = 0$."] },
            { id: "2", pts: 1.5, text: "Calculer $f'(x)$ et dresser le tableau de variations de $f$.", skill: "Dérivation",
              sol: ["Quotient : $f'(x) = \\dfrac{\\frac{1}{x} \\times x^2 - \\ln x \\times 2x}{x^4} = \\dfrac{x - 2x\\ln x}{x^4} = \\dfrac{1 - 2\\ln x}{x^3}$.", "$x^3 > 0$ : le signe est celui de $1 - 2\\ln x$, positif si $\\ln x < \\dfrac{1}{2}$, c'est-à-dire $x < \\sqrt{\\mathrm{e}}$.", "$f$ est croissante sur $]0\\,;\\,\\sqrt{\\mathrm{e}}]$ puis décroissante, avec le maximum $f(\\sqrt{\\mathrm{e}}) = \\dfrac{1/2}{\\mathrm{e}} = \\dfrac{1}{2\\mathrm{e}} \\approx 0{,}184$."] },
            { id: "3", pts: 0.5, text: "Résoudre $f(x) = 0$ et en déduire le signe de $f$.", skill: "Signe",
              sol: ["$f(x) = 0 \\iff \\ln x = 0 \\iff x = 1$. Comme $x^2 > 0$, $f$ est négative sur $]0\\,;\\,1[$ et positive sur $]1\\,;\\,+\\infty[$."] },
            { id: "4", pts: 1.5, text: "Calculer $I = \\displaystyle\\int_1^{\\mathrm{e}} f(x)\\,\\mathrm{d}x$ à l'aide d'une intégration par parties.", skill: "Intégration par parties",
              sol: ["On pose $u(x) = \\ln x$, $u'(x) = \\dfrac{1}{x}$ et $v'(x) = \\dfrac{1}{x^2}$, $v(x) = -\\dfrac{1}{x}$ ($u$ et $v$ sont de classe $C^1$ sur $[1\\,;\\,\\mathrm{e}]$).", "$I = \\left[-\\dfrac{\\ln x}{x}\\right]_1^{\\mathrm{e}} + \\displaystyle\\int_1^{\\mathrm{e}} \\dfrac{1}{x^2}\\,\\mathrm{d}x = -\\dfrac{1}{\\mathrm{e}} + \\left[-\\dfrac{1}{x}\\right]_1^{\\mathrm{e}} = -\\dfrac{1}{\\mathrm{e}} - \\dfrac{1}{\\mathrm{e}} + 1$.", "Donc $I = 1 - \\dfrac{2}{\\mathrm{e}} \\approx 0{,}264$.", "Barème : 0,5 pour le choix de $u$ et $v$, 0,5 pour la formule appliquée avec le bon signe, 0,5 pour le résultat."] },
            { id: "5", pts: 0.5, text: "Interpréter $I$ géométriquement. Ce résultat est-il cohérent avec le maximum de $f$ ?", skill: "Interprétation",
              sol: ["$f$ est positive sur $[1\\,;\\,\\mathrm{e}]$ : $I$ est l'aire, en unités d'aire, du domaine entre la courbe, l'axe des abscisses et les droites $x = 1$ et $x = \\mathrm{e}$.", "Contrôle : $f \\leq 0{,}184$ et la largeur est $\\mathrm{e} - 1 \\approx 1{,}72$, donc $I \\leq 0{,}32$. Le résultat $0{,}264$ est cohérent."] }
          ]
        },
        {
          id: "e2", title: "Exercice 2 — Un jeu de dés", theme: "Probabilités", points: 5,
          intro: "On lance deux dés équilibrés à six faces et on note $S$ la somme des deux faces. On gagne $10$ € si $S = 7$, $30$ € si $S = 2$ ou $S = 12$, et rien sinon. Soit $X$ la somme gagnée (avant d'avoir payé la mise).",
          questions: [
            { id: "1", pts: 1, text: "Donner la loi de probabilité de $X$.", skill: "Loi de probabilité",
              sol: ["Il y a $36$ issues équiprobables. $S = 7$ : $6$ issues, donc $P(X = 10) = \\dfrac{6}{36} = \\dfrac{1}{6}$. $S = 2$ ou $12$ : $1 + 1 = 2$ issues, donc $P(X = 30) = \\dfrac{2}{36} = \\dfrac{1}{18}$.", "$P(X = 0) = 1 - \\dfrac{1}{6} - \\dfrac{1}{18} = \\dfrac{14}{18} = \\dfrac{7}{9}$."] },
            { id: "2", pts: 1.5, text: "Calculer $E(X)$. La mise est de $3$ €. Le jeu est-il favorable au joueur ?", skill: "Espérance",
              sol: ["$E(X) = 10 \\times \\dfrac{1}{6} + 30 \\times \\dfrac{1}{18} = \\dfrac{5}{3} + \\dfrac{5}{3} = \\dfrac{10}{3} \\approx 3{,}33$ €.", "Le gain algébrique est $G = X - 3$ : $E(G) = \\dfrac{10}{3} - 3 = \\dfrac{1}{3} \\approx 0{,}33$ €.", "$E(G) > 0$ : en moyenne, le joueur gagne environ $0{,}33$ € par partie, le jeu lui est légèrement favorable."] },
            { id: "3", pts: 1.5, text: "Calculer la variance et l'écart-type de $X$.", skill: "Variance",
              sol: ["$E(X^2) = 100 \\times \\dfrac{1}{6} + 900 \\times \\dfrac{1}{18} = \\dfrac{50}{3} + 50 = \\dfrac{200}{3}$.", "$V(X) = E(X^2) - E(X)^2 = \\dfrac{200}{3} - \\dfrac{100}{9} = \\dfrac{500}{9} \\approx 55{,}6$.", "$\\sigma(X) = \\sqrt{\\dfrac{500}{9}} \\approx 7{,}45$ €."] },
            { id: "4", pts: 1, text: "On joue $10$ parties indépendantes. Quelle est la probabilité de gagner de l'argent (au moins $10$ €) lors d'au moins une partie ? Arrondir à $10^{-3}$.", skill: "Loi binomiale",
              sol: ["Une partie rapporte de l'argent avec la probabilité $\\dfrac{1}{6} + \\dfrac{1}{18} = \\dfrac{2}{9}$. Le nombre $N$ de parties gagnantes suit $\\mathcal{B}\\left(10\\,;\\,\\dfrac{2}{9}\\right)$.", "$P(N \\geq 1) = 1 - P(N = 0) = 1 - \\left(\\dfrac{7}{9}\\right)^{10} \\approx 1 - 0{,}081 = 0{,}919$."] }
          ]
        },
        {
          id: "e3", title: "Exercice 3 — Un plan d'épargne", theme: "Suites", points: 5,
          intro: "On place $5\\,000$ € sur un compte à intérêts annuels de $2\\,\\%$ et on y ajoute $500$ € à la fin de chaque année. On note $C_n$ le capital au bout de $n$ années : $C_0 = 5\\,000$ et $C_{n+1} = 1{,}02\\,C_n + 500$.",
          questions: [
            { id: "1", pts: 0.5, text: "Calculer $C_1$ et $C_2$.", skill: "Calcul de termes",
              sol: ["$C_1 = 1{,}02 \\times 5\\,000 + 500 = 5\\,600$ ; $C_2 = 1{,}02 \\times 5\\,600 + 500 = 6\\,212$."] },
            { id: "2", pts: 1.5, text: "On pose $V_n = C_n + 25\\,000$. Montrer que $(V_n)$ est géométrique.", skill: "Suite auxiliaire",
              sol: ["$V_{n+1} = C_{n+1} + 25\\,000 = 1{,}02\\,C_n + 25\\,500 = 1{,}02\\,(C_n + 25\\,000) = 1{,}02\\,V_n$.", "$(V_n)$ est géométrique de raison $1{,}02$, de premier terme $V_0 = 30\\,000$."] },
            { id: "3", pts: 1, text: "Exprimer $C_n$ en fonction de $n$.", skill: "Forme explicite",
              sol: ["$V_n = 30\\,000 \\times 1{,}02^n$, donc $C_n = 30\\,000 \\times 1{,}02^n - 25\\,000$."] },
            { id: "4", pts: 1.5, text: "Au bout de combien d'années le capital dépasse-t-il $10\\,000$ € ?", skill: "Seuil avec logarithme",
              sol: ["$C_n \\geq 10\\,000 \\iff 1{,}02^n \\geq \\dfrac{35\\,000}{30\\,000} = \\dfrac{7}{6}$.", "$\\ln(1{,}02) > 0$ : $n \\geq \\dfrac{\\ln(7/6)}{\\ln 1{,}02} \\approx 7{,}78$. Donc $n = 8$.", "Vérification : $C_7 \\approx 9\\,460{,}57$ et $C_8 \\approx 10\\,149{,}78$."] },
            { id: "5", pts: 0.5, text: "Au bout de $8$ ans, quelle part du capital vient des intérêts ?", skill: "Interprétation",
              sol: ["Versements : $5\\,000 + 8 \\times 500 = 9\\,000$ €. Capital : $10\\,149{,}78$ €. Les intérêts représentent environ $1\\,149{,}78$ €."] }
          ]
        },
        {
          id: "e4", title: "Exercice 4 — Une fonction avec logarithme et exponentielle", theme: "Exponentielle et logarithme", points: 5,
          intro: "On considère la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = \\ln\\left(1 + \\mathrm{e}^x\\right)$.",
          questions: [
            { id: "1", pts: 1, text: "Justifier que $g$ est définie sur $\\mathbb{R}$, calculer $g'(x)$ et en déduire le sens de variation de $g$.", skill: "Dérivation",
              sol: ["$1 + \\mathrm{e}^x > 0$ pour tout réel $x$, donc $g$ est définie sur $\\mathbb{R}$.", "$g'(x) = \\dfrac{\\mathrm{e}^x}{1 + \\mathrm{e}^x} > 0$ : $g$ est strictement croissante sur $\\mathbb{R}$. De plus $0 < g'(x) < 1$."] },
            { id: "2", pts: 1.5, text: "Déterminer les limites de $g$ en $-\\infty$ et en $+\\infty$.", skill: "Limites",
              sol: ["En $-\\infty$ : $\\mathrm{e}^x \\to 0$, donc $1 + \\mathrm{e}^x \\to 1$ et $g(x) \\to \\ln 1 = 0$.", "En $+\\infty$ : $\\mathrm{e}^x \\to +\\infty$ donc $g(x) \\to +\\infty$ par composition."] },
            { id: "3", pts: 1, text: "Montrer que la droite $d : y = x$ est asymptote à la courbe en $+\\infty$ et préciser la position relative.", skill: "Asymptote oblique",
              sol: ["$g(x) - x = \\ln(1 + \\mathrm{e}^x) - \\ln(\\mathrm{e}^x) = \\ln\\dfrac{1 + \\mathrm{e}^x}{\\mathrm{e}^x} = \\ln\\left(1 + \\mathrm{e}^{-x}\\right)$.", "Quand $x \\to +\\infty$, $\\mathrm{e}^{-x} \\to 0$ donc $g(x) - x \\to 0$ : $d$ est asymptote.", "$1 + \\mathrm{e}^{-x} > 1$ donc $g(x) - x > 0$ : la courbe est au-dessus de $d$."] },
            { id: "4", pts: 0.75, text: "Déterminer l'équation de la tangente à la courbe en $x = 0$.", skill: "Tangente",
              sol: ["$g(0) = \\ln 2$ et $g'(0) = \\dfrac{1}{2}$, donc $y = \\dfrac{1}{2}\\,x + \\ln 2$."] },
            { id: "5", pts: 0.75, text: "Résoudre $g(x) = 1$.", skill: "Équation",
              sol: ["$\\ln(1 + \\mathrm{e}^x) = 1 \\iff 1 + \\mathrm{e}^x = \\mathrm{e} \\iff \\mathrm{e}^x = \\mathrm{e} - 1 \\iff x = \\ln(\\mathrm{e} - 1) \\approx 0{,}541$.", "C'est l'unique solution car $g$ est strictement monotone."] }
          ]
        }
      ]
    },

    {
      id: "premiere-1", level: "Première", title: "Bac blanc Première n°1", subtitle: "Second degré, dérivation, dépistage, suites", duration: 120, total: 20,
      consignes: "Calculatrice autorisée. Les quatre exercices sont indépendants. Soigne la rédaction des justifications.",
      exercises: [
        {
          id: "e1", title: "Exercice 1 — L'arche d'un pont", theme: "Second degré", points: 5,
          intro: "La hauteur, en mètres, d'une arche de pont au-dessus de l'eau est donnée par $h(x) = -\\dfrac{1}{20}\\,x^2 + x$, où $x$ est la distance horizontale en mètres depuis le pied gauche de l'arche.",
          questions: [
            { id: "1", pts: 1.5, text: "Quelle est la largeur de l'arche ?", skill: "Racines",
              sol: ["La largeur est la distance entre les deux pieds, donc entre les solutions de $h(x) = 0$.", "$-\\dfrac{1}{20}x^2 + x = x\\left(1 - \\dfrac{x}{20}\\right) = 0$ pour $x = 0$ ou $x = 20$. L'arche mesure $20$ m de large."] },
            { id: "2", pts: 1, text: "Quelle est la hauteur maximale ?", skill: "Sommet",
              sol: ["Le coefficient de $x^2$ est négatif : le maximum est au sommet, en $x = -\\dfrac{b}{2a} = \\dfrac{1}{2/20} = 10$.", "$h(10) = -5 + 10 = 5$ : la hauteur maximale est de $5$ m."] },
            { id: "3", pts: 2, text: "Un bateau de $4$ m de haut peut-il passer sous l'arche ? Déterminer l'intervalle des positions où l'arche est à au moins $4$ m.", skill: "Inéquation",
              sol: ["On résout $h(x) \\geq 4$, soit $-\\dfrac{1}{20}x^2 + x - 4 \\geq 0$. En multipliant par $-20$ (le sens change) : $x^2 - 20x + 80 \\leq 0$.", "$\\Delta = 400 - 320 = 80$, $\\sqrt{80} = 4\\sqrt{5}$. Racines : $x = 10 \\pm 2\\sqrt{5}$, soit environ $5{,}53$ et $14{,}47$.", "Le trinôme $x^2 - 20x + 80$ est négatif entre ses racines : l'arche est à plus de $4$ m sur $\\left[10 - 2\\sqrt{5}\\,;\\,10 + 2\\sqrt{5}\\right]$."] },
            { id: "4", pts: 0.5, text: "Quelle largeur maximale peut avoir ce bateau ?", skill: "Conclusion",
              sol: ["La largeur disponible à $4$ m de haut est $4\\sqrt{5} \\approx 8{,}94$ m : un bateau de $4$ m de haut et de moins de $8{,}9$ m de large peut passer, en étant centré."] }
          ]
        },
        {
          id: "e2", title: "Exercice 2 — Dérivation", theme: "Dérivation", points: 5,
          intro: "On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^3 - 6x^2 + 9x + 1$.",
          questions: [
            { id: "1", pts: 1.5, text: "Calculer $f'(x)$, la factoriser et dresser le tableau de variations de $f$.", skill: "Variations",
              sol: ["$f'(x) = 3x^2 - 12x + 9 = 3\\left(x^2 - 4x + 3\\right)$. Le trinôme a pour discriminant $16 - 12 = 4$ et pour racines $1$ et $3$ : $f'(x) = 3(x - 1)(x - 3)$.", "$f'$ est positive sur $]-\\infty\\,;\\,1]$ et sur $[3\\,;\\,+\\infty[$, négative entre $1$ et $3$.", "$f$ croît jusqu'en $1$ ($f(1) = 5$, maximum local), décroît jusqu'en $3$ ($f(3) = 1$, minimum local), puis croît."] },
            { id: "2", pts: 1, text: "Déterminer l'équation de la tangente à la courbe au point d'abscisse $0$.", skill: "Tangente",
              sol: ["$f(0) = 1$ et $f'(0) = 9$. La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = 9x + 1$."] },
            { id: "3", pts: 1.5, text: "Existe-t-il des points de la courbe où la tangente a pour coefficient directeur $-3$ ? Si oui, lesquels ?", skill: "Équation f'(x)=k",
              sol: ["On résout $f'(x) = -3$ : $3x^2 - 12x + 9 = -3$, donc $3x^2 - 12x + 12 = 0$, soit $3(x - 2)^2 = 0$.", "Il y a un seul point, d'abscisse $2$ (racine double), d'ordonnée $f(2) = 8 - 24 + 18 + 1 = 3$. La tangente y a pour équation $y = -3(x - 2) + 3 = -3x + 9$."] },
            { id: "4", pts: 1, text: "Discuter, selon la valeur du réel $k$, le nombre de solutions de $f(x) = k$.", skill: "Nombre de solutions",
              sol: ["Le maximum local est $5$ et le minimum local est $1$. Sur chaque intervalle de monotonie, $f$ est continue et strictement monotone.", "Si $k < 1$ ou $k > 5$ : une solution. Si $k = 1$ ou $k = 5$ : deux solutions. Si $1 < k < 5$ : trois solutions."] }
          ]
        },
        {
          id: "e3", title: "Exercice 3 — Un test de dépistage", theme: "Probabilités conditionnelles", points: 5,
          intro: "Une maladie touche $2\\,\\%$ d'une population. Un test est positif pour $95\\,\\%$ des malades, et pour $10\\,\\%$ des personnes non malades. On note $M$ : « la personne est malade » et $T$ : « le test est positif ».",
          questions: [
            { id: "1", pts: 1.5, text: "Représenter la situation par un arbre pondéré et calculer $P(T)$.", skill: "Probabilités totales",
              sol: ["$P(M) = 0{,}02$, $P_M(T) = 0{,}95$, $P_{\\overline{M}}(T) = 0{,}10$.", "$P(T) = 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}10 = 0{,}019 + 0{,}098 = 0{,}117$."] },
            { id: "2", pts: 1.5, text: "Le test est positif : quelle est la probabilité que la personne soit malade ?", skill: "Probabilités conditionnelles",
              sol: ["$P_T(M) = \\dfrac{P(M \\cap T)}{P(T)} = \\dfrac{0{,}019}{0{,}117} \\approx 0{,}162$."] },
            { id: "3", pts: 1, text: "Le test est négatif : quelle est la probabilité que la personne ne soit pas malade ?", skill: "Probabilités conditionnelles",
              sol: ["$P(\\overline{T}) = 1 - 0{,}117 = 0{,}883$ et $P(\\overline{M} \\cap \\overline{T}) = 0{,}98 \\times 0{,}90 = 0{,}882$.", "$P_{\\overline{T}}(\\overline{M}) = \\dfrac{0{,}882}{0{,}883} \\approx 0{,}999$."] },
            { id: "4", pts: 1, text: "Commenter ces deux résultats.", skill: "Interprétation",
              sol: ["Un test négatif est presque certain ($99{,}9\\,\\%$), mais un test positif ne signifie « malade » que dans $16\\,\\%$ des cas. La raison : la maladie est rare ($2\\,\\%$), donc les faux positifs ($0{,}098$) sont bien plus nombreux que les vrais positifs ($0{,}019$).", "Un test positif doit donc être confirmé par un second examen."] }
          ]
        },
        {
          id: "e4", title: "Exercice 4 — Suites arithmétiques et géométriques", theme: "Suites", points: 5,
          intro: "La suite $(a_n)$ est arithmétique de premier terme $a_0 = 20$ et de raison $3$. La suite $(b_n)$ est géométrique de premier terme $b_0 = 500$ et de raison $1{,}04$.",
          questions: [
            { id: "1", pts: 1, text: "Exprimer $a_n$ en fonction de $n$ et calculer $a_{10}$.", skill: "Suite arithmétique",
              sol: ["$a_n = 20 + 3n$, donc $a_{10} = 50$."] },
            { id: "2", pts: 1.5, text: "Calculer la somme $S = a_0 + a_1 + \\dots + a_{10}$.", skill: "Somme arithmétique",
              sol: ["La somme de $11$ termes d'une suite arithmétique vaut $11 \\times \\dfrac{a_0 + a_{10}}{2} = 11 \\times \\dfrac{20 + 50}{2} = 385$."] },
            { id: "3", pts: 1.5, text: "Exprimer $b_n$ en fonction de $n$ et calculer $b_5$ à $10^{-2}$ près.", skill: "Suite géométrique",
              sol: ["$b_n = 500 \\times 1{,}04^n$, donc $b_5 = 500 \\times 1{,}04^5 \\approx 608{,}33$."] },
            { id: "4", pts: 1, text: "À partir de quel rang a-t-on $b_n > 1\\,000$ ?", skill: "Seuil",
              sol: ["$500 \\times 1{,}04^n > 1\\,000 \\iff 1{,}04^n > 2$. À la calculatrice, $1{,}04^{17} \\approx 1{,}948$ et $1{,}04^{18} \\approx 2{,}026$.", "Le plus petit rang est donc $n = 18$ (en Terminale : $n > \\dfrac{\\ln 2}{\\ln 1{,}04} \\approx 17{,}67$)."] }
          ]
        }
      ]
    }
  ];

  const byId = id => BACS.find(b => b.id === id);
  root.MathEvoCoachContent = Object.freeze({ bacs: BACS, byId });
  if (typeof module !== "undefined" && module.exports) module.exports = root.MathEvoCoachContent;
})(typeof globalThis !== "undefined" ? globalThis : this);
