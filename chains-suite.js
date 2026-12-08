/* Chaînes d'exercices du lycée et de Maths Expertes.
   Une ligne par exercice : voir fill() dans chains-core.js. Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { fill, extend } = window.MathEvoContentKit;
fill("term-equations", R`
I :: s :: Factoriser un polynôme de degré 3 :: Soit $P(x)=2x^3-3x^2-3x+2$. Vérifier que $-1$ est racine, factoriser $P$, résoudre $P(x)=0$ puis donner le signe de $P$. :: Factorisez par x + 1. :: Étudiez ensuite le trinôme restant. :: $P(-1)=-2-3+3+2=0$. ;; $P(x)=(x+1)(2x^2-5x+2)$, trinôme de racines $\tfrac12$ et $2$. ;; $S=\{-1,\tfrac12,2\}$ ; $P$ est négatif avant $-1$, positif sur $]-1,\tfrac12[$, négatif sur $]\tfrac12,2[$ et positif après $2$.
F :: a :: Vérifier une racine :: Montrer que $1$ est racine de $x^3-2x^2-x+2$. :: Calculez la valeur en 1. :: Une racine annule le polynôme. :: $1-2-1+2=0$. ;; $1$ est bien racine, et le polynôme se factorise par $x-1$.
F :: m :: Racines par somme et produit :: Résoudre $x^2-7x+10=0$ sans discriminant. :: Cherchez deux nombres. :: Somme 7, produit 10. :: Les racines ont pour somme $7$ et pour produit $10$. ;; $S=\{2,5\}$.
F :: a :: Produit de trois facteurs :: Résoudre $x(x-3)(x+4)=0$. :: Produit nul. :: Un facteur au moins est nul. :: $x=0$, $x-3=0$ ou $x+4=0$. ;; $S=\{-4,0,3\}$.
F :: c :: Degré et coefficient dominant :: Donner le degré et le coefficient dominant de $(2x-1)(x^2+3)$. :: Multipliez les termes de plus haut degré. :: Les degrés s'ajoutent. :: Le terme de plus haut degré est $2x\times x^2=2x^3$. ;; Degré $3$, coefficient dominant $2$.
I :: m :: Différence de cubes :: Factoriser $x^3-8$ puis résoudre $x^3=8$. :: 2 est racine. :: Étudiez le discriminant du second facteur. :: $x^3-8=(x-2)(x^2+2x+4)$. ;; Le trinôme a un discriminant négatif : $S=\{2\}$.
I :: m :: Identification des coefficients :: Déterminer $a,b,c$ tels que $x^3+2x^2-5x-6=(x-2)(ax^2+bx+c)$, puis factoriser. :: Développez le second membre. :: Identifiez degré par degré. :: $a=1$, $b-2a=2$ donc $b=4$, et $c-2b=-5$ donc $c=3$ ; on vérifie $-2c=-6$. ;; $(x-2)(x^2+4x+3)=(x-2)(x+1)(x+3)$.
I :: s :: Signe d'un produit :: Étudier le signe de $(x-1)(x^2-4)$. :: Factorisez x² − 4. :: Tableau de signes. :: Les racines sont $-2$, $1$ et $2$. ;; Le produit est négatif sur $]-\infty,-2[$, positif sur $]-2,1[$, négatif sur $]1,2[$, positif sur $]2,+\infty[$.
I :: m :: Équation avec un quotient :: Résoudre $x+\dfrac6x=5$. :: Précisez la valeur interdite. :: Multipliez par x. :: Pour $x\neq0$ : $x^2-5x+6=0$. ;; $S=\{2,3\}$.
I :: p :: Ne pas perdre de solution :: Résoudre $x^3=4x$. :: Ne divisez pas par x. :: Factorisez. :: $x^3-4x=x(x-2)(x+2)=0$. ;; $S=\{-2,0,2\}$ ; diviser par $x$ ferait perdre $0$.
A :: d :: Factoriser x^n − 1 :: Démontrer que pour $n\ge1$ : $x^n-1=(x-1)(x^{n-1}+x^{n-2}+\dots+x+1)$. :: Développez le second membre. :: Les termes s'annulent deux à deux. :: $(x-1)\sum_{k=0}^{n-1}x^k=\sum_{k=1}^{n}x^k-\sum_{k=0}^{n-1}x^k$. ;; Il reste $x^n-1$.
A :: d :: Racine et factorisation :: Soit $P$ un polynôme et $a$ un réel tel que $P(a)=0$. Démontrer que $P(x)$ se factorise par $x-a$. :: Écrivez P(x) − P(a). :: Chaque x^k − a^k se factorise. :: $P(x)=P(x)-P(a)=\sum_kc_k(x^k-a^k)$. ;; Chaque $x^k-a^k$ est divisible par $x-a$ : $P(x)=(x-a)Q(x)$.
A :: s :: Racine imposée :: Déterminer $m$ pour que $2$ soit racine de $x^3+mx^2-4$, puis trouver toutes les racines réelles. :: Remplacez x par 2. :: Factorisez ensuite. :: $8+4m-4=0$ donne $m=-1$. ;; $x^3-x^2-4=(x-2)(x^2+x+2)$. ;; Le trinôme n'a pas de racine réelle : seule racine $2$.
A :: s :: Position de deux courbes :: Étudier la position de la courbe $y=x^3$ par rapport à la droite $y=3x-2$. :: Étudiez la différence. :: 1 est racine double. :: $x^3-3x+2=(x-1)^2(x+2)$. ;; La courbe est au-dessus de la droite pour $x>-2$, en dessous pour $x<-2$, et la touche en $x=1$.
`);

fill("trigonometry", R`
I :: s :: Étude de 2cos x + 1 :: Étudier $f(x)=2\cos x+1$ sur $[-\pi,\pi]$ : parité, variations, zéros et signe. :: La fonction cosinus est paire. :: Résolvez cos x = −1/2. :: $f$ est paire ; on l'étudie sur $[0,\pi]$, où $f'(x)=-2\sin x\le0$ : elle décroît de $3$ à $-1$. ;; $f(x)=0$ équivaut à $\cos x=-\tfrac12$, soit $x=\pm\dfrac{2\pi}3$. ;; $f$ est positive sur $\left[-\dfrac{2\pi}3,\dfrac{2\pi}3\right]$ et négative ailleurs.
F :: a :: Degrés et radians :: Convertir $135^\circ$ en radians. :: 180° correspond à π. :: Proportionnalité. :: $135\times\dfrac{\pi}{180}$. ;; $\dfrac{3\pi}4$.
F :: a :: Valeurs remarquables :: Donner $\cos\dfrac{2\pi}3$ et $\sin\dfrac{2\pi}3$. :: Utilisez π − π/3. :: Le cosinus change de signe. :: $\dfrac{2\pi}3=\pi-\dfrac\pi3$. ;; $\cos=-\dfrac12$ et $\sin=\dfrac{\sqrt3}2$.
F :: c :: Parité d'un produit :: La fonction $x\mapsto x\sin x$ est-elle paire ou impaire ? :: Calculez f(−x). :: Le sinus est impair. :: $f(-x)=(-x)\sin(-x)=x\sin x$. ;; Elle est paire.
F :: a :: Retrouver le sinus :: On sait que $\cos x=\dfrac35$ avec $x\in\left[0,\dfrac\pi2\right]$. Calculer $\sin x$. :: cos² + sin² = 1. :: Le sinus est positif ici. :: $\sin^2x=1-\dfrac9{25}=\dfrac{16}{25}$. ;; $\sin x=\dfrac45$.
F :: a :: Dériver sin 3x :: Dériver $x\mapsto\sin(3x)$. :: Fonction composée. :: Multipliez par la dérivée de 3x. :: La dérivée de $\sin u$ est $u'\cos u$. ;; On obtient $3\cos(3x)$.
F :: c :: Angles supplémentaires :: Simplifier $\cos(\pi-x)+\cos x$. :: Symétrie sur le cercle. :: cos(π − x) = −cos x. :: $\cos(\pi-x)=-\cos x$. ;; La somme est nulle.
I :: a :: Équation en sinus :: Résoudre $\sin x=\dfrac12$ sur $[0,2\pi]$. :: Placez les angles sur le cercle. :: Deux solutions. :: Les angles de sinus $\tfrac12$ sont $\dfrac\pi6$ et $\pi-\dfrac\pi6$. ;; $S=\left\{\dfrac\pi6,\dfrac{5\pi}6\right\}$.
I :: a :: Inéquation en cosinus :: Résoudre $\cos x\ge0$ sur $[-\pi,\pi]$. :: Abscisse positive sur le cercle. :: Bornes ±π/2. :: Le cosinus est l'abscisse du point du cercle. ;; $S=\left[-\dfrac\pi2,\dfrac\pi2\right]$.
I :: a :: Dériver un carré de cosinus :: Dériver $x\mapsto\cos^2x$. :: Forme u². :: u = cos x. :: $(u^2)'=2uu'$. ;; La dérivée est $-2\sin x\cos x$.
I :: p :: Toutes les solutions :: Résoudre dans $\mathbb R$ : $\cos x=\cos\dfrac\pi3$. :: Deux familles. :: N'oubliez pas la période. :: $x=\dfrac\pi3+2k\pi$ ou $x=-\dfrac\pi3+2k\pi$. ;; avec $k\in\mathbb Z$ : oublier la seconde famille est l'erreur classique.
I :: c :: Variations du sinus :: Donner les variations de la fonction sinus sur $[0,2\pi]$. :: Signe du cosinus. :: Deux changements. :: $\sin'=\cos$, positif sur $\left[0,\tfrac\pi2\right]$, négatif sur $\left[\tfrac\pi2,\tfrac{3\pi}2\right]$, positif ensuite. ;; Le sinus croît, décroît de $1$ à $-1$, puis croît.
I :: m :: Équation du second degré en sinus :: Résoudre $2\sin^2x-\sin x-1=0$ sur $[0,2\pi]$. :: Posez X = sin x. :: Racines 1 et −1/2. :: $2X^2-X-1=0$ donne $X=1$ ou $X=-\tfrac12$. ;; $S=\left\{\dfrac\pi2,\dfrac{7\pi}6,\dfrac{11\pi}6\right\}$.
A :: d :: Sinus et identité :: Démontrer que $\sin x\le x$ pour tout $x\ge0$. :: Étudiez x − sin x. :: Sa dérivée est positive. :: $g(x)=x-\sin x$ vérifie $g'(x)=1-\cos x\ge0$. ;; $g$ est croissante et $g(0)=0$, donc $g\ge0$.
A :: s :: Une équation sans formule :: Montrer que $x+\cos x=0$ a une unique solution réelle, entre $-\dfrac\pi2$ et $0$. :: Étudiez la monotonie. :: Valeurs aux bornes. :: $f(x)=x+\cos x$ est continue et $f'(x)=1-\sin x\ge0$, nulle seulement en des points isolés : strictement croissante. ;; $f\left(-\dfrac\pi2\right)<0<f(0)=1$. ;; Il y a une unique solution dans cet intervalle.
A :: d :: Limite fondamentale :: Déterminer la limite en $0$ de $\dfrac{\sin x}x$. :: Reconnaissez un taux d'accroissement. :: Dérivée du sinus en 0. :: $\dfrac{\sin x}{x}=\dfrac{\sin x-\sin0}{x-0}$. ;; La limite est $\cos0=1$.
A :: s :: Étude de sin x + cos x :: Étudier les variations de $x\mapsto\sin x+\cos x$ sur $[0,2\pi]$ et ses extremums. :: La dérivée est cos x − sin x. :: Elle s'annule en π/4 et 5π/4. :: La fonction croît sur $\left[0,\tfrac\pi4\right]$, décroît sur $\left[\tfrac\pi4,\tfrac{5\pi}4\right]$, puis croît. ;; Maximum $\sqrt2$, minimum $-\sqrt2$.
A :: c :: Période d'une somme :: Montrer que $x\mapsto\cos(2x)+\sin x$ est $2\pi$-périodique, et que $\pi$ n'est pas une période. :: Calculez f(x + 2π). :: Comparez f(π/2) et f(3π/2). :: $\cos(2x+4\pi)=\cos2x$ et $\sin(x+2\pi)=\sin x$. ;; $f\left(\tfrac\pi2\right)=0$ alors que $f\left(\tfrac{3\pi}2\right)=-2$ : $\pi$ n'est pas période.
`, ["m4-31"]);

fill("probability", R`
I :: s :: Deux tirages sans remise :: Une urne contient $5$ boules rouges et $3$ vertes. On en tire deux sans remise. Calculer la probabilité de deux rouges, d'une de chaque couleur, d'au moins une verte. :: Dressez un arbre. :: La composition change. :: Deux rouges : $\dfrac58\times\dfrac47=\dfrac5{14}$. ;; Une de chaque : $\dfrac58\times\dfrac37+\dfrac38\times\dfrac57=\dfrac{15}{28}$. ;; Au moins une verte : $1-\dfrac5{14}=\dfrac9{14}$.
F :: a :: Tirer une carte :: On tire une carte dans un jeu de $32$ cartes. Probabilité d'un cœur ? :: Équiprobabilité. :: 8 cœurs. :: $\dfrac8{32}$. ;; $\dfrac14$.
F :: a :: Événement contraire :: Même jeu de $32$ cartes : probabilité de ne pas tirer un as. :: Comptez les as. :: Passez au contraire. :: $P(\text{as})=\dfrac4{32}$. ;; $1-\dfrac18=\dfrac78$.
F :: a :: Deux dés :: On lance deux dés équilibrés. Probabilité que la somme vaille $12$ ? :: 36 couples. :: Un seul convient. :: Seul le couple $(6,6)$ donne $12$. ;; $\dfrac1{36}$.
F :: c :: Compléter une loi :: Une roue a quatre secteurs de probabilités $0{,}1$, $0{,}25$, $0{,}4$ et $p$. Calculer $p$. :: La somme vaut 1. :: Soustrayez. :: $p=1-0{,}1-0{,}25-0{,}4$. ;; $p=0{,}25$.
I :: s :: Tableau croisé :: Sur $100$ élèves, $60$ sont des filles ; $24$ filles et $10$ garçons font de la musique. On choisit un élève : probabilité qu'il fasse de la musique ; sachant qu'il en fait, qu'il s'agisse d'une fille. :: Additionnez les musiciens. :: Restreignez l'univers. :: $34$ élèves font de la musique : probabilité $0{,}34$. ;; Parmi eux, $24$ filles : $\dfrac{24}{34}=\dfrac{12}{17}$.
I :: m :: Au moins un six :: On lance un dé quatre fois. Probabilité d'obtenir au moins un six ? :: Contraire : aucun six. :: Lancers indépendants. :: $P(\text{aucun})=\left(\dfrac56\right)^4=\dfrac{625}{1296}$. ;; $P=\dfrac{671}{1296}$.
I :: c :: Tester l'indépendance :: $P(A)=0{,}3$, $P(B)=0{,}6$ et $P(A\cap B)=0{,}2$. Les événements sont-ils indépendants ? :: Calculez le produit. :: Comparez. :: $P(A)P(B)=0{,}18$. ;; Différent de $0{,}2$ : ils ne sont pas indépendants.
I :: a :: Loi du nombre de piles :: On lance deux fois une pièce équilibrée ; $X$ compte les piles. Donner la loi de $X$ et $E(X)$. :: Quatre issues. :: Valeurs 0, 1, 2. :: $P(X=0)=\tfrac14$, $P(X=1)=\tfrac12$, $P(X=2)=\tfrac14$. ;; $E(X)=1$.
I :: s :: Espérance d'un gain :: On paie $2$ € pour lancer un dé ; on reçoit en euros le résultat obtenu si celui-ci est pair, rien sinon. Le jeu est-il favorable ? :: Listez les gains possibles. :: Retirez la mise. :: Recette moyenne : $\dfrac{2+4+6}6=2$. ;; Le gain moyen est $2-2=0$ : le jeu est équitable.
I :: m :: Probabilités totales :: $70\%$ des colis partent par la route et arrivent à l'heure à $90\%$ ; les autres partent par avion et arrivent à l'heure à $98\%$. Probabilité qu'un colis arrive à l'heure ? :: Deux chemins. :: Additionnez. :: $0{,}7\times0{,}9+0{,}3\times0{,}98$. ;; $0{,}924$.
A :: s :: Jours de naissance distincts :: Trois personnes sont nées un jour de semaine choisi au hasard et indépendamment. Probabilité que les trois jours soient différents ? :: Comptez les triplets. :: 7 × 6 × 5. :: Il y a $7^3=343$ triplets, dont $7\times6\times5=210$ à jours distincts. ;; $\dfrac{210}{343}=\dfrac{30}{49}$.
A :: s :: Le premier qui obtient six :: Deux joueurs lancent un dé à tour de rôle ; le premier qui obtient $6$ gagne. Probabilité que le premier joueur gagne ? :: Après deux échecs, on recommence à l'identique. :: Notez p cette probabilité. :: $p=\dfrac16+\left(\dfrac56\right)^2p$. ;; $p=\dfrac{1/6}{1-25/36}=\dfrac6{11}$.
A :: p :: Changer de porte :: Un cadeau est derrière une porte sur trois. Vous choisissez ; l'animateur, qui sait où il est, ouvre une autre porte vide. Faut-il changer ? :: Quand gagnez-vous en changeant ? :: Étudiez votre premier choix. :: En changeant, on gagne exactement quand le premier choix était faux. ;; Probabilité $\dfrac23$ en changeant contre $\dfrac13$ en gardant : il faut changer.
A :: s :: Combien de lancers :: Combien de lancers d'une pièce équilibrée faut-il pour obtenir au moins un pile avec une probabilité d'au moins $0{,}99$ ? :: Contraire : que des faces. :: Puissances de 2. :: Il faut $1-\dfrac1{2^n}\ge0{,}99$, soit $2^n\ge100$. ;; $n=7$ lancers.
`);

fill("complex", R`
I :: s :: Tout sur un complexe :: Soit $z=\sqrt3+i$. Donner module, argument, formes trigonométrique et exponentielle, puis calculer $z^{12}$. :: Calculez le module d'abord. :: Utilisez la forme exponentielle pour la puissance. :: $|z|=2$ et $\arg z=\dfrac\pi6$. ;; $z=2\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)=2e^{i\pi/6}$. ;; $z^{12}=2^{12}e^{2i\pi}=4096$.
F :: a :: Arguments immédiats :: Donner un argument de $i$, de $-3$ et de $-2i$. :: Placez les points. :: Axes du repère. :: Ces points sont sur les axes. ;; Arguments $\dfrac\pi2$, $\pi$ et $-\dfrac\pi2$.
F :: a :: Module simple :: Calculer $|2-2i|$. :: Racine de la somme des carrés. :: 4 + 4. :: $\sqrt{4+4}=\sqrt8$. ;; $2\sqrt2$.
F :: a :: Revenir à la forme algébrique :: Écrire $3e^{i\pi/2}$ sous forme algébrique. :: e^{iθ} = cos θ + i sin θ. :: θ = π/2. :: $e^{i\pi/2}=i$. ;; $3i$.
F :: c :: Conjugué d'une exponentielle :: Quel est le conjugué de $e^{i\theta}$ ? :: Symétrie par rapport à l'axe réel. :: L'argument change de signe. :: $\overline{\cos\theta+i\sin\theta}=\cos\theta-i\sin\theta$. ;; C'est $e^{-i\theta}$.
I :: a :: Forme exponentielle :: Écrire $1-i\sqrt3$ sous forme exponentielle. :: Module 2. :: L'argument est négatif. :: $\cos\theta=\tfrac12$ et $\sin\theta=-\tfrac{\sqrt3}2$. ;; $2e^{-i\pi/3}$.
I :: a :: Produit d'exponentielles :: Calculer $(2e^{i\pi/4})(3e^{i\pi/12})$ et donner la forme algébrique. :: Modules multipliés, arguments ajoutés. :: π/4 + π/12 = π/3. :: Le produit vaut $6e^{i\pi/3}$. ;; $3+3i\sqrt3$.
I :: p :: Module négatif impossible :: L'écriture $-2e^{i\pi/3}$ est-elle une forme exponentielle ? La corriger. :: Un module est positif. :: −1 = e^{iπ}. :: Le facteur $-2$ n'est pas un module. ;; $-2e^{i\pi/3}=2e^{i4\pi/3}$.
I :: d :: Linéariser avec Euler :: Exprimer $\sin^2\theta$ en fonction de $\cos2\theta$ à l'aide des formules d'Euler. :: sin θ = (e^{iθ} − e^{−iθ})/2i. :: Développez le carré. :: $\sin^2\theta=-\dfrac14\left(e^{2i\theta}-2+e^{-2i\theta}\right)$. ;; $\sin^2\theta=\dfrac{1-\cos2\theta}2$.
I :: m :: Puissances réelles :: Pour quels entiers $n$ le nombre $(1+i)^n$ est-il réel ? :: Argument de 1+i. :: Un réel a un argument multiple de π. :: $\arg(1+i)^n=\dfrac{n\pi}4$. ;; Il faut $\dfrac{n\pi}4\in\pi\mathbb Z$ : $n$ multiple de $4$.
I :: a :: Rotation d'un point :: Quelle est l'image du point d'affixe $2+i$ par la rotation de centre $O$ et d'angle $\dfrac\pi2$ ? :: Multipliez par e^{iπ/2}. :: C'est i. :: $z'=i(2+i)$. ;; $z'=-1+2i$.
A :: d :: Cercle unité :: Montrer que si $|z|=1$, alors $z+\dfrac1z$ est réel et compris entre $-2$ et $2$. :: 1/z est le conjugué. :: Écrivez z = e^{iθ}. :: $z=e^{i\theta}$ donne $\dfrac1z=e^{-i\theta}$. ;; $z+\dfrac1z=2\cos\theta\in[-2,2]$.
A :: d :: Angle moitié :: Démontrer que $1+e^{i\theta}=2\cos\dfrac\theta2\,e^{i\theta/2}$. :: Mettez e^{iθ/2} en facteur. :: Formule d'Euler. :: $1+e^{i\theta}=e^{i\theta/2}\left(e^{-i\theta/2}+e^{i\theta/2}\right)$. ;; La parenthèse vaut $2\cos\dfrac\theta2$.
A :: d :: Somme des racines de l'unité :: Montrer que pour $n\ge2$ la somme des racines $n$-ièmes de l'unité est nulle. :: Somme géométrique. :: La raison n'est pas 1. :: Avec $\omega=e^{2i\pi/n}\neq1$ : $\sum_{k=0}^{n-1}\omega^k=\dfrac{1-\omega^n}{1-\omega}$. ;; Comme $\omega^n=1$, la somme est nulle.
A :: s :: Module d'une somme :: Calculer le module de $1+e^{i\pi/3}$. :: Utilisez l'angle moitié. :: cos π/6. :: $1+e^{i\pi/3}=2\cos\dfrac\pi6\,e^{i\pi/6}$. ;; Le module vaut $\sqrt3$.
`);

fill("exp-graphs", R`
F :: a :: Somme et multiple :: Avec $A=\begin{pmatrix}1&0\\2&3\end{pmatrix}$ et $B=\begin{pmatrix}4&1\\0&2\end{pmatrix}$, calculer $A+B$ et $3A$. :: Terme à terme. :: Chaque coefficient. :: $A+B=\begin{pmatrix}5&1\\2&5\end{pmatrix}$. ;; $3A=\begin{pmatrix}3&0\\6&9\end{pmatrix}$.
F :: c :: Matrice identité :: Que vaut $AI_2$ pour toute matrice carrée $A$ d'ordre $2$ ? :: Calculez un coefficient. :: Rôle du nombre 1. :: Le produit ligne par colonne ne conserve qu'un terme. ;; $AI_2=A$.
F :: c :: Degré dans la matrice :: La ligne d'un sommet dans la matrice d'adjacence d'un graphe simple est $(0,1,1,0,1)$. Quel est son degré ? :: Comptez les voisins. :: Somme de la ligne. :: Chaque $1$ désigne un voisin. ;; Le degré vaut $3$.
F :: a :: Compter les arêtes :: La somme de tous les coefficients de la matrice d'adjacence d'un graphe simple non orienté vaut $18$. Combien d'arêtes ? :: Chaque arête apparaît deux fois. :: La matrice est symétrique. :: La somme est le double du nombre d'arêtes. ;; $9$ arêtes.
F :: a :: Déterminant :: La matrice $\begin{pmatrix}3&1\\5&2\end{pmatrix}$ est-elle inversible ? :: ad − bc. :: Non nul. :: $3\times2-1\times5=1$. ;; Oui, car le déterminant est non nul.
I :: a :: Chemins de longueur 3 :: Un graphe en ligne relie $1-2-3$. Combien de chemins de longueur $3$ vont de $1$ à $2$ ? :: Calculez A³. :: Lisez la ligne 1, colonne 2. :: $A^2=\begin{pmatrix}1&0&1\\0&2&0\\1&0&1\end{pmatrix}$. ;; $A^3=\begin{pmatrix}0&2&0\\2&0&2\\0&2&0\end{pmatrix}$ : il y a $2$ chemins.
I :: a :: Deux pas d'une chaîne :: Avec $P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$ et $\pi_0=(1,0)$, calculer $\pi_1$ et $\pi_2$. :: πₙ₊₁ = πₙP. :: Vérifiez la somme. :: $\pi_1=(0{,}5\;;0{,}5)$. ;; $\pi_2=(0{,}35\;;0{,}65)$.
I :: m :: Loi stable :: Pour la même matrice $P$, déterminer la loi invariante. :: π = πP et somme 1. :: Une équation suffit. :: $a=0{,}5a+0{,}2b$ donne $5a=2b$. ;; $\pi=\left(\dfrac27,\dfrac57\right)$.
I :: c :: Graphe orienté :: La matrice d'adjacence d'un graphe orienté est-elle forcément symétrique ? :: Pensez à un seul arc. :: Sens unique. :: Un arc de $1$ vers $2$ donne $a_{12}=1$ mais $a_{21}=0$. ;; Non.
I :: p :: Matrice non inversible :: La matrice $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est-elle inversible ? Trouver une colonne non nulle $X$ telle que $AX=0$. :: Les lignes sont proportionnelles. :: Essayez (2,−1). :: Le déterminant vaut $4-4=0$. ;; $X=\begin{pmatrix}2\\-1\end{pmatrix}$ vérifie $AX=0$.
I :: s :: Connexité :: Un graphe à quatre sommets a pour arêtes $1-2$ et $3-4$. Est-il connexe ? Que deviennent les puissances de sa matrice entre $1$ et $3$ ? :: Peut-on aller de 1 à 3 ? :: Aucun chemin. :: Les sommets $1$ et $3$ ne sont reliés par aucune chaîne : le graphe n'est pas connexe. ;; Le coefficient $(1,3)$ de toutes les puissances de $A$ reste nul.
A :: d :: Inverse par une relation :: Une matrice vérifie $A^2=3A-2I$. Montrer que $A$ est inversible et exprimer $A^{-1}$. :: Isolez I. :: Factorisez par A. :: $A(3I-A)=2I$. ;; $A^{-1}=\dfrac12(3I-A)$.
A :: d :: Puissances par récurrence :: Pour $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$, démontrer que $A^n=\begin{pmatrix}2^n&2^n-1\\0&1\end{pmatrix}$. :: Récurrence. :: Calculez AⁿA. :: La formule est vraie pour $n=1$. ;; $A^{n}A=\begin{pmatrix}2^{n+1}&2^n+2^n-1\\0&1\end{pmatrix}$, soit la formule au rang $n+1$.
A :: d :: Sommets de degré impair :: Démontrer que le nombre de sommets de degré impair d'un graphe est pair. :: La somme des degrés est paire. :: Séparez pairs et impairs. :: La somme des degrés vaut deux fois le nombre d'arêtes. ;; La somme des degrés pairs est paire, donc celle des degrés impairs aussi : leur nombre est pair.
A :: s :: Limite d'une chaîne :: Avec $P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$, on note $a_n$ la probabilité d'être dans l'état $1$. Montrer que $a_{n+1}=0{,}3a_n+0{,}2$ et en déduire la limite. :: aₙ₊₁ = 0,5aₙ + 0,2(1 − aₙ). :: Suite arithmético-géométrique. :: $a_{n+1}=0{,}5a_n+0{,}2(1-a_n)=0{,}3a_n+0{,}2$. ;; $a_n-\dfrac27$ est géométrique de raison $0{,}3$, donc $a_n\to\dfrac27$.
`);
fill("sec-equations", R`
I :: s :: Inéquation produit avec tableau de signes :: Résoudre $(2x-1)(x+3)\le0$. :: Cherchez où chaque facteur s'annule. :: Dressez le tableau de signes. :: Les facteurs s'annulent en $\tfrac12$ et en $-3$. ;; Le produit est positif à l'extérieur et négatif entre ces deux valeurs. ;; $S=\left[-3,\tfrac12\right]$.
F :: a :: Équation simple :: Résoudre $5x-7=8$. :: Ajoutez 7. :: Divisez par 5. :: $5x=15$. ;; $S=\{3\}$.
F :: a :: Parenthèses :: Résoudre $2(x+3)=4x$. :: Développez. :: Regroupez les x. :: $2x+6=4x$, donc $6=2x$. ;; $S=\{3\}$.
F :: a :: Inéquation immédiate :: Résoudre $x+4\le9$. :: Retranchez 4. :: Le sens ne change pas. :: $x\le5$. ;; $S=]-\infty,5]$.
F :: c :: Deux solutions :: Résoudre $x^2=25$. :: Deux nombres ont ce carré. :: Pensez au négatif. :: $x=5$ ou $x=-5$. ;; $S=\{-5,5\}$.
F :: c :: Tester une solution :: Le nombre $2$ est-il solution de $3x-1=5$ ? :: Remplacez x. :: Comparez les deux membres. :: $3\times2-1=5$. ;; Oui.
I :: a :: Inconnue des deux côtés :: Résoudre $4x-3=2x+7$. :: Regroupez les x à gauche. :: Puis les nombres à droite. :: $2x=10$. ;; $S=\{5\}$.
I :: p :: Diviser par un négatif :: Résoudre $3-x\ge2x+9$. :: Regroupez les termes. :: Le sens change en divisant par −3. :: $-3x\ge6$. ;; $x\le-2$, soit $S=]-\infty,-2]$.
I :: m :: Équation avec fractions :: Résoudre $\dfrac{x+1}2-\dfrac x3=1$. :: Multipliez par 6. :: Distribuez le signe moins. :: $3(x+1)-2x=6$. ;; $S=\{3\}$.
I :: c :: Carré nul :: Résoudre $(x-2)^2=0$. :: Un carré nul. :: Une seule valeur. :: $x-2=0$. ;; $S=\{2\}$.
I :: a :: Double inégalité :: Résoudre $-1<2x+3\le7$. :: Retranchez 3 partout. :: Divisez par 2. :: $-4<2x\le4$. ;; $S=]-2,2]$.
I :: s :: Mettre en équation :: Le triple d'un nombre diminué de $5$ est égal à ce nombre augmenté de $9$. Quel est ce nombre ? :: Notez-le x. :: Traduisez la phrase. :: $3x-5=x+9$. ;; Le nombre est $7$.
I :: p :: Quotient nul :: Résoudre $\dfrac{2x+1}{x-3}=0$. :: Valeur interdite d'abord. :: Seul le numérateur compte. :: Il faut $x\neq3$ et $2x+1=0$. ;; $S=\left\{-\tfrac12\right\}$.
A :: c :: Inéquation avec un carré :: Résoudre $x^2\le16$. :: Factorisez x² − 16. :: Signe entre les racines. :: $(x-4)(x+4)\le0$. ;; $S=[-4,4]$, et non seulement $x\le4$.
A :: p :: Inéquation avec l'inverse :: Résoudre $\dfrac1x>2$. :: Ne multipliez pas par x sans connaître son signe. :: Réduisez au même dénominateur. :: $\dfrac{1-2x}{x}>0$. ;; Le quotient est positif entre ses valeurs charnières : $S=\left]0,\tfrac12\right[$.
A :: m :: Deux carrés égaux :: Résoudre $(x-3)^2=(2x+1)^2$. :: A² = B² équivaut à A = B ou A = −B. :: Deux équations. :: $x-3=2x+1$ donne $x=-4$ ; $x-3=-2x-1$ donne $x=\tfrac23$. ;; $S=\left\{-4,\tfrac23\right\}$.
A :: s :: Comparer deux tarifs :: Un tarif A coûte $20+0{,}5x$ euros pour $x$ kilomètres, un tarif B coûte $0{,}9x$ euros. À partir de quelle distance A est-il plus avantageux ? :: Écrivez A < B. :: Résolvez. :: $20+0{,}5x<0{,}9x$ équivaut à $20<0{,}4x$. ;; A est plus avantageux au-delà de $50$ km.
`);

fill("sec-vectors", R`
I :: s :: Reconnaître un carré :: Soient $A(1,1)$, $B(5,3)$ et $C(3,7)$ dans un repère orthonormé. Trouver $D$ tel que $ABCD$ soit un parallélogramme, puis préciser sa nature. :: Les diagonales ont le même milieu. :: Comparez les longueurs et testez Pythagore. :: Milieu de $[AC]$ : $(2,4)$, d'où $D(-1,5)$. ;; $AB=BC=\sqrt{20}$ : c'est un losange. ;; $AC^2=40=AB^2+BC^2$ : l'angle en $B$ est droit, donc $ABCD$ est un carré.
F :: a :: Coordonnées et norme :: Avec $A(2,-1)$ et $B(5,3)$, calculer $\overrightarrow{AB}$ et $AB$. :: Extrémité moins origine. :: Pythagore. :: $\overrightarrow{AB}(3,4)$. ;; $AB=5$.
F :: a :: Somme de vecteurs :: Calculer $u+v$ avec $u(1,2)$ et $v(3,-5)$. :: Coordonnée par coordonnée. :: Attention au signe. :: On additionne les abscisses puis les ordonnées. ;; $(4,-3)$.
F :: a :: Multiple d'un vecteur :: Donner les coordonnées de $3u$ avec $u(-2,1)$. :: Multipliez chaque coordonnée. :: Par 3. :: $3\times(-2)$ et $3\times1$. ;; $(-6,3)$.
F :: c :: Point sur une droite :: Le point $M(2,5)$ appartient-il à la droite $y=3x-1$ ? :: Remplacez x. :: Comparez à y. :: $3\times2-1=5$. ;; Oui.
F :: a :: Coefficient directeur :: Calculer le coefficient directeur de la droite passant par $(0,1)$ et $(2,5)$. :: Différence des y sur différence des x. :: Même ordre. :: $\dfrac{5-1}{2-0}$. ;; $2$.
I :: m :: Points alignés :: Les points $A(0,0)$, $B(2,3)$ et $C(6,9)$ sont-ils alignés ? :: Deux vecteurs d'origine A. :: Déterminant. :: $\overrightarrow{AB}(2,3)$ et $\overrightarrow{AC}(6,9)$. ;; $\overrightarrow{AC}=3\overrightarrow{AB}$ : ils sont alignés.
I :: m :: Droites parallèles :: La droite $y=2x+1$ est-elle parallèle à la droite passant par $(1,0)$ et $(3,4)$ ? :: Comparez les pentes. :: Calculez la seconde. :: La seconde pente vaut $\dfrac{4-0}{3-1}=2$. ;; Oui, les pentes sont égales.
I :: a :: Translation d'un point :: Trouver $B$ tel que $\overrightarrow{AB}=u$ avec $A(1,4)$ et $u(3,-2)$. :: B = A + u. :: Coordonnée par coordonnée. :: $x_B=1+3$ et $y_B=4-2$. ;; $B(4,2)$.
I :: s :: Intersection de deux droites :: Déterminer le point commun à $y=2x-1$ et $y=-x+5$. :: Égalez les ordonnées. :: Puis calculez y. :: $2x-1=-x+5$ donne $x=2$. ;; Le point est $(2,3)$.
I :: c :: Triangle isocèle :: Montrer que $A(0,0)$, $B(4,0)$, $C(2,5)$ forment un triangle isocèle. :: Calculez CA et CB. :: Distances. :: $CA=\sqrt{4+25}$ et $CB=\sqrt{4+25}$. ;; $CA=CB=\sqrt{29}$.
I :: p :: Droite verticale :: Donner une équation de la droite passant par $(3,1)$ et $(3,7)$. :: Les abscisses sont égales. :: Elle n'a pas de coefficient directeur. :: La formule de pente diviserait par zéro. ;; L'équation est $x=3$.
I :: a :: Pente et point :: Équation de la droite de pente $-2$ passant par $(1,4)$. :: y = −2x + p. :: Trouvez p. :: $4=-2+p$. ;; $y=-2x+6$.
A :: d :: Droite des milieux :: Dans un triangle $ABC$, $I$ et $J$ sont les milieux de $[AB]$ et $[AC]$. Montrer que $\overrightarrow{IJ}=\dfrac12\overrightarrow{BC}$. :: Décomposez par A. :: Chasles. :: $\overrightarrow{IJ}=\overrightarrow{IA}+\overrightarrow{AJ}=\dfrac12\overrightarrow{BA}+\dfrac12\overrightarrow{AC}$. ;; D'où $\overrightarrow{IJ}=\dfrac12\overrightarrow{BC}$ : les droites sont parallèles.
A :: m :: Triangle rectangle :: Quelle est la nature du triangle $A(-1,2)$, $B(3,4)$, $C(0,0)$ ? :: Calculez les trois carrés des côtés. :: Réciproque de Pythagore. :: $AB^2=20$, $AC^2=5$, $BC^2=25$. ;; $AB^2+AC^2=BC^2$ : rectangle en $A$.
A :: s :: Paramètre de colinéarité :: Pour quel $m$ les vecteurs $u(2,m)$ et $v(3,6)$ sont-ils colinéaires ? :: Déterminant nul. :: ad − bc. :: $2\times6-3m=0$. ;; $m=4$.
A :: s :: Points d'un cercle :: Les points $A(4,5)$ et $B(-2,-3)$ sont-ils sur un même cercle de centre $\Omega(1,1)$ ? :: Comparez les distances au centre. :: Calculez ΩA et ΩB. :: $\Omega A=\sqrt{9+16}=5$ et $\Omega B=\sqrt{9+16}=5$. ;; Oui, sur le cercle de rayon $5$.
A :: m :: Symétrique d'un point :: Déterminer le symétrique de $A(2,3)$ par rapport à $I(5,1)$. :: I est le milieu. :: Écrivez les formules du milieu. :: $\dfrac{2+x}2=5$ et $\dfrac{3+y}2=1$. ;; Le symétrique est $(8,-1)$.
`);

fill("sec-functions", R`
I :: s :: Étude de x² − 4 :: Soit $f(x)=x^2-4$. Calculer $f(-3)$, trouver les antécédents de $5$, puis les zéros et le signe de $f$. :: Un antécédent résout f(x) = 5. :: Factorisez f. :: $f(-3)=5$. ;; $x^2-4=5$ donne $x=-3$ ou $x=3$. ;; $f(x)=(x-2)(x+2)$ : nulle en $\pm2$, négative sur $]-2,2[$, positive ailleurs.
F :: a :: Calculer une image :: Soit $f(x)=x^2+x$. Calculer $f(-2)$. :: Mettez des parenthèses. :: (−2)² = 4. :: $f(-2)=4-2$. ;; $2$.
F :: a :: Antécédent d'une affine :: Quel est l'antécédent de $0$ par $x\mapsto2x-6$ ? :: Résolvez f(x) = 0. :: Équation du premier degré. :: $2x-6=0$. ;; $3$.
F :: c :: Ensemble de définition :: Sur quel ensemble $x\mapsto\sqrt{x-1}$ est-elle définie ? :: La racine exige un nombre positif. :: x − 1 ≥ 0. :: Il faut $x\ge1$. ;; $[1,+\infty[$.
F :: a :: Fonction inverse :: Quelle est l'image de $4$ par la fonction inverse ? :: 1/x. :: x = 4. :: L'image est $\dfrac14$. ;; $\dfrac14$.
F :: c :: Comparer des racines :: Comparer $\sqrt5$ et $\sqrt7$ sans calculatrice. :: La racine est croissante. :: 5 < 7. :: La fonction racine carrée est croissante. ;; $\sqrt5<\sqrt7$.
F :: c :: Signe d'une affine :: Quel est le signe de $5-x$ selon $x$ ? :: Cherchez où elle s'annule. :: La pente est négative. :: Elle s'annule en $5$. ;; Positive avant $5$, négative après.
I :: c :: Sens de variation :: Donner les variations de $f(x)=-2x+3$ et comparer $f(1{,}1)$ et $f(1{,}2)$. :: Signe de la pente. :: L'ordre est renversé. :: La pente $-2$ est négative : $f$ est décroissante. ;; $f(1{,}1)>f(1{,}2)$.
I :: m :: Inéquation avec la fonction carré :: Résoudre $x^2<9$. :: Lisez la parabole. :: Entre les deux antécédents de 9. :: Les antécédents de $9$ sont $-3$ et $3$. ;; $S=]-3,3[$.
I :: a :: Équation avec l'inverse :: Résoudre $\dfrac1x=4$. :: x ≠ 0. :: Prenez l'inverse. :: $x=\dfrac14$. ;; $S=\left\{\tfrac14\right\}$.
I :: a :: Inéquation avec la racine :: Résoudre $\sqrt x\ge3$. :: x ≥ 0. :: La racine est croissante. :: $\sqrt x\ge\sqrt9$. ;; $S=[9,+\infty[$.
I :: p :: x ou x² ? :: Pour $x\in[0,1]$, lequel est le plus grand entre $x$ et $x^2$ ? :: Étudiez x − x². :: Factorisez. :: $x-x^2=x(1-x)\ge0$ sur $[0,1]$. ;; $x^2\le x$ : l'ordre s'inverse pour $x>1$.
I :: s :: Retrouver une fonction affine :: Déterminer $f$ affine avec $f(1)=3$ et $f(4)=9$. :: La pente d'abord. :: Puis l'ordonnée à l'origine. :: $m=\dfrac{9-3}{4-1}=2$. ;; $f(x)=2x+1$.
I :: s :: Intersection de courbes :: Où la parabole $y=x^2$ coupe-t-elle la droite $y=x+2$ ? :: x² − x − 2 = 0. :: (x+1)(x−2). :: $x^2-x-2=(x+1)(x-2)$. ;; Aux points d'abscisses $-1$ et $2$.
A :: d :: Une inégalité générale :: Démontrer que $x^2\ge2x-1$ pour tout réel $x$. :: Passez tout d'un côté. :: Reconnaissez un carré. :: $x^2-2x+1=(x-1)^2$. ;; Un carré est positif, d'où l'inégalité.
A :: s :: Maximum sans dérivée :: Déterminer le maximum de $f(x)=-x^2+4x$. :: Complétez le carré. :: Un carré précédé d'un moins. :: $f(x)=-(x-2)^2+4$. ;; Le maximum est $4$, atteint en $2$.
A :: d :: Symétrie du cube :: Montrer que $f(x)=x^3$ vérifie $f(-x)=-f(x)$ et l'interpréter. :: Calculez (−x)³. :: Trois facteurs négatifs. :: $(-x)^3=-x^3$. ;; La fonction est impaire : sa courbe est symétrique par rapport à l'origine.
A :: d :: Décroissance de l'inverse :: Démontrer que $x\mapsto\dfrac1x$ est décroissante sur $]0,+\infty[$. :: Étudiez 1/a − 1/b pour 0 < a < b. :: Même dénominateur. :: $\dfrac1a-\dfrac1b=\dfrac{b-a}{ab}$. ;; Positif car $b>a>0$ : $\dfrac1a>\dfrac1b$.
`);

fill("sec-probability", R`
I :: s :: Résumer les notes d'une classe :: Les notes $8,10,12,14$ ont pour effectifs $3,5,8,4$. Calculer la moyenne, la médiane et la fréquence des notes au moins égales à $12$. :: Pondérez par les effectifs. :: Cumulez les effectifs pour la médiane. :: Moyenne : $\dfrac{24+50+96+56}{20}=11{,}3$. ;; Les dixième et onzième notes valent $12$ : la médiane est $12$. ;; Fréquence : $\dfrac{12}{20}=0{,}6$.
F :: a :: Fréquence :: $7$ élèves sur $28$ viennent à vélo. Quel pourcentage ? :: Quotient. :: Multipliez par 100. :: $\dfrac7{28}=0{,}25$. ;; $25\%$.
F :: a :: Étendue :: Calculer l'étendue de la série $3;9;15;4$. :: Plus grand moins plus petit. :: 15 et 3. :: $15-3$. ;; $12$.
F :: a :: Dé à huit faces :: Probabilité d'obtenir un nombre pair avec un dé équilibré à huit faces ? :: Comptez les pairs. :: Équiprobabilité. :: $4$ faces paires sur $8$. ;; $\dfrac12$.
F :: a :: Contraire :: $P(A)=0{,}85$. Calculer la probabilité de l'événement contraire. :: Somme égale à 1. :: Soustrayez. :: $1-0{,}85$. ;; $0{,}15$.
F :: a :: Moyenne simple :: Calculer la moyenne de $10;20;30$. :: Somme puis division. :: Trois valeurs. :: $\dfrac{60}3$. ;; $20$.
I :: m :: Moyenne coefficientée :: Un élève a $12$ (coefficient $3$) et $15$ (coefficient $2$). Quelle est sa moyenne ? :: Pondérez. :: Divisez par la somme des coefficients. :: $\dfrac{36+30}{5}$. ;; $13{,}2$.
I :: p :: Médiane d'un effectif pair :: Déterminer la médiane de $2;5;7;11$. :: Deux valeurs centrales. :: Faites leur moyenne. :: Les valeurs centrales sont $5$ et $7$. ;; La médiane est $6$.
I :: c :: Ajouter une constante :: On ajoute $2$ à toutes les valeurs d'une série. Que deviennent la moyenne, la médiane et l'étendue ? :: Testez sur un exemple. :: Les écarts ne changent pas. :: La moyenne et la médiane augmentent de $2$. ;; L'étendue est inchangée.
I :: a :: Au moins un pile :: Deux lancers d'une pièce équilibrée : probabilité d'au moins un pile ? :: Contraire : deux faces. :: Quatre issues. :: $P(\text{deux faces})=\dfrac14$. ;; $\dfrac34$.
I :: a :: Réunion :: $P(A)=0{,}6$, $P(B)=0{,}5$, $P(A\cap B)=0{,}2$. Calculer $P(A\cup B)$. :: Formule de la réunion. :: Retirez l'intersection. :: $0{,}6+0{,}5-0{,}2$. ;; $0{,}9$.
I :: p :: Hausse puis baisse :: Un prix augmente de $20\%$ puis baisse de $20\%$. Revient-il à sa valeur initiale ? :: Multipliez les coefficients. :: 1,2 et 0,8. :: $1{,}2\times0{,}8=0{,}96$. ;; Non : il a baissé de $4\%$.
I :: s :: Tableau à double entrée :: Dans une classe de $30$ élèves, il y a $18$ filles, dont $6$ portent des lunettes. On choisit un élève : probabilité que ce soit une fille avec des lunettes ? :: Événement « fille et lunettes ». :: Divisez par l'effectif total. :: $6$ élèves sur $30$. ;; $\dfrac15$.
I :: a :: Somme de deux dés :: Probabilité que la somme de deux dés équilibrés vaille $7$ ? :: Listez les couples. :: Il y en a 36 en tout. :: Six couples donnent $7$. ;; $\dfrac6{36}=\dfrac16$.
A :: s :: Note nécessaire :: Après quatre devoirs, un élève a $11$ de moyenne. Quelle note au cinquième lui donne $12$ ? :: Raisonnez sur le total. :: 5 × 12. :: Total actuel $44$, total visé $60$. ;; Il faut $16$.
A :: p :: Vitesse moyenne :: On parcourt $60$ km à $60$ km/h puis $60$ km à $30$ km/h. Quelle est la vitesse moyenne ? :: Distance totale sur durée totale. :: Calculez chaque durée. :: Durées : $1$ h et $2$ h pour $120$ km. ;; $40$ km/h, et non $45$.
A :: d :: Linéarité de la moyenne :: Démontrer qu'ajouter $a$ à chacune des $n$ valeurs d'une série ajoute $a$ à la moyenne. :: Écrivez la somme. :: Elle augmente de n·a. :: $\dfrac{(x_1+a)+\dots+(x_n+a)}n=\dfrac{x_1+\dots+x_n+na}n$. ;; La moyenne est augmentée de $a$.
A :: m :: Quartiles :: Pour la série $2;4;5;7;9;10;12;15$, déterminer $Q_1$, $Q_3$ et l'écart interquartile. :: Rang n/4 pour Q1. :: Rang 3n/4 pour Q3. :: $Q_1$ est la valeur de rang $2$ : $4$. $Q_3$ est celle de rang $6$ : $10$. ;; L'écart interquartile vaut $6$.
A :: s :: Deux tirages avec remise :: On tire deux fois avec remise un jeton numéroté $1$, $2$ ou $3$. Probabilité que la somme dépasse $4$ strictement ? :: Neuf couples. :: Cherchez les sommes 5 et 6. :: Les couples favorables sont $(2,3)$, $(3,2)$, $(3,3)$. ;; $\dfrac39=\dfrac13$.
`);

fill("sec-numbers", R`
F :: c :: Décimal ou non :: Le nombre $\dfrac13$ est-il décimal ? :: Son écriture est-elle finie ? :: Divisez. :: $\dfrac13=0{,}333\ldots$ ne s'arrête pas. ;; Il est rationnel mais pas décimal.
F :: a :: Valeur absolue :: Calculer $|-7|$. :: Distance à zéro. :: Toujours positive. :: La distance de $-7$ à $0$. ;; $7$.
F :: a :: Écrire un intervalle :: Écrire sous forme d'intervalle les réels $x\ge-2$. :: La borne est incluse. :: Infini toujours ouvert. :: $-2$ est inclus. ;; $[-2,+\infty[$.
F :: c :: Nombre premier :: Le nombre $91$ est-il premier ? :: Testez 7. :: Jusqu'à √91. :: $91=7\times13$. ;; Non.
I :: a :: Valeur absolue et encadrement :: Résoudre $|x-5|\le2$. :: Distance à 5. :: Bornes incluses. :: La distance de $x$ à $5$ ne dépasse pas $2$. ;; $S=[3,7]$.
I :: a :: Distance égale :: Résoudre $|x+1|=4$. :: Distance à −1. :: Deux points. :: $x+1=4$ ou $x+1=-4$. ;; $S=\{-5,3\}$.
I :: c :: Réunion d'intervalles :: Déterminer $[1,4]\cup[2,6]$. :: Tout ce qui est dans l'un ou l'autre. :: Ils se chevauchent. :: Les intervalles se recouvrent. ;; $[1,6]$.
I :: m :: Encadrer une racine :: Encadrer $\sqrt2$ à $10^{-2}$ près. :: Comparez des carrés. :: 1,41² et 1,42². :: $1{,}41^2=1{,}9881$ et $1{,}42^2=2{,}0164$. ;; $1{,}41<\sqrt2<1{,}42$.
I :: a :: Facteurs premiers :: Décomposer $360$ en produit de facteurs premiers. :: Divisez par 2 autant que possible. :: Puis par 3. :: $360=8\times45$. ;; $2^3\times3^2\times5$.
I :: a :: Fraction irréductible :: Simplifier $\dfrac{84}{126}$. :: Cherchez le plus grand diviseur commun. :: C'est 42. :: $84=2\times42$ et $126=3\times42$. ;; $\dfrac23$.
I :: m :: Écriture périodique :: Écrire $x=0{,}272727\ldots$ sous forme de fraction. :: Calculez 100x. :: Soustrayez x. :: $100x-x=27$. ;; $x=\dfrac{27}{99}=\dfrac3{11}$.
A :: d :: Produit d'impairs :: Démontrer que le produit de deux entiers impairs est impair. :: 2k+1 et 2m+1. :: Développez. :: $(2k+1)(2m+1)=4km+2k+2m+1$. ;; De la forme $2N+1$ : impair.
A :: d :: Somme de multiples :: Démontrer que la somme de deux multiples de $a$ est un multiple de $a$. :: Écrivez ka et ma. :: Factorisez. :: $ka+ma=(k+m)a$. ;; $k+m$ est entier : c'est un multiple de $a$.
A :: d :: Irrationalité de √2 :: Démontrer que $\sqrt2$ n'est pas rationnel. :: Supposez une fraction irréductible p/q. :: p² pair implique p pair. :: Si $\sqrt2=p/q$ irréductible, $p^2=2q^2$, donc $p$ est pair : $p=2r$. ;; Alors $q^2=2r^2$, donc $q$ est pair : contradiction avec l'irréductibilité.
A :: d :: Inégalité triangulaire :: Démontrer que $|a+b|\le|a|+|b|$. :: Comparez les carrés. :: ab ≤ |ab|. :: $|a+b|^2=a^2+2ab+b^2\le a^2+2|ab|+b^2=(|a|+|b|)^2$. ;; Les deux membres étant positifs, on prend la racine.
`);
fill("pre-scalar", R`
I :: s :: Angles et longueurs d'un triangle :: Soient $A(1,1)$, $B(4,2)$, $C(2,5)$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$, une valeur approchée de l'angle $\widehat A$, puis contrôler $BC^2$ avec Al-Kashi. :: Utilisez les coordonnées puis les normes. :: cos A = produit scalaire sur produit des normes. :: $\overrightarrow{AB}(3,1)$, $\overrightarrow{AC}(1,4)$ : le produit scalaire vaut $7$. ;; $\cos\widehat A=\dfrac7{\sqrt{10}\sqrt{17}}$, soit $\widehat A\approx57{,}5^\circ$. ;; $BC^2=10+17-2\times7=13$, comme avec les coordonnées.
F :: a :: Avec les coordonnées :: Calculer $u\cdot v$ avec $u(1,4)$ et $v(2,-1)$. :: xx' + yy'. :: Attention au signe. :: $1\times2+4\times(-1)$. ;; $-2$.
F :: a :: Norme :: Calculer $\|u\|$ pour $u(5,12)$. :: Racine de u·u. :: 25 + 144. :: $\sqrt{169}$. ;; $13$.
F :: a :: Avec un angle :: $\|u\|=3$, $\|v\|=4$, angle de $60^\circ$. Calculer $u\cdot v$. :: Formule avec cosinus. :: cos 60° = 1/2. :: $3\times4\times\tfrac12$. ;; $6$.
F :: c :: Vecteurs orthogonaux :: Que vaut le produit scalaire de deux vecteurs orthogonaux ? :: cos 90°. :: Définition. :: Le cosinus de l'angle droit est nul. ;; Le produit scalaire vaut $0$.
F :: c :: Carré scalaire :: $\|u\|=7$. Que vaut $u\cdot u$ ? :: L'angle est nul. :: Carré de la norme. :: $u\cdot u=\|u\|^2$. ;; $49$.
F :: c :: Sens opposés :: $u$ et $v$ sont colinéaires de sens contraires, de normes $2$ et $5$. Calculer $u\cdot v$. :: L'angle vaut 180°. :: cos = −1. :: $2\times5\times(-1)$. ;; $-10$.
I :: m :: Imposer l'orthogonalité :: Pour quel $x$ les vecteurs $(x,3)$ et $(2,-4)$ sont-ils orthogonaux ? :: Produit scalaire nul. :: Équation en x. :: $2x-12=0$. ;; $x=6$.
I :: m :: Dans un carré :: $ABCD$ est un carré de côté $4$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$ et $\overrightarrow{AB}\cdot\overrightarrow{CD}$. :: Projetez C sur (AB). :: Les côtés opposés sont de sens contraires. :: $C$ se projette en $B$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=16$. ;; $\overrightarrow{CD}=-\overrightarrow{AB}$ : le produit vaut $-16$.
I :: a :: Développer une norme :: $\|u\|=2$, $\|v\|=3$, $u\cdot v=-1$. Calculer $\|u+v\|^2$. :: Identité remarquable. :: Double produit scalaire. :: $\|u\|^2+2u\cdot v+\|v\|^2$. ;; $4-2+9=11$.
I :: m :: Retrouver le produit scalaire :: $\|u\|=3$, $\|v\|=5$ et $\|u+v\|=7$. Calculer $u\cdot v$. :: Développez la norme de la somme. :: Isolez le double produit. :: $49=9+2u\cdot v+25$. ;; $u\cdot v=\dfrac{15}2$.
I :: m :: Angle à partir des côtés :: Un triangle a pour côtés $5$, $7$ et $8$. Quel angle fait face au côté $7$ ? :: Al-Kashi. :: Isolez le cosinus. :: $49=25+64-80\cos\theta$. ;; $\cos\theta=\tfrac12$, soit $60^\circ$.
I :: a :: Droite perpendiculaire :: Équation de la droite passant par $A(1,2)$ et perpendiculaire à $u(3,1)$. :: u est un vecteur normal. :: AM·u = 0. :: $3(x-1)+(y-2)=0$. ;; $3x+y-5=0$.
I :: c :: Par projection :: $AB=6$ et le projeté de $C$ sur $(AB)$ est à $4$ de $A$ du côté de $B$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$. :: Seul le projeté compte. :: Même sens. :: On remplace $C$ par son projeté. ;; $6\times4=24$.
A :: d :: Théorème de la médiane :: $I$ est le milieu de $[AB]$. Démontrer que $MA^2+MB^2=2MI^2+\dfrac{AB^2}2$. :: Décomposez par I. :: IA = −IB. :: $MA^2+MB^2=\|\overrightarrow{MI}+\overrightarrow{IA}\|^2+\|\overrightarrow{MI}-\overrightarrow{IA}\|^2$. ;; Les doubles produits s'annulent : $2MI^2+2IA^2$, avec $IA=\tfrac{AB}2$.
A :: d :: Diagonales d'un losange :: Démontrer que les diagonales d'un losange sont perpendiculaires. :: Écrivez les diagonales avec deux côtés. :: Les côtés ont même longueur. :: $(\overrightarrow{AB}+\overrightarrow{AD})\cdot(\overrightarrow{AD}-\overrightarrow{AB})=AD^2-AB^2$. ;; C'est nul car $AB=AD$.
A :: s :: Lieu de points :: $AB=4$. Déterminer l'ensemble des $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=5$. :: Utilisez le milieu I. :: MA·MB = MI² − IA². :: $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-4$. ;; $MI^2=9$ : cercle de centre $I$ et de rayon $3$.
A :: d :: Pythagore et réciproque :: Démontrer que $\|u+v\|^2=\|u\|^2+\|v\|^2$ si et seulement si $u\perp v$. :: Développez. :: Comparez. :: $\|u+v\|^2=\|u\|^2+2u\cdot v+\|v\|^2$. ;; L'égalité équivaut à $u\cdot v=0$.
A :: d :: Cercle de diamètre donné :: Démontrer que $M$ est sur le cercle de diamètre $[AB]$ si et seulement si $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$. :: Introduisez le centre. :: Comparez MI et IA. :: Avec $I$ milieu de $[AB]$ : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-IA^2$. ;; Ce produit est nul si et seulement si $MI=IA$.
`);

fill("pre-sequences", R`
I :: s :: Placement avec versement :: $u_0=1000$ et chaque année le capital augmente de $5\%$ puis de $50$ €. Calculer $u_1$, $u_2$ puis $u_n$ à l'aide de $v_n=u_n+1000$. :: Écrivez la relation de récurrence. :: v est géométrique. :: $u_{n+1}=1{,}05u_n+50$, donc $u_1=1100$ et $u_2=1205$. ;; $v_{n+1}=1{,}05v_n$ avec $v_0=2000$. ;; $u_n=2000\times1{,}05^n-1000$.
F :: a :: Raison négative :: Suite arithmétique, $u_0=2$, $r=-3$. Calculer $u_5$. :: u0 + n r. :: n = 5. :: $2-15$. ;; $-13$.
F :: a :: Terme géométrique :: Suite géométrique, $u_0=5$, $q=2$. Calculer $u_4$. :: u0 qⁿ. :: 2⁴. :: $5\times16$. ;; $80$.
F :: c :: Reconnaître (différences) :: La suite $3,7,11,15$ est-elle arithmétique ou géométrique ? :: Différences. :: Constantes ? :: Chaque terme augmente de $4$. ;; Arithmétique de raison $4$.
F :: c :: Reconnaître (quotients) :: La suite $2,6,18,54$ est-elle arithmétique ou géométrique ? :: Quotients. :: Constants ? :: Chaque terme est multiplié par $3$. ;; Géométrique de raison $3$.
F :: a :: Formule explicite :: $u_n=n^2+1$. Calculer $u_3$. :: Remplacez n. :: 9 + 1. :: $3^2+1$. ;; $10$.
F :: a :: Somme des entiers :: Calculer $1+2+\dots+100$. :: n(n+1)/2. :: n = 100. :: $\dfrac{100\times101}2$. ;; $5050$.
I :: s :: Retrouver raison et premier terme :: Suite arithmétique avec $u_3=7$ et $u_8=22$. Trouver $r$ et $u_0$. :: Cinq raisons d'écart. :: Remontez à u0. :: $5r=15$, donc $r=3$. ;; $u_0=7-9=-2$.
I :: s :: Géométrique inconnue :: Suite géométrique positive avec $u_2=12$ et $u_5=96$. Trouver $q$ et $u_0$. :: u5 = u2 q³. :: Racine cubique de 8. :: $q^3=8$ donc $q=2$. ;; $u_0=\dfrac{12}4=3$.
I :: c :: Variations arithmétiques :: Étudier le sens de variation de $u_n=-2n+7$. :: Différence consécutive. :: Signe de la raison. :: $u_{n+1}-u_n=-2$. ;; La suite est décroissante.
I :: c :: Variations géométriques :: $u_n=4\times0{,}7^n$. Sens de variation ? :: Termes positifs. :: Comparez le quotient à 1. :: $\dfrac{u_{n+1}}{u_n}=0{,}7<1$. ;; La suite est décroissante.
I :: a :: Somme arithmétique :: $u_0=3$, $r=2$. Calculer $u_0+\dots+u_{10}$. :: 11 termes. :: Moyenne des extrêmes. :: $u_{10}=23$ ; somme $=11\times\dfrac{3+23}2$. ;; $143$.
I :: a :: Somme géométrique :: Calculer $1+\dfrac12+\dots+\dfrac1{2^5}$. :: (1 − qⁿ⁺¹)/(1 − q). :: Six termes. :: $\dfrac{1-(1/2)^6}{1/2}$. ;; $\dfrac{63}{32}$.
I :: s :: Dépréciation :: Un objet de $2000$ € perd $10\%$ de sa valeur chaque année. Valeur après $3$ ans ? :: Coefficient 0,9. :: Puissance 3. :: $2000\times0{,}9^3$. ;; $1458$ €.
A :: c :: Une différence de carrés :: La suite $u_n=(n+1)^2-n^2$ est-elle arithmétique ? :: Développez. :: Simplifiez. :: $u_n=2n+1$. ;; Oui : raison $2$, premier terme $1$.
A :: d :: Somme des entiers démontrée :: Démontrer que $1+2+\dots+n=\dfrac{n(n+1)}2$. :: Écrivez la somme à l'envers. :: Additionnez les deux écritures. :: $2S=(n+1)+(n+1)+\dots+(n+1)$, avec $n$ termes. ;; $S=\dfrac{n(n+1)}2$.
A :: d :: Somme géométrique démontrée :: Démontrer que pour $q\neq1$ : $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. :: Calculez S − qS. :: Les termes se simplifient. :: $S-qS=1-q^{n+1}$. ;; On divise par $1-q\neq0$.
A :: s :: Suite des carrés :: $u_0=0$ et $u_{n+1}=u_n+2n+1$. Exprimer $u_n$. :: Calculez les premiers termes. :: Somme des impairs. :: $u_n=\sum_{k=0}^{n-1}(2k+1)=2\times\dfrac{(n-1)n}2+n$. ;; $u_n=n^2$.
`);

fill("pre-derivative", R`
I :: s :: Étude d'un quotient :: Étudier les variations de $f(x)=\dfrac{x^2+3}{x+1}$ sur $]-1,+\infty[$. :: Formule du quotient. :: Factorisez le numérateur de la dérivée. :: $f'(x)=\dfrac{x^2+2x-3}{(x+1)^2}=\dfrac{(x-1)(x+3)}{(x+1)^2}$. ;; Sur $]-1,+\infty[$, le signe est celui de $x-1$. ;; $f$ décroît puis croît, avec un minimum $f(1)=2$.
F :: a :: Polynôme simple :: Dériver $f(x)=5x^2-3x$. :: (x²)' = 2x. :: Terme à terme. :: $5\times2x-3$. ;; $10x-3$.
F :: a :: Inverse et identité :: Dériver $f(x)=\dfrac1x+x$. :: (1/x)' = −1/x². :: Ajoutez 1. :: Terme à terme. ;; $1-\dfrac1{x^2}$.
F :: a :: Racine carrée en un point :: Calculer $f'(4)$ pour $f(x)=\sqrt x$. :: 1/(2√x). :: √4 = 2. :: $f'(x)=\dfrac1{2\sqrt x}$. ;; $f'(4)=\dfrac14$.
F :: d :: Avec la définition :: Calculer le nombre dérivé de $x\mapsto x^2$ en $3$ avec le taux de variation. :: Calculez ((3+h)² − 9)/h. :: Faites tendre h vers 0. :: $\dfrac{(3+h)^2-9}h=6+h$. ;; La limite est $6$.
F :: c :: Dérivée d'une constante :: Quelle est la dérivée d'une fonction constante ? :: Taux de variation. :: Il est nul. :: Les variations sont nulles. ;; La dérivée est $0$.
F :: a :: Produit :: Dériver $f(x)=(3x+1)(x-2)$. :: u'v + uv'. :: Ou développez d'abord. :: $3(x-2)+(3x+1)$. ;; $6x-5$.
I :: a :: Quotient :: Dériver $f(x)=\dfrac x{x+2}$. :: (u'v − uv')/v². :: v = x + 2. :: $\dfrac{(x+2)-x}{(x+2)^2}$. ;; $\dfrac2{(x+2)^2}$.
I :: a :: Tangente au cube :: Tangente à $y=x^3$ au point d'abscisse $1$. :: f(1) et f'(1). :: y = f'(a)(x−a) + f(a). :: $f(1)=1$ et $f'(1)=3$. ;; $y=3x-2$.
I :: c :: Variations du second degré :: Variations de $f(x)=x^2-6x+1$. :: Signe de f'. :: f'(x) = 2x − 6. :: $f'$ est négative avant $3$, positive après. ;; Minimum $f(3)=-8$.
I :: m :: Tangentes horizontales :: En quels points la courbe de $x^3-12x$ a-t-elle une tangente horizontale ? :: f'(x) = 0. :: 3x² = 12. :: $3x^2-12=0$ donne $x=\pm2$. ;; Aux points $(-2,16)$ et $(2,-16)$.
I :: m :: Carré d'une affine :: Dériver $f(x)=(2x+1)^2$. :: Produit ou développement. :: Contrôlez. :: $f(x)=4x^2+4x+1$. ;; $f'(x)=8x+4=4(2x+1)$.
I :: s :: Minimum global :: Déterminer le minimum de $x^2+4x$ sur $\mathbb R$. :: Annulez la dérivée. :: Calculez l'image. :: $f'(x)=2x+4$ s'annule en $-2$ avec changement de signe. ;; Le minimum est $-4$.
A :: d :: Position d'une parabole :: Montrer que la courbe de $x^2$ est au-dessus de toutes ses tangentes. :: Étudiez la différence. :: Reconnaissez un carré. :: Tangente en $a$ : $y=2ax-a^2$. ;; $x^2-2ax+a^2=(x-a)^2\ge0$.
A :: s :: Rectangle sous une parabole :: Pour $x\in[0,2]$, maximiser $A(x)=x(4-x^2)$. :: Développez puis dérivez. :: 3x² = 4. :: $A'(x)=4-3x^2$. ;; Maximum en $x=\dfrac2{\sqrt3}$. ;; Il vaut $\dfrac{16}{3\sqrt3}$.
A :: m :: Imposer une tangente :: Trouver $a,b$ pour que $x^2+ax+b$ ait pour tangente en $0$ la droite $y=2x+1$. :: f(0) et f'(0). :: Identifiez. :: $f(0)=b$ et $f'(0)=a$. ;; $a=2$, $b=1$.
A :: d :: Dérivée de l'inverse :: Démontrer que la dérivée de $\dfrac1x$ en $a\neq0$ est $-\dfrac1{a^2}$. :: Formez le taux de variation. :: Réduisez au même dénominateur. :: $\dfrac{\frac1{a+h}-\frac1a}h=\dfrac{-1}{a(a+h)}$. ;; Quand $h\to0$, on obtient $-\dfrac1{a^2}$.
A :: s :: Coût moyen minimal :: Le coût moyen est $M(x)=x+\dfrac{100}x$ pour $x>0$. Quelle production le minimise ? :: Dérivez. :: x² = 100. :: $M'(x)=1-\dfrac{100}{x^2}$, négative avant $10$, positive après. ;; Minimum pour $x=10$, égal à $20$.
`);

fill("pre-exponential", R`
I :: s :: Étude de (2 − x)eˣ :: Étudier $f(x)=(2-x)e^x$ : variations, maximum, signe et tangente en $0$. :: Dérivez le produit. :: L'exponentielle est positive. :: $f'(x)=-e^x+(2-x)e^x=(1-x)e^x$. ;; $f$ croît jusqu'à $1$ puis décroît, maximum $f(1)=e$. ;; $f$ a le signe de $2-x$ ; tangente en $0$ : $y=x+2$.
F :: a :: Produit d'exponentielles :: Simplifier $e^3\times e^{-1}$. :: Ajoutez les exposants. :: 3 − 1. :: $e^{3+(-1)}$. ;; $e^2$.
F :: a :: Puissance :: Simplifier $(e^x)^2$. :: Multipliez les exposants. :: Règle des puissances. :: $(e^x)^2=e^x\times e^x$. ;; $e^{2x}$.
F :: a :: Valeurs sur le cercle :: Donner $\cos\pi$ et $\sin\dfrac\pi2$. :: Placez les points. :: Coordonnées. :: $\pi$ correspond au point $(-1,0)$ et $\tfrac\pi2$ à $(0,1)$. ;; $\cos\pi=-1$ et $\sin\tfrac\pi2=1$.
F :: a :: Radians :: Convertir $60^\circ$ en radians. :: 180° = π. :: Divisez par 3. :: $60=\dfrac{180}3$. ;; $\dfrac\pi3$.
F :: c :: Équation de base :: Résoudre $e^x=1$. :: e⁰. :: L'exponentielle est strictement croissante. :: $e^x=e^0$. ;; $x=0$.
I :: m :: Exposant au carré :: Résoudre $e^{x^2}=e^4$. :: Égalez les exposants. :: Deux solutions. :: $x^2=4$. ;; $S=\{-2,2\}$.
I :: m :: Inéquation exponentielle :: Résoudre $e^{3x-1}\le1$. :: 1 = e⁰. :: Croissance. :: $3x-1\le0$. ;; $x\le\dfrac13$.
I :: a :: Dériver un produit :: Dériver $xe^x$. :: u'v + uv'. :: Factorisez. :: $e^x+xe^x$. ;; $(1+x)e^x$.
I :: m :: Simplifier un quotient :: Simplifier $\dfrac{e^{2x}\times e}{e^{x-1}}$. :: Soustrayez les exposants. :: 2x + 1 − (x − 1). :: L'exposant vaut $2x+1-x+1$. ;; $e^{x+2}$.
I :: c :: Variations de e⁻ˣ :: Étudier les variations de $x\mapsto e^{-x}$. :: Dérivez. :: Signe. :: La dérivée est $-e^{-x}<0$. ;; La fonction est strictement décroissante.
I :: a :: Cosinus nul :: Résoudre $\cos x=0$ sur $[0,2\pi]$. :: Abscisse nulle. :: Deux points. :: Les points du cercle d'abscisse nulle. ;; $S=\left\{\dfrac\pi2,\dfrac{3\pi}2\right\}$.
I :: c :: Suite exponentielle :: Montrer que $u_n=e^{2n}$ est géométrique. :: Quotient de deux termes. :: Raison constante. :: $\dfrac{u_{n+1}}{u_n}=e^2$. ;; Raison $e^2$, premier terme $1$.
I :: p :: Pas de linéarité :: A-t-on $e^{1+2}=e^1+e^2$ ? :: Comparez avec le produit. :: e ≈ 2,7. :: $e^3=e^1\times e^2$, environ $20$, tandis que $e+e^2$ vaut environ $10$. ;; Non.
A :: m :: Reconnaître un carré :: Montrer que $e^{2x}-2e^x+1\ge0$ et résoudre l'égalité. :: Posez X = eˣ. :: Identité remarquable. :: C'est $(e^x-1)^2\ge0$. ;; Égalité si et seulement si $x=0$.
A :: m :: Équation en eˣ :: Résoudre $e^{2x}-(e+1)e^x+e=0$. :: Posez X = eˣ. :: Racines 1 et e. :: $(X-1)(X-e)=0$. ;; $S=\{0,1\}$.
A :: d :: Une minoration :: Démontrer que $e^x>x$ pour tout réel $x$. :: Étudiez eˣ − x. :: Minimum en 0. :: $g'(x)=e^x-1$ : $g$ est minimale en $0$. ;; $g(0)=1>0$, donc $e^x>x$.
A :: s :: Décroissance modélisée :: $N(t)=500e^{-0{,}1t}$. Étudier ses variations et comparer $N(t+10)$ à $N(t)$. :: Dérivez. :: Factorisez e^{−1}. :: $N'(t)=-50e^{-0{,}1t}<0$. ;; $N(t+10)=N(t)\times e^{-1}$ : tous les dix temps, la quantité est divisée par $e$.
A :: d :: Demi-tour sur le cercle :: Justifier que $\cos(x+\pi)=-\cos x$ et en déduire que $2\pi$ est une période. :: Symétrie centrale. :: Appliquez deux fois. :: Ajouter $\pi$ envoie le point du cercle sur son symétrique par rapport à $O$. ;; $\cos(x+2\pi)=-\cos(x+\pi)=\cos x$.
`);

fill("pre-probability", R`
I :: s :: Deux urnes :: On choisit au hasard l'urne $U_1$ ($3$ rouges, $2$ noires) ou $U_2$ ($1$ rouge, $4$ noires), puis on tire une boule. Probabilité d'une rouge ? Sachant la boule rouge, probabilité qu'elle vienne de $U_1$ ? :: Dressez l'arbre. :: Inversez le conditionnement. :: $P(R)=0{,}5\times0{,}6+0{,}5\times0{,}2=0{,}4$. ;; $P_R(U_1)=\dfrac{0{,}3}{0{,}4}=0{,}75$. ;; Ce nombre diffère de $0{,}5$ : tirer une rouge renseigne sur l'urne.
F :: a :: Produit le long d'une branche :: $P(A)=0{,}8$ et $P_A(B)=0{,}5$. Calculer $P(A\cap B)$. :: Multipliez. :: Arbre. :: $0{,}8\times0{,}5$. ;; $0{,}4$.
F :: a :: Retrouver le conditionnement :: $P(A\cap B)=0{,}1$ et $P(A)=0{,}4$. Calculer $P_A(B)$. :: Quotient. :: Par P(A). :: $\dfrac{0{,}1}{0{,}4}$. ;; $0{,}25$.
F :: a :: Branche complémentaire :: $P_A(B)=0{,}3$. Calculer $P_A(\overline B)$. :: Somme à 1 sur un nœud. :: Soustrayez. :: $1-0{,}3$. ;; $0{,}7$.
F :: c :: Indépendance :: $P(A)=0{,}5$, $P(B)=0{,}2$, $P(A\cap B)=0{,}1$. $A$ et $B$ sont-ils indépendants ? :: Produit. :: Comparez. :: $0{,}5\times0{,}2=0{,}1$. ;; Oui.
F :: a :: Espérance d'un dé :: Calculer l'espérance du résultat d'un dé équilibré. :: Moyenne des faces. :: Somme 21. :: $\dfrac{1+2+3+4+5+6}6$. ;; $3{,}5$.
F :: c :: Loi bien définie :: $X$ prend $1,2,3$ avec les probabilités $0{,}2$, $0{,}5$, $0{,}4$. Est-ce possible ? :: Additionnez. :: La somme doit valoir 1. :: La somme vaut $1{,}1$. ;; Non, ce n'est pas une loi de probabilité.
I :: s :: Trois fournisseurs :: Trois fournisseurs livrent $50\%$, $30\%$, $20\%$ des pièces avec $1\%$, $2\%$, $3\%$ de défauts. Probabilité qu'une pièce soit défectueuse ? :: Probabilités totales. :: Trois chemins. :: $0{,}5\times0{,}01+0{,}3\times0{,}02+0{,}2\times0{,}03$. ;; $0{,}017$.
I :: m :: Lire un tableau :: Sur $200$ clients, $80$ achètent en ligne, dont $20$ avec un code promo. Probabilité d'un code promo sachant un achat en ligne ? :: Restreignez l'univers. :: 80 clients. :: $\dfrac{20}{80}$. ;; $0{,}25$.
I :: a :: Espérance d'un gain algébrique :: $X$ vaut $-2$, $0$, $5$ avec les probabilités $0{,}5$, $0{,}3$, $0{,}2$. Calculer $E(X)$ et interpréter. :: Somme pondérée. :: Que signifie 0 ? :: $-1+0+1=0$. ;; En moyenne, le jeu ne fait ni gagner ni perdre.
I :: a :: Variance :: $X$ vaut $0$ ou $2$ avec la même probabilité. Calculer $V(X)$. :: Moyenne d'abord. :: Écarts au carré. :: $E(X)=1$. ;; $V(X)=\tfrac12(1)+\tfrac12(1)=1$.
I :: a :: Deux tirs indépendants :: Un joueur réussit chaque tir à $0{,}7$, indépendamment. Probabilité de deux réussites ? d'au moins une ? :: Produit. :: Contraire. :: Deux réussites : $0{,}49$. ;; Au moins une : $1-0{,}09=0{,}91$.
I :: c :: A et non B :: $A$ et $B$ sont indépendants, $P(A)=0{,}4$, $P(B)=0{,}3$. Calculer $P(A\cap\overline B)$. :: L'indépendance passe au contraire. :: P(non B) = 0,7. :: $0{,}4\times0{,}7$. ;; $0{,}28$.
I :: s :: Mise équitable :: On gagne $20$ € avec la probabilité $0{,}1$, rien sinon. Quelle mise rend le jeu équitable ? :: Espérance du gain net nulle. :: 20 × 0,1. :: Le gain brut moyen vaut $2$ €. ;; La mise équitable est $2$ €.
A :: d :: Indépendance du contraire :: Démontrer que si $A$ et $B$ sont indépendants, alors $A$ et $\overline B$ le sont. :: Décomposez A. :: Factorisez P(A). :: $P(A\cap\overline B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)$. ;; $=P(A)P(\overline B)$.
A :: s :: Quel fournisseur ? :: Avec les données $50/30/20\%$ de pièces et $1/2/3\%$ de défauts, une pièce est défectueuse : probabilité qu'elle vienne du troisième fournisseur ? :: P(D) = 0,017. :: Probabilité conditionnelle. :: $P(F_3\cap D)=0{,}006$. ;; $\dfrac{0{,}006}{0{,}017}=\dfrac6{17}$.
A :: s :: Loi sans remise :: On désigne deux délégués parmi $3$ filles et $2$ garçons, l'un après l'autre. $X$ compte les filles : donner sa loi et $E(X)$. :: Arbre sans remise. :: Trois valeurs. :: $P(X=0)=\tfrac25\times\tfrac14=0{,}1$, $P(X=2)=\tfrac35\times\tfrac24=0{,}3$. ;; $P(X=1)=0{,}6$ et $E(X)=1{,}2$.
A :: p :: Ne pas inverser :: $P(M)=0{,}01$, $P_M(T)=0{,}9$, $P_{\overline M}(T)=0{,}1$. Comparer $P_M(T)$ et $P_T(M)$. :: Calculez P(T). :: Inversez. :: $P(T)=0{,}009+0{,}099=0{,}108$. ;; $P_T(M)=\dfrac{0{,}009}{0{,}108}=\dfrac1{12}$, très différent de $0{,}9$.
A :: d :: Espérance d'une transformation :: Démontrer que $E(aX+b)=aE(X)+b$. :: Écrivez la somme. :: La somme des probabilités vaut 1. :: $E(aX+b)=\sum(ax_i+b)p_i=a\sum x_ip_i+b\sum p_i$. ;; $=aE(X)+b$.
`);

fill("pre-geometry", R`
F :: c :: Lire un vecteur normal :: Donner un vecteur normal à la droite $4x-3y+1=0$. :: Coefficients de x et y. :: Lecture directe. :: Les coefficients sont $4$ et $-3$. ;; $(4,-3)$.
F :: c :: Point d'un cercle :: Le point $(1,2)$ est-il sur le cercle $(x-1)^2+y^2=4$ ? :: Remplacez. :: Comparez à 4. :: $0+4=4$. ;; Oui.
F :: c :: Rayon :: Quel est le rayon du cercle $x^2+y^2=49$ ? :: r² = 49. :: Racine positive. :: Le centre est l'origine. ;; $7$.
F :: a :: Droite par l'origine :: Équation de la droite passant par $O$ de vecteur normal $(1,1)$. :: a x + b y = 0. :: Elle passe par O. :: $1\times x+1\times y=0$. ;; $x+y=0$.
I :: a :: Perpendiculaire :: Équation de la perpendiculaire à $2x-y+3=0$ passant par $(4,1)$. :: Le vecteur directeur de l'une est normal à l'autre. :: Normal (1,2). :: $(x-4)+2(y-1)=0$. ;; $x+2y-6=0$.
I :: s :: Droite et cercle :: Déterminer les points communs à $x+y=3$ et $x^2+y^2=5$. :: Remplacez y. :: Second degré. :: $x^2+(3-x)^2=5$ donne $x^2-3x+2=0$. ;; Les points $(1,2)$ et $(2,1)$.
I :: a :: Médiatrice :: Équation de la médiatrice de $[AB]$ avec $A(0,0)$, $B(4,2)$. :: Passe par le milieu. :: AB est normal. :: Milieu $(2,1)$, normal $(4,2)$. ;; $2x+y-5=0$.
I :: a :: Cercle par un diamètre :: Centre et rayon du cercle de diamètre $[AB]$, $A(1,1)$, $B(5,3)$. :: Milieu. :: Demi-distance. :: Centre $(3,2)$. ;; $AB=\sqrt{20}$, rayon $\sqrt5$.
I :: p :: Est-ce un cercle ? :: L'équation $x^2+y^2+2x+5=0$ est-elle celle d'un cercle ? :: Complétez le carré. :: Signe du second membre. :: $(x+1)^2+y^2=-4$. ;; Non : l'ensemble est vide.
I :: s :: Distance à une droite :: Calculer la distance de $O$ à la droite $3x+4y-10=0$ par projection. :: Droite dirigée par (3,4). :: Cherchez l'intersection. :: $H=(3t,4t)$ avec $25t=10$. ;; $H\left(\tfrac65,\tfrac85\right)$ et $OH=2$.
I :: c :: Position de deux droites :: Étudier la position de $2x+3y=1$ et $4x+6y=5$. :: Comparez les normales. :: Testez un point. :: Les vecteurs normaux sont proportionnels. ;; $4x+6y=2$ sur la première, jamais $5$ : strictement parallèles.
A :: s :: Tangente à un cercle :: Équation de la tangente au cercle $x^2+y^2=25$ au point $(3,4)$. :: Elle est perpendiculaire au rayon. :: Normale (3,4). :: $3(x-3)+4(y-4)=0$. ;; $3x+4y=25$.
A :: s :: Cercle circonscrit :: Centre et rayon du cercle passant par $(0,0)$, $(4,0)$, $(0,6)$. :: Le triangle est rectangle. :: Centre au milieu de l'hypoténuse. :: L'angle en $O$ est droit : l'hypoténuse est un diamètre. ;; Centre $(2,3)$, rayon $\sqrt{13}$.
A :: c :: Droite extérieure :: La droite $y=x+3$ coupe-t-elle le cercle $x^2+y^2=2$ ? :: Substituez. :: Discriminant. :: $2x^2+6x+7=0$ a pour discriminant $36-56<0$. ;; Non, aucun point commun.
A :: m :: Sommet d'une parabole :: Déterminer le sommet et l'axe de symétrie de $y=x^2-4x+7$. :: Complétez le carré. :: Lecture. :: $y=(x-2)^2+3$. ;; Sommet $(2,3)$, axe $x=2$.
`);
/* ═════════ Cours de Seconde étoffés ═════════ */
extend("sec-calcul", {
  sections: [
    ["Les puissances et les racines carrées", R`Pour des exposants entiers : $a^m\times a^n=a^{m+n}$, $(a^m)^n=a^{mn}$ et $\dfrac{a^m}{a^n}=a^{m-n}$ si $a\neq0$. Pour $a,b$ positifs : $\sqrt{ab}=\sqrt a\sqrt b$. On simplifie une racine en faisant apparaître un carré : $\sqrt{45}=\sqrt{9\times5}=3\sqrt5$. Il n'existe aucune règle de ce type pour la somme.`],
    ["Calculer avec des fractions littérales", R`On précise d'abord les valeurs interdites, celles qui annulent un dénominateur. Pour additionner, on réduit au même dénominateur ; pour simplifier, on factorise le numérateur et le dénominateur et l'on ne simplifie que des facteurs, jamais des termes. Un dénominateur contenant une racine se transforme avec la quantité conjuguée.`],
    ["Exemple rédigé : prouver avec le calcul littéral", R`Montrons que la somme de trois entiers consécutifs est un multiple de $3$. Notons $n$ le premier : les trois entiers sont $n$, $n+1$, $n+2$. Leur somme vaut $3n+3=3(n+1)$. Comme $n+1$ est un entier, la somme est bien un multiple de $3$. Tester quelques valeurs aurait suggéré le résultat sans le démontrer.`],
    ["Pour réussir le contrôle", R`Savoir reconnaître les trois identités dans les deux sens, justifier une factorisation en la redéveloppant, et choisir la forme adaptée à la question : développée pour calculer l'image de $0$, factorisée pour résoudre une équation égale à zéro.`]
  ],
  theorems: [
    ["Première identité remarquable", R`Pour tous réels $a$ et $b$ : $(a+b)^2=a^2+2ab+b^2$.`, [["Produit", R`$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2$.`], ["Réduction", R`Comme $ab=ba$, on obtient $a^2+2ab+b^2$.`]]],
    ["Racine carrée d'un produit", R`Pour $a\ge0$ et $b\ge0$ : $\sqrt{ab}=\sqrt a\,\sqrt b$.`, [["Signe", R`$\sqrt a\sqrt b$ est positif.`], ["Carré", R`$(\sqrt a\sqrt b)^2=ab$ : c'est donc le nombre positif dont le carré vaut $ab$.`]]]
  ],
  methods: [R`Avant de développer, regarder si une identité remarquable permet d'aller plus vite.`],
  errors: [R`Simplifier un terme d'une somme dans une fraction.`],
  counter: [R`$\dfrac{x+2}{2}$ n'est pas égal à $x$ : pour $x=4$, on obtient $3$.`]
});

