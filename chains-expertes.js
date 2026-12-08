/* Maths Expertes : arithmétique, graphes et matrices, nombres complexes. */
(() => {
"use strict";
const R = String.raw;
const { course, chain } = window.MathEvoContentKit;

/* ───────── Arithmétique ───────── */
course({
  id: "exp-arithmetic", title: "Arithmétique", category: "Algèbre", level: "Maths Expertes",
  summary: "Divisibilité, division euclidienne, congruences, PGCD, théorèmes de Bézout et de Gauss, nombres premiers.",
  defs: [
    ["Divisibilité", R`Pour $a,b\in\mathbb Z$, on dit que $b$ divise $a$ (noté $b\mid a$) s'il existe $k\in\mathbb Z$ tel que $a=kb$.`],
    ["Division euclidienne", R`Pour $a\in\mathbb Z$ et $b\in\mathbb N^*$, il existe un unique couple $(q,r)$ tel que $a=bq+r$ avec $0\le r<b$.`],
    ["Congruence", R`$a\equiv b\ [n]$ signifie que $n$ divise $a-b$.`],
    ["Nombres premiers entre eux", R`$a$ et $b$ sont premiers entre eux lorsque leur PGCD vaut $1$.`],
    ["Nombre premier", R`Un entier $p\ge2$ dont les seuls diviseurs positifs sont $1$ et $p$.`]
  ],
  props: [
    R`Si $d\mid a$ et $d\mid b$, alors $d\mid au+bv$ pour tous entiers $u,v$.`,
    R`Les congruences s'ajoutent et se multiplient : si $a\equiv b$ et $c\equiv d\ [n]$, alors $a+c\equiv b+d$ et $ac\equiv bd\ [n]$.`,
    R`Algorithme d'Euclide : si $a=bq+r$, alors $\operatorname{PGCD}(a,b)=\operatorname{PGCD}(b,r)$.`,
    R`Tout entier $n\ge2$ se décompose de manière unique en produit de nombres premiers.`
  ],
  theorems: [
    ["Théorème de Bézout", R`Les entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u,v$ tels que $au+bv=1$.`, [
      ["Sens réciproque", R`Si $au+bv=1$, tout diviseur commun $d$ de $a$ et $b$ divise $au+bv=1$, donc $d=\pm1$.`],
      ["Sens direct", R`Si le PGCD vaut $1$, on remonte l'algorithme d'Euclide : chaque reste s'écrit comme combinaison de $a$ et $b$, donc le dernier reste non nul, égal à $1$, aussi.`]]],
    ["Théorème de Gauss", R`Si $a\mid bc$ et si $a$ et $b$ sont premiers entre eux, alors $a\mid c$.`, [
      ["Bézout", R`Il existe $u,v$ tels que $au+bv=1$. En multipliant par $c$ : $acu+bcv=c$.`],
      ["Conclusion", R`$a$ divise $acu$ et divise $bcv$ car $a\mid bc$. Il divise donc leur somme $c$.`]]],
    ["Infinité des nombres premiers", R`Il existe une infinité de nombres premiers.`, [
      ["Absurde", R`Supposons qu'il n'y en ait qu'un nombre fini $p_1,\dots,p_k$, et posons $N=p_1p_2\cdots p_k+1$.`],
      ["Contradiction", R`$N\ge2$ a un diviseur premier $p$. Ce $p$ est l'un des $p_i$, donc divise $N-1$, et par suite divise $1$ : impossible.`]]]
  ],
  sections: [
    ["Divisibilité et division euclidienne", R`La divisibilité se manipule avec l'écriture $a=kb$. La division euclidienne ajoute un reste unique, compris entre $0$ et $b-1$ ; attention, ce reste est positif même quand $a$ est négatif. Raisonner selon les restes possibles permet de traiter tous les entiers avec un nombre fini de cas.`],
    ["Calculer avec les congruences", R`Modulo $n$, on peut remplacer un nombre par n'importe quel nombre de même reste dans une somme, un produit ou une puissance. Pour une grande puissance, on cherche un exposant $k$ tel que $a^k\equiv1$, puis on réduit l'exposant modulo $k$. On ne peut pas en revanche simplifier librement par un facteur.`],
    ["PGCD et algorithme d'Euclide", R`On remplace le couple $(a,b)$ par $(b,r)$ jusqu'à obtenir un reste nul : le dernier reste non nul est le PGCD. En remontant les égalités, on obtient des coefficients de Bézout. De plus $\operatorname{PGCD}(a,b)\times\operatorname{PPCM}(a,b)=ab$ pour des entiers naturels non nuls.`],
    ["Équations diophantiennes et inverses", R`L'équation $ax+by=c$ a des solutions entières si et seulement si $\operatorname{PGCD}(a,b)$ divise $c$. On trouve une solution particulière avec Bézout, puis toutes les solutions grâce au théorème de Gauss. Un entier $a$ admet un inverse modulo $n$ exactement lorsqu'il est premier avec $n$.`],
    ["Nombres premiers", R`Pour tester la primalité de $n$, il suffit d'essayer les diviseurs premiers jusqu'à $\sqrt n$. La décomposition en facteurs premiers donne le PGCD, le PPCM et le nombre de diviseurs : si $n=p_1^{a_1}\cdots p_k^{a_k}$, il y a $(a_1+1)\cdots(a_k+1)$ diviseurs positifs.`],
    ["Petit théorème de Fermat", R`Si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$. Ce résultat raccourcit les calculs de puissances et intervient dans le chiffrement RSA. La réciproque est fausse : certains nombres composés vérifient la même congruence.`]
  ],
  methods: [R`Pour une divisibilité « pour tout $n$ », étudier les restes possibles de $n$ ou utiliser une congruence.`, R`Pour $ax+by=c$ : PGCD, solution particulière, différence avec la solution générale, théorème de Gauss, vérification.`],
  errors: [R`Simplifier une congruence : $6\equiv16\ [10]$ ne donne pas $3\equiv8\ [10]$.`, R`Utiliser Gauss sans vérifier que les deux nombres sont premiers entre eux.`],
  counter: [R`$4$ divise $2\times6$ sans diviser ni $2$ ni $6$ : l'hypothèse « premiers entre eux » du théorème de Gauss est indispensable.`],
  example: R`Reste de $5^{20}$ modulo $12$ : $5^2=25\equiv1\ [12]$, donc $5^{20}=(5^2)^{10}\equiv1\ [12]$.`,
  cards: [["Théorème de Gauss", "Si a divise bc et a est premier avec b, alors a divise c."], ["Bézout", "a et b premiers entre eux si et seulement si au + bv = 1 a des solutions."], ["Petit théorème de Fermat", "Si p premier ne divise pas a : a^(p−1) ≡ 1 [p]."]],
  auto: [[R`Reste de $100$ par $7$ ?`, R`$2$`], [R`PGCD de $48$ et $18$ ?`, R`$6$`], [R`$10\equiv ?\ [9]$`, R`$1$`], [R`$51$ est-il premier ?`, R`Non : $51=3\times17$.`]]
});

chain("exp-arithmetic", [
  ["I", "syn", "PGCD, Bézout et équation diophantienne", R`1) Calculer $\operatorname{PGCD}(252,198)$. 2) Trouver des entiers $u,v$ tels que $252u+198v$ soit égal à ce PGCD. 3) Résoudre dans $\mathbb Z^2$ : $252x+198y=36$.`, "Commencez par l'algorithme d'Euclide.", "Divisez l'équation par le PGCD avant de la résoudre.", [
    R`**Euclide.** $252=198+54$, $198=3\times54+36$, $54=36+18$, $36=2\times18$. Le dernier reste non nul est $18$.`,
    R`**Bézout.** $18=54-36=54-(198-3\times54)=4\times54-198=4\times252-5\times198$.`,
    R`**Simplification.** L'équation équivaut à $14x+11y=2$, avec $14$ et $11$ premiers entre eux. De $4\times14-5\times11=1$ on tire la solution particulière $(8,-10)$.`,
    R`**Toutes les solutions.** $14(x-8)=-11(y+10)$. Par Gauss, $11\mid x-8$ : $x=8+11k$, puis $y=-10-14k$. Réciproquement ces couples conviennent : $S=\{(8+11k,\,-10-14k),\ k\in\mathbb Z\}$.`], R`Pour $k=0$ : $252\times8-198\times10=2016-1980=36$.`],
  ["F", "app", "Division euclidienne, entier négatif", R`Effectuer la division euclidienne de $2025$ par $37$, puis celle de $-2025$ par $37$.`, "Le reste doit vérifier 0 ≤ r < 37.", "Pour -2025, le quotient est plus petit que l'opposé du premier.", [R`$2025=37\times54+27$, avec $0\le27<37$.`, R`$-2025=-37\times54-27=37\times(-55)+10$. Quotient $-55$, reste $10$.`], R`Un reste négatif ne convient pas.`],
  ["F", "app", "Liste des diviseurs", R`Déterminer tous les diviseurs positifs de $84$ et vérifier leur nombre à l'aide de la décomposition en facteurs premiers.`, "Cherchez les diviseurs par paires.", "Utilisez (a₁+1)(a₂+1)…", [R`$1,2,3,4,6,7,12,14,21,28,42,84$.`, R`$84=2^2\times3\times7$, donc $(2+1)(1+1)(1+1)=12$ diviseurs : la liste est complète.`]],
  ["F", "meth", "Quand n+2 divise n+9", R`Déterminer les entiers relatifs $n$ tels que $n+2$ divise $n+9$.`, "Écrivez n+9 en fonction de n+2.", "Un diviseur de 7 est ±1 ou ±7.", [R`$n+9=(n+2)+7$. Donc $n+2\mid n+9$ équivaut à $n+2\mid7$.`, R`$n+2\in\{-7,-1,1,7\}$, soit $n\in\{-9,-3,-1,5\}$.`], R`Pour $n=5$ : $7$ divise $14$.`],
  ["F", "app", "Grande puissance modulo 7", R`Quel est le reste de la division de $2^{100}$ par $7$ ?`, "Cherchez une puissance de 2 congrue à 1.", "2³ = 8.", [R`$2^3=8\equiv1\ [7]$.`, R`$100=3\times33+1$, donc $2^{100}=(2^3)^{33}\times2\equiv2\ [7]$. Le reste est $2$.`]],
  ["F", "app", "Dernier chiffre", R`Quel est le chiffre des unités de $7^{2026}$ ?`, "Travaillez modulo 10.", "Les puissances de 7 sont périodiques.", [R`Modulo $10$ : $7^1\equiv7$, $7^2\equiv9$, $7^3\equiv3$, $7^4\equiv1$.`, R`$2026=4\times506+2$, donc $7^{2026}\equiv7^2\equiv9\ [10]$. Le chiffre des unités est $9$.`]],
  ["F", "app", "PGCD et PPCM", R`Calculer le PGCD puis le PPCM de $1071$ et $462$.`, "Algorithme d'Euclide.", "PGCD × PPCM = produit.", [R`$1071=2\times462+147$, $462=3\times147+21$, $147=7\times21$ : le PGCD est $21$.`, R`PPCM $=\dfrac{1071\times462}{21}=51\times462=23562$.`]],
  ["F", "piege", "221 est-il premier ?", R`Le nombre $221$ est-il premier ? Justifier la liste des tests effectués.`, "Il suffit de tester jusqu'à √221.", "N'oubliez pas 13.", [R`$\sqrt{221}<15$ : on teste $2,3,5,7,11,13$.`, R`Aucun de $2,3,5,7,11$ ne divise $221$, mais $221=13\times17$. Il n'est donc pas premier.`], R`S'arrêter à $11$ conduirait à une erreur.`],
  ["I", "dem", "Produit de trois entiers consécutifs", R`Démontrer que pour tout entier $n$, $n(n+1)(n+2)$ est divisible par $6$.`, "Traitez la divisibilité par 2 puis par 3.", "2 et 3 sont premiers entre eux.", [R`Parmi deux entiers consécutifs, l'un est pair : $2$ divise le produit.`, R`Parmi trois entiers consécutifs, l'un est multiple de $3$ : $3$ divise le produit.`, R`Comme $2$ et $3$ sont premiers entre eux, leur produit $6$ divise $n(n+1)(n+2)$.`]],
  ["I", "dem", "Divisibilité par 8", R`Montrer que pour tout $n\in\mathbb N$, $3^{2n}-1$ est divisible par $8$.`, "Réécrivez 3^{2n}.", "9 est congru à 1 modulo 8.", [R`$3^{2n}=9^n$ et $9\equiv1\ [8]$.`, R`Donc $9^n\equiv1^n\equiv1\ [8]$, c'est-à-dire $8\mid 3^{2n}-1$.`]],
  ["I", "dem", "Critère de divisibilité par 9", R`Démontrer qu'un entier naturel est divisible par $9$ si et seulement si la somme de ses chiffres l'est.`, "Écrivez le nombre avec les puissances de 10.", "10 est congru à 1 modulo 9.", [R`Soit $N=\sum_{k=0}^{m}c_k10^k$, où les $c_k$ sont les chiffres.`, R`$10\equiv1\ [9]$, donc $10^k\equiv1$ et $N\equiv\sum_{k=0}^{m}c_k\ [9]$.`, R`$N$ et la somme de ses chiffres ont le même reste modulo $9$, d'où l'équivalence.`]],
  ["I", "meth", "Équation x² ≡ 1 modulo 8", R`Résoudre $x^2\equiv1\ [8]$.`, "Il n'y a que huit restes possibles.", "Dressez un tableau.", [R`Les restes de $x$ sont $0,\dots,7$ ; les carrés valent modulo $8$ : $0,1,4,1,0,1,4,1$.`, R`$x^2\equiv1$ si et seulement si $x\equiv1,3,5$ ou $7\ [8]$, c'est-à-dire $x$ impair.`], R`Quatre solutions modulo $8$ : ce n'est pas $x\equiv\pm1$ seulement.`],
  ["I", "piege", "Congruence à simplifier avec précaution", R`Résoudre $6x\equiv4\ [10]$.`, "10 divise 6x−4 : divisez tout par 2, module compris.", "Cherchez l'inverse de 3 modulo 5.", [R`$10\mid6x-4$ équivaut à $5\mid3x-2$, soit $3x\equiv2\ [5]$.`, R`$3\times2=6\equiv1$ : l'inverse de $3$ est $2$. Donc $x\equiv4\ [5]$, soit $x\equiv4$ ou $9\ [10]$.`], R`Diviser seulement $6x$ et $4$ par $2$ en gardant le module $10$ ferait perdre la solution $9$.`],
  ["I", "app", "Inverse modulaire", R`Déterminer l'inverse de $17$ modulo $43$.`, "Cherchez une relation de Bézout.", "Remontez l'algorithme d'Euclide.", [R`$43=2\times17+9$, $17=9+8$, $9=8+1$.`, R`$1=9-8=2\times9-17=2\times43-5\times17$.`, R`Donc $-5\times17\equiv1\ [43]$ : l'inverse est $38$.`], R`$17\times38=646=15\times43+1$.`],
  ["I", "app", "Utiliser le théorème de Gauss", R`Résoudre dans $\mathbb Z^2$ : $5(x-1)=7y$.`, "5 et 7 sont premiers entre eux.", "Montrez que 7 divise x−1.", [R`$7$ divise $5(x-1)$ et est premier avec $5$ : par Gauss, $7\mid x-1$, soit $x=1+7k$.`, R`Alors $7y=35k$, soit $y=5k$. Les solutions sont $(1+7k,5k)$, $k\in\mathbb Z$.`]],
  ["I", "app", "Nombre de diviseurs", R`Décomposer $2520$ en facteurs premiers et donner son nombre de diviseurs positifs.`, "Divisez par 2 autant que possible.", "Ajoutez 1 à chaque exposant.", [R`$2520=2^3\times3^2\times5\times7$.`, R`Nombre de diviseurs : $4\times3\times2\times2=48$.`]],
  ["I", "dem", "Carré d'un impair", R`Montrer que si $n$ est impair, alors $n^2-1$ est divisible par $8$.`, "Posez n = 2k+1.", "k(k+1) est pair.", [R`$n=2k+1$ donne $n^2-1=4k(k+1)$.`, R`$k(k+1)$ est un produit d'entiers consécutifs, donc pair : $n^2-1$ est divisible par $4\times2=8$.`]],
  ["A", "syn", "Système de deux congruences", R`Déterminer les entiers $x$ tels que $x\equiv2\ [5]$ et $x\equiv3\ [7]$.`, "Écrivez x = 2 + 5k.", "Résolvez la seconde congruence en k.", [R`$x=2+5k$ et la seconde condition donne $5k\equiv1\ [7]$.`, R`$5\times3=15\equiv1$, donc $k\equiv3\ [7]$.`, R`$x=2+5(3+7m)=17+35m$ : $x\equiv17\ [35]$.`], R`$17=3\times5+2=2\times7+3$.`],
  ["A", "meth", "Puissance et période", R`Quel est le reste de $3^{1000}$ dans la division par $13$ ?`, "Le petit théorème de Fermat donne une période, mais peut-être pas la plus courte.", "Calculez 3³.", [R`$3^3=27\equiv1\ [13]$.`, R`$1000=3\times333+1$, donc $3^{1000}\equiv3\ [13]$.`], R`Fermat donne $3^{12}\equiv1$, compatible avec la période $3$.`],
  ["A", "syn", "Différence de deux carrés", R`Résoudre dans $\mathbb N^2$ : $x^2-y^2=45$.`, "Factorisez le premier membre.", "x−y et x+y sont deux diviseurs complémentaires de 45.", [R`$(x-y)(x+y)=45$ avec $0<x-y\le x+y$.`, R`Couples possibles : $(1,45)$, $(3,15)$, $(5,9)$.`, R`On en déduit $(x,y)=(23,22)$, $(9,6)$ ou $(7,2)$.`], R`$7^2-2^2=45$.`],
  ["A", "dem", "Irrationalité par les nombres premiers", R`Soit $p$ un nombre premier. Démontrer que $\sqrt p$ est irrationnel.`, "Raisonnez par l'absurde avec une fraction irréductible.", "p divise a² implique p divise a.", [R`Supposons $\sqrt p=a/b$ avec $a,b$ premiers entre eux. Alors $a^2=pb^2$.`, R`$p$ divise $a\times a$ et $p$ est premier, donc $p\mid a$ : $a=pc$.`, R`Alors $pc^2=b^2$, donc $p\mid b$. Cela contredit que $a$ et $b$ sont premiers entre eux.`]],
  ["A", "syn", "Mini chiffrement RSA", R`On pose $n=33$ et $e=3$. 1) Trouver $d$ tel que $ed\equiv1\ [20]$. 2) Chiffrer le message $4$ par $c\equiv4^e\ [33]$. 3) Vérifier que $c^d\equiv4\ [33]$.`, "20 = (3−1)(11−1).", "Remarquez que 31 ≡ −2 modulo 33.", [R`$3\times7=21\equiv1\ [20]$ : $d=7$.`, R`$4^3=64\equiv31\ [33]$ : $c=31$.`, R`$31\equiv-2$, donc $31^7\equiv(-2)^7=-128\equiv-128+4\times33=4\ [33]$.`]]
]);

/* ───────── Graphes et matrices ───────── */
course({
  id: "exp-graphs", title: "Graphes et matrices", category: "Algèbre", level: "Maths Expertes",
  summary: "Calcul matriciel, matrice d'adjacence d'un graphe, nombre de chemins et chaînes de Markov.",
  defs: [
    ["Matrice d'adjacence", R`Pour un graphe à sommets $1,\dots,n$, le coefficient $a_{ij}$ vaut le nombre d'arêtes allant de $i$ à $j$.`],
    ["Degré", R`Dans un graphe non orienté, le nombre d'arêtes issues d'un sommet.`],
    ["Matrice de transition", R`Matrice à coefficients positifs dont chaque ligne a pour somme $1$.`]
  ],
  props: [R`Le produit matriciel est associatif mais n'est pas commutatif en général.`, R`La somme des degrés est le double du nombre d'arêtes.`, R`Une matrice $2\times2$ de coefficients $a,b$ puis $c,d$ est inversible si et seulement si $ad-bc\neq0$.`],
  theorems: [["Nombre de chemins", R`Le coefficient $(i,j)$ de $A^n$ est le nombre de chemins de longueur $n$ allant de $i$ à $j$.`, [
    ["Initialisation", R`Pour $n=1$, c'est la définition de la matrice d'adjacence.`],
    ["Hérédité", R`$(A^{n+1})_{ij}=\sum_k (A^n)_{ik}a_{kj}$ : on compte les chemins de longueur $n$ jusqu'à $k$, prolongés par une arête de $k$ à $j$.`]]]],
  sections: [
    ["Opérations sur les matrices", R`On additionne terme à terme et on multiplie ligne par colonne : le produit $AB$ n'existe que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$. La matrice identité joue le rôle du nombre $1$. Un système linéaire s'écrit $AX=B$ et se résout par $X=A^{-1}B$ lorsque $A$ est inversible.`],
    ["Vocabulaire des graphes", R`Un graphe est formé de sommets reliés par des arêtes, orientées ou non. Il est connexe si deux sommets sont toujours reliés par une chaîne. La matrice d'adjacence d'un graphe non orienté est symétrique, ce qui offre un premier contrôle.`],
    ["Chaînes de Markov", R`Un système évolue entre plusieurs états ; la probabilité de passer d'un état à un autre ne dépend que de l'état présent. La loi à l'instant $n$ est la ligne $\pi_n=\pi_0P^n$. Une loi invariante vérifie $\pi=\pi P$ avec des coefficients de somme $1$.`]
  ],
  methods: [R`Pour compter des chemins de longueur $n$, calculer $A^n$ et lire le bon coefficient.`, R`Pour une loi invariante, résoudre $\pi=\pi P$ en ajoutant la condition de somme égale à $1$.`],
  errors: [R`Écrire $\pi_{n+1}=P\pi_n$ quand les lois sont notées en ligne.`, R`Calculer $A^2$ en élevant chaque coefficient au carré.`],
  counter: [R`Les matrices de lignes $(0,1),(0,0)$ et $(0,0),(1,0)$ ne commutent pas : leurs deux produits sont différents.`],
  example: R`Pour le triangle à trois sommets, $A^2$ a des $2$ sur la diagonale : il existe deux allers-retours de longueur $2$ depuis chaque sommet.`
});

chain("exp-graphs", [
  ["I", "syn", "Chemins dans un triangle", R`Un graphe non orienté relie trois sommets deux à deux. Écrire sa matrice d'adjacence $A$, calculer $A^2$, et donner le nombre de chemins de longueur $2$ du sommet $1$ à lui-même et du sommet $1$ au sommet $2$.`, "Il n'y a pas de boucle.", "Multipliez ligne par colonne.", [R`$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.`, R`$A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.`, R`Il y a $2$ chemins de $1$ vers $1$ et $1$ chemin de $1$ vers $2$ (en passant par $3$).`]],
  ["F", "app", "Produit de matrices", R`Calculer $AB$ et $BA$ pour $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$.`, "Ligne par colonne.", "Les deux résultats peuvent différer.", [R`$AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$.`, R`$BA=\begin{pmatrix}1&2\\3&7\end{pmatrix}$ : $AB\neq BA$.`]],
  ["F", "comp", "Lire une somme de degrés", R`Un graphe non orienté a cinq sommets de degrés $2,2,3,3,4$. Combien a-t-il d'arêtes ?`, "Chaque arête compte deux fois.", "Additionnez les degrés.", [R`La somme des degrés vaut $14$.`, R`Elle est le double du nombre d'arêtes : il y a $7$ arêtes.`]],
  ["I", "app", "Inverser et résoudre", R`Résoudre $2x+y=5$ et $5x+3y=13$ à l'aide de l'inverse d'une matrice.`, "Le déterminant vaut 1.", "X = A⁻¹B.", [R`$A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $\det A=1$, $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.`, R`$A^{-1}\begin{pmatrix}5\\13\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$ : $x=2$, $y=1$.`]],
  ["I", "syn", "Loi invariante", R`Une chaîne à deux états a pour matrice de transition $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}3&0{,}7\end{pmatrix}$. Déterminer sa loi invariante.`, "Posez π = (a, b) avec a + b = 1.", "Écrivez la première équation de π = πP.", [R`$a=0{,}9a+0{,}3b$ donne $0{,}1a=0{,}3b$, soit $a=3b$.`, R`Avec $a+b=1$ : $\pi=(0{,}75\;;\,0{,}25)$.`]],
  ["A", "dem", "Puissances d'une matrice", R`Soit $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $M=2I+N$. Déterminer $M^n$ pour $n\ge1$.`, "N² = 0.", "I et N commutent.", [R`$N^2=0$ et $2I$ commute avec $N$.`, R`Le binôme donne $M^n=2^nI+n2^{n-1}N=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$.`]]
]);

/* ───────── Nombres complexes ───────── */
chain("term-complex", [
  ["I", "syn", "Équation, forme exponentielle et triangle", R`1) Résoudre dans $\mathbb C$ : $z^2-2\sqrt3\,z+4=0$. 2) Écrire les solutions sous forme exponentielle. 3) Calculer la puissance sixième de la solution de partie imaginaire positive. 4) Quelle est la nature du triangle $OAB$ formé avec les deux solutions ?`, "Le discriminant est négatif.", "Calculez le module de chaque solution.", [
    R`**Équation.** $\Delta=12-16=-4$, d'où $z=\sqrt3\pm i$.`,
    R`**Forme exponentielle.** Module $2$, arguments $\pm\pi/6$ : $2e^{\pm i\pi/6}$.`,
    R`**Puissance.** $(2e^{i\pi/6})^6=64e^{i\pi}=-64$.`,
    R`**Triangle.** $OA=OB=2$ et $AB=|2i|=2$ : le triangle $OAB$ est équilatéral.`]],
  "term-ex-7",
  "x-term-complex-4",
  ["F", "app", "Inverse d'un complexe", R`Écrire $\dfrac1{2-i}$ sous forme algébrique.`, "Multipliez par le conjugué.", "(2−i)(2+i) = 5.", [R`$\dfrac1{2-i}=\dfrac{2+i}{(2-i)(2+i)}$.`, R`$\dfrac1{2-i}=\dfrac25+\dfrac15i$.`]],
  ["F", "app", "Module d'un produit", R`Calculer $|(3+4i)(1-i)|$ sans développer.`, "Le module d'un produit est le produit des modules.", "|1−i| = √2.", [R`$|3+4i|=5$ et $|1-i|=\sqrt2$.`, R`$|(3+4i)(1-i)|=5\sqrt2$.`]],
  ["F", "app", "Équation du premier degré", R`Résoudre dans $\mathbb C$ : $(1+i)z=3-i$.`, "Isolez z.", "Utilisez le conjugué de 1+i.", [R`$z=\dfrac{(3-i)(1-i)}{2}=\dfrac{2-4i}{2}$.`, R`$z=1-2i$.`], R`$(1+i)(1-2i)=3-i$.`],
  ["F", "app", "Puissances de i", R`Calculer $i^{2027}$.`, "Les puissances de i sont de période 4.", "Divisez 2027 par 4.", [R`$2027=4\times506+3$.`, R`$i^{2027}=i^3=-i$.`]],
  "term-ex-8",
  "x-term-complex-6",
  ["I", "meth", "Équation avec le conjugué", R`Résoudre dans $\mathbb C$ : $z+2\overline z=6-i$.`, "Posez z = a + ib.", "Identifiez parties réelle et imaginaire.", [R`Avec $z=a+ib$ : $z+2\overline z=3a-ib$.`, R`$3a=6$ et $b=1$ : $z=2+i$.`], R`On ne peut pas traiter cette équation comme une équation en $z$ seul.`],
  ["I", "comp", "Ensemble de points : cercle", R`Déterminer l'ensemble des points $M$ d'affixe $z$ tels que $|z-2i|=3$.`, "Interprétez le module comme une distance.", "Quel point a pour affixe 2i ?", [R`$|z-2i|$ est la distance de $M$ au point $\Omega$ d'affixe $2i$.`, R`L'ensemble est le cercle de centre $\Omega(0,2)$ et de rayon $3$.`]],
  ["I", "comp", "Ensemble de points : médiatrice", R`Déterminer l'ensemble des points d'affixe $z$ tels que $|z-1|=|z+i|$.`, "Deux distances égales.", "A a pour affixe 1, B pour affixe −i.", [R`La condition signifie $MA=MB$ avec $A(1,0)$ et $B(0,-1)$.`, R`C'est la médiatrice de $[AB]$, d'équation $y=-x$.`]],
  "x-term-complex-5",
  ["I", "app", "Racines cubiques de l'unité", R`Résoudre $z^3=1$ dans $\mathbb C$.`, "Factorisez z³ − 1.", "Résolvez le trinôme restant.", [R`$z^3-1=(z-1)(z^2+z+1)$.`, R`$S=\left\{1,\ \dfrac{-1+i\sqrt3}2,\ \dfrac{-1-i\sqrt3}2\right\}$.`]],
  ["I", "meth", "Factoriser un polynôme de degré 3", R`Soit $P(z)=z^3-4z^2+6z-4$. Vérifier que $2$ est racine, puis résoudre $P(z)=0$.`, "Divisez par z − 2.", "Identifiez les coefficients.", [R`$P(2)=8-16+12-4=0$.`, R`$P(z)=(z-2)(z^2-2z+2)$.`, R`$z^2-2z+2=0$ donne $1\pm i$ : $S=\{2,\,1+i,\,1-i\}$.`]],
  "term-ex-16",
  ["I", "dem", "Formule de Moivre", R`Exprimer $\cos(3\theta)$ en fonction de $\cos\theta$.`, "Développez (cos θ + i sin θ)³.", "Prenez la partie réelle.", [R`$\cos3\theta=\operatorname{Re}\big((\cos\theta+i\sin\theta)^3\big)=\cos^3\theta-3\cos\theta\sin^2\theta$.`, R`Avec $\sin^2\theta=1-\cos^2\theta$ : $\cos3\theta=4\cos^3\theta-3\cos\theta$.`], R`En $\theta=0$ : $1=4-3$.`],
  ["A", "app", "Racines quatrièmes", R`Résoudre $z^4=-4$ dans $\mathbb C$.`, "Écrivez −4 sous forme exponentielle.", "Il y a quatre solutions.", [R`$-4=4e^{i\pi}$, donc $z=\sqrt2\,e^{i(\pi/4+k\pi/2)}$ pour $k=0,1,2,3$.`, R`$S=\{1+i,\,-1+i,\,-1-i,\,1-i\}$.`], R`$(1+i)^2=2i$, donc $(1+i)^4=-4$.`],
  ["A", "syn", "Valeur exacte de cos(2π/5)", R`Soit $\omega=e^{2i\pi/5}$. En utilisant $1+\omega+\omega^2+\omega^3+\omega^4=0$, déterminer $\cos(2\pi/5)$.`, "Regroupez les conjugués.", "Posez c = cos(2π/5) et utilisez la duplication.", [R`La partie réelle donne $1+2\cos(2\pi/5)+2\cos(4\pi/5)=0$.`, R`Avec $c=\cos(2\pi/5)$ et $\cos(4\pi/5)=2c^2-1$ : $4c^2+2c-1=0$.`, R`La racine positive est $c=\dfrac{\sqrt5-1}{4}$.`]],
  ["A", "dem", "Identité du parallélogramme", R`Démontrer que pour tous $z,w\in\mathbb C$ : $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$, et l'interpréter.`, "Utilisez |u|² = u ū.", "Les doubles produits s'annulent.", [R`$|z\pm w|^2=|z|^2+|w|^2\pm(z\overline w+\overline z w)$.`, R`En additionnant, les termes croisés disparaissent.`, R`Dans un parallélogramme, la somme des carrés des diagonales égale la somme des carrés des quatre côtés.`]],
  ["A", "meth", "Nature d'un triangle", R`Les points $A,B,C$ ont pour affixes $1+i$, $4+i$ et $1+4i$. Préciser la nature du triangle $ABC$.`, "Calculez (c−a)/(b−a).", "Module et argument du quotient.", [R`$\dfrac{c-a}{b-a}=\dfrac{3i}{3}=i$.`, R`Le module $1$ donne $AC=AB$, et l'argument $\pi/2$ un angle droit en $A$ : le triangle est rectangle isocèle en $A$.`]],
  ["A", "syn", "Quotient imaginaire pur", R`Déterminer l'ensemble des points d'affixe $z\neq i$ tels que $\dfrac{z-1}{z-i}$ soit imaginaire pur.`, "Multipliez par le conjugué du dénominateur.", "Annulez la partie réelle.", [R`Avec $z=x+iy$, la partie réelle du quotient a le signe de $(x-1)x+y(y-1)$.`, R`Elle est nulle si et seulement si $x^2+y^2-x-y=0$, soit $(x-\tfrac12)^2+(y-\tfrac12)^2=\tfrac12$.`, R`C'est le cercle de diamètre $[AB]$, avec $A(1,0)$ et $B(0,1)$, privé du point $B$.`], R`$z=1$ convient : le quotient vaut $0$.`]
]);
})();
