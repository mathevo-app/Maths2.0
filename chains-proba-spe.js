/* Probabilités de Spé : variables aléatoires discrètes (lois géométrique et de Poisson, fonctions génératrices,
   loi faible des grands nombres) puis variables à densité (uniforme, exponentielle, normale).
   Deux cours complets, chacun avec un exercice type corrigé et une chaîne de vingt-deux exercices.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { course, fill } = window.MathEvoContentKit;

/* ───────── Variables aléatoires discrètes ───────── */
course({
  id: "prob-discrete-rv", title: "Variables aléatoires discrètes : lois géométrique et de Poisson, fonctions génératrices", category: "Probabilités", level: "Spé",
  summary: "Variables à valeurs dans un ensemble dénombrable : espérance comme série, lois géométrique et de Poisson, fonctions génératrices, couples de variables et loi faible des grands nombres.",
  needs: ["prob-finite-rv"],
  defs: [
    ["Variable aléatoire discrète", R`Une application $X:\Omega\to\mathbb R$ dont l'ensemble des valeurs est fini ou dénombrable. Sa loi est la suite des $P(X=x)$, de somme $1$.`],
    ["Espérance", R`$X$ admet une espérance lorsque la famille $\big(xP(X=x)\big)_x$ est sommable (convergence absolue) ; on pose alors $E(X)=\sum_xxP(X=x)$. Sans convergence absolue, l'espérance n'existe pas.`],
    ["Variance", R`Si $X^2$ est d'espérance finie, $V(X)=E(X^2)-E(X)^2$.`],
    ["Loi géométrique $\mathcal G(p)$", R`Rang du premier succès dans une suite d'épreuves de Bernoulli indépendantes de paramètre $p\in]0,1]$ : $P(X=k)=p(1-p)^{k-1}$ pour $k\ge1$.`],
    ["Loi de Poisson $\mathcal P(\lambda)$", R`Pour $\lambda>0$ : $P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}$ pour $k\in\mathbb N$.`],
    ["Fonction génératrice", R`Pour $X$ à valeurs dans $\mathbb N$, $G_X(t)=E(t^X)=\sum_{k\ge0}P(X=k)t^k$, définie au moins pour $|t|\le1$.`],
    ["Loi d'un couple", R`La loi conjointe est la famille $P(X=x,Y=y)$ ; les lois marginales s'en déduisent en sommant sur l'autre variable. $X$ et $Y$ sont indépendantes si $P(X=x,Y=y)=P(X=x)P(Y=y)$ pour tous $x,y$.`]
  ],
  props: [
    R`$G_X(1)=1$, $G_X$ est de classe $\mathcal C^\infty$ sur $]-1,1[$ et les coefficients de la série entière sont les $P(X=k)$ : la fonction génératrice détermine la loi.`,
    R`$X$ admet une espérance finie si et seulement si $G_X$ est dérivable en $1$, et alors $E(X)=G_X'(1)$.`,
    R`Si $X$ et $Y$ sont indépendantes, $G_{X+Y}=G_XG_Y$.`,
    R`Loi géométrique : $E(X)=\dfrac1p$, $V(X)=\dfrac{1-p}{p^2}$, $P(X>n)=(1-p)^n$ ; elle est sans mémoire.`,
    R`Loi de Poisson : $E(X)=V(X)=\lambda$ ; si $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ sont indépendantes, $X+Y\sim\mathcal P(\lambda+\mu)$.`,
    R`Les inégalités de Markov et de Bienaymé-Tchebychev restent valables pour les variables discrètes.`,
    R`Pour $X$ à valeurs dans $\mathbb N$, $E(X)=\sum_{k\ge1}P(X\ge k)$ (égalité dans $[0,+\infty]$).`
  ],
  theorems: [
    ["Loi géométrique : espérance, variance, absence de mémoire", R`Si $X\sim\mathcal G(p)$ et $q=1-p$, alors $E(X)=\dfrac1p$, $V(X)=\dfrac q{p^2}$, et pour $m,n\ge0$, $P(X>m+n\mid X>m)=P(X>n)$.`, [
      ["Queue de la loi", R`$P(X>n)=\sum_{k>n}pq^{k-1}=q^n$.`],
      ["Espérance", R`Pour $|x|<1$, $\sum_{k\ge1}kx^{k-1}=\dfrac1{(1-x)^2}$ (dérivée de la série géométrique). Donc $E(X)=p\cdot\dfrac1{(1-q)^2}=\dfrac1p$.`],
      ["Variance", R`De même $\sum_{k\ge2}k(k-1)x^{k-2}=\dfrac2{(1-x)^3}$, d'où $E(X(X-1))=pq\cdot\dfrac2{p^3}=\dfrac{2q}{p^2}$. Alors $V(X)=E(X(X-1))+E(X)-E(X)^2=\dfrac{2q}{p^2}+\dfrac1p-\dfrac1{p^2}=\dfrac q{p^2}$.`],
      ["Absence de mémoire", R`$P(X>m+n\mid X>m)=\dfrac{q^{m+n}}{q^m}=q^n=P(X>n)$.`]]],
    ["Somme de deux lois de Poisson indépendantes", R`Si $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ sont indépendantes, alors $X+Y\sim\mathcal P(\lambda+\mu)$.`, [
      ["Décomposition", R`Par indépendance, $P(X+Y=n)=\sum_{k=0}^nP(X=k)P(Y=n-k)$.`],
      ["Calcul", R`$P(X+Y=n)=e^{-(\lambda+\mu)}\sum_{k=0}^n\dfrac{\lambda^k\mu^{n-k}}{k!(n-k)!}=\dfrac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^n\binom nk\lambda^k\mu^{n-k}$.`],
      ["Binôme", R`La formule du binôme donne $\dfrac{e^{-(\lambda+\mu)}(\lambda+\mu)^n}{n!}$ : c'est la loi $\mathcal P(\lambda+\mu)$.`]]],
    ["Approximation de la loi binomiale par la loi de Poisson", R`Si $X_n\sim\mathcal B(n,p_n)$ avec $np_n\to\lambda>0$, alors pour tout entier $k$ fixé, $P(X_n=k)\to e^{-\lambda}\dfrac{\lambda^k}{k!}$.`, [
      ["Écriture", R`$P(X_n=k)=\dfrac{(np_n)^k}{k!}\cdot\dfrac{n(n-1)\cdots(n-k+1)}{n^k}\cdot(1-p_n)^{n-k}$.`],
      ["Premiers facteurs", R`$np_n\to\lambda$, donc $p_n\to0$ ; le quotient $\dfrac{n(n-1)\cdots(n-k+1)}{n^k}$ tend vers $1$.`],
      ["Facteur exponentiel", R`$(1-p_n)^{n-k}=\exp\big((n-k)\ln(1-p_n)\big)$ avec $\ln(1-p_n)=-p_n+o(p_n)$, donc $(n-k)\ln(1-p_n)\to-\lambda$.`],
      ["Conclusion", R`Le produit tend vers $\dfrac{\lambda^k}{k!}e^{-\lambda}$.`]]],
    ["Loi faible des grands nombres", R`Soit $(X_n)$ une suite de variables indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$ finies, et $S_n=X_1+\dots+X_n$. Pour tout $\varepsilon>0$, $P\left(\left|\dfrac{S_n}n-m\right|\ge\varepsilon\right)\le\dfrac{\sigma^2}{n\varepsilon^2}$, qui tend vers $0$.`, [
      ["Moyenne empirique", R`$E\left(\dfrac{S_n}n\right)=m$ et, par indépendance, $V\left(\dfrac{S_n}n\right)=\dfrac1{n^2}\cdot n\sigma^2=\dfrac{\sigma^2}n$.`],
      ["Bienaymé-Tchebychev", R`Appliquée à $\dfrac{S_n}n$, elle donne $P\left(\left|\dfrac{S_n}n-m\right|\ge\varepsilon\right)\le\dfrac{\sigma^2}{n\varepsilon^2}$.`],
      ["Limite", R`Le majorant tend vers $0$ quand $n\to+\infty$.`]]],
    ["Fonction génératrice d'une somme", R`Si $X$ et $Y$ sont indépendantes à valeurs dans $\mathbb N$, alors $G_{X+Y}=G_XG_Y$ sur $[-1,1]$.`, [
      ["Factorisation", R`Pour $|t|\le1$, $t^{X+Y}=t^Xt^Y$ avec $t^X$ et $t^Y$ indépendantes, donc $E(t^{X+Y})=E(t^X)E(t^Y)$.`],
      ["Existence", R`Ces variables sont bornées par $1$ : leurs espérances existent et le produit est licite.`]]]
  ],
  sections: [
    ["Passer au dénombrable : les séries entrent en jeu", R`Avec une infinité de valeurs, l'espérance devient une série. On exige la convergence absolue pour que la somme ne dépende pas de l'ordre. Une variable peut ne pas avoir d'espérance : $P(X=k)=\dfrac1{k(k+1)}$ définit bien une loi sur $\mathbb N^*$, mais $\sum kP(X=k)=\sum\dfrac1{k+1}$ diverge.`],
    ["Loi géométrique : un temps d'attente", R`Elle modélise le rang du premier succès. On retient $P(X>n)=q^n$, qui évite de sommer des séries : pour $P(X\text{ pair})$, on somme directement une série géométrique de raison $q^2$. L'absence de mémoire exprime qu'après $m$ échecs tout recommence.`],
    ["Loi de Poisson : les événements rares", R`Elle modélise un nombre d'arrivées (appels, pannes) quand chaque épreuve élémentaire est rare. L'approximation $\mathcal B(n,p)\approx\mathcal P(np)$ est bonne pour $n$ grand et $p$ petit ($np$ modéré). Le rapport $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac\lambda{k+1}$ donne le mode.`],
    ["Fonctions génératrices", R`Elles transforment les sommes de variables indépendantes en produits et les moments en dérivées : $E(X)=G_X'(1)$ et $E(X(X-1))=G_X''(1)$. Pour identifier une loi, on identifie la série entière : si $G_X=G_Y$ au voisinage de $0$, alors $X$ et $Y$ ont la même loi.`],
    ["Couples de variables", R`On se donne la loi conjointe sous forme de tableau. Les marginales s'obtiennent en sommant lignes et colonnes. L'indépendance se teste en comparant chaque case au produit des marginales : une seule case en défaut suffit à conclure qu'il n'y a pas indépendance.`],
    ["Inégalités et loi faible des grands nombres", R`Markov et Bienaymé-Tchebychev passent au cas dénombrable sans changement. La loi faible justifie l'interprétation fréquentiste : la moyenne empirique se concentre autour de l'espérance. L'inégalité fournit un nombre d'épreuves suffisant, pas optimal.`],
    ["Somme et conditionnement", R`Pour la loi de $X+Y$ avec $X,Y$ indépendantes, on utilise la convolution $P(X+Y=n)=\sum_kP(X=k)P(Y=n-k)$ ou le produit des fonctions génératrices. Si $N\sim\mathcal P(\lambda)$ objets sont conservés chacun avec la probabilité $p$, indépendamment, le nombre d'objets conservés suit $\mathcal P(\lambda p)$ : la loi de Poisson est stable par amincissement.`],
    ["Erreurs fréquentes", R`Oublier de vérifier la convergence absolue ; confondre $P(X>n)$ et $P(X\ge n)$ ; utiliser $E(X)=\dfrac1p$ pour une géométrique décalée d'un rang ; additionner des variances sans indépendance.`]
  ],
  methods: [
    R`Pour une loi sur $\mathbb N^*$ : ramener la somme des probabilités à une série de référence (géométrique, exponentielle, télescopique).`,
    R`Pour la loi d'une somme indépendante : convolution ou fonctions génératrices.`,
    R`Pour une espérance : étudier la convergence absolue avant tout calcul.`,
    R`Pour majorer une probabilité d'écart : Bienaymé-Tchebychev, puis choisir $n$.`
  ],
  errors: [
    R`Calculer une espérance sans vérifier qu'elle existe.`,
    R`Décaler le rang d'une loi géométrique sans corriger l'espérance.`,
    R`Appliquer l'approximation de Poisson avec $p$ grand.`
  ],
  counter: [
    R`La loi $P(X=k)=\dfrac1{k(k+1)}$, $k\ge1$, n'a pas d'espérance.`,
    R`Une variable peut avoir une espérance sans avoir de variance : $P(X=k)=\dfrac c{k^3}$ pour $k\ge1$ a une espérance, mais $\sum k^2\dfrac c{k^3}$ diverge.`
  ],
  example: R`Pour $X\sim\mathcal G(1/6)$ (rang du premier six), $E(X)=6$ et $P(X>10)=\left(\dfrac56\right)^{10}$.`,
  cards: [["Loi géométrique G(p)", "P(X = k) = p(1−p)^(k−1) ; E = 1/p ; V = (1−p)/p² ; P(X > n) = (1−p)^n."], ["Loi de Poisson P(λ)", "P(X = k) = e^(−λ)·λ^k / k! ; E = V = λ."], ["Fonction génératrice", "G_X(t) = E(t^X) ; E(X) = G_X'(1) ; G_(X+Y) = G_X·G_Y si indépendantes."], ["Loi faible des grands nombres", "P(|S_n/n − m| ≥ ε) ≤ σ²/(nε²)."], ["Loi sans mémoire", "P(X > m+n | X > m) = P(X > n) : propriété de la loi géométrique."]],
  auto: [
    [R`$X\sim\mathcal G(0{,}2)$. Que valent $E(X)$ et $P(X>2)$ ?`, R`$5$ et $0{,}64$`],
    [R`$X\sim\mathcal P(3)$. Que valent $E(X)$ et $V(X)$ ?`, R`$3$ et $3$`],
    [R`Fonction génératrice d'une loi de Bernoulli de paramètre $p$ ?`, R`$1-p+pt$`],
    [R`$X\sim\mathcal G(0{,}5)$. Que vaut $P(X=3)$ ?`, R`$\dfrac18$`],
    [R`$X\sim\mathcal P(2)$. Que vaut $P(X=0)$ ?`, R`$e^{-2}$`],
    [R`Si $X\sim\mathcal P(1)$ et $Y\sim\mathcal P(4)$ sont indépendantes, quelle est la loi de $X+Y$ ?`, R`$\mathcal P(5)$`],
    [R`Que vaut $G_X(1)$ pour une fonction génératrice ?`, R`$1$`]
  ]
});