extend("sec-equations", {
  sections: [
    ["Signe d'une expression affine", R`L'expression $ax+b$, avec $a\neq0$, s'annule en $-b/a$. Elle a le signe de $a$ à droite de cette valeur et le signe contraire à gauche. Ce résultat est la brique de tous les tableaux de signes : on place les valeurs charnières dans l'ordre croissant, une ligne par facteur, puis on applique la règle des signes colonne par colonne.`],
    ["Les quotients", R`Un quotient est nul quand son numérateur est nul et son dénominateur non nul. Son signe se lit comme celui d'un produit, mais la valeur interdite est marquée d'une double barre et n'appartient jamais à l'ensemble des solutions. On ne multiplie pas les deux membres d'une inéquation par une expression dont le signe est inconnu.`],
    ["Exemple rédigé : mettre un problème en équation", R`Un billet adulte coûte $4$ € de plus qu'un billet enfant ; deux adultes et trois enfants paient $43$ €. Notons $x$ le prix enfant : l'adulte coûte $x+4$. L'équation est $2(x+4)+3x=43$, soit $5x=35$ et $x=7$. Le billet enfant coûte $7$ €, l'adulte $11$ €. On vérifie : $22+21=43$.`],
    ["Pour réussir le contrôle", R`Définir l'inconnue par une phrase, conclure avec l'ensemble des solutions, et vérifier une valeur. Pour une inéquation, la réponse est un intervalle ou une réunion d'intervalles : les crochets se justifient par l'inégalité large ou stricte.`]
  ],
  theorems: [
    ["Produit nul", R`Un produit $AB$ est nul si et seulement si $A=0$ ou $B=0$.`, [["Sens direct", R`Si $AB=0$ et $A\neq0$, on divise par $A$ et l'on obtient $B=0$.`], ["Réciproque", R`Si l'un des facteurs est nul, le produit est nul.`]]],
    ["Signe de ax + b", R`Pour $a\neq0$ et $x_0=-b/a$ : $ax+b$ a le signe de $a$ pour $x>x_0$ et le signe opposé pour $x<x_0$.`, [["Factorisation", R`$ax+b=a(x-x_0)$.`], ["Signe", R`$x-x_0$ est positif à droite de $x_0$ et négatif à gauche : on applique la règle des signes.`]]]
  ],
  methods: [R`Pour une inéquation produit ou quotient, tout ramener d'un côté avant le tableau de signes.`],
  errors: [R`Inclure dans les solutions une valeur qui annule un dénominateur.`],
  counter: [R`$x^2=9$ n'équivaut pas à $x=3$ : le nombre $-3$ convient aussi.`]
});

