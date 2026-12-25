/* Fiches de révision de Licence 1, de Sup et de Spé (voir fiches.js pour le format). */
(function (root) {
"use strict";
const { fiche } = root.MathEvoFichesData || require("./fiches.js"), R = String.raw;

/* ───────── Licence 1 et Sup : analyse ───────── */
fiche("limits", R`
Convergence vers ℓ :: \forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\geqslant N,\ |u_n-\ell|\leqslant\varepsilon
Limite +∞ :: \forall A\in\mathbb R,\ \exists N\in\mathbb N,\ \forall n\geqslant N,\ u_n\geqslant A
Convergente donc bornée :: « la réciproque est fausse : $u_n=(-1)^n$ »
Convergence monotone :: « croissante et majorée : elle converge vers $\sup u_n$ »
Suites adjacentes :: (u_n)\nearrow,\ (v_n)\searrow,\ v_n-u_n\to0\implies\text{même limite}
Bolzano-Weierstrass :: « toute suite réelle bornée a une sous-suite convergente »
Limite d’une fonction en a :: \forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in D,\ |x-a|\leqslant\delta\implies|f(x)-\ell|\leqslant\varepsilon
Caractérisation séquentielle :: « $f(x)\to\ell$ en $a$ si et seulement si $f(x_n)\to\ell$ pour toute suite $x_n\to a$ »
Croissances comparées :: (\ln n)^\alpha\ll n^\beta\ll a^n\ll n! :: $\alpha>0$, $\beta>0$, $a>1$ ; $\ll$ : le quotient tend vers $0$
Équivalents en 0 :: \sin x\sim x\quad e^x-1\sim x\quad\ln(1+x)\sim x\quad1-\cos x\sim\dfrac{x^2}2`);
fiche("continuity", R`
Continuité en a :: \forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in D,\ |x-a|\leqslant\delta\implies|f(x)-f(a)|\leqslant\varepsilon
Avec des suites :: « $x_n\to a$ entraîne $f(x_n)\to f(a)$ » :: pour nier : une seule suite suffit
Valeurs intermédiaires :: « $f$ continue sur $[a\,;b]$ prend toutes les valeurs entre $f(a)$ et $f(b)$ » :: l’image d’un intervalle est un intervalle
Existence d’un zéro :: f(a)\,f(b)\leqslant0\implies\exists c\in[a\,;b],\ f(c)=0 :: $f$ continue
Théorème des bornes :: « une fonction continue sur un segment est bornée et atteint ses bornes »
Bijection :: « continue et strictement monotone sur $I$ : bijection de $I$ sur $f(I)$, de réciproque continue »
Théorème de Heine :: « continue sur un segment, donc uniformément continue »
Fonction lipschitzienne :: |f(x)-f(y)|\leqslant K|x-y| :: entraîne l’uniforme continuité
Prolongement par continuité :: « on pose $f(a)=\ell$ si $f(x)\to\ell$ quand $x\to a$ »`);
fiche("derivative", R`
Développement à l’ordre 1 :: f(a+h)=f(a)+h\,f'(a)+o(h)
Composée :: (g\circ f)'=f'\times(g'\circ f)
Réciproque :: \left(f^{-1}\right)'(y)=\dfrac1{f'\left(f^{-1}(y)\right)} :: là où $f'$ ne s’annule pas
Dérivées usuelles :: \arctan'x=\dfrac1{1+x^2}\quad\arcsin'x=\dfrac1{\sqrt{1-x^2}}\quad\arccos'x=\dfrac{-1}{\sqrt{1-x^2}}\quad\tan'x=1+\tan^2x
Théorème de Rolle :: f(a)=f(b)\implies\exists c\in\,]a\,;b[,\ f'(c)=0 :: $f$ continue sur $[a\,;b]$, dérivable sur $]a\,;b[$
Accroissements finis :: \exists c\in\,]a\,;b[,\ f(b)-f(a)=f'(c)(b-a) :: mêmes hypothèses
Inégalité des accroissements finis :: |f'|\leqslant K\implies|f(x)-f(y)|\leqslant K|x-y| :: sur un intervalle
Extremum local :: « à l’intérieur de l’intervalle, il impose $f'(a)=0$ » :: la réciproque est fausse : $x^3$ en $0$
Formule de Leibniz :: (fg)^{(n)}=\displaystyle\sum_{k=0}^n\dbinom nk f^{(k)}g^{(n-k)}
Limite de la dérivée :: « $f$ continue en $a$ et $f'(x)\to\ell$ en $a$ : alors $f'(a)=\ell$ »`);
fiche("integrals", R`
Théorème fondamental :: F(x)=\displaystyle\int_a^xf(t)\,dt\implies F'=f :: $f$ continue
Intégration par parties :: \displaystyle\int_a^bu'v=\Big[uv\Big]_a^b-\int_a^buv' :: $u$, $v$ de classe $C^1$
Changement de variable :: \displaystyle\int_a^bf\left(\varphi(t)\right)\varphi'(t)\,dt=\int_{\varphi(a)}^{\varphi(b)}f(x)\,dx :: $\varphi$ de classe $C^1$, $f$ continue
Sommes de Riemann :: \dfrac{b-a}n\displaystyle\sum_{k=0}^{n-1}f\left(a+k\,\dfrac{b-a}n\right)\to\int_a^bf
Inégalité triangulaire :: \left|\displaystyle\int_a^bf\right|\leqslant\int_a^b|f| :: $a\leqslant b$
Cauchy-Schwarz :: \left(\displaystyle\int_a^bfg\right)^2\leqslant\int_a^bf^2\times\int_a^bg^2
Primitives utiles :: \ln x\to x\ln x-x\quad\dfrac1{x^2+a^2}\to\dfrac1a\arctan\dfrac xa\quad\dfrac1{\sqrt{1-x^2}}\to\arcsin x\quad\tan x\to-\ln|\cos x| :: $a\neq0$
Riemann en +∞ :: \displaystyle\int_1^{+\infty}\dfrac{dx}{x^\alpha}\ \text{converge}\iff\alpha>1
Riemann en 0 :: \displaystyle\int_0^1\dfrac{dx}{x^\alpha}\ \text{converge}\iff\alpha<1
Fonction positive et continue :: \displaystyle\int_a^bf=0\implies f=0 :: $a<b$, $f\geqslant0$ continue`);
fiche("taylor", R`
Taylor-Young :: f(a+h)=\displaystyle\sum_{k=0}^n\dfrac{f^{(k)}(a)}{k!}\,h^k+o(h^n) :: $f$ de classe $C^n$
Reste intégral :: f(x)=\displaystyle\sum_{k=0}^n\dfrac{f^{(k)}(a)}{k!}(x-a)^k+\int_a^x\dfrac{(x-t)^n}{n!}f^{(n+1)}(t)\,dt :: $f$ de classe $C^{n+1}$
Inégalité de Taylor-Lagrange :: \left|R_n\right|\leqslant\dfrac{M\,|x-a|^{n+1}}{(n+1)!} :: $|f^{(n+1)}|\leqslant M$ entre $a$ et $x$
Exponentielle :: e^x=1+x+\dfrac{x^2}2+\dots+\dfrac{x^n}{n!}+o(x^n)
Cosinus, sinus :: \cos x=1-\dfrac{x^2}2+\dfrac{x^4}{24}+o(x^5)\qquad\sin x=x-\dfrac{x^3}6+\dfrac{x^5}{120}+o(x^6)
Logarithme :: \ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3-\dots+(-1)^{n-1}\dfrac{x^n}n+o(x^n)
Inverse :: \dfrac1{1-x}=1+x+x^2+\dots+x^n+o(x^n)
Puissance :: (1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}2x^2+o(x^2) :: $\sqrt{1+x}=1+\dfrac x2-\dfrac{x^2}8+o(x^2)$
Tangente, arctangente :: \tan x=x+\dfrac{x^3}3+o(x^4)\qquad\arctan x=x-\dfrac{x^3}3+o(x^4)`);
fiche("series", R`
Condition nécessaire :: \sum u_n\ \text{converge}\implies u_n\to0 :: la réciproque est fausse : $\sum\dfrac1n$
Série géométrique :: \displaystyle\sum_{n=0}^{+\infty}q^n=\dfrac1{1-q} :: si et seulement si $|q|<1$
Série de Riemann :: \displaystyle\sum\dfrac1{n^\alpha}\ \text{converge}\iff\alpha>1
Comparaison :: 0\leqslant u_n\leqslant v_n\ \text{et}\ \sum v_n\ \text{converge}\implies\sum u_n\ \text{converge}
Équivalents :: u_n\sim v_n\implies\text{même nature} :: termes de signe constant à partir d’un certain rang
Règle de d’Alembert :: \left|\dfrac{u_{n+1}}{u_n}\right|\to\ell :: $\ell<1$ : convergence absolue ; $\ell>1$ : divergence ; $\ell=1$ : on ne conclut pas
Convergence absolue :: \sum|u_n|\ \text{converge}\implies\sum u_n\ \text{converge}
Séries alternées :: « $\sum(-1)^na_n$ converge si $(a_n)$ décroît vers $0$ » :: reste : $|R_n|\leqslant a_{n+1}$
Exponentielle :: \displaystyle\sum_{n=0}^{+\infty}\dfrac{x^n}{n!}=e^x
Comparaison série-intégrale :: \displaystyle\int_n^{n+1}f\leqslant f(n)\leqslant\int_{n-1}^nf :: $f$ décroissante
Série harmonique :: 1+\dfrac12+\dots+\dfrac1n=\ln n+\gamma+o(1)`);
fiche("differential-equations", R`
Premier ordre homogène :: y'+a(x)y=0\iff y=C\,e^{-A(x)} :: $A$ : une primitive de $a$
Avec second membre :: y=y_p+C\,e^{-A(x)} :: solution particulière plus solutions homogènes
Variation de la constante :: y_p=C(x)\,e^{-A(x)}\quad\text{avec}\quad C'(x)=b(x)\,e^{A(x)} :: pour $y'+a(x)y=b(x)$
Problème de Cauchy :: « une seule solution vérifie $y(x_0)=y_0$ » :: ordre 2 : $y(x_0)$ et $y'(x_0)$ imposés
Équation caractéristique :: ar^2+br+c=0 :: pour $ay''+by'+cy=0$
Deux racines réelles :: y=C_1e^{r_1x}+C_2e^{r_2x} :: $\Delta>0$
Racine double :: y=(C_1+C_2x)\,e^{r_0x} :: $\Delta=0$
Racines complexes α ± iβ :: y=e^{\alpha x}\left(C_1\cos\beta x+C_2\sin\beta x\right) :: $\Delta<0$
Second membre P(x)eᵐˣ :: y_p=x^k\,Q(x)\,e^{mx} :: $\deg Q=\deg P$ ; $k$ : multiplicité de $m$ comme racine ($0$, $1$ ou $2$)
Schéma d’Euler :: y_{n+1}=y_n+h\,f(x_n,y_n) :: pour $y'=f(x,y)$, pas $h$`);
fiche("compactness", R`
Compact :: « toute suite de $K$ a une sous-suite qui converge dans $K$ »
Dans ℝⁿ :: K\ \text{compact}\iff K\ \text{fermé et borné} :: vrai en dimension finie
Dans tous les cas :: « un compact est fermé et borné » :: la réciproque est fausse en dimension infinie
Fermé d’un compact :: « il est compact »
Image continue :: « $f$ continue, $K$ compact : $f(K)$ est compact »
Théorème des bornes :: « $f:K\to\mathbb R$ continue est bornée et atteint ses bornes » :: $K$ compact non vide
Théorème de Heine :: « $f$ continue sur un compact y est uniformément continue »
Distance atteinte :: d(x,K)=\displaystyle\min_{y\in K}d(x,y) :: $K$ compact non vide`);

/* ───────── Licence 1 et Sup : algèbre ───────── */
fiche("l1-sets", R`
Négation d’un « pour tout » :: \neg\left(\forall x,\ P(x)\right)\iff\exists x,\ \neg P(x)
Négation d’un « il existe » :: \neg\left(\exists x,\ P(x)\right)\iff\forall x,\ \neg P(x)
Négation d’une implication :: \neg(P\implies Q)\iff P\ \text{et}\ \neg Q
Contraposée :: (P\implies Q)\iff(\neg Q\implies\neg P)
Double inclusion :: A=B\iff A\subset B\ \text{et}\ B\subset A
Lois de De Morgan :: \overline{A\cup B}=\overline A\cap\overline B\qquad\overline{A\cap B}=\overline A\cup\overline B
Injection :: f(x)=f(x')\implies x=x' :: chaque élément a au plus un antécédent
Surjection :: \forall y\in F,\ \exists x\in E,\ y=f(x) :: chaque élément a au moins un antécédent
Composée de bijections :: (g\circ f)^{-1}=f^{-1}\circ g^{-1}
Images :: f(A\cup B)=f(A)\cup f(B)\qquad f(A\cap B)\subset f(A)\cap f(B) :: égalité si $f$ est injective
Relation d’équivalence :: « réflexive, symétrique, transitive : ses classes forment une partition »
Nombre de parties :: \operatorname{card}\mathcal P(E)=2^n :: si $E$ a $n$ éléments`);
fiche("l1-complex", R`
Module et conjugué :: z\overline z=|z|^2\qquad|zz'|=|z|\,|z'|\qquad\dfrac1z=\dfrac{\overline z}{|z|^2} :: $z\neq0$ pour l’inverse
Inégalité triangulaire :: |z+z'|\leqslant|z|+|z'|
Exponentielle complexe :: e^{x+iy}=e^x\left(\cos y+i\sin y\right)\qquad e^{z+z'}=e^ze^{z'}
Moivre et Euler :: \left(e^{i\theta}\right)^n=e^{in\theta}\qquad\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2\qquad\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}
Angle moitié :: 1+e^{i\theta}=2\cos\dfrac\theta2\,e^{i\theta/2}\qquad1-e^{i\theta}=-2i\sin\dfrac\theta2\,e^{i\theta/2}
Racines carrées de a + ib :: x^2-y^2=a\qquad2xy=b\qquad x^2+y^2=\sqrt{a^2+b^2} :: on cherche $z=x+iy$
Second degré :: z=\dfrac{-b\pm\delta}{2a} :: $\delta$ est une racine carrée de $\Delta=b^2-4ac$
Racines n-ièmes de l’unité :: e^{2ik\pi/n},\quad0\leqslant k\leqslant n-1 :: leur somme est nulle si $n\geqslant2$
Racines n-ièmes de re^{iθ} :: \sqrt[n]r\;e^{i(\theta+2k\pi)/n} :: $r>0$, $0\leqslant k\leqslant n-1$
Somme géométrique :: \displaystyle\sum_{k=0}^ne^{ik\theta}=\dfrac{1-e^{i(n+1)\theta}}{1-e^{i\theta}} :: $\theta\notin2\pi\mathbb Z$`);
fiche("polynomials", R`
Degré :: \deg(PQ)=\deg P+\deg Q\qquad\deg(P+Q)\leqslant\max(\deg P,\deg Q)
Division euclidienne :: A=BQ+R\qquad\deg R<\deg B :: $B\neq0$ ; $(Q,R)$ unique
Reste par X − a :: P=(X-a)\,Q+P(a)
Racine :: P(a)=0\iff X-a\ \text{divise}\ P
Racine de multiplicité m :: P(a)=P'(a)=\dots=P^{(m-1)}(a)=0\ \text{et}\ P^{(m)}(a)\neq0
Formule de Taylor :: P(X)=\displaystyle\sum_{k\geqslant0}\dfrac{P^{(k)}(a)}{k!}(X-a)^k
D’Alembert-Gauss :: « tout polynôme non constant de $\mathbb C[X]$ a une racine dans $\mathbb C$ » :: il est donc scindé
Irréductibles de ℝ[X] :: « degré $1$, et degré $2$ avec $\Delta<0$ »
Somme et produit des racines :: \sum x_i=-\dfrac{a_{n-1}}{a_n}\qquad\prod x_i=(-1)^n\dfrac{a_0}{a_n} :: $P$ scindé de degré $n$, racines comptées avec multiplicité
Théorème de Bézout :: A\wedge B=1\iff\exists\,(U,V),\ AU+BV=1`);
fiche("linear-systems", R`
Écriture matricielle :: AX=B
Opérations autorisées :: L_i\leftrightarrow L_j\qquad L_i\leftarrow\lambda L_i\qquad L_i\leftarrow L_i+\mu L_j :: $\lambda\neq0$ et $i\neq j$ : l’ensemble des solutions ne change pas
Rang :: « nombre de pivots après échelonnement »
Système compatible :: \operatorname{rg}(A)=\operatorname{rg}(A\,|\,B)
Structure des solutions :: X=X_0+Y\ \text{avec}\ AY=0 :: une solution particulière plus celles du système homogène
Dimension des solutions homogènes :: n-\operatorname{rg}(A) :: $n$ inconnues
Système de Cramer :: \det A\neq0\implies X=A^{-1}B :: solution unique ; $x_i=\dfrac{\det A_i}{\det A}$
Plus d’inconnues que d’équations :: « le système homogène a une solution non nulle »
Calculer un inverse :: (A\,|\,I_n)\longrightarrow(I_n\,|\,A^{-1}) :: mêmes opérations sur les lignes des deux côtés`);
fiche("vector-spaces", R`
Sous-espace vectoriel :: 0\in F\ \text{et}\ \forall u,v\in F,\ \forall\lambda\in\mathbb K,\ \lambda u+v\in F
Sous-espace engendré :: \operatorname{Vect}(u_1,\dots,u_p)=\left\{\lambda_1u_1+\dots+\lambda_pu_p\right\} :: le plus petit sous-espace contenant les $u_i$
Famille libre :: \lambda_1u_1+\dots+\lambda_pu_p=0\implies\lambda_1=\dots=\lambda_p=0
Intersection, réunion :: « $F\cap G$ est un sous-espace ; $F\cup G$ en général non »
Somme directe :: F\cap G=\{0\} :: l’écriture $u=f+g$ est alors unique
Supplémentaires :: E=F\oplus G\iff E=F+G\ \text{et}\ F\cap G=\{0\}
Formule de Grassmann :: \dim(F+G)=\dim F+\dim G-\dim(F\cap G)
Égalité par la dimension :: F\subset G\ \text{et}\ \dim F=\dim G\implies F=G :: dimension finie`);
fiche("basis", R`
Base :: « famille libre et génératrice » :: chaque vecteur s’écrit d’une seule façon
Dimension :: « nombre de vecteurs de n’importe quelle base »
Dimensions usuelles :: \dim\mathbb K^n=n\quad\dim\mathbb K_n[X]=n+1\quad\dim\mathcal M_{n,p}(\mathbb K)=np
Avec n vecteurs en dimension n :: \text{libre}\iff\text{génératrice}\iff\text{base}
Taille d’une famille :: « libre : au plus $n$ vecteurs ; génératrice : au moins $n$ » :: $n=\dim E$
Base incomplète :: « toute famille libre se complète en une base »
Tester une base de ℝⁿ :: \det(u_1,\dots,u_n)\neq0
Rang d’une famille :: \operatorname{rg}(u_1,\dots,u_p)=\dim\operatorname{Vect}(u_1,\dots,u_p)
Changement de base :: X=PX'\qquad A'=P^{-1}AP :: $P$ : matrice de passage, colonnes = nouveaux vecteurs`);
fiche("linear-maps", R`
Application linéaire :: f(\lambda u+v)=\lambda f(u)+f(v) :: donc $f(0)=0$
Noyau :: \operatorname{Ker}f=\{u\in E,\ f(u)=0\} :: $f$ injective si et seulement si $\operatorname{Ker}f=\{0\}$
Image :: \operatorname{Im}f=\{f(u),\ u\in E\}=\operatorname{Vect}\left(f(e_1),\dots,f(e_n)\right) :: $f$ surjective si et seulement si $\operatorname{Im}f=F$
Théorème du rang :: \dim E=\dim\operatorname{Ker}f+\operatorname{rg}f :: $E$ de dimension finie
Dimensions égales :: \text{injective}\iff\text{surjective}\iff\text{bijective} :: $\dim E=\dim F$ finie
Matrice de f :: « la colonne $j$ contient les coordonnées de $f(e_j)$ »
Composée :: \operatorname{Mat}(g\circ f)=\operatorname{Mat}(g)\,\operatorname{Mat}(f)
Projecteur :: p\circ p=p :: $E=\operatorname{Ker}p\oplus\operatorname{Im}p$
Symétrie :: s\circ s=\operatorname{Id}\qquad s=2p-\operatorname{Id}
Rang d’une composée :: \operatorname{rg}(g\circ f)\leqslant\min(\operatorname{rg}f,\operatorname{rg}g)`);
fiche("matrices", R`
Produit :: (AB)_{ij}=\displaystyle\sum_ka_{ik}b_{kj} :: en général $AB\neq BA$
Transposée, inverse d’un produit :: (AB)^{\mathsf T}=B^{\mathsf T}A^{\mathsf T}\qquad(AB)^{-1}=B^{-1}A^{-1}
Matrice 2 × 2 :: \det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc\qquad A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} :: $ad-bc\neq0$
Matrice inversible :: \det A\neq0\iff\operatorname{rg}A=n\iff\operatorname{Ker}A=\{0\}
Règles du déterminant :: \det(AB)=\det A\det B\quad\det A^{\mathsf T}=\det A\quad\det(\lambda A)=\lambda^n\det A
Opérations sur les lignes :: « échange : le signe change ; $L_i\leftarrow L_i+\mu L_j$ : rien ne change ; $L_i\leftarrow\lambda L_i$ : multiplié par $\lambda$ »
Matrice triangulaire :: \det T=t_{11}\,t_{22}\cdots t_{nn}
Développement selon la ligne i :: \det A=\displaystyle\sum_{j=1}^n(-1)^{i+j}a_{ij}\,\Delta_{ij} :: $\Delta_{ij}$ : mineur, ligne $i$ et colonne $j$ supprimées
Trace :: \operatorname{tr}(AB)=\operatorname{tr}(BA)
Formule de la comatrice :: A\,\operatorname{Com}(A)^{\mathsf T}=\det(A)\,I_n`);
fiche("eigenvalues", R`
Valeur propre, vecteur propre :: Av=\lambda v\qquad v\neq0
Sous-espace propre :: E_\lambda=\operatorname{Ker}(A-\lambda I_n)
Polynôme caractéristique :: \chi_A(X)=\det(XI_n-A) :: ses racines sont les valeurs propres
Matrice 2 × 2 :: \chi_A(X)=X^2-\operatorname{tr}(A)\,X+\det A
Somme et produit des valeurs propres :: \sum\lambda_i=\operatorname{tr}A\qquad\prod\lambda_i=\det A :: comptées avec multiplicité, $\chi_A$ scindé
Dimension :: 1\leqslant\dim E_\lambda\leqslant m_\lambda :: $m_\lambda$ : multiplicité dans $\chi_A$
Vecteurs propres :: « associés à des valeurs propres distinctes, ils forment une famille libre »
Diagonalisable :: \chi_A\ \text{scindé et}\ \dim E_\lambda=m_\lambda\ \text{pour toute}\ \lambda :: ou : la somme des $\dim E_\lambda$ vaut $n$
Condition suffisante :: « $n$ valeurs propres distinctes »
Puissances :: A=PDP^{-1}\implies A^k=PD^kP^{-1}`);
fiche("euclidean", R`
Norme :: \|x\|=\sqrt{\langle x,x\rangle}
Cauchy-Schwarz :: |\langle x,y\rangle|\leqslant\|x\|\,\|y\| :: égalité si et seulement si $x$ et $y$ sont liés
Inégalité triangulaire :: \|x+y\|\leqslant\|x\|+\|y\|
Pythagore :: \langle x,y\rangle=0\iff\|x+y\|^2=\|x\|^2+\|y\|^2
Identité du parallélogramme :: \|x+y\|^2+\|x-y\|^2=2\left(\|x\|^2+\|y\|^2\right)
Polarisation :: \langle x,y\rangle=\dfrac14\left(\|x+y\|^2-\|x-y\|^2\right)
Coordonnées en base orthonormée :: x=\displaystyle\sum_{i=1}^n\langle x,e_i\rangle\,e_i
Gram-Schmidt :: v_k=u_k-\displaystyle\sum_{i<k}\langle u_k,e_i\rangle\,e_i\qquad e_k=\dfrac{v_k}{\|v_k\|}
Projection sur F :: p_F(x)=\displaystyle\sum_{i=1}^p\langle x,e_i\rangle\,e_i :: $(e_i)$ base orthonormée de $F$
Distance à F :: d(x,F)^2=\|x-p_F(x)\|^2=\|x\|^2-\|p_F(x)\|^2
Supplémentaire orthogonal :: E=F\oplus F^\perp :: $F$ de dimension finie`);

/* ───────── Licence 1 et Sup : probabilités ───────── */
fiche("prob-spaces", R`
Axiomes :: P(\Omega)=1\qquad P\left(\bigcup A_n\right)=\displaystyle\sum P(A_n) :: $A_n$ deux à deux incompatibles
Réunion :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
Formule du crible :: P(A\cup B\cup C)=\sum P(A_i)-\sum P(A_i\cap A_j)+P(A\cap B\cap C) :: $A_i$ parmi $A$, $B$, $C$, avec $i<j$
Probabilité conditionnelle :: P_A(B)=\dfrac{P(A\cap B)}{P(A)} :: $P(A)>0$
Probabilités composées :: P(A\cap B\cap C)=P(A)\,P_A(B)\,P_{A\cap B}(C)
Probabilités totales :: P(B)=\displaystyle\sum_iP(A_i)\,P_{A_i}(B) :: $(A_i)$ système complet d’événements
Formule de Bayes :: P_B(A_k)=\dfrac{P(A_k)\,P_{A_k}(B)}{\displaystyle\sum_iP(A_i)\,P_{A_i}(B)}
Indépendance mutuelle :: P\left(\bigcap_{i\in J}A_i\right)=\displaystyle\prod_{i\in J}P(A_i) :: pour toute partie finie $J$ : l’indépendance deux à deux ne suffit pas
Continuité croissante :: P\left(\bigcup A_n\right)=\displaystyle\lim_{n\to+\infty}P(A_n) :: si $A_n\subset A_{n+1}$
Sous-additivité :: P\left(\bigcup A_n\right)\leqslant\displaystyle\sum P(A_n)`);
fiche("prob-finite-rv", R`
Espérance, transfert :: E(X)=\sum x\,P(X=x)\qquad E\left(g(X)\right)=\sum g(x)\,P(X=x)
Variance :: V(X)=E\left(X^2\right)-E(X)^2\qquad V(aX+b)=a^2\,V(X)
Covariance :: \operatorname{Cov}(X,Y)=E(XY)-E(X)\,E(Y)
Variance d’une somme :: V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)
Variables indépendantes :: E(XY)=E(X)\,E(Y)\qquad\operatorname{Cov}(X,Y)=0 :: les réciproques sont fausses
Loi uniforme sur {1, …, n} :: E(X)=\dfrac{n+1}2\qquad V(X)=\dfrac{n^2-1}{12}
Loi binomiale :: P(X=k)=\dbinom nk p^k(1-p)^{n-k}\qquad E(X)=np\qquad V(X)=np(1-p)
Tirage sans remise :: P(X=k)=\dfrac{\dbinom Kk\dbinom{N-K}{n-k}}{\dbinom Nn}\qquad E(X)=n\,\dfrac KN :: $n$ tirages parmi $N$, dont $K$ gagnants
Inégalité de Markov :: P(X\geqslant a)\leqslant\dfrac{E(X)}a :: $X\geqslant0$ et $a>0$
Bienaymé-Tchebychev :: P\left(|X-E(X)|\geqslant\varepsilon\right)\leqslant\dfrac{V(X)}{\varepsilon^2} :: $\varepsilon>0$`);

/* ───────── Spé ───────── */
fiche("multivariable", R`
Gradient :: \nabla f(a)=\left(\dfrac{\partial f}{\partial x_1}(a),\dots,\dfrac{\partial f}{\partial x_n}(a)\right)
Développement à l’ordre 1 :: f(a+h)=f(a)+\langle\nabla f(a),h\rangle+o(\|h\|) :: $f$ différentiable en $a$
Hiérarchie :: C^1\implies\text{différentiable}\implies\text{continue} :: avoir des dérivées partielles ne suffit pas
Règle de la chaîne :: \dfrac d{dt}f\left(x(t),y(t)\right)=x'(t)\,\dfrac{\partial f}{\partial x}+y'(t)\,\dfrac{\partial f}{\partial y}
Dérivée selon v :: D_vf(a)=\langle\nabla f(a),v\rangle :: maximale dans la direction du gradient
Théorème de Schwarz :: \dfrac{\partial^2f}{\partial x\,\partial y}=\dfrac{\partial^2f}{\partial y\,\partial x} :: $f$ de classe $C^2$
Point critique :: \nabla f(a)=0 :: nécessaire pour un extremum local sur un ouvert
Nature d’un point critique :: rt-s^2>0\ \text{: extremum}\qquad rt-s^2<0\ \text{: point col} :: $r=\partial^2_{xx}f$, $s=\partial^2_{xy}f$, $t=\partial^2_{yy}f$ ; minimum si $r>0$, maximum si $r<0$ ; $rt-s^2=0$ : on ne conclut pas
Plan tangent :: z=f(a,b)+(x-a)\,\dfrac{\partial f}{\partial x}(a,b)+(y-b)\,\dfrac{\partial f}{\partial y}(a,b)
Ligne de niveau :: « le gradient lui est orthogonal »`);
fiche("spe-reduction", R`
Polynôme annulateur :: P(A)=0\implies\operatorname{Sp}(A)\subset\{\text{racines de}\ P\}
Cayley-Hamilton :: \chi_A(A)=0
Diagonalisable :: « si et seulement si $A$ est annulée par un polynôme scindé à racines simples »
Trigonalisable :: \chi_A\ \text{scindé} :: toujours vrai sur $\mathbb C$
Lemme des noyaux :: P\wedge Q=1\implies\operatorname{Ker}(PQ)(u)=\operatorname{Ker}P(u)\oplus\operatorname{Ker}Q(u)
Matrice nilpotente :: N^n=0\iff\chi_N=X^n :: taille $n$, coefficients complexes
Endomorphismes qui commutent :: uv=vu\implies\operatorname{Ker}v,\ \operatorname{Im}v,\ E_\lambda(v)\ \text{stables par}\ u
Puissances :: X^k=\chi_A\,Q_k+R_k\implies A^k=R_k(A)
Matrice de rang 1 :: \chi_A=X^{n-1}\left(X-\operatorname{tr}A\right) :: diagonalisable si et seulement si $\operatorname{tr}A\neq0$ ($n\geqslant2$)
Restriction :: « $u$ diagonalisable et $F$ stable par $u$ : $u_{|F}$ est diagonalisable »`);
fiche("spe-symmetric", R`
Adjoint :: \langle u(x),y\rangle=\langle x,u^*(y)\rangle :: en base orthonormée, sa matrice est $A^{\mathsf T}$
Théorème spectral :: S^{\mathsf T}=S\implies S=PDP^{\mathsf T}\ \text{avec}\ P\in O(n) :: $S$ réelle ; $D$ diagonale réelle
Sous-espaces propres :: « ceux d’un endomorphisme autoadjoint sont orthogonaux deux à deux »
Symétrique positive :: \forall x,\ \langle Sx,x\rangle\geqslant0\iff\operatorname{Sp}(S)\subset\mathbb R_+
Quotient de Rayleigh :: \lambda_{\min}\|x\|^2\leqslant\langle Sx,x\rangle\leqslant\lambda_{\max}\|x\|^2
Matrice orthogonale :: P^{\mathsf T}P=I_n :: colonnes orthonormées ; $\det P=\pm1$
Isométrie vectorielle :: \|u(x)\|=\|x\|\iff\langle u(x),u(y)\rangle=\langle x,y\rangle :: ses valeurs propres réelles valent $\pm1$
Rotation du plan :: \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix} :: les éléments de $SO(2)$
Rotation de l’espace :: \operatorname{tr}R=1+2\cos\theta\qquad\text{axe}=\operatorname{Ker}(R-I_3) :: $R\in SO(3)$, $R\neq I_3$`);
fiche("spe-groups", R`
Sous-groupe :: e\in H\ \text{et}\ \forall x,y\in H,\ xy^{-1}\in H
Morphisme :: f(xy)=f(x)f(y) :: injectif si et seulement si $\operatorname{Ker}f=\{e\}$
Ordre d’un élément :: x^k=e\iff\operatorname{ord}(x)\ \text{divise}\ k
Théorème de Lagrange :: « l’ordre d’un sous-groupe divise celui du groupe » :: donc $x^{\operatorname{card}G}=e$
Générateurs de ℤ/nℤ :: \overline k\ \text{engendre}\ \mathbb Z/n\mathbb Z\iff k\wedge n=1 :: il y en a $\varphi(n)$
Indicatrice d’Euler :: \varphi(p^a)=p^a-p^{a-1}\qquad\varphi(mn)=\varphi(m)\,\varphi(n) :: $p$ premier ; $m\wedge n=1$
Théorème d’Euler :: a\wedge n=1\implies a^{\varphi(n)}\equiv1\ [n]
Théorème chinois :: m\wedge n=1\implies\mathbb Z/mn\mathbb Z\simeq\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z
Corps ℤ/nℤ :: \mathbb Z/n\mathbb Z\ \text{est un corps}\iff n\ \text{premier}
Permutation :: « ordre : PPCM des longueurs des cycles disjoints ; signature d’un cycle de longueur $p$ : $(-1)^{p-1}$ »
Idéaux de ℤ :: « ce sont les $n\mathbb Z$, avec $n\in\mathbb N$ »`);
fiche("spe-function-series", R`
Convergence simple :: \forall x,\ f_n(x)\to f(x)
Convergence uniforme :: \|f_n-f\|_\infty=\displaystyle\sup_x|f_n(x)-f(x)|\to0 :: elle entraîne la convergence simple
Convergence normale :: \sum\|f_n\|_\infty\ \text{converge} :: entraîne la convergence uniforme et absolue de la série
Nier l’uniformité :: « trouver $(x_n)$ telle que $f_n(x_n)-f(x_n)$ ne tende pas vers $0$ »
Continuité :: « $f_n$ continues et convergence uniforme : $f$ est continue » :: il suffit de l’avoir sur tout segment
Intégrale sur un segment :: \displaystyle\int_a^b\lim f_n=\lim\int_a^bf_n :: convergence uniforme sur $[a\,;b]$, $f_n$ continues
Dérivation :: \left(\sum f_n\right)'=\sum f_n' :: $f_n$ de classe $C^1$, $\sum f_n$ converge simplement, $\sum f_n'$ converge uniformément
Double limite :: \displaystyle\lim_{x\to a}\sum f_n(x)=\sum\lim_{x\to a}f_n(x) :: convergence uniforme au voisinage de $a$
Intégration terme à terme :: \displaystyle\int_I\sum f_n=\sum\int_If_n :: $f_n$ intégrables, somme simple continue par morceaux, et $\sum\int_I|f_n|$ converge`);
fiche("spe-power-series", R`
Rayon de convergence :: |z|<R\ \text{: converge absolument}\qquad|z|>R\ \text{: diverge grossièrement}
Règle de d’Alembert :: \left|\dfrac{a_{n+1}}{a_n}\right|\to\ell\implies R=\dfrac1\ell :: $R=+\infty$ si $\ell=0$
Régularité :: \left(\displaystyle\sum_{n=0}^{+\infty}a_nx^n\right)'=\sum_{n=1}^{+\infty}na_nx^{n-1} :: somme de classe $C^\infty$ sur $]-R\,;R[$, même rayon
Coefficients :: a_n=\dfrac{f^{(n)}(0)}{n!} :: le développement est donc unique
Exponentielle, cosinus, sinus :: \displaystyle\sum_{n=0}^{+\infty}\dfrac{x^n}{n!}\qquad\sum_{n=0}^{+\infty}\dfrac{(-1)^nx^{2n}}{(2n)!}\qquad\sum_{n=0}^{+\infty}\dfrac{(-1)^nx^{2n+1}}{(2n+1)!} :: $R=+\infty$
Séries géométriques :: \dfrac1{1-x}=\displaystyle\sum_{n=0}^{+\infty}x^n\qquad\dfrac1{1+x}=\sum_{n=0}^{+\infty}(-1)^nx^n :: $R=1$
Logarithme, arctangente :: \ln(1+x)=\displaystyle\sum_{n=1}^{+\infty}\dfrac{(-1)^{n-1}}nx^n\qquad\arctan x=\sum_{n=0}^{+\infty}\dfrac{(-1)^n}{2n+1}x^{2n+1} :: $R=1$
Binôme généralisé :: (1+x)^\alpha=1+\displaystyle\sum_{n=1}^{+\infty}\dfrac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n :: $R=1$ si $\alpha\notin\mathbb N$
Somme, produit :: « rayon au moins égal au plus petit des deux ; produit : $c_n=\displaystyle\sum_{k=0}^na_kb_{n-k}$ »`);
fiche("spe-integrals", R`
Intégrales de Riemann :: \displaystyle\int_1^{+\infty}\dfrac{dt}{t^\alpha}\ \text{converge}\iff\alpha>1\qquad\int_0^1\dfrac{dt}{t^\alpha}\ \text{converge}\iff\alpha<1
Exponentielle :: \displaystyle\int_0^{+\infty}e^{-at}\,dt=\dfrac1a :: $a>0$
Comparaison :: 0\leqslant f\leqslant g\ \text{ou}\ f=O(g)\ \text{ou}\ f\sim g :: $g\geqslant0$ intégrable près de la borne étudiée : $f$ l’est aussi
Intégrabilité :: \int|f|\ \text{converge}\implies\int f\ \text{converge} :: la réciproque est fausse : $\dfrac{\sin t}t$ sur $[1\,;+\infty[$
Convergence dominée :: |f_n|\leqslant\varphi\ \text{intégrable},\ f_n\to f\implies\displaystyle\int f_n\to\int f :: $f_n$ et $f$ continues par morceaux
Continuité sous l’intégrale :: |f(x,t)|\leqslant\varphi(t)\ \text{intégrable} :: $f$ continue en $x$ ; alors $x\mapsto\int f(x,t)\,dt$ est continue
Dérivation sous l’intégrale :: \dfrac d{dx}\displaystyle\int f(x,t)\,dt=\int\dfrac{\partial f}{\partial x}(x,t)\,dt :: $f(x,\cdot)$ intégrable et $\left|\dfrac{\partial f}{\partial x}(x,t)\right|\leqslant\varphi(t)$ intégrable
Fonction Gamma :: \Gamma(x)=\displaystyle\int_0^{+\infty}t^{x-1}e^{-t}\,dt\qquad\Gamma(x+1)=x\,\Gamma(x) :: $x>0$ ; $\Gamma(n+1)=n!$
Intégrale de Gauss :: \displaystyle\int_{-\infty}^{+\infty}e^{-x^2}\,dx=\sqrt\pi`);
fiche("spe-differential", R`
Exponentielle de matrice :: e^A=\displaystyle\sum_{k=0}^{+\infty}\dfrac{A^k}{k!}\qquad\det e^A=e^{\operatorname{tr}A}
Somme de matrices :: AB=BA\implies e^{A+B}=e^Ae^B
Système X′ = AX :: X(t)=e^{tA}X_0 :: espace de solutions de dimension $n$
Si A est diagonalisable :: X(t)=C_1e^{\lambda_1t}V_1+\dots+C_ne^{\lambda_nt}V_n :: $V_i$ : base de vecteurs propres
Système X′ = AX + B(t) :: X(t)=e^{tA}X_0+\displaystyle\int_0^te^{(t-s)A}B(s)\,ds :: $X(0)=X_0$
Théorème de Cauchy linéaire :: « existence et unicité sur tout l’intervalle, une condition initiale étant fixée »
Équation scalaire d’ordre 2 :: y''+a(t)y'+b(t)y=c(t) :: solutions homogènes : plan vectoriel
Wronskien :: W=y_1y_2'-y_1'y_2\qquad W'=-a(t)\,W
Variation des constantes :: \begin{cases}\lambda'y_1+\mu'y_2=0\\\lambda'y_1'+\mu'y_2'=c(t)\end{cases} :: $y=\lambda y_1+\mu y_2$
Stabilité :: « si toutes les valeurs propres de $A$ ont une partie réelle strictement négative, $X(t)\to0$ »`);
fiche("spe-normed", R`
Norme :: \|\lambda x\|=|\lambda|\,\|x\|\qquad\|x+y\|\leqslant\|x\|+\|y\|\qquad\|x\|=0\iff x=0
Normes usuelles de ℝⁿ :: \|x\|_1=\sum|x_i|\quad\|x\|_2=\sqrt{\sum x_i^2}\quad\|x\|_\infty=\max|x_i|
Comparaison :: \|x\|_\infty\leqslant\|x\|_2\leqslant\|x\|_1\leqslant n\,\|x\|_\infty
Normes équivalentes :: \alpha N_1\leqslant N_2\leqslant\beta N_1 :: $\alpha,\beta>0$ ; en dimension finie, toutes le sont
Ouvert :: « autour de chacun de ses points, une boule reste dedans »
Fermé :: « il contient les limites de ses suites convergentes » :: le complémentaire est ouvert
Adhérence :: x\in\overline A\iff\exists\,(a_n)\in A^{\mathbb N},\ a_n\to x
Image réciproque :: « par une application continue : ouvert donne ouvert, fermé donne fermé »
Application linéaire continue :: \exists C,\ \forall x,\ \|u(x)\|\leqslant C\,\|x\| :: automatique si l’espace de départ est de dimension finie
Compact :: « en dimension finie : fermé et borné »`);
fiche("prob-discrete-rv", R`
Loi géométrique :: P(X=k)=(1-p)^{k-1}p\qquad E(X)=\dfrac1p\qquad V(X)=\dfrac{1-p}{p^2} :: $k\geqslant1$ ; rang du premier succès
Absence de mémoire :: P(X>k)=(1-p)^k\qquad P_{X>k}(X>k+\ell)=P(X>\ell)
Loi de Poisson :: P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}\qquad E(X)=V(X)=\lambda :: $k\in\mathbb N$, $\lambda>0$
Somme de lois de Poisson :: X\sim\mathcal P(\lambda),\ Y\sim\mathcal P(\mu)\implies X+Y\sim\mathcal P(\lambda+\mu) :: $X$ et $Y$ indépendantes
Loi des événements rares :: \mathcal B\left(n,p_n\right)\to\mathcal P(\lambda) :: quand $np_n\to\lambda$
Fonction génératrice :: G_X(t)=E\left(t^X\right)=\displaystyle\sum_{k=0}^{+\infty}P(X=k)\,t^k :: $X$ à valeurs dans $\mathbb N$
Moments :: E(X)=G_X'(1)\qquad V(X)=G_X''(1)+G_X'(1)-G_X'(1)^2
Somme indépendante :: G_{X+Y}=G_X\,G_Y
Espérance par les queues :: E(X)=\displaystyle\sum_{k=0}^{+\infty}P(X>k) :: $X$ à valeurs dans $\mathbb N$
Covariance :: |\operatorname{Cov}(X,Y)|\leqslant\sigma(X)\,\sigma(Y)
Loi faible des grands nombres :: P\left(\left|\dfrac{S_n}n-\mu\right|\geqslant\varepsilon\right)\leqslant\dfrac{\sigma^2}{n\varepsilon^2}\to0`);
fiche("prob-density", R`
Densité :: f\geqslant0\qquad\displaystyle\int_{-\infty}^{+\infty}f(x)\,dx=1
Probabilité d’un intervalle :: P(a\leqslant X\leqslant b)=\displaystyle\int_a^bf(x)\,dx :: donc $P(X=a)=0$
Fonction de répartition :: F(x)=P(X\leqslant x)=\displaystyle\int_{-\infty}^xf(t)\,dt :: $F'=f$ là où $f$ est continue
Espérance, transfert :: E(X)=\displaystyle\int xf(x)\,dx\qquad E\left(g(X)\right)=\int g(x)f(x)\,dx
Loi uniforme sur [a ; b] :: f=\dfrac1{b-a}\qquad E(X)=\dfrac{a+b}2\qquad V(X)=\dfrac{(b-a)^2}{12}
Loi exponentielle :: f(x)=\lambda e^{-\lambda x}\qquad P(X>x)=e^{-\lambda x}\qquad E(X)=\dfrac1\lambda\qquad V(X)=\dfrac1{\lambda^2} :: $x\geqslant0$, $\lambda>0$ ; sans mémoire
Loi normale :: f(x)=\dfrac1{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}} :: $E(X)=\mu$, $V(X)=\sigma^2$
Centrer et réduire :: Z=\dfrac{X-\mu}\sigma\sim\mathcal N(0,1) :: $P(|Z|\leqslant1{,}96)\approx0{,}95$
Maximum, minimum :: F_{\max}=F^n\qquad F_{\min}=1-(1-F)^n :: $n$ variables indépendantes de même loi
Simulation par inversion :: X=F^{-1}(U) :: $U$ uniforme sur $]0\,;1[$ ; exponentielle : $X=-\dfrac{\ln(1-U)}\lambda$`);

if (typeof module !== "undefined" && module.exports) module.exports = root.MathEvoFichesData;
})(typeof globalThis !== "undefined" ? globalThis : this);