fill("prob-discrete-rv", R`
I :: m :: Le premier six :: On lance un dé équilibré jusqu'à obtenir un six. Soit $X$ le rang de ce premier six. Donner sa loi, $E(X)$, $V(X)$, $P(X>10)$ et la probabilité que $X$ soit pair. :: $X$ suit une loi géométrique. :: Pour « pair », sommez une série géométrique de raison $q^2$. :: $X\sim\mathcal G\left(\dfrac16\right)$ : $P(X=k)=\dfrac16\left(\dfrac56\right)^{k-1}$ pour $k\ge1$. ;; $E(X)=\dfrac1p=6$ et $V(X)=\dfrac q{p^2}=\dfrac{5/6}{1/36}=30$. ;; $P(X>10)=\left(\dfrac56\right)^{10}\approx0{,}162$. ;; $P(X\text{ pair})=\sum_{m\ge1}pq^{2m-1}=\dfrac{pq}{1-q^2}=\dfrac{\frac5{36}}{\frac{11}{36}}=\dfrac5{11}$.
F :: a :: Moments d'une loi géométrique :: Soit $X\sim\mathcal G\left(\dfrac14\right)$. Calculer $E(X)$, $V(X)$ et $P(X=3)$. :: Formules du cours avec $p=\dfrac14$. :: $P(X=k)=pq^{k-1}$. :: $E(X)=\dfrac1p=4$. ;; $V(X)=\dfrac{1-p}{p^2}=\dfrac{3/4}{1/16}=12$. ;; $P(X=3)=\dfrac14\left(\dfrac34\right)^2=\dfrac9{64}$.
F :: a :: Quelques probabilités de Poisson :: Soit $X\sim\mathcal P(2)$. Calculer $P(X=0)$, $P(X=1)$ et $P(X\le1)$. :: $P(X=k)=e^{-2}\dfrac{2^k}{k!}$. :: Additionnez les deux premières valeurs. :: $P(X=0)=e^{-2}\approx0{,}135$ et $P(X=1)=2e^{-2}$. ;; $P(X\le1)=3e^{-2}\approx0{,}406$.
F :: a :: Moment d'ordre deux d'une loi de Poisson :: Soit $X\sim\mathcal P(3)$. Calculer $E(X(X-1))$, puis $E(X^2)$ et $V(X)$. :: $E(X(X-1))=\lambda^2$. :: $E(X^2)=E(X(X-1))+E(X)$. :: $E(X(X-1))=\sum_{k\ge2}k(k-1)e^{-3}\dfrac{3^k}{k!}=3^2e^{-3}\sum_{k\ge2}\dfrac{3^{k-2}}{(k-2)!}=9$. ;; $E(X^2)=9+3=12$. ;; $V(X)=12-9=3=\lambda$.
F :: a :: Fonctions génératrices usuelles :: Déterminer la fonction génératrice d'une variable de Bernoulli de paramètre $p$, puis celle d'une loi $\mathcal B(n,p)$, et retrouver $E(X)$ par dérivation. :: Une binomiale est une somme de $n$ Bernoulli indépendantes. :: $G'(1)$ donne l'espérance. :: Pour une Bernoulli, $G(t)=(1-p)+pt$. ;; Pour $\mathcal B(n,p)$, par indépendance, $G(t)=\big(1-p+pt\big)^n$. ;; $G'(t)=np\big(1-p+pt\big)^{n-1}$, donc $G'(1)=np\cdot1^{n-1}=np$.
F :: a :: Queue d'une loi géométrique :: Un composant tombe en panne chaque jour avec la probabilité $0{,}2$, indépendamment. Quelle est la probabilité qu'il fonctionne encore après cinq jours ? :: Le rang de la première panne suit une loi géométrique. :: $P(X>n)=q^n$. :: Soit $X\sim\mathcal G(0{,}2)$ le rang du jour de la première panne. ;; Le composant fonctionne après cinq jours si $X>5$ : $P(X>5)=0{,}8^5=0{,}32768$.
F :: c :: Somme de deux lois de Poisson :: Les variables $X\sim\mathcal P(2)$ et $Y\sim\mathcal P(3)$ sont indépendantes. Donner la loi de $X+Y$, puis $P(X+Y=0)$ et $P(X+Y=2)$. :: La somme est de Poisson. :: Ajoutez les paramètres. :: $X+Y\sim\mathcal P(5)$. ;; $P(X+Y=0)=e^{-5}$. ;; $P(X+Y=2)=e^{-5}\dfrac{5^2}{2}=\dfrac{25}2e^{-5}$.
F :: a :: Markov et Bienaymé-Tchebychev :: Le nombre quotidien d'accidents sur un tronçon a pour espérance $4$ et pour variance $4$. Majorer la probabilité d'en observer au moins $20$, puis celle que l'écart à $4$ soit au moins $6$. :: Markov pour la première. :: Bienaymé-Tchebychev pour la seconde. :: Markov : $P(X\ge20)\le\dfrac{4}{20}=\dfrac15$. ;; Bienaymé-Tchebychev : $P(|X-4|\ge6)\le\dfrac{4}{36}=\dfrac19$.
I :: m :: Une loi sans espérance :: Déterminer la constante $c$ telle que $P(X=k)=\dfrac c{k(k+1)}$ pour $k\ge1$ définisse une loi. La variable $X$ admet-elle une espérance ? :: Écrivez $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. :: Étudiez $\sum kP(X=k)$. :: La série $\sum_{k\ge1}\left(\dfrac1k-\dfrac1{k+1}\right)$ télescope et vaut $1$, donc $c=1$. ;; $E(X)$ serait $\sum_{k\ge1}k\dfrac1{k(k+1)}=\sum_{k\ge1}\dfrac1{k+1}$, série à termes positifs divergente. ;; La constante est $c=1$ et $X$ n'admet pas d'espérance.
I :: a :: Approximation de Poisson :: Un fabricant produit des pièces défectueuses avec la probabilité $0{,}01$, indépendamment. Dans un lot de $200$ pièces, estimer la probabilité d'avoir exactement trois pièces défectueuses, avec la loi binomiale puis avec l'approximation de Poisson. :: Le nombre de pièces défectueuses suit $\mathcal B(200;0{,}01)$. :: Remplacez par $\mathcal P(2)$. :: Exactement : $P(X=3)=\binom{200}3(0{,}01)^3(0{,}99)^{197}\approx0{,}1813$. ;; Poisson de paramètre $np=2$ : $P(X=3)\approx e^{-2}\dfrac{2^3}{3!}=\dfrac43e^{-2}\approx0{,}1804$. ;; Les deux valeurs sont très proches : l'approximation est excellente ici.
I :: m :: Minimum de deux temps d'attente :: Les variables $X\sim\mathcal G(p)$ et $Y\sim\mathcal G(r)$ sont indépendantes. Montrer que $\min(X,Y)$ suit une loi géométrique et préciser son paramètre. :: Calculez $P(\min(X,Y)>n)$. :: Utilisez l'indépendance. :: $P(\min(X,Y)>n)=P(X>n)P(Y>n)=\big((1-p)(1-r)\big)^n$. ;; C'est la queue d'une loi géométrique de raison $(1-p)(1-r)$. ;; Donc $\min(X,Y)\sim\mathcal G\big(1-(1-p)(1-r)\big)=\mathcal G(p+r-pr)$.
I :: m :: Moments de la loi géométrique par la fonction génératrice :: Pour $X\sim\mathcal G(p)$ et $q=1-p$, montrer que $G_X(t)=\dfrac{pt}{1-qt}$ pour $|t|<\dfrac1q$, puis retrouver $E(X)$ et $V(X)$. :: Reconnaissez une série géométrique. :: $V(X)=G''(1)+G'(1)-G'(1)^2$. :: $G_X(t)=\sum_{k\ge1}pq^{k-1}t^k=pt\sum_{j\ge0}(qt)^j=\dfrac{pt}{1-qt}$. ;; $G'(t)=\dfrac p{(1-qt)^2}$, donc $E(X)=G'(1)=\dfrac p{p^2}=\dfrac1p$. ;; $G''(t)=\dfrac{2pq}{(1-qt)^3}$, donc $G''(1)=\dfrac{2q}{p^2}$. ;; $V(X)=\dfrac{2q}{p^2}+\dfrac1p-\dfrac1{p^2}=\dfrac q{p^2}$.
I :: d :: Espérance et queue :: Soit $X$ à valeurs dans $\mathbb N$. Montrer que $E(X)=\sum_{k\ge1}P(X\ge k)$ puis retrouver l'espérance de la loi géométrique. :: Écrivez $P(X\ge k)=\sum_{j\ge k}P(X=j)$. :: Intervertissez les sommes (termes positifs). :: $\sum_{k\ge1}P(X\ge k)=\sum_{k\ge1}\sum_{j\ge k}P(X=j)$. ;; Les termes sont positifs : on intervertit, et chaque $j$ apparaît pour $k=1,\dots,j$, soit $j$ fois : le total vaut $\sum_{j\ge1}jP(X=j)=E(X)$. ;; Pour $X\sim\mathcal G(p)$, $P(X\ge k)=q^{k-1}$, donc $E(X)=\sum_{k\ge1}q^{k-1}=\dfrac1{1-q}=\dfrac1p$.
I :: a :: Combien de lancers pour estimer une fréquence ? :: Une pièce équilibrée est lancée $n$ fois, et $F_n$ est la fréquence de face. Déterminer un entier $n$ garantissant $P\left(\left|F_n-\dfrac12\right|\ge0{,}05\right)\le0{,}05$. :: $n F_n$ suit $\mathcal B\left(n,\dfrac12\right)$ : variance de $F_n$ ? :: Bienaymé-Tchebychev. :: $E(F_n)=\dfrac12$ et $V(F_n)=\dfrac{\frac14}n=\dfrac1{4n}$. ;; Bienaymé-Tchebychev : $P\left(\left|F_n-\dfrac12\right|\ge0{,}05\right)\le\dfrac{1/(4n)}{0{,}05^2}=\dfrac{100}n$. ;; Il suffit que $\dfrac{100}n\le0{,}05$, c'est-à-dire $n\ge2000$.
I :: c :: Loi conjointe et indépendance :: La loi d'un couple $(X,Y)$ à valeurs dans $\{0,1\}^2$ est donnée par $P(0,0)=0{,}1$, $P(0,1)=0{,}2$, $P(1,0)=0{,}3$ et $P(1,1)=0{,}4$. Donner les lois marginales, déterminer si $X$ et $Y$ sont indépendantes et calculer $\operatorname{Cov}(X,Y)$. :: Sommez lignes et colonnes. :: Comparez une case au produit des marginales. :: $P(X=1)=0{,}7$ et $P(X=0)=0{,}3$ ; $P(Y=1)=0{,}6$ et $P(Y=0)=0{,}4$. ;; $P(X=0,Y=0)=0{,}1\neq0{,}3\times0{,}4=0{,}12$ : les variables ne sont pas indépendantes. ;; $E(XY)=P(1,1)=0{,}4$ et $E(X)E(Y)=0{,}7\times0{,}6=0{,}42$, d'où $\operatorname{Cov}(X,Y)=-0{,}02$.
I :: s :: Le collectionneur de vignettes :: Un album comporte trois vignettes différentes, chacune obtenue avec la même probabilité à chaque achat. Quel est le nombre moyen d'achats nécessaires pour les obtenir toutes ? :: Décomposez le temps total en trois temps d'attente. :: Chacun suit une loi géométrique. :: Le temps total est $T=T_1+T_2+T_3$ où $T_i$ est l'attente de la $i$-ème vignette nouvelle. ;; $T_1=1$, $T_2\sim\mathcal G\left(\dfrac23\right)$ et $T_3\sim\mathcal G\left(\dfrac13\right)$. ;; $E(T)=1+\dfrac32+3=\dfrac{11}2$ : en moyenne $5{,}5$ achats.
I :: a :: Valeur la plus probable d'une loi de Poisson :: Soit $X\sim\mathcal P(4{,}5)$. Calculer le rapport $\dfrac{P(X=k+1)}{P(X=k)}$, puis déterminer la valeur la plus probable de $X$. :: Le rapport vaut $\dfrac\lambda{k+1}$. :: Quand dépasse-t-il $1$ ? :: $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{4{,}5}{k+1}$. ;; Ce rapport est supérieur à $1$ si et seulement si $k+1<4{,}5$, c'est-à-dire $k\le3$ : les probabilités croissent jusqu'à $k=4$, puis décroissent. ;; La valeur la plus probable est $4$, avec $P(X=4)\approx0{,}190$ (contre $P(X=5)\approx0{,}171$).
A :: d :: Caractérisation de la loi géométrique :: Soit $X$ à valeurs dans $\mathbb N^*$ telle que $P(X>m+n\mid X>m)=P(X>n)$ pour tous $m,n\ge0$ avec $P(X>m)>0$. Montrer que $X$ suit une loi géométrique. :: Posez $g(n)=P(X>n)$. :: Montrez que $g(n)=g(1)^n$. :: Posons $g(n)=P(X>n)$ : l'hypothèse donne $g(m+n)=g(m)g(n)$ (cette égalité est aussi vraie si $g(m)=0$ car $g$ est décroissante). ;; Par récurrence, $g(n)=g(1)^n$ ; avec $q=g(1)$, on a $q<1$ car $g(n)\to0$ lorsque $n\to+\infty$. ;; Alors $P(X=n)=g(n-1)-g(n)=q^{n-1}(1-q)$ pour $n\ge1$. ;; Donc $X\sim\mathcal G(1-q)$ : la loi géométrique est la seule loi sans mémoire sur $\mathbb N^*$.
A :: d :: Amincissement d'une loi de Poisson :: Le nombre de clients d'un magasin suit $\mathcal P(\lambda)$ et chacun achète, indépendamment, avec la probabilité $p$. Montrer que le nombre $Y$ d'acheteurs suit $\mathcal P(\lambda p)$. :: Conditionnez sur le nombre $N$ de clients. :: Reconnaissez la série de l'exponentielle. :: $P(Y=k)=\sum_{n\ge k}P(N=n)P_{N=n}(Y=k)=\sum_{n\ge k}e^{-\lambda}\dfrac{\lambda^n}{n!}\binom nkp^k(1-p)^{n-k}$. ;; $=e^{-\lambda}\dfrac{(\lambda p)^k}{k!}\sum_{n\ge k}\dfrac{(\lambda(1-p))^{n-k}}{(n-k)!}=e^{-\lambda}\dfrac{(\lambda p)^k}{k!}e^{\lambda(1-p)}$. ;; Comme $-\lambda+\lambda(1-p)=-\lambda p$, on obtient $P(Y=k)=e^{-\lambda p}\dfrac{(\lambda p)^k}{k!}$ : $Y\sim\mathcal P(\lambda p)$.
A :: d :: Une variable positive est rarement nulle :: Soit $X\ge0$ de moyenne $m>0$ et de variance finie. Montrer que $P(X=0)\le\dfrac{V(X)}{m^2}$. :: Si $X=0$, quel est l'écart à la moyenne ? :: Bienaymé-Tchebychev. :: L'événement $\{X=0\}$ est inclus dans $\{|X-m|\ge m\}$. ;; Bienaymé-Tchebychev donne alors $P(X=0)\le P(|X-m|\ge m)\le\dfrac{V(X)}{m^2}$.
A :: m :: Somme de deux temps géométriques :: Les variables $X$ et $Y$ sont indépendantes de loi $\mathcal G(p)$. Déterminer la loi de $S=X+Y$ et son espérance. :: Utilisez la convolution. :: Comptez les couples $(k,n-k)$ avec $k\ge1$ et $n-k\ge1$. :: Pour $n\ge2$, $P(S=n)=\sum_{k=1}^{n-1}pq^{k-1}\cdot pq^{n-k-1}=(n-1)p^2q^{n-2}$. ;; C'est la loi du rang du deuxième succès. ;; Par linéarité, $E(S)=E(X)+E(Y)=\dfrac2p$.
A :: m :: Espérance de l'inverse :: Soit $X\sim\mathcal P(\lambda)$. Calculer $E\left(\dfrac1{X+1}\right)$. :: Utilisez le théorème de transfert. :: Faites apparaître $\dfrac{\lambda^{k+1}}{(k+1)!}$. :: $E\left(\dfrac1{X+1}\right)=\sum_{k\ge0}\dfrac1{k+1}e^{-\lambda}\dfrac{\lambda^k}{k!}=\dfrac{e^{-\lambda}}{\lambda}\sum_{k\ge0}\dfrac{\lambda^{k+1}}{(k+1)!}$. ;; La dernière somme vaut $e^\lambda-1$. ;; Donc $E\left(\dfrac1{X+1}\right)=\dfrac{1-e^{-\lambda}}{\lambda}$.
A :: d :: Loi conditionnelle de deux variables de Poisson :: Les variables $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ sont indépendantes. Montrer que, sachant $X+Y=n$, la variable $X$ suit la loi binomiale $\mathcal B\left(n,\dfrac\lambda{\lambda+\mu}\right)$. :: Calculez $P(X=k,X+Y=n)$. :: Divisez par $P(X+Y=n)$. :: $P(X=k,X+Y=n)=P(X=k)P(Y=n-k)=e^{-(\lambda+\mu)}\dfrac{\lambda^k\mu^{n-k}}{k!(n-k)!}$. ;; Comme $X+Y\sim\mathcal P(\lambda+\mu)$, $P(X+Y=n)=e^{-(\lambda+\mu)}\dfrac{(\lambda+\mu)^n}{n!}$. ;; Le quotient vaut $\binom nk\dfrac{\lambda^k\mu^{n-k}}{(\lambda+\mu)^n}=\binom nk\left(\dfrac\lambda{\lambda+\mu}\right)^k\left(\dfrac\mu{\lambda+\mu}\right)^{n-k}$ : c'est la loi $\mathcal B\left(n,\dfrac\lambda{\lambda+\mu}\right)$.
`);

