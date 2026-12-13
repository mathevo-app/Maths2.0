/* Révisions supplémentaires : automatismes et flashcards de tous les niveaux. À faire relire par un enseignant. */
(() => {
"use strict";
const auto = String.raw`
sec-calcul~Développer $(x-2)(x+5)$.~$x^2+3x-10$
sec-calcul~Développer $(2x+1)^2$.~$4x^2+4x+1$
sec-calcul~Développer $(x-4)^2$.~$x^2-8x+16$
sec-calcul~Développer $(x+7)(x-7)$.~$x^2-49$
sec-calcul~Développer $-2(3x-4)$.~$-6x+8$
sec-calcul~Factoriser $9x^2-1$.~$(3x-1)(3x+1)$
sec-calcul~Factoriser $x^2-5x$.~$x(x-5)$
sec-calcul~Factoriser $(x+1)(x-2)+3(x+1)$.~$(x+1)(x+1)=(x+1)^2$
sec-calcul~Réduire $3x-5x+2$.~$-2x+2$
sec-calcul~Que vaut $(a+b)^2$ ?~$a^2+2ab+b^2$, et non $a^2+b^2$.
sec-calcul~Calculer $\dfrac12+\dfrac13$.~$\dfrac56$
sec-calcul~Calculer $2^{-3}$.~$\dfrac18$
sec-calcul~Simplifier $\dfrac{x^5}{x^2}$.~$x^3$
sec-equations~Résoudre $2x+5=11$.~$x=3$
sec-equations~Résoudre $5-3x=-4$.~$x=3$
sec-equations~Résoudre $x^2=16$.~$x=4$ ou $x=-4$
sec-equations~Résoudre $x^2=-9$ dans $\mathbb R$.~Aucune solution réelle.
sec-equations~Résoudre $2x-1\leq5$.~$x\leq3$
sec-equations~Résoudre $-2x>6$.~$x<-3$ (le sens change).
sec-equations~Résoudre $\dfrac x3=4$.~$x=12$
sec-equations~Résoudre $x(x-3)=0$.~$x=0$ ou $x=3$
sec-equations~Résoudre $(2x-4)(x+1)=0$.~$x=2$ ou $x=-1$
sec-equations~Résoudre $3(x-2)=x+4$.~$x=5$
sec-equations~Quand un produit de facteurs est-il nul ?~Quand l'un des facteurs est nul.
sec-equations~Quelle opération change le sens d'une inégalité ?~Multiplier ou diviser par un nombre négatif.
sec-equations~Solution de $x+2<5$ sous forme d'intervalle ?~$]-\infty;3[$
sec-equations~Signe de $2x-6$ ?~Négatif si $x<3$, positif si $x>3$.
sec-vectors~$A(1,2)$, $B(4,6)$ : coordonnées de $\overrightarrow{AB}$ ?~$(3,4)$
sec-vectors~$\vec u(2,-1)+\vec v(1,3)$ ?~$(3,2)$
sec-vectors~$2\vec u$ pour $\vec u(3,-2)$ ?~$(6,-4)$
sec-vectors~Norme de $\vec u(6,8)$ ?~$10$
sec-vectors~$\vec u(2,3)$ et $\vec v(4,6)$ sont-ils colinéaires ?~Oui : $\vec v=2\vec u$.
sec-vectors~$\vec u(1,2)$ et $\vec v(3,5)$ sont-ils colinéaires ?~Non : $1\times5-2\times3=-1\neq0$.
sec-vectors~Milieu de $A(-2,4)$ et $B(6,0)$ ?~$(2,2)$
sec-vectors~Relation de Chasles ?~$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$
sec-vectors~$ABCD$ est un parallélogramme si et seulement si ?~$\overrightarrow{AB}=\overrightarrow{DC}$
sec-vectors~Équation de la droite de pente $2$ passant par $(0,1)$ ?~$y=2x+1$
sec-vectors~Pente de la droite passant par $(0,3)$ et $(2,7)$ ?~$2$
sec-vectors~Distance entre $A(1,1)$ et $B(4,5)$ ?~$5$
sec-vectors~Intersection de $y=x$ et $y=-x+4$ ?~$(2,2)$
sec-functions~Sens de variation de $f(x)=3x-2$ ?~Croissante (pente $3>0$).
sec-functions~Variations de $x\mapsto x^2$ ?~Décroissante sur $]-\infty;0]$, croissante sur $[0;+\infty[$.
sec-functions~Image de $-3$ par $x\mapsto x^2$ ?~$9$
sec-functions~Ensemble de définition de $x\mapsto\dfrac1x$ ?~$\mathbb R\setminus\{0\}$
sec-functions~Ensemble de définition de $x\mapsto\sqrt x$ ?~$[0;+\infty[$
sec-functions~La fonction carré est-elle paire ?~Oui : $f(-x)=f(x)$.
sec-functions~La fonction inverse est-elle impaire ?~Oui : $f(-x)=-f(x)$.
sec-functions~$f(x)=-2x+1$ : $f(3)$ ?~$-5$
sec-functions~Antécédents de $4$ par $x\mapsto x^2$ ?~$2$ et $-2$
sec-functions~Quand une fonction affine $f(x)=ax+b$ est-elle constante ?~Quand $a=0$.
sec-functions~Par quoi la courbe de $x\mapsto x^2$ est-elle symétrique ?~Par l'axe des ordonnées.
sec-functions~Comparer $\sqrt2$ et $\sqrt3$.~$\sqrt2<\sqrt3$, car la racine carrée est croissante.
sec-functions~Maximum de $f(x)=-x^2+4$ ?~$4$, atteint en $x=0$.
sec-probability~Probabilité de tirer un as dans un jeu de 32 cartes ?~$\dfrac{4}{32}=\dfrac18$
sec-probability~Probabilité d'obtenir un nombre pair avec un dé équilibré ?~$\dfrac12$
sec-probability~Que vaut la somme des probabilités de toutes les issues ?~$1$
sec-probability~$P(A)=0,3$ : que vaut $P(\overline A)$ ?~$0,7$
sec-probability~Moyenne de $2$, $4$ et $6$ ?~$4$
sec-probability~Médiane de $1,3,7,9,10$ ?~$7$
sec-probability~Étendue de $2,5,9$ ?~$7$
sec-probability~$A$ et $B$ incompatibles, $P(A)=0,2$, $P(B)=0,5$ : $P(A\cup B)$ ?~$0,7$
sec-probability~Fréquence de $12$ succès sur $40$ essais ?~$0,3$
sec-probability~Une probabilité peut-elle valoir $1,2$ ?~Non : elle est comprise entre $0$ et $1$.
sec-probability~Nombre d'issues de deux lancers de pièce ?~$4$
sec-probability~Formule générale de $P(A\cup B)$ ?~$P(A)+P(B)-P(A\cap B)$
sec-probability~Médiane de $2,4,6,8$ ?~$5$
sec-probability~Moyenne : $10$ avec l'effectif $2$ et $20$ avec l'effectif $3$ ?~$16$
sec-numbers~Écrire $[2;5[$ avec des inégalités.~$2\leq x<5$
sec-numbers~Écrire $x>-1$ sous forme d'intervalle.~$]-1;+\infty[$
sec-numbers~Que vaut $|-7|$ ?~$7$
sec-numbers~Résoudre $|x-2|=3$.~$x=5$ ou $x=-1$
sec-numbers~Résoudre $|x|<2$.~$x\in]-2;2[$
sec-numbers~Intersection de $[1;4]$ et $[3;8]$ ?~$[3;4]$
sec-numbers~Réunion de $[0;2]$ et $[1;5]$ ?~$[0;5]$
sec-numbers~Distance entre $-3$ et $4$ sur la droite réelle ?~$7$
sec-numbers~Simplifier $\sqrt{18}$.~$3\sqrt2$
sec-numbers~$\sqrt2$ est-il rationnel ?~Non : il est irrationnel.
sec-numbers~Arrondir $3{,}14159$ au centième.~$3{,}14$
sec-numbers~Notation scientifique de $45000$ ?~$4{,}5\times10^4$
sec-numbers~Forme irréductible de $\dfrac{14}{21}$ ?~$\dfrac23$
sec-numbers~Quel coefficient multiplicateur correspond à une hausse de $20\,\%$ ?~$1{,}2$
sec-numbers~Quel coefficient multiplicateur correspond à une baisse de $10\,\%$ ?~$0{,}9$
pre-quadratic~Discriminant de $x^2-5x+6$ ?~$\Delta=25-24=1$
pre-quadratic~Racines de $x^2-5x+6$ ?~$2$ et $3$
pre-quadratic~Forme canonique de $x^2+6x+1$ ?~$(x+3)^2-8$
pre-quadratic~Somme des racines de $ax^2+bx+c$ ?~$-\dfrac ba$
pre-quadratic~Produit des racines de $ax^2+bx+c$ ?~$\dfrac ca$
pre-quadratic~Signe de $x^2+x+1$ ?~Toujours strictement positif : $\Delta=-3<0$ et $a>0$.
pre-quadratic~Que vaut le nombre de racines si $\Delta=0$ ?~Une racine double, $-\dfrac b{2a}$.
pre-quadratic~Sommet de la parabole $y=x^2-4x+5$ ?~$(2;1)$
pre-quadratic~Résoudre $x^2-9\geq0$.~$]-\infty;-3]\cup[3;+\infty[$
pre-quadratic~Factoriser $x^2-5x+6$.~$(x-2)(x-3)$
pre-quadratic~Racines de $2x^2-8$ ?~$2$ et $-2$
pre-quadratic~Vers où est tournée une parabole avec $a<0$ ?~Vers le bas.
pre-quadratic~Racine évidente de $x^2+2x-3$ ?~$1$ (l'autre racine est $-3$).
pre-quadratic~Discriminant de $x^2+2x+5$ ?~$-16$ : aucune racine réelle.
pre-scalar~$\vec u(1,2)\cdot\vec v(3,-1)$ ?~$1$
pre-scalar~À quoi reconnaît-on deux vecteurs orthogonaux ?~Leur produit scalaire est nul.
pre-scalar~Que vaut $\vec u\cdot\vec u$ ?~$\|\vec u\|^2$
pre-scalar~Produit scalaire avec les normes et l'angle ?~$\|\vec u\|\,\|\vec v\|\cos\theta$
pre-scalar~$\vec u(2,3)$ et $\vec v(3,-2)$ sont-ils orthogonaux ?~Oui : $6-6=0$.
pre-scalar~Norme de $\vec u(5,12)$ ?~$13$
pre-scalar~Normes $2$ et $3$, angle $60^\circ$ : produit scalaire ?~$3$
pre-scalar~Valeur de $\cos90^\circ$ ?~$0$
pre-scalar~Formule d'Al-Kashi ?~$a^2=b^2+c^2-2bc\cos\widehat A$
pre-scalar~Développer $\|\vec u+\vec v\|^2$.~$\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$
pre-scalar~Un vecteur normal à la droite $ax+by+c=0$ ?~$(a,b)$
pre-scalar~Équation du cercle de centre $(1,2)$ et de rayon $3$ ?~$(x-1)^2+(y-2)^2=9$
pre-scalar~Le produit scalaire est-il un vecteur ?~Non : c'est un nombre.
pre-sequences~$u_n=3+2n$ : de quelle nature est la suite ?~Arithmétique de raison $2$.
pre-sequences~$u_0=2$ et raison $3$ (arithmétique) : $u_5$ ?~$17$
pre-sequences~Somme $1+2+\dots+n$ ?~$\dfrac{n(n+1)}2$
pre-sequences~$u_n=5\times2^n$ : de quelle nature est la suite ?~Géométrique de raison $2$.
pre-sequences~$u_0=1$ et raison $3$ (géométrique) : $u_4$ ?~$81$
pre-sequences~Somme $1+q+\dots+q^n$ avec $q\neq1$ ?~$\dfrac{1-q^{n+1}}{1-q}$
pre-sequences~Raison de la suite $2,6,18,54$ ?~$3$
pre-sequences~$u_{n+1}-u_n=-4$ : variations ?~Strictement décroissante.
pre-sequences~$u_n=n^2$ est-elle arithmétique ?~Non : $u_{n+1}-u_n=2n+1$ dépend de $n$.
pre-sequences~Somme des entiers de $0$ à $10$ ?~$55$
pre-sequences~Terme général d'une suite arithmétique ?~$u_n=u_0+nr$
pre-sequences~Terme général d'une suite géométrique ?~$u_n=u_0\,q^n$
pre-derivative~Dériver $x^3$.~$3x^2$
pre-derivative~Dériver $5x^2-3x+1$.~$10x-3$
pre-derivative~Dériver $\sqrt x$.~$\dfrac1{2\sqrt x}$
pre-derivative~Dériver $\dfrac1x$.~$-\dfrac1{x^2}$
pre-derivative~Dérivée d'un produit $uv$ ?~$u'v+uv'$
pre-derivative~Dérivée d'un quotient $\dfrac uv$ ?~$\dfrac{u'v-uv'}{v^2}$
pre-derivative~Si $f'>0$ sur un intervalle ?~$f$ est strictement croissante sur cet intervalle.
pre-derivative~Équation de la tangente en $a$ ?~$y=f'(a)(x-a)+f(a)$
pre-derivative~Équation de la tangente à $x^2$ en $1$ ?~$y=2x-1$
pre-derivative~Dérivée d'une constante ?~$0$
pre-derivative~Dériver $(2x+1)^3$.~$6(2x+1)^2$
pre-derivative~$f'(a)=0$ suffit-il pour un extremum ?~Non : il faut que $f'$ change de signe (contre-exemple $x^3$ en $0$).
pre-exponential~Que vaut $e^0$ ?~$1$
pre-exponential~$e^{a+b}$ ?~$e^a\,e^b$
pre-exponential~Dérivée de $e^x$ ?~$e^x$
pre-exponential~Signe de $e^x$ ?~Strictement positif pour tout réel $x$.
pre-exponential~Dériver $e^{2x}$.~$2e^{2x}$
pre-exponential~Simplifier $\dfrac{e^5}{e^3}$.~$e^2$
pre-exponential~$(e^a)^n$ ?~$e^{na}$
pre-exponential~$\cos\dfrac\pi3$ ?~$\dfrac12$
pre-exponential~$\sin\dfrac\pi6$ ?~$\dfrac12$
pre-exponential~Que vaut $\cos^2x+\sin^2x$ ?~$1$
pre-exponential~$\cos\pi$ ?~$-1$
pre-exponential~$\sin\dfrac\pi2$ ?~$1$
pre-exponential~Résoudre $e^x=1$.~$x=0$
pre-exponential~Période de la fonction cosinus ?~$2\pi$
pre-probability~Définition de $P_A(B)$ ?~$\dfrac{P(A\cap B)}{P(A)}$ (avec $P(A)\neq0$).
pre-probability~$P(A\cap B)$ avec un arbre pondéré ?~$P(A)\times P_A(B)$
pre-probability~$A$ et $B$ sont indépendants si et seulement si ?~$P(A\cap B)=P(A)\,P(B)$
pre-probability~Formule des probabilités totales ?~$P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$
pre-probability~Somme des probabilités des branches issues d'un même nœud ?~$1$
pre-probability~$P(A)=0,4$ et $P_A(B)=0,5$ : $P(A\cap B)$ ?~$0,2$
pre-probability~Espérance d'une variable aléatoire $X$ ?~$E(X)=\sum x_iP(X=x_i)$
pre-probability~$X=0$ ou $10$ avec la probabilité $0,5$ chacune : $E(X)$ ?~$5$
pre-probability~Qu'est-ce qu'une épreuve de Bernoulli ?~Une expérience à deux issues, succès (probabilité $p$) ou échec.
pre-probability~A-t-on toujours $P_A(B)=P_B(A)$ ?~Non, en général.
pre-probability~$A$ et $B$ indépendants : $P_A(B)$ ?~$P(B)$
pre-probability~Variance d'une variable aléatoire ?~$V(X)=E\big((X-E(X))^2\big)$
pre-probability~$A$ et $B$ indépendants, $P(A)=0,5$ et $P(B)=0,4$ : $P(A\cap B)$ ?~$0,2$
pre-geometry~Équation de la droite de pente $3$ passant par $(1,2)$ ?~$y=3x-1$
pre-geometry~Un vecteur directeur de $y=2x+1$ ?~$(1,2)$
pre-geometry~Les droites $y=2x+1$ et $y=2x-3$ sont-elles parallèles ?~Oui : même pente.
pre-geometry~Droites de pentes $2$ et $-\dfrac12$ ?~Perpendiculaires.
pre-geometry~Centre et rayon de $x^2+y^2=25$ ?~$(0,0)$ et $5$
pre-geometry~Droite de vecteur normal $(1,2)$ passant par l'origine ?~$x+2y=0$
pre-geometry~Centre et rayon de $(x-2)^2+(y+1)^2=4$ ?~$(2,-1)$ et $2$
pre-geometry~Le point $(3,0)$ est-il sur le cercle $x^2+y^2=9$ ?~Oui.
pre-geometry~Intersection de $x+y=3$ et $x-y=1$ ?~$(2,1)$
pre-geometry~Une équation cartésienne de droite ?~$ax+by+c=0$, de vecteur directeur $(-b,a)$.
pre-geometry~Cercle de diamètre $[AB]$ ?~Ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.
pre-geometry~Distance entre $(1,1)$ et $(1,5)$ ?~$4$
pre-geometry~Milieu de $(0,0)$ et $(4,6)$ ?~$(2,3)$
term-sequences~Limite de $\dfrac{3n+1}{n+2}$ ?~$3$
term-sequences~Limite de $q^n$ si $q>1$ ?~$+\infty$
term-sequences~Que dire d'une suite croissante et majorée ?~Elle converge.
term-sequences~Que dire d'une suite décroissante et minorée ?~Elle converge.
term-sequences~Limite de $\sqrt n$ ?~$+\infty$
term-sequences~Énoncer le théorème des gendarmes.~Si $u_n\leq v_n\leq w_n$ et $u_n,w_n\to\ell$, alors $v_n\to\ell$.
term-sequences~Limite de $\dfrac{(-1)^n}{n}$ ?~$0$
term-sequences~Une suite convergente est-elle bornée ?~Oui.
term-sequences~$u_{n+1}=\dfrac{u_n}2+1$ : limite éventuelle ?~$2$ (solution de $\ell=\dfrac\ell2+1$).
term-sequences~Les deux étapes d'un raisonnement par récurrence ?~Initialisation, puis hérédité.
term-sequences~Limite de $n^2-n$ ?~$+\infty$
term-sequences~La suite $((-1)^n)$ converge-t-elle ?~Non.
term-sequences~Limite de $\dfrac{n^2+1}{2n^2}$ ?~$\dfrac12$
term-functions~Dérivée de $f(g(x))$ ?~$g'(x)\,f'(g(x))$
term-functions~Dériver $(3x+1)^4$.~$12(3x+1)^3$
term-functions~Dériver $xe^x$.~$(x+1)e^x$
term-functions~Dériver $\dfrac x{x+1}$.~$\dfrac1{(x+1)^2}$
term-functions~Dériver $\sqrt{2x+1}$.~$\dfrac1{\sqrt{2x+1}}$
term-functions~Dériver $e^{-x}$.~$-e^{-x}$
term-functions~Condition pour un maximum local ?~$f'$ s'annule en changeant de signe de $+$ à $-$.
term-functions~Si $f''>0$ sur $I$ ?~$f$ est convexe sur $I$.
term-functions~Qu'est-ce qu'un point d'inflexion ?~Un point où la convexité change.
term-functions~Que dit le théorème des valeurs intermédiaires ?~Si $f$ est continue et $f(a)f(b)<0$, alors $f$ s'annule entre $a$ et $b$.
term-functions~Dériver $\cos(2x)$.~$-2\sin(2x)$
term-functions~Dériver $x^2e^x$.~$(x^2+2x)e^x$
term-functions~Que signifie $\lim_{x\to+\infty}f(x)=\ell$ pour la courbe ?~La droite $y=\ell$ est asymptote horizontale.
term-probability~Espérance d'une loi binomiale $\mathcal B(n,p)$ ?~$np$
term-probability~Variance d'une loi binomiale $\mathcal B(n,p)$ ?~$np(1-p)$
term-probability~$P(X=k)$ pour $\mathcal B(n,p)$ ?~$\dbinom nk p^k(1-p)^{n-k}$
term-probability~Calculer $\dbinom52$.~$10$
term-probability~$X\sim\mathcal B(10;0,5)$ : $P(X=0)$ ?~$0,5^{10}$
term-probability~$X\sim\mathcal B(4;0,5)$ : $E(X)$ ?~$2$
term-probability~$X\sim\mathcal B(100;0,1)$ : $E(X)$ ?~$10$
term-probability~Conditions d'une loi binomiale ?~$n$ épreuves de Bernoulli identiques et indépendantes.
term-probability~$P(X\geq1)$ ?~$1-P(X=0)$
term-probability~Inégalité de Bienaymé-Tchebychev ?~$P(|X-E(X)|\geq\delta)\leq\dfrac{V(X)}{\delta^2}$
term-probability~Variance de $aX$ ?~$a^2\,V(X)$
term-probability~$X\sim\mathcal B(3;0,5)$ : $P(X=2)$ ?~$\dfrac38$
term-probability~Calculer $\dbinom63$.~$20$
term-vectors~Norme de $\vec u(1,2,2)$ ?~$3$
term-vectors~$\vec u(1,0,1)\cdot\vec v(2,3,-2)$ ?~$0$
term-vectors~Expression du produit scalaire dans l'espace ?~$xx'+yy'+zz'$
term-vectors~Plan de vecteur normal $(1,2,3)$ passant par l'origine ?~$x+2y+3z=0$
term-vectors~Distance entre $O$ et $B(2,3,6)$ ?~$7$
term-vectors~Quand trois vecteurs sont-ils coplanaires ?~Quand l'un est combinaison linéaire des deux autres.
term-vectors~Droite $x=1+t$, $y=2t$, $z=3-t$ : un vecteur directeur ?~$(1,2,-1)$
term-vectors~Deux plans de vecteurs normaux colinéaires ?~Ils sont parallèles (ou confondus).
term-vectors~Un vecteur normal au plan $x+y+z=0$ ?~$(1,1,1)$
term-vectors~Milieu de $A(2,0,4)$ et $B(0,2,0)$ ?~$(1,1,2)$
term-vectors~Quand $\vec u\perp\vec v$ ?~Quand $\vec u\cdot\vec v=0$.
term-vectors~Équation de la sphère de centre $O$ et de rayon $r$ ?~$x^2+y^2+z^2=r^2$
term-vectors~Une droite est orthogonale à un plan si ?~Son vecteur directeur est colinéaire à un vecteur normal du plan.
term-equations~Racines de $x^2-4x+3$ ?~$1$ et $3$
term-equations~Discriminant de $2x^2-3x-2$ ?~$25$ (racines $2$ et $-\dfrac12$).
term-equations~Que dire si $\Delta<0$ ?~Aucune racine réelle.
term-equations~Si $a$ est racine de $P$ ?~$P(X)=(X-a)Q(X)$.
term-equations~Quotient de $X^2-1$ par $X-1$ ?~$X+1$
term-equations~Degré de $PQ$ ?~$\deg P+\deg Q$
term-equations~Racines complexes de $x^2+1$ ?~$i$ et $-i$
term-equations~Somme et produit des racines de $x^2-7x+12$ ?~$7$ et $12$
term-equations~Factoriser $x^3-x$.~$x(x-1)(x+1)$
term-equations~Combien de racines réelles au plus pour un polynôme de degré $n$ ?~$n$
term-equations~Résoudre $x^4=1$ dans $\mathbb R$.~$x=1$ ou $x=-1$
term-equations~Racine de $x^2-2x+1$ ?~$1$ (racine double).
term-logarithm~Valeur de $\ln1$ ?~$0$
term-logarithm~Valeur de $\ln e$ ?~$1$
term-logarithm~$\ln(ab)$ ?~$\ln a+\ln b$
term-logarithm~$\ln\dfrac ab$ ?~$\ln a-\ln b$
term-logarithm~$\ln(a^n)$ ?~$n\ln a$
term-logarithm~Dérivée de $\ln x$ ?~$\dfrac1x$
term-logarithm~Ensemble de définition de $\ln$ ?~$]0;+\infty[$
term-logarithm~Simplifier $e^{\ln5}$.~$5$
term-logarithm~Résoudre $\ln x=2$.~$x=e^2$
term-logarithm~Résoudre $e^x=7$.~$x=\ln7$
term-logarithm~Limite de $\ln x$ en $+\infty$ ?~$+\infty$
term-logarithm~Limite de $\ln x$ en $0^+$ ?~$-\infty$
term-logarithm~Limite de $\dfrac{\ln x}x$ en $+\infty$ ?~$0$
term-integrals~Calculer $\displaystyle\int_0^2x\,dx$.~$2$
term-integrals~Une primitive de $\dfrac1x$ sur $]0;+\infty[$ ?~$\ln x$
term-integrals~Une primitive de $\cos x$ ?~$\sin x$
term-integrals~Calculer $\displaystyle\int_0^1e^x\,dx$.~$e-1$
term-integrals~Valeur moyenne de $f$ sur $[a,b]$ ?~$\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx$
term-integrals~Une primitive de $2x+1$ ?~$x^2+x$
term-integrals~Linéarité de l'intégrale ?~$\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$
term-integrals~Calculer $\displaystyle\int_1^e\dfrac1x\,dx$.~$1$
term-integrals~Calculer $\displaystyle\int_0^\pi\sin x\,dx$.~$2$
term-integrals~Formule d'intégration par parties ?~$\int_a^bu\,v'=[uv]_a^b-\int_a^bu'\,v$
term-integrals~Relation de Chasles pour les intégrales ?~$\int_a^c=\int_a^b+\int_b^c$
term-integrals~Une primitive de $e^{3x}$ ?~$\dfrac13e^{3x}$
term-differential~Solutions de $y'=2y$ ?~$y=Ce^{2x}$
term-differential~Solution de $y'=y$ avec $y(0)=3$ ?~$y=3e^x$
term-differential~Solutions de $y'=-y$ ?~$y=Ce^{-x}$
term-differential~Solution constante de $y'=2y-4$ ?~$y=2$
term-differential~Solutions de $y'=2y-4$ ?~$y=Ce^{2x}+2$
term-differential~Solutions de $y''+y=0$ ?~$y=A\cos x+B\sin x$
term-differential~Solutions de $y'=ay+b$ avec $a\neq0$ ?~$y=Ce^{ax}-\dfrac ba$
term-differential~$y'=3y$ avec $y(0)=2$ ?~$y=2e^{3x}$
term-differential~Une condition initiale donne-t-elle une ou plusieurs solutions ?~Une seule solution.
term-differential~Solutions de $y'=x$ ?~$y=\dfrac{x^2}2+C$
term-differential~Décroissance exponentielle $y'=-ky$ avec $k>0$ ?~$y=y_0e^{-kt}$
term-counting~Nombre de permutations de $3$ objets ?~$3!=6$
term-counting~Calculer $\dbinom52$.~$10$
term-counting~Mots de $3$ lettres avec $A$ et $B$ (répétitions permises) ?~$2^3=8$
term-counting~Arrangements $A_5^2$ ?~$20$
term-counting~Que vaut $0!$ ?~$1$
term-counting~Formule de $\dbinom nk$ ?~$\dfrac{n!}{k!\,(n-k)!}$
term-counting~Symétrie des coefficients binomiaux ?~$\dbinom nk=\dbinom n{n-k}$
term-counting~Relation de Pascal ?~$\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$
term-counting~Nombre de parties d'un ensemble à $n$ éléments ?~$2^n$
term-counting~Choisir un comité de $2$ personnes parmi $6$ ?~$15$
term-counting~Calculer $\dbinom40+\dbinom41+\dbinom42+\dbinom43+\dbinom44$.~$16$
term-counting~Podiums de $3$ coureurs parmi $10$ ?~$720$
term-counting~Nombre de $p$-listes d'un ensemble à $n$ éléments ?~$n^p$
term-counting~Anagrammes du mot MATH ?~$4!=24$
term-limits~Limite de $\dfrac1x$ en $+\infty$ ?~$0$
term-limits~Limite de $e^x$ en $+\infty$ ?~$+\infty$
term-limits~Limite de $e^x$ en $-\infty$ ?~$0$
term-limits~Limite de $\dfrac{e^x}x$ en $+\infty$ ?~$+\infty$
term-limits~Limite de $xe^{-x}$ en $+\infty$ ?~$0$
term-limits~Limite de $\dfrac1x$ en $0^+$ ?~$+\infty$
term-limits~Limite de $\dfrac{2x+1}{x-3}$ en $+\infty$ ?~$2$
term-limits~Quand une droite $x=a$ est-elle asymptote verticale ?~Quand $\lim_{x\to a}f(x)=\pm\infty$.
term-limits~Définition de la continuité en $a$ ?~$\lim_{x\to a}f(x)=f(a)$
term-limits~Limite de $\dfrac{\ln x}x$ en $+\infty$ ?~$0$
term-limits~Quelle hypothèse faut-il pour le théorème des valeurs intermédiaires ?~La continuité de $f$ sur l'intervalle.
term-limits~Citer des formes indéterminées.~$\infty-\infty$, $0\times\infty$, $\dfrac\infty\infty$, $\dfrac00$
term-limits~Limite de $\dfrac{e^x-1}x$ en $0$ ?~$1$
term-limits~Limite de $x^2-x$ en $+\infty$ ?~$+\infty$
term-complex~Que vaut $i^2$ ?~$-1$
term-complex~Partie réelle de $3-2i$ ?~$3$
term-complex~Conjugué de $2+5i$ ?~$2-5i$
term-complex~Calculer $(1+i)^2$.~$2i$
term-complex~Calculer $(2+i)(2-i)$.~$5$
term-complex~Module de $3+4i$ ?~$5$
term-complex~Écrire $\dfrac1i$ sous forme algébrique.~$-i$
term-complex~Calculer $i^3$.~$-i$
term-complex~Calculer $i^4$.~$1$
term-complex~Solutions de $z^2=-4$ ?~$2i$ et $-2i$
term-complex~$z+\bar z$ ?~$2\,\mathrm{Re}(z)$
term-complex~$z\bar z$ ?~$|z|^2$
term-complex~Calculer $(1+2i)(3-i)$.~$5+5i$
complex~Argument de $-1$ ?~$\pi$
complex~Forme exponentielle de $i$ ?~$e^{i\pi/2}$
complex~Que vaut $e^{i\pi}$ ?~$-1$
complex~$|zz'|$ ?~$|z|\,|z'|$
complex~$\arg(zz')$ ?~$\arg z+\arg z'$
complex~Module de $e^{i\theta}$ ?~$1$
complex~Formule de Moivre ?~$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$
complex~Forme exponentielle de $1+i$ ?~$\sqrt2\,e^{i\pi/4}$
complex~Calculer $\left(e^{i\pi/3}\right)^3$.~$-1$
complex~Combien y a-t-il de racines $n$-ièmes de l'unité ?~$n$
complex~$\arg(\bar z)$ ?~$-\arg z$
exp-arithmetic~Calculer $\mathrm{pgcd}(12,18)$.~$6$
exp-arithmetic~Calculer $\mathrm{ppcm}(4,6)$.~$12$
exp-arithmetic~Reste de $17$ modulo $5$ ?~$2$
exp-arithmetic~Que signifie $\mathrm{pgcd}(a,b)=1$ ?~Les nombres $a$ et $b$ sont premiers entre eux.
exp-arithmetic~Énoncer le théorème de Bézout.~$\mathrm{pgcd}(a,b)=1$ si et seulement s'il existe $u,v$ entiers avec $au+bv=1$.
exp-arithmetic~Énoncer le lemme de Gauss.~Si $a\mid bc$ et $\mathrm{pgcd}(a,b)=1$, alors $a\mid c$.
exp-arithmetic~Énoncer le petit théorème de Fermat.~Si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\pmod p$.
exp-arithmetic~Reste de $2^{10}$ modulo $3$ ?~$1$
exp-arithmetic~Principe de l'algorithme d'Euclide ?~Des divisions euclidiennes successives jusqu'à un reste nul.
exp-arithmetic~Décomposition de $60$ en facteurs premiers ?~$2^2\times3\times5$
exp-arithmetic~Le nombre $1$ est-il premier ?~Non.
exp-arithmetic~Calculer $\mathrm{pgcd}(21,14)$.~$7$
exp-graphs~Nombre d'arêtes du graphe complet $K_4$ ?~$6$
exp-graphs~Somme des degrés des sommets d'un graphe ?~Le double du nombre d'arêtes.
exp-graphs~Quand une chaîne eulérienne existe-t-elle ?~Graphe connexe avec $0$ ou $2$ sommets de degré impair.
exp-graphs~Quand un cycle eulérien existe-t-il ?~Graphe connexe dont tous les degrés sont pairs.
exp-graphs~Définition de la matrice d'adjacence ?~$a_{ij}=1$ si les sommets $i$ et $j$ sont reliés, $0$ sinon.
exp-graphs~Que compte le coefficient $(i,j)$ de $A^n$ ?~Le nombre de chaînes de longueur $n$ de $i$ à $j$.
exp-graphs~Qu'est-ce qu'un graphe connexe ?~Deux sommets quelconques sont reliés par une chaîne.
exp-graphs~Le nombre de sommets de degré impair est-il pair ou impair ?~Toujours pair.
exp-graphs~Nombre d'arêtes de $K_n$ ?~$\dfrac{n(n-1)}2$
exp-graphs~Qu'est-ce que le degré d'un sommet ?~Le nombre d'arêtes qui en partent.
exp-graphs~À quoi sert l'algorithme de Dijkstra ?~À trouver un plus court chemin dans un graphe pondéré.
exp-graphs~Nombre chromatique de $K_3$ ?~$3$
exp-graphs~Propriété de la matrice d'adjacence d'un graphe non orienté ?~Elle est symétrique.
trigonometry~$\cos\dfrac\pi4$ ?~$\dfrac{\sqrt2}2$
trigonometry~$\tan\dfrac\pi4$ ?~$1$
trigonometry~$\cos(-x)$ ?~$\cos x$
trigonometry~$\sin(-x)$ ?~$-\sin x$
trigonometry~$\sin(\pi-x)$ ?~$\sin x$
trigonometry~$\cos(\pi-x)$ ?~$-\cos x$
trigonometry~$\cos\dfrac\pi2$ ?~$0$
trigonometry~Solutions de $\cos x=0$ sur $[0;2\pi]$ ?~$\dfrac\pi2$ et $\dfrac{3\pi}2$
trigonometry~Formule de $\sin(2x)$ ?~$2\sin x\cos x$
trigonometry~Formule de $\cos(2x)$ ?~$\cos^2x-\sin^2x$
trigonometry~$\cos\dfrac{2\pi}3$ ?~$-\dfrac12$
trigonometry~Convertir $90^\circ$ en radians.~$\dfrac\pi2$
trigonometry~Période de la fonction sinus ?~$2\pi$
probability~$P(A)=0,6$ : que vaut $P(\overline A)$ ?~$0,4$
probability~Probabilité en situation d'équiprobabilité ?~$P(A)=\dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$
probability~Probabilité d'obtenir un multiple de $3$ avec un dé équilibré ?~$\dfrac13$
probability~Probabilité de l'événement impossible ?~$0$
probability~Probabilité d'obtenir trois fois pile en trois lancers ?~$\dfrac18$
probability~$A$ et $B$ incompatibles : $P(A\cap B)$ ?~$0$
probability~Espérance du résultat d'un dé équilibré ?~$3,5$
probability~Probabilité d'obtenir au moins un pile en deux lancers ?~$\dfrac34$
probability~Probabilité que la somme de deux dés vaille $7$ ?~$\dfrac16$
probability~Comment reconnaître deux événements indépendants ?~$P(A\cap B)=P(A)\,P(B)$.
probability~Vers quoi tend la fréquence quand on répète l'expérience ?~Vers la probabilité (loi des grands nombres).
probability~Une urne : $3$ boules rouges et $7$ bleues. Probabilité de tirer une rouge ?~$0,3$
limits~Définition de $u_n\to+\infty$ ?~$\forall A,\ \exists N,\ n\geq N\Rightarrow u_n\geq A$.
limits~Limite de $\left(1+\dfrac1n\right)^n$ ?~$e$
limits~Limite de $\sqrt{n+1}-\sqrt n$ ?~$0$
limits~Limite de $\dfrac{n!}{n^n}$ ?~$0$
limits~Une suite convergente est-elle de Cauchy ?~Oui, et la réciproque est vraie dans $\mathbb R$.
limits~Énoncer le théorème de Bolzano-Weierstrass.~Toute suite réelle bornée admet une sous-suite convergente.
limits~Limite de $\dfrac{\sin n}n$ ?~$0$
continuity~Que dit le théorème des valeurs intermédiaires ?~Une fonction continue sur $[a,b]$ prend toute valeur comprise entre $f(a)$ et $f(b)$.
continuity~Quelle est l'image d'un segment par une fonction continue ?~Un segment : $f$ est bornée et atteint ses bornes.
continuity~$\dfrac{|x|}x$ est-elle prolongeable par continuité en $0$ ?~Non : les limites à gauche et à droite valent $-1$ et $1$.
continuity~$x\sin\dfrac1x$ est-elle prolongeable par continuité en $0$ ?~Oui, par la valeur $0$.
continuity~La composée de deux fonctions continues est-elle continue ?~Oui.
continuity~Une fonction continue et injective sur un intervalle est ?~Strictement monotone.
continuity~Limite de $\dfrac{1-\cos x}{x^2}$ en $0$ ?~$\dfrac12$
derivative~Définition du nombre dérivé en $a$ ?~$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}h$
derivative~Énoncer le théorème de Rolle.~$f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ : il existe $c$ avec $f'(c)=0$.
derivative~Égalité des accroissements finis ?~Il existe $c\in]a,b[$ tel que $f(b)-f(a)=f'(c)(b-a)$.
derivative~La fonction $|x|$ est-elle dérivable en $0$ ?~Non.
derivative~Dérivée de $\arctan x$ ?~$\dfrac1{1+x^2}$
derivative~Dérivée de $x^x$ pour $x>0$ ?~$x^x(\ln x+1)$
derivative~Formule de Leibniz ?~$(uv)^{(n)}=\sum_{k=0}^n\dbinom nk u^{(k)}v^{(n-k)}$
integrals~Théorème fondamental de l'analyse ?~Si $f$ est continue, $x\mapsto\int_a^xf$ est une primitive de $f$.
integrals~Calculer $\displaystyle\int_0^1\dfrac{dx}{1+x^2}$.~$\dfrac\pi4$
integrals~Une primitive de $\tan x$ ?~$-\ln|\cos x|$
integrals~Calculer $\displaystyle\int_0^{\pi/2}\cos x\,dx$.~$1$
integrals~Inégalité triangulaire pour les intégrales ?~$\left|\int_a^bf\right|\leq\int_a^b|f|$
integrals~Une primitive de $\dfrac1{\sqrt{1-x^2}}$ ?~$\arcsin x$
integrals~Une fonction continue positive d'intégrale nulle sur $[a,b]$ ?~Elle est identiquement nulle.
vector-spaces~Un sous-espace vectoriel contient-il toujours le vecteur nul ?~Oui.
vector-spaces~$\{(x,y):x+y=0\}$ est-il un sous-espace de $\mathbb R^2$ ?~Oui.
vector-spaces~$\{(x,y):xy=0\}$ est-il un sous-espace de $\mathbb R^2$ ?~Non : il n'est pas stable par somme.
vector-spaces~Dimension de $\mathbb R_n[X]$ ?~$n+1$
vector-spaces~L'intersection de deux sous-espaces est-elle un sous-espace ?~Oui.
vector-spaces~La réunion de deux sous-espaces est-elle un sous-espace ?~Seulement si l'un contient l'autre.
vector-spaces~Que vaut $\mathrm{Vect}(u)$ ?~L'ensemble des multiples de $u$.
basis~Quelle est la base canonique de $\mathbb R^2$ ?~$\big((1,0),(0,1)\big)$
basis~Une famille libre de $n$ vecteurs dans un espace de dimension $n$ ?~C'est une base.
basis~Énoncer la formule du rang.~$\dim E=\dim\ker f+\mathrm{rg}\,f$
basis~Dimension de $\mathrm{Vect}\big((1,2),(2,4)\big)$ ?~$1$
basis~La famille $(1,2,3),(0,1,1),(1,3,4)$ est-elle libre ?~Non : $(1,3,4)=(1,2,3)+(0,1,1)$.
basis~Formule de Grassmann ?~$\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$
basis~Dimension de $M_2(\mathbb R)$ ?~$4$
linear-maps~Définition du noyau d'une application linéaire ?~$\ker f=\{x:\ f(x)=0\}$
linear-maps~$f$ est injective si et seulement si ?~$\ker f=\{0\}$
linear-maps~$f(x,y)=(x+y,x-y)$ est-elle injective ?~Oui : son déterminant vaut $-2\neq0$.
linear-maps~Rang de $(x,y)\mapsto(x,0)$ ?~$1$
linear-maps~La composée de deux applications linéaires est-elle linéaire ?~Oui.
linear-maps~Un endomorphisme injectif en dimension finie est-il bijectif ?~Oui.
linear-maps~$x\mapsto x+1$ est-elle linéaire sur $\mathbb R$ ?~Non : l'image de $0$ n'est pas $0$.
matrices~Déterminant de $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ ?~$ad-bc$
matrices~Inverse d'un produit $(AB)^{-1}$ ?~$B^{-1}A^{-1}$
matrices~$\det(AB)$ ?~$\det A\cdot\det B$
matrices~Transposée d'un produit $(AB)^T$ ?~$B^TA^T$
matrices~$\det(A^T)$ ?~$\det A$
matrices~$A$ est inversible si et seulement si ?~$\det A\neq0$.
matrices~Inverse de $\begin{pmatrix}1&2\\0&1\end{pmatrix}$ ?~$\begin{pmatrix}1&-2\\0&1\end{pmatrix}$
eigenvalues~Équation caractéristique d'une matrice $A$ ?~$\det(A-\lambda I)=0$
eigenvalues~Valeurs propres de $\mathrm{diag}(2,3)$ ?~$2$ et $3$
eigenvalues~Que vaut la somme des valeurs propres ?~La trace.
eigenvalues~Que vaut le produit des valeurs propres ?~Le déterminant.
eigenvalues~Valeurs propres d'une matrice triangulaire ?~Ses coefficients diagonaux.
eigenvalues~Valeurs propres d'une matrice nilpotente ?~Seulement $0$.
eigenvalues~Trace $5$ et déterminant $6$ (matrice $2\times2$) : valeurs propres ?~$2$ et $3$
compactness~Quels sont les compacts de $\mathbb R$ ?~Les fermés bornés.
compactness~Une fonction continue sur un compact est-elle bornée ?~Oui, et elle atteint ses bornes.
compactness~L'intervalle $]0,1]$ est-il compact ?~Non : il n'est pas fermé.
compactness~Quelle est l'image d'un compact par une application continue ?~Un compact.
compactness~Énoncer le théorème de Heine.~Une fonction continue sur un compact est uniformément continue.
compactness~La boule fermée de $\mathbb R^n$ est-elle compacte ?~Oui : fermée et bornée.
polynomials~Degré de $P+Q$ ?~Au plus $\max(\deg P,\deg Q)$.
polynomials~Division euclidienne de $A$ par $B$ ?~$A=BQ+R$ avec $\deg R<\deg B$.
polynomials~$a$ est racine de $P$ si et seulement si ?~$(X-a)$ divise $P$.
polynomials~$a$ est racine double de $P$ si et seulement si ?~$P(a)=P'(a)=0$.
polynomials~Polynômes irréductibles de $\mathbb R[X]$ ?~De degré $1$, ou de degré $2$ avec un discriminant $<0$.
polynomials~Énoncer le théorème de d'Alembert-Gauss.~Tout polynôme non constant de $\mathbb C[X]$ admet une racine.
polynomials~Quotient de $X^3-1$ par $X-1$ ?~$X^2+X+1$
linear-systems~Opérations autorisées dans le pivot de Gauss ?~Échanger deux lignes, multiplier une ligne par $\lambda\neq0$, ajouter à une ligne un multiple d'une autre.
linear-systems~Combien un système linéaire a-t-il de solutions possibles ?~Aucune, une seule, ou une infinité.
linear-systems~Un système homogène a-t-il toujours une solution ?~Oui : la solution nulle.
linear-systems~Condition de compatibilité (Rouché-Capelli) ?~Le rang de $A$ égale celui de la matrice augmentée.
linear-systems~Résoudre $x+y=2$ et $x-y=0$.~$(1,1)$
linear-systems~Résoudre $x+y=1$ et $2x+2y=3$.~Aucune solution.
linear-systems~Dimension des solutions d'un système homogène de rang $r$ à $n$ inconnues ?~$n-r$
differential-equations~Solutions de $y'+ay=0$ ?~$y=Ce^{-ax}$
differential-equations~Solutions de $y''-y=0$ ?~$y=Ae^x+Be^{-x}$
differential-equations~Solutions de $y''+4y=0$ ?~$y=A\cos2x+B\sin2x$
differential-equations~Équation caractéristique de $y''+py'+qy=0$ ?~$r^2+pr+q=0$
differential-equations~Principe de la variation de la constante ?~On cherche la solution sous la forme $C(x)\,y_0(x)$.
differential-equations~Solutions de $y'=\dfrac yx$ sur $]0;+\infty[$ ?~$y=Cx$
differential-equations~Solutions de $y''=0$ ?~$y=ax+b$
euclidean~Énoncer l'inégalité de Cauchy-Schwarz.~$|\langle u,v\rangle|\leq\|u\|\,\|v\|$
euclidean~Inégalité triangulaire ?~$\|u+v\|\leq\|u\|+\|v\|$
euclidean~Théorème de Pythagore ?~$u\perp v\Rightarrow\|u+v\|^2=\|u\|^2+\|v\|^2$
euclidean~À quoi sert le procédé de Gram-Schmidt ?~À construire une base orthonormée à partir d'une base.
euclidean~Projection orthogonale sur $\mathrm{Vect}(e)$ avec $e$ unitaire ?~$p(x)=\langle x,e\rangle\,e$
euclidean~Que vaut $\dim F+\dim F^\perp$ ?~$\dim E$
euclidean~Identité du parallélogramme ?~$\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2$
series~Condition nécessaire de convergence de $\sum u_n$ ?~$u_n\to0$
series~La série harmonique converge-t-elle ?~Non, elle diverge.
series~$\sum\dfrac1{n^\alpha}$ converge si et seulement si ?~$\alpha>1$
series~Critère de d'Alembert ?~Si $\left|\dfrac{u_{n+1}}{u_n}\right|\to L<1$, convergence absolue ; si $L>1$, divergence.
series~Critère spécial des séries alternées ?~Si $(|u_n|)$ décroît vers $0$, la série converge.
series~Série géométrique $\sum q^n$ ?~Converge si et seulement si $|q|<1$, de somme $\dfrac1{1-q}$.
series~Une série absolument convergente est-elle convergente ?~Oui.
taylor~Développement limité de $e^x$ à l'ordre $3$ en $0$ ?~$1+x+\dfrac{x^2}2+\dfrac{x^3}6+o(x^3)$
taylor~Développement limité de $\sin x$ à l'ordre $3$ ?~$x-\dfrac{x^3}6+o(x^3)$
taylor~Développement limité de $\cos x$ à l'ordre $2$ ?~$1-\dfrac{x^2}2+o(x^2)$
taylor~Développement limité de $\dfrac1{1-x}$ à l'ordre $n$ ?~$1+x+\dots+x^n+o(x^n)$
taylor~Développement limité de $\ln(1+x)$ à l'ordre $3$ ?~$x-\dfrac{x^2}2+\dfrac{x^3}3+o(x^3)$
taylor~Formule de Taylor-Young ?~$f(a+h)=\sum_{k=0}^n\dfrac{f^{(k)}(a)}{k!}h^k+o(h^n)$
taylor~Développement limité de $(1+x)^\alpha$ à l'ordre $2$ ?~$1+\alpha x+\dfrac{\alpha(\alpha-1)}2x^2+o(x^2)$
multivariable~Gradient de $f(x,y)=x^2+y^2$ ?~$(2x,2y)$
multivariable~Dérivée partielle $\partial_xf$ pour $f=xy^2$ ?~$y^2$
multivariable~Condition nécessaire d'extremum local ?~Le gradient est nul : point critique.
multivariable~Qu'est-ce que la matrice hessienne ?~La matrice des dérivées partielles secondes.
multivariable~Énoncer le théorème de Schwarz.~Si $f$ est de classe $C^2$, alors $\partial_{x}\partial_{y}f=\partial_{y}\partial_{x}f$.
multivariable~Hessienne définie positive en un point critique ?~Minimum local strict.
multivariable~Gradient de $f=xy$ ?~$(y,x)$
spe-reduction~Qu'est-ce que le polynôme minimal d'un endomorphisme ?~Le polynôme unitaire de plus petit degré qui l'annule.
spe-reduction~Énoncer le théorème de Cayley-Hamilton.~$\chi_u(u)=0$
spe-reduction~$u$ est diagonalisable si et seulement si ?~Il admet un polynôme annulateur scindé à racines simples.
spe-reduction~Dimension d'un espace propre et multiplicité ?~$1\leq\dim E_\lambda\leq m_\lambda$
spe-reduction~Énoncer le lemme des noyaux.~Si $P$ et $Q$ sont premiers entre eux, $\ker(PQ)(u)=\ker P(u)\oplus\ker Q(u)$.
spe-reduction~Quand $u$ est-il trigonalisable ?~Quand son polynôme caractéristique est scindé.
spe-reduction~Une matrice nilpotente non nulle est-elle diagonalisable ?~Non.
spe-symmetric~Énoncer le théorème spectral.~Une matrice symétrique réelle est diagonalisable dans une base orthonormée.
spe-symmetric~Valeurs propres d'une matrice symétrique réelle ?~Elles sont réelles.
spe-symmetric~$A$ est orthogonale si et seulement si ?~$A^TA=I$
spe-symmetric~Déterminant d'une matrice orthogonale ?~$1$ ou $-1$.
spe-symmetric~Espaces propres d'un endomorphisme symétrique ?~Orthogonaux deux à deux.
spe-symmetric~Matrice d'une rotation d'angle $\theta$ dans le plan ?~$\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$
spe-symmetric~$A$ symétrique définie positive : signe de $x^TAx$ ?~Strictement positif pour tout $x\neq0$.
spe-groups~Axiomes d'un groupe ?~Loi interne associative, élément neutre, tout élément inversible.
spe-groups~Énoncer le théorème de Lagrange.~L'ordre d'un sous-groupe divise l'ordre du groupe fini.
spe-groups~Ordre de $\mathbb Z/n\mathbb Z$ ?~$n$
spe-groups~Un groupe d'ordre premier est-il cyclique ?~Oui.
spe-groups~Le groupe symétrique $\mathfrak S_3$ est-il commutatif ?~Non.
spe-groups~Ordre de $\mathfrak S_n$ ?~$n!$
spe-groups~Un morphisme de groupes est injectif si et seulement si ?~Son noyau est réduit à l'élément neutre.
spe-function-series~Définition de la convergence uniforme de $(f_n)$ vers $f$ ?~$\sup_x|f_n(x)-f(x)|\to0$
spe-function-series~Une limite uniforme de fonctions continues est-elle continue ?~Oui.
spe-function-series~La convergence normale entraîne-t-elle la convergence uniforme ?~Oui.
spe-function-series~Critère de Weierstrass ?~Si $|f_n|\leq a_n$ avec $\sum a_n$ convergente, la série converge normalement.
spe-function-series~$x^n$ converge-t-elle uniformément sur $[0;1]$ ?~Non : la limite est discontinue en $1$.
spe-function-series~Dérivation terme à terme d'une série de fonctions ?~Valable si $\sum f_n'$ converge uniformément.
spe-function-series~Interversion série et intégrale sur un segment ?~Valable en convergence uniforme.
spe-power-series~Rayon de convergence de $\sum x^n$ ?~$1$
spe-power-series~Rayon de convergence de $\sum\dfrac{x^n}{n!}$ ?~$+\infty$
spe-power-series~Somme de $\sum_{n\geq0}\dfrac{x^n}{n!}$ ?~$e^x$
spe-power-series~Énoncer le lemme d'Abel.~Si $(a_nz_0^n)$ est bornée, alors $\sum a_nz^n$ converge absolument pour $|z|<|z_0|$.
spe-power-series~Dérivation d'une série entière ?~Terme à terme sur $]-R;R[$.
spe-power-series~Rayon de convergence de $\sum nx^n$ ?~$1$
spe-power-series~Développement de $\dfrac1{1-x}$ en série entière ?~$\sum_{n\geq0}x^n$ pour $|x|<1$.
spe-integrals~Pour quels $\alpha$ l'intégrale $\int_1^{+\infty}\dfrac{dt}{t^\alpha}$ converge-t-elle ?~$\alpha>1$
spe-integrals~Pour quels $\alpha$ l'intégrale $\int_0^1\dfrac{dt}{t^\alpha}$ converge-t-elle ?~$\alpha<1$
spe-integrals~Calculer $\displaystyle\int_0^{+\infty}e^{-t}\,dt$.~$1$
spe-integrals~Définition de la fonction Gamma ?~$\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}\,dt$
spe-integrals~Que vaut $\Gamma(n+1)$ pour $n$ entier ?~$n!$
spe-integrals~Théorème de convergence dominée ?~Convergence simple et domination par une fonction intégrable : on passe à la limite sous l'intégrale.
spe-integrals~Critère de comparaison ?~Si $0\leq f\leq g$ et $\int g$ converge, alors $\int f$ converge.
spe-differential~Solution de $X'=AX$ avec $X(0)=X_0$ ?~$X(t)=e^{tA}X_0$
spe-differential~$e^{tA}$ pour $A=\mathrm{diag}(a,b)$ ?~$\mathrm{diag}(e^{ta},e^{tb})$
spe-differential~Dimension de l'espace des solutions de $X'=AX$ avec $A\in M_n$ ?~$n$
spe-differential~Quand l'équilibre $0$ de $X'=AX$ est-il asymptotiquement stable ?~Quand toutes les valeurs propres ont une partie réelle $<0$.
spe-differential~Propriété du wronskien d'un système linéaire homogène ?~Il est soit nul partout, soit jamais nul.
spe-differential~Solutions de $x'=y$, $y'=-x$ ?~$x=A\cos t+B\sin t$, $y=-A\sin t+B\cos t$
spe-differential~$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ : calculer $e^{tA}$.~$\begin{pmatrix}1&t\\0&1\end{pmatrix}$
`;
const cards = String.raw`
sec-calcul~Identité remarquable $(a+b)^2$~$a^2+2ab+b^2$
sec-calcul~Identité remarquable $(a-b)^2$~$a^2-2ab+b^2$
sec-calcul~Identité remarquable $(a+b)(a-b)$~$a^2-b^2$
sec-calcul~Qu'est-ce que factoriser ?~Transformer une somme en produit.
sec-calcul~Opposé d'une différence $-(a-b)$~$-a+b$
sec-calcul~Règles sur les puissances~$a^m\times a^n=a^{m+n}$ et $(a^m)^n=a^{mn}$.
sec-equations~Méthode pour une équation du premier degré~Isoler $x$ en faisant les mêmes opérations des deux côtés.
sec-equations~Équation $x^2=a$~Deux solutions $\pm\sqrt a$ si $a>0$, une si $a=0$, aucune si $a<0$.
sec-equations~Inéquation : multiplication par un nombre négatif~Le sens de l'inégalité change.
sec-equations~Signe de $ax+b$~Du signe de $-a$ à gauche de $-\dfrac ba$, du signe de $a$ à droite.
sec-equations~Équation $\dfrac AB=0$~$A=0$ et $B\neq0$.
sec-vectors~Coordonnées de $\overrightarrow{AB}$~$(x_B-x_A,\ y_B-y_A)$
sec-vectors~Milieu de $[AB]$~$\left(\dfrac{x_A+x_B}2,\dfrac{y_A+y_B}2\right)$
sec-vectors~Distance $AB$ dans un repère orthonormé~$\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$
sec-vectors~Colinéarité de $\vec u(x,y)$ et $\vec v(x',y')$~$xy'-x'y=0$
sec-vectors~Équation réduite d'une droite non verticale~$y=mx+p$ : pente $m$, ordonnée à l'origine $p$.
sec-vectors~Droites parallèles~Même coefficient directeur.
sec-functions~Fonction affine~$f(x)=ax+b$ ; sa courbe est une droite.
sec-functions~Fonction carré~Définie sur $\mathbb R$, paire, minimum $0$ en $0$.
sec-functions~Fonction inverse~Définie sur $\mathbb R^*$, impaire, décroissante sur chaque intervalle.
sec-functions~Fonction racine carrée~Définie sur $[0;+\infty[$, croissante.
sec-functions~Fonction paire, fonction impaire~Paire : $f(-x)=f(x)$. Impaire : $f(-x)=-f(x)$.
sec-functions~Tableau de variations~Il résume où la fonction croît et décroît, avec ses extremums.
sec-probability~Probabilité en situation d'équiprobabilité~$\dfrac{\text{cas favorables}}{\text{cas possibles}}$
sec-probability~Événement contraire~$P(\overline A)=1-P(A)$
sec-probability~Probabilité d'une réunion~$P(A\cup B)=P(A)+P(B)-P(A\cap B)$
sec-probability~Moyenne pondérée~$\bar x=\dfrac{n_1x_1+n_2x_2+\dots+n_kx_k}{n_1+n_2+\dots+n_k}$
sec-probability~Quartiles~$Q_1$ : au moins $25\,\%$ des valeurs lui sont inférieures ; $Q_3$ : au moins $75\,\%$.
sec-numbers~Intervalle $[a;b]$~L'ensemble des réels $x$ tels que $a\leq x\leq b$.
sec-numbers~Valeur absolue~$|x|$ est la distance de $x$ à $0$.
sec-numbers~Inéquation $|x-a|\leq r$~$x\in[a-r;a+r]$
sec-numbers~Ensembles de nombres~$\mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R$
sec-numbers~Nombre irrationnel~Un réel qui n'est pas un quotient de deux entiers, comme $\sqrt2$ ou $\pi$.
sec-numbers~Évolution en pourcentage~Un taux de $t\,\%$ correspond au coefficient multiplicateur $1+\dfrac t{100}$.
pre-quadratic~Racines selon le signe de $\Delta$~$\Delta>0$ : deux racines $\dfrac{-b\pm\sqrt\Delta}{2a}$ ; $\Delta=0$ : une ; $\Delta<0$ : aucune.
pre-quadratic~Forme canonique~$a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac b{2a}$ et $\beta=f(\alpha)$.
pre-quadratic~Signe de $ax^2+bx+c$~Signe de $a$ à l'extérieur des racines, signe de $-a$ entre elles.
pre-quadratic~Factorisation~$a(x-x_1)(x-x_2)$ lorsque $\Delta\geq0$.
pre-scalar~Produit scalaire en coordonnées~$\vec u\cdot\vec v=xx'+yy'$
pre-scalar~Produit scalaire avec l'angle~$\|\vec u\|\,\|\vec v\|\cos\theta$
pre-scalar~Orthogonalité~$\vec u\perp\vec v\iff\vec u\cdot\vec v=0$
pre-scalar~Lien avec la norme~$\vec u\cdot\vec u=\|\vec u\|^2$
pre-scalar~Formule d'Al-Kashi~$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$
pre-scalar~Vecteur normal à une droite~Un vecteur orthogonal à un vecteur directeur : $(a,b)$ pour $ax+by+c=0$.
pre-sequences~Suite arithmétique~$u_{n+1}=u_n+r$ et $u_n=u_0+nr$.
pre-sequences~Suite géométrique~$u_{n+1}=q\,u_n$ et $u_n=u_0q^n$.
pre-sequences~Somme des $n$ premiers entiers~$1+2+\dots+n=\dfrac{n(n+1)}2$
pre-sequences~Somme géométrique~$1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$ pour $q\neq1$.
pre-sequences~Variations d'une suite arithmétique~Croissante si $r>0$, décroissante si $r<0$.
pre-sequences~Variations d'une suite géométrique avec $u_0>0$~Croissante si $q>1$, décroissante si $0<q<1$.
pre-derivative~Nombre dérivé~Pente de la tangente : $f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}h$.
pre-derivative~Tangente en $a$~$y=f'(a)(x-a)+f(a)$
pre-derivative~Dérivées usuelles~$(x^n)'=nx^{n-1}$, $(\sqrt x)'=\dfrac1{2\sqrt x}$, $\left(\dfrac1x\right)'=-\dfrac1{x^2}$.
pre-derivative~Dérivée d'un produit et d'un quotient~$(uv)'=u'v+uv'$ et $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.
pre-derivative~Dérivée de $x\mapsto f(ax+b)$~$a\,f'(ax+b)$
pre-exponential~Relation fonctionnelle de l'exponentielle~$e^{a+b}=e^a\,e^b$
pre-exponential~Dérivée de l'exponentielle~$(e^x)'=e^x$ ; la fonction est strictement croissante.
pre-exponential~Valeurs et signe~$e^0=1$ et $e^x>0$ pour tout réel $x$.
pre-exponential~Cercle trigonométrique~$\cos\theta$ est l'abscisse et $\sin\theta$ l'ordonnée du point associé à $\theta$.
pre-exponential~Valeurs remarquables~$\cos\dfrac\pi3=\dfrac12$, $\sin\dfrac\pi6=\dfrac12$, $\cos\dfrac\pi4=\sin\dfrac\pi4=\dfrac{\sqrt2}2$.
pre-probability~Probabilités totales~$P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$
pre-probability~Arbre pondéré~On multiplie les probabilités le long d'un chemin et on additionne celles des chemins.
pre-probability~Variance et écart type~$V(X)=E\big((X-E(X))^2\big)$ et $\sigma=\sqrt{V(X)}$.
pre-geometry~Vecteur directeur d'une droite~$(-b,a)$ pour $ax+by+c=0$.
pre-geometry~Droites parallèles ou perpendiculaires~Parallèles : même pente. Perpendiculaires : produit des pentes égal à $-1$.
pre-geometry~Équation d'un cercle~Centre $\Omega(a,b)$ et rayon $r$ : $(x-a)^2+(y-b)^2=r^2$.
pre-geometry~Distance entre deux points~$\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$
pre-geometry~Droite passant par $A$ de vecteur normal $\vec n$~$\overrightarrow{AM}\cdot\vec n=0$
pre-geometry~Cercle de diamètre $[AB]$~$\overrightarrow{MA}\cdot\overrightarrow{MB}=0$
term-sequences~Limite de $q^n$~$|q|<1$ : $0$ ; $q>1$ : $+\infty$ ; $q\leq-1$ : pas de limite.
term-sequences~Convergence monotone~Une suite croissante et majorée converge.
term-sequences~Raisonnement par récurrence~Initialisation, hérédité, conclusion.
term-sequences~Comparaison à l'infini~$u_n\leq v_n$ et $u_n\to+\infty$ impliquent $v_n\to+\infty$.
term-functions~Convexité~$f$ est convexe sur $I$ si $f''\geq0$ : la courbe est au-dessus de ses tangentes.
term-functions~Point d'inflexion~Point où $f''$ s'annule en changeant de signe.
term-functions~Corollaire du TVI~Si $f$ est continue et strictement monotone, $f(x)=k$ a une unique solution.
term-functions~Dérivées de composées usuelles~$(e^u)'=u'e^u$, $(\ln u)'=\dfrac{u'}u$, $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.
term-probability~Loi binomiale~$P(X=k)=\dbinom nkp^k(1-p)^{n-k}$
term-probability~Espérance et variance d'une loi binomiale~$E(X)=np$ et $V(X)=np(1-p)$.
term-probability~Schéma de Bernoulli~$n$ répétitions identiques et indépendantes d'une épreuve de Bernoulli.
term-probability~Bienaymé-Tchebychev~$P(|X-E(X)|\geq\delta)\leq\dfrac{V(X)}{\delta^2}$
term-probability~Loi des grands nombres~La moyenne de $n$ variables indépendantes de même loi se rapproche de leur espérance.
term-probability~Somme de variables indépendantes~$E(X+Y)=E(X)+E(Y)$ et $V(X+Y)=V(X)+V(Y)$.
term-vectors~Produit scalaire dans l'espace~$xx'+yy'+zz'$
term-vectors~Représentation paramétrique d'une droite~$M=A+t\vec u$ avec $t\in\mathbb R$.
term-vectors~Vecteurs coplanaires~L'un est combinaison linéaire des deux autres.
term-vectors~Orthogonalité d'une droite et d'un plan~Elle est orthogonale à deux droites sécantes du plan.
term-vectors~Distance dans l'espace~$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$
term-equations~Discriminant et racines réelles~$\Delta=b^2-4ac$ ; deux racines réelles si $\Delta>0$.
term-equations~Racine d'un polynôme~$P(a)=0\iff P(X)=(X-a)Q(X)$.
term-equations~Racines complexes si $\Delta<0$~$\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$
term-equations~Relations coefficients-racines~$x_1+x_2=-\dfrac ba$ et $x_1x_2=\dfrac ca$.
term-logarithm~Définition du logarithme népérien~Bijection réciproque de l'exponentielle, de $]0;+\infty[$ dans $\mathbb R$.
term-logarithm~Propriétés algébriques~$\ln(ab)=\ln a+\ln b$, $\ln\dfrac ab=\ln a-\ln b$, $\ln a^n=n\ln a$.
term-logarithm~Dérivée du logarithme~$(\ln x)'=\dfrac1x$
term-logarithm~Limites du logarithme~$\lim_{+\infty}\ln x=+\infty$, $\lim_{0^+}\ln x=-\infty$, $\lim_{+\infty}\dfrac{\ln x}x=0$.
term-logarithm~Inégalité classique~$\ln x\leq x-1$ pour tout $x>0$.
term-logarithm~Résoudre $\ln x=a$~$x=e^a$
term-integrals~Primitive~$F'=f$ ; deux primitives diffèrent d'une constante.
term-integrals~Intégrale et primitive~$\int_a^bf=F(b)-F(a)$
term-integrals~Intégrale d'une fonction positive~C'est l'aire sous la courbe.
term-integrals~Relation de Chasles~$\int_a^cf=\int_a^bf+\int_b^cf$
term-differential~Équation $y'=ay$~$y=Ce^{ax}$
term-differential~Équation $y'=ay+b$~$y=Ce^{ax}-\dfrac ba$ si $a\neq0$.
term-differential~Condition initiale~Une seule solution vérifie $y(x_0)=y_0$.
term-differential~Équation $y''+\omega^2y=0$~$y=A\cos\omega x+B\sin\omega x$
term-differential~Structure des solutions~Solution générale = solution particulière + solution de l'équation homogène.
term-differential~Modèle de décroissance~$y'=-ky$ donne $y=y_0e^{-kt}$.
term-counting~Permutations~$n!$ façons d'ordonner $n$ objets.
term-counting~Combinaisons~$\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$ parties à $k$ éléments.
term-counting~Arrangements~$A_n^k=\dfrac{n!}{(n-k)!}$
term-counting~Triangle de Pascal~$\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$
term-counting~Binôme de Newton~$(a+b)^n=\sum_{k=0}^n\dbinom nka^kb^{n-k}$
term-counting~Nombre de parties d'un ensemble à $n$ éléments~$2^n$
term-limits~Limite d'une somme ou d'un produit~Formes déterminées, sauf $\infty-\infty$ et $0\times\infty$.
term-limits~Croissances comparées~$\lim_{+\infty}\dfrac{e^x}{x^n}=+\infty$ et $\lim_{+\infty}\dfrac{\ln x}x=0$.
term-limits~Asymptote horizontale~Si $\lim_{x\to\pm\infty}f(x)=\ell$, la droite $y=\ell$.
term-limits~Asymptote verticale~Si $\lim_{x\to a}f(x)=\pm\infty$, la droite $x=a$.
term-limits~Continuité en $a$~$\lim_{x\to a}f(x)=f(a)$
term-limits~Gendarmes pour les fonctions~Si $g\leq f\leq h$ et $g,h$ ont la même limite, $f$ aussi.
term-complex~Forme algébrique~$z=a+ib$ avec $a=\mathrm{Re}(z)$ et $b=\mathrm{Im}(z)$.
term-complex~Conjugué~$\bar z=a-ib$ et $z\bar z=a^2+b^2$.
term-complex~Module~$|z|=\sqrt{a^2+b^2}$
term-complex~Équation du second degré réelle avec $\Delta<0$~Racines conjuguées $\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$.
term-complex~Interprétation géométrique~$z=a+ib$ est l'affixe du point $M(a,b)$.
term-complex~Puissances de $i$~$i^2=-1$, $i^3=-i$, $i^4=1$.
complex~Argument~$\arg z=\theta$ où $z=|z|(\cos\theta+i\sin\theta)$.
complex~Forme exponentielle~$z=re^{i\theta}$
complex~Produit de nombres complexes~$|zz'|=|z||z'|$ et $\arg(zz')=\arg z+\arg z'$.
complex~Formules d'Euler~$\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2$ et $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$.
complex~Racines $n$-ièmes de l'unité~$e^{2ik\pi/n}$ pour $k=0,\dots,n-1$.
exp-arithmetic~Division euclidienne~$a=bq+r$ avec $0\leq r<b$.
exp-arithmetic~Congruence~$a\equiv b\pmod n\iff n\mid a-b$.
exp-arithmetic~Théorème de Bézout~$\mathrm{pgcd}(a,b)=1\iff\exists u,v,\ au+bv=1$.
exp-arithmetic~Lemme de Gauss~Si $a\mid bc$ et $\mathrm{pgcd}(a,b)=1$, alors $a\mid c$.
exp-arithmetic~Algorithme d'Euclide~$\mathrm{pgcd}(a,b)=\mathrm{pgcd}(b,r)$, répété jusqu'à un reste nul.
exp-graphs~Degré d'un sommet~Nombre d'arêtes qui en partent.
exp-graphs~Lemme des poignées de main~La somme des degrés vaut deux fois le nombre d'arêtes.
exp-graphs~Matrice d'adjacence~$a_{ij}=1$ si les sommets $i$ et $j$ sont reliés, $0$ sinon.
exp-graphs~Puissances de la matrice d'adjacence~Le coefficient $(i,j)$ de $A^n$ compte les chaînes de longueur $n$.
exp-graphs~Théorème d'Euler~Chaîne eulérienne : $0$ ou $2$ sommets de degré impair (graphe connexe).
exp-graphs~Graphe complet~$K_n$ a $\dfrac{n(n-1)}2$ arêtes.
trigonometry~Valeurs remarquables~$\cos\dfrac\pi6=\dfrac{\sqrt3}2$, $\cos\dfrac\pi4=\dfrac{\sqrt2}2$, $\cos\dfrac\pi3=\dfrac12$.
trigonometry~Formules de symétrie~$\cos(-x)=\cos x$, $\sin(-x)=-\sin x$, $\sin(\pi-x)=\sin x$.
trigonometry~Formules de duplication~$\sin2x=2\sin x\cos x$ et $\cos2x=\cos^2x-\sin^2x$.
trigonometry~Conversion en radians~$180^\circ=\pi$ rad
trigonometry~Périodicité~Le cosinus et le sinus sont $2\pi$-périodiques.
probability~Événement contraire~$P(\overline A)=1-P(A)$
probability~Indépendance de deux événements~$P(A\cap B)=P(A)P(B)$
probability~Espérance d'une variable aléatoire~$E(X)=\sum x_iP(X=x_i)$
probability~Loi des grands nombres~La fréquence se stabilise autour de la probabilité.
limits~Suite de Cauchy~$\forall\varepsilon>0,\ \exists N,\ m,n\geq N\Rightarrow|u_m-u_n|<\varepsilon$.
limits~Théorème de Bolzano-Weierstrass~Toute suite réelle bornée admet une sous-suite convergente.
limits~Suites adjacentes~$(u_n)$ croissante, $(v_n)$ décroissante et $v_n-u_n\to0$ : elles convergent vers la même limite.
continuity~Théorème de Heine~Une fonction continue sur un segment est uniformément continue.
continuity~Caractérisation séquentielle de la continuité~$f$ est continue en $a$ si et seulement si $u_n\to a\Rightarrow f(u_n)\to f(a)$.
derivative~Égalité des accroissements finis~$f(b)-f(a)=f'(c)(b-a)$ pour un $c\in]a,b[$.
derivative~Inégalité des accroissements finis~Si $|f'|\leq M$, alors $|f(b)-f(a)|\leq M|b-a|$.
derivative~Dérivée d'une réciproque~$(f^{-1})'=\dfrac1{f'\circ f^{-1}}$
integrals~Changement de variable~$\int_a^bf(\varphi(t))\varphi'(t)\,dt=\int_{\varphi(a)}^{\varphi(b)}f(u)\,du$
integrals~Inégalité de la moyenne~$\left|\int_a^bf\right|\leq(b-a)\sup|f|$
vector-spaces~Sous-espace vectoriel~Non vide, stable par somme et par multiplication par un scalaire.
vector-spaces~Somme directe~$F\cap G=\{0\}$ et $F+G=E$.
vector-spaces~Famille génératrice~Tout vecteur est combinaison linéaire des vecteurs de la famille.
vector-spaces~Famille libre~$\sum\lambda_iv_i=0$ entraîne que tous les $\lambda_i$ sont nuls.
basis~Base~Une famille à la fois libre et génératrice.
basis~Dimension~Nombre de vecteurs d'une base : il ne dépend pas de la base.
linear-maps~Application linéaire~$f(\lambda x+\mu y)=\lambda f(x)+\mu f(y)$
linear-maps~Noyau et image~$\ker f=f^{-1}(\{0\})$ et $\mathrm{Im}\,f=f(E)$.
linear-maps~Injectivité~$f$ est injective si et seulement si $\ker f=\{0\}$.
linear-maps~Lien entre dimensions~$\dim E=\dim\ker f+\mathrm{rg}\,f$
matrices~Produit matriciel~$(AB)_{ij}=\sum_kA_{ik}B_{kj}$
matrices~Déterminant d'ordre $2$~$ad-bc$
matrices~Inversibilité~$A$ est inversible si et seulement si $\det A\neq0$ ; $(AB)^{-1}=B^{-1}A^{-1}$.
matrices~Développement par cofacteurs~$\det A=\sum_j(-1)^{i+j}a_{ij}\det(A_{ij})$
eigenvalues~Valeur propre et vecteur propre~$Av=\lambda v$ avec $v\neq0$.
eigenvalues~Trace et déterminant~Somme et produit des valeurs propres, comptées avec multiplicité.
eigenvalues~Critère de diagonalisation~$\chi_A$ scindé et $\dim E_\lambda=m_\lambda$ pour chaque valeur propre.
compactness~Compact de $\mathbb R^n$~Un fermé borné.
compactness~Image d'un compact~L'image d'un compact par une application continue est un compact.
compactness~Théorème de Heine~Continue sur un compact implique uniformément continue.
polynomials~Division euclidienne~$A=BQ+R$ avec $\deg R<\deg B$.
polynomials~Racine et factorisation~$P(a)=0\iff(X-a)\mid P$.
polynomials~Racine multiple~$a$ est racine d'ordre $m$ si $P(a)=\dots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\neq0$.
polynomials~Théorème de d'Alembert-Gauss~Tout polynôme non constant de $\mathbb C[X]$ est scindé.
linear-systems~Systèmes équivalents~Les opérations élémentaires sur les lignes ne changent pas les solutions.
linear-systems~Pivot de Gauss~On échelonne le système, puis on remonte les équations.
linear-systems~Rang~Nombre de pivots d'une forme échelonnée.
linear-systems~Théorème de Rouché-Capelli~Un système est compatible si et seulement si le rang de $A$ égale celui de la matrice augmentée.
differential-equations~Équation linéaire du premier ordre~$y'+a(x)y=b(x)$ : solution particulière plus $Ce^{-A(x)}$.
differential-equations~Variation de la constante~On cherche la solution sous la forme $y=C(x)e^{-A(x)}$.
differential-equations~Second ordre à coefficients constants~On résout l'équation caractéristique $r^2+pr+q=0$.
differential-equations~Existence et unicité~Avec une condition initiale, le problème linéaire a une unique solution.
euclidean~Orthogonal d'un sous-espace~$F^\perp=\{x:\ \forall y\in F,\ \langle x,y\rangle=0\}$
euclidean~Projecteur orthogonal~$p(x)=\sum\langle x,e_i\rangle e_i$ pour une base orthonormée $(e_i)$ de $F$.
series~Série convergente~La suite des sommes partielles converge.
series~Séries de Riemann~$\sum\dfrac1{n^\alpha}$ converge si et seulement si $\alpha>1$.
series~Critère de d'Alembert~$\left|\dfrac{u_{n+1}}{u_n}\right|\to L$ : convergence si $L<1$, divergence si $L>1$.
taylor~Formule de Taylor-Young~$f(a+h)=\sum_{k\leq n}\dfrac{f^{(k)}(a)}{k!}h^k+o(h^n)$
taylor~Développements usuels~$e^x=\sum_{k\leq n}\dfrac{x^k}{k!}+o(x^n)$ et $\sin x=x-\dfrac{x^3}6+o(x^3)$.
taylor~Unicité~Un développement limité, s'il existe, est unique.
taylor~Opérations~On peut additionner, multiplier, composer et intégrer des développements limités.
multivariable~Gradient~$\nabla f=(\partial_1f,\dots,\partial_nf)$
multivariable~Point critique~Un point où $\nabla f(a)=0$.
multivariable~Théorème de Schwarz~Si $f$ est de classe $C^2$, alors $\partial_{ij}f=\partial_{ji}f$.
spe-reduction~Polynôme minimal~Polynôme unitaire de degré minimal qui annule $u$.
spe-reduction~Théorème de Cayley-Hamilton~$\chi_u(u)=0$
spe-reduction~Critère de diagonalisation~$u$ est diagonalisable si et seulement s'il a un polynôme annulateur scindé à racines simples.
spe-reduction~Lemme des noyaux~Si $P$ et $Q$ sont premiers entre eux, $\ker(PQ)(u)=\ker P(u)\oplus\ker Q(u)$.
spe-symmetric~Groupe orthogonal~$O_n(\mathbb R)$ est stable par produit et inverse ; le déterminant vaut $\pm1$.
spe-symmetric~Forme quadratique définie positive~$q(x)=x^TAx>0$ pour $x\neq0$, ce qui équivaut à des valeurs propres strictement positives.
spe-groups~Groupe~Loi interne associative, avec élément neutre et inverses.
spe-groups~Sous-groupe~Contient le neutre et est stable par produit et par inverse.
spe-groups~Théorème de Lagrange~L'ordre d'un sous-groupe divise l'ordre du groupe fini.
spe-groups~Morphisme de groupes~$f(xy)=f(x)f(y)$ ; son noyau est un sous-groupe.
spe-function-series~Convergence simple~Pour tout $x$, $f_n(x)\to f(x)$.
spe-function-series~Continuité de la limite~Une limite uniforme de fonctions continues est continue.
spe-power-series~Rayon de convergence~$R=\sup\{r\geq0:\ (a_nr^n)\text{ est bornée}\}$
spe-power-series~Lemme d'Abel~Si $(a_nz_0^n)$ est bornée, $\sum a_nz^n$ converge absolument pour $|z|<|z_0|$.
spe-power-series~Régularité~La somme est de classe $C^\infty$ sur $]-R;R[$ et se dérive terme à terme.
spe-power-series~Séries entières usuelles~$e^x=\sum\dfrac{x^n}{n!}$ et $\dfrac1{1-x}=\sum x^n$.
spe-integrals~Intégrale impropre~$\int_a^{+\infty}f=\lim_{X\to+\infty}\int_a^Xf$
spe-integrals~Intégrales de Riemann~$\int_1^{+\infty}t^{-\alpha}\,dt$ converge si et seulement si $\alpha>1$.
spe-integrals~Convergence dominée~Si $f_n\to f$ simplement et $|f_n|\leq g$ intégrable, alors $\int f_n\to\int f$.
spe-integrals~Fonction Gamma~$\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}\,dt$ et $\Gamma(n+1)=n!$.
spe-differential~Système linéaire homogène~$X'=AX$ a pour solution $X(t)=e^{tA}X_0$.
spe-differential~Exponentielle de matrice~$e^A=\sum_{k\geq0}\dfrac{A^k}{k!}$
spe-differential~Dimension des solutions~L'espace des solutions de $X'=AX$ est de dimension $n$.
spe-differential~Stabilité asymptotique~Toutes les valeurs propres de $A$ ont une partie réelle strictement négative.
`;
const count = {};
for (const line of auto.split("\n").filter(l => l.trim())) {
  const [topic, question, answer] = line.split("~");
  count[topic] = (count[topic] || 0) + 1;
  window.AUTOMATISMES.push({ id: "q-" + topic + "-x" + count[topic], topic, question, answer });
}
const known = new Set(window.FLASHCARDS.map(c => c.front));
for (const line of cards.split("\n").filter(l => l.trim())) {
  const [topic, front, back] = line.split("~");
  if (!known.has(front)) { known.add(front); window.FLASHCARDS.push({ topic, front, back }); }
}

/* Les probabilités forment un domaine à part, ni analyse ni algèbre, à tous les niveaux. */
const PROBA = new Set(["sec-probability", "pre-probability", "term-probability", "probability"]);
for (const t of window.TOPICS) if (PROBA.has(t.id)) {
  t.category = "Probabilités";
  t.chapter = t.chapter.replace(/^Analyse — /, "Probabilités — ");
}
for (const e of window.EXERCISES) if (PROBA.has(e.topic)) e.category = "Probabilités";
})();
