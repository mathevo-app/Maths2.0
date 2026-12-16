/* Compléments de Spé : espaces vectoriels normés et topologie.
   Un cours complet avec un exercice type corrigé et une chaîne d'exercices du facile au difficile.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { course, fill } = window.MathEvoContentKit;

course({
  id: "spe-normed", title: "Espaces vectoriels normés et topologie", category: "Analyse", level: "Spé",
  summary: "Normes et distances, boules, ouverts et fermés, suites et continuité, normes équivalentes, compacité en dimension finie et applications linéaires continues.",
  needs: ["compactness"],
  defs: [
    ["Norme", R`Une application $N:E\to\mathbb R_+$ sur un $\mathbb R$-espace vectoriel (ou $\mathbb C$) telle que $N(x)=0\iff x=0$, $N(\lambda x)=|\lambda|N(x)$ et $N(x+y)\le N(x)+N(y)$. On note $\|x\|$ ; la distance associée est $d(x,y)=\|x-y\|$.`],
    ["Boules", R`La boule ouverte de centre $a$ et de rayon $r>0$ est $B(a,r)=\{x:\|x-a\|<r\}$ ; la boule fermée est $\overline B(a,r)=\{x:\|x-a\|\le r\}$.`],
    ["Ouvert, fermé", R`Une partie $U$ est ouverte si, pour tout $a\in U$, il existe $r>0$ avec $B(a,r)\subset U$. Une partie est fermée si son complémentaire est ouvert.`],
    ["Intérieur, adhérence, frontière", R`L'intérieur $\mathring A$ est le plus grand ouvert contenu dans $A$ ; l'adhérence $\overline A$ est le plus petit fermé contenant $A$ ; la frontière est $\overline A\setminus\mathring A$.`],
    ["Suite convergente", R`$u_n\to\ell$ si $\|u_n-\ell\|\to0$. La limite est unique.`],
    ["Normes équivalentes", R`Deux normes $N_1$ et $N_2$ sont équivalentes s'il existe $\alpha,\beta>0$ avec $\alpha N_1\le N_2\le\beta N_1$ ; elles définissent alors les mêmes ouverts, fermés et suites convergentes.`],
    ["Application linéaire continue", R`Une application linéaire $u:E\to F$ est continue si et seulement s'il existe $C\ge0$ avec $\|u(x)\|\le C\|x\|$ pour tout $x$. La plus petite constante est la norme $\|u\|=\sup_{\|x\|\le1}\|u(x)\|$.`]
  ],
  props: [
    R`Sur $\mathbb R^n$, $\|x\|_1=\sum|x_i|$, $\|x\|_2=\sqrt{\sum x_i^2}$ et $\|x\|_\infty=\max|x_i|$ sont des normes, et $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le n\|x\|_\infty$.`,
    R`Une réunion quelconque d'ouverts est ouverte, une intersection finie d'ouverts est ouverte ; une intersection quelconque de fermés est fermée, une réunion finie de fermés est fermée.`,
    R`Une boule ouverte est ouverte, une boule fermée est fermée.`,
    R`Une partie $F$ est fermée si et seulement si la limite de toute suite convergente d'éléments de $F$ appartient à $F$.`,
    R`En dimension finie, toutes les normes sont équivalentes ; toute application linéaire est continue ; les compacts sont les parties fermées bornées.`,
    R`L'image d'un compact par une application continue est un compact : une fonction continue à valeurs réelles sur un compact est bornée et atteint ses bornes.`,
    R`En dimension infinie, les normes ne sont pas toutes équivalentes, et la boule unité fermée n'est pas compacte.`
  ],
  theorems: [
    ["Comparaison des normes usuelles de l'espace réel à n dimensions", R`Pour tout $x\in\mathbb R^n$, $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le n\|x\|_\infty$.`, [
      ["Première inégalité", R`$\|x\|_\infty^2=\max_ix_i^2\le\sum_ix_i^2=\|x\|_2^2$.`],
      ["Deuxième inégalité", R`$\|x\|_1^2=\left(\sum|x_i|\right)^2=\sum x_i^2+2\sum_{i<j}|x_ix_j|\ge\sum x_i^2=\|x\|_2^2$.`],
      ["Troisième inégalité", R`Chaque $|x_i|\le\|x\|_\infty$, donc $\|x\|_1\le n\|x\|_\infty$.`]]],
    ["Une boule ouverte est ouverte", R`Dans un espace normé, $B(a,r)$ est un ouvert.`, [
      ["Rayon disponible", R`Soit $x\in B(a,r)$ et $\rho=r-\|x-a\|>0$.`],
      ["Inclusion", R`Si $y\in B(x,\rho)$, alors $\|y-a\|\le\|y-x\|+\|x-a\|<\rho+\|x-a\|=r$.`],
      ["Conclusion", R`Donc $B(x,\rho)\subset B(a,r)$ : la boule est ouverte.`]]],
    ["Caractérisation séquentielle des fermés", R`$F$ est fermée si et seulement si toute suite d'éléments de $F$ qui converge a sa limite dans $F$.`, [
      ["Sens direct", R`Soit $u_n\in F$ avec $u_n\to\ell$ et supposons $\ell\notin F$. Le complémentaire de $F$ est ouvert : il existe $r>0$ avec $B(\ell,r)\cap F=\varnothing$. Mais $u_n\in B(\ell,r)$ à partir d'un rang : contradiction.`],
      ["Sens réciproque", R`Supposons $F$ non fermée : son complémentaire n'est pas ouvert, donc il existe $\ell\notin F$ tel que chaque $B(\ell,1/n)$ rencontre $F$. On choisit $u_n\in F\cap B(\ell,1/n)$ : $u_n\to\ell\notin F$, contradiction.`]]],
    ["Continuité des applications linéaires", R`Soit $u:E\to F$ linéaire entre espaces normés. Alors $u$ est continue si et seulement s'il existe $C$ tel que $\|u(x)\|\le C\|x\|$ pour tout $x$.`, [
      ["Condition suffisante", R`Si $\|u(x)\|\le C\|x\|$, alors $\|u(x)-u(y)\|=\|u(x-y)\|\le C\|x-y\|$ : $u$ est lipschitzienne, donc continue.`],
      ["Condition nécessaire", R`Si $u$ est continue en $0$, il existe $\eta>0$ tel que $\|x\|\le\eta\Rightarrow\|u(x)\|\le1$.`],
      ["Conclusion", R`Pour $x\neq0$, on applique cela à $\dfrac{\eta x}{\|x\|}$ : $\|u(x)\|\le\dfrac{\|x\|}\eta$. On prend $C=\dfrac1\eta$.`]]]
  ],
  sections: [
    ["Une norme, c'est une manière de mesurer", R`Une norme mesure la taille d'un vecteur et définit une distance. Sur $\mathbb R^2$, les trois normes usuelles donnent des boules unités de formes différentes : un losange pour $\|\cdot\|_1$, un disque pour $\|\cdot\|_2$, un carré pour $\|\cdot\|_\infty$. Pour vérifier qu'une application est une norme, on contrôle séparation, homogénéité et inégalité triangulaire, sans en oublier une.`],
    ["Boules, ouverts, fermés", R`Les boules sont les voisinages de base. Un ouvert contient une boule autour de chacun de ses points. « Ouvert » et « fermé » ne sont pas contraires : une partie peut n'être ni l'un ni l'autre, comme $[0,1[$ dans $\mathbb R$, ou être les deux, comme l'ensemble vide et l'espace entier.`],
    ["Suites et fermés", R`La caractérisation séquentielle des fermés est l'outil principal : pour prouver qu'une partie définie par des inégalités larges est fermée, on prend une suite convergente d'éléments de la partie et on passe à la limite dans les inégalités.`],
    ["Intérieur, adhérence, frontière", R`L'intérieur enlève les points « de bord », l'adhérence les ajoute. $x\in\overline A$ si et seulement si $x$ est limite d'une suite d'éléments de $A$. La frontière est formée des points adhérents à $A$ et à son complémentaire.`],
    ["Continuité", R`Une application $f$ est continue en $a$ si $f(x)\to f(a)$ quand $x\to a$. On caractérise la continuité par suites, ou globalement : l'image réciproque d'un ouvert (resp. fermé) est un ouvert (resp. fermé).`],
    ["Normes équivalentes et dimension finie", R`Deux normes équivalentes donnent les mêmes notions topologiques. En dimension finie, toutes les normes sont équivalentes : on peut choisir la plus commode, par exemple $\|\cdot\|_\infty$ pour les calculs. En dimension infinie, ce n'est plus vrai : sur $\mathcal C([0,1],\mathbb R)$, les normes $\|\cdot\|_1$ et $\|\cdot\|_\infty$ ne sont pas équivalentes.`],
    ["Compacité", R`En dimension finie, une partie est compacte si et seulement si elle est fermée et bornée (théorème de Bolzano-Weierstrass). Une fonction continue sur un compact est bornée et atteint ses bornes : c'est la méthode standard pour justifier l'existence d'un minimum ou d'un maximum.`],
    ["Erreurs fréquentes", R`Croire que « borné » suffit pour être compact ; appliquer la compacité en dimension infinie ; oublier le caractère fermé ; croire qu'une partie non ouverte est fermée ; supposer que toutes les normes sont équivalentes sans préciser la dimension.`]
  ],
  methods: [
    R`Montrer qu'une application est une norme : séparation, homogénéité, inégalité triangulaire.`,
    R`Montrer qu'une partie est fermée : suites convergentes et passage à la limite, ou image réciproque d'un fermé par une application continue.`,
    R`Montrer l'existence d'un extremum : fonction continue sur un compact (fermé borné en dimension finie).`,
    R`Montrer que deux normes ne sont pas équivalentes : trouver une suite de norme bornée pour l'une et tendant vers l'infini (ou vers $0$) pour l'autre.`
  ],
  errors: [
    R`Écrire que $[0,1[$ est fermé parce qu'il n'est pas ouvert.`,
    R`Utiliser « fermé borné donc compact » dans $\mathcal C([0,1])$.`,
    R`Oublier de vérifier l'inégalité triangulaire pour une norme candidate.`
  ],
  counter: [
    R`Sur $\mathbb R^2$, $N(x,y)=|x|$ vérifie l'homogénéité et l'inégalité triangulaire mais n'est pas une norme : $N(0,1)=0$.`,
    R`Dans $\mathcal C([0,1],\mathbb R)$ muni de $\|\cdot\|_\infty$, la suite $f_n(t)=t^n$ est de norme $1$ mais $\|f_n\|_1=\frac1{n+1}\to0$ : les deux normes ne sont pas équivalentes.`
  ],
  example: R`Pour $x=(3,-4,12)$, $\|x\|_1=19$, $\|x\|_2=13$ et $\|x\|_\infty=12$.`,
  cards: [["Normes usuelles de ℝⁿ", "‖x‖₁ = Σ|xᵢ| ; ‖x‖₂ = √Σxᵢ² ; ‖x‖∞ = max|xᵢ|."], ["Comparaison", "‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ ≤ n‖x‖∞."], ["Fermé par suites", "F fermé ⇔ toute suite convergente de F a sa limite dans F."], ["Compact en dimension finie", "Fermé et borné."], ["Application linéaire continue", "∃C, ‖u(x)‖ ≤ C‖x‖ pour tout x."]],
  auto: [
    [R`Boule ouverte de centre $2$ et de rayon $1$ dans $\mathbb R$ ?`, R`$]1,3[$`],
    [R`$\|(3,4)\|_2$ ?`, R`$5$`],
    [R`$\|(1,-2,3)\|_1$ ?`, R`$6$`],
    [R`$[0,1[$ est-il ouvert ? fermé ?`, R`Ni l'un ni l'autre dans $\mathbb R$`],
    [R`Une partie fermée et bornée de $\mathbb R^n$ est-elle compacte ?`, R`Oui (dimension finie)`],
    [R`Toutes les normes de $\mathbb R^n$ sont-elles équivalentes ?`, R`Oui (dimension finie)`],
    [R`Une suite convergente est-elle bornée ?`, R`Oui`]
  ]
});

fill("spe-normed", R`
I :: m :: Les normes usuelles de ℝ³ :: Pour $x=(3,-4,12)$, calculer $\|x\|_1$, $\|x\|_2$ et $\|x\|_\infty$, puis vérifier que $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le3\|x\|_\infty$. :: Utilisez les trois formules. :: $3^2+4^2+12^2$ est un carré parfait. :: $\|x\|_1=3+4+12=19$. ;; $\|x\|_2=\sqrt{9+16+144}=\sqrt{169}=13$ et $\|x\|_\infty=12$. ;; On vérifie $12\le13\le19\le36=3\times12$ : les inégalités sont satisfaites.
F :: a :: Normes d'un vecteur du plan :: Calculer $\|x\|_1$, $\|x\|_2$ et $\|x\|_\infty$ pour $x=(1,-2)$. :: Prenez les valeurs absolues. :: Pour $\|\cdot\|_2$, utilisez la racine de la somme des carrés. :: $\|x\|_1=|1|+|-2|=3$. ;; $\|x\|_2=\sqrt{1+4}=\sqrt5$. ;; $\|x\|_\infty=\max(1,2)=2$.
F :: a :: Boules unités de ℝ² :: Décrire la boule unité fermée de $\mathbb R^2$ pour chacune des trois normes usuelles et donner son aire. :: Pour $\|\cdot\|_1$, la condition est $|x|+|y|\le1$. :: Pour $\|\cdot\|_\infty$, elle est $\max(|x|,|y|)\le1$. :: $\|\cdot\|_1$ : le losange de sommets $(\pm1,0)$ et $(0,\pm1)$, d'aire $2$. ;; $\|\cdot\|_2$ : le disque unité, d'aire $\pi$. ;; $\|\cdot\|_\infty$ : le carré $[-1,1]^2$, d'aire $4$.
F :: a :: Distances entre deux points :: Calculer les distances associées à $\|\cdot\|_1$, $\|\cdot\|_2$ et $\|\cdot\|_\infty$ entre $x=(1,2,3)$ et $y=(4,6,3)$. :: Calculez $x-y$. :: $x-y=(-3,-4,0)$. :: $d_1(x,y)=3+4+0=7$. ;; $d_2(x,y)=\sqrt{9+16}=5$. ;; $d_\infty(x,y)=\max(3,4,0)=4$.
F :: c :: Boules dans ℝ :: Dans $\mathbb R$ muni de la valeur absolue, décrire $B(2,1)$ et $\overline B(2,1)$. Sont-elles ouvertes ? fermées ? :: Traduisez $|x-2|<1$. :: Puis $|x-2|\le1$. :: $B(2,1)=\{x:|x-2|<1\}=]1,3[$, qui est ouverte. ;; $\overline B(2,1)=[1,3]$, qui est fermée. ;; $B(2,1)$ n'est pas fermée (ses bornes $1$ et $3$ sont des limites qui lui échappent).
F :: a :: Ouvert, fermé, ni l'un ni l'autre :: Dans $\mathbb R$, dire si $]0,1[$, $[0,1]$ et $[0,1[$ sont ouverts, fermés. :: Regardez si les bornes appartiennent à la partie. :: Un ouvert doit contenir une boule autour de chaque point. :: $]0,1[$ est ouvert (non fermé : $\frac1n\to0\notin]0,1[$). ;; $[0,1]$ est fermé (non ouvert : aucune boule autour de $0$ n'y est incluse). ;; $[0,1[$ n'est ni ouvert (à cause de $0$) ni fermé ($1-\frac1n\to1\notin[0,1[$).
F :: a :: Une suite convergente du plan :: Montrer que $u_n=\left(\dfrac1n,\dfrac{(-1)^n}n\right)$ converge vers $(0,0)$ dans $\mathbb R^2$. :: Calculez $\|u_n-(0,0)\|_\infty$. :: Une suite converge si la distance à la limite tend vers $0$. :: $\|u_n\|_\infty=\max\left(\dfrac1n,\dfrac1n\right)=\dfrac1n$. ;; Cette distance tend vers $0$ : $u_n\to(0,0)$ pour $\|\cdot\|_\infty$. ;; Les normes de $\mathbb R^2$ sont équivalentes : la convergence a lieu pour toutes.
F :: a :: Une norme à vérifier :: Montrer que $N(x,y)=\max(|x|,2|y|)$ est une norme sur $\mathbb R^2$. :: Vérifiez séparation, homogénéité et inégalité triangulaire. :: Utilisez $|a+b|\le|a|+|b|$ composante par composante. :: Séparation : $N(x,y)=0$ impose $|x|=0$ et $|y|=0$, donc $(x,y)=0$. Homogénéité : $N(\lambda x,\lambda y)=\max(|\lambda||x|,2|\lambda||y|)=|\lambda|N(x,y)$. ;; Triangulaire : $|x+x'|\le|x|+|x'|\le N(x,y)+N(x',y')$ et $2|y+y'|\le2|y|+2|y'|\le N(x,y)+N(x',y')$. ;; Le maximum des deux est donc majoré par $N(x,y)+N(x',y')$ : c'est une norme.
F :: c :: Une fausse norme :: L'application $N(x,y)=|x|$ est-elle une norme sur $\mathbb R^2$ ? :: Cherchez un vecteur non nul de norme nulle. :: Quelle propriété est violée ? :: $N(0,1)=0$ alors que $(0,1)\neq(0,0)$. ;; La séparation n'est pas vérifiée : $N$ n'est pas une norme (c'est une semi-norme).
I :: d :: Comparaison des normes du plan :: Démontrer que $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le2\|x\|_\infty$ pour tout $x=(x_1,x_2)\in\mathbb R^2$. :: Comparez les carrés. :: Développez $(|x_1|+|x_2|)^2$. :: $\|x\|_\infty^2=\max(x_1^2,x_2^2)\le x_1^2+x_2^2=\|x\|_2^2$. ;; $\|x\|_1^2=x_1^2+x_2^2+2|x_1x_2|\ge\|x\|_2^2$. ;; $|x_1|,|x_2|\le\|x\|_\infty$ donne $\|x\|_1\le2\|x\|_\infty$.
I :: d :: Une boule ouverte est ouverte :: Montrer que $B(a,r)$ est un ouvert d'un espace normé. :: Pour $x\in B(a,r)$, posez $\rho=r-\|x-a\|$. :: Utilisez l'inégalité triangulaire. :: Soit $x\in B(a,r)$ et $\rho=r-\|x-a\|>0$. ;; Si $y\in B(x,\rho)$, alors $\|y-a\|\le\|y-x\|+\|x-a\|<\rho+\|x-a\|=r$. ;; Donc $B(x,\rho)\subset B(a,r)$ : la boule est ouverte.
I :: m :: Intérieur, adhérence et frontière :: Déterminer l'intérieur, l'adhérence et la frontière de $A=]0,1]\cup\{2\}$ dans $\mathbb R$. :: Un point isolé comme $2$ n'est pas intérieur. :: Les points adhérents sont les limites de suites de $A$. :: Intérieur : $\mathring A=]0,1[$ (ni $1$ ni $2$ ne sont intérieurs). ;; Adhérence : $\overline A=[0,1]\cup\{2\}$. ;; Frontière : $\overline A\setminus\mathring A=\{0,1,2\}$.
I :: m :: Un demi-disque fermé :: Montrer, avec des suites, que $A=\{(x,y)\in\mathbb R^2:x^2+y^2\le1,\ y\ge0\}$ est fermé. :: Prenez une suite $(x_n,y_n)$ d'éléments de $A$ qui converge. :: Passez à la limite dans les inégalités larges. :: Soit $(x_n,y_n)\in A$ avec $(x_n,y_n)\to(x,y)$. On a $x_n^2+y_n^2\le1$ et $y_n\ge0$. ;; Les applications $(x,y)\mapsto x^2+y^2$ et $(x,y)\mapsto y$ sont continues : à la limite, $x^2+y^2\le1$ et $y\ge0$. ;; Donc $(x,y)\in A$ : toute limite d'une suite de $A$ est dans $A$, et $A$ est fermé.
I :: a :: Égalité dans la comparaison :: Pour $x=(1,-1,1)\in\mathbb R^3$, calculer les trois normes usuelles. Dans quelle inégalité y a-t-il égalité ? :: Calculez les trois normes. :: Comparez $\|x\|_1$ et $3\|x\|_\infty$. :: $\|x\|_1=3$, $\|x\|_2=\sqrt3$ et $\|x\|_\infty=1$. ;; On a $1\le\sqrt3\le3\le3\times1$ : il y a égalité dans $\|x\|_1\le3\|x\|_\infty$. ;; L'égalité a lieu quand toutes les composantes ont la même valeur absolue.
I :: m :: Une forme linéaire continue :: Montrer que $u(x,y)=2x-3y$ est continue de $(\mathbb R^2,\|\cdot\|_\infty)$ dans $\mathbb R$ et déterminer sa norme. :: Majorez $|2x-3y|$ par un multiple de $\|(x,y)\|_\infty$. :: Cherchez un vecteur où l'égalité est atteinte. :: $|u(x,y)|\le2|x|+3|y|\le5\|(x,y)\|_\infty$ : $u$ est continue, avec $\|u\|\le5$. ;; Pour $(x,y)=(1,-1)$, $\|(x,y)\|_\infty=1$ et $u(1,-1)=5$. ;; Donc $\|u\|=5$.
I :: c :: Compact ou non ? :: Dire si les parties suivantes sont compactes : $[0,1]^2$, $]0,1[$, $\mathbb R$, la sphère unité de $\mathbb R^3$. :: En dimension finie, compact signifie fermé et borné. :: Examinez les deux conditions. :: $[0,1]^2$ est fermé et borné : compact. ;; $]0,1[$ est borné mais pas fermé : non compact. $\mathbb R$ est fermé mais non borné : non compact. ;; La sphère unité de $\mathbb R^3$ est fermée et bornée : compacte.
I :: m :: Distance à un disque :: Calculer la distance du point $P=(3,4)$ au disque fermé $D=\overline B(0,1)$ de $\mathbb R^2$ muni de la norme euclidienne. :: Pour $q\in D$, minorez $\|P-q\|$ avec l'inégalité triangulaire. :: Cherchez un point de $D$ où la borne est atteinte. :: Pour $q\in D$, $\|P-q\|\ge\|P\|-\|q\|\ge5-1=4$. ;; Pour $q=\left(\dfrac35,\dfrac45\right)\in D$, $P-q=\left(\dfrac{12}5,\dfrac{16}5\right)$ de norme $\dfrac{20}5=4$. ;; La distance de $P$ à $D$ vaut $4$ (et elle est atteinte).
I :: m :: Une suite convergente est bornée :: Montrer qu'une suite convergente d'un espace normé est bornée, puis donner une suite non convergente de $\mathbb R$ qui est bornée. :: Utilisez la définition de la limite avec $\varepsilon=1$. :: Pensez à $(-1)^n$. :: Si $u_n\to\ell$, il existe $N$ tel que $\|u_n-\ell\|\le1$ pour $n\ge N$, donc $\|u_n\|\le\|\ell\|+1$. ;; Les $N$ premiers termes sont en nombre fini : $\sup\|u_n\|\le\max(\|u_0\|,\dots,\|u_{N-1}\|,\|\ell\|+1)$. ;; Réciproque fausse : $u_n=(-1)^n$ est bornée sans converger.
A :: d :: Deux normes non équivalentes :: Sur $E=\mathcal C([0,1],\mathbb R)$, on pose $\|f\|_\infty=\sup|f|$ et $\|f\|_1=\int_0^1|f|$. Montrer que ces normes ne sont pas équivalentes. :: Testez $f_n(t)=t^n$. :: Comparez $\|f_n\|_\infty$ et $\|f_n\|_1$. :: $\|f_n\|_\infty=1$ pour tout $n$. ;; $\|f_n\|_1=\int_0^1t^n\,dt=\dfrac1{n+1}\to0$. ;; S'il existait $\alpha>0$ avec $\alpha\|f\|_\infty\le\|f\|_1$, on aurait $\alpha\le\dfrac1{n+1}$ pour tout $n$ : absurde. Les normes ne sont pas équivalentes.
A :: d :: Caractérisation séquentielle des fermés :: Démontrer qu'une partie $F$ d'un espace normé est fermée si et seulement si la limite de toute suite convergente d'éléments de $F$ appartient à $F$. :: Pour le sens direct, raisonnez par l'absurde avec une boule dans le complémentaire. :: Pour la réciproque, construisez une suite avec $B(\ell,1/n)$. :: Sens direct : si $u_n\in F$, $u_n\to\ell\notin F$, le complémentaire étant ouvert, une boule $B(\ell,r)$ évite $F$ ; or $u_n\in B(\ell,r)$ pour $n$ grand : contradiction. ;; Réciproque : si $F$ n'est pas fermée, il existe $\ell\notin F$ tel que chaque $B(\ell,1/n)$ rencontre $F$. ;; On choisit $u_n\in F\cap B(\ell,1/n)$ : $u_n\to\ell\notin F$, ce qui contredit l'hypothèse.
A :: d :: Linéaire et continue équivaut à bornée :: Soit $u:E\to F$ linéaire entre espaces normés. Montrer que $u$ est continue si et seulement s'il existe $C$ tel que $\|u(x)\|\le C\|x\|$ pour tout $x$. :: Une condition suffisante : $u$ lipschitzienne. :: Pour la réciproque, utilisez la continuité en $0$ avec $\varepsilon=1$. :: Si $\|u(x)\|\le C\|x\|$, alors $\|u(x)-u(y)\|\le C\|x-y\|$ : $u$ est lipschitzienne, donc continue. ;; Si $u$ est continue en $0$, il existe $\eta>0$ tel que $\|x\|\le\eta$ entraîne $\|u(x)\|\le1$. ;; Pour $x\neq0$, on pose $x'=\dfrac{\eta x}{\|x\|}$ : $\|u(x')\|\le1$, soit $\|u(x)\|\le\dfrac{\|x\|}\eta$ : $C=\dfrac1\eta$ convient.
A :: m :: Extrema sur un compact :: Déterminer le minimum et le maximum de $f(x,y)=x^2+xy+y^2$ sur le disque unité fermé de $\mathbb R^2$. :: Justifiez d'abord leur existence par la compacité. :: Étudiez la fonction sur le cercle avec $x=\cos\theta$ et $y=\sin\theta$. :: Le disque est fermé borné donc compact, et $f$ est continue : $f$ atteint un minimum et un maximum. ;; À l'intérieur, $\nabla f=(2x+y,x+2y)=0$ n'a que la solution $(0,0)$, où $f=0$. Comme $f\ge0$ (car $f=\frac12\left(x^2+y^2+(x+y)^2\right)$), le minimum vaut $0$. ;; Sur le cercle, $f=1+\cos\theta\sin\theta=1+\dfrac12\sin2\theta\in\left[\dfrac12,\dfrac32\right]$. ;; Le maximum vaut donc $\dfrac32$, atteint en $\left(\dfrac1{\sqrt2},\dfrac1{\sqrt2}\right)$.
A :: d :: Unicité de la limite :: Montrer qu'une suite d'un espace normé a au plus une limite. :: Supposez deux limites $\ell$ et $\ell'$. :: Majorez $\|\ell-\ell'\|$ par l'inégalité triangulaire. :: Si $u_n\to\ell$ et $u_n\to\ell'$, alors $\|\ell-\ell'\|\le\|\ell-u_n\|+\|u_n-\ell'\|$. ;; Le membre de droite tend vers $0$, donc $\|\ell-\ell'\|=0$. ;; Donc $\ell=\ell'$ : la limite, si elle existe, est unique.
A :: s :: Équivalence des normes en dimension 2 :: Soit $N$ une norme sur $\mathbb R^2$. Montrer qu'il existe $\alpha,\beta>0$ tels que $\alpha\|x\|_2\le N(x)\le\beta\|x\|_2$ pour tout $x$. :: Majorez $N(x)$ avec la base canonique. :: Pour la minoration, utilisez la compacité du cercle unité. :: Majoration : $N(x)\le|x_1|N(e_1)+|x_2|N(e_2)\le\|x\|_2\left(N(e_1)+N(e_2)\right)$ : on prend $\beta=N(e_1)+N(e_2)$. ;; Cette majoration montre que $N$ est lipschitzienne pour $\|\cdot\|_2$, donc continue. Le cercle unité $S$ est compact et $N>0$ sur $S$ : $N$ atteint son minimum $\alpha>0$ sur $S$. ;; Pour $x\neq0$, $N(x)=\|x\|_2\,N\left(\dfrac x{\|x\|_2}\right)\ge\alpha\|x\|_2$. ;; Les deux normes sont équivalentes.
`);
})();
