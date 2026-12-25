/* Sujets blancs, seconde série : un sujet original de plus par niveau, avec barème et corrigé. Réservés à Premium (acces.js).
   Même format que sujets-blancs.js : [énoncé, points, corrigé], « ¶ » passe à la ligne. Résultats recalculés par
   tests/sujets.test.cjs. */
(function (root) {
"use strict";
const R = String.raw;
const SUITE = [
  { id: "brevet-2", premium: true, niveaux: ["3ème"], titre: "Brevet blanc n° 2", duree: 120, consigne: "Partie 1 : 20 minutes sans calculatrice. Partie 2 : 1 h 40 avec calculatrice. Deux points récompensent la clarté de la rédaction.", parties: [
    { titre: "Partie 1 · Automatismes", points: 6, questions: [
      [R`Calculer $-7-(-3)\times2$.`, .75, R`La multiplication d’abord : $-7-(-6)=-7+6=-1$.`],
      [R`Calculer $\dfrac25\div\dfrac3{10}$ et simplifier.`, .75, R`$\dfrac25\times\dfrac{10}3=\dfrac{20}{15}=\dfrac43$.`],
      [R`Développer et réduire $(x+4)(x-2)$.`, .75, R`$x^2-2x+4x-8=x^2+2x-8$.`],
      [R`Résoudre l’équation $5x-3=2x+9$.`, .75, R`$3x=12$, donc $x=4$.`],
      [R`Décomposer $90$ en produit de facteurs premiers.`, .75, R`$90=2\times3^2\times5$.`],
      [R`Un train parcourt $36$ km en $30$ minutes à vitesse constante. Quelle est sa vitesse en km/h ?`, .75, R`En une heure, il parcourt deux fois plus : $72$ km/h.`],
      [R`On lance un dé équilibré à six faces. Quelle est la probabilité d’obtenir un multiple de $3$ ?`, .75, R`Les issues favorables sont $3$ et $6$ : $\dfrac26=\dfrac13$.`],
      [R`Un cube a un volume de $27$ cm³. Quelle est la longueur de son arête ?`, .75, R`$3^3=27$, donc l’arête mesure $3$ cm.`]] },
    { titre: "Exercice 1 · La rampe d’accès", points: 4, intro: R`Une rampe $[AC]$ permet de franchir une marche de hauteur $BC=0{,}35$ m. Le triangle $ABC$ est rectangle en $B$ et la longueur au sol est $AB=4{,}2$ m.`, questions: [
      [R`Calculer la longueur $AC$ de la rampe, arrondie au centimètre.`, 1.5, R`D’après le théorème de Pythagore dans le triangle $ABC$ rectangle en $B$ : $AC^2=4{,}2^2+0{,}35^2=17{,}64+0{,}1225=17{,}7625$. Donc $AC\approx4{,}21$ m.`],
      [R`La pente est le quotient $\dfrac{BC}{AB}$, exprimé en pourcentage. Elle ne doit pas dépasser $10\,\%$. La rampe convient-elle ?`, 1.25, R`$\dfrac{0{,}35}{4{,}2}\approx0{,}083$, soit environ $8{,}3\,\%$. C’est inférieur à $10\,\%$ : la rampe convient.`],
      [R`Calculer la mesure de l’angle $\widehat{BAC}$, arrondie au dixième de degré.`, 1.25, R`$\tan\widehat{BAC}=\dfrac{BC}{AB}=\dfrac{0{,}35}{4{,}2}$, donc $\widehat{BAC}\approx4{,}8^\circ$.`]] },
    { titre: "Exercice 2 · La piscine", points: 3, intro: R`Tarif A : $5$ € l’entrée. Tarif B : un abonnement de $30$ €, puis $2{,}50$ € l’entrée.`, questions: [
      [R`Combien paie-t-on pour $8$ entrées avec chaque tarif ?`, 1, R`Tarif A : $8\times5=40$ €. Tarif B : $30+8\times2{,}5=50$ €.`],
      [R`On note $x$ le nombre d’entrées. Exprimer chaque prix en fonction de $x$. Lequel est proportionnel au nombre d’entrées ?`, 1, R`$A(x)=5x$ et $B(x)=2{,}5x+30$. Seul le tarif A est proportionnel : $A$ est une fonction linéaire.`],
      [R`À partir de combien d’entrées le tarif B est-il le plus avantageux ?`, 1, R`On résout $2{,}5x+30<5x$, soit $30<2{,}5x$, donc $x>12$. À $12$ entrées les prix sont égaux ($60$ €) ; le tarif B est plus avantageux à partir de $13$ entrées.`]] },
    { titre: "Exercice 3 · Le cross", points: 3, intro: R`Voici les temps, en minutes, de neuf élèves au cross du collège : $14\,;\,17\,;\,15\,;\,12\,;\,19\,;\,16\,;\,15\,;\,21\,;\,15$.`, questions: [
      [R`Calculer le temps moyen.`, 1, R`La somme des temps est $144$ et $144\div9=16$. Le temps moyen est $16$ minutes.`],
      [R`Déterminer la médiane et l’interpréter.`, 1, R`Série rangée : $12\,;\,14\,;\,15\,;\,15\,;\,15\,;\,16\,;\,17\,;\,19\,;\,21$. La cinquième valeur est $15$ : au moins la moitié des élèves ont mis $15$ minutes ou moins.`],
      [R`Un dixième élève arrive : la moyenne passe à $17$ minutes. Quel est son temps ?`, 1, R`La nouvelle somme vaut $10\times17=170$, donc son temps est $170-144=26$ minutes.`]] },
    { titre: "Exercice 4 · Le cornet de glace", points: 2, intro: R`Un cornet a la forme d’un cône de rayon $3$ cm et de hauteur $12$ cm. Il est rempli à ras bord, et surmonté d’une demi-boule de glace de même rayon.`, questions: [
      [R`Calculer le volume du cône : valeur exacte, puis arrondie au dixième de cm³.`, 1, R`$\dfrac13\pi\times3^2\times12=36\pi\approx113{,}1$ cm³.`],
      [R`Calculer le volume total de glace, arrondi au dixième de cm³.`, 1, R`Demi-boule : $\dfrac12\times\dfrac43\pi\times3^3=18\pi$. Total : $36\pi+18\pi=54\pi\approx169{,}6$ cm³.`]] },
    { titre: "Rédaction", points: 2, questions: [["Tes réponses de la partie 2 sont-elles rédigées avec des phrases, des unités et les théorèmes cités ?", 2, "Compte tous les points si chaque réponse est une phrase complète, avec son unité et la propriété utilisée."]] }] },

  { id: "seconde-2", premium: true, niveaux: ["Seconde"], titre: "Contrôle commun n° 2", duree: 120, consigne: "Calculatrice autorisée. Les quatre exercices sont indépendants.", parties: [
    { titre: "Exercice 1 · Calcul algébrique", points: 5, questions: [
      [R`Développer et réduire $(2x-3)^2-(x+1)(x-1)$.`, 1.25, R`$(4x^2-12x+9)-(x^2-1)=3x^2-12x+10$.`],
      [R`Factoriser $9x^2-16$.`, .75, R`$(3x)^2-4^2=(3x-4)(3x+4)$.`],
      [R`Résoudre $(2x-5)(x+3)=0$.`, 1, R`Un produit est nul quand l’un des facteurs est nul : $x=\dfrac52$ ou $x=-3$.`],
      [R`Résoudre l’inéquation $\dfrac{x-1}{2x+6}\geqslant0$.`, 2, R`Le dénominateur s’annule en $-3$, valeur interdite ; le numérateur s’annule en $1$. Le tableau de signes donne un quotient positif ou nul sur $]-\infty\,;\,-3[\,\cup\,[1\,;\,+\infty[$.`]] },
    { titre: "Exercice 2 · Géométrie repérée", points: 5, intro: R`Dans un repère orthonormé, $A(-1\,;\,2)$, $B(3\,;\,4)$ et $C(5\,;\,0)$.`, questions: [
      [R`Calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{BC}$.`, 1, R`$\overrightarrow{AB}\begin{pmatrix}4\\2\end{pmatrix}$ et $\overrightarrow{BC}\begin{pmatrix}2\\-4\end{pmatrix}$.`],
      [R`Démontrer que le triangle $ABC$ est rectangle isocèle en $B$.`, 2, R`$AB^2=16+4=20$ et $BC^2=4+16=20$, donc $AB=BC$. De plus $AC^2=6^2+(-2)^2=40=AB^2+BC^2$ : d’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.`],
      [R`Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un carré.`, 1, R`Il faut $\overrightarrow{AB}=\overrightarrow{DC}$ : $5-x_D=4$ et $0-y_D=2$, donc $D(1\,;\,-2)$. Ce parallélogramme a un angle droit et deux côtés consécutifs égaux : c’est un carré.`],
      [R`Déterminer l’équation réduite de la droite $(AC)$.`, 1, R`$m=\dfrac{0-2}{5-(-1)}=-\dfrac13$. Avec $A$ : $2=\dfrac13+p$, donc $p=\dfrac53$. L’équation est $y=-\dfrac13x+\dfrac53$.`]] },
    { titre: "Exercice 3 · Étude d’une fonction", points: 5, intro: R`Soit $f(x)=x^2-2x-3$ définie sur $[-2\,;\,4]$.`, questions: [
      [R`Vérifier que $f(x)=(x-1)^2-4$ et que $f(x)=(x-3)(x+1)$.`, 1, R`$(x-1)^2-4=x^2-2x+1-4=x^2-2x-3$ et $(x-3)(x+1)=x^2+x-3x-3=x^2-2x-3$.`],
      [R`En déduire le minimum de $f$ et la valeur où il est atteint.`, 1, R`Un carré est positif ou nul, donc $f(x)\geqslant-4$, avec égalité pour $x=1$. Le minimum est $-4$, atteint en $1$.`],
      [R`Résoudre $f(x)=0$.`, 1, R`$(x-3)(x+1)=0$ donne $x=3$ ou $x=-1$.`],
      [R`Dresser le tableau de variation de $f$ sur $[-2\,;\,4]$.`, 1, R`$f$ est décroissante sur $[-2\,;\,1]$ puis croissante sur $[1\,;\,4]$, avec $f(-2)=5$, $f(1)=-4$ et $f(4)=5$.`],
      [R`Résoudre $f(x)\geqslant-3$ sur $[-2\,;\,4]$.`, 1, R`$f(x)\geqslant-3$ équivaut à $x^2-2x\geqslant0$, soit $x(x-2)\geqslant0$. Sur $[-2\,;\,4]$, les solutions sont $[-2\,;\,0]\cup[2\,;\,4]$.`]] },
    { titre: "Exercice 4 · Évolutions et probabilités", points: 5, questions: [
      [R`Un prix de $60$ € augmente de $20\,\%$, puis baisse de $20\,\%$. Calculer le prix final et l’évolution globale.`, 1.5, R`$60\times1{,}2\times0{,}8=57{,}6$ €. Le coefficient global est $0{,}96$ : une baisse de $4\,\%$.`],
      [R`Quelle évolution compense une hausse de $25\,\%$ ?`, 1, R`Le coefficient réciproque est $\dfrac1{1{,}25}=0{,}8$ : une baisse de $20\,\%$.`],
      [R`Une urne contient $4$ boules rouges et $6$ bleues. On tire deux boules l’une après l’autre, avec remise. Calculer la probabilité d’obtenir deux boules de la même couleur.`, 1.5, R`Sur l’arbre : $0{,}4\times0{,}4+0{,}6\times0{,}6=0{,}16+0{,}36=0{,}52$.`],
      [R`Calculer la probabilité d’obtenir au moins une boule rouge.`, 1, R`L’événement contraire est « deux bleues », de probabilité $0{,}36$. Donc $1-0{,}36=0{,}64$.`]] }] },

  { id: "eam-2", premium: true, niveaux: ["Première"], titre: "Épreuve anticipée n° 2, avec spécialité", duree: 120, consigne: "Calculatrice interdite. La première partie se traite de tête ou presque ; les exercices sont indépendants.", parties: [
    { titre: "Partie 1 · Automatismes", points: 6, questions: [
      [R`Calculer $15\,\%$ de $80$.`, .5, R`$0{,}15\times80=12$.`],
      [R`Calculer $\dfrac23-\dfrac14$.`, .5, R`$\dfrac8{12}-\dfrac3{12}=\dfrac5{12}$.`],
      [R`Écrire $10^5\times10^{-7}$ sous forme décimale.`, .5, R`$10^{-2}=0{,}01$.`],
      [R`Par quel nombre multiplie-t-on un prix qui augmente de $5\,\%$ ?`, .5, R`Par $1{,}05$.`],
      [R`Résoudre $4-3x=10$.`, .5, R`$-3x=6$, donc $x=-2$.`],
      [R`Factoriser $x^2-10x+25$.`, .5, R`$(x-5)^2$.`],
      [R`Quel est le coefficient directeur de la droite passant par $A(0\,;\,-1)$ et $B(2\,;\,5)$ ?`, .5, R`$\dfrac{5-(-1)}{2-0}=3$.`],
      [R`Calculer le discriminant de $x^2-3x+2$.`, .5, R`$\Delta=9-8=1$.`],
      [R`Simplifier $\left(e^3\right)^2\times e^{-4}$.`, .5, R`$e^{6-4}=e^2$.`],
      [R`Donner la dérivée de $f(x)=x^3-4x$.`, .5, R`$f'(x)=3x^2-4$.`],
      [R`$(u_n)$ est arithmétique, $u_0=7$, de raison $-2$. Calculer $u_{10}$.`, .5, R`$7+10\times(-2)=-13$.`],
      [R`Donner la valeur de $\cos\dfrac{2\pi}3$.`, .5, R`$-\dfrac12$.`]] },
    { titre: "Exercice 1 · Les poissons de l’étang", points: 5, intro: R`Un étang contient $500$ poissons début 2026. Chaque année, $20\,\%$ des poissons disparaissent et on en ajoute $60$. On note $u_n$ le nombre de poissons au début de l’année $2026+n$.`, questions: [
      [R`Calculer $u_1$ et $u_2$, et justifier que $u_{n+1}=0{,}8u_n+60$.`, 1, R`Il reste $80\,\%$ des poissons, puis on en ajoute $60$ : $u_{n+1}=0{,}8u_n+60$. Donc $u_1=400+60=460$ et $u_2=368+60=428$.`],
      [R`On pose $v_n=u_n-300$. Démontrer que $(v_n)$ est géométrique.`, 1.5, R`$v_{n+1}=0{,}8u_n+60-300=0{,}8u_n-240=0{,}8(u_n-300)=0{,}8v_n$. La suite est géométrique de raison $0{,}8$ et $v_0=200$.`],
      [R`En déduire $u_n$ en fonction de $n$.`, .75, R`$v_n=200\times0{,}8^n$, donc $u_n=300+200\times0{,}8^n$.`],
      [R`Étudier le sens de variation de $(u_n)$.`, 1, R`$u_{n+1}-u_n=200\times0{,}8^n(0{,}8-1)=-40\times0{,}8^n<0$ : la suite est décroissante.`],
      [R`Que devient la population à long terme ?`, .75, R`$0{,}8^n$ se rapproche de $0$, donc $u_n$ se rapproche de $300$ : la population se stabilise vers $300$ poissons.`]] },
    { titre: "Exercice 2 · Étude d’une fonction", points: 5, intro: R`Soit $f(x)=(2x-1)e^x$ définie sur $\mathbb R$.`, questions: [
      [R`Démontrer que $f'(x)=(2x+1)e^x$.`, 1, R`$f=uv$ avec $u(x)=2x-1$ et $v(x)=e^x$ : $f'(x)=2e^x+(2x-1)e^x=(2x+1)e^x$.`],
      [R`Dresser le tableau de variation de $f$ et préciser son minimum.`, 1.5, R`$e^x>0$, donc $f'(x)$ a le signe de $2x+1$ : $f$ est décroissante sur $\left]-\infty\,;\,-\dfrac12\right]$ puis croissante sur $\left[-\dfrac12\,;\,+\infty\right[$. Le minimum est $f\left(-\dfrac12\right)=-2e^{-1/2}$.`],
      [R`Déterminer l’équation de la tangente à la courbe au point d’abscisse $0$.`, 1, R`$f(0)=-1$ et $f'(0)=1$ : $y=x-1$.`],
      [R`Résoudre $f(x)=0$, puis donner le signe de $f(x)$.`, 1.5, R`$e^x>0$, donc $f(x)=0$ équivaut à $x=\dfrac12$. $f(x)$ est strictement négatif si $x<\dfrac12$ et strictement positif si $x>\dfrac12$.`]] },
    { titre: "Exercice 3 · Hauteur et aire d’un triangle", points: 4, intro: R`Dans un repère orthonormé, $A(1\,;\,1)$, $B(5\,;\,3)$ et $C(2\,;\,5)$.`, questions: [
      [R`Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$. Le triangle est-il rectangle en $A$ ?`, 1, R`$\overrightarrow{AB}\begin{pmatrix}4\\2\end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix}1\\4\end{pmatrix}$ : le produit scalaire vaut $4+8=12\neq0$. Le triangle n’est pas rectangle en $A$.`],
      [R`Déterminer une équation cartésienne de la droite $(AB)$.`, 1, R`$\overrightarrow{AB}$ est colinéaire à $\begin{pmatrix}2\\1\end{pmatrix}$, donc $\vec n(1\,;\,-2)$ est normal : $x-2y+c=0$. Avec $A$ : $1-2+c=0$, donc $c=1$. L’équation est $x-2y+1=0$.`],
      [R`Déterminer une équation de la hauteur issue de $C$.`, 1, R`Elle est orthogonale à $(AB)$, donc de vecteur normal $\begin{pmatrix}2\\1\end{pmatrix}$ : $2x+y+c=0$. Avec $C$ : $4+5+c=0$, donc $c=-9$. L’équation est $2x+y-9=0$.`],
      [R`En déduire le pied $H$ de cette hauteur, puis l’aire du triangle $ABC$.`, 1, R`$x=2y-1$ et $2x+y=9$ donnent $5y=11$ : $H\left(\dfrac{17}5\,;\,\dfrac{11}5\right)$. $CH=\sqrt{\left(\dfrac75\right)^2+\left(\dfrac{14}5\right)^2}=\dfrac{7\sqrt5}5$ et $AB=2\sqrt5$, donc l’aire vaut $\dfrac12\times2\sqrt5\times\dfrac{7\sqrt5}5=7$.`]] }] },

  { id: "bac-2", premium: true, niveaux: ["Terminale"], titre: "Bac blanc de spécialité n° 2", duree: 240, consigne: "Calculatrice autorisée. Les quatre exercices sont indépendants et doivent tous être traités.", parties: [
    { titre: "Exercice 1 · Une suite homographique", points: 5, intro: R`On pose $u_0=\dfrac12$ et, pour tout entier naturel $n$, $u_{n+1}=\dfrac{3u_n}{1+2u_n}$.`, questions: [
      [R`Calculer $u_1$ et $u_2$.`, .5, R`$u_1=\dfrac{3/2}2=\dfrac34$ et $u_2=\dfrac{9/4}{5/2}=\dfrac9{10}$.`],
      [R`Démontrer par récurrence que $0<u_n<1$ pour tout $n$.`, 1.5, R`Au rang $0$ : $0<\dfrac12<1$. On pose $f(x)=\dfrac{3x}{1+2x}$ : $f'(x)=\dfrac3{(1+2x)^2}>0$, donc $f$ est strictement croissante sur $[0\,;\,1]$. Si $0<u_n<1$, alors $f(0)<f(u_n)<f(1)$, c’est-à-dire $0<u_{n+1}<1$. La propriété est initialisée et héréditaire : elle est vraie pour tout $n$.`],
      [R`Étudier le sens de variation de $(u_n)$ et en déduire qu’elle converge.`, 1, R`$u_{n+1}-u_n=\dfrac{3u_n-u_n-2u_n^2}{1+2u_n}=\dfrac{2u_n(1-u_n)}{1+2u_n}>0$. La suite est croissante et majorée par $1$, donc elle converge.`],
      [R`On pose $v_n=\dfrac{u_n}{1-u_n}$. Démontrer que $(v_n)$ est géométrique.`, 1, R`$1-u_{n+1}=\dfrac{1-u_n}{1+2u_n}$, donc $v_{n+1}=\dfrac{3u_n}{1-u_n}=3v_n$. La suite est géométrique de raison $3$ et $v_0=1$.`],
      [R`En déduire $u_n$ en fonction de $n$, puis la limite de $(u_n)$.`, 1, R`$v_n=3^n$ et $u_n=\dfrac{v_n}{1+v_n}=\dfrac{3^n}{1+3^n}=\dfrac1{1+3^{-n}}$. Comme $3^{-n}\to0$, $u_n\to1$.`]] },
    { titre: "Exercice 2 · Répondre au hasard", points: 5, intro: R`Un QCM comporte $10$ questions indépendantes, avec quatre réponses proposées dont une seule est exacte. Un candidat répond au hasard à toutes les questions. $X$ est le nombre de bonnes réponses.`, questions: [
      [R`Donner la loi de $X$, son espérance et sa variance.`, 1, R`On répète $10$ épreuves de Bernoulli identiques et indépendantes : $X$ suit la loi $\mathcal B\left(10\,;\,\dfrac14\right)$, $E(X)=2{,}5$ et $V(X)=1{,}875$.`],
      [R`Calculer $P(X=0)$ puis $P(X\geqslant1)$, à $10^{-3}$ près.`, 1, R`$P(X=0)=0{,}75^{10}\approx0{,}056$ et $P(X\geqslant1)\approx0{,}944$.`],
      [R`Calculer la probabilité d’avoir au moins la moitié des réponses justes, à $10^{-3}$ près.`, .75, R`$P(X\geqslant5)=1-P(X\leqslant4)\approx0{,}078$.`],
      [R`Une bonne réponse rapporte $2$ points, une mauvaise en retire $0{,}5$. On note $G$ le total obtenu. Exprimer $G$ en fonction de $X$, puis calculer $E(G)$ et $V(G)$.`, 1.25, R`$G=2X-0{,}5(10-X)=2{,}5X-5$. Donc $E(G)=2{,}5\times2{,}5-5=1{,}25$ et $V(G)=2{,}5^2\times1{,}875\approx11{,}72$.`],
      [R`$M_n$ est la moyenne des totaux de $n$ candidats répondant au hasard, indépendamment. À partir de quelle valeur de $n$ l’inégalité de concentration garantit-elle $P(|M_n-1{,}25|\geqslant0{,}5)\leqslant0{,}05$ ?`, 1, R`$P(|M_n-1{,}25|\geqslant0{,}5)\leqslant\dfrac{V(G)}{0{,}25\,n}=\dfrac{46{,}875}n$. Il suffit que $n\geqslant\dfrac{46{,}875}{0{,}05}=937{,}5$, donc $n\geqslant938$.`]] },
    { titre: "Exercice 3 · Un tétraèdre", points: 5, intro: R`Dans un repère orthonormé de l’espace d’origine $O$, $A(2\,;\,0\,;\,0)$, $B(0\,;\,3\,;\,0)$ et $C(0\,;\,0\,;\,6)$.`, questions: [
      [R`Démontrer que $\vec n(3\,;\,2\,;\,1)$ est normal au plan $(ABC)$ et en déduire une équation de ce plan.`, 1.25, R`$\overrightarrow{AB}(-2\,;\,3\,;\,0)$ et $\overrightarrow{AC}(-2\,;\,0\,;\,6)$ ne sont pas colinéaires, $\vec n\cdot\overrightarrow{AB}=-6+6=0$ et $\vec n\cdot\overrightarrow{AC}=-6+6=0$. Le plan a pour équation $3x+2y+z+d=0$ ; avec $A$, $d=-6$ : $3x+2y+z-6=0$.`],
      [R`Donner une représentation paramétrique de la droite $\Delta$ passant par $O$ et orthogonale au plan $(ABC)$.`, .75, R`$\begin{cases}x=3t\\y=2t\\z=t\end{cases}$ avec $t\in\mathbb R$.`],
      [R`Déterminer les coordonnées du projeté orthogonal $H$ de $O$ sur le plan $(ABC)$.`, 1, R`$H$ est l’intersection de $\Delta$ et du plan : $9t+4t+t=6$, donc $t=\dfrac37$ et $H\left(\dfrac97\,;\,\dfrac67\,;\,\dfrac37\right)$.`],
      [R`Calculer $OH$.`, .5, R`$OH=\dfrac37\sqrt{9+4+1}=\dfrac{3\sqrt{14}}7$.`],
      [R`Calculer le volume du tétraèdre $OABC$, puis en déduire l’aire du triangle $ABC$.`, 1.5, R`La base $OAB$, rectangle en $O$, a pour aire $3$ et la hauteur est $OC=6$ : $V=\dfrac13\times3\times6=6$. Avec la base $ABC$ et la hauteur $OH$ : $6=\dfrac13\times\mathcal A\times\dfrac{3\sqrt{14}}7$, donc $\mathcal A=\dfrac{42}{\sqrt{14}}=3\sqrt{14}$.`]] },
    { titre: "Exercice 4 · Logarithme et intégrale", points: 5, intro: R`Soit $f(x)=\dfrac{1+\ln x}x$ définie sur $]0\,;\,+\infty[$.`, questions: [
      [R`Déterminer les limites de $f$ en $0$ et en $+\infty$.`, 1, R`En $0^+$ : $1+\ln x\to-\infty$ et $\dfrac1x\to+\infty$, donc $f(x)\to-\infty$. En $+\infty$ : $f(x)=\dfrac1x+\dfrac{\ln x}x\to0$ par croissance comparée.`],
      [R`Calculer $f'(x)$ et dresser le tableau de variation de $f$.`, 1.25, R`$f'(x)=\dfrac{\frac1x\times x-(1+\ln x)}{x^2}=-\dfrac{\ln x}{x^2}$. $f$ est croissante sur $]0\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$, avec un maximum $f(1)=1$.`],
      [R`Résoudre $f(x)=0$ et donner le signe de $f(x)$.`, .5, R`$\ln x=-1$ donne $x=\dfrac1e$. $f(x)$ est négatif sur $\left]0\,;\,\dfrac1e\right[$ et positif sur $\left]\dfrac1e\,;\,+\infty\right[$.`],
      [R`Démontrer que l’équation $f(x)=\dfrac12$ a exactement deux solutions.`, 1, R`$f$ est continue. Sur $]0\,;\,1]$, elle est strictement croissante, de $-\infty$ à $1$ ; sur $[1\,;\,+\infty[$, strictement décroissante, de $1$ à $0$. Comme $\dfrac12$ est strictement compris entre $0$ et $1$, le corollaire du théorème des valeurs intermédiaires donne une solution unique sur chacun des deux intervalles, et $f(1)\neq\dfrac12$.`],
      [R`Calculer $I=\displaystyle\int_{1/e}^ef(x)\,dx$ et interpréter le résultat.`, 1.25, R`Une primitive de $\dfrac1x+\ln x\times\dfrac1x$ est $\ln x+\dfrac{(\ln x)^2}2$. Donc $I=\left(1+\dfrac12\right)-\left(-1+\dfrac12\right)=2$. Comme $f\geqslant0$ sur $\left[\dfrac1e\,;\,e\right]$, c’est l’aire sous la courbe entre $\dfrac1e$ et $e$, en unités d’aire.`]] }] },

  { id: "l1-fondements-1", premium: true, niveaux: ["L1", "Sup"], titre: "Partiel de fondements", duree: 120, consigne: "Sans calculatrice ni document. Logique, complexes, probabilités et sommes : chaque réponse doit être justifiée.", parties: [
    { titre: "Exercice 1 · Logique et applications", points: 5, questions: [
      [R`Écrire la négation de : $\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\geqslant N,\ |u_n|\leqslant\varepsilon$.`, 1, R`$\exists\varepsilon>0,\ \forall N\in\mathbb N,\ \exists n\geqslant N,\ |u_n|>\varepsilon$.`],
      [R`Démontrer par contraposée : pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair.`, 1, R`Contraposée : si $n$ est impair, alors $n^2$ est impair. Avec $n=2k+1$, $n^2=4k^2+4k+1=2(2k^2+2k)+1$, qui est impair.`],
      [R`Soit $f:\mathbb R\to\mathbb R$, $f(x)=x^2-2x$. Est-elle injective ? surjective ? Déterminer $f(\mathbb R)$.`, 1.5, R`$f(0)=f(2)=0$, donc $f$ n’est pas injective. $f(x)=(x-1)^2-1\geqslant-1$, donc $f$ n’est pas surjective : $-2$ n’a pas d’antécédent. $f(\mathbb R)=[-1\,;\,+\infty[$, car $(x-1)^2$ prend toutes les valeurs positives.`],
      [R`Déterminer $f^{-1}([0\,;\,3])$.`, 1.5, R`$x^2-2x\geqslant0$ équivaut à $x\leqslant0$ ou $x\geqslant2$ ; $x^2-2x-3\leqslant0$ équivaut à $-1\leqslant x\leqslant3$. Donc $f^{-1}([0\,;\,3])=[-1\,;\,0]\cup[2\,;\,3]$.`]] },
    { titre: "Exercice 2 · Nombres complexes", points: 6, questions: [
      [R`Écrire $z=1+i\sqrt3$ sous forme exponentielle, puis calculer $z^6$.`, 1.5, R`$|z|=2$ et $z=2e^{i\pi/3}$, donc $z^6=2^6e^{2i\pi}=64$.`],
      [R`Résoudre dans $\mathbb C$ : $z^2-(3+i)z+2+2i=0$.`, 2, R`$\Delta=(3+i)^2-4(2+2i)=8+6i-8-8i=-2i=(1-i)^2$. Les solutions sont $\dfrac{3+i+(1-i)}2=2$ et $\dfrac{3+i-(1-i)}2=1+i$.`],
      [R`Déterminer les racines cubiques de $8i$ sous forme algébrique.`, 1.5, R`$8i=8e^{i\pi/2}$ : les racines sont $2e^{i(\pi/6+2k\pi/3)}$ pour $k=0,1,2$, c’est-à-dire $\sqrt3+i$, $-\sqrt3+i$ et $-2i$.`],
      [R`Linéariser $\cos^3\theta$.`, 1, R`$\cos^3\theta=\left(\dfrac{e^{i\theta}+e^{-i\theta}}2\right)^3=\dfrac{e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}}8=\dfrac{\cos3\theta+3\cos\theta}4$.`]] },
    { titre: "Exercice 3 · Tirages sans remise", points: 5, intro: R`Une urne contient $5$ boules blanches et $3$ noires. On tire successivement trois boules, sans remise.`, questions: [
      [R`Calculer la probabilité d’obtenir trois boules blanches.`, 1, R`Probabilités composées : $\dfrac58\times\dfrac47\times\dfrac36=\dfrac5{28}$.`],
      [R`Calculer la probabilité que la deuxième boule soit noire.`, 1, R`Probabilités totales : $\dfrac58\times\dfrac37+\dfrac38\times\dfrac27=\dfrac{21}{56}=\dfrac38$.`],
      [R`La deuxième boule est noire. Quelle est la probabilité que la première ait été blanche ?`, 1, R`Formule de Bayes : $\dfrac{15/56}{21/56}=\dfrac57$.`],
      [R`$X$ est le nombre de boules noires tirées. Donner sa loi et son espérance.`, 2, R`$P(X=k)=\dfrac{\binom3k\binom5{3-k}}{\binom83}$, donc $P(X=0)=\dfrac{10}{56}$, $P(X=1)=\dfrac{30}{56}$, $P(X=2)=\dfrac{15}{56}$, $P(X=3)=\dfrac1{56}$. $E(X)=\dfrac{30+30+3}{56}=\dfrac98$.`]] },
    { titre: "Exercice 4 · Sommes", points: 4, questions: [
      [R`Démontrer par récurrence que $\displaystyle\sum_{k=1}^nk\times k!=(n+1)!-1$ pour tout $n\geqslant1$.`, 1.5, R`Pour $n=1$ : $1=2!-1$. Si la formule est vraie au rang $n$, alors $\displaystyle\sum_{k=1}^{n+1}k\times k!=(n+1)!-1+(n+1)(n+1)!=(n+2)(n+1)!-1=(n+2)!-1$. Elle est vraie pour tout $n\geqslant1$.`],
      [R`Calculer $\displaystyle\sum_{k=0}^n\binom nk2^k$.`, 1, R`Formule du binôme : $\displaystyle\sum_{k=0}^n\binom nk2^k1^{n-k}=(1+2)^n=3^n$.`],
      [R`Calculer $\displaystyle\sum_{k=1}^n\dfrac1{k(k+1)}$.`, 1.5, R`$\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$ : la somme est télescopique et vaut $1-\dfrac1{n+1}=\dfrac n{n+1}$.`]] }] },

  { id: "spe-2", premium: true, niveaux: ["Spé"], titre: "Devoir surveillé de Spé n° 2", duree: 120, consigne: "Sans calculatrice. Les théorèmes utilisés doivent être cités avec leurs hypothèses.", parties: [
    { titre: "Exercice 1 · Une série entière", points: 7, intro: R`On pose $f(x)=\displaystyle\sum_{n=1}^{+\infty}\dfrac{x^n}{n(n+1)}$.`, questions: [
      [R`Déterminer le rayon de convergence.`, 1, R`Avec $a_n=\dfrac1{n(n+1)}$, $\dfrac{a_{n+1}}{a_n}=\dfrac n{n+2}\to1$ : d’après la règle de d’Alembert, $R=1$.`],
      [R`Démontrer que $f$ est définie et continue sur $[-1\,;\,1]$.`, 1.5, R`Pour $|x|\leqslant1$, $\left|\dfrac{x^n}{n(n+1)}\right|\leqslant\dfrac1{n(n+1)}$, terme général d’une série convergente. La série converge normalement sur $[-1\,;\,1]$ et ses termes sont continus : $f$ est continue sur $[-1\,;\,1]$.`],
      [R`Pour $x\in\,]-1\,;\,1[$ non nul, exprimer $f(x)$ à l’aide de fonctions usuelles.`, 2, R`$\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$. Or $\displaystyle\sum_{n\geqslant1}\dfrac{x^n}n=-\ln(1-x)$ et $\displaystyle\sum_{n\geqslant1}\dfrac{x^n}{n+1}=\dfrac{-\ln(1-x)-x}x$. Donc $f(x)=1+\dfrac{1-x}x\ln(1-x)$.`],
      [R`En déduire $f(1)$ et vérifier le résultat par un télescopage.`, 1, R`Par continuité en $1$ : $(1-x)\ln(1-x)\to0$, donc $f(1)=1$. De même, $\displaystyle\sum_{n=1}^N\left(\dfrac1n-\dfrac1{n+1}\right)=1-\dfrac1{N+1}\to1$.`],
      [R`Calculer $\displaystyle\sum_{n=1}^{+\infty}\dfrac{(-1)^n}{n(n+1)}$.`, 1.5, R`C’est $f(-1)$, limite de $f$ en $-1$ par continuité : $1+\dfrac2{-1}\ln2=1-2\ln2$.`]] },
    { titre: "Exercice 2 · Réduction et suite récurrente", points: 7, intro: R`Soit $A=\begin{pmatrix}0&1&0\\0&0&1\\6&-11&6\end{pmatrix}$ et $(u_n)$ la suite définie par $u_0=0$, $u_1=1$, $u_2=5$ et $u_{n+3}=6u_{n+2}-11u_{n+1}+6u_n$.`, questions: [
      [R`Calculer le polynôme caractéristique de $A$ et le factoriser.`, 1.5, R`$\chi_A=X^3-6X^2+11X-6=(X-1)(X-2)(X-3)$.`],
      [R`Justifier que $A$ est diagonalisable et donner une base de vecteurs propres.`, 2, R`$\chi_A$ est scindé à racines simples, donc $A$ est diagonalisable. Pour $\lambda\in\{1,2,3\}$, $AV=\lambda V$ donne $V=\begin{pmatrix}1\\\lambda\\\lambda^2\end{pmatrix}$ : une base est $\begin{pmatrix}1\\1\\1\end{pmatrix}$, $\begin{pmatrix}1\\2\\4\end{pmatrix}$, $\begin{pmatrix}1\\3\\9\end{pmatrix}$.`],
      [R`On pose $X_n=\begin{pmatrix}u_n\\u_{n+1}\\u_{n+2}\end{pmatrix}$. Vérifier que $X_{n+1}=AX_n$, puis exprimer $X_n$.`, 1, R`Les deux premières lignes décalent les termes, la troisième est la relation de récurrence. Donc $X_n=A^nX_0$ avec $X_0=\begin{pmatrix}0\\1\\5\end{pmatrix}$.`],
      [R`En déduire $u_n$ en fonction de $n$.`, 1.5, R`$u_n=\alpha+\beta2^n+\gamma3^n$. Les conditions $\alpha+\beta+\gamma=0$, $\alpha+2\beta+3\gamma=1$ et $\alpha+4\beta+9\gamma=5$ donnent $\alpha=0$, $\beta=-1$, $\gamma=1$ : $u_n=3^n-2^n$.`],
      [R`Déterminer la limite de $\dfrac{u_{n+1}}{u_n}$.`, 1, R`$\dfrac{3^{n+1}-2^{n+1}}{3^n-2^n}=\dfrac{3-2\left(\frac23\right)^n}{1-\left(\frac23\right)^n}\to3$.`]] },
    { titre: "Exercice 3 · Un tri au hasard", points: 6, intro: R`Un site reçoit $X$ messages par heure, où $X$ suit la loi de Poisson de paramètre $\lambda>0$. Chaque message est urgent avec la probabilité $p\in\,]0\,;\,1[$, indépendamment des autres. $Y$ est le nombre de messages urgents et $Z=X-Y$.`, questions: [
      [R`Calculer la fonction génératrice de $X$.`, 1.5, R`$G_X(t)=\displaystyle\sum_{n=0}^{+\infty}e^{-\lambda}\dfrac{(\lambda t)^n}{n!}=e^{\lambda(t-1)}$, pour tout réel $t$.`],
      [R`Démontrer que $Y$ suit une loi de Poisson dont on précisera le paramètre.`, 2, R`Sachant $X=n$, $Y$ suit la loi $\mathcal B(n,p)$. Par la formule des probabilités totales, $P(Y=k)=\displaystyle\sum_{n=k}^{+\infty}e^{-\lambda}\dfrac{\lambda^n}{n!}\binom nkp^k(1-p)^{n-k}=e^{-\lambda}\dfrac{(\lambda p)^k}{k!}\sum_{m=0}^{+\infty}\dfrac{(\lambda(1-p))^m}{m!}=e^{-\lambda p}\dfrac{(\lambda p)^k}{k!}$. Donc $Y$ suit la loi $\mathcal P(\lambda p)$.`],
      [R`En déduire $E(Y)$ et $V(Y)$.`, .5, R`$E(Y)=V(Y)=\lambda p$.`],
      [R`Démontrer que $Y$ et $Z$ sont indépendantes.`, 2, R`Pour $k,\ell\in\mathbb N$, $P(Y=k,Z=\ell)=P(X=k+\ell)\binom{k+\ell}kp^k(1-p)^\ell=e^{-\lambda}\dfrac{(\lambda p)^k}{k!}\dfrac{(\lambda(1-p))^\ell}{\ell!}$. C’est le produit de $e^{-\lambda p}\dfrac{(\lambda p)^k}{k!}$ et de $e^{-\lambda(1-p)}\dfrac{(\lambda(1-p))^\ell}{\ell!}$. En échangeant les rôles, $Z$ suit la loi $\mathcal P(\lambda(1-p))$ : c’est donc $P(Y=k)\,P(Z=\ell)$, et $Y$ et $Z$ sont indépendantes.`]] }] }
];
const blancs = root.MathEvoSujetsBlancs || (typeof require !== "undefined" ? require("./sujets-blancs.js") : null);
blancs.SUJETS.push(...SUITE);
if (typeof module !== "undefined" && module.exports) module.exports = { SUJETS: blancs.SUJETS };
})(typeof globalThis !== "undefined" ? globalThis : this);
