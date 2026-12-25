/* Fiches de révision de Première, de Terminale et de l'option Maths expertes (voir fiches.js pour le format). */
(function (root) {
"use strict";
const { fiche } = root.MathEvoFichesData || require("./fiches.js"), R = String.raw;

/* ───────── Première ───────── */
fiche("pre-quadratic", R`
Forme développée :: f(x)=ax^2+bx+c :: $a\neq0$
Forme canonique :: f(x)=a(x-\alpha)^2+\beta :: $\alpha=-\dfrac b{2a}$ et $\beta=f(\alpha)$
Sommet de la parabole :: S(\alpha\,;\beta) :: axe de symétrie $x=\alpha$ ; minimum si $a>0$, maximum si $a<0$
Discriminant :: \Delta=b^2-4ac
Racines :: x_1=\dfrac{-b-\sqrt\Delta}{2a}\qquad x_2=\dfrac{-b+\sqrt\Delta}{2a} :: $\Delta>0$
Racine double :: x_0=-\dfrac b{2a} :: $\Delta=0$ ; aucune racine réelle si $\Delta<0$
Forme factorisée :: f(x)=a(x-x_1)(x-x_2) :: $\Delta>0$ ; $f(x)=a(x-x_0)^2$ si $\Delta=0$
Somme et produit des racines :: x_1+x_2=-\dfrac ba\qquad x_1x_2=\dfrac ca
Signe du trinôme :: « du signe de $a$ à l’extérieur des racines, du signe contraire entre elles » :: toujours du signe de $a$ si $\Delta<0$`);
fiche("pre-sequences", R`
Suite arithmétique :: u_{n+1}=u_n+r\qquad u_n=u_0+nr :: $r$ : raison ; aussi $u_n=u_p+(n-p)r$
Suite géométrique :: u_{n+1}=q\,u_n\qquad u_n=u_0\,q^n :: $q$ : raison ; aussi $u_n=u_p\,q^{n-p}$ si $q\neq0$
Somme des premiers entiers :: 1+2+\dots+n=\dfrac{n(n+1)}2
Somme de termes d’une suite arithmétique :: \text{nombre de termes}\times\dfrac{\text{premier}+\text{dernier}}2
Somme des puissances :: 1+q+q^2+\dots+q^n=\dfrac{1-q^{n+1}}{1-q} :: $q\neq1$
Somme de termes d’une suite géométrique :: \text{premier terme}\times\dfrac{1-q^{\text{nombre de termes}}}{1-q} :: $q\neq1$
Sens de variation :: « signe de $u_{n+1}-u_n$ » :: ou variations de $f$ sur $[0\,;+\infty[$ si $u_n=f(n)$
Évolution de t % à chaque étape :: q=1+\dfrac t{100} :: $t$ négatif pour une baisse`);
fiche("pre-derivative", R`
Taux de variation :: \dfrac{f(a+h)-f(a)}h :: $h\neq0$ ; pente de la sécante
Nombre dérivé :: f'(a)=\displaystyle\lim_{h\to0}\dfrac{f(a+h)-f(a)}h :: pente de la tangente
Tangente en a :: y=f'(a)(x-a)+f(a)
Dérivées usuelles :: (x^n)'=nx^{n-1}\qquad\left(\dfrac1x\right)'=-\dfrac1{x^2}\qquad(\sqrt x)'=\dfrac1{2\sqrt x} :: $\sqrt x$ n’est dérivable que sur $]0\,;+\infty[$
Somme, multiple :: (u+v)'=u'+v'\qquad(ku)'=ku'
Produit :: (uv)'=u'v+uv'
Quotient :: \left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}\qquad\left(\dfrac1v\right)'=-\dfrac{v'}{v^2} :: là où $v$ ne s’annule pas
Fonction de ax + b :: \big(g(ax+b)\big)'=a\,g'(ax+b)
Variations :: « $f'>0$ : $f$ croissante ; $f'<0$ : $f$ décroissante » :: sur un intervalle
Extremum :: « $f'$ s’annule en changeant de signe »`);
fiche("pre-exponential", R`
Définition :: f'=f\ \text{et}\ f(0)=1 :: la seule fonction qui vérifie les deux
Produit :: e^{a+b}=e^a\times e^b
Quotient, inverse :: e^{a-b}=\dfrac{e^a}{e^b}\qquad e^{-a}=\dfrac1{e^a}
Puissance :: \left(e^a\right)^n=e^{na}
Signe et variations :: e^x>0 :: strictement croissante sur $\mathbb R$
Équations, inéquations :: e^a=e^b\iff a=b\qquad e^a<e^b\iff a<b
Dérivée :: \left(e^{ax+b}\right)'=a\,e^{ax+b}
Radians :: \pi\ \text{rad}=180^\circ
Relation fondamentale :: \cos^2x+\sin^2x=1
Valeurs remarquables :: \cos\dfrac\pi6=\dfrac{\sqrt3}2\quad\cos\dfrac\pi4=\dfrac{\sqrt2}2\quad\cos\dfrac\pi3=\dfrac12 :: $\sin\dfrac\pi6=\dfrac12$, $\sin\dfrac\pi4=\dfrac{\sqrt2}2$, $\sin\dfrac\pi3=\dfrac{\sqrt3}2$
Angles opposés, supplémentaires :: \cos(-x)=\cos x\quad\sin(-x)=-\sin x\quad\cos(\pi-x)=-\cos x\quad\sin(\pi-x)=\sin x`);
fiche("pre-scalar", R`
Avec un angle :: \vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)
Avec des coordonnées :: \vec u\cdot\vec v=xx'+yy' :: repère orthonormé
Avec un projeté :: \overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH} :: $H$ : projeté orthogonal de $C$ sur $(AB)$ ; vaut $\pm AB\times AH$
Vecteurs orthogonaux :: \vec u\cdot\vec v=0
Carré scalaire :: \vec u\cdot\vec u=\|\vec u\|^2
Norme d’une somme :: \|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2
Formule d’Al-Kashi :: a^2=b^2+c^2-2bc\cos\widehat A :: $a=BC$, $b=CA$, $c=AB$
Cercle de diamètre [AB] :: \overrightarrow{MA}\cdot\overrightarrow{MB}=0 :: ensemble des points $M$
Avec le milieu I de [AB] :: \overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\dfrac{AB^2}4`);
fiche("pre-geometry", R`
Droite ax + by + c = 0 :: « vecteur normal $\vec n(a\,;b)$, vecteur directeur $\vec u(-b\,;a)$ »
Droite passant par A, de normale n :: \overrightarrow{AM}\cdot\vec n=0
Droites perpendiculaires :: \vec n\cdot\vec n\,'=0 :: ou $mm'=-1$ pour les coefficients directeurs
Cercle de centre Ω et de rayon R :: (x-x_\Omega)^2+(y-y_\Omega)^2=R^2
Retrouver centre et rayon :: x^2-2ax=(x-a)^2-a^2 :: on complète les carrés en $x$ et en $y$
Projeté orthogonal H de M sur d :: « $H\in d$ et $\overrightarrow{MH}$ colinéaire à $\vec n$ » :: $MH$ est la plus courte distance de $M$ à $d$
Tangente au cercle en A :: \overrightarrow{AM}\cdot\overrightarrow{\Omega A}=0 :: elle est perpendiculaire au rayon
Cercle et droite :: « on compare la distance du centre à la droite avec le rayon »`);
fiche("pre-probability", R`
Probabilité conditionnelle :: P_A(B)=\dfrac{P(A\cap B)}{P(A)} :: $P(A)\neq0$
Intersection :: P(A\cap B)=P(A)\times P_A(B) :: produit le long d’un chemin de l’arbre
Probabilités totales :: P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)
Événements indépendants :: P(A\cap B)=P(A)\times P(B) :: équivaut à $P_A(B)=P(B)$ si $P(A)\neq0$
Espérance :: E(X)=\sum x_i\,P(X=x_i) :: gain moyen à long terme
Variance :: V(X)=\sum\left(x_i-E(X)\right)^2P(X=x_i)=E\left(X^2\right)-E(X)^2
Écart type :: \sigma(X)=\sqrt{V(X)}
Transformation affine :: E(aX+b)=a\,E(X)+b\qquad V(aX+b)=a^2\,V(X)`);

/* ───────── Terminale : analyse ───────── */
fiche("term-sequences", R`
Raisonnement par récurrence :: « initialisation, hérédité (de $n$ à $n+1$), conclusion »
Limite de qⁿ :: « $0$ si $-1<q<1$ ; $+\infty$ si $q>1$ ; pas de limite si $q\leqslant-1$ »
Comparaison :: u_n\geqslant v_n\ \text{et}\ v_n\to+\infty\implies u_n\to+\infty :: à partir d’un certain rang
Théorème des gendarmes :: v_n\leqslant u_n\leqslant w_n,\ v_n\to\ell,\ w_n\to\ell\implies u_n\to\ell
Convergence monotone :: « croissante et majorée, elle converge ; croissante et non majorée, elle tend vers $+\infty$ » :: de même pour décroissante et minorée
Formes indéterminées :: \infty-\infty\qquad0\times\infty\qquad\dfrac\infty\infty\qquad\dfrac00
Suite uₙ₊₁ = f(uₙ) :: \ell=f(\ell) :: si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$
Suite uₙ₊₁ = auₙ + b :: v_n=u_n-c\ \text{est géométrique de raison}\ a :: $a\neq1$ et $c=\dfrac b{1-a}$
Inégalité de Bernoulli :: (1+a)^n\geqslant1+na :: $a>-1$ et $n$ entier naturel
Somme infinie :: 1+q+q^2+\dots+q^n\to\dfrac1{1-q} :: $-1<q<1$`);
fiche("term-limits", R`
Limites de l’exponentielle :: \displaystyle\lim_{x\to+\infty}e^x=+\infty\qquad\lim_{x\to-\infty}e^x=0
Croissances comparées :: \displaystyle\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty\qquad\lim_{x\to-\infty}x^ne^x=0
Polynôme en l’infini :: « même limite que son terme de plus haut degré »
Quotient de polynômes en l’infini :: « même limite que le quotient des termes de plus haut degré »
Asymptote horizontale :: y=\ell\ \text{quand}\ \displaystyle\lim_{x\to\pm\infty}f(x)=\ell
Asymptote verticale :: x=a\ \text{quand}\ \displaystyle\lim_{x\to a}f(x)=\pm\infty
Fonction continue en a :: \displaystyle\lim_{x\to a}f(x)=f(a) :: dérivable entraîne continue, mais pas l’inverse
Valeurs intermédiaires :: « $f$ continue sur $[a\,;b]$ prend toutes les valeurs entre $f(a)$ et $f(b)$ »
Solution unique de f(x) = k :: « $f$ continue et strictement monotone, $k$ entre les valeurs aux bornes »
Deux nombres dérivés utiles :: \displaystyle\lim_{x\to0}\dfrac{e^x-1}x=1\qquad\lim_{x\to0}\dfrac{\sin x}x=1`);
fiche("term-functions", R`
Fonction composée :: (v\circ u)'=u'\times(v'\circ u)
Puissance, racine :: (u^n)'=n\,u'\,u^{n-1}\qquad(\sqrt u)'=\dfrac{u'}{2\sqrt u} :: $u>0$ pour la racine
Exponentielle, logarithme :: (e^u)'=u'e^u\qquad(\ln u)'=\dfrac{u'}u :: $u>0$ pour le logarithme
Tangente en a :: y=f'(a)(x-a)+f(a)
Fonction convexe :: f''\geqslant0\iff f'\ \text{croissante} :: la courbe est au-dessus de ses tangentes et sous ses cordes
Fonction concave :: f''\leqslant0\iff f'\ \text{décroissante} :: la courbe est sous ses tangentes et au-dessus de ses cordes
Point d’inflexion :: « $f''$ s’annule en changeant de signe » :: la courbe y traverse sa tangente
Inégalités par convexité :: e^x\geqslant1+x\qquad\ln x\leqslant x-1 :: tangente en $0$, tangente en $1$`);
fiche("term-logarithm", R`
Définition :: \ln x=y\iff x=e^y :: $x>0$
Valeurs à connaître :: \ln1=0\qquad\ln e=1\qquad\ln(e^x)=x\qquad e^{\ln x}=x :: $x>0$ pour la dernière
Produit, quotient :: \ln(ab)=\ln a+\ln b\qquad\ln\dfrac ab=\ln a-\ln b :: $a>0$ et $b>0$
Inverse, puissance, racine :: \ln\dfrac1a=-\ln a\qquad\ln a^n=n\ln a\qquad\ln\sqrt a=\dfrac12\ln a :: $a>0$
Dérivée :: (\ln x)'=\dfrac1x\qquad(\ln u)'=\dfrac{u'}u :: $x>0$, $u>0$
Sens de variation :: \ln a<\ln b\iff a<b :: $a>0$ et $b>0$
Signe :: \ln x<0\iff0<x<1
Limites :: \displaystyle\lim_{x\to0^+}\ln x=-\infty\qquad\lim_{x\to+\infty}\ln x=+\infty
Croissances comparées :: \displaystyle\lim_{x\to+\infty}\dfrac{\ln x}x=0\qquad\lim_{x\to0^+}x\ln x=0
Trouver un rang :: q^n<\varepsilon\iff n>\dfrac{\ln\varepsilon}{\ln q} :: $0<q<1$ : $\ln q<0$, donc le sens change`);
fiche("term-integrals", R`
Primitives usuelles :: x^n\to\dfrac{x^{n+1}}{n+1}\quad\dfrac1x\to\ln x\quad\dfrac1{\sqrt x}\to2\sqrt x\quad e^x\to e^x :: $n\neq-1$ ; $x>0$ pour $\dfrac1x$ et $\dfrac1{\sqrt x}$
Sinus et cosinus :: \cos x\to\sin x\qquad\sin x\to-\cos x
Formes à reconnaître :: u'e^u\to e^u\quad\dfrac{u'}u\to\ln|u|\quad u'u^n\to\dfrac{u^{n+1}}{n+1} :: $n\neq-1$
Calcul d’une intégrale :: \displaystyle\int_a^bf(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a) :: $F$ : une primitive de $f$, continue
Relation de Chasles :: \displaystyle\int_a^bf+\int_b^cf=\int_a^cf
Linéarité :: \displaystyle\int_a^b(\lambda f+\mu g)=\lambda\int_a^bf+\mu\int_a^bg
Croissance :: f\leqslant g\ \text{sur}\ [a\,;b]\implies\displaystyle\int_a^bf\leqslant\int_a^bg :: $a\leqslant b$
Valeur moyenne :: \mu=\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx
Intégration par parties :: \displaystyle\int_a^bu'v=\Big[uv\Big]_a^b-\int_a^buv'
Aire entre deux courbes :: \displaystyle\int_a^b\left(f(x)-g(x)\right)dx :: si $f\geqslant g$ sur $[a\,;b]$, en unités d’aire`);
fiche("term-differential", R`
Équation y′ = ay :: y=C\,e^{ax} :: $C$ réel quelconque
Équation y′ = ay + b :: y=C\,e^{ax}-\dfrac ba :: $a\neq0$ ; $-\dfrac ba$ est la solution constante
Équation y′ = ay + f :: y=y_p+C\,e^{ax} :: $y_p$ : une solution particulière
Condition initiale :: « elle fixe $C$ : une seule solution vérifie $y(x_0)=y_0$ »
Comportement en +∞ :: « $a<0$ : retour à l’équilibre $-\dfrac ba$ ; $a>0$ : la solution s’en éloigne, sauf si $C=0$ »
Demi-vie :: T=\dfrac{\ln2}\lambda :: pour $y'=-\lambda y$ avec $\lambda>0$
Vérifier une solution :: « on dérive et on remplace dans l’équation »`);
fiche("trigonometry", R`
Relation fondamentale :: \cos^2x+\sin^2x=1
Parité et période :: \cos(-x)=\cos x\quad\sin(-x)=-\sin x\quad\cos(x+2\pi)=\cos x\quad\sin(x+2\pi)=\sin x
Angles associés :: \cos(\pi-x)=-\cos x\quad\sin(\pi-x)=\sin x\quad\cos\left(\dfrac\pi2-x\right)=\sin x\quad\sin\left(\dfrac\pi2-x\right)=\cos x
Addition :: \cos(a+b)=\cos a\cos b-\sin a\sin b\qquad\sin(a+b)=\sin a\cos b+\cos a\sin b
Duplication :: \cos2a=2\cos^2a-1=1-2\sin^2a\qquad\sin2a=2\sin a\cos a
Équation cos x = cos a :: x=a+2k\pi\ \text{ou}\ x=-a+2k\pi :: $k\in\mathbb Z$
Équation sin x = sin a :: x=a+2k\pi\ \text{ou}\ x=\pi-a+2k\pi :: $k\in\mathbb Z$
Dérivées :: (\sin x)'=\cos x\qquad(\cos x)'=-\sin x
Composées :: (\sin u)'=u'\cos u\qquad(\cos u)'=-u'\sin u
Valeurs remarquables :: \cos\dfrac\pi6=\dfrac{\sqrt3}2\quad\cos\dfrac\pi4=\dfrac{\sqrt2}2\quad\cos\dfrac\pi3=\dfrac12\quad\cos\dfrac\pi2=0`);

/* ───────── Terminale : algèbre, géométrie, probabilités ───────── */
fiche("term-equations", R`
Discriminant :: \Delta=b^2-4ac :: pour $ax^2+bx+c=0$, $a\neq0$
Racines :: x=\dfrac{-b\pm\sqrt\Delta}{2a} :: $\Delta\geqslant0$
Factorisation :: ax^2+bx+c=a(x-x_1)(x-x_2)
Somme et produit :: x_1+x_2=-\dfrac ba\qquad x_1x_2=\dfrac ca
Racine évidente d’un polynôme :: P(\alpha)=0\iff P(x)=(x-\alpha)\,Q(x) :: le degré de $Q$ baisse de $1$
Identité générale :: x^n-a^n=(x-a)\left(x^{n-1}+ax^{n-2}+\dots+a^{n-1}\right)
Nombre de racines :: « un polynôme non nul de degré $n$ a au plus $n$ racines »
Équation bicarrée :: « on pose $X=x^2$, puis on ne garde que les $X\geqslant0$ »
Équation en eˣ ou en ln x :: « on pose $X=e^x$ (avec $X>0$) ou $X=\ln x$ (avec $x>0$) »`);
fiche("term-vectors", R`
Produit scalaire :: \vec u\cdot\vec v=xx'+yy'+zz' :: repère orthonormé ; nul si et seulement si $\vec u\perp\vec v$
Norme, distance :: \|\vec u\|=\sqrt{x^2+y^2+z^2}\qquad AB=\|\overrightarrow{AB}\|
Représentation paramétrique :: \begin{cases}x=x_A+at\\y=y_A+bt\\z=z_A+ct\end{cases} :: droite passant par $A$, dirigée par $\vec u(a\,;b\,;c)$, $t\in\mathbb R$
Équation d’un plan :: ax+by+cz+d=0 :: vecteur normal $\vec n(a\,;b\,;c)$
Plan passant par A, de normale n :: \overrightarrow{AM}\cdot\vec n=0
Droite orthogonale à un plan :: « son vecteur directeur est orthogonal à deux vecteurs non colinéaires du plan »
Droite et plan parallèles :: \vec u\cdot\vec n=0 :: strictement, ou droite contenue dans le plan
Plans perpendiculaires :: \vec n\cdot\vec n\,'=0
Vecteurs coplanaires :: \vec w=\lambda\vec u+\mu\vec v :: $\vec u$ et $\vec v$ non colinéaires
Distance d’un point à un plan :: \dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}} :: longueur $MH$, $H$ projeté orthogonal de $M$`);
fiche("term-counting", R`
Principe multiplicatif :: « $a$ choix puis $b$ choix donnent $a\times b$ possibilités »
Principe additif :: « des cas qui s’excluent s’additionnent »
Listes de k éléments :: n^k :: ordre, répétitions possibles
Listes sans répétition :: n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!} :: ordre, éléments distincts, $k\leqslant n$
Permutations :: n! :: ranger $n$ éléments distincts
Combinaisons :: \dbinom nk=\dfrac{n!}{k!\,(n-k)!} :: sans ordre, sans répétition
Symétrie :: \dbinom nk=\dbinom n{n-k}
Relation de Pascal :: \dbinom nk+\dbinom n{k+1}=\dbinom{n+1}{k+1}
Nombre de parties :: \displaystyle\sum_{k=0}^n\dbinom nk=2^n
Formule du binôme :: (a+b)^n=\displaystyle\sum_{k=0}^n\dbinom nk a^kb^{n-k}`);
fiche("term-probability", R`
Épreuve de Bernoulli :: E(X)=p\qquad V(X)=p(1-p)
Loi binomiale :: P(X=k)=\dbinom nk p^k(1-p)^{n-k} :: $n$ épreuves identiques et indépendantes, succès de probabilité $p$
Espérance et variance :: E(X)=np\qquad V(X)=np(1-p)\qquad\sigma(X)=\sqrt{np(1-p)}
Au moins un succès :: P(X\geqslant1)=1-(1-p)^n
Somme de variables aléatoires :: E(X+Y)=E(X)+E(Y)
Variance d’une somme :: V(X+Y)=V(X)+V(Y) :: si $X$ et $Y$ sont indépendantes
Moyenne d’un échantillon :: E(M_n)=\mu\qquad V(M_n)=\dfrac Vn :: $V$ : variance d’une seule variable
Bienaymé-Tchebychev :: P\left(|X-E(X)|\geqslant\delta\right)\leqslant\dfrac{V(X)}{\delta^2} :: $\delta>0$
Inégalité de concentration :: P\left(|M_n-\mu|\geqslant\delta\right)\leqslant\dfrac V{n\,\delta^2}
Loi des grands nombres :: P\left(|M_n-\mu|\geqslant\delta\right)\to0 :: quand $n\to+\infty$`);
fiche("probability", R`
Réunion :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
Contraire :: P(\overline A)=1-P(A)
Probabilité conditionnelle :: P_A(B)=\dfrac{P(A\cap B)}{P(A)} :: $P(A)\neq0$
Probabilités totales :: P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)
Formule de Bayes :: P_B(A)=\dfrac{P(A)\,P_A(B)}{P(B)} :: $P(A)\neq0$ et $P(B)\neq0$
Indépendance :: P(A\cap B)=P(A)\,P(B)
Espérance, variance :: E(X)=\sum x_iP(X=x_i)\qquad V(X)=E\left(X^2\right)-E(X)^2
Loi binomiale :: P(X=k)=\dbinom nk p^k(1-p)^{n-k} :: $E(X)=np$ et $V(X)=np(1-p)$`);

/* ───────── Maths expertes ───────── */
fiche("term-complex", R`
Forme algébrique :: z=a+ib\qquad i^2=-1 :: $a=\operatorname{Re}(z)$, $b=\operatorname{Im}(z)$, réels
Égalité :: a+ib=a'+ib'\iff a=a'\ \text{et}\ b=b'
Conjugué :: \overline z=a-ib\qquad\overline{z+z'}=\overline z+\overline{z'}\qquad\overline{zz'}=\overline z\,\overline{z'}
Réel, imaginaire pur :: z\in\mathbb R\iff\overline z=z\qquad z\in i\mathbb R\iff\overline z=-z
Module :: |z|=\sqrt{a^2+b^2}\qquad z\overline z=|z|^2
Inverse :: \dfrac1z=\dfrac{\overline z}{|z|^2} :: $z\neq0$
Second degré à coefficients réels :: z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a} :: $\Delta<0$ : deux solutions conjuguées
Factorisation :: z^n-a^n=(z-a)\left(z^{n-1}+az^{n-2}+\dots+a^{n-1}\right)
Nombre de racines :: « un polynôme non nul de degré $n$ a au plus $n$ racines complexes »
Formule du binôme :: (a+b)^n=\displaystyle\sum_{k=0}^n\dbinom nk a^kb^{n-k}`);
fiche("complex", R`
Forme trigonométrique :: z=|z|\left(\cos\theta+i\sin\theta\right) :: $\theta=\arg z$, défini à $2\pi$ près, $z\neq0$
Forme exponentielle :: z=|z|\,e^{i\theta}\qquad e^{i\theta}=\cos\theta+i\sin\theta
Produit :: |zz'|=|z|\,|z'|\qquad\arg(zz')=\arg z+\arg z'\ [2\pi]
Quotient :: \left|\dfrac z{z'}\right|=\dfrac{|z|}{|z'|}\qquad\arg\dfrac z{z'}=\arg z-\arg z'\ [2\pi]
Formule de Moivre :: (\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta
Formules d’Euler :: \cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2\qquad\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}
Racines n-ièmes de l’unité :: z^n=1\iff z=e^{2ik\pi/n} :: $k=0,\,1,\dots,\,n-1$
Distance :: AB=|z_B-z_A|
Angle :: \left(\overrightarrow{AB},\overrightarrow{AC}\right)=\arg\dfrac{z_C-z_A}{z_B-z_A}\ [2\pi] :: $A$, $B$, $C$ avec $A\neq B$ et $A\neq C$`);
fiche("exp-arithmetic", R`
Division euclidienne :: a=bq+r\qquad0\leqslant r<b :: $a\in\mathbb Z$, $b\in\mathbb N^*$ ; $(q,r)$ unique
Congruence :: a\equiv b\ [n]\iff n\ \text{divise}\ a-b
Calculer avec des congruences :: a\equiv b,\ c\equiv d\ [n]\implies a+c\equiv b+d,\ ac\equiv bd,\ a^k\equiv b^k\ [n]
Algorithme d’Euclide :: \operatorname{PGCD}(a,b)=\operatorname{PGCD}(b,r) :: $r$ : reste de $a$ par $b$ ; le PGCD est le dernier reste non nul
Théorème de Bézout :: a\wedge b=1\iff\exists\,(u,v)\in\mathbb Z^2,\ au+bv=1
Théorème de Gauss :: a\mid bc\ \text{et}\ a\wedge b=1\implies a\mid c
Équation ax + by = c :: « elle a des solutions entières si et seulement si $\operatorname{PGCD}(a,b)$ divise $c$ »
Inverse modulo n :: « $a$ est inversible modulo $n$ si et seulement si $a\wedge n=1$ »
Petit théorème de Fermat :: a^p\equiv a\ [p] :: $p$ premier ; $a^{p-1}\equiv1\ [p]$ si $p$ ne divise pas $a$
Nombres premiers :: « il y en a une infinité ; $n$ composé a un diviseur premier $p\leqslant\sqrt n$ »`);
fiche("exp-graphs", R`
Produit de matrices :: (AB)_{ij}=\displaystyle\sum_ka_{ik}b_{kj} :: ligne par colonne ; en général $AB\neq BA$
Inverse d’une matrice 2 × 2 :: \begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} :: $ad-bc\neq0$
Système linéaire :: AX=B\iff X=A^{-1}B :: $A$ inversible
Matrice d’adjacence :: « le coefficient $(i,j)$ de $M^n$ compte les chaînes de longueur $n$ de $i$ à $j$ »
Somme des degrés :: \displaystyle\sum_s\deg(s)=2\times\text{nombre d’arêtes} :: graphe non orienté
Chaîne eulérienne :: « graphe connexe avec $0$ ou $2$ sommets de degré impair » :: cycle eulérien : aucun sommet de degré impair
Chaîne de Markov :: \pi_{n+1}=\pi_nP\qquad\pi_n=\pi_0P^n :: $P$ : matrice de transition, sommes des lignes égales à $1$
État stable :: \pi P=\pi :: $\pi$ ligne de somme $1$
Suite de matrices :: U_{n+1}=AU_n+B\implies U_n=A^n(U_0-L)+L :: si $L$ vérifie $L=AL+B$`);

if (typeof module !== "undefined" && module.exports) module.exports = root.MathEvoFichesData;
})(typeof globalThis !== "undefined" ? globalThis : this);
