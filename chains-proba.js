/* Probabilités de L1 et de Sup : espaces probabilisés, puis variables aléatoires finies.
   Deux cours complets, chacun avec un exercice type corrigé et une chaîne de vingt-deux exercices.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { course, fill } = window.MathEvoContentKit;

/* ───────── Espaces probabilisés, conditionnement, indépendance ───────── */
course({
  id: "prob-spaces", title: "Espaces probabilisés et conditionnement", category: "Probabilités", level: "L1",
  summary: "Modéliser une expérience aléatoire, dénombrer, conditionner, inverser un conditionnement avec Bayes et tester l'indépendance : le socle des probabilités de L1 et de Sup.",
  needs: [],
  defs: [
    ["Espace probabilisé (cas fini ou dénombrable)", R`Un couple $(\Omega,P)$ où $\Omega$ est l'ensemble des issues, fini ou dénombrable, et $P$ est définie sur les parties de $\Omega$ avec $P(\Omega)=1$ et $P\left(\bigcup_nA_n\right)=\sum_nP(A_n)$ pour toute suite d'événements deux à deux disjoints. Un événement est une partie de $\Omega$.`],
    ["Équiprobabilité", R`Si $\Omega$ est fini et que toutes les issues ont la même probabilité, $P(A)=\dfrac{|A|}{|\Omega|}$ : « cas favorables sur cas possibles ».`],
    ["Système complet d'événements", R`Une famille $(A_i)_{i\in I}$, finie ou dénombrable, d'événements deux à deux disjoints dont la réunion est $\Omega$.`],
    ["Probabilité conditionnelle", R`Si $P(B)>0$, $P_B(A)=P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`],
    ["Indépendance de deux événements", R`$A$ et $B$ sont indépendants lorsque $P(A\cap B)=P(A)P(B)$.`],
    ["Indépendance mutuelle", R`Les événements $A_1,\dots,A_n$ sont mutuellement indépendants si, pour toute partie $J\subset\{1,\dots,n\}$, $P\left(\bigcap_{j\in J}A_j\right)=\prod_{j\in J}P(A_j)$.`]
  ],
  props: [
    R`$P(\overline A)=1-P(A)$, $P(\varnothing)=0$, et $A\subset B$ entraîne $P(A)\le P(B)$.`,
    R`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; pour trois événements, on ajoute $P(A\cap B\cap C)$ et on retranche les trois intersections deux à deux (formule du crible).`,
    R`Sous-additivité : $P\left(\bigcup_nA_n\right)\le\sum_nP(A_n)$, sans hypothèse de disjonction.`,
    R`Dénombrement : $n^p$ listes de $p$ éléments avec répétition, $\dfrac{n!}{(n-p)!}$ listes sans répétition, $\binom np=\dfrac{n!}{p!(n-p)!}$ parties à $p$ éléments, $2^n$ parties en tout.`,
    R`Si $P(B)>0$, $A\mapsto P_B(A)$ est une probabilité : toutes les propriétés précédentes s'y appliquent.`,
    R`Formule des probabilités composées : $P(A_1\cap\dots\cap A_n)=P(A_1)P_{A_1}(A_2)\cdots P_{A_1\cap\dots\cap A_{n-1}}(A_n)$ dès que les conditionnements sont licites.`,
    R`Si $A$ et $B$ sont indépendants, il en va de même de $A$ et $\overline B$, de $\overline A$ et $B$, de $\overline A$ et $\overline B$.`
  ],
  theorems: [
    ["Formule des probabilités totales", R`Soit $(A_i)_{i\in I}$ un système complet d'événements de probabilités non nulles. Pour tout événement $B$, $P(B)=\sum_{i\in I}P(A_i)P_{A_i}(B)$.`, [
      ["Découpage", R`Comme $\bigcup_iA_i=\Omega$, on a $B=\bigcup_i(B\cap A_i)$, et ces événements sont deux à deux disjoints car les $A_i$ le sont.`],
      ["Additivité", R`Donc $P(B)=\sum_iP(B\cap A_i)$.`],
      ["Conditionnement", R`Chaque terme vaut $P(A_i)P_{A_i}(B)$ par définition de la probabilité conditionnelle.`]]],
    ["Formule de Bayes", R`Si $P(A)>0$ et $P(B)>0$, $P_B(A)=\dfrac{P_A(B)\,P(A)}{P(B)}$. Avec un système complet $(A_i)$, $P_B(A_j)=\dfrac{P_{A_j}(B)P(A_j)}{\sum_iP_{A_i}(B)P(A_i)}$.`, [
      ["Deux écritures de l'intersection", R`$P(A\cap B)=P_B(A)P(B)=P_A(B)P(A)$.`],
      ["Division", R`On divise par $P(B)>0$ pour obtenir la première formule.`],
      ["Dénominateur", R`Pour la seconde, on remplace $P(B)$ par la formule des probabilités totales.`]]],
    ["Continuité monotone", R`Si $(A_n)$ est une suite croissante d'événements, alors $P\left(\bigcup_nA_n\right)=\lim_{n\to+\infty}P(A_n)$. Si elle est décroissante, $P\left(\bigcap_nA_n\right)=\lim_{n\to+\infty}P(A_n)$.`, [
      ["Pièces disjointes", R`Posons $B_0=A_0$ et $B_n=A_n\setminus A_{n-1}$ pour $n\ge1$. Les $B_n$ sont deux à deux disjoints, $A_n=B_0\cup\dots\cup B_n$ et $\bigcup_nA_n=\bigcup_nB_n$.`],
      ["Additivité", R`$P\left(\bigcup_nA_n\right)=\sum_{n=0}^{+\infty}P(B_n)=\lim_{N\to+\infty}\sum_{n=0}^{N}P(B_n)=\lim_{N\to+\infty}P(A_N)$.`],
      ["Cas décroissant", R`Si $(A_n)$ décroît, $(\overline{A_n})$ croît, de réunion $\overline{\bigcap_nA_n}$. On applique le cas croissant, puis on passe au complémentaire.`]]],
    ["Indépendance et complémentaire", R`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline B$ le sont.`, [
      ["Décomposition", R`$A=(A\cap B)\cup(A\cap\overline B)$ est une réunion disjointe, donc $P(A\cap\overline B)=P(A)-P(A\cap B)$.`],
      ["Indépendance", R`Par hypothèse $P(A\cap B)=P(A)P(B)$, donc $P(A\cap\overline B)=P(A)(1-P(B))=P(A)P(\overline B)$.`]]]
  ],
  sections: [
    ["Modéliser avant de calculer", R`Une bonne solution commence par le choix de $\Omega$ et de la probabilité. On décrit une issue (un tirage, une liste, un chemin d'arbre), puis on écrit les événements comme des parties de $\Omega$. Pour une expérience en plusieurs étapes, on distingue les tirages successifs (avec ou sans remise) des tirages simultanés : un tirage simultané de $p$ objets s'identifie à une partie à $p$ éléments, un tirage successif à une liste.`],
    ["Dénombrer proprement", R`En équiprobabilité, tout revient à compter. On se demande d'abord si l'ordre compte, puis si les répétitions sont permises. Pour un événement « au moins un », on passe par le complémentaire : $P(\text{au moins un})=1-P(\text{aucun})$. Pour une disjonction de cas, on additionne en vérifiant que les cas sont disjoints et on contrôle qu'aucun n'a été oublié.`],
    ["Arbre pondéré et conditionnement", R`Dans un arbre, le poids d'une branche est une probabilité conditionnelle, la probabilité d'un chemin est le produit des poids rencontrés (formule des probabilités composées) et la somme des poids issus d'un même nœud vaut $1$. La probabilité d'un événement est la somme des probabilités des chemins qui y mènent.`],
    ["Probabilités totales et formule de Bayes", R`La formule des probabilités totales « remonte » dans l'arbre : on découpe selon un système complet pour calculer la probabilité d'un événement observé en dernier. La formule de Bayes « inverse » le conditionnement : connaissant $P_A(B)$, elle donne $P_B(A)$. Elle sert à interpréter un test, un diagnostic ou un indice.`],
    ["Indépendance : une égalité, pas une intuition", R`L'indépendance se vérifie par le calcul : $P(A\cap B)=P(A)P(B)$. Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants. Pour plusieurs événements, l'indépendance deux à deux ne suffit pas : il faut l'indépendance mutuelle, c'est-à-dire la factorisation de toutes les sous-familles. Quand l'énoncé précise que les épreuves sont indépendantes, on factorise directement.`],
    ["Événements infinis et limites", R`Pour une infinité d'épreuves, on encadre l'événement par des événements ne dépendant que des $n$ premières épreuves, puis on passe à la limite avec la continuité monotone. Exemple : « ne jamais obtenir face » est l'intersection décroissante des événements « pas de face en $n$ lancers », de probabilité $2^{-n}\to0$.`],
    ["La formule du crible", R`Pour $n$ événements, $P\left(\bigcup_{i=1}^nA_i\right)=\sum_{k=1}^n(-1)^{k+1}\sum_{i_1<\dots<i_k}P(A_{i_1}\cap\dots\cap A_{i_k})$. Elle est précieuse quand les intersections ont des probabilités symétriques, par exemple pour compter les permutations sans point fixe.`],
    ["Erreurs à éviter", R`Additionner des probabilités d'événements non disjoints ; confondre $P_A(B)$ et $P_B(A)$ ; supposer l'indépendance sans la justifier ; croire que la symétrie d'un tirage sans remise rend les tirages indépendants : les probabilités marginales sont les mêmes à chaque rang, mais pas les probabilités conditionnelles.`]
  ],
  methods: [
    R`Dénombrement : choisir ordre et répétition, identifier la structure (liste, arrangement, partie), puis compter cas favorables et cas possibles dans le même modèle.`,
    R`Probabilité d'un « au moins un » : passer au complémentaire.`,
    R`Résultat observé en dernier : arbre, probabilités totales, puis Bayes pour remonter à la cause.`,
    R`Indépendance : calculer $P(A\cap B)$ et le comparer à $P(A)P(B)$.`
  ],
  errors: [
    R`Écrire $P(A\cup B)=P(A)+P(B)$ sans disjonction.`,
    R`Confondre $P(A\mid B)$ et $P(B\mid A)$.`,
    R`Croire qu'« incompatibles » signifie « indépendants ».`
  ],
  counter: [
    R`Deux lancers d'une pièce équilibrée : $A$ « pile au premier », $B$ « pile au second » et $C$ « les deux résultats sont égaux » sont indépendants deux à deux mais pas mutuellement, car $P(A\cap B\cap C)=\frac14\neq\frac18$.`,
    R`Dans une suite infinie de lancers d'une pièce équilibrée, l'événement « toujours pile » a pour probabilité $0$ sans être impossible.`
  ],
  example: R`Une urne contient 3 boules rouges et 2 blanches. On tire deux boules sans remise : la probabilité d'obtenir deux rouges est $\dfrac35\times\dfrac24=\dfrac3{10}$.`,
  cards: [["Probabilités totales", "P(B) = Σ P(A_i)·P(B | A_i) pour un système complet (A_i)."], ["Formule de Bayes", "P(A | B) = P(B | A)·P(A) / P(B)."], ["Indépendance de A et B", "P(A ∩ B) = P(A)·P(B)."], ["Réunion de deux événements", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."], ["Probabilités composées", "P(A ∩ B) = P(A)·P(B | A)."]],
  auto: [
    [R`$P(A)=0{,}3$. Que vaut $P(\overline A)$ ?`, R`$0{,}7$`],
    [R`Combien de parties à $3$ éléments dans un ensemble à $5$ éléments ?`, R`$\binom53=10$`],
    [R`$P(A\cap B)=0{,}12$ et $P(B)=0{,}3$. Que vaut $P_B(A)$ ?`, R`$0{,}4$`],
    [R`Combien de listes de $3$ chiffres (de $0$ à $9$) sans répétition ?`, R`$10\times9\times8=720$`],
    [R`Deux événements indépendants vérifient quelle égalité ?`, R`$P(A\cap B)=P(A)P(B)$`],
    [R`On lance $3$ fois une pièce équilibrée. Probabilité d'obtenir au moins un pile ?`, R`$1-\dfrac18=\dfrac78$`],
    [R`$P(A)=0{,}5$, $P(B)=0{,}4$ et $A,B$ incompatibles. Que vaut $P(A\cup B)$ ?`, R`$0{,}9$`]
  ]
});

fill("prob-spaces", R`
I :: m :: Probabilités totales puis Bayes :: On choisit au hasard l'une de deux urnes, puis on y tire une boule. L'urne $U_1$ contient 3 boules rouges et 2 blanches ; l'urne $U_2$ contient 1 rouge et 4 blanches. Calculer la probabilité que la boule tirée soit rouge, puis la probabilité qu'elle provienne de $U_1$ sachant qu'elle est rouge. :: Faites un arbre : la première étape est le choix de l'urne. :: Pour la seconde question, utilisez la formule de Bayes. :: $(U_1,U_2)$ est un système complet avec $P(U_1)=P(U_2)=\dfrac12$. ;; $P(R)=\dfrac12\cdot\dfrac35+\dfrac12\cdot\dfrac15=\dfrac25$. ;; $P_R(U_1)=\dfrac{P(U_1)P_{U_1}(R)}{P(R)}=\dfrac{\frac12\cdot\frac35}{\frac25}=\dfrac34$. ;; La probabilité d'obtenir une boule rouge est $\dfrac25$ ; sachant qu'elle est rouge, elle vient de $U_1$ avec la probabilité $\dfrac34$.
F :: a :: Somme de deux dés :: Quelle est la probabilité que la somme de deux dés équilibrés lancés ensemble soit égale à $7$ ? :: Combien y a-t-il de couples ordonnés ? :: Listez ceux dont la somme vaut 7. :: L'univers contient $36$ couples équiprobables. ;; Les couples de somme $7$ sont $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$. ;; La probabilité vaut $\dfrac6{36}=\dfrac16$.
F :: a :: Au moins un six :: Quelle est la probabilité d'obtenir au moins un six en quatre lancers d'un dé équilibré ? :: Passez au complémentaire. :: Les lancers sont indépendants. :: L'événement contraire est « aucun six en quatre lancers ». ;; Il a pour probabilité $\left(\dfrac56\right)^4=\dfrac{625}{1296}$. ;; La probabilité cherchée est $1-\dfrac{625}{1296}=\dfrac{671}{1296}\approx0{,}518$.
F :: a :: Deux rois dans une main :: On tire simultanément 5 cartes dans un jeu de 32 cartes. Quelle est la probabilité d'obtenir exactement deux rois ? :: Le tirage est simultané : comptez des parties. :: Choisissez les rois, puis les trois autres cartes. :: Il y a $\binom{32}5=201\,376$ mains équiprobables. ;; Les mains favorables : $\binom42$ choix des rois et $\binom{28}3$ choix des trois autres cartes, soit $6\times3276=19\,656$. ;; La probabilité vaut $\dfrac{19\,656}{201\,376}=\dfrac{351}{3596}\approx0{,}0976$.
F :: a :: Réunion et complémentaire :: On donne $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$. Calculer $P(A\cup B)$ puis $P(\overline A\cap\overline B)$. :: Formule de la réunion. :: Lois de De Morgan. :: $P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7$. ;; $\overline A\cap\overline B=\overline{A\cup B}$, donc $P(\overline A\cap\overline B)=1-0{,}7=0{,}3$.
F :: a :: Probabilité composée :: On donne $P(A)=0{,}6$ et $P_A(B)=0{,}25$. Calculer $P(A\cap B)$, puis $P_B(A)$ sachant que $P(B)=0{,}3$. :: Définition du conditionnement. :: Utilisez à nouveau la définition, dans l'autre sens. :: $P(A\cap B)=P(A)P_A(B)=0{,}6\times0{,}25=0{,}15$. ;; $P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0{,}15}{0{,}3}=0{,}5$.
F :: c :: Indépendance ou non :: On donne $P(A)=\dfrac12$, $P(B)=\dfrac13$ et $P(A\cup B)=\dfrac23$. Les événements $A$ et $B$ sont-ils indépendants ? :: Calculez d'abord $P(A\cap B)$. :: Comparez-le à $P(A)P(B)$. :: $P(A\cap B)=P(A)+P(B)-P(A\cup B)=\dfrac12+\dfrac13-\dfrac23=\dfrac16$. ;; $P(A)P(B)=\dfrac16$ : les deux nombres sont égaux, donc $A$ et $B$ sont indépendants.
F :: a :: Mots de passe :: Un mot de passe de quatre chiffres est choisi au hasard (chaque chiffre de $0$ à $9$). Quelle est la probabilité que les quatre chiffres soient distincts ? :: Comptez les listes sans répétition. :: Comparez à $10^4$. :: Il y a $10^4$ mots de passe équiprobables. ;; Il y a $10\times9\times8\times7=5040$ mots à chiffres distincts. ;; La probabilité vaut $\dfrac{5040}{10\,000}=0{,}504$.
F :: a :: Exactement deux piles :: On lance trois fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement deux piles ? :: Comptez les positions des deux piles. :: Il y a $2^3$ issues. :: Il y a $2^3=8$ issues équiprobables. ;; Les issues favorables correspondent au choix de la place du seul face : $\binom32=3$. ;; La probabilité vaut $\dfrac38$.
I :: m :: Combien de lancers faut-il ? :: On lance une pièce équilibrée $n$ fois. Quel est le plus petit entier $n$ tel que la probabilité d'obtenir au moins un face soit supérieure ou égale à $0{,}99$ ? :: Passez au complémentaire. :: Résolvez $2^n\ge100$. :: $P(\text{au moins un face})=1-\dfrac1{2^n}$. ;; La condition $1-2^{-n}\ge0{,}99$ équivaut à $2^n\ge100$. ;; Comme $2^6=64<100\le128=2^7$, le plus petit entier convenable est $n=7$.
I :: a :: Réunion de trois événements :: On donne $P(A)=0{,}5$, $P(B)=0{,}4$, $P(C)=0{,}3$, $P(A\cap B)=0{,}2$, $P(A\cap C)=0{,}15$, $P(B\cap C)=0{,}1$ et $P(A\cap B\cap C)=0{,}05$. Calculer $P(A\cup B\cup C)$. :: Formule du crible à trois événements. :: Additionnez, retranchez, rajoutez. :: $P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)$. ;; $=1{,}2-0{,}45+0{,}05=0{,}8$.
I :: m :: Le paradoxe des anniversaires :: Dans un groupe de $n$ personnes, on suppose que les anniversaires sont indépendants et uniformément répartis sur $365$ jours. Exprimer la probabilité $p_n$ qu'au moins deux personnes aient le même anniversaire, puis donner une valeur approchée de $p_{23}$. :: Passez au complémentaire : tous les anniversaires distincts. :: Comptez les listes sans répétition de $n$ jours. :: Il y a $365^n$ listes équiprobables. ;; Les listes à jours distincts sont au nombre de $365\times364\times\dots\times(365-n+1)$. ;; Donc $p_n=1-\dfrac{365\times364\times\dots\times(365-n+1)}{365^n}=1-\prod_{k=0}^{n-1}\left(1-\dfrac k{365}\right)$. ;; Numériquement $p_{23}\approx0{,}507$ : dès $23$ personnes, la probabilité dépasse $\dfrac12$.
I :: a :: Un test de dépistage :: Une maladie touche $1\,\%$ d'une population. Un test est positif dans $95\,\%$ des cas pour un malade et dans $5\,\%$ des cas pour une personne saine. Une personne dont le test est positif est-elle probablement malade ? Calculer la probabilité qu'elle le soit. :: Notez $M$ « malade » et $T$ « test positif ». :: Calculez $P(T)$ par les probabilités totales, puis appliquez Bayes. :: $P(T)=0{,}01\times0{,}95+0{,}99\times0{,}05=0{,}0095+0{,}0495=0{,}059$. ;; $P_T(M)=\dfrac{0{,}0095}{0{,}059}=\dfrac{19}{118}\approx0{,}161$. ;; Malgré un test positif, la personne n'est malade qu'avec une probabilité d'environ $16\,\%$ : la maladie est rare, les faux positifs dominent.
I :: a :: Trois boules sans remise :: Une urne contient 5 boules blanches et 3 noires. On tire successivement et sans remise trois boules. Quelle est la probabilité qu'elles soient toutes de la même couleur ? :: Distinguez le cas des trois blanches et celui des trois noires. :: Probabilités composées. :: $P(\text{trois blanches})=\dfrac58\cdot\dfrac47\cdot\dfrac36=\dfrac5{28}$. ;; $P(\text{trois noires})=\dfrac38\cdot\dfrac27\cdot\dfrac16=\dfrac1{56}$. ;; Les deux cas sont disjoints : la probabilité vaut $\dfrac{10}{56}+\dfrac1{56}=\dfrac{11}{56}$.
I :: p :: Indépendance deux à deux, pas mutuelle :: On lance deux fois une pièce équilibrée. Soient $A$ « pile au premier lancer », $B$ « pile au second » et $C$ « les deux lancers donnent le même résultat ». Montrer que ces événements sont indépendants deux à deux mais pas mutuellement. :: Écrivez les événements comme parties de $\{P,F\}^2$. :: Calculez $P(A\cap B\cap C)$. :: Avec $\Omega=\{P,F\}^2$ équiprobable, $A=\{PP,PF\}$, $B=\{PP,FP\}$, $C=\{PP,FF\}$, chacun de probabilité $\dfrac12$. ;; Les intersections deux à deux valent toutes $\{PP\}$ de probabilité $\dfrac14=\dfrac12\cdot\dfrac12$ : l'indépendance deux à deux est vérifiée. ;; Mais $A\cap B\cap C=\{PP\}$ a pour probabilité $\dfrac14\neq\dfrac18=P(A)P(B)P(C)$. ;; Les trois événements ne sont donc pas mutuellement indépendants.
I :: m :: Le problème de Monty Hall :: Un candidat choisit une porte parmi trois, dont une cache une voiture. Le présentateur, qui sait où elle est, ouvre une autre porte vide, puis propose de changer de choix. Quelle stratégie maximise la probabilité de gagner ? :: Séparez les cas selon que le choix initial est bon ou non. :: Le présentateur n'a pas de choix si le candidat a désigné une mauvaise porte. :: Le choix initial est la bonne porte avec la probabilité $\dfrac13$. ;; Si on garde sa porte, on gagne exactement dans ce cas : probabilité $\dfrac13$. ;; Si on change, on gagne exactement quand le choix initial était mauvais, car la porte restante cache alors la voiture : probabilité $\dfrac23$. ;; Il faut changer de porte : on gagne avec la probabilité $\dfrac23$.
I :: a :: Un full dans une main de 32 cartes :: On tire simultanément 5 cartes dans un jeu de 32 cartes. Quelle est la probabilité d'obtenir un full (trois cartes d'une même hauteur et deux d'une autre) ? :: Choisissez la hauteur du brelan, puis celle de la paire. :: Choisissez ensuite les couleurs. :: Il y a $\binom{32}5=201\,376$ mains équiprobables. ;; On choisit la hauteur du brelan ($8$ façons) et ses trois couleurs ($\binom43=4$), puis la hauteur de la paire ($7$ façons) et ses deux couleurs ($\binom42=6$). ;; Il y a $8\times4\times7\times6=1344$ fulls, d'où la probabilité $\dfrac{1344}{201\,376}=\dfrac{42}{6293}\approx0{,}0067$.
I :: d :: Minorer une intersection :: On donne $P(A)=0{,}9$ et $P(B)=0{,}8$. Montrer que $P(A\cap B)\ge0{,}7$ et décrire un cas d'égalité. :: Utilisez $P(A\cup B)\le1$. :: Quand a-t-on $P(A\cup B)=1$ ? :: $P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge0{,}9+0{,}8-1=0{,}7$. ;; L'égalité a lieu exactement quand $P(A\cup B)=1$, par exemple si $A\cup B=\Omega$. ;; Ainsi $P(A\cap B)\ge0{,}7$, avec égalité lorsque $A\cup B=\Omega$.
A :: d :: Complémentaires indépendants :: Montrer que si $A$ et $B$ sont indépendants, alors $\overline A$ et $\overline B$ le sont aussi. :: Écrivez $\overline A\cap\overline B$ comme complémentaire d'une réunion. :: Développez $(1-P(A))(1-P(B))$. :: $P(\overline A\cap\overline B)=1-P(A\cup B)=1-P(A)-P(B)+P(A\cap B)$. ;; Par indépendance, $P(A\cap B)=P(A)P(B)$, donc ce nombre vaut $1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))$. ;; C'est $P(\overline A)P(\overline B)$ : les événements $\overline A$ et $\overline B$ sont indépendants.
A :: d :: Ne jamais obtenir face :: On lance indéfiniment une pièce équilibrée. Montrer que la probabilité de ne jamais obtenir face est nulle. :: Notez $A_n$ « pas de face dans les $n$ premiers lancers ». :: Utilisez la continuité monotone. :: La suite $(A_n)$ est décroissante et $P(A_n)=\dfrac1{2^n}$. ;; L'événement « jamais face » est $\bigcap_nA_n$. ;; Par continuité monotone, sa probabilité vaut $\lim_{n\to+\infty}2^{-n}=0$.
A :: s :: Le problème des chapeaux :: Les $n$ chapeaux de $n$ personnes sont redistribués au hasard (permutation uniforme). Montrer que la probabilité que personne ne retrouve son chapeau est $\sum_{k=0}^n\dfrac{(-1)^k}{k!}$, puis calculer sa limite quand $n\to+\infty$. :: Notez $A_i$ « la personne $i$ retrouve son chapeau » et utilisez la formule du crible. :: Calculez $P(A_{i_1}\cap\dots\cap A_{i_k})$. :: Pour $k$ indices fixés, $P(A_{i_1}\cap\dots\cap A_{i_k})=\dfrac{(n-k)!}{n!}$. ;; Il y a $\binom nk$ tels choix d'indices, et $\binom nk\dfrac{(n-k)!}{n!}=\dfrac1{k!}$. ;; La formule du crible donne $P\left(\bigcup_iA_i\right)=\sum_{k=1}^n\dfrac{(-1)^{k+1}}{k!}$. ;; La probabilité cherchée est donc $1-\sum_{k=1}^n\dfrac{(-1)^{k+1}}{k!}=\sum_{k=0}^n\dfrac{(-1)^k}{k!}$, de limite $e^{-1}\approx0{,}368$.
A :: m :: L'urne de Pólya :: Une urne contient une boule rouge et une noire. On tire une boule, on la remet avec une autre de la même couleur, puis on tire de nouveau. Calculer la probabilité que la seconde boule soit rouge, puis la probabilité que la première ait été rouge sachant que la seconde est rouge. :: Faites un arbre à deux étapes. :: Après un premier tirage rouge, l'urne contient 2 rouges et 1 noire. :: $P(R_2)=P(R_1)P_{R_1}(R_2)+P(N_1)P_{N_1}(R_2)=\dfrac12\cdot\dfrac23+\dfrac12\cdot\dfrac13=\dfrac12$. ;; $P_{R_2}(R_1)=\dfrac{P(R_1)P_{R_1}(R_2)}{P(R_2)}=\dfrac{\frac12\cdot\frac23}{\frac12}=\dfrac23$. ;; La seconde boule est rouge avec la probabilité $\dfrac12$, et la première l'était alors avec la probabilité $\dfrac23$.
A :: m :: Le premier six gagne :: Deux joueurs lancent à tour de rôle un dé équilibré, le joueur $A$ commençant. Le premier qui obtient un six gagne. Quelle est la probabilité que $A$ gagne ? :: $A$ gagne au lancer $1$, $3$, $5$, etc. :: Sommez une série géométrique. :: $A$ gagne au $(2m+1)$-ième lancer s'il y a eu $2m$ échecs puis un six : probabilité $\left(\dfrac56\right)^{2m}\dfrac16$. ;; Ces événements sont disjoints : $P(A\text{ gagne})=\dfrac16\sum_{m\ge0}\left(\dfrac{25}{36}\right)^m=\dfrac16\cdot\dfrac1{1-\frac{25}{36}}$. ;; La probabilité vaut $\dfrac16\cdot\dfrac{36}{11}=\dfrac6{11}$, supérieure à $\dfrac12$ : commencer est un avantage.
A :: s :: Trois machines, une pièce défectueuse :: Trois machines produisent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces d'une usine, avec des proportions de pièces défectueuses de $2\,\%$, $3\,\%$ et $5\,\%$. Une pièce prélevée au hasard est défectueuse : quelle est la probabilité qu'elle provienne de la troisième machine ? :: Les trois machines forment un système complet. :: Probabilités totales au dénominateur, puis Bayes. :: $P(D)=0{,}5\times0{,}02+0{,}3\times0{,}03+0{,}2\times0{,}05=0{,}01+0{,}009+0{,}01=0{,}029$. ;; $P_D(M_3)=\dfrac{0{,}2\times0{,}05}{0{,}029}=\dfrac{0{,}01}{0{,}029}=\dfrac{10}{29}$. ;; La probabilité vaut $\dfrac{10}{29}\approx0{,}345$ : la troisième machine, pourtant la moins active, produit plus d'un tiers des défauts.
`);

/* ───────── Variables aléatoires finies ───────── */
course({
  id: "prob-finite-rv", title: "Variables aléatoires finies : espérance, variance et lois usuelles", category: "Probabilités", level: "L1",
  summary: "Décrire la loi d'une variable aléatoire finie, calculer espérance et variance, reconnaître les lois uniforme, de Bernoulli, binomiale et hypergéométrique, et majorer des écarts avec Markov et Bienaymé-Tchebychev.",
  needs: ["prob-spaces"],
  defs: [
    ["Variable aléatoire finie", R`Une application $X:\Omega\to\mathbb R$ ne prenant qu'un nombre fini de valeurs. Sa loi est la donnée des $P(X=x)$ pour $x\in X(\Omega)$ : ces nombres sont positifs de somme $1$.`],
    ["Fonction de répartition", R`$F_X(x)=P(X\le x)$ : elle est croissante, continue à droite, de limite $0$ en $-\infty$ et $1$ en $+\infty$.`],
    ["Espérance", R`$E(X)=\sum_{x\in X(\Omega)}xP(X=x)$ : la valeur moyenne de $X$ sur un grand nombre d'expériences.`],
    ["Variance et écart type", R`$V(X)=E\big((X-E(X))^2\big)$ et $\sigma(X)=\sqrt{V(X)}$ : ils mesurent la dispersion autour de la moyenne.`],
    ["Covariance", R`$\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)=E(XY)-E(X)E(Y)$.`],
    ["Lois usuelles", R`Uniforme sur $\{1,\dots,n\}$ ; Bernoulli $\mathcal B(p)$ : $P(X=1)=p$, $P(X=0)=1-p$ ; binomiale $\mathcal B(n,p)$ : $P(X=k)=\binom nkp^k(1-p)^{n-k}$ ; hypergéométrique $\mathcal H(N,K,n)$ : $P(X=k)=\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$.`]
  ],
  props: [
    R`Transfert : $E(f(X))=\sum_xf(x)P(X=x)$, sans avoir besoin de la loi de $f(X)$.`,
    R`Linéarité : $E(aX+bY+c)=aE(X)+bE(Y)+c$, sans aucune hypothèse d'indépendance.`,
    R`Koenig-Huygens : $V(X)=E(X^2)-E(X)^2$ ; de plus $V(aX+b)=a^2V(X)$.`,
    R`Si $X$ et $Y$ sont indépendantes, $E(XY)=E(X)E(Y)$, $\operatorname{Cov}(X,Y)=0$ et $V(X+Y)=V(X)+V(Y)$ ; en général $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.`,
    R`Si $X\sim\mathcal B(n,p)$, $E(X)=np$ et $V(X)=np(1-p)$. Si $X\sim\mathcal H(N,K,n)$, $E(X)=n\dfrac KN$.`,
    R`Uniforme sur $\{1,\dots,n\}$ : $E(X)=\dfrac{n+1}2$ et $V(X)=\dfrac{n^2-1}{12}$.`,
    R`Pour $X$ à valeurs dans $\mathbb N$, $E(X)=\sum_{k\ge1}P(X\ge k)$.`
  ],
  theorems: [
    ["Formule de Koenig-Huygens", R`Pour toute variable aléatoire finie $X$, $V(X)=E(X^2)-E(X)^2$.`, [
      ["Développement", R`Posons $m=E(X)$. Alors $(X-m)^2=X^2-2mX+m^2$.`],
      ["Linéarité", R`$V(X)=E(X^2)-2mE(X)+m^2=E(X^2)-2m^2+m^2$.`],
      ["Conclusion", R`D'où $V(X)=E(X^2)-m^2$.`]]],
    ["Espérance et variance de la loi binomiale", R`Si $X\sim\mathcal B(n,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$.`, [
      ["Somme d'indicatrices", R`$X$ a la loi de $S=X_1+\dots+X_n$, où les $X_i$ sont des variables de Bernoulli indépendantes de paramètre $p$ (le $i$-ème succès).`],
      ["Espérance", R`$E(X_i)=p$, donc $E(S)=np$ par linéarité.`],
      ["Variance", R`$V(X_i)=p-p^2=p(1-p)$ et l'indépendance donne $V(S)=\sum_iV(X_i)=np(1-p)$.`]]],
    ["Inégalités de Markov et de Bienaymé-Tchebychev", R`Si $X\ge0$ et $a>0$, $P(X\ge a)\le\dfrac{E(X)}a$. Pour toute variable $X$ et tout $\varepsilon>0$, $P(|X-E(X)|\ge\varepsilon)\le\dfrac{V(X)}{\varepsilon^2}$.`, [
      ["Markov", R`Comme $X\ge0$, on a $a\,\mathbf 1_{\{X\ge a\}}\le X$. En prenant l'espérance, $aP(X\ge a)\le E(X)$.`],
      ["Application à l'écart", R`On applique Markov à la variable positive $(X-E(X))^2$ avec le réel $\varepsilon^2$.`],
      ["Conclusion", R`$P(|X-E(X)|\ge\varepsilon)=P\big((X-E(X))^2\ge\varepsilon^2\big)\le\dfrac{V(X)}{\varepsilon^2}$.`]]],
    ["Variance d'une somme", R`$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$, et $\operatorname{Cov}(X,Y)=0$ si $X$ et $Y$ sont indépendantes.`, [
      ["Développement", R`$(X+Y-E(X)-E(Y))^2=(X-E(X))^2+(Y-E(Y))^2+2(X-E(X))(Y-E(Y))$.`],
      ["Espérance", R`La linéarité donne $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.`],
      ["Indépendance", R`Si $X$ et $Y$ sont indépendantes, $E(XY)=\sum_{x,y}xyP(X=x)P(Y=y)=E(X)E(Y)$, donc la covariance est nulle.`]]]
  ],
  sections: [
    ["Décrire une variable aléatoire", R`Pour décrire $X$, on détermine d'abord l'ensemble $X(\Omega)$ des valeurs possibles, puis $P(X=x)$ pour chacune, et l'on vérifie que la somme vaut $1$. Un tableau de loi est la réponse complète à la question « donner la loi de $X$ ».`],
    ["Espérance : une moyenne pondérée", R`L'espérance est linéaire, ce qui permet souvent d'éviter de calculer une loi : on écrit $X$ comme somme d'indicatrices $X=\sum_i\mathbf 1_{A_i}$ et on utilise $E(\mathbf 1_A)=P(A)$. Cette méthode fonctionne même quand les événements ne sont pas indépendants.`],
    ["Variance : mesurer la dispersion", R`En pratique, on calcule $V(X)=E(X^2)-E(X)^2$. La variance n'est pas linéaire : $V(aX+b)=a^2V(X)$, et $V(X+Y)=V(X)+V(Y)$ exige $\operatorname{Cov}(X,Y)=0$, par exemple par indépendance.`],
    ["Reconnaître une loi usuelle", R`Binomiale : nombre de succès dans $n$ épreuves indépendantes identiques (tirages avec remise). Hypergéométrique : nombre d'éléments d'un type dans un tirage simultané (sans remise). Uniforme : toutes les valeurs sont équiprobables. Avant d'appliquer une formule, on justifie le modèle : indépendance, probabilité de succès constante.`],
    ["Avec ou sans remise", R`Dans un tirage avec remise de $n$ boules, le nombre de boules rouges suit $\mathcal B(n,K/N)$ ; sans remise, il suit $\mathcal H(N,K,n)$. L'espérance est la même, $n\dfrac KN$, mais la variance sans remise est plus petite : $nf(1-f)\dfrac{N-n}{N-1}$ avec $f=\dfrac KN$.`],
    ["Inégalités de concentration", R`Markov borne la probabilité qu'une variable positive soit grande à partir de sa seule moyenne ; Bienaymé-Tchebychev borne l'écart à la moyenne à partir de la variance. Ces bornes sont souvent grossières mais universelles : elles servent surtout à démontrer des convergences.`],
    ["Indépendance de variables", R`$X$ et $Y$ sont indépendantes si, pour tous $x$ et $y$, $P(X=x,Y=y)=P(X=x)P(Y=y)$. Une covariance nulle est nécessaire mais jamais suffisante : $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$ le montrent.`],
    ["Erreurs fréquentes", R`Écrire $E(f(X))=f(E(X))$ (faux dès que $f$ n'est pas affine), oublier le carré dans $V(aX)=a^2V(X)$, appliquer la loi binomiale à des tirages sans remise, additionner des variances de variables non indépendantes.`]
  ],
  methods: [
    R`Pour une loi : lister $X(\Omega)$, calculer chaque $P(X=x)$, vérifier que la somme vaut $1$.`,
    R`Pour une espérance difficile : écrire $X$ comme somme d'indicatrices.`,
    R`Pour une variance : $E(X^2)-E(X)^2$ ; pour une somme, vérifier l'indépendance avant d'additionner.`,
    R`Pour la loi d'un maximum ou d'un minimum : calculer $P(X\le k)$ ou $P(X\ge k)$, puis différencier.`
  ],
  errors: [
    R`Écrire $E(1/X)=1/E(X)$.`,
    R`Écrire $V(X+Y)=V(X)+V(Y)$ sans indépendance.`,
    R`Utiliser la loi binomiale pour un tirage sans remise.`
  ],
  counter: [
    R`$X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$ ont une covariance nulle sans être indépendantes.`,
    R`Pour $X$ uniforme sur $\{1,2\}$, $E(1/X)=\frac34\neq\frac23=\frac1{E(X)}$.`
  ],
  example: R`Un dé équilibré donne $E(X)=\dfrac72$ et $V(X)=\dfrac{35}{12}$.`,
  cards: [["Koenig-Huygens", "V(X) = E(X²) − E(X)²"], ["Loi binomiale B(n, p)", "E = np ; V = np(1 − p)"], ["Bienaymé-Tchebychev", "P(|X − E(X)| ≥ ε) ≤ V(X)/ε²"], ["Variance d'une somme", "V(X+Y) = V(X) + V(Y) + 2 Cov(X, Y)"], ["Linéarité de l'espérance", "E(aX + bY + c) = aE(X) + bE(Y) + c, sans indépendance."]],
  auto: [
    [R`$X\sim\mathcal B(10;0{,}3)$. Que valent $E(X)$ et $V(X)$ ?`, R`$3$ et $2{,}1$`],
    [R`$E(X)=2$ et $V(X)=3$. Que vaut $V(2X+1)$ ?`, R`$12$`],
    [R`Espérance d'un dé équilibré ?`, R`$\dfrac72$`],
    [R`$X\sim\mathcal B(4;0{,}5)$. Que vaut $P(X=2)$ ?`, R`$\dfrac38$`],
    [R`Quelle formule donne $V(X)$ à partir de $E(X^2)$ ?`, R`$V(X)=E(X^2)-E(X)^2$`],
    [R`$V(X)=4$. Que vaut l'écart type de $X$ ?`, R`$2$`],
    [R`$E(X)=3$. Que vaut $E(4X-1)$ ?`, R`$11$`]
  ]
});

fill("prob-finite-rv", R`
I :: m :: Loi du maximum de deux dés à quatre faces :: On lance deux dés équilibrés à quatre faces numérotées de $1$ à $4$. Soit $X$ le plus grand des deux résultats. Déterminer la loi de $X$, puis son espérance et sa variance. :: Calculez d'abord $P(X\le k)$. :: Déduisez $P(X=k)$ par différence. :: $P(X\le k)=\dfrac{k^2}{16}$, donc $P(X=k)=\dfrac{k^2-(k-1)^2}{16}=\dfrac{2k-1}{16}$, soit $\dfrac1{16},\dfrac3{16},\dfrac5{16},\dfrac7{16}$ pour $k=1,2,3,4$. ;; $E(X)=\dfrac{1\cdot1+2\cdot3+3\cdot5+4\cdot7}{16}=\dfrac{50}{16}=\dfrac{25}8$. ;; $E(X^2)=\dfrac{1+4\cdot3+9\cdot5+16\cdot7}{16}=\dfrac{170}{16}=\dfrac{85}8$. ;; $V(X)=\dfrac{85}8-\dfrac{625}{64}=\dfrac{55}{64}$.
F :: a :: Espérance et variance d'une loi donnée :: La variable $X$ prend les valeurs $0$, $1$ et $2$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Calculer $E(X)$, $V(X)$ et $\sigma(X)$. :: Calculez $E(X)$ puis $E(X^2)$. :: Koenig-Huygens. :: $E(X)=0\times0{,}2+1\times0{,}5+2\times0{,}3=1{,}1$. ;; $E(X^2)=0{,}5+4\times0{,}3=1{,}7$, donc $V(X)=1{,}7-1{,}21=0{,}49$. ;; L'écart type vaut $\sigma(X)=\sqrt{0{,}49}=0{,}7$.
F :: a :: Loi binomiale : moments :: Soit $X\sim\mathcal B(10;0{,}3)$. Calculer $E(X)$, $V(X)$ et $P(X=0)$. :: Formules du cours. :: Pour $P(X=0)$, un seul terme de la somme. :: $E(X)=np=10\times0{,}3=3$. ;; $V(X)=np(1-p)=10\times0{,}3\times0{,}7=2{,}1$. ;; $P(X=0)=0{,}7^{10}\approx0{,}0282$.
F :: a :: Une probabilité binomiale :: Soit $X\sim\mathcal B\left(5,\dfrac12\right)$. Calculer $P(X=2)$. :: Formule de la loi binomiale. :: $\binom52=10$. :: $P(X=2)=\binom52\left(\dfrac12\right)^2\left(\dfrac12\right)^3=\dfrac{10}{32}$. ;; La probabilité vaut $\dfrac5{16}$.
F :: a :: Transformation affine :: On donne $E(X)=1{,}1$ et $V(X)=0{,}49$. Calculer l'espérance, la variance et l'écart type de $Y=3X-2$. :: L'espérance est linéaire. :: Dans la variance, le facteur est élevé au carré. :: $E(Y)=3E(X)-2=1{,}3$. ;; $V(Y)=3^2V(X)=9\times0{,}49=4{,}41$. ;; $\sigma(Y)=\sqrt{4{,}41}=2{,}1=3\sigma(X)$.
F :: a :: Le dé équilibré :: Soit $X$ le résultat d'un dé équilibré à six faces. Calculer $E(X)$ et $V(X)$. :: Utilisez l'équiprobabilité. :: Calculez $E(X^2)$. :: $E(X)=\dfrac{1+2+\dots+6}6=\dfrac72$. ;; $E(X^2)=\dfrac{1+4+9+16+25+36}6=\dfrac{91}6$. ;; $V(X)=\dfrac{91}6-\dfrac{49}4=\dfrac{182-147}{12}=\dfrac{35}{12}$.
F :: c :: Loi uniforme discrète :: Soit $X$ uniforme sur $\{1,\dots,10\}$. Calculer $E(X)$ et $V(X)$ avec les formules du cours. :: Écrivez $E(X)=\dfrac{n+1}2$ avec $n=10$. :: Écrivez $V(X)=\dfrac{n^2-1}{12}$. :: $E(X)=\dfrac{10+1}2=\dfrac{11}2$. ;; $V(X)=\dfrac{10^2-1}{12}=\dfrac{99}{12}=\dfrac{33}4$.
F :: a :: Un jeu de hasard :: On mise $2$ euros pour lancer un dé équilibré : on reçoit $6$ euros si le résultat est $6$, et rien sinon. Calculer l'espérance du gain net. Le jeu est-il équitable ? :: Le gain net vaut $6-2$ ou $-2$. :: Pondérez par les probabilités. :: Le gain net vaut $4$ avec la probabilité $\dfrac16$ et $-2$ avec la probabilité $\dfrac56$. ;; $E(G)=\dfrac46-\dfrac{10}6=-1$. ;; Le gain moyen est de $-1$ euro par partie : le jeu n'est pas équitable.
F :: a :: Tirage simultané de boules :: Une urne contient 4 boules rouges et 6 blanches. On tire simultanément 3 boules. Soit $X$ le nombre de rouges. Calculer $P(X=2)$ et $E(X)$. :: $X$ suit une loi hypergéométrique. :: $E(X)=n\dfrac KN$. :: $P(X=2)=\dfrac{\binom42\binom61}{\binom{10}3}=\dfrac{36}{120}=\dfrac3{10}$. ;; $E(X)=3\times\dfrac4{10}=\dfrac65$.
I :: a :: Une loi binomiale à seuil :: Soit $X\sim\mathcal B(20;0{,}1)$. Calculer $P(X=0)$ puis $P(X\ge2)$. :: Pour $P(X\ge2)$, passez au complémentaire. :: Le complémentaire contient $X=0$ et $X=1$. :: $P(X=0)=0{,}9^{20}\approx0{,}1216$. ;; $P(X=1)=20\times0{,}1\times0{,}9^{19}\approx0{,}2702$. ;; $P(X\ge2)=1-0{,}1216-0{,}2702\approx0{,}608$.
I :: m :: Avec ou sans remise :: Une urne contient 4 boules rouges et 6 blanches. On tire 3 boules. Comparer l'espérance et la variance du nombre de rouges selon que le tirage est simultané ou avec remise. :: Sans remise : loi hypergéométrique. Avec remise : loi binomiale. :: Variance hypergéométrique : $nf(1-f)\dfrac{N-n}{N-1}$. :: Avec remise, $X\sim\mathcal B(3;0{,}4)$ : $E(X)=1{,}2$ et $V(X)=3\times0{,}4\times0{,}6=0{,}72$. ;; Sans remise, $E(X)=3\times0{,}4=1{,}2$ et $V(X)=0{,}72\times\dfrac{10-3}{10-1}=0{,}72\times\dfrac79=0{,}56$. ;; L'espérance est la même ; la variance est plus petite sans remise, car les tirages se compensent.
I :: d :: Un moment factoriel binomial :: Soit $X\sim\mathcal B(n,p)$ avec $n\ge2$. Montrer que $E(X(X-1))=n(n-1)p^2$, puis retrouver $V(X)$. :: Utilisez $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$. :: Reconnaissez ensuite la formule du binôme. :: $E(X(X-1))=\sum_{k=2}^nk(k-1)\binom nkp^k(1-p)^{n-k}=n(n-1)p^2\sum_{k=2}^n\binom{n-2}{k-2}p^{k-2}(1-p)^{n-k}$. ;; La dernière somme vaut $(p+1-p)^{n-2}=1$, donc $E(X(X-1))=n(n-1)p^2$. ;; Alors $V(X)=E(X(X-1))+E(X)-E(X)^2=n(n-1)p^2+np-n^2p^2=np-np^2=np(1-p)$.
I :: a :: Fonction de répartition :: La variable $X$ prend les valeurs $1$, $2$ et $3$ avec les probabilités $\dfrac12$, $\dfrac13$ et $\dfrac16$. Donner sa fonction de répartition, puis $P(1<X\le3)$. :: $F(x)=P(X\le x)$ est une fonction en escalier. :: $P(a<X\le b)=F(b)-F(a)$. :: $F(x)=0$ si $x<1$ ; $F(x)=\dfrac12$ si $1\le x<2$ ; $F(x)=\dfrac56$ si $2\le x<3$ ; $F(x)=1$ si $x\ge3$. ;; $P(1<X\le3)=F(3)-F(1)=1-\dfrac12=\dfrac12$.
I :: m :: Points fixes d'une permutation :: On choisit une permutation de $\{1,\dots,n\}$ uniformément au hasard. Soit $X$ son nombre de points fixes. Calculer $E(X)$. :: Écrivez $X$ comme somme d'indicatrices. :: Les événements ne sont pas indépendants, mais la linéarité n'en a pas besoin. :: Posons $X=\sum_{i=1}^n\mathbf 1_{A_i}$ où $A_i$ est l'événement « $i$ est un point fixe ». ;; $P(A_i)=\dfrac{(n-1)!}{n!}=\dfrac1n$. ;; Par linéarité, $E(X)=n\times\dfrac1n=1$, quel que soit $n$.
I :: a :: Somme de deux binomiales :: Soient $X\sim\mathcal B\left(3,\dfrac12\right)$ et $Y\sim\mathcal B\left(2,\dfrac12\right)$ indépendantes. Quelle est la loi de $X+Y$ ? Calculer $P(X+Y=2)$, $E(X+Y)$ et $V(X+Y)$. :: $X$ compte les succès de $3$ épreuves, $Y$ ceux de $2$ autres. :: Les $5$ épreuves sont indépendantes. :: $X+Y$ compte les succès de $5$ épreuves indépendantes de même paramètre : $X+Y\sim\mathcal B\left(5,\dfrac12\right)$. ;; $P(X+Y=2)=\binom52\dfrac1{32}=\dfrac5{16}$. ;; $E(X+Y)=\dfrac52$ et $V(X+Y)=\dfrac54$.
I :: a :: Markov et Bienaymé-Tchebychev :: Une variable positive $X$ a pour espérance $2$. Majorer $P(X\ge10)$. Une variable $Y$ a pour espérance $100$ et pour écart type $10$ : majorer $P(|Y-100|\ge30)$. :: Markov pour la première, Bienaymé-Tchebychev pour la seconde. :: Pour la seconde, $V(Y)=100$. :: Markov : $P(X\ge10)\le\dfrac{E(X)}{10}=\dfrac15$. ;; Bienaymé-Tchebychev : $P(|Y-100|\ge30)\le\dfrac{V(Y)}{30^2}=\dfrac{100}{900}=\dfrac19$.
I :: c :: Attention à l'inverse de l'espérance :: Soit $X$ uniforme sur $\{1,2\}$. Comparer $E\left(\dfrac1X\right)$ et $\dfrac1{E(X)}$. :: Calculez les deux. :: Utilisez la formule de transfert. :: $E(X)=\dfrac32$, donc $\dfrac1{E(X)}=\dfrac23$. ;; $E\left(\dfrac1X\right)=\dfrac12\cdot1+\dfrac12\cdot\dfrac12=\dfrac34$. ;; Comme $\dfrac34\neq\dfrac23$, on a $E\left(\dfrac1X\right)\neq\dfrac1{E(X)}$ : l'espérance ne commute pas avec une fonction non affine.
A :: d :: Covariance nulle sans indépendance :: Soit $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$. Montrer que $\operatorname{Cov}(X,Y)=0$ mais que $X$ et $Y$ ne sont pas indépendantes. :: Calculez $E(XY)=E(X^3)$. :: Cherchez une case du tableau de loi qui contredit la factorisation. :: $E(X)=0$ et $E(XY)=E(X^3)=\dfrac{-1+0+1}3=0$, donc $\operatorname{Cov}(X,Y)=0-0=0$. ;; $P(X=1,Y=0)=0$ car $Y=0$ impose $X=0$. ;; Mais $P(X=1)P(Y=0)=\dfrac13\cdot\dfrac13=\dfrac19\neq0$ : les variables ne sont pas indépendantes.
A :: d :: La meilleure constante :: Soit $X$ une variable finie. Montrer que $c\mapsto E\big((X-c)^2\big)$ est minimale en $c=E(X)$, de minimum $V(X)$. :: Écrivez $X-c=(X-E(X))+(E(X)-c)$. :: Le terme croisé est d'espérance nulle. :: $(X-c)^2=(X-E(X))^2+2(E(X)-c)(X-E(X))+(E(X)-c)^2$. ;; En prenant l'espérance, le terme croisé disparaît car $E(X-E(X))=0$ : $E\big((X-c)^2\big)=V(X)+(E(X)-c)^2$. ;; Ce nombre est minimal, égal à $V(X)$, exactement pour $c=E(X)$.
A :: d :: Inégalité de Cauchy-Schwarz :: Soient $X$ et $Y$ deux variables finies. Montrer que $E(XY)^2\le E(X^2)E(Y^2)$. :: Étudiez $t\mapsto E\big((X+tY)^2\big)$. :: Ce trinôme du second degré en $t$ est positif. :: Pour tout réel $t$, $E\big((X+tY)^2\big)=E(X^2)+2tE(XY)+t^2E(Y^2)\ge0$. ;; Si $E(Y^2)>0$, ce trinôme positif a un discriminant négatif ou nul : $4E(XY)^2-4E(X^2)E(Y^2)\le0$. ;; Si $E(Y^2)=0$, alors $Y=0$ avec probabilité $1$ et l'inégalité est triviale. Dans tous les cas $E(XY)^2\le E(X^2)E(Y^2)$.
A :: s :: Le plus grand de deux numéros :: Une urne contient $n\ge2$ boules numérotées de $1$ à $n$. On tire simultanément deux boules et on note $X$ le plus grand numéro. Déterminer la loi de $X$ puis $E(X)$. :: Pour $X=k$, la boule $k$ est tirée avec l'une des $k-1$ plus petites. :: Utilisez $\sum_{k=2}^nk(k-1)=\dfrac{(n-1)n(n+1)}3$. :: Il y a $\binom n2$ tirages équiprobables et $P(X=k)=\dfrac{k-1}{\binom n2}$ pour $2\le k\le n$. ;; $E(X)=\dfrac{\sum_{k=2}^nk(k-1)}{\binom n2}=\dfrac{\frac{(n-1)n(n+1)}3}{\frac{n(n-1)}2}$. ;; Donc $E(X)=\dfrac{2(n+1)}3$.
A :: s :: La somme de deux dés quelconques :: Soient $X$ et $Y$ indépendantes et uniformes sur $\{1,\dots,n\}$. Donner la loi de $S=X+Y$, puis calculer $V(S)$ pour $n=6$. :: Pour $S=s$, comptez les couples $(x,y)$ avec $x+y=s$. :: La variance d'une somme indépendante est la somme des variances. :: Pour $2\le s\le2n$, le nombre de couples est $n-|s-(n+1)|$, donc $P(S=s)=\dfrac{n-|s-(n+1)|}{n^2}$ : une loi triangulaire. ;; Pour $n=6$, $P(S=7)=\dfrac6{36}=\dfrac16$. ;; Par indépendance, $V(S)=2V(X)=2\times\dfrac{6^2-1}{12}=\dfrac{35}6$.
A :: m :: Le plus petit de deux dés :: On lance deux dés équilibrés et on note $M$ le plus petit des deux résultats. Calculer $E(M)$ en utilisant $E(M)=\sum_{k\ge1}P(M\ge k)$. :: $M\ge k$ signifie que les deux résultats sont au moins égaux à $k$. :: Calculez $P(M\ge k)$ pour $k$ de $1$ à $6$. :: $P(M\ge k)=\left(\dfrac{7-k}6\right)^2$ pour $1\le k\le6$. ;; $E(M)=\dfrac{6^2+5^2+4^2+3^2+2^2+1^2}{36}=\dfrac{91}{36}$.
`);
})();