/* ───────── Variables à densité ───────── */
course({
  id: "prob-density", title: "Variables aléatoires à densité : lois uniforme, exponentielle et normale", category: "Probabilités", level: "Spé",
  summary: "Densité et fonction de répartition, espérance et variance par intégrales, lois uniforme, exponentielle et normale, loi d'une transformée et extrema de variables indépendantes.",
  needs: ["prob-finite-rv", "integrals"],
  defs: [
    ["Variable à densité", R`Une variable aléatoire réelle $X$ de fonction de répartition $F_X(x)=P(X\le x)=\int_{-\infty}^xf(t)\,dt$, où $f$ est une fonction positive, continue par morceaux, d'intégrale $1$ sur $\mathbb R$ : la densité.`],
    ["Espérance", R`$E(X)=\int_{-\infty}^{+\infty}xf(x)\,dx$ lorsque l'intégrale converge absolument. Plus généralement, $E(\varphi(X))=\int\varphi(x)f(x)\,dx$ (théorème de transfert) lorsque $\varphi f$ est intégrable.`],
    ["Variance", R`$V(X)=E(X^2)-E(X)^2$ lorsque $X^2$ est d'espérance finie.`],
    ["Loi uniforme $\mathcal U([a,b])$", R`Densité $\dfrac1{b-a}$ sur $[a,b]$, nulle ailleurs.`],
    ["Loi exponentielle $\mathcal E(\lambda)$", R`Pour $\lambda>0$ : densité $\lambda e^{-\lambda x}$ pour $x\ge0$, nulle sinon ; $P(X>x)=e^{-\lambda x}$ pour $x\ge0$.`],
    ["Loi normale $\mathcal N(m,\sigma^2)$", R`Densité $\dfrac1{\sigma\sqrt{2\pi}}\exp\left(-\dfrac{(x-m)^2}{2\sigma^2}\right)$, avec $\sigma>0$.`]
  ],
  props: [
    R`Pour une variable à densité, $P(X=x)=0$ pour tout $x$ ; ainsi $P(a\le X\le b)=P(a<X<b)=F(b)-F(a)$.`,
    R`$F$ est continue ; aux points où $f$ est continue, $F$ est dérivable et $F'=f$.`,
    R`Pour $a\neq0$, $aX+b$ est à densité, de densité $\dfrac1{|a|}f\left(\dfrac{x-b}a\right)$.`,
    R`Uniforme : $E=\dfrac{a+b}2$ et $V=\dfrac{(b-a)^2}{12}$. Exponentielle : $E=\dfrac1\lambda$, $V=\dfrac1{\lambda^2}$, absence de mémoire. Normale : $E=m$ et $V=\sigma^2$.`,
    R`Si $X\sim\mathcal N(m,\sigma^2)$, alors $\dfrac{X-m}\sigma\sim\mathcal N(0,1)$ ; on lit $\Phi(x)=P(Z\le x)$ pour $Z\sim\mathcal N(0,1)$ dans une table, avec $\Phi(-x)=1-\Phi(x)$.`,
    R`Si $X$ et $Y$ sont indépendantes de densités $f$ et $g$, $X+Y$ a pour densité la convolution $s\mapsto\int f(t)g(s-t)\,dt$.`,
    R`Si $X\ge0$ est à densité d'espérance finie, $E(X)=\int_0^{+\infty}P(X>x)\,dx$.`
  ],
  theorems: [
    ["Loi exponentielle", R`Si $X\sim\mathcal E(\lambda)$, alors $E(X)=\dfrac1\lambda$, $V(X)=\dfrac1{\lambda^2}$ et $P(X>s+t\mid X>s)=P(X>t)$ pour $s,t\ge0$.`, [
      ["Queue", R`Pour $x\ge0$, $P(X>x)=\int_x^{+\infty}\lambda e^{-\lambda t}\,dt=e^{-\lambda x}$.`],
      ["Espérance", R`Par intégration par parties, $E(X)=\int_0^{+\infty}\lambda xe^{-\lambda x}\,dx=\left[-xe^{-\lambda x}\right]_0^{+\infty}+\int_0^{+\infty}e^{-\lambda x}\,dx=\dfrac1\lambda$.`],
      ["Variance", R`De même $E(X^2)=\int_0^{+\infty}\lambda x^2e^{-\lambda x}\,dx=\dfrac2\lambda E(X)=\dfrac2{\lambda^2}$, donc $V(X)=\dfrac2{\lambda^2}-\dfrac1{\lambda^2}=\dfrac1{\lambda^2}$.`],
      ["Absence de mémoire", R`$P(X>s+t\mid X>s)=\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X>t)$.`]]],
    ["Simulation d'une loi exponentielle", R`Si $U\sim\mathcal U([0,1])$ et $\lambda>0$, alors $-\dfrac{\ln U}\lambda\sim\mathcal E(\lambda)$.`, [
      ["Fonction de répartition", R`Pour $x\ge0$, $P\left(-\dfrac{\ln U}\lambda\le x\right)=P(\ln U\ge-\lambda x)=P(U\ge e^{-\lambda x})$.`],
      ["Calcul", R`Comme $e^{-\lambda x}\in]0,1]$ et que $U$ est uniforme sur $[0,1]$, cette probabilité vaut $1-e^{-\lambda x}$.`],
      ["Conclusion", R`Pour $x<0$, la probabilité est nulle : c'est la fonction de répartition de la loi $\mathcal E(\lambda)$.`]]],
    ["Loi normale centrée réduite", R`Si $Z\sim\mathcal N(0,1)$, alors $E(Z)=0$ et $V(Z)=1$.`, [
      ["Parité", R`La fonction $x\mapsto xe^{-x^2/2}$ est impaire et intégrable, donc $E(Z)=0$.`],
      ["Moment d'ordre deux", R`On intègre par parties avec $u=x$ et $v'=xe^{-x^2/2}$ : $\int_{-\infty}^{+\infty}x^2e^{-x^2/2}\,dx=\left[-xe^{-x^2/2}\right]_{-\infty}^{+\infty}+\int_{-\infty}^{+\infty}e^{-x^2/2}\,dx=\sqrt{2\pi}$.`],
      ["Conclusion", R`En divisant par $\sqrt{2\pi}$ on obtient $E(Z^2)=1$, donc $V(Z)=1$.`]]],
    ["Espérance par l'intégrale de la queue", R`Si $X\ge0$ est à densité $f$ et d'espérance finie, $E(X)=\int_0^{+\infty}P(X>x)\,dx$.`, [
      ["Écriture", R`$P(X>x)=\int_x^{+\infty}f(t)\,dt$, donc $\int_0^{+\infty}P(X>x)\,dx=\int_0^{+\infty}\int_x^{+\infty}f(t)\,dt\,dx$.`],
      ["Interversion", R`Les fonctions sont positives : le théorème de Fubini-Tonelli permet d'intervertir, ce qui donne $\int_0^{+\infty}f(t)\left(\int_0^tdx\right)dt$.`],
      ["Conclusion", R`Cette intégrale vaut $\int_0^{+\infty}tf(t)\,dt=E(X)$.`]]]
  ],
  sections: [
    ["De la somme à l'intégrale", R`Pour une variable à densité, aucune valeur n'a de probabilité positive : on raisonne avec des intervalles et la fonction de répartition. Toutes les formules discrètes ont leur analogue : les sommes sur les valeurs deviennent des intégrales contre la densité.`],
    ["Vérifier qu'une fonction est une densité", R`Trois contrôles : positivité, continuité par morceaux, intégrale égale à $1$. Si la fonction dépend d'une constante $c$, la condition d'intégrale égale à $1$ fixe $c$ ; on vérifie ensuite que cette constante rend la fonction positive.`],
    ["La fonction de répartition", R`C'est l'outil central : $P(a<X\le b)=F(b)-F(a)$ ; la densité se retrouve par dérivation sur les intervalles où $F$ est $\mathcal C^1$. Pour la loi de $\varphi(X)$, on calcule $P(\varphi(X)\le y)$ en traduisant l'inégalité sur $X$, puis on dérive.`],
    ["Espérance et variance", R`On utilise le théorème de transfert pour éviter de chercher la loi de $\varphi(X)$. Il faut vérifier l'intégrabilité : une variable de densité $\dfrac1{\pi(1+x^2)}$ (loi de Cauchy) n'a pas d'espérance, car $\int|x|f(x)\,dx$ diverge.`],
    ["Les trois lois de référence", R`L'uniforme modélise l'absence de préférence ; l'exponentielle, une durée de vie sans usure ; la normale, un cumul de petites erreurs indépendantes. Pour la normale, tout calcul se ramène à la loi centrée réduite par standardisation $Z=\dfrac{X-m}\sigma$.`],
    ["Maximum, minimum et indépendance", R`Pour des variables indépendantes, $P(\max X_i\le x)=\prod P(X_i\le x)$ et $P(\min X_i>x)=\prod P(X_i>x)$ : on travaille sur les fonctions de répartition ou de survie, puis on dérive. Le minimum de deux exponentielles indépendantes de paramètres $a$ et $b$ suit $\mathcal E(a+b)$.`],
    ["Simulation par inversion", R`Si $U$ est uniforme sur $[0,1]$ et si $F$ est la fonction de répartition, continue et strictement croissante sur son support, d'une loi, alors $F^{-1}(U)$ suit cette loi : c'est la méthode d'inversion, utilisée pour simuler.`],
    ["Erreurs fréquentes", R`Écrire $P(X=a)=f(a)$ (une densité n'est pas une probabilité, elle peut dépasser $1$) ; oublier de restreindre l'intégrale au support ; confondre $\sigma$ et $\sigma^2$ dans $\mathcal N(m,\sigma^2)$ ; supposer qu'une espérance existe.`]
  ],
  methods: [
    R`Trouver une constante de normalisation : égaler l'intégrale à $1$, puis contrôler la positivité.`,
    R`Loi de $\varphi(X)$ : passer par la fonction de répartition, puis dériver.`,
    R`Calcul avec la loi normale : standardiser puis lire $\Phi$.`,
    R`Minimum et maximum de variables indépendantes : fonctions de survie et de répartition.`
  ],
  errors: [
    R`Prendre la densité pour une probabilité.`,
    R`Confondre $\sigma$ et $\sigma^2$ dans la notation $\mathcal N(m,\sigma^2)$.`,
    R`Oublier le support de la densité dans les bornes d'intégration.`
  ],
  counter: [
    R`La loi de Cauchy, de densité $\dfrac1{\pi(1+x^2)}$, n'a pas d'espérance.`,
    R`La densité de $\mathcal U([0,\tfrac12])$ vaut $2$ sur $[0,\tfrac12]$ : une densité peut dépasser $1$.`
  ],
  example: R`Pour $X\sim\mathcal E(2)$, $P(X>1)=e^{-2}$ et $E(X)=\dfrac12$.`,
  cards: [["Loi exponentielle E(λ)", "f(x) = λe^(−λx) pour x ≥ 0 ; E = 1/λ ; V = 1/λ² ; P(X > x) = e^(−λx)."], ["Loi uniforme U([a, b])", "E = (a + b)/2 ; V = (b − a)²/12."], ["Standardisation", "Si X ~ N(m, σ²), alors (X − m)/σ ~ N(0, 1)."], ["Fonction de répartition", "F(x) = P(X ≤ x) = ∫ f entre −∞ et x ; F' = f aux points de continuité de f."], ["Loi normale centrée réduite", "E = 0 ; V = 1 ; Φ(−x) = 1 − Φ(x)."]],
  auto: [
    [R`$X\sim\mathcal E(3)$. Que valent $E(X)$ et $P(X>1)$ ?`, R`$\dfrac13$ et $e^{-3}$`],
    [R`$X\sim\mathcal U([2,6])$. Que valent $E(X)$ et $V(X)$ ?`, R`$4$ et $\dfrac43$`],
    [R`$X\sim\mathcal N(5,9)$. Quel est l'écart type de $X$ ?`, R`$3$`],
    [R`$X\sim\mathcal E(0{,}5)$. Que vaut $E(X)$ ?`, R`$2$`],
    [R`Une densité $f$ vérifie $\int_{-\infty}^{+\infty}f=$ ?`, R`$1$`],
    [R`$X$ est à densité. Que vaut $P(X=2)$ ?`, R`$0$`],
    [R`$Z\sim\mathcal N(0,1)$. Que vaut $P(Z\le0)$ ?`, R`$\dfrac12$`]
  ]
});