extend("sec-vectors", {
  sections: [
    ["La relation de Chasles et le parallélogramme", R`Pour tous points : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. Le quadrilatère $ABCD$ est un parallélogramme exactement lorsque $\overrightarrow{AB}=\overrightarrow{DC}$, ce qui équivaut à des diagonales de même milieu. Un vecteur représente un déplacement, indépendamment du point de départ.`],
    ["Le déterminant", R`Pour $\vec u(x,y)$ et $\vec v(x',y')$, le déterminant est $xy'-yx'$. Il est nul exactement quand les vecteurs sont colinéaires. Il sert à démontrer un parallélisme, un alignement, ou à trouver la valeur d'un paramètre.`],
    ["Exemple rédigé : nature d'un triangle", R`Avec $A(0,0)$, $B(4,0)$, $C(2,2)$ dans un repère orthonormé : $AB=4$, $AC=\sqrt8$, $BC=\sqrt8$. Le triangle est isocèle en $C$. De plus $AC^2+BC^2=16=AB^2$ : par la réciproque de Pythagore, il est aussi rectangle en $C$.`],
    ["Pour réussir le contrôle", R`Écrire la formule avant de remplacer les coordonnées, respecter l'ordre « extrémité moins origine », et conclure par une phrase géométrique. Une figure à main levée permet de détecter un résultat invraisemblable.`]
  ],
  theorems: [
    ["Coordonnées du milieu", R`Dans un repère, le milieu $I$ de $[AB]$ a pour coordonnées les moyennes de celles de $A$ et $B$.`, [["Définition", R`$I$ est le milieu lorsque $\overrightarrow{AI}=\overrightarrow{IB}$.`], ["Coordonnées", R`$x_I-x_A=x_B-x_I$ donne $x_I=(x_A+x_B)/2$, et de même pour l'ordonnée.`]]],
    ["Distance dans un repère orthonormé", R`$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`, [["Triangle rectangle", R`Le point $C(x_B,y_A)$ forme avec $A$ et $B$ un triangle rectangle en $C$.`], ["Pythagore", R`$AB^2=AC^2+CB^2$, avec $AC=|x_B-x_A|$ et $CB=|y_B-y_A|$.`]]]
  ],
  methods: [R`Pour montrer qu'un quadrilatère est un parallélogramme, comparer deux vecteurs ou les milieux des diagonales.`],
  errors: [R`Écrire $\overrightarrow{AB}=\overrightarrow{CD}$ au lieu de $\overrightarrow{DC}$ pour le parallélogramme $ABCD$.`],
  counter: [R`Des diagonales de même longueur ne suffisent pas pour un rectangle : il faut aussi un parallélogramme.`]
});

