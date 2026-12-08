/* Prépa : équations différentielles (Sup puis Spé) et approfondissement des cours de Spé. */
(() => {
"use strict";
const R = String.raw;
const { course, extend, chain } = window.MathEvoContentKit;

/* ───────── Équations différentielles · L1 et Sup ───────── */
course({
  id: "differential-equations", title: "Équations différentielles", category: "Analyse", level: "L1",
  summary: "Équations linéaires du premier ordre, second ordre à coefficients constants, problème de Cauchy et raccordement (programme de Sup).",
  needs: ["derivative"],
  defs: [
    ["Équation différentielle linéaire du premier ordre", R`Une équation $y'+a(x)y=b(x)$ où $a$ et $b$ sont continues sur un intervalle $I$. Une solution est une fonction dérivable sur $I$ qui la vérifie en tout point.`],
    ["Équation homogène associée", R`L'équation obtenue en remplaçant le second membre par $0$ : $y'+a(x)y=0$.`],
    ["Problème de Cauchy", R`La donnée de l'équation et d'une condition initiale $y(x_0)=y_0$ avec $x_0\in I$ ; pour l'ordre $2$, on impose aussi $y'(x_0)=y_1$.`],
    ["Équation caractéristique", R`Pour $y''+ay'+by=0$ à coefficients constants, l'équation $r^2+ar+b=0$.`]
  ],
  props: [
    R`L'ensemble des solutions de l'équation homogène est un espace vectoriel.`,
    R`Les solutions de l'équation complète sont : une solution particulière plus les solutions homogènes.`,
    R`Principe de superposition : si $y_1$ répond au second membre $b_1$ et $y_2$ à $b_2$, alors $y_1+y_2$ répond à $b_1+b_2$.`,
    R`Une équation normalisée a le coefficient $1$ devant la dérivée d'ordre le plus élevé : il faut normaliser avant d'appliquer les théorèmes.`
  ],
  theorems: [
    ["Premier ordre homogène", R`Soit $A$ une primitive de $a$ sur $I$. Les solutions de $y'+a(x)y=0$ sont les fonctions $x\mapsto\lambda e^{-A(x)}$, $\lambda$ constant.`, [
      ["Fonction auxiliaire", R`Pour $y$ dérivable sur $I$, posons $z=ye^{A}$. Alors $z'=(y'+ay)e^{A}$.`],
      ["Équivalence", R`Comme $e^{A}$ ne s'annule jamais, $y$ est solution si et seulement si $z'=0$ sur $I$.`],
      ["Conclusion", R`$I$ étant un intervalle, $z'=0$ équivaut à $z=\lambda$ constant, soit $y=\lambda e^{-A}$.`]]],
    ["Existence et unicité (ordre 1)", R`Si $a,b$ sont continues sur $I$, pour tout $x_0\in I$ et tout $y_0$, il existe une unique solution sur $I$ de $y'+a(x)y=b(x)$ vérifiant $y(x_0)=y_0$.`, [
      ["Changement d'inconnue", R`Avec $A$ la primitive de $a$ nulle en $x_0$ et $z=ye^{A}$, le problème équivaut à $z'=be^{A}$ et $z(x_0)=y_0$.`],
      ["Résolution", R`La fonction $be^{A}$ est continue : il existe une unique primitive prenant la valeur $y_0$ en $x_0$, à savoir $z(x)=y_0+\int_{x_0}^{x}b(t)e^{A(t)}\,dt$.`],
      ["Conclusion", R`D'où l'existence et l'unicité de $y=ze^{-A}$.`]]],
    ["Second ordre homogène (solutions complexes)", R`Soient $r_1,r_2$ les racines de $r^2+ar+b=0$. Si $r_1\neq r_2$, les solutions de $y''+ay'+by=0$ sont $\lambda e^{r_1x}+\mu e^{r_2x}$ ; si $r_1=r_2=r$, ce sont $(\lambda x+\mu)e^{rx}$.`, [
      ["Abaissement", R`Posons $y=e^{r_1x}z$. Comme $r_1$ est racine, l'équation devient $z''+(2r_1+a)z'=0$.`],
      ["Premier ordre", R`Or $a=-(r_1+r_2)$, donc $z''-(r_2-r_1)z'=0$ : ainsi $z'=Ce^{(r_2-r_1)x}$.`],
      ["Conclusion", R`Si $r_2\neq r_1$, on intègre en une constante plus un multiple de $e^{(r_2-r_1)x}$ ; sinon $z'=C$ et $z=Cx+\mu$.`]]]
  ],
  sections: [
    ["Cadre et vocabulaire", R`On précise toujours l'intervalle de résolution : une même formule peut définir des solutions différentes sur des intervalles disjoints. Une équation est linéaire lorsque $y$ et ses dérivées apparaissent au degré un, sans produit entre elles ; $y'=y^2$ n'est pas linéaire et les théorèmes de ce chapitre ne s'y appliquent pas.`],
    ["Résoudre l'équation homogène", R`On normalise l'équation, on choisit une primitive $A$ de $a$, puis on écrit $y=\lambda e^{-A}$. Attention au signe. La droite vectorielle des solutions montre qu'une solution non nulle ne s'annule jamais : si elle s'annule en un point, elle est identiquement nulle.`],
    ["Trouver une solution particulière", R`Commencer par chercher une solution évidente : constante si les coefficients et le second membre sont constants, polynôme si le second membre est un polynôme, $Ce^{mx}$ pour une exponentielle, combinaison de cosinus et sinus pour un second membre trigonométrique. La superposition permet de traiter une somme terme à terme.`],
    ["Méthode de variation de la constante", R`Quand aucune forme n'est évidente, on cherche $y=\lambda(x)e^{-A(x)}$. En reportant, les termes en $\lambda$ se simplifient et il reste $\lambda'(x)=b(x)e^{A(x)}$. Il suffit alors de primitiver. Si la simplification n'a pas lieu, c'est qu'une erreur s'est glissée dans le calcul.`],
    ["Problème de Cauchy et allure des courbes", R`La condition initiale détermine la constante. Par unicité, deux courbes intégrales distinctes d'une équation linéaire normalisée ne se coupent jamais. Cette propriété permet par exemple de montrer qu'une solution reste d'un côté d'une autre solution connue.`],
    ["Second ordre à coefficients constants", R`On résout l'équation caractéristique. Pour des coefficients réels, si les racines sont $\alpha\pm i\beta$ avec $\beta\neq0$, les solutions réelles sont $e^{\alpha x}(\lambda\cos\beta x+\mu\sin\beta x)$. Deux conditions initiales, sur $y$ et $y'$, sont nécessaires pour fixer les deux constantes.`],
    ["Second membre exponentiel et résonance", R`Pour un second membre $P(x)e^{mx}$ avec $P$ polynôme, on cherche $x^{k}Q(x)e^{mx}$, où $\deg Q=\deg P$ et $k$ vaut $0$, $1$ ou $2$ selon que $m$ n'est pas racine, est racine simple ou racine double de l'équation caractéristique. Oublier ce facteur $x^k$ conduit à un système impossible.`],
    ["Second membre trigonométrique", R`Pour $\cos(\omega x)$ ou $\sin(\omega x)$, on peut passer en complexes : on résout avec $e^{i\omega x}$ puis on prend la partie réelle ou imaginaire, ce qui est licite car les coefficients sont réels. La résonance a lieu quand $i\omega$ est racine caractéristique : l'amplitude croît alors linéairement.`],
    ["Raccordement de solutions", R`Si le coefficient de $y'$ s'annule, on résout séparément sur chaque intervalle, puis on cherche les fonctions qui se raccordent : continuité, dérivabilité au point de jonction et vérification de l'équation en ce point. Selon les cas, il y a aucune, une seule ou une infinité de solutions globales.`],
    ["Modélisation et schéma d'Euler", R`Refroidissement, décroissance radioactive, circuit électrique ou oscillateur se modélisent par ces équations. Quand on ne sait pas résoudre, le schéma d'Euler construit des valeurs approchées par $y_{n+1}=y_n+h\,f(x_n,y_n)$ ; l'erreur diminue quand le pas $h$ diminue.`]
  ],
  methods: [
    R`Ordre 1 : normaliser, résoudre l'homogène, chercher une solution particulière, ajouter, appliquer la condition initiale, vérifier.`,
    R`Ordre 2 : équation caractéristique, forme de la solution particulière avec le bon facteur $x^k$, puis les deux conditions initiales.`,
    R`Reconnaître une dérivée de produit, par exemple $xy'+y=(xy)'$, évite tout calcul.`
  ],
  errors: [R`Appliquer la formule avant d'avoir divisé par le coefficient de $y'$.`, R`Oublier la résonance.`, R`Imposer la condition initiale à la seule partie homogène.`],
  counter: [
    R`L'équation $xy'-2y=0$ admet sur $\mathbb R$ un espace de solutions de dimension $2$ : le théorème d'unicité exige une équation normalisée.`,
    R`$y'=y^2$ avec $y(0)=1$ a pour solution $1/(1-x)$, qui n'est pas définie sur $\mathbb R$ entier.`
  ],
  example: R`Résoudre $y'+y=x$. Homogène : $\lambda e^{-x}$. Particulière : $x-1$. Solutions : $y=x-1+\lambda e^{-x}$.`,
  cards: [["Solutions de y' + a(x)y = 0", "λ·exp(−A(x)) avec A primitive de a."], ["Résonance au second ordre", "Multiplier par x (racine simple) ou x² (racine double)."], ["Racines α ± iβ", "exp(αx)(λ cos βx + μ sin βx)"]]
});

chain("differential-equations", [
  ["I", "syn", "Variation de la constante, de bout en bout", R`Résoudre sur $\mathbb R$ : $y'+2xy=2xe^{-x^2}$ avec $y(0)=1$.`, "Résolvez d'abord l'homogène.", "Cherchez y = λ(x) e^{−x²}.", [
    R`**Homogène.** Une primitive de $2x$ est $x^2$ : $y_h=\lambda e^{-x^2}$.`,
    R`**Variation de la constante.** Avec $y=\lambda(x)e^{-x^2}$, on obtient $\lambda'(x)e^{-x^2}=2xe^{-x^2}$, donc $\lambda'=2x$ et $\lambda=x^2+C$.`,
    R`**Condition initiale.** $y=(x^2+C)e^{-x^2}$ et $y(0)=C=1$.`,
    R`**Conclusion.** $y(x)=(1+x^2)e^{-x^2}$.`], R`Dériver : $y'=2xe^{-x^2}-2xy$.`],
  "m4-83", "m4-85", "x-differential-equations-5",
  ["F", "comp", "Vérifier qu'une fonction est solution", R`Montrer que $y(x)=xe^{x}$ est solution de $y'-y=e^{x}$, puis donner toutes les solutions.`, "Dérivez le produit.", "Ajoutez les solutions homogènes.", [R`$y'=(1+x)e^x$, donc $y'-y=e^x$.`, R`Les solutions sont $y=(x+\lambda)e^{x}$.`]],
  ["F", "app", "Solution particulière constante", R`Résoudre $y'+3y=6$ sur $\mathbb R$.`, "Cherchez une constante.", "Ajoutez λe^{−3x}.", [R`La constante $2$ est solution.`, R`$y=2+\lambda e^{-3x}$.`]],
  ["F", "app", "Coefficient variable simple", R`Résoudre $y'-\dfrac{y}{x}=0$ sur $]0,+\infty[$.`, "Une primitive de −1/x est −ln x.", "y = λ e^{−A}.", [R`$A(x)=-\ln x$.`, R`$y=\lambda e^{\ln x}=\lambda x$.`]],
  ["F", "app", "Premier contact avec l'ordre 2", R`Résoudre $y''-5y'+6y=0$.`, "Équation caractéristique.", "Deux racines réelles.", [R`$r^2-5r+6=0$ a pour racines $2$ et $3$.`, R`$y=\lambda e^{2x}+\mu e^{3x}$.`]],
  "m4-84", "x-differential-equations-6",
  ["I", "app", "Second membre polynomial", R`Résoudre $y'+y=x$ avec $y(0)=0$.`, "Cherchez une solution affine.", "Appliquez la condition à la solution complète.", [R`$y_p=ax+b$ donne $a+ax+b=x$, donc $a=1$, $b=-1$.`, R`$y=x-1+\lambda e^{-x}$ et $y(0)=0$ donne $\lambda=1$.`, R`$y=x-1+e^{-x}$.`]],
  ["I", "meth", "Second membre trigonométrique", R`Résoudre $y'+y=\cos x$.`, "Cherchez a cos x + b sin x.", "Identifiez les coefficients.", [R`$y_p=a\cos x+b\sin x$ donne $a+b=1$ et $b-a=0$.`, R`$a=b=\tfrac12$ : $y=\dfrac{\cos x+\sin x}{2}+\lambda e^{-x}$.`]],
  ["I", "meth", "Reconnaître une dérivée de produit", R`Résoudre $xy'+y=\cos x$ sur $]0,+\infty[$.`, "Le premier membre est la dérivée de xy.", "Primitivez puis divisez.", [R`L'équation s'écrit $(xy)'=\cos x$.`, R`$y=\dfrac{\sin x+C}{x}$.`]],
  ["I", "meth", "Équation à normaliser", R`Résoudre $(1+x^2)y'+2xy=1$ sur $\mathbb R$.`, "Dérivez (1+x²)y.", "Aucune division dangereuse : 1+x² > 0.", [R`Le premier membre est $\big((1+x^2)y\big)'$.`, R`$(1+x^2)y=x+C$, donc $y=\dfrac{x+C}{1+x^2}$.`]],
  ["I", "app", "Superposition", R`Résoudre $y'-y=e^{2x}+1$.`, "Traitez chaque terme séparément.", "e^{2x} et −1 conviennent.", [R`Pour $e^{2x}$ : $y_1=e^{2x}$. Pour $1$ : $y_2=-1$.`, R`$y=e^{2x}-1+\lambda e^{x}$.`]],
  ["I", "app", "Racines complexes", R`Résoudre $y''+4y=0$ avec $y(0)=1$ et $y'(0)=2$.`, "Les racines sont ±2i.", "Deux conditions pour deux constantes.", [R`$y=\lambda\cos2x+\mu\sin2x$.`, R`$y(0)=\lambda=1$ et $y'(0)=2\mu=2$.`, R`$y=\cos2x+\sin2x$.`]],
  ["I", "piege", "Racine double", R`Résoudre $y''-2y'+y=0$ avec $y(0)=0$ et $y'(0)=1$.`, "Le discriminant est nul.", "Il faut (λx+μ)e^x.", [R`Racine double $1$ : $y=(\lambda x+\mu)e^{x}$.`, R`$y(0)=\mu=0$ puis $y'(0)=\lambda=1$ : $y=xe^{x}$.`], R`Écrire $\lambda e^x+\mu e^x$ ne donnerait qu'une seule constante.`],
  ["I", "app", "Oscillations amorties", R`Résoudre $y''+2y'+5y=0$ et décrire le comportement en $+\infty$.`, "Le discriminant vaut −16.", "Les racines sont −1 ± 2i.", [R`$y=e^{-x}(\lambda\cos2x+\mu\sin2x)$.`, R`La parenthèse est bornée et $e^{-x}\to0$ : toute solution tend vers $0$ en oscillant.`]],
  ["A", "meth", "Résonance sur une racine simple", R`Résoudre $y''-3y'+2y=e^{x}$.`, "1 est racine caractéristique.", "Cherchez a x e^x.", [R`Racines $1$ et $2$.`, R`Avec $y_p=axe^x$ : $y_p''-3y_p'+2y_p=-ae^x$, donc $a=-1$.`, R`$y=\lambda e^{x}+\mu e^{2x}-xe^{x}$.`]],
  ["A", "meth", "Résonance trigonométrique", R`Résoudre $y''+y=\cos x$ avec $y(0)=y'(0)=0$.`, "i est racine caractéristique.", "Testez (x/2) sin x.", [R`$y_p=\dfrac x2\sin x$ vérifie $y_p''+y_p=\cos x$.`, R`$y=\lambda\cos x+\mu\sin x+\dfrac x2\sin x$ ; les conditions donnent $\lambda=\mu=0$.`, R`$y=\dfrac x2\sin x$ : l'amplitude croît sans borne.`]],
  ["A", "syn", "Raccordement en un point singulier", R`Déterminer les solutions sur $\mathbb R$ de $xy'-2y=0$.`, "Résolvez sur chaque demi-droite.", "Étudiez la dérivabilité en 0.", [R`Sur $]0,+\infty[$ : $y=Ax^2$ ; sur $]-\infty,0[$ : $y=Bx^2$.`, R`En $0$, on a $y(0)=0$ et la dérivée existe et vaut $0$ quels que soient $A,B$ ; l'équation est vérifiée en $0$.`, R`Les solutions sont les fonctions égales à $Ax^2$ pour $x\ge0$ et $Bx^2$ pour $x<0$ : espace de dimension $2$.`]],
  "adv-edo-second-membre",
  ["A", "piege", "Quand la linéarité fait défaut", R`1) Vérifier que $y=\dfrac1{1-x}$ est solution de $y'=y^2$ sur $]-\infty,1[$. 2) Le double de cette solution est-il solution ?`, "Calculez les deux membres.", "L'équation n'est pas linéaire.", [R`$y'=\dfrac1{(1-x)^2}=y^2$.`, R`$(2y)'=2y^2$ tandis que $(2y)^2=4y^2$ : $2y$ n'est pas solution.`, R`L'ensemble des solutions n'est pas un espace vectoriel, et la solution n'est pas définie sur $\mathbb R$ entier.`]],
  ["A", "syn", "Loi de refroidissement", R`La température vérifie $T'=-k(T-20)$ avec $T(0)=90$ et $T(10)=55$ (temps en minutes). Déterminer $k$, puis l'instant où $T=37{,}5$.`, "Résolvez avec la solution constante 20.", "Utilisez T(10) pour trouver k.", [R`$T(t)=20+70e^{-kt}$.`, R`$35=70e^{-10k}$ donne $k=\dfrac{\ln2}{10}$.`, R`$17{,}5=70e^{-kt}$ donne $e^{-kt}=\tfrac14$, soit $t=20$ minutes.`]]
]);

/* ───────── Systèmes différentiels et équations linéaires · Spé ───────── */
course({
  id: "spe-differential", title: "Systèmes différentiels linéaires", category: "Analyse", level: "Spé",
  summary: "Systèmes X' = AX + B, exponentielle de matrice, wronskien, variation des constantes et solutions développables en série entière.",
  needs: ["differential-equations", "eigenvalues"],
  defs: [
    ["Système différentiel linéaire", R`$X'(t)=A(t)X(t)+B(t)$, où $A$ et $B$ sont continues sur un intervalle $I$, à valeurs dans $\mathcal M_n(\mathbb K)$ et $\mathbb K^n$.`],
    ["Exponentielle de matrice", R`$e^{A}=\sum_{k\ge0}\dfrac{A^k}{k!}$, série qui converge absolument pour toute matrice carrée.`],
    ["Système fondamental", R`Une base de l'espace des solutions du système homogène.`],
    ["Wronskien", R`Le déterminant formé par $n$ solutions ; pour une équation scalaire d'ordre $2$, $W=y_1y_2'-y_1'y_2$.`]
  ],
  props: [
    R`L'espace des solutions du système homogène est de dimension $n$.`,
    R`Si $A$ et $B$ commutent, alors $e^{A+B}=e^{A}e^{B}$.`,
    R`Si $A=PDP^{-1}$, alors $e^{tA}=Pe^{tD}P^{-1}$.`,
    R`Une équation scalaire d'ordre $n$ se ramène à un système d'ordre $1$ en posant $X=(y,y',\dots,y^{(n-1)})$.`
  ],
  theorems: [
    ["Cauchy-Lipschitz linéaire", R`Pour $A,B$ continues sur $I$, $t_0\in I$ et $X_0\in\mathbb K^n$, il existe une unique solution sur $I$ de $X'=AX+B$ telle que $X(t_0)=X_0$.`, [
      ["Forme intégrale", R`Le problème équivaut à $X(t)=X_0+\int_{t_0}^{t}\big(A(s)X(s)+B(s)\big)\,ds$ pour $X$ continue.`],
      ["Idée de preuve", R`Les approximations successives de Picard convergent uniformément sur tout segment de $I$ (résultat admis en détail au programme), et une majoration répétée de l'écart entre deux solutions montre qu'il est nul.`]]],
    ["Système à coefficients constants", R`La solution de $X'=AX$ avec $X(0)=X_0$ est $X(t)=e^{tA}X_0$.`, [
      ["Solution", R`La série $t\mapsto e^{tA}$ se dérive terme à terme et $\dfrac{d}{dt}e^{tA}=Ae^{tA}$ : $e^{tA}X_0$ convient.`],
      ["Unicité", R`Si $X$ est solution, $Y(t)=e^{-tA}X(t)$ a une dérivée nulle, car $A$ commute avec $e^{-tA}$. Donc $Y=X_0$.`]]],
    ["Wronskien d'ordre 2", R`Pour $y''+a(x)y'+b(x)y=0$, le wronskien de deux solutions vérifie $W'=-a(x)W$.`, [
      ["Dérivation", R`$W'=y_1y_2''-y_1''y_2$, les termes en $y_1'y_2'$ s'annulant.`],
      ["Substitution", R`En remplaçant $y''$ par $-ay'-by$, les termes en $b$ s'éliminent et il reste $W'=-aW$.`]]]
  ],
  sections: [
    ["Ce que change la Spé", R`En Sup, on résout des équations scalaires à coefficients simples. En Spé, on travaille avec des systèmes, on étudie la structure de l'espace des solutions et l'on exploite l'algèbre linéaire : réduction, exponentielle de matrice, dimension. Les méthodes explicites ne suffisent plus toujours ; les raisonnements qualitatifs prennent de l'importance.`],
    ["Structure des solutions", R`Pour le système homogène, l'application $X\mapsto X(t_0)$ est un isomorphisme de l'espace des solutions sur $\mathbb K^n$ : sa dimension vaut donc $n$. Les solutions du système complet forment un sous-espace affine : une solution particulière plus les solutions homogènes.`],
    ["Résoudre par réduction", R`Si $A$ est diagonalisable avec des vecteurs propres $V_i$ associés à $\lambda_i$, les fonctions $t\mapsto e^{\lambda_it}V_i$ forment un système fondamental. Si $A$ est seulement trigonalisable, on résout le système triangulaire de bas en haut. Pour une matrice réelle à valeurs propres complexes, on prend parties réelle et imaginaire.`],
    ["Calculer une exponentielle de matrice", R`Trois cas pratiques : matrice diagonalisable ; matrice $\lambda I+N$ avec $N$ nilpotente, où la série de $e^{tN}$ est une somme finie ; polynôme annulateur permettant d'exprimer les puissances de $A$. On vérifie toujours que la matrice obtenue vaut $I$ en $t=0$.`],
    ["Équations scalaires à coefficients variables", R`Pour $y''+a(x)y'+b(x)y=0$, il n'existe pas de formule générale. Si l'on connaît une solution $y_1$ qui ne s'annule pas, on obtient une seconde solution en posant $y=y_1z$, ce qui ramène à une équation d'ordre $1$ en $z'$. Les équations d'Euler se traitent avec $y=x^r$.`],
    ["Variation des constantes à l'ordre 2", R`Connaissant un système fondamental $(y_1,y_2)$, on cherche $y=\lambda y_1+\mu y_2$ avec la condition $\lambda'y_1+\mu'y_2=0$. L'équation donne alors $\lambda'y_1'+\mu'y_2'=f$. Ce système linéaire a pour déterminant le wronskien, qui ne s'annule pas.`],
    ["Solutions en série entière", R`On suppose $y=\sum a_nx^n$ de rayon strictement positif, on reporte, puis l'unicité du développement fournit une relation de récurrence sur les $a_n$. Il faut vérifier ensuite que le rayon est non nul, sans quoi le calcul reste formel.`],
    ["Étude qualitative et stabilité", R`Pour $X'=AX$, toutes les solutions tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres complexes de $A$ ont une partie réelle strictement négative. Une valeur propre de partie réelle positive suffit à produire des solutions non bornées.`]
  ],
  methods: [R`Réduire $A$, écrire le système fondamental, puis ajuster les constantes à la condition initiale.`, R`Pour un système non homogène, poser $X=PY$ pour découpler, ou chercher un équilibre constant.`],
  errors: [R`Écrire $e^{A+B}=e^Ae^B$ sans vérifier que $A$ et $B$ commutent.`, R`Oublier de normaliser l'équation avant d'utiliser le wronskien.`],
  counter: [R`Pour $A$ de lignes $(0,1),(0,0)$ et $B$ de lignes $(0,0),(1,0)$, $e^{A+B}$ est différente de $e^Ae^B$.`],
  example: R`Pour $x'=y$, $y'=x$ : les valeurs propres sont $\pm1$ et $x=\lambda e^{t}+\mu e^{-t}$, $y=\lambda e^{t}-\mu e^{-t}$.`,
  cards: [["Dimension des solutions de X' = AX", "n (taille de la matrice)."], ["Solution de X' = AX, X(0) = X0", "exp(tA)·X0"], ["Wronskien de y'' + a y' + b y = 0", "W' = −a·W"]]
});

chain("spe-differential", [
  ["I", "syn", "Système diagonalisable avec condition initiale", R`Résoudre $x'=x+2y$, $y'=2x+y$ avec $x(0)=2$ et $y(0)=0$.`, "Diagonalisez la matrice.", "Valeurs propres 3 et −1.", [
    R`**Réduction.** La matrice a pour valeurs propres $3$, de vecteur $(1,1)$, et $-1$, de vecteur $(1,-1)$.`,
    R`**Solutions.** $X=\alpha e^{3t}(1,1)+\beta e^{-t}(1,-1)$.`,
    R`**Condition initiale.** $\alpha+\beta=2$ et $\alpha-\beta=0$ : $\alpha=\beta=1$.`,
    R`**Conclusion.** $x=e^{3t}+e^{-t}$ et $y=e^{3t}-e^{-t}$.`], R`$x'=3e^{3t}-e^{-t}=x+2y$.`],
  ["F", "app", "Système découplé", R`Résoudre $x'=2x$, $y'=-y$ et donner les solutions qui tendent vers $0$ en $+\infty$.`, "Chaque équation est indépendante.", "e^{2t} diverge.", [R`$x=\alpha e^{2t}$, $y=\beta e^{-t}$.`, R`La limite est nulle si et seulement si $\alpha=0$.`]],
  ["F", "meth", "Passer de l'ordre 2 à un système", R`Écrire $y''+3y'+2y=0$ sous la forme $X'=AX$ et donner les valeurs propres de $A$.`, "Posez X = (y, y').", "Reconnaissez l'équation caractéristique.", [R`$A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$.`, R`$\chi_A=X^2+3X+2$ : valeurs propres $-1$ et $-2$.`]],
  ["F", "app", "Calcul d'un wronskien", R`Calculer le wronskien de $e^{x}$ et $e^{2x}$. Sont-elles indépendantes ?`, "W = y1 y2' − y1' y2.", "Il ne s'annule jamais.", [R`$W=e^x\cdot2e^{2x}-e^x\cdot e^{2x}=e^{3x}$.`, R`$W\neq0$ : la famille est libre.`]],
  ["F", "app", "Exponentielle d'une matrice diagonale", R`Calculer $e^{tD}$ pour $D=\operatorname{diag}(1,2)$.`, "Les puissances de D sont diagonales.", "Sommez coefficient par coefficient.", [R`$D^k=\operatorname{diag}(1,2^k)$.`, R`$e^{tD}=\operatorname{diag}(e^{t},e^{2t})$.`]],
  ["F", "app", "Matrice nilpotente", R`Calculer $e^{tN}$ pour $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.`, "N² = 0.", "La série s'arrête.", [R`$N^2=0$.`, R`$e^{tN}=I+tN=\begin{pmatrix}1&t\\0&1\end{pmatrix}$.`]],
  ["F", "app", "Équilibre d'un système", R`Trouver la solution constante de $x'=-x+1$, $y'=-2y+4$, puis la limite de toute solution.`, "Annulez les dérivées.", "Étudiez l'écart à l'équilibre.", [R`Équilibre : $(1,2)$.`, R`L'écart vérifie un système homogène de valeurs propres $-1,-2$, donc tend vers $0$ : toute solution tend vers $(1,2)$.`]],
  ["F", "comp", "Deux solutions peuvent-elles se croiser ?", R`Soient $X_1,X_2$ solutions de $X'=AX$ avec $X_1(0)\neq X_2(0)$. Peut-on avoir $X_1(t_0)=X_2(t_0)$ ?`, "Pensez à l'unicité.", "Prenez t0 comme instant initial.", [R`Si $X_1(t_0)=X_2(t_0)$, les deux fonctions résolvent le même problème de Cauchy en $t_0$.`, R`Par unicité elles sont égales partout, donc en $0$ : contradiction. La réponse est non.`]],
  ["I", "meth", "Matrice non diagonalisable", R`Calculer $e^{tA}$ pour $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.`, "Écrivez A = 2I + N.", "Les deux termes commutent.", [R`$A=2I+N$ avec $N^2=0$ et $2IN=N2I$.`, R`$e^{tA}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$.`]],
  ["I", "syn", "Une rotation", R`Calculer $e^{tA}$ pour $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.`, "A² = −I.", "Séparez puissances paires et impaires.", [R`$A^2=-I$, donc $A^{2k}=(-1)^kI$ et $A^{2k+1}=(-1)^kA$.`, R`$e^{tA}=\cos t\,I+\sin t\,A=\begin{pmatrix}\cos t&-\sin t\\\sin t&\cos t\end{pmatrix}$.`]],
  ["I", "app", "Système triangulaire", R`Résoudre $x'=x+y$, $y'=2y$ avec $x(0)=0$, $y(0)=1$.`, "Commencez par y.", "Puis une équation d'ordre 1 en x.", [R`$y=e^{2t}$.`, R`$x'-x=e^{2t}$ donne $x=e^{2t}+Ce^{t}$ avec $C=-1$.`, R`$x=e^{2t}-e^{t}$, $y=e^{2t}$.`]],
  ["I", "meth", "Équation d'Euler", R`Résoudre $x^2y''-2y=0$ sur $]0,+\infty[$.`, "Cherchez y = x^r.", "Deux valeurs de r.", [R`$x^r$ est solution si $r(r-1)-2=0$, soit $r=2$ ou $r=-1$.`, R`Les deux fonctions sont libres : $y=\lambda x^2+\dfrac{\mu}{x}$.`]],
  ["I", "piege", "Euler à racine double", R`Résoudre $x^2y''-xy'+y=0$ sur $]0,+\infty[$.`, "L'équation en r a une racine double.", "La seconde solution contient un logarithme.", [R`$r(r-1)-r+1=(r-1)^2=0$.`, R`$y_1=x$ ; avec $y=xz$ on obtient $(xz')'=0$, donc $z=\mu\ln x+\lambda$.`, R`$y=x(\lambda+\mu\ln x)$.`]],
  ["I", "syn", "Deux solutions polynomiales ou exponentielles", R`Résoudre $xy''-(x+1)y'+y=0$ sur $]0,+\infty[$.`, "Testez e^x.", "Testez un polynôme de degré 1.", [R`$e^x$ convient, ainsi que $x+1$.`, R`Elles sont libres et l'espace des solutions est de dimension $2$ : $y=\lambda e^{x}+\mu(x+1)$.`]],
  ["I", "comp", "Stabilité sans calculer les solutions", R`Les solutions de $X'=AX$, avec $A=\begin{pmatrix}-1&5\\0&-3\end{pmatrix}$, tendent-elles toutes vers $0$ ?`, "Lisez les valeurs propres.", "La matrice est triangulaire.", [R`Les valeurs propres sont $-1$ et $-3$.`, R`Elles ont des parties réelles strictement négatives : toutes les solutions tendent vers $0$.`]],
  ["I", "dem", "Le wronskien ne s'annule jamais", R`Soient $y_1,y_2$ solutions de $y''+a(x)y'+b(x)y=0$ avec $W(x_0)\neq0$. Montrer que $W$ ne s'annule pas sur $I$.`, "Utilisez W' = −aW.", "Résolvez cette équation d'ordre 1.", [R`$W'=-aW$.`, R`Donc $W(x)=W(x_0)\exp\left(-\int_{x_0}^{x}a\right)$.`, R`L'exponentielle ne s'annule pas : $W(x)\neq0$ sur tout $I$.`]],
  ["A", "syn", "Solution en série entière", R`Déterminer la solution développable en série entière de $y''-xy'-y=0$ avec $y(0)=1$, $y'(0)=0$.`, "Cherchez une récurrence entre a_{n+2} et a_n.", "Reconnaissez une exponentielle.", [R`En identifiant les coefficients : $(n+2)a_{n+2}=a_n$.`, R`$a_{2p+1}=0$ et $a_{2p}=\dfrac1{2^pp!}$.`, R`Le rayon est infini et $y=e^{x^2/2}$.`], R`$y''=(1+x^2)y$ et $xy'+y=(x^2+1)y$.`],
  ["A", "meth", "Variation des constantes", R`Résoudre $y''+y=\dfrac1{\cos x}$ sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$.`, "Système fondamental : cos et sin.", "λ' = −tan x, μ' = 1.", [R`Les conditions $\lambda'\cos x+\mu'\sin x=0$ et $-\lambda'\sin x+\mu'\cos x=1/\cos x$ donnent $\lambda'=-\tan x$ et $\mu'=1$.`, R`$\lambda=\ln(\cos x)$ et $\mu=x$.`, R`$y=\alpha\cos x+\beta\sin x+\cos x\ln(\cos x)+x\sin x$.`]],
  ["A", "syn", "Valeurs propres complexes", R`Résoudre $x'=x-2y$, $y'=2x+y$ avec $X(0)=(1,0)$.`, "Posez z = x + iy.", "Une seule équation complexe.", [R`$z'=x'+iy'=(1+2i)z$.`, R`$z=e^{(1+2i)t}$.`, R`$x=e^{t}\cos2t$ et $y=e^{t}\sin2t$.`]],
  ["A", "dem", "Déterminant d'une exponentielle", R`Démontrer que $\det(e^{A})=e^{\operatorname{tr}A}$ pour $A\in\mathcal M_n(\mathbb C)$.`, "Trigonalisez A.", "La diagonale de e^T se lit facilement.", [R`$A=PTP^{-1}$ avec $T$ triangulaire de diagonale $\lambda_1,\dots,\lambda_n$.`, R`$e^{A}=Pe^{T}P^{-1}$ et $e^{T}$ est triangulaire de diagonale $e^{\lambda_1},\dots,e^{\lambda_n}$.`, R`$\det e^{A}=e^{\lambda_1+\dots+\lambda_n}=e^{\operatorname{tr}A}$.`]],
  ["A", "dem", "Norme conservée", R`Soit $A$ antisymétrique réelle et $X$ solution de $X'=AX$. Montrer que $\|X(t)\|$ est constante.`, "Dérivez le carré de la norme.", "Utilisez la transposée.", [R`$\dfrac{d}{dt}\|X\|^2=2\langle X,AX\rangle$.`, R`Comme $A^{\top}=-A$ : $\langle X,AX\rangle=\langle A^{\top}X,X\rangle=-\langle AX,X\rangle$, donc ce nombre est nul.`, R`$\|X\|^2$ est constante.`]]
]);

/* ───────── Approfondissement des cours de Spé existants ───────── */
extend("spe-reduction", {
  sections: [
    ["Lemme de décomposition des noyaux", R`Si $P_1,\dots,P_k$ sont deux à deux premiers entre eux et $P$ leur produit, alors $\ker P(u)$ est la somme directe des $\ker P_i(u)$. C'est l'outil qui relie polynômes annulateurs et décomposition de l'espace en sous-espaces stables.`],
    ["Trigonalisation et nilpotents", R`Un endomorphisme est trigonalisable exactement lorsque son polynôme caractéristique est scindé, ce qui est toujours le cas sur $\mathbb C$. La décomposition en sous-espaces caractéristiques écrit alors $u$ sur chacun comme une homothétie plus un nilpotent.`],
    ["Applications : puissances et récurrences", R`Pour calculer $A^n$, on diagonalise, ou l'on effectue la division euclidienne de $X^n$ par un polynôme annulateur. Les suites récurrentes linéaires se traitent avec la matrice compagnon.`]
  ],
  theorems: [["Critère de diagonalisabilité", R`$u$ est diagonalisable si et seulement s'il annule un polynôme scindé à racines simples.`, [
    ["Sens direct", R`Si $u$ est diagonalisable de valeurs propres distinctes $\lambda_i$, le polynôme $\prod(X-\lambda_i)$ annule $u$ sur chaque vecteur propre, donc partout.`],
    ["Réciproque", R`Si $P=\prod(X-\lambda_i)$ à racines distinctes annule $u$, le lemme des noyaux donne $E=\ker P(u)=\bigoplus\ker(u-\lambda_i\mathrm{Id})$ : il existe une base de vecteurs propres.`]]]],
  methods: [R`Pour montrer qu'un endomorphisme est diagonalisable, chercher d'abord un polynôme annulateur évident avant tout calcul de déterminant.`]
});
extend("spe-symmetric", {
  sections: [
    ["Adjoint et caractérisation", R`Dans un espace euclidien, l'adjoint $u^*$ vérifie $\langle u(x),y\rangle=\langle x,u^*(y)\rangle$ ; sa matrice en base orthonormée est la transposée. Les endomorphismes symétriques sont ceux égaux à leur adjoint, les isométries ceux dont l'adjoint est l'inverse.`],
    ["Matrices positives", R`Une matrice symétrique réelle est positive si $X^{\top}AX\ge0$ pour tout $X$, ce qui équivaut à des valeurs propres positives. Elle est définie positive lorsque l'inégalité est stricte pour $X\neq0$.`],
    ["Quotient de Rayleigh", R`Pour $u$ symétrique de plus petite et plus grande valeurs propres $m$ et $M$, on a $m\|x\|^2\le\langle u(x),x\rangle\le M\|x\|^2$. Cette inégalité résout beaucoup de problèmes d'extremum.`]
  ],
  theorems: [["Théorème spectral", R`Tout endomorphisme symétrique d'un espace euclidien non nul admet une base orthonormée de vecteurs propres.`, [
    ["Valeur propre réelle", R`La matrice symétrique réelle a une valeur propre complexe $\lambda$ ; le calcul de $\overline X^{\top}AX$ montre que $\lambda$ est réelle.`],
    ["Stabilité de l'orthogonal", R`Si $x$ est un vecteur propre, l'orthogonal de la droite engendrée par $x$ est stable par $u$, et la restriction reste symétrique.`],
    ["Récurrence", R`On conclut par récurrence sur la dimension.`]]]]
});
extend("spe-groups", {
  sections: [
    ["Groupes cycliques", R`Un groupe est monogène s'il est engendré par un élément ; fini et monogène, il est cyclique. Tout groupe cyclique d'ordre $n$ est isomorphe à $\mathbb Z/n\mathbb Z$, et un groupe monogène infini à $\mathbb Z$.`],
    ["Ordre d'un élément et théorème de Lagrange", R`Dans un groupe fini, l'ordre d'un élément divise le cardinal du groupe. Cela limite fortement les possibilités : dans un groupe de cardinal premier, tout élément différent du neutre est générateur.`],
    ["Anneaux et corps", R`L'anneau $\mathbb Z/n\mathbb Z$ est un corps si et seulement si $n$ est premier. Ses inversibles sont les classes des entiers premiers avec $n$, au nombre de $\varphi(n)$.`]
  ],
  theorems: [["Sous-groupes de Z", R`Les sous-groupes de $(\mathbb Z,+)$ sont les ensembles $n\mathbb Z$ avec $n\in\mathbb N$.`, [
    ["Cas non nul", R`Soit $H\neq\{0\}$ un sous-groupe et $n$ son plus petit élément strictement positif. On a $n\mathbb Z\subset H$.`],
    ["Division euclidienne", R`Pour $h\in H$, $h=nq+r$ avec $0\le r<n$. Alors $r=h-nq\in H$, donc $r=0$ par minimalité.`]]]]
});
extend("spe-function-series", {
  sections: [
    ["Intervertir limite et intégrale", R`Si des fonctions continues convergent uniformément sur un segment, la limite des intégrales est l'intégrale de la limite. Sur un intervalle quelconque, on utilise le théorème de convergence dominée, qui demande une domination par une fonction intégrable indépendante de $n$.`],
    ["Dériver la limite", R`Il suffit que les $f_n$ soient de classe $C^1$, qu'elles convergent simplement et que les dérivées convergent uniformément sur tout segment. La convergence uniforme des seules $f_n$ ne permet pas de dériver.`],
    ["Plan d'étude d'une série de fonctions", R`Domaine de convergence simple, convergence normale sur des segments, continuité, dérivabilité, puis limites aux bornes par la double limite. Chaque résultat doit citer le mode de convergence utilisé.`]
  ],
  theorems: [["La convergence normale entraîne la convergence uniforme", R`Si $\sum\sup_I|f_n|$ converge, alors la série $\sum f_n$ converge uniformément sur $I$.`, [
    ["Convergence en chaque point", R`Pour chaque $x$, $|f_n(x)|\le\sup_I|f_n|$ : la série converge absolument.`],
    ["Contrôle du reste", R`Le reste vérifie $|R_N(x)|\le\sum_{n>N}\sup_I|f_n|$, majorant indépendant de $x$ qui tend vers $0$.`]]]],
  counter: [R`$f_n(x)=\sqrt{x^2+1/n}$ converge uniformément vers $|x|$, qui n'est pas dérivable en $0$.`]
});
extend("spe-power-series", {
  sections: [
    ["Opérations sur les séries entières", R`La somme a un rayon au moins égal au plus petit des deux rayons ; le produit de Cauchy converge sur le plus petit des deux disques. On intègre et l'on dérive terme à terme sans changer le rayon.`],
    ["Fonctions développables", R`Être de classe $C^\infty$ ne suffit pas : il faut que le reste de Taylor tende vers $0$. En pratique, on part des développements usuels ou d'une équation différentielle vérifiée par la fonction.`],
    ["Applications au calcul de sommes", R`En reconnaissant une dérivée ou une primitive d'une série géométrique, on calcule des sommes comme $\sum nx^n$ ou $\sum x^n/n$, puis des valeurs numériques en choisissant $x$.`]
  ],
  theorems: [["Dérivation de la série géométrique", R`Pour $|x|<1$ : $\sum_{n\ge1}nx^{n-1}=\dfrac1{(1-x)^2}$.`, [
    ["Série géométrique", R`Sur $]-1,1[$, $\sum_{n\ge0}x^n=\dfrac1{1-x}$.`],
    ["Dérivation", R`La somme d'une série entière se dérive terme à terme sur son intervalle ouvert de convergence : on obtient l'égalité annoncée.`]]]]
});
extend("spe-integrals", {
  sections: [
    ["Absolue convergence et semi-convergence", R`Une intégrale absolument convergente est convergente. La réciproque est fausse : $\int_0^{+\infty}\dfrac{\sin t}{t}\,dt$ converge sans converger absolument. On le montre par une intégration par parties.`],
    ["Intégration des relations de comparaison", R`Pour des fonctions positives équivalentes, les intégrales sont de même nature. En cas de convergence, les restes sont équivalents ; en cas de divergence, les intégrales partielles le sont.`],
    ["Continuité et dérivation sous le signe intégral", R`Pour $F(x)=\int_I f(x,t)\,dt$, la continuité demande une continuité en $x$ et une domination intégrable. La dérivation demande la domination de la dérivée partielle. La fonction Gamma en est l'exemple fondamental.`]
  ],
  theorems: [["La convergence absolue entraîne la convergence", R`Si $\int_a^{+\infty}|f|$ converge, avec $f$ réelle continue, alors $\int_a^{+\infty}f$ converge.`, [
    ["Encadrement", R`On a $0\le f+|f|\le2|f|$, donc $\int(f+|f|)$ converge par comparaison.`],
    ["Différence", R`Comme $f=(f+|f|)-|f|$, l'intégrale de $f$ converge comme différence de deux intégrales convergentes.`]]]]
});
})();