fill("prob-density", R`
I :: m :: Une densité à constante :: Soit $f(x)=c\,x(1-x)$ pour $x\in[0,1]$ et $f(x)=0$ ailleurs. Déterminer $c$ pour que $f$ soit une densité, puis la fonction de répartition, l'espérance et la variance de $X$. :: Écrivez $\int_0^1f=1$. :: Calculez $E(X)$ et $E(X^2)$ par intégrales de polynômes. :: $\int_0^1x(1-x)\,dx=\dfrac12-\dfrac13=\dfrac16$, donc $c=6$ (et $f\ge0$ sur $[0,1]$). ;; $F(x)=0$ pour $x<0$, $F(x)=3x^2-2x^3$ pour $0\le x\le1$ et $F(x)=1$ pour $x>1$. ;; $E(X)=\int_0^16x^2(1-x)\,dx=6\left(\dfrac13-\dfrac14\right)=\dfrac12$. ;; $E(X^2)=6\left(\dfrac14-\dfrac15\right)=\dfrac3{10}$, donc $V(X)=\dfrac3{10}-\dfrac14=\dfrac1{20}$.
F :: a :: Loi uniforme :: Soit $X\sim\mathcal U([2,6])$. Calculer $E(X)$, $V(X)$ et $P(3\le X\le5)$. :: Formules du cours. :: Une probabilité est une longueur divisée par $4$. :: $E(X)=\dfrac{2+6}2=4$. ;; $V(X)=\dfrac{(6-2)^2}{12}=\dfrac43$. ;; $P(3\le X\le5)=\dfrac{5-3}{6-2}=\dfrac12$.
F :: a :: Loi exponentielle :: Soit $X\sim\mathcal E(2)$. Calculer $P(X>1)$, $P(X\le0{,}5)$, $E(X)$ et $V(X)$. :: $P(X>x)=e^{-\lambda x}$. :: Passez au complémentaire pour $P(X\le0{,}5)$. :: $P(X>1)=e^{-2}\approx0{,}135$. ;; $P(X\le0{,}5)=1-e^{-1}\approx0{,}632$. ;; $E(X)=\dfrac12$ et $V(X)=\dfrac14$.
F :: a :: Lecture de la loi normale centrée réduite :: Soit $Z\sim\mathcal N(0,1)$ avec $\Phi(1{,}96)\approx0{,}975$. Calculer $P(Z\le0)$, $P(Z>1{,}96)$ et $P(-1{,}96\le Z\le1{,}96)$. :: La densité est paire. :: $\Phi(-x)=1-\Phi(x)$. :: $P(Z\le0)=\dfrac12$ par symétrie. ;; $P(Z>1{,}96)=1-\Phi(1{,}96)\approx0{,}025$. ;; $P(-1{,}96\le Z\le1{,}96)=2\Phi(1{,}96)-1\approx0{,}95$.
F :: a :: Loi normale quelconque :: Soit $X\sim\mathcal N(10,4)$. Calculer $P(X\le10)$ et $P(8\le X\le12)$ avec $\Phi(1)\approx0{,}8413$. :: L'écart type vaut $\sigma=2$. :: Standardisez : $Z=\dfrac{X-10}2$. :: $P(X\le10)=\dfrac12$ car la loi est symétrique autour de sa moyenne. ;; $P(8\le X\le12)=P(-1\le Z\le1)=2\Phi(1)-1$. ;; La probabilité vaut environ $0{,}683$.
F :: a :: Une densité polynomiale :: Soit $f(x)=\dfrac38x^2$ sur $[0,2]$ et $0$ ailleurs. Vérifier que $f$ est une densité, puis calculer $P(X\le1)$ et $E(X)$. :: Primitive de $x^2$ : $\dfrac{x^3}3$. :: Calculez $\int_0^2xf(x)\,dx$. :: $\int_0^2\dfrac38x^2\,dx=\dfrac38\cdot\dfrac83=1$ et $f\ge0$ : c'est une densité. ;; $P(X\le1)=\int_0^1\dfrac38x^2\,dx=\dfrac18$. ;; $E(X)=\int_0^2\dfrac38x^3\,dx=\dfrac38\cdot4=\dfrac32$.
F :: c :: Probabilité d'une valeur exacte :: Pourquoi $P(X=3)=0$ pour une variable à densité ? Que peut-on dire de $P(X<3)$ et de $P(X\le3)$ ? :: Une probabilité est une intégrale. :: Quelle est la longueur de l'intervalle $[3,3]$ ? :: $P(X=3)=\int_3^3f(t)\,dt=0$. ;; Donc $P(X<3)=P(X\le3)-P(X=3)=P(X\le3)$ : on peut inclure ou exclure les bornes sans changer la probabilité.
F :: a :: Transformation affine d'une loi uniforme :: Soit $X\sim\mathcal U([0,1])$ et $Y=4X-1$. Quelle est la loi de $Y$ ? Calculer $E(Y)$ et $V(Y)$. :: $Y$ prend ses valeurs dans $[-1,3]$. :: Utilisez les formules affines. :: Quand $X$ décrit $[0,1]$, $Y=4X-1$ décrit $[-1,3]$, et la densité reste constante : $Y\sim\mathcal U([-1,3])$. ;; $E(Y)=4E(X)-1=4\times\dfrac12-1=1$. ;; $V(Y)=16V(X)=\dfrac{16}{12}=\dfrac43$.
I :: m :: La loi de Cauchy :: Montrer que $f(x)=\dfrac1{\pi(1+x^2)}$ est une densité, calculer sa fonction de répartition et montrer que la variable associée n'a pas d'espérance. :: Primitive : $\arctan$. :: Étudiez $\int_0^M\dfrac x{\pi(1+x^2)}\,dx$ quand $M\to+\infty$. :: $f>0$ et $\int_{-\infty}^{+\infty}f=\dfrac1\pi\big[\arctan x\big]_{-\infty}^{+\infty}=\dfrac1\pi\cdot\pi=1$. ;; $F(x)=\dfrac12+\dfrac{\arctan x}\pi$. ;; $\int_0^M\dfrac x{\pi(1+x^2)}\,dx=\dfrac1{2\pi}\ln(1+M^2)\to+\infty$, donc $xf(x)$ n'est pas intégrable : $X$ n'a pas d'espérance.
I :: m :: Durée de vie d'une lampe :: La durée de vie $X$ d'une lampe, en heures, suit une loi exponentielle de paramètre $0{,}1$. Calculer la probabilité qu'elle dure au moins $20$ heures sachant qu'elle a déjà fonctionné $10$ heures. :: Utilisez l'absence de mémoire. :: Comparez avec $P(X>10)$. :: Par absence de mémoire, $P(X>20\mid X>10)=P(X>10)$. ;; $P(X>10)=e^{-0{,}1\times10}=e^{-1}\approx0{,}368$.
I :: m :: Loi du carré d'une uniforme :: Soit $X\sim\mathcal U([0,1])$ et $Y=X^2$. Déterminer la fonction de répartition et la densité de $Y$, puis $E(Y)$. :: Pour $0<y<1$, $P(X^2\le y)=P(X\le\sqrt y)$. :: Dérivez la fonction de répartition. :: Pour $0<y<1$, $F_Y(y)=P(X\le\sqrt y)=\sqrt y$ ; $F_Y=0$ sur $]-\infty,0]$ et $1$ sur $[1,+\infty[$. ;; La densité est $f_Y(y)=\dfrac1{2\sqrt y}$ sur $]0,1[$. ;; $E(Y)=\int_0^1y\cdot\dfrac1{2\sqrt y}\,dy=\int_0^1\dfrac{\sqrt y}2\,dy=\dfrac13$.
I :: a :: Médiane et espérance d'une loi exponentielle :: Soit $X\sim\mathcal E(\lambda)$. Déterminer sa médiane $\mu$ (telle que $P(X\le\mu)=\dfrac12$) et la comparer à l'espérance. :: Écrivez $1-e^{-\lambda\mu}=\dfrac12$. :: Comparez $\ln2$ et $1$. :: $1-e^{-\lambda\mu}=\dfrac12$ équivaut à $e^{-\lambda\mu}=\dfrac12$, soit $\mu=\dfrac{\ln2}\lambda$. ;; Comme $\ln2\approx0{,}693<1$, la médiane $\dfrac{\ln2}\lambda$ est inférieure à l'espérance $\dfrac1\lambda$ : une durée exponentielle est plus souvent courte qu'égale à sa moyenne.
I :: a :: Retrouver les paramètres d'une loi normale :: Soit $X\sim\mathcal N(m,\sigma^2)$ avec $P(X\le1)=0{,}1587$ et $P(X\le5)=0{,}9772$. On donne $\Phi(-1)\approx0{,}1587$ et $\Phi(2)\approx0{,}9772$. Déterminer $m$ et $\sigma$. :: Standardisez les deux conditions. :: Résolvez un système de deux équations. :: $P(X\le1)=\Phi\left(\dfrac{1-m}\sigma\right)$, donc $\dfrac{1-m}\sigma=-1$. ;; De même $\dfrac{5-m}\sigma=2$. ;; En soustrayant, $\dfrac4\sigma=3$, donc $\sigma=\dfrac43$. ;; Alors $m=1+\sigma=\dfrac73$.
I :: m :: Minimum de deux exponentielles :: Les variables $X\sim\mathcal E(a)$ et $Y\sim\mathcal E(b)$ sont indépendantes. Montrer que $\min(X,Y)\sim\mathcal E(a+b)$ puis calculer l'espérance du minimum pour $a=2$ et $b=3$. :: Calculez $P(\min(X,Y)>x)$. :: Utilisez l'indépendance. :: Pour $x\ge0$, $P(\min(X,Y)>x)=P(X>x)P(Y>x)=e^{-ax}e^{-bx}=e^{-(a+b)x}$. ;; C'est la queue de la loi $\mathcal E(a+b)$, donc $\min(X,Y)\sim\mathcal E(a+b)$. ;; Pour $a=2$ et $b=3$, l'espérance vaut $\dfrac1{a+b}=\dfrac15$.
I :: m :: Valeur absolue d'une uniforme :: Soit $X\sim\mathcal U([-1,1])$. Déterminer la loi de $Y=|X|$. :: Pour $0\le y\le1$, $|X|\le y$ équivaut à $-y\le X\le y$. :: Calculez la longueur de $[-y,y]$. :: Pour $0\le y\le1$, $P(|X|\le y)=P(-y\le X\le y)=\dfrac{2y}2=y$. ;; C'est la fonction de répartition de la loi uniforme sur $[0,1]$ : $|X|\sim\mathcal U([0,1])$.
I :: a :: Simulation par inversion :: Soit $U\sim\mathcal U([0,1])$ et $Y=\sqrt U$. Déterminer la densité de $Y$ et calculer $E(Y)$. :: Pour $0\le y\le1$, $P(\sqrt U\le y)=P(U\le y^2)$. :: Dérivez. :: Pour $0\le y\le1$, $F_Y(y)=P(U\le y^2)=y^2$. ;; La densité est $f_Y(y)=2y$ sur $[0,1]$. ;; $E(Y)=\int_0^12y^2\,dy=\dfrac23$.
I :: c :: Une exponentielle dépasse-t-elle sa moyenne une fois sur deux ? :: Soit $X\sim\mathcal E(\lambda)$. Calculer $P\big(X>E(X)\big)$. Est-ce égal à $\dfrac12$ ? :: $E(X)=\dfrac1\lambda$. :: Utilisez $P(X>x)=e^{-\lambda x}$. :: $P\big(X>E(X)\big)=P\left(X>\dfrac1\lambda\right)=e^{-\lambda\cdot\frac1\lambda}=e^{-1}$. ;; Cela vaut environ $0{,}368<\dfrac12$ : la loi est asymétrique, la moyenne n'est pas la médiane.
A :: m :: Espérance par la queue :: Soit $X$ de densité $f(x)=\dfrac2{x^3}$ pour $x\ge1$ et $0$ sinon. Vérifier que $f$ est une densité et calculer $E(X)$ de deux manières. :: Calculez $P(X>x)$ pour $x\ge1$. :: Pour la seconde méthode, utilisez $E(X)=\int_0^{+\infty}P(X>x)\,dx$. :: $\int_1^{+\infty}\dfrac2{x^3}\,dx=\left[-\dfrac1{x^2}\right]_1^{+\infty}=1$, et $f\ge0$. ;; Directement, $E(X)=\int_1^{+\infty}x\cdot\dfrac2{x^3}\,dx=\int_1^{+\infty}\dfrac2{x^2}\,dx=2$. ;; Par la queue, $P(X>x)=1$ pour $x\le1$ et $P(X>x)=\dfrac1{x^2}$ pour $x\ge1$. ;; $\int_0^1dx+\int_1^{+\infty}\dfrac{dx}{x^2}=1+1=2$ : on retrouve $E(X)=2$.
A :: s :: Somme de deux exponentielles :: Les variables $X$ et $Y$ sont indépendantes de loi $\mathcal E(\lambda)$. Déterminer la densité de $S=X+Y$, puis $E(S)$. :: Utilisez la convolution. :: Pour $t>0$, l'intégrale porte sur $x\in[0,t]$. :: Pour $t>0$, $f_S(t)=\int_0^t\lambda e^{-\lambda x}\lambda e^{-\lambda(t-x)}\,dx=\lambda^2e^{-\lambda t}\int_0^tdx=\lambda^2te^{-\lambda t}$. ;; Pour $t\le0$, $f_S(t)=0$. ;; Par linéarité, $E(S)=E(X)+E(Y)=\dfrac2\lambda$.
A :: d :: L'absence de mémoire caractérise l'exponentielle :: Soit $X$ à densité, strictement positive presque sûrement, telle que $P(X>s+t\mid X>s)=P(X>t)$ pour tous $s,t\ge0$ avec $P(X>s)>0$. Montrer que $X$ suit une loi exponentielle. :: Posez $g(x)=P(X>x)$ : continue, décroissante, $g(0)=1$. :: Montrez que $g(x)=g(1)^x$ pour tout réel $x\ge0$. :: L'hypothèse donne $g(s+t)=g(s)g(t)$. Si $g(a)=0$ pour un $a>0$, alors $g(a/2^n)^{2^n}=g(a)=0$ donc $g(a/2^n)=0$ pour tout $n$ ; par continuité en $0$, $g(0)=0$ : c'est absurde. Donc $g>0$. ;; Posons $h=\ln g$, continue : $h(s+t)=h(s)+h(t)$. Par récurrence, $h(n)=nh(1)$ puis $h(r)=rh(1)$ pour tout rationnel $r\ge0$ ; par continuité, $h(x)=xh(1)$ pour tout réel $x\ge0$. ;; Posons $\lambda=-h(1)$. Comme $g$ est décroissante, $\lambda\ge0$, et $\lambda>0$ car $g(x)\to0$ en $+\infty$. ;; Ainsi $P(X>x)=e^{-\lambda x}$ : $X\sim\mathcal E(\lambda)$.
A :: m :: Le plus grand de trois nombres au hasard :: Trois variables $X_1,X_2,X_3$ sont indépendantes de loi $\mathcal U([0,1])$. Déterminer la densité de $M=\max(X_1,X_2,X_3)$ et $E(M)$. :: Calculez $P(M\le x)$. :: Dérivez, puis intégrez $xf(x)$. :: Pour $0\le x\le1$, $P(M\le x)=P(X_1\le x)P(X_2\le x)P(X_3\le x)=x^3$. ;; La densité est $f_M(x)=3x^2$ sur $[0,1]$. ;; $E(M)=\int_0^13x^3\,dx=\dfrac34$.
A :: m :: Valeur absolue d'une normale centrée réduite :: Soit $Z\sim\mathcal N(0,1)$. Montrer que $E(|Z|)=\sqrt{\dfrac2\pi}$. :: La densité est paire. :: Une primitive de $xe^{-x^2/2}$ est $-e^{-x^2/2}$. :: $E(|Z|)=\int_{-\infty}^{+\infty}|x|\dfrac{e^{-x^2/2}}{\sqrt{2\pi}}\,dx=\dfrac2{\sqrt{2\pi}}\int_0^{+\infty}xe^{-x^2/2}\,dx$. ;; $\int_0^{+\infty}xe^{-x^2/2}\,dx=\left[-e^{-x^2/2}\right]_0^{+\infty}=1$. ;; Donc $E(|Z|)=\dfrac2{\sqrt{2\pi}}=\sqrt{\dfrac2\pi}\approx0{,}798$.
A :: d :: Le carré d'une normale :: Soit $Z\sim\mathcal N(0,1)$ et $Y=Z^2$. Montrer que $Y$ a pour densité $f_Y(y)=\dfrac{e^{-y/2}}{\sqrt{2\pi y}}$ pour $y>0$, et retrouver $E(Y)$. :: Pour $y>0$, $Y\le y$ équivaut à $-\sqrt y\le Z\le\sqrt y$. :: Dérivez $2\Phi(\sqrt y)-1$. :: Pour $y>0$, $F_Y(y)=P(-\sqrt y\le Z\le\sqrt y)=2\Phi(\sqrt y)-1$. ;; En dérivant, $f_Y(y)=2\Phi'(\sqrt y)\cdot\dfrac1{2\sqrt y}=\dfrac1{\sqrt y}\cdot\dfrac{e^{-y/2}}{\sqrt{2\pi}}=\dfrac{e^{-y/2}}{\sqrt{2\pi y}}$. ;; Par ailleurs $E(Y)=E(Z^2)=V(Z)+E(Z)^2=1$.
`);
})();