extend("sec-functions", {
  sections: [
    ["Courbe représentative et lectures graphiques", R`La courbe de $f$ est l'ensemble des points $(x,f(x))$. L'image se lit sur l'axe des ordonnées, les antécédents sur l'axe des abscisses. Résoudre $f(x)=g(x)$ revient à chercher les abscisses des points d'intersection ; résoudre $f(x)<g(x)$, les abscisses où la première courbe est en dessous.`],
    ["Parité et extremums", R`$f$ est paire si son ensemble de définition est symétrique et $f(-x)=f(x)$ : la courbe est symétrique par rapport à l'axe des ordonnées. Elle est impaire si $f(-x)=-f(x)$ : symétrie par rapport à l'origine. Un maximum est une valeur atteinte et jamais dépassée.`],
    ["Exemple rédigé : trouver un minimum", R`Soit $f(x)=x^2-4x+7$. On écrit $f(x)=(x-2)^2+3$. Un carré est positif ou nul, donc $f(x)\ge3$ pour tout réel, avec égalité en $x=2$. Le minimum de $f$ est $3$, atteint en $2$. La fonction décroît avant $2$ et croît après.`],
    ["Pour réussir le contrôle", R`Distinguer « l'image de » et « un antécédent de », préciser sur quel intervalle une variation est affirmée, et accompagner toute lecture graphique du mot « environ » quand la valeur n'est pas exacte.`]
  ],
  theorems: [
    ["Variations d'une fonction affine", R`$x\mapsto mx+p$ est croissante si $m>0$ et décroissante si $m<0$.`, [["Différence", R`Pour $a<b$ : $f(b)-f(a)=m(b-a)$.`], ["Signe", R`$b-a>0$, donc la différence a le signe de $m$.`]]],
    ["Variations de la fonction inverse", R`La fonction $x\mapsto1/x$ est décroissante sur $]0,+\infty[$.`, [["Différence", R`Pour $0<a<b$ : $\dfrac1b-\dfrac1a=\dfrac{a-b}{ab}$.`], ["Signe", R`Le numérateur est négatif et le dénominateur positif, donc $1/b<1/a$.`]]]
  ],
  methods: [R`Pour prouver $f(x)\ge m$, étudier le signe de $f(x)-m$ en le factorisant.`],
  errors: [R`Lire les antécédents sur l'axe des ordonnées.`],
  counter: [R`Une fonction peut ne pas être paire ni impaire : $x\mapsto x+1$.`]
});

