/* Sujets blancs MathEvo : épreuves complètes, originales, avec chronomètre, corrigé et barème question par question.
   L'élève s'évalue et obtient une note sur 20. Aucun compte, aucune IA. Résultats recontrôlés par tests/sujets.test.cjs. */
(function (root) {
"use strict";
const R = String.raw;
/* Une question : [énoncé, points, corrigé]. « ¶ » passe à la ligne. */
const SUJETS = [
  { id: "brevet-1", niveaux: ["3ème"], titre: "Brevet blanc", duree: 120, consigne: "Partie 1 : 20 minutes sans calculatrice. Partie 2 : 1 h 40 avec calculatrice. Deux points récompensent la clarté de la rédaction.", parties: [
    { titre: "Partie 1 · Automatismes", points: 6, questions: [
      [R`Calculer $\dfrac34+\dfrac16$.`, .75, R`$\dfrac9{12}+\dfrac2{12}=\dfrac{11}{12}$.`],
      [R`Développer et réduire $3(2x-5)+x$.`, .75, R`$6x-15+x=7x-15$.`],
      [R`Convertir $2{,}5$ heures en minutes.`, .75, R`$2{,}5\times60=150$ minutes.`],
      [R`Donner l’écriture scientifique de $0{,}000\,47$.`, .75, R`$4{,}7\times10^{-4}$.`],
      [R`Un article à $80$ € baisse de $15\,\%$. Quel est son nouveau prix ?`, .75, R`$80\times0{,}85=68$ €.`],
      [R`Soit $f(x)=-2x+7$. Quelle est l’image de $-3$ ?`, .75, R`$f(-3)=6+7=13$.`],
      [R`Quelle est la médiane de la série $8\,;\,12\,;\,9\,;\,15\,;\,11$ ?`, .75, R`Série rangée : $8\,;\,9\,;\,11\,;\,12\,;\,15$. La médiane est $11$.`],
      [R`Factoriser $x^2-36$.`, .75, R`$x^2-6^2=(x-6)(x+6)$.`]] },
    { titre: "Exercice 1 · Géométrie", points: 4, intro: R`$ABC$ est un triangle rectangle en $A$ avec $AB=4{,}5$ m et $AC=6$ m. $M$ est le point de $[AB]$ tel que $AM=1{,}5$ m. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.`, questions: [
      [R`Calculer $BC$.`, 1, R`$ABC$ est rectangle en $A$ : $BC^2=4{,}5^2+6^2=20{,}25+36=56{,}25$, donc $BC=7{,}5$ m.`],
      [R`Calculer la mesure de l’angle $\widehat{ABC}$, arrondie au degré.`, 1, R`$\tan\widehat{ABC}=\dfrac{AC}{AB}=\dfrac6{4{,}5}$, donc $\widehat{ABC}\approx53^\circ$.`],
      [R`Calculer $AN$ et $MN$.`, 1.5, R`$(MN)\parallel(BC)$ : d’après le théorème de Thalès, $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}=\dfrac13$. Donc $AN=2$ m et $MN=2{,}5$ m.`],
      [R`Calculer l’aire du quadrilatère $BMNC$.`, .5, R`Aire de $ABC$ : $\dfrac{4{,}5\times6}2=13{,}5$ m$^2$. Aire de $AMN$ : $\dfrac{1{,}5\times2}2=1{,}5$ m$^2$. L’aire cherchée est $12$ m$^2$.`]] },
    { titre: "Exercice 2 · Les bonbons", points: 3, intro: R`Un confiseur a $42$ bonbons à la menthe et $70$ bonbons au citron.`, questions: [
      [R`Il veut faire le plus grand nombre possible de sachets identiques en utilisant tous les bonbons. Combien de sachets, et avec quel contenu ?`, 1.5, R`$42=2\times3\times7$ et $70=2\times5\times7$ : le plus grand diviseur commun est $14$. Il fait $14$ sachets de $3$ bonbons à la menthe et $5$ au citron.`],
      [R`On mélange tous les bonbons et on en prend un au hasard. Quelle est la probabilité qu’il soit à la menthe ? (fraction irréductible)`, .75, R`$\dfrac{42}{112}=\dfrac38$.`],
      [R`Combien faut-il ajouter de bonbons à la menthe pour que cette probabilité soit $\dfrac12$ ?`, .75, R`Il faut autant de bonbons à la menthe qu’au citron : $70-42=28$ bonbons.`]] },
    { titre: "Exercice 3 · Louer une voiture", points: 3, intro: R`Tarif A : $0{,}40$ € par kilomètre. Tarif B : $30$ € plus $0{,}25$ € par kilomètre.`, questions: [
      [R`Calculer le prix de chaque tarif pour $300$ km.`, 1, R`A : $300\times0{,}40=120$ €. B : $30+300\times0{,}25=105$ €.`],
      [R`Exprimer les prix $f(x)$ (tarif A) et $g(x)$ (tarif B) pour $x$ kilomètres. L’une des fonctions est-elle linéaire ?`, 1, R`$f(x)=0{,}40x$, linéaire, et $g(x)=0{,}25x+30$, affine mais non linéaire.`],
      [R`Pour quelle distance les deux tarifs sont-ils égaux ?`, 1, R`$0{,}40x=0{,}25x+30$ donne $0{,}15x=30$, donc $x=200$ km (le prix est alors $80$ €).`]] },
    { titre: "Exercice 4 · Un programme de calcul", points: 2, intro: "Choisir un nombre ; calculer son carré ; ajouter le triple du nombre de départ ; ajouter 2.", questions: [
      [R`Quel résultat obtient-on avec $4$ ?`, .5, R`$16+12+2=30$.`],
      [R`En notant $x$ le nombre choisi, montrer que le résultat est $(x+1)(x+2)$.`, .75, R`Le programme donne $x^2+3x+2$, et $(x+1)(x+2)=x^2+2x+x+2=x^2+3x+2$.`],
      [R`Quels nombres faut-il choisir pour obtenir $0$ ?`, .75, R`Un produit est nul si l’un des facteurs est nul : $x=-1$ ou $x=-2$.`]] },
    { titre: "Rédaction", points: 2, questions: [["Tes réponses de la partie 2 sont-elles rédigées avec des phrases, des unités et les théorèmes cités ?", 2, "Compte 2 points si chaque résultat est justifié et accompagné d’une phrase de conclusion, 1 point si c’est le cas la plupart du temps."]] }
  ] },

  { id: "seconde-1", niveaux: ["Seconde"], titre: "Contrôle commun de Seconde", duree: 120, consigne: "Calculatrice autorisée. Les quatre exercices sont indépendants.", parties: [
    { titre: "Exercice 1 · Calcul", points: 5, questions: [
      [R`Développer et réduire $(3x-2)(x+4)$.`, 1, R`$3x^2+12x-2x-8=3x^2+10x-8$.`],
      [R`Factoriser $4x^2-25$.`, 1, R`$(2x)^2-5^2=(2x-5)(2x+5)$.`],
      [R`Résoudre $(2x-1)(x+3)=0$.`, 1, R`$x=\dfrac12$ ou $x=-3$.`],
      [R`Résoudre $5-2x\geqslant1$ et donner l’ensemble des solutions.`, 1, R`$-2x\geqslant-4$. On divise par $-2<0$ : $x\leqslant2$. L’ensemble des solutions est $]-\infty\,;\,2]$.`],
      [R`Simplifier $\sqrt{50}-\sqrt{18}$.`, 1, R`$5\sqrt2-3\sqrt2=2\sqrt2$.`]] },
    { titre: "Exercice 2 · Géométrie repérée", points: 5, intro: R`Dans un repère orthonormé, $A(1\,;\,2)$, $B(5\,;\,4)$ et $C(3\,;\,-2)$.`, questions: [
      [R`Calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$.`, 1, R`$\overrightarrow{AB}(4\,;\,2)$ et $\overrightarrow{AC}(2\,;\,-4)$.`],
      [R`Montrer que $ABC$ est rectangle et isocèle.`, 1.5, R`$AB=\sqrt{20}$, $AC=\sqrt{20}$ et $BC=\sqrt{4+36}=\sqrt{40}$. $AB=AC$ et $AB^2+AC^2=40=BC^2$ : d’après la réciproque de Pythagore, il est rectangle en $A$, et isocèle.`],
      [R`Calculer les coordonnées du milieu $K$ de $[BC]$.`, 1, R`$K(4\,;\,1)$.`],
      [R`Déterminer $D$ tel que $ABDC$ soit un parallélogramme. Quelle est sa nature exacte ?`, 1.5, R`$K$ est aussi le milieu de $[AD]$ : $D(7\,;\,0)$. Ce parallélogramme a un angle droit en $A$ et deux côtés consécutifs égaux : c’est un carré.`]] },
    { titre: "Exercice 3 · Étude d’une fonction", points: 5, intro: R`Soit $f(x)=x^2-4x+3$ définie sur $\mathbb R$.`, questions: [
      [R`Calculer $f(0)$ et $f(-1)$.`, 1, R`$f(0)=3$ et $f(-1)=1+4+3=8$.`],
      [R`Montrer que $f(x)=(x-2)^2-1$.`, 1, R`$(x-2)^2-1=x^2-4x+4-1=x^2-4x+3$.`],
      [R`En déduire le minimum de $f$ et la valeur en laquelle il est atteint.`, 1, R`$(x-2)^2\geqslant0$, donc $f(x)\geqslant-1$, avec égalité pour $x=2$.`],
      [R`Résoudre $f(x)=0$, puis $f(x)=3$.`, 2, R`$(x-2)^2=1$ donne $x=1$ ou $x=3$. $f(x)=3$ équivaut à $x^2-4x=0$, soit $x(x-4)=0$ : $x=0$ ou $x=4$.`]] },
    { titre: "Exercice 4 · Probabilités et pourcentages", points: 5, intro: R`Un lycée compte $150$ élèves de Seconde, dont $80$ filles. $36$ filles et $30$ garçons suivent la section européenne. On choisit un élève au hasard ; $F$ : « c’est une fille », $E$ : « l’élève est en section européenne ».`, questions: [
      [R`Calculer $P(E)$ et $P(F\cap E)$.`, 1.5, R`$P(E)=\dfrac{66}{150}=0{,}44$ et $P(F\cap E)=\dfrac{36}{150}=0{,}24$.`],
      [R`Calculer $P(F\cup E)$.`, 1, R`$\dfrac{80+66-36}{150}=\dfrac{110}{150}=\dfrac{11}{15}$.`],
      [R`On choisit un élève de la section européenne. Quelle est la probabilité que ce soit une fille ?`, 1, R`$\dfrac{36}{66}=\dfrac6{11}$.`],
      [R`L’année suivante, il y a $180$ élèves de Seconde, puis l’effectif baisse de $10\,\%$. Quel est le taux d’évolution global depuis les $150$ élèves ?`, 1.5, R`$180\times0{,}9=162$ élèves. $\dfrac{162-150}{150}=0{,}08$ : une hausse de $8\,\%$.`]] }
  ] },

  { id: "eam-1", niveaux: ["Première"], titre: "Épreuve anticipée, avec spécialité", duree: 120, consigne: "Calculatrice interdite. La première partie se traite sans justifier ; la seconde demande une rédaction.", parties: [
    { titre: "Partie 1 · Automatismes", points: 6, questions: [
      [R`Calculer $20\,\%$ de $35\,\%$, en pourcentage.`, .5, R`$0{,}2\times0{,}35=0{,}07$, soit $7\,\%$.`],
      [R`Un prix augmente de $25\,\%$, puis baisse de $20\,\%$. Quel est le taux d’évolution global ?`, .5, R`$1{,}25\times0{,}8=1$ : le prix revient à sa valeur de départ, $0\,\%$.`],
      [R`Calculer $\dfrac12\div\dfrac34$.`, .5, R`$\dfrac12\times\dfrac43=\dfrac23$.`],
      [R`Écrire $\dfrac{2^5\times2^{-3}}{2^4}$ sous forme de fraction.`, .5, R`$2^{5-3-4}=2^{-2}=\dfrac14$.`],
      [R`Résoudre $x^2=49$.`, .5, R`$x=7$ ou $x=-7$.`],
      [R`Développer $(2x-3)^2$.`, .5, R`$4x^2-12x+9$.`],
      [R`Donner l’équation réduite de la droite passant par $A(0\,;\,-1)$ et $B(2\,;\,3)$.`, .5, R`Coefficient directeur $\dfrac{3+1}2=2$ : $y=2x-1$.`],
      [R`Résoudre $3x-5<7x+3$.`, .5, R`$-4x<8$, donc $x>-2$.`],
      [R`Écrire $45$ minutes en heures, sous forme décimale.`, .5, R`$0{,}75$ h.`],
      [R`Exprimer $r>0$ en fonction de $V$ et $h$ sachant que $V=\pi r^2h$.`, .5, R`$r=\sqrt{\dfrac V{\pi h}}$.`],
      [R`Un élève a $8$ (coefficient $2$) et $14$ (coefficient $1$). Quelle est sa moyenne ?`, .5, R`$\dfrac{16+14}3=10$.`],
      [R`Pour quelles valeurs de $x$ a-t-on $-3x+6>0$ ?`, .5, R`Pour $x<2$.`]] },
    { titre: "Exercice 1 · Suites", points: 5, intro: R`Un club compte $200$ adhérents en 2026. Chaque année, $90\,\%$ des adhérents renouvellent leur inscription et $30$ nouveaux arrivent. On note $u_n$ le nombre d’adhérents l’année $2026+n$.`, questions: [
      [R`Calculer $u_1$ et justifier que $u_{n+1}=0{,}9u_n+30$.`, 1, R`$u_1=0{,}9\times200+30=210$. Garder $90\,\%$ des adhérents revient à multiplier par $0{,}9$ ; on ajoute ensuite les $30$ nouveaux.`],
      [R`On pose $v_n=u_n-300$. Montrer que $(v_n)$ est géométrique et préciser sa raison et son premier terme.`, 1.5, R`$v_{n+1}=0{,}9u_n+30-300=0{,}9u_n-270=0{,}9(u_n-300)=0{,}9v_n$. La raison est $0{,}9$ et $v_0=-100$.`],
      [R`En déduire $u_n$ en fonction de $n$.`, 1, R`$v_n=-100\times0{,}9^n$, donc $u_n=300-100\times0{,}9^n$.`],
      [R`Montrer que $(u_n)$ est croissante.`, 1, R`$u_{n+1}-u_n=100\times0{,}9^n(1-0{,}9)=10\times0{,}9^n>0$.`],
      [R`Le club peut-il dépasser $300$ adhérents ? Justifier.`, .5, R`Non : $100\times0{,}9^n>0$, donc $u_n<300$ pour tout $n$. Le nombre d’adhérents se rapproche de $300$.`]] },
    { titre: "Exercice 2 · Étude de fonction", points: 5, intro: R`Soit $f(x)=x^3-6x^2+9x+2$ définie sur $[0\,;\,5]$.`, questions: [
      [R`Calculer $f'(x)$ et montrer que $f'(x)=3(x-1)(x-3)$.`, 1, R`$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$.`],
      [R`Dresser le tableau de variations de $f$ sur $[0\,;\,5]$, avec les valeurs aux bornes et aux extremums.`, 1.5, R`$f'$ est positive avant $1$, négative entre $1$ et $3$, positive après. $f$ croît de $f(0)=2$ à $f(1)=6$, décroît jusqu’à $f(3)=2$, puis croît jusqu’à $f(5)=22$.`],
      [R`Déterminer l’équation de la tangente au point d’abscisse $2$.`, 1.5, R`$f(2)=8-24+18+2=4$ et $f'(2)=3\times1\times(-1)=-3$. $y=-3(x-2)+4=-3x+10$.`],
      [R`D’après le tableau, combien l’équation $f(x)=5$ a-t-elle de solutions ?`, 1, R`$5$ est compris entre $2$ et $6$, puis entre $2$ et $22$ : il y a une solution dans chacun des intervalles $[0\,;\,1]$, $[1\,;\,3]$ et $[3\,;\,5]$, soit trois solutions.`]] },
    { titre: "Exercice 3 · Probabilités", points: 4, intro: R`Dans une messagerie, $40\,\%$ des messages sont indésirables. Un filtre bloque $90\,\%$ des messages indésirables, mais aussi $5\,\%$ des messages normaux. On choisit un message au hasard. $S$ : « il est indésirable », $B$ : « il est bloqué ».`, questions: [
      [R`Traduire la situation par un arbre pondéré.`, 1, R`Premières branches : $P(S)=0{,}4$ et $P(\overline S)=0{,}6$. Ensuite $P_S(B)=0{,}9$, $P_S(\overline B)=0{,}1$, $P_{\overline S}(B)=0{,}05$, $P_{\overline S}(\overline B)=0{,}95$.`],
      [R`Montrer que $P(B)=0{,}39$.`, 1, R`$0{,}4\times0{,}9+0{,}6\times0{,}05=0{,}36+0{,}03=0{,}39$.`],
      [R`Un message est bloqué. Quelle est la probabilité qu’il soit indésirable ? (fraction irréductible)`, 1, R`$P_B(S)=\dfrac{0{,}36}{0{,}39}=\dfrac{12}{13}$.`],
      [R`Les événements $S$ et $B$ sont-ils indépendants ?`, 1, R`Non : $P_S(B)=0{,}9\neq P(B)=0{,}39$.`]] }
  ] },

  { id: "bac-1", niveaux: ["Terminale"], titre: "Bac blanc de spécialité", duree: 240, consigne: "Calculatrice autorisée. Les quatre exercices sont indépendants et notés sur 5.", parties: [
    { titre: "Exercice 1 · Contrôle qualité", points: 5, intro: R`Une usine fabrique des pièces dont $4\,\%$ sont défectueuses. Un contrôle automatique rejette $95\,\%$ des pièces défectueuses et $2\,\%$ des pièces conformes. On prend une pièce au hasard. $D$ : « elle est défectueuse », $R$ : « elle est rejetée ».`, questions: [
      [R`Montrer que $P(R)=0{,}0572$.`, 1, R`$0{,}04\times0{,}95+0{,}96\times0{,}02=0{,}038+0{,}0192=0{,}0572$.`],
      [R`Une pièce est rejetée. Quelle est la probabilité qu’elle soit défectueuse ? (au millième)`, 1, R`$P_R(D)=\dfrac{0{,}038}{0{,}0572}\approx0{,}664$ : un tiers environ des pièces rejetées étaient conformes.`],
      [R`On contrôle $20$ pièces choisies de façon indépendante. $X$ est le nombre de pièces rejetées. Donner la loi de $X$ et calculer $P(X\geqslant2)$ (au millième).`, 1.5, R`$20$ épreuves de Bernoulli identiques et indépendantes : $X$ suit $\mathcal B(20\,;\,0{,}0572)$. $P(X\geqslant2)=1-0{,}9428^{20}-20\times0{,}0572\times0{,}9428^{19}\approx0{,}319$.`],
      [R`Combien de pièces faut-il contrôler, au minimum, pour que la probabilité d’en rejeter au moins une dépasse $0{,}99$ ?`, 1.5, R`$1-0{,}9428^n>0{,}99$ équivaut à $0{,}9428^n<0{,}01$, soit $n>\dfrac{\ln0{,}01}{\ln0{,}9428}\approx78{,}2$ (on divise par $\ln0{,}9428<0$). Il faut au moins $79$ pièces.`]] },
    { titre: "Exercice 2 · Suite et logarithme", points: 5, intro: R`On pose $g(x)=x-\ln(1+x)$ sur $[0\,;\,+\infty[$, puis $u_0=1$ et $u_{n+1}=\ln(1+u_n)$ pour tout entier $n$.`, questions: [
      [R`Étudier les variations de $g$ et en déduire que $\ln(1+x)\leqslant x$ pour tout $x\geqslant0$.`, 1.5, R`$g'(x)=1-\dfrac1{1+x}=\dfrac x{1+x}\geqslant0$ : $g$ est croissante et $g(0)=0$, donc $g(x)\geqslant0$, c’est-à-dire $\ln(1+x)\leqslant x$. L’égalité n’a lieu qu’en $0$.`],
      [R`Montrer par récurrence que $u_n\geqslant0$ pour tout $n$.`, 1, R`$u_0=1\geqslant0$. Si $u_n\geqslant0$, alors $1+u_n\geqslant1$ et $u_{n+1}=\ln(1+u_n)\geqslant0$. La propriété est vraie au rang $0$ et héréditaire, donc vraie pour tout $n$.`],
      [R`Montrer que $(u_n)$ est décroissante.`, 1, R`D’après la première question appliquée à $x=u_n\geqslant0$ : $u_{n+1}=\ln(1+u_n)\leqslant u_n$.`],
      [R`En déduire que $(u_n)$ converge et déterminer sa limite.`, 1.5, R`Décroissante et minorée par $0$, elle converge vers $\ell\geqslant0$. La fonction $x\mapsto\ln(1+x)$ est continue sur $[0\,;\,+\infty[$, donc $\ell=\ln(1+\ell)$, soit $g(\ell)=0$ : $\ell=0$.`]] },
    { titre: "Exercice 3 · Géométrie dans l’espace", points: 5, intro: R`Dans un repère orthonormé, $A(1\,;\,0\,;\,2)$, $B(3\,;\,1\,;\,0)$, $C(0\,;\,2\,;\,1)$ et $D(5\,;\,7\,;\,4)$.`, questions: [
      [R`Montrer que $\vec n(3\,;\,4\,;\,5)$ est normal au plan $(ABC)$ et en donner une équation.`, 1.5, R`$\overrightarrow{AB}(2\,;\,1\,;\,-2)$ et $\overrightarrow{AC}(-1\,;\,2\,;\,-1)$ ne sont pas colinéaires, et $\vec n\cdot\overrightarrow{AB}=6+4-10=0$, $\vec n\cdot\overrightarrow{AC}=-3+8-5=0$. Équation : $3x+4y+5z-13=0$ (avec $A$ : $3+10=13$).`],
      [R`Déterminer les coordonnées du projeté orthogonal $H$ de $D$ sur $(ABC)$.`, 1.5, R`La perpendiculaire est $(5+3t\,;\,7+4t\,;\,4+5t)$. Dans l’équation : $15+28+20-13+50t=0$, donc $t=-1$ et $H(2\,;\,3\,;\,-1)$.`],
      [R`En déduire la distance de $D$ au plan $(ABC)$.`, .5, R`$DH=\sqrt{9+16+25}=5\sqrt2$.`],
      [R`On admet que l’aire du triangle $ABC$ est $\dfrac{5\sqrt2}2$. Vérifier cette valeur en calculant $AB$, $AC$ et $\cos\widehat{BAC}$, puis calculer le volume du tétraèdre $ABCD$.`, 1.5, R`$AB=3$, $AC=\sqrt6$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}=2$, donc $\cos\widehat{BAC}=\dfrac2{3\sqrt6}$. Aire : $\dfrac12\sqrt{AB^2AC^2-(\overrightarrow{AB}\cdot\overrightarrow{AC})^2}=\dfrac12\sqrt{54-4}=\dfrac{5\sqrt2}2$. Volume : $\dfrac13\times\dfrac{5\sqrt2}2\times5\sqrt2=\dfrac{25}3$.`]] },
    { titre: "Exercice 4 · Étude de fonction et intégrale", points: 5, intro: R`Soit $f(x)=(x+2)e^{-x}$ définie sur $\mathbb R$.`, questions: [
      [R`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, 1, R`En $-\infty$ : $x+2\to-\infty$ et $e^{-x}\to+\infty$, donc $f\to-\infty$. En $+\infty$ : $f(x)=\dfrac x{e^x}+2e^{-x}\to0$ par croissances comparées. L’axe des abscisses est asymptote.`],
      [R`Calculer $f'(x)$ et dresser le tableau de variations de $f$.`, 1.25, R`$f'(x)=e^{-x}-(x+2)e^{-x}=-(x+1)e^{-x}$ : $f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,+\infty[$, avec un maximum $f(-1)=e$.`],
      [R`Étudier la convexité de $f$ et préciser son point d’inflexion.`, 1, R`$f''(x)=-e^{-x}+(x+1)e^{-x}=xe^{-x}$ : $f$ est concave sur $]-\infty\,;\,0]$, convexe sur $[0\,;\,+\infty[$. Le point d’inflexion est $(0\,;\,2)$.`],
      [R`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, 1.25, R`Par parties : $\left[-(x+2)e^{-x}\right]_0^1+\displaystyle\int_0^1e^{-x}\,dx=-3e^{-1}+2+1-e^{-1}=3-\dfrac4e$.`],
      [R`Vérifier que $f$ est solution de $y'+y=e^{-x}$.`, .5, R`$f'(x)+f(x)=\big(-(x+1)+(x+2)\big)e^{-x}=e^{-x}$.`]] }
  ] },

  { id: "l1-algebre-1", niveaux: ["L1", "Sup"], titre: "Partiel d’algèbre linéaire", duree: 120, consigne: "Sans calculatrice ni document. Énoncer les théorèmes utilisés.", parties: [
    { titre: "Exercice 1 · Questions de cours et applications", points: 5, questions: [
      [R`Donner la définition d’une famille libre. La famille $\big((1,2,0),(0,1,1),(1,0,1)\big)$ est-elle libre dans $\mathbb R^3$ ?`, 2, R`$(u_1,\dots,u_p)$ est libre si $\sum\lambda_iu_i=0$ entraîne que tous les $\lambda_i$ sont nuls. Ici, $\det\begin{pmatrix}1&2&0\\0&1&1\\1&0&1\end{pmatrix}=1\times1-2\times(0-1)=3\neq0$ : la famille est libre.`],
      [R`Énoncer le théorème du rang. Soit $f:\mathbb R^5\to\mathbb R^3$ linéaire et surjective : quelle est la dimension de $\ker f$ ?`, 1.5, R`Si $E$ est de dimension finie et $f:E\to F$ linéaire, $\dim E=\dim\ker f+\operatorname{rg}f$. Ici $\operatorname{rg}f=3$, donc $\dim\ker f=2$.`],
      [R`Montrer que $F=\{P\in\mathbb R_3[X]:P(1)=0\}$ est un sous-espace vectoriel et donner sa dimension.`, 1.5, R`$P\mapsto P(1)$ est une forme linéaire non nulle, et $F$ est son noyau : c’est un hyperplan de $\mathbb R_3[X]$, de dimension $4-1=3$. Une base est $(X-1,\,X^2-1,\,X^3-1)$.`]] },
    { titre: "Exercice 2 · Réduction", points: 6, intro: R`Soit $A=\begin{pmatrix}2&0&1\\1&1&1\\0&0&1\end{pmatrix}$.`, questions: [
      [R`Calculer $\det A$. La matrice $A$ est-elle inversible ?`, 1, R`En développant selon la dernière ligne : $\det A=1\times(2\times1-0\times1)=2\neq0$ : $A$ est inversible.`],
      [R`Déterminer les valeurs propres de $A$.`, 1, R`$\det(A-\lambda I)=(1-\lambda)\big[(2-\lambda)(1-\lambda)\big]$ : les valeurs propres sont $1$ (double) et $2$.`],
      [R`Déterminer les sous-espaces propres. $A$ est-elle diagonalisable ?`, 2, R`$A-I=\begin{pmatrix}1&0&1\\1&0&1\\0&0&0\end{pmatrix}$ : $E_1$ a pour équation $x+z=0$, de base $\big((0,1,0),(1,0,-1)\big)$. $E_2$ : $z=0$ et $x=y$, de base $(1,1,0)$. Les dimensions s’ajoutent en $2+1=3$ : $A$ est diagonalisable.`],
      [R`Montrer que $N=A-I$ vérifie $N^2=N$, puis que $A^n=I+(2^n-1)N$ pour tout $n\in\mathbb N$.`, 1.5, R`$N^2=N$ par calcul direct, donc $N^k=N$ pour $k\geqslant1$. $I$ et $N$ commutent : $A^n=(I+N)^n=I+\displaystyle\sum_{k=1}^n\dbinom nkN=I+(2^n-1)N$.`],
      [R`Cette formule est-elle vraie pour $n=-1$ ?`, .5, R`$(I+N)\left(I-\frac12N\right)=I+N-\frac12N-\frac12N=I$, donc $A^{-1}=I-\dfrac12N$ : c’est bien la formule avec $2^{-1}-1=-\dfrac12$.`]] },
    { titre: "Exercice 3 · Un endomorphisme de polynômes", points: 5, intro: R`Sur $E=\mathbb R_2[X]$, on définit $\varphi(P)=P(X+1)-P(X)$.`, questions: [
      [R`Montrer que $\varphi$ est un endomorphisme de $E$ et donner sa matrice dans la base $(1,X,X^2)$.`, 1.5, R`$\varphi$ est linéaire et $\deg\varphi(P)\leqslant2$. $\varphi(1)=0$, $\varphi(X)=1$, $\varphi(X^2)=2X+1$ : la matrice est $\begin{pmatrix}0&1&1\\0&0&2\\0&0&0\end{pmatrix}$.`],
      [R`Déterminer $\ker\varphi$ et $\operatorname{Im}\varphi$.`, 1.5, R`Le rang est $2$ : $\operatorname{Im}\varphi=\operatorname{Vect}(1,2X+1)=\mathbb R_1[X]$. Le noyau est de dimension $1$ et contient les constantes : $\ker\varphi=\mathbb R_0[X]$.`],
      [R`Montrer que $\varphi^3=0$. $\varphi$ est-il diagonalisable ?`, 1, R`$\varphi$ abaisse le degré d’au moins $1$ : après trois applications, tout polynôme de degré au plus $2$ devient nul. Sa seule valeur propre est $0$ ; s’il était diagonalisable, il serait nul, ce qui est faux.`],
      [R`Résoudre $\varphi(P)=2X+3$.`, 1, R`$\varphi(aX^2+bX+c)=2aX+a+b$ : $a=1$ et $b=2$. Les solutions sont $X^2+2X+c$, avec $c\in\mathbb R$.`]] },
    { titre: "Exercice 4 · Système avec paramètre", points: 4, intro: R`Pour $a\in\mathbb R$, on considère le système $(S_a):\begin{cases}x+y+z=1\\x+2y+az=2\\x+4y+a^2z=4\end{cases}$`, questions: [
      [R`Pour quelles valeurs de $a$ le système admet-il une unique solution ? La donner.`, 2, R`Le déterminant est un déterminant de Vandermonde : $(2-1)(a-1)(a-2)$. Si $a\neq1$ et $a\neq2$, la solution est unique ; $(0,1,0)$ convient, c’est donc elle.`],
      [R`Résoudre $(S_1)$ et $(S_2)$.`, 2, R`Pour $a=1$ : $x+z=0$ et $y=1$, donc les solutions sont $(t,1,-t)$. Pour $a=2$ : $x=0$ et $y+z=1$, donc $(0,1-t,t)$, avec $t\in\mathbb R$.`]] }
  ] },

  { id: "l1-analyse-1", niveaux: ["L1", "Sup"], titre: "Partiel d’analyse", duree: 120, consigne: "Sans calculatrice ni document. Vérifier les hypothèses des théorèmes utilisés.", parties: [
    { titre: "Exercice 1 · Limites", points: 5, questions: [
      [R`Écrire avec des quantificateurs « $(u_n)$ converge vers $\ell$ ». Montrer avec cette définition que $\dfrac{2n+1}{n+1}\to2$.`, 1.5, R`$\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\geqslant N,\ |u_n-\ell|\leqslant\varepsilon$. Ici $|u_n-2|=\dfrac1{n+1}$ : $N\geqslant\dfrac1\varepsilon$ convient.`],
      [R`Vrai ou faux : toute suite bornée converge. Que peut-on affirmer en général ?`, 1, R`Faux : $u_n=(-1)^n$. D’après le théorème de Bolzano-Weierstrass, on peut en extraire une sous-suite convergente.`],
      [R`Calculer $\lim\left(\sqrt{n^2+3n}-n\right)$.`, 1, R`$\dfrac{3n}{\sqrt{n^2+3n}+n}=\dfrac3{\sqrt{1+\frac3n}+1}\to\dfrac32$.`],
      [R`Calculer $\displaystyle\lim_{x\to0}\dfrac{1-\cos x}{x\sin x}$.`, 1.5, R`$1-\cos x\sim\dfrac{x^2}2$ et $x\sin x\sim x^2$ : la limite est $\dfrac12$.`]] },
    { titre: "Exercice 2 · Une suite récurrente", points: 5, intro: R`Soit $u_0=0$ et $u_{n+1}=\sqrt{u_n+2}$.`, questions: [
      [R`Montrer que $0\leqslant u_n\leqslant2$ pour tout $n$ et que $(u_n)$ est croissante.`, 2, R`Récurrence : si $0\leqslant u_n\leqslant2$, alors $0\leqslant\sqrt{u_n+2}\leqslant2$. De plus $f:x\mapsto\sqrt{x+2}$ est croissante et $u_1=\sqrt2\geqslant u_0$ : par récurrence, $u_{n+1}\geqslant u_n$.`],
      [R`En déduire que $(u_n)$ converge et déterminer sa limite.`, 1, R`Croissante et majorée, elle converge vers $\ell\in[0\,;\,2]$. $f$ est continue : $\ell^2=\ell+2$, donc $\ell=2$ ($-1$ est exclu).`],
      [R`Montrer que $|u_{n+1}-2|\leqslant\dfrac12|u_n-2|$. En déduire un rang $n$ à partir duquel $|u_n-2|\leqslant10^{-3}$.`, 2, R`$u_{n+1}-2=\dfrac{u_n-2}{\sqrt{u_n+2}+2}$ et le dénominateur est au moins $2$. Donc $|u_n-2|\leqslant\dfrac2{2^n}$, inférieur à $10^{-3}$ dès que $2^n\geqslant2\,000$, soit $n\geqslant11$.`]] },
    { titre: "Exercice 3 · Une fonction en 0", points: 5, intro: R`Soit $f(x)=x\ln x$ pour $x>0$ et $f(0)=0$.`, questions: [
      [R`Montrer que $f$ est continue sur $[0\,;\,+\infty[$. Est-elle dérivable en $0$ ?`, 1.5, R`$x\ln x\to0$ en $0^+$ par croissances comparées : $f$ est continue en $0$, et ailleurs comme produit. $\dfrac{f(x)-f(0)}x=\ln x\to-\infty$ : $f$ n’est pas dérivable en $0$ (tangente verticale).`],
      [R`Étudier les variations de $f$ et donner son minimum.`, 1.5, R`$f'(x)=\ln x+1$ s’annule en $\dfrac1e$ : $f$ décroît sur $\left[0\,;\,\frac1e\right]$, croît ensuite. Le minimum est $-\dfrac1e$.`],
      [R`Combien l’équation $x\ln x=-\dfrac14$ a-t-elle de solutions ?`, 1, R`$-\dfrac1e\approx-0{,}37<-\dfrac14<0$. Sur $\left]0\,;\,\frac1e\right]$, $f$ décroît strictement de $0$ à $-\dfrac1e$ : une solution. Sur $\left[\frac1e\,;\,1\right]$, elle croît strictement jusqu’à $0$ : une autre. Ensuite $f>0$. Il y a deux solutions.`],
      [R`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, 1, R`$f$ est continue sur $[0\,;\,1]$. Pour $\varepsilon>0$ : $\displaystyle\int_\varepsilon^1x\ln x\,dx=\left[\dfrac{x^2}2\ln x-\dfrac{x^2}4\right]_\varepsilon^1\to-\dfrac14$ quand $\varepsilon\to0$.`]] },
    { titre: "Exercice 4 · Développements limités", points: 5, intro: R`Soit $g(x)=\dfrac{\ln(1+x)}{1+x}$ sur $]-1\,;\,+\infty[$.`, questions: [
      [R`Donner le développement limité de $g$ à l’ordre $3$ en $0$.`, 2, R`$\left(x-\dfrac{x^2}2+\dfrac{x^3}3\right)(1-x+x^2)+o(x^3)=x-\dfrac32x^2+\dfrac{11}6x^3+o(x^3)$.`],
      [R`En déduire la tangente en $0$ et la position de la courbe par rapport à elle.`, 1, R`La tangente est $y=x$. La différence est équivalente à $-\dfrac32x^2<0$ : au voisinage de $0$, la courbe est en dessous.`],
      [R`Calculer $\displaystyle\int_0^1g(x)\,dx$.`, 1, R`On reconnaît $u'u$ avec $u=\ln(1+x)$ : $\left[\dfrac{\ln^2(1+x)}2\right]_0^1=\dfrac{(\ln2)^2}2$.`],
      [R`Montrer que $g$ est l’unique solution sur $]-1\,;\,+\infty[$ de $(1+x)y'+y=\dfrac1{1+x}$ telle que $y(0)=0$.`, 1, R`Le membre de gauche est la dérivée de $(1+x)y$ : $(1+x)y=\ln(1+x)+C$. Avec $y(0)=0$, $C=0$, donc $y=g$.`]] }
  ] },

  { id: "spe-1", niveaux: ["Spé"], titre: "Devoir surveillé de Spé", duree: 120, consigne: "Sans calculatrice. Les théorèmes d’interversion doivent être cités avec leurs hypothèses.", parties: [
    { titre: "Exercice 1 · Une suite d’intégrales", points: 9, intro: R`Pour $n\in\mathbb N$, on pose $I_n=\displaystyle\int_0^1(1-t^2)^n\,dt$.`, questions: [
      [R`Calculer $I_0$ et $I_1$.`, 1, R`$I_0=1$ et $I_1=1-\dfrac13=\dfrac23$.`],
      [R`Montrer que $I_n=\dfrac{2n}{2n+1}I_{n-1}$ pour $n\geqslant1$.`, 2, R`Par parties : $I_n=\left[t(1-t^2)^n\right]_0^1+2n\displaystyle\int_0^1t^2(1-t^2)^{n-1}\,dt=2n(I_{n-1}-I_n)$, car $t^2=1-(1-t^2)$. D’où $(2n+1)I_n=2nI_{n-1}$.`],
      [R`En déduire que $I_n=\dfrac{4^n(n!)^2}{(2n+1)!}$.`, 1.5, R`$I_n=\displaystyle\prod_{k=1}^n\dfrac{2k}{2k+1}=\dfrac{\left(\prod2k\right)^2}{(2n+1)!}=\dfrac{(2^nn!)^2}{(2n+1)!}$.`],
      [R`Montrer que $I_n\to0$.`, 1, R`$(1-t^2)^n\to0$ pour $t\in\,]0\,;\,1]$, et $|(1-t^2)^n|\leqslant1$, intégrable sur $[0\,;\,1]$ : le théorème de convergence dominée s’applique.`],
      [R`Déterminer le rayon de convergence de $\sum I_nx^n$.`, 1, R`$\dfrac{I_{n+1}}{I_n}=\dfrac{2n+2}{2n+3}\to1$ : d’après la règle de d’Alembert, $R=1$.`],
      [R`Montrer que, pour $|x|<1$, $\displaystyle\sum_{n\geqslant0}I_nx^n=\int_0^1\dfrac{dt}{1-x(1-t^2)}$ et calculer cette somme pour $x=\dfrac12$.`, 2.5, R`Sur $[0\,;\,1]$, $|x^n(1-t^2)^n|\leqslant|x|^n$, terme général d’une série convergente indépendant de $t$ : la convergence est normale et l’on peut intégrer terme à terme. Pour $x=\dfrac12$ : $\displaystyle\int_0^1\dfrac{2\,dt}{1+t^2}=\dfrac\pi2$.`]] },
    { titre: "Exercice 2 · Matrice symétrique", points: 6, intro: R`Soit $S=\begin{pmatrix}3&1&1\\1&3&1\\1&1&3\end{pmatrix}$.`, questions: [
      [R`Justifier que $S$ est diagonalisable dans une base orthonormée, puis déterminer ses valeurs propres.`, 2, R`$S$ est symétrique réelle : théorème spectral. $S=2I+J$, où $J$ (coefficients tous égaux à $1$) a pour valeurs propres $0$ (double) et $3$. Celles de $S$ sont $2$ (double) et $5$.`],
      [R`Montrer que $S$ est définie positive et encadrer $X^\top SX$ en fonction de $\|X\|^2$.`, 1.5, R`Ses valeurs propres sont strictement positives. Dans une base orthonormée de vecteurs propres : $2\|X\|^2\leqslant X^\top SX\leqslant5\|X\|^2$.`],
      [R`Montrer que toute solution de $X'(t)=-SX(t)$ tend vers $0$ quand $t\to+\infty$.`, 1.5, R`Dans la base propre, les coordonnées sont de la forme $c_ie^{-\lambda_it}$ avec $\lambda_i\in\{2,5\}$ : elles tendent vers $0$. Plus précisément $\|X(t)\|\leqslant e^{-2t}\|X(0)\|$.`],
      [R`Calculer $\det S$ et $\operatorname{tr}(S^{-1})$.`, 1, R`$\det S=2\times2\times5=20$ et $\operatorname{tr}(S^{-1})=\dfrac12+\dfrac12+\dfrac15=\dfrac65$.`]] },
    { titre: "Exercice 3 · Deux lois géométriques", points: 5, intro: R`$X$ et $Y$ sont indépendantes, de même loi géométrique de paramètre $p\in\,]0\,;\,1[$. On pose $q=1-p$.`, questions: [
      [R`Montrer que $P(X=Y)=\dfrac p{2-p}$.`, 2, R`$\displaystyle\sum_{k\geqslant1}(q^{k-1}p)^2=\dfrac{p^2}{1-q^2}=\dfrac{p^2}{p(2-p)}=\dfrac p{2-p}$.`],
      [R`En déduire $P(X<Y)$.`, 1, R`Par symétrie $P(X<Y)=P(Y<X)$, donc $P(X<Y)=\dfrac12\left(1-\dfrac p{2-p}\right)=\dfrac{1-p}{2-p}$.`],
      [R`Déterminer la loi de $M=\min(X,Y)$ et son espérance.`, 2, R`$P(M>n)=q^{2n}$ : $M$ suit la loi géométrique de paramètre $1-q^2=p(2-p)$, d’espérance $\dfrac1{p(2-p)}$.`]] }
  ] }
];

if (typeof module !== "undefined" && module.exports) module.exports = { SUJETS };
const doc = root.document;
if (!doc) return;

/* ---------- Affichage ---------- */
const B = () => root.MathEvoExamBridge, $ = id => doc.getElementById(id);
const rich = text => root.MathEvoRender.exerciseRichText(String(text).replace(/\s*¶\s*/g, "\n\n"));
const typeset = host => root.MathEvoRender.typesetExercise(host);
const esc = value => root.MathEvoRender.esc(value);
const num = x => String(x).replace(".", ",");
const hours = m => m % 60 ? Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") : m / 60 + " h";
let open = null, phase = "sujet", clock = null, end = 0, marks = {};
const stop = () => { clearInterval(clock); clock = null; };
const ferme = s => !!s.premium && !root.MathEvoAcces.permet("sujet");

function list() {
  const host = $("blancs"); if (!host) return;
  const level = B().level(), tous = B().sansNiveau(), mine = tous ? SUJETS : SUJETS.filter(s => s.niveaux.includes(level)), done = B().blancs();
  host.hidden = !mine.length;
  $("view-exams").dataset.mode = "";
  host.innerHTML = '<h2>Sujets complets corrigés</h2><p class="subtle">Dans les conditions de l’épreuve, avec le chronomètre. Tu te notes ensuite avec le corrigé et son barème.</p><div class="sujet-cartes">' + mine.map(s =>
    '<button type="button" data-blanc="' + s.id + '"' + (done[s.id] ? ' class="fait"' : ferme(s) ? ' class="ferme"' : "") + '><b>' + esc(s.titre) + '</b><span>' + (tous ? esc(s.niveaux[0]) + ' · ' : "") + hours(s.duree) + ' · ' + s.parties.length + ' parties</span>' + (s.premium ? root.MathEvoAcces.marque() : "") + (done[s.id] ? '<span class="cb-rond">' + num(done[s.id].score) + '/20</span>' : "") + '</button>').join("") +
    '<button type="button" class="vers-controles" data-vers-controles><b>Contrôle blanc</b><span>10 à 55 min, sur les chapitres de ton choix</span></button></div>';
  host.querySelector("[data-vers-controles]").onclick = () => root.MathEvoNav.go("controles");
  host.querySelectorAll("[data-blanc]").forEach(b => { b.onclick = () => { const s = SUJETS.find(x => x.id === b.dataset.blanc); if (ferme(s)) { root.MathEvoAcces.propose("sujet"); return; } open = s; phase = "sujet"; marks = {}; end = Date.now() + open.duree * 60000; show(true); }; });
}
function show(scroll) {
  const host = $("blancs"); if (!host || !open) return;
  stop();
  const correcting = phase === "corrige";
  const total = open.parties.reduce((s, p) => s + p.points, 0);
  // Pendant un sujet, il ne reste que lui à l'écran.
  host.hidden = false; $("view-exams").dataset.mode = "blanc";
  host.innerHTML = '<div class="tr-barre"><button type="button" class="text-btn" data-leave>← Quitter le sujet</button>' + (root.MathEvoImpression?.possible() ? '<button type="button" class="text-btn" data-imprimer><span>Imprimer</span>' + root.MathEvoAcces.cadenas() + '</button>' : "") + (correcting ? '<span class="tr-score">Ta note : <b id="blancNote">0</b>/' + total + '</span>' : '<span class="tr-chrono" id="blancChrono"></span>') + '</div>' +
    '<article class="feuille blanc"><p class="feuille-titre">' + esc(open.titre) + '</p><p>' + hours(open.duree) + ' · ' + esc(open.consigne) + '</p>' +
    open.parties.map((part, i) => '<section class="blanc-partie"><h3>' + esc(part.titre) + ' <small>' + num(part.points) + ' points</small></h3>' + (part.intro ? '<div class="blanc-intro">' + rich(part.intro) + '</div>' : "") + '<ol>' + part.questions.map(([q, points, solution], j) =>
      '<li><div class="blanc-q">' + rich(q) + '<small>' + num(points) + ' pt' + (points >= 2 ? "s" : "") + '</small></div>' + (correcting ? '<div class="blanc-corrige">' + rich(solution) + '</div><div class="blanc-notes" role="group" aria-label="Points obtenus">' + [[1, "Juste"], [.5, "En partie"], [0, "À revoir"]].map(([k, label]) => '<button type="button" data-mark="' + i + "-" + j + '" data-value="' + k * points + '">' + label + '</button>').join("") + '</div>' : "") + '</li>').join("") + '</ol></section>').join("") +
    '<div class="tq-suite">' + (correcting ? '<button type="button" class="btn primary" data-save disabled>Enregistrer ma note</button>' : '<button type="button" class="btn primary" data-correct>J’ai fini, voir le corrigé</button>') + '</div></article>';
  host.querySelector("[data-leave]").onclick = () => { if (Object.keys(marks).length && !confirm("Quitter sans enregistrer ta note ?")) return; stop(); open = null; list(); };
  const papier = host.querySelector("[data-imprimer]"); if (papier) papier.onclick = () => imprime(open);
  const correct = host.querySelector("[data-correct]");
  if (correct) correct.onclick = () => { phase = "corrige"; show(true); };
  if (!correcting) {
    const tick = () => { const node = $("blancChrono"); if (!node || !$("view-exams").classList.contains("active")) return; const left = Math.round((end - Date.now()) / 1000), t = Math.abs(left); node.textContent = (left < 0 ? "+ " : "") + Math.floor(t / 3600) + ":" + String(Math.floor(t / 60) % 60).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
    tick(); clock = setInterval(tick, 1000);
  }
  const saveButton = host.querySelector("[data-save]"), count = open.parties.reduce((s, p) => s + p.questions.length, 0);
  host.querySelectorAll("[data-mark]").forEach(b => { b.onclick = () => {
    marks[b.dataset.mark] = Number(b.dataset.value);
    b.parentElement.querySelectorAll("button").forEach(x => { x.classList.toggle("choisi", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    $("blancNote").textContent = num(Math.round(Object.values(marks).reduce((a, c) => a + c, 0) * 100) / 100);
    saveButton.disabled = Object.keys(marks).length < count;
  }; });
  if (saveButton) saveButton.onclick = () => { const score = Math.round(Object.values(marks).reduce((a, c) => a + c, 0) * 4) / 4; B().recordExam(open.id, score, open.titre); B().toast("Note enregistrée : " + num(score) + "/20."); marks = {}; open = null; list(); };
  typeset(host);
  if (scroll) host.scrollIntoView({ block: "start", behavior: "instant" });
}
/* Le sujet, puis son corrigé sur une autre page. */
function imprime(s) {
  const total = s.parties.reduce((a, p) => a + p.points, 0), page = corrige => '<article class="imp"><header class="imp-tete"><div><p>Nom : …………………………………</p><p>Durée : ' + hours(s.duree) + '</p></div><h1>' + esc(s.titre) + (corrige ? " · corrigé" : "") + '</h1><div class="imp-note">&nbsp; / ' + total + '</div></header><p>' + esc(s.consigne) + '</p>' + s.parties.map(p => '<section><h2>' + esc(p.titre) + ' (' + num(p.points) + ' points)</h2>' + (p.intro ? rich(p.intro) : "") + '<ol>' + p.questions.map(([q, pts, solution]) => '<li><div class="imp-q"><div>' + rich(q) + '</div><small>' + num(pts) + ' pt' + (pts >= 2 ? "s" : "") + '</small></div>' + (corrige ? '<div class="imp-corrige">' + rich(solution) + '</div>' : "") + '</li>').join("") + '</ol></section>').join("") + '<footer>Sujet MathEvo</footer></article>';
  root.MathEvoImpression.imprime(page(false) + page(true), s.titre + " MathEvo");
}
root.MathEvoSujetsBlancs = { SUJETS, render: () => { if (!open) list(); } };
})(typeof globalThis !== "undefined" ? globalThis : this);