extend("sec-probability", {
  sections: [
    ["Quartiles et dispersion", R`La série étant rangée par ordre croissant, le premier quartile $Q_1$ est la plus petite valeur telle qu'au moins un quart des données lui soient inférieures ou égales ; $Q_3$ correspond aux trois quarts. L'écart interquartile $Q_3-Q_1$ mesure la dispersion de la moitié centrale, sans être sensible aux valeurs extrêmes.`],
    ["Pourcentages et évolutions", R`Augmenter de $t\%$ revient à multiplier par $1+t/100$ ; diminuer, par $1-t/100$. Des évolutions successives se composent en multipliant les coefficients, jamais en additionnant les pourcentages. Le taux d'évolution de $V_0$ à $V_1$ vaut $(V_1-V_0)/V_0$.`],
    ["Exemple rédigé : au moins une fois", R`On lance trois fois une pièce équilibrée. Le contraire de « au moins un pile » est « trois faces ». Il y a $8$ issues équiprobables, dont une seule donne trois faces. La probabilité cherchée est $1-1/8=7/8$. Passer par le contraire évite d'énumérer sept cas.`],
    ["Pour réussir le contrôle", R`Ranger la série avant toute recherche de médiane ou de quartile, préciser l'univers et l'hypothèse d'équiprobabilité, et vérifier qu'une probabilité est comprise entre $0$ et $1$.`]
  ],
  theorems: [
    ["Probabilité d'une réunion", R`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, [["Comptage", R`En additionnant $P(A)$ et $P(B)$, les issues communes sont comptées deux fois.`], ["Correction", R`On retranche donc une fois $P(A\cap B)$.`]]],
    ["Deux évolutions successives", R`Deux évolutions de coefficients $c_1$ et $c_2$ équivalent à une évolution de coefficient $c_1c_2$.`, [["Première", R`La valeur devient $c_1V$.`], ["Seconde", R`Elle devient ensuite $c_2(c_1V)=(c_1c_2)V$.`]]]
  ],
  methods: [R`Dresser un tableau à double entrée dès que deux caractères sont étudiés.`],
  errors: [R`Additionner des pourcentages d'évolutions successives.`],
  counter: [R`Une hausse de $50\%$ suivie d'une baisse de $50\%$ donne une baisse globale de $25\%$.`]
});

extend("sec-numbers", {
  sections: [
    ["Multiples, diviseurs et nombres premiers", R`Un entier $a$ est un multiple de $b$ s'il existe un entier $k$ avec $a=kb$. Un nombre premier a exactement deux diviseurs positifs : $1$ n'est pas premier. Tout entier supérieur à $1$ se décompose en produit de nombres premiers, ce qui permet de rendre une fraction irréductible et de comparer des diviseurs.`],
    ["Valeurs approchées et encadrements", R`Un encadrement à $10^{-n}$ près donne deux décimaux dont l'écart est $10^{-n}$ entourant le nombre. Une valeur arrondie n'est pas la valeur exacte : on garde les valeurs exactes dans les calculs et l'on arrondit à la fin. La calculatrice affiche toujours un décimal, même pour un irrationnel.`],
    ["Exemple rédigé : une condition de tolérance", R`Une pièce doit mesurer $25$ mm à $0{,}2$ mm près. La condition s'écrit $|L-25|\le0{,}2$, soit $L\in[24{,}8\,;25{,}2]$. Une pièce de $25{,}15$ mm est acceptée, une pièce de $24{,}7$ mm est refusée.`],
    ["Pour réussir le contrôle", R`Donner le plus petit ensemble contenant un nombre après l'avoir simplifié, savoir passer de la valeur absolue à l'intervalle et inversement, et rédiger les preuves sur la parité avec les écritures $2k$ et $2k+1$.`]
  ],
  theorems: [
    ["Valeur absolue et intervalle", R`Pour $r\ge0$ : $|x-a|\le r$ si et seulement si $x\in[a-r,a+r]$.`, [["Distance", R`$|x-a|\le r$ signifie que $x-a$ est compris entre $-r$ et $r$.`], ["Encadrement", R`On ajoute $a$ : $a-r\le x\le a+r$.`]]],
    ["Carré d'un nombre pair", R`Pour un entier $n$, $n^2$ est pair si et seulement si $n$ est pair.`, [["Si n est pair", R`$n=2k$ donne $n^2=2(2k^2)$, pair.`], ["Si n est impair", R`$n=2k+1$ donne $n^2=2(2k^2+2k)+1$, impair.`]]]
  ],
  methods: [R`Pour montrer qu'un nombre est multiple de $a$, le mettre sous la forme $a\times$ entier.`],
  errors: [R`Croire que $1$ est un nombre premier.`],
  counter: [R`La somme de deux nombres irrationnels peut être rationnelle : $\sqrt2+(-\sqrt2)=0$.`]
});

/* ═════════ Cours de Première étoffés ═════════ */
extend("pre-quadratic", {
  sections: [
    ["La parabole", R`La courbe de $ax^2+bx+c$ est une parabole de sommet $(\alpha,f(\alpha))$ avec $\alpha=-b/(2a)$, symétrique par rapport à la droite $x=\alpha$. Elle est tournée vers le haut si $a>0$, vers le bas si $a<0$. Le sommet donne donc le minimum ou le maximum.`],
    ["Choisir la bonne forme", R`La forme développée donne $f(0)=c$ ; la forme canonique donne l'extremum ; la forme factorisée donne les racines et le signe. Une racine évidente comme $1$ ou $-1$ évite le discriminant : l'autre s'obtient avec le produit $c/a$.`],
    ["Exemple rédigé : un problème d'optimisation", R`On dispose de $40$ m de clôture pour un enclos rectangulaire adossé à un mur. Notons $x$ la largeur : la longueur vaut $40-2x$ et l'aire $A(x)=x(40-2x)=-2(x-10)^2+200$. L'aire est maximale pour $x=10$ m : l'enclos mesure $10$ m sur $20$ m et couvre $200$ m².`],
    ["Pour réussir le contrôle", R`Vérifier que le coefficient de $x^2$ est non nul avant de calculer $\Delta$, justifier le signe par la règle « du signe de $a$ à l'extérieur des racines », et traiter les équations à paramètre en séparant les cas.`]
  ],
  theorems: [
    ["Forme canonique", R`Pour $a\neq0$ : $ax^2+bx+c=a\left(x+\dfrac b{2a}\right)^2-\dfrac{b^2-4ac}{4a}$.`, [["Mise en facteur", R`$ax^2+bx+c=a\left(x^2+\dfrac ba x\right)+c$.`], ["Compléter le carré", R`$x^2+\dfrac bax=\left(x+\dfrac b{2a}\right)^2-\dfrac{b^2}{4a^2}$, puis on regroupe les constantes.`]]],
    ["Résolution selon le discriminant", R`L'équation $ax^2+bx+c=0$ a deux solutions si $\Delta>0$, une si $\Delta=0$, aucune réelle si $\Delta<0$.`, [["Réécriture", R`Elle équivaut à $\left(x+\dfrac b{2a}\right)^2=\dfrac{\Delta}{4a^2}$.`], ["Conclusion", R`Un carré vaut un nombre positif de deux façons, zéro d'une seule, et ne vaut jamais un nombre négatif.`]]]
  ],
  methods: [R`Pour une inéquation, ramener à zéro d'un côté avant d'étudier le signe.`],
  errors: [R`Oublier le signe de $a$ dans le tableau de signes.`],
  counter: [R`$-x^2-1$ n'a pas de racine et reste strictement négatif : l'absence de racine ne signifie pas « positif ».`]
});

extend("pre-scalar", {
  sections: [
    ["Règles de calcul", R`Le produit scalaire est symétrique et se développe comme un produit : $(\vec u+\vec v)\cdot\vec w=\vec u\cdot\vec w+\vec v\cdot\vec w$ et $(k\vec u)\cdot\vec v=k(\vec u\cdot\vec v)$. On en déduit $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$.`],
    ["La projection orthogonale", R`Si $H$ est le projeté de $C$ sur $(AB)$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}$. Ce nombre vaut $AB\times AH$ si $H$ est du même côté que $B$ par rapport à $A$, et son opposé sinon. C'est la méthode la plus rapide dans les figures usuelles.`],
    ["Exemple rédigé : un ensemble de points", R`Soit $AB=6$ et $I$ le milieu. Cherchons les points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=16$. Comme $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-IA^2=MI^2-9$, la condition équivaut à $MI^2=25$. L'ensemble est le cercle de centre $I$ et de rayon $5$.`],
    ["Pour réussir le contrôle", R`Choisir la formule selon les données et le dire, ne pas oublier qu'un produit scalaire peut être négatif, et conclure sur un angle en tenant compte du signe du cosinus.`]
  ],
  theorems: [
    ["Transformation de MA·MB", R`Si $I$ est le milieu de $[AB]$ : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}4$.`, [["Chasles", R`$\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}-\overrightarrow{IA}$.`], ["Développement", R`Le produit vaut $MI^2-IA^2$, avec $IA=AB/2$.`]]],
    ["Orthogonalité et coordonnées", R`En repère orthonormé, $\vec u(x,y)$ et $\vec v(x',y')$ sont orthogonaux si et seulement si $xx'+yy'=0$.`, [["Caractérisation", R`L'orthogonalité équivaut à $\vec u\cdot\vec v=0$.`], ["Coordonnées", R`Dans un repère orthonormé, $\vec u\cdot\vec v=xx'+yy'$.`]]]
  ],
  methods: [R`Pour démontrer une perpendicularité sans repère, décomposer les vecteurs avec Chasles puis développer.`],
  errors: [R`Utiliser $xx'+yy'$ dans un repère non orthonormé.`],
  counter: [R`$\vec u\cdot\vec v=\vec u\cdot\vec w$ n'implique pas $\vec v=\vec w$.`]
});

extend("pre-sequences", {
  sections: [
    ["Étudier le sens de variation", R`Trois méthodes : étudier le signe de $u_{n+1}-u_n$ ; comparer $u_{n+1}/u_n$ à $1$ lorsque tous les termes sont strictement positifs ; si $u_n=f(n)$, utiliser les variations de $f$ sur $[0,+\infty[$.`],
    ["Les suites arithmético-géométriques", R`Pour $u_{n+1}=au_n+b$ avec $a\neq1$, on cherche $\ell$ tel que $\ell=a\ell+b$. La suite $v_n=u_n-\ell$ est géométrique de raison $a$ : on en déduit $u_n=\ell+a^n(u_0-\ell)$. Ces suites modélisent un pourcentage d'évolution suivi d'un ajout fixe.`],
    ["Exemple rédigé : somme de termes", R`Calculons $S=5+8+11+\dots+62$. C'est une suite arithmétique de raison $3$. Le nombre de termes vaut $(62-5)/3+1=20$. La somme est le nombre de termes multiplié par la moyenne des extrêmes : $S=20\times(5+62)/2=670$.`],
    ["Pour réussir le contrôle", R`Préciser le premier terme et son indice, compter les termes d'une somme, et justifier la nature d'une suite par une égalité vraie pour tout $n$, pas sur les premiers termes seulement.`]
  ],
  theorems: [
    ["Terme général arithmétique", R`Si $u_{n+1}=u_n+r$ pour tout $n$, alors $u_n=u_0+nr$.`, [["Écritures", R`$u_1-u_0=r$, $u_2-u_1=r$, et ainsi de suite jusqu'à $u_n-u_{n-1}=r$.`], ["Somme", R`En additionnant, les termes intermédiaires se simplifient : $u_n-u_0=nr$.`]]],
    ["Somme des termes d'une suite arithmétique", R`La somme de termes consécutifs vaut le nombre de termes multiplié par la moyenne du premier et du dernier.`, [["Deux ordres", R`On écrit la somme à l'endroit puis à l'envers.`], ["Colonnes", R`Chaque colonne a la même somme, premier plus dernier : le double de la somme vaut ce nombre multiplié par le nombre de termes.`]]]
  ],
  methods: [R`Reconnaître une évolution à taux constant comme une suite géométrique.`],
  errors: [R`Écrire $u_n=u_1+nr$ au lieu de $u_1+(n-1)r$.`],
  counter: [R`$1,2,4,7$ n'est ni arithmétique ni géométrique, bien que croissante.`]
});

extend("pre-derivative", {
  sections: [
    ["Dérivées usuelles et composées affines", R`À connaître : $(x^n)'=nx^{n-1}$, $(1/x)'=-1/x^2$, $(\sqrt x)'=1/(2\sqrt x)$ pour $x>0$. Pour une composée avec une fonction affine, $\big(g(ax+b)\big)'=a\,g'(ax+b)$. On précise toujours l'ensemble de dérivabilité.`],
    ["Le plan d'étude d'une fonction", R`Domaine de définition ; calcul de la dérivée ; factorisation ; signe ; tableau de variations avec les valeurs aux points remarquables ; tangentes demandées. Une dérivée non factorisée est rarement exploitable.`],
    ["Exemple rédigé : une étude complète", R`Soit $f(x)=x+1/x$ sur $]0,+\infty[$. On a $f'(x)=1-1/x^2=(x-1)(x+1)/x^2$. Sur le domaine, le signe est celui de $x-1$. La fonction décroît sur $]0,1]$ puis croît : son minimum est $f(1)=2$. Ainsi $x+1/x\ge2$ pour tout $x>0$.`],
    ["Pour réussir le contrôle", R`Justifier les variations par le signe de la dérivée sur un intervalle, ne pas confondre $f(a)$ et $f'(a)$, et vérifier qu'une dérivée nulle change bien de signe avant d'annoncer un extremum.`]
  ],
  theorems: [
    ["Dérivée d'une somme", R`Si $u$ et $v$ sont dérivables en $a$, alors $u+v$ l'est et $(u+v)'(a)=u'(a)+v'(a)$.`, [["Taux", R`Le taux de variation de $u+v$ est la somme des taux de $u$ et de $v$.`], ["Limite", R`La limite d'une somme est la somme des limites.`]]],
    ["Dérivée de la fonction inverse", R`Pour $a\neq0$ : la dérivée de $1/x$ en $a$ vaut $-1/a^2$.`, [["Taux", R`$\dfrac1h\left(\dfrac1{a+h}-\dfrac1a\right)=\dfrac{-1}{a(a+h)}$.`], ["Limite", R`Quand $h\to0$, on obtient $-1/a^2$.`]]]
  ],
  methods: [R`Pour une optimisation, traduire en fonction, préciser le domaine, étudier les variations puis répondre dans le contexte.`],
  errors: [R`Écrire que la dérivée d'un quotient est le quotient des dérivées.`],
  counter: [R`$\sqrt x$ est définie en $0$ sans y être dérivable.`]
});

extend("pre-exponential", {
  sections: [
    ["Variations et courbe", R`L'exponentielle est strictement positive et strictement croissante. On a $e^0=1$ et $e^1=e\approx2{,}718$. Sa tangente en $0$ est $y=x+1$. On en déduit : $e^a<e^b$ équivaut à $a<b$, ce qui résout équations et inéquations.`],
    ["Dériver et modéliser", R`La dérivée de $x\mapsto e^{ax+b}$ est $ae^{ax+b}$. Une fonction $t\mapsto Ce^{kt}$ modélise une croissance ($k>0$) ou une décroissance ($k<0$) : sur des durées égales, elle est multipliée par un même facteur. Les valeurs $e^{kn}$ forment une suite géométrique de raison $e^k$.`],
    ["Exemple rédigé : lire le cercle trigonométrique", R`Cherchons cosinus et sinus de $5\pi/6$. On écrit $5\pi/6=\pi-\pi/6$. Le point est le symétrique, par rapport à l'axe des ordonnées, de celui d'angle $\pi/6$. Donc $\cos(5\pi/6)=-\sqrt3/2$ et $\sin(5\pi/6)=1/2$.`],
    ["Pour réussir le contrôle", R`Factoriser par une exponentielle pour étudier un signe, car elle ne s'annule jamais. Connaître les valeurs remarquables en $0$, $\pi/6$, $\pi/4$, $\pi/3$ et $\pi/2$, et les retrouver ailleurs par symétrie.`]
  ],
  theorems: [
    ["Stricte positivité", R`Pour tout réel $x$, $e^x>0$.`, [["Carré", R`$e^x=e^{x/2}\times e^{x/2}=(e^{x/2})^2\ge0$.`], ["Non nul", R`$e^x\times e^{-x}=1$, donc $e^x$ n'est jamais nul.`]]],
    ["Identité trigonométrique", R`Pour tout réel $x$ : $\cos^2x+\sin^2x=1$.`, [["Point du cercle", R`Le point associé à $x$ a pour coordonnées $(\cos x,\sin x)$.`], ["Distance", R`Il est à la distance $1$ de l'origine : la somme des carrés des coordonnées vaut $1$.`]]]
  ],
  methods: [R`Pour étudier le signe d'un produit contenant $e^x$, ne regarder que les autres facteurs.`],
  errors: [R`Croire que $\cos(a+b)=\cos a+\cos b$.`],
  counter: [R`$e^{x^2}$ n'est pas égal à $(e^x)^2$ : pour $x=3$, les exposants sont $9$ et $6$.`]
});

extend("pre-probability", {
  sections: [
    ["Indépendance et répétitions", R`Deux événements sont indépendants lorsque la réalisation de l'un ne modifie pas la probabilité de l'autre : $P_A(B)=P(B)$ quand $P(A)>0$. Dans un tirage avec remise, les tirages sont indépendants ; sans remise, la composition change et les probabilités des branches aussi.`],
    ["Espérance, variance et écart type", R`$E(X)=\sum x_ip_i$ est la valeur moyenne attendue. La variance $V(X)=\sum(x_i-E(X))^2p_i$ mesure la dispersion autour de cette moyenne, et l'écart type $\sigma=\sqrt{V(X)}$ s'exprime dans la même unité que $X$. On a $E(aX+b)=aE(X)+b$.`],
    ["Exemple rédigé : décider d'un jeu", R`On gagne $9$ € avec probabilité $0{,}1$ et l'on perd $1$ € sinon. L'espérance vaut $9\times0{,}1-1\times0{,}9=0$ : le jeu est équitable. La variance vaut $81\times0{,}1+1\times0{,}9=9$ et l'écart type $3$ € : les résultats individuels restent très dispersés.`],
    ["Pour réussir le contrôle", R`Nommer les événements, dessiner l'arbre complet, écrire la formule avant le calcul et vérifier que la somme des probabilités d'une loi vaut $1$.`]
  ],
  theorems: [
    ["Formule du produit", R`Si $P(A)>0$ : $P(A\cap B)=P(A)\,P_A(B)$.`, [["Définition", R`$P_A(B)=P(A\cap B)/P(A)$.`], ["Produit", R`On multiplie les deux membres par $P(A)$.`]]],
    ["Linéarité de l'espérance (transformation affine)", R`$E(aX+b)=aE(X)+b$.`, [["Définition", R`$E(aX+b)=\sum(ax_i+b)p_i$.`], ["Séparation", R`Cela vaut $a\sum x_ip_i+b\sum p_i$, avec $\sum p_i=1$.`]]]
  ],
  methods: [R`Pour « au moins un », calculer la probabilité du contraire.`],
  errors: [R`Additionner des probabilités le long d'un chemin au lieu de les multiplier.`],
  counter: [R`Deux variables de même espérance peuvent avoir des dispersions très différentes.`]
});

extend("pre-geometry", {
  sections: [
    ["Passer d'une description à l'autre", R`Une droite peut être donnée par deux points, un point et un vecteur directeur, un point et un vecteur normal, ou une équation. De $ax+by+c=0$ on lit le vecteur normal $(a,b)$ et le vecteur directeur $(-b,a)$. Si $b\neq0$, l'équation réduite est $y=-\dfrac abx-\dfrac cb$.`],
    ["Positions relatives", R`Deux droites sont parallèles lorsque leurs vecteurs normaux sont colinéaires, perpendiculaires lorsqu'ils sont orthogonaux. Pour une droite et un cercle, on substitue : le discriminant de l'équation obtenue indique deux points communs, un seul (tangente) ou aucun.`],
    ["Exemple rédigé : tangente à un cercle", R`Le cercle de centre $\Omega(1,2)$ passe par $A(4,6)$. La tangente en $A$ est perpendiculaire au rayon : $\overrightarrow{\Omega A}(3,4)$ est un vecteur normal. Son équation est $3(x-4)+4(y-6)=0$, soit $3x+4y-36=0$.`],
    ["Pour réussir le contrôle", R`Vérifier une équation avec les points connus, compléter les carrés proprement, et distinguer le rayon de son carré.`]
  ],
  theorems: [
    ["Équation d'un cercle", R`$M(x,y)$ est sur le cercle de centre $\Omega(x_0,y_0)$ et de rayon $r$ si et seulement si $(x-x_0)^2+(y-y_0)^2=r^2$.`, [["Distance", R`$M$ est sur le cercle quand $\Omega M=r$, soit $\Omega M^2=r^2$ car les deux nombres sont positifs.`], ["Coordonnées", R`$\Omega M^2=(x-x_0)^2+(y-y_0)^2$.`]]],
    ["Vecteur normal d'une droite", R`La droite $ax+by+c=0$ admet $(a,b)$ pour vecteur normal en repère orthonormé.`, [["Direction", R`$(-b,a)$ dirige la droite.`], ["Orthogonalité", R`$a\times(-b)+b\times a=0$.`]]]
  ],
  methods: [R`Pour un projeté orthogonal, paramétrer la perpendiculaire puis chercher l'intersection.`],
  errors: [R`Lire le centre avec le mauvais signe dans $(x-x_0)^2$.`],
  counter: [R`$x^2+y^2-2x+1=0$ ne définit qu'un point, et non un cercle.`]
});
/* ═════════ Derniers cours courts de Terminale ═════════ */
extend("term-equations", {
  sections: [
    ["Polynômes de degré 3 et plus", R`Lorsqu'un réel $a$ annule un polynôme $P$, on peut écrire $P(x)=(x-a)Q(x)$ avec $Q$ de degré inférieur d'une unité. On trouve $Q$ par identification des coefficients. Pour un degré $3$, $Q$ est un trinôme que l'on étudie avec son discriminant. Une racine évidente se cherche parmi $0$, $1$, $-1$, $2$ et $-2$.`],
    ["Équations qui se ramènent au second degré", R`Une équation bicarrée se résout en posant $X=x^2$, avec $X\ge0$. Une équation contenant $e^x$ se résout avec $X=e^x>0$. Une équation avec quotient demande d'abord d'exclure les valeurs interdites. Dans les trois cas, on rejette les valeurs de $X$ incompatibles avant de revenir à $x$.`],
    ["Exemple rédigé : une factorisation complète", R`Soit $P(x)=x^3-4x^2+x+6$. On remarque $P(-1)=0$. En écrivant $P(x)=(x+1)(x^2+bx+c)$ et en identifiant, on trouve $b=-5$ et $c=6$. Ainsi $P(x)=(x+1)(x-2)(x-3)$. Les solutions de $P(x)=0$ sont $-1$, $2$ et $3$, et un tableau de signes donne le signe de $P$.`],
    ["Pour réussir le contrôle", R`Vérifier chaque racine annoncée en la remplaçant, justifier la factorisation en redéveloppant, et ne jamais diviser les deux membres par une expression qui peut s'annuler.`]
  ],
  theorems: [
    ["Factorisation par x − a", R`Si $P$ est un polynôme et $P(a)=0$, il existe un polynôme $Q$ tel que $P(x)=(x-a)Q(x)$.`, [["Différence", R`$P(x)=P(x)-P(a)$ est une combinaison des différences $x^k-a^k$.`], ["Facteur commun", R`Chaque $x^k-a^k$ vaut $(x-a)(x^{k-1}+x^{k-2}a+\dots+a^{k-1})$ : on met $x-a$ en facteur.`]]],
    ["Somme et produit de deux nombres", R`Deux réels de somme $S$ et de produit $P$ sont les solutions de $x^2-Sx+P=0$.`, [["Développement", R`$(x-u)(x-v)=x^2-(u+v)x+uv$.`], ["Identification", R`Avec $u+v=S$ et $uv=P$, les racines de $x^2-Sx+P$ sont $u$ et $v$.`]]]
  ],
  methods: [R`Avant de calculer un discriminant, tester une factorisation évidente.`],
  errors: [R`Oublier la condition $X\ge0$ après le changement $X=x^2$.`],
  counter: [R`Un polynôme de degré $4$ sans racine réelle existe : $x^4+1$.`]
});

extend("trigonometry", {
  sections: [
    ["Les fonctions sinus et cosinus", R`Elles sont définies sur $\mathbb R$, $2\pi$-périodiques et à valeurs dans $[-1,1]$. Le cosinus est pair, le sinus impair. Il suffit donc de les étudier sur $[0,\pi]$, puis de compléter par symétrie et périodicité. Leurs dérivées sont $\sin'=\cos$ et $\cos'=-\sin$.`],
    ["Dériver une composée", R`Pour $a$ et $b$ réels : la dérivée de $\sin(ax+b)$ est $a\cos(ax+b)$, celle de $\cos(ax+b)$ est $-a\sin(ax+b)$. La fonction $x\mapsto\cos(ax+b)$ a pour période $2\pi/|a|$ lorsque $a\neq0$. Ces fonctions modélisent les phénomènes périodiques.`],
    ["Exemple rédigé : résoudre une inéquation", R`Résolvons $\sin x\ge\dfrac12$ sur $[0,2\pi]$. Sur le cercle, les points d'ordonnée $\dfrac12$ correspondent à $\dfrac\pi6$ et $\dfrac{5\pi}6$. Les points d'ordonnée supérieure forment l'arc situé entre eux. L'ensemble des solutions est $\left[\dfrac\pi6,\dfrac{5\pi}6\right]$.`],
    ["Pour réussir le contrôle", R`Dessiner le cercle avant de répondre, préciser l'intervalle de résolution, et ne pas oublier la seconde famille de solutions d'une équation en cosinus ou en sinus.`]
  ],
  theorems: [
    ["Résolution de cos x = cos a", R`$\cos x=\cos a$ si et seulement si $x=a+2k\pi$ ou $x=-a+2k\pi$ avec $k\in\mathbb Z$.`, [["Cercle", R`Les points du cercle de même abscisse que celui d'angle $a$ sont ce point et son symétrique par rapport à l'axe des abscisses.`], ["Angles", R`Ils correspondent aux angles $a$ et $-a$, à un nombre entier de tours près.`]]],
    ["Résolution de sin x = sin a", R`$\sin x=\sin a$ si et seulement si $x=a+2k\pi$ ou $x=\pi-a+2k\pi$ avec $k\in\mathbb Z$.`, [["Cercle", R`Les points de même ordonnée que celui d'angle $a$ sont ce point et son symétrique par rapport à l'axe des ordonnées.`], ["Angles", R`Ils correspondent aux angles $a$ et $\pi-a$, à un multiple de $2\pi$ près.`]]]
  ],
  methods: [R`Pour une équation du second degré en $\cos x$, poser $X=\cos x$ et garder les valeurs de $[-1,1]$.`],
  errors: [R`Écrire $\cos(2x)=2\cos x$.`],
  counter: [R`$\sin x=2$ n'a aucune solution réelle : le sinus ne dépasse pas $1$.`]
});

extend("probability", {
  sections: [
    ["Tableaux et arbres : deux outils complémentaires", R`Un tableau à double entrée convient lorsque deux caractères sont observés sur la même population ; un arbre convient lorsque les étapes se succèdent. Dans les deux cas, on vérifie que les totaux sont cohérents. Une probabilité conditionnelle se lit en restreignant l'univers à la ligne, à la colonne ou à la branche concernée.`],
    ["Schéma de Bernoulli", R`Répéter $n$ fois, de manière indépendante, une épreuve à deux issues forme un schéma de Bernoulli. La probabilité d'un chemin comportant $k$ succès vaut $p^k(1-p)^{n-k}$, et le nombre de tels chemins est le coefficient binomial. Le nombre de succès suit alors une loi binomiale.`],
    ["Exemple rédigé : inverser un conditionnement", R`Un contrôle qualité accepte à tort $4\%$ des pièces défectueuses et rejette à tort $2\%$ des bonnes ; $5\%$ des pièces sont défectueuses. La probabilité d'être rejetée vaut $0{,}05\times0{,}96+0{,}95\times0{,}02=0{,}067$. Parmi les rejetées, la part réellement défectueuse est $0{,}048/0{,}067$, environ $72\%$.`],
    ["Pour réussir le contrôle", R`Nommer les événements avant tout calcul, distinguer $P_A(B)$ de $P_B(A)$ par une phrase, et interpréter le résultat final dans le contexte.`]
  ],
  theorems: [
    ["Formule de Bayes", R`Si $P(A)>0$ et $P(B)>0$ : $P_B(A)=\dfrac{P(A)\,P_A(B)}{P(B)}$.`, [["Intersection", R`$P(A\cap B)=P(A)\,P_A(B)$.`], ["Conditionnement", R`$P_B(A)=P(A\cap B)/P(B)$.`]]],
    ["Espérance d'une variable de Bernoulli", R`Si $X$ suit la loi de Bernoulli de paramètre $p$ : $E(X)=p$ et $V(X)=p(1-p)$.`, [["Espérance", R`$E(X)=1\times p+0\times(1-p)=p$.`], ["Variance", R`$E(X^2)=p$ car $X^2=X$, donc $V(X)=p-p^2$.`]]]
  ],
  methods: [R`Pour « au moins un », passer par l'événement contraire.`],
  errors: [R`Supposer des événements indépendants sans que l'énoncé le permette.`],
  counter: [R`Un test fiable à $98\%$ peut donner une majorité de fausses alertes si la maladie est très rare.`]
});

extend("term-logarithm", {
  sections: [
    ["Étudier une fonction avec ln", R`On commence par le domaine : l'argument du logarithme doit être strictement positif. On dérive avec $(\ln u)'=u'/u$, on réduit au même dénominateur, puis on étudie le signe. Les limites aux bornes du domaine utilisent les croissances comparées.`],
    ["Exemple rédigé : une inéquation avec une suite", R`À partir de quel rang a-t-on $100\times0{,}9^n<5$ ? On isole la puissance : $0{,}9^n<0{,}05$. Le logarithme est croissant, donc $n\ln0{,}9<\ln0{,}05$. Comme $\ln0{,}9<0$, la division change le sens : $n>\ln0{,}05/\ln0{,}9\approx28{,}4$. Le plus petit rang est $29$.`],
    ["Pour réussir le contrôle", R`Écrire les conditions d'existence, appliquer les règles algébriques seulement à des nombres positifs, et signaler explicitement le changement de sens quand on divise par un logarithme négatif.`]
  ],
  theorems: [
    ["Logarithme d'un quotient", R`Pour $a,b>0$ : $\ln\dfrac ab=\ln a-\ln b$.`, [["Produit", R`$a=\dfrac ab\times b$, donc $\ln a=\ln\dfrac ab+\ln b$.`], ["Conclusion", R`On isole $\ln\dfrac ab$.`]]],
    ["Croissance comparée du logarithme", R`$\dfrac{\ln x}{x}\to0$ quand $x\to+\infty$.`, [["Majoration", R`Pour $t>0$, $\ln t\le t-1$. Avec $t=\sqrt x$ : $\ln x=2\ln\sqrt x\le2\sqrt x$.`], ["Encadrement", R`Pour $x\ge1$ : $0\le\dfrac{\ln x}x\le\dfrac2{\sqrt x}$, qui tend vers $0$.`]]]
  ],
  methods: [R`Pour comparer des puissances à grands exposants, comparer leurs logarithmes.`],
  errors: [R`Écrire $\ln a\times\ln b=\ln a+\ln b$.`],
  counter: [R`$\ln x$ tend vers $+\infty$ bien que sa dérivée tende vers $0$.`]
});

extend("term-integrals", {
  sections: [
    ["Positivité, linéarité et encadrement", R`L'intégrale conserve l'ordre lorsque les bornes sont rangées : si $f\le g$ sur $[a,b]$, alors $\int_a^bf\le\int_a^bg$. On en déduit un encadrement : si $m\le f\le M$, alors $m(b-a)\le\int_a^bf\le M(b-a)$. Ces inégalités donnent des limites de suites d'intégrales.`],
    ["Exemple rédigé : aire entre deux courbes", R`Calculons l'aire entre $y=4-x^2$ et $y=x+2$. Les courbes se coupent quand $x^2+x-2=0$, soit en $-2$ et $1$. Entre ces valeurs, la parabole est au-dessus. L'aire vaut $\int_{-2}^1(2-x-x^2)\,dx=\dfrac92$ unités d'aire.`],
    ["Pour réussir le contrôle", R`Justifier la continuité, écrire la primitive entre crochets, contrôler le signe du résultat avec la figure, et donner l'unité d'aire lorsqu'on parle d'aire.`]
  ],
  theorems: [
    ["Primitives d'une même fonction", R`Deux primitives d'une fonction sur un intervalle diffèrent d'une constante.`, [["Différence", R`Si $F'=G'=f$, alors $(F-G)'=0$ sur l'intervalle.`], ["Conclusion", R`Une fonction de dérivée nulle sur un intervalle est constante.`]]],
    ["Encadrement par les bornes de la fonction", R`Si $m\le f(x)\le M$ sur $[a,b]$ avec $a\le b$, alors $m(b-a)\le\int_a^bf\le M(b-a)$.`, [["Positivité", R`Les fonctions $f-m$ et $M-f$ sont positives, donc d'intégrales positives.`], ["Linéarité", R`L'intégrale d'une constante $c$ vaut $c(b-a)$, d'où les deux inégalités.`]]]
  ],
  methods: [R`Avant de calculer une aire, chercher les points d'intersection des courbes.`],
  errors: [R`Inverser les bornes sans changer le signe.`],
  counter: [R`Une intégrale positive n'implique pas que la fonction soit positive partout.`]
});

extend("term-differential", {
  sections: [
    ["Modéliser une situation", R`Une phrase comme « la vitesse de variation est proportionnelle à la quantité » se traduit par $y'=ay$ ; « proportionnelle à l'écart avec une valeur » par $y'=a(y-L)$. Le signe de $a$ indique si l'on s'éloigne ou si l'on se rapproche de l'équilibre. On précise les unités et l'instant initial.`],
    ["Exemple rédigé : un médicament dans le sang", R`La quantité $q$ est éliminée à un taux de $0{,}2$ par heure et vaut $50$ mg au départ : $q'=-0{,}2q$, donc $q(t)=50e^{-0{,}2t}$. Elle descend sous $10$ mg quand $e^{-0{,}2t}<0{,}2$, soit $t>-\ln0{,}2/0{,}2\approx8{,}05$ heures.`],
    ["Pour réussir le contrôle", R`Vérifier la solution en la dérivant, appliquer la condition initiale à la fin, et répondre à la question concrète avec une phrase et une unité.`]
  ],
  theorems: [
    ["Solutions de y' = ay", R`Les solutions sur $\mathbb R$ sont les fonctions $x\mapsto Ce^{ax}$.`, [["Vérification", R`La dérivée de $Ce^{ax}$ est $aCe^{ax}$.`], ["Toutes les solutions", R`Si $y'=ay$, la fonction $ye^{-ax}$ a une dérivée nulle : elle est constante.`]]],
    ["Unicité avec condition initiale", R`Pour tous réels $x_0,y_0$, une unique solution de $y'=ay$ vérifie $y(x_0)=y_0$.`, [["Constante", R`$Ce^{ax_0}=y_0$ équivaut à $C=y_0e^{-ax_0}$.`], ["Conclusion", R`La constante est déterminée de façon unique.`]]]
  ],
  methods: [R`Repérer l'équilibre avant de résoudre : il donne la limite quand $a<0$.`],
  errors: [R`Confondre le taux $a$ et le coefficient d'évolution.`],
  counter: [R`Deux solutions différentes de $y'=ay$ ne prennent jamais la même valeur au même instant.`]
});

extend("term-counting", {
  sections: [
    ["Le triangle de Pascal", R`La relation de Pascal construit les coefficients ligne par ligne : chaque nombre est la somme des deux situés au-dessus. La ligne $n$ donne les coefficients de $(a+b)^n$. Elle est symétrique, commence et finit par $1$, et la somme de ses termes vaut $2^n$.`],
    ["Reconnaître la situation", R`Tirages successifs avec remise : liste, $n^k$. Successifs sans remise : arrangement, $n(n-1)\cdots(n-k+1)$. Simultanés : combinaison, $\binom nk$. Rangement de tous les objets : permutation, $n!$. Un exemple en petit nombre permet de contrôler la formule choisie.`],
    ["Exemple rédigé : un comité avec contrainte", R`Parmi $7$ femmes et $5$ hommes, on forme un comité de $4$ personnes avec au moins un homme. Au total $\binom{12}4=495$ comités, dont $\binom74=35$ sans homme. Il y en a donc $460$ avec au moins un homme.`],
    ["Pour réussir le contrôle", R`Expliquer en une phrase ce que l'on choisit à chaque étape, préciser si l'ordre compte, et vérifier que le résultat est un entier plausible.`]
  ],
  theorems: [
    ["Formule du binôme", R`Pour tous $a,b$ et $n\in\mathbb N$ : $(a+b)^n=\sum_{k=0}^n\dbinom nka^kb^{n-k}$.`, [["Développement", R`En développant les $n$ facteurs, on choisit $a$ ou $b$ dans chacun.`], ["Comptage", R`Le terme $a^kb^{n-k}$ apparaît autant de fois qu'il y a de choix des $k$ facteurs donnant $a$.`]]],
    ["Nombre de parties d'un ensemble", R`Un ensemble à $n$ éléments possède $2^n$ parties.`, [["Choix", R`Pour former une partie, on décide pour chaque élément s'il y figure.`], ["Produit", R`Il y a deux décisions possibles par élément, soit $2^n$ parties.`]]]
  ],
  methods: [R`Quand le comptage direct a trop de cas, compter le contraire.`],
  errors: [R`Tenir compte de l'ordre dans un tirage simultané, où il n'y en a pas.`],
  counter: [R`$\binom42=6$, alors que le nombre de listes ordonnées sans répétition vaut $12$.`]
});

extend("term-limits", {
  sections: [
    ["Les opérations et leurs limites", R`La limite d'une somme, d'un produit ou d'un quotient se déduit des limites quand le résultat est déterminé. Pour une composée, si $u(x)\to b$ et $f(y)\to\ell$ quand $y\to b$, alors $f(u(x))\to\ell$. On écrit les deux étapes séparément.`],
    ["Croissances comparées", R`En $+\infty$, l'exponentielle l'emporte sur toute puissance, et toute puissance sur le logarithme : $e^x/x^n\to+\infty$, $\ln x/x\to0$, $xe^{-x}\to0$. En $0^+$, $x\ln x\to0$. Ces résultats lèvent les formes indéterminées les plus fréquentes.`],
    ["Exemple rédigé : étude aux bornes", R`Soit $f(x)=(x+1)e^{-x}$. En $-\infty$, $x+1\to-\infty$ et $e^{-x}\to+\infty$ : le produit tend vers $-\infty$. En $+\infty$, on écrit $f(x)=xe^{-x}+e^{-x}$, somme de deux termes tendant vers $0$. La droite $y=0$ est asymptote en $+\infty$.`],
    ["Pour réussir le contrôle", R`Nommer la forme indéterminée avant de la lever, citer le théorème utilisé, et interpréter graphiquement chaque limite finie ou infinie.`]
  ],
  theorems: [
    ["Comparaison pour les fonctions", R`Si $f\ge g$ au voisinage de $+\infty$ et si $g\to+\infty$, alors $f\to+\infty$.`, [["Seuil", R`Pour tout $A$, il existe un rang à partir duquel $g(x)>A$.`], ["Conclusion", R`Au-delà, $f(x)\ge g(x)>A$ : $f$ tend vers $+\infty$.`]]],
    ["Exponentielle et identité", R`$\dfrac{e^x}{x}\to+\infty$ quand $x\to+\infty$.`, [["Minoration", R`La fonction $e^x-x^2/2$ a pour dérivée $e^x-x>0$ et vaut $1$ en $0$ : elle est positive pour $x\ge0$.`], ["Conclusion", R`Pour $x>0$, $e^x/x\ge x/2$, qui tend vers $+\infty$.`]]]
  ],
  methods: [R`Mettre en facteur le terme qui croît le plus vite.`],
  errors: [R`Appliquer une règle sur les quotients à la forme $0/0$.`],
  counter: [R`$\sin x$ n'a pas de limite en $+\infty$ bien qu'elle soit bornée.`]
});

/* ═════════ Maths Expertes ═════════ */
extend("term-complex", {
  sections: [
    ["Le conjugué et ses règles", R`Pour $z=a+ib$, le conjugué est $\overline z=a-ib$. La conjugaison respecte les opérations : $\overline{z+w}=\overline z+\overline w$ et $\overline{zw}=\overline z\,\overline w$. De plus $z$ est réel si et seulement si $\overline z=z$, imaginaire pur si et seulement si $\overline z=-z$. On a aussi $z\overline z=a^2+b^2$.`],
    ["Équations polynomiales dans C", R`Un trinôme à coefficients réels de discriminant négatif a deux racines complexes conjuguées $\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$. Pour un degré plus élevé, si $\alpha$ est racine, on factorise par $z-\alpha$. Un polynôme de degré $n$ a au plus $n$ racines.`],
    ["Exemple rédigé : une équation de degré 4", R`Résolvons $z^4+3z^2-4=0$. Avec $Z=z^2$, on a $Z^2+3Z-4=0$, soit $Z=1$ ou $Z=-4$. De $z^2=1$ on tire $z=\pm1$, de $z^2=-4$ on tire $z=\pm2i$. L'équation a quatre solutions : $1$, $-1$, $2i$ et $-2i$.`],
    ["Pour réussir le contrôle", R`Mettre le résultat sous la forme demandée, séparer clairement parties réelle et imaginaire, et ne jamais écrire d'inégalité entre deux nombres complexes non réels.`]
  ],
  theorems: [
    ["Racines conjuguées", R`Si $P$ est un polynôme à coefficients réels et $P(\alpha)=0$, alors $P(\overline\alpha)=0$.`, [["Conjugaison", R`En conjuguant $P(\alpha)=0$, et puisque les coefficients sont réels, on obtient $P(\overline\alpha)$.`], ["Conclusion", R`Le conjugué de $0$ est $0$ : $\overline\alpha$ est racine.`]]],
    ["Produit d'un complexe par son conjugué", R`Pour tout $z\in\mathbb C$ : $z\overline z=|z|^2$.`, [["Calcul", R`$(a+ib)(a-ib)=a^2-(ib)^2=a^2+b^2$.`], ["Module", R`C'est le carré du module de $z$.`]]]
  ],
  methods: [R`Pour un quotient, multiplier numérateur et dénominateur par le conjugué du dénominateur.`],
  errors: [R`Écrire $\sqrt{-4}=2i$ comme si la racine carrée s'étendait aux négatifs.`],
  counter: [R`Avec des coefficients non réels, les racines ne sont pas conjuguées : $z^2=i$.`]
});

extend("complex", {
  sections: [
    ["Interprétation géométrique", R`Le point $M$ d'affixe $z$ vérifie $OM=|z|$. Pour deux points d'affixes $z_A$ et $z_B$, la distance $AB$ vaut $|z_B-z_A|$, et l'argument de $z_B-z_A$ mesure l'angle du vecteur avec l'axe réel. Les ensembles $|z-z_A|=r$ sont des cercles, les ensembles $|z-z_A|=|z-z_B|$ des médiatrices.`],
    ["Rotations et alignements", R`Multiplier par $e^{i\theta}$ fait tourner d'un angle $\theta$ autour de l'origine. Le quotient $\dfrac{z_C-z_A}{z_B-z_A}$ renseigne sur le triangle $ABC$ : réel, les points sont alignés ; imaginaire pur, l'angle en $A$ est droit ; de module $1$, le triangle est isocèle en $A$.`],
    ["Exemple rédigé : un triangle équilatéral", R`Les points d'affixes $0$, $1$ et $e^{i\pi/3}$ forment-ils un triangle équilatéral ? Les distances à l'origine valent $1$. La troisième vaut $|e^{i\pi/3}-1|=\left|-\dfrac12+i\dfrac{\sqrt3}2\right|=1$. Les trois côtés sont égaux : le triangle est équilatéral.`],
    ["Pour réussir le contrôle", R`Choisir la forme adaptée : algébrique pour les sommes, exponentielle pour les produits et les puissances. Donner un argument à $2\pi$ près et le vérifier sur une figure.`]
  ],
  theorems: [
    ["Argument d'un produit", R`Pour $z,w$ non nuls : $\arg(zw)=\arg z+\arg w$ à $2\pi$ près.`, [["Formes exponentielles", R`$z=re^{i\alpha}$ et $w=se^{i\beta}$.`], ["Produit", R`$zw=rs\,e^{i(\alpha+\beta)}$ avec $rs>0$.`]]],
    ["Inégalité triangulaire", R`Pour tous complexes $z,w$ : $|z+w|\le|z|+|w|$.`, [["Carré", R`$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$.`], ["Majoration", R`$\operatorname{Re}(z\overline w)\le|z\overline w|=|z||w|$, d'où $|z+w|^2\le(|z|+|w|)^2$.`]]]
  ],
  methods: [R`Pour montrer un alignement, vérifier que le quotient des différences d'affixes est réel.`],
  errors: [R`Écrire $|z+w|=|z|+|w|$.`],
  counter: [R`$|1+(-1)|=0$ alors que $|1|+|-1|=2$.`]
});

extend("exp-graphs", {
  sections: [
    ["Puissances d'une matrice", R`Les puissances d'une matrice carrée se calculent par récurrence. Elles sont immédiates pour une matrice diagonale. Lorsque $A=aI+N$ avec $N$ nilpotente, la formule du binôme s'applique car $I$ commute avec $N$. Pour une conjecture, on calcule les premiers termes puis on démontre par récurrence.`],
    ["Suites de matrices colonnes", R`Une relation $U_{n+1}=AU_n+B$ décrit l'évolution simultanée de plusieurs quantités. Si une colonne $C$ vérifie $C=AC+B$, alors $V_n=U_n-C$ satisfait $V_{n+1}=AV_n$, d'où $V_n=A^nV_0$. C'est l'analogue matriciel des suites arithmético-géométriques.`],
    ["Exemple rédigé : une chaîne à deux états", R`Un client reste chez l'opérateur A avec probabilité $0{,}8$ et passe de B à A avec probabilité $0{,}4$. La part $a_n$ vérifie $a_{n+1}=0{,}8a_n+0{,}4(1-a_n)=0{,}4a_n+0{,}4$. La limite $\ell$ vérifie $\ell=0{,}4\ell+0{,}4$, soit $\ell=2/3$.`],
    ["Pour réussir le contrôle", R`Indiquer l'ordre des sommets avant d'écrire une matrice d'adjacence, vérifier les dimensions d'un produit, et contrôler que chaque ligne d'une matrice de transition a pour somme $1$.`]
  ],
  theorems: [
    ["Somme des degrés", R`Dans un graphe non orienté, la somme des degrés vaut le double du nombre d'arêtes.`, [["Comptage", R`En additionnant les degrés, on compte les extrémités d'arêtes.`], ["Conclusion", R`Chaque arête a exactement deux extrémités.`]]],
    ["Inverse d'une matrice 2×2", R`La matrice de lignes $(a,b)$ et $(c,d)$ avec $ad-bc\neq0$ a pour inverse $\dfrac1{ad-bc}$ fois la matrice de lignes $(d,-b)$ et $(-c,a)$.`, [["Produit", R`Le produit de la matrice par celle de lignes $(d,-b)$ et $(-c,a)$ donne $(ad-bc)I_2$.`], ["Conclusion", R`On divise par le déterminant, non nul.`]]]
  ],
  methods: [R`Pour une chaîne à deux états, écrire la relation de récurrence sur une seule probabilité.`],
  errors: [R`Multiplier les matrices coefficient par coefficient.`],
  counter: [R`Un produit de matrices non nulles peut être nul.`]
});
})();
