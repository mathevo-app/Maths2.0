/* Chaînes d'exercices de L1, Prépa Sup et Spé.
   Une ligne par exercice : voir fill() dans chains-core.js. Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { fill } = window.MathEvoContentKit;
fill("limits", R`
I :: s :: Définition, majoration et conclusion :: Montrer que $u_n=\dfrac{n+\sin n}{2n+1}$ converge et déterminer sa limite. :: Devinez la limite avec les termes dominants. :: Majorez l'écart à cette limite. :: $u_n-\dfrac12=\dfrac{2\sin n-1}{2(2n+1)}$. ;; $\left|u_n-\dfrac12\right|\le\dfrac{3}{4n+2}$. ;; Le majorant tend vers $0$ : $u_n\to\dfrac12$.
F :: a :: Racine contre degré un :: Déterminer la limite de $\dfrac{\sqrt n}{n+1}$. :: Divisez par n. :: 1/√n tend vers 0. :: $\dfrac{\sqrt n}{n+1}\le\dfrac1{\sqrt n}$. ;; La limite est $0$.
F :: m :: Terme dominant :: Déterminer la limite de $n^2-n$. :: Factorisez. :: Produit de deux facteurs. :: $n^2-n=n(n-1)$. ;; La limite est $+\infty$.
F :: a :: Perturbation qui s'éteint :: Déterminer la limite de $1+\dfrac{(-1)^n}{n}$. :: Majorez la valeur absolue. :: 1/n tend vers 0. :: $\left|\dfrac{(-1)^n}n\right|=\dfrac1n\to0$. ;; La limite est $1$.
I :: m :: Suites extraites :: Montrer que $u_n=(-1)^n\dfrac{n}{n+1}$ diverge. :: Étudiez les rangs pairs et impairs. :: Une suite convergente impose la même limite. :: $u_{2n}\to1$ et $u_{2n+1}\to-1$. ;; Deux limites différentes de suites extraites : $(u_n)$ diverge.
A :: d :: Suites adjacentes :: On pose $u_n=\sum_{k=0}^{n}\dfrac1{k!}$ et $v_n=u_n+\dfrac1{n\cdot n!}$ pour $n\ge1$. Montrer qu'elles sont adjacentes. :: Étudiez les variations de chacune. :: Calculez la différence v − u. :: $u_{n+1}-u_n=\dfrac1{(n+1)!}>0$. ;; $v_{n+1}-v_n=\dfrac{-1}{n(n+1)(n+1)!}<0$. ;; $v_n-u_n\to0$ : les suites sont adjacentes et convergent vers la même limite.
`);

fill("continuity", R`
I :: s :: Une bijection continue :: Montrer que $f(x)=x+e^x$ réalise une bijection de $\mathbb R$ sur $\mathbb R$, puis localiser la solution de $f(x)=0$. :: Continuité, stricte monotonie, limites. :: Testez −1 et 0. :: $f$ est continue et strictement croissante comme somme de telles fonctions. ;; $f\to-\infty$ en $-\infty$ et $+\infty$ en $+\infty$ : bijection de $\mathbb R$ sur $\mathbb R$. ;; $f(-1)<0<f(0)$ : l'unique solution est dans $]-1,0[$.
F :: a :: Composition continue :: Justifier la continuité de $x\mapsto e^{x^2}$ sur $\mathbb R$. :: Composez deux fonctions usuelles. :: Carré puis exponentielle. :: Le carré et l'exponentielle sont continus. ;; La composée est continue sur $\mathbb R$.
F :: a :: Prolongement par continuité :: Prolonger par continuité $x\mapsto\dfrac{x^2-1}{x-1}$ en $1$. :: Factorisez. :: Calculez la limite. :: Pour $x\neq1$, le quotient vaut $x+1$. ;; On pose la valeur $2$ en $1$.
F :: c :: Partie entière :: La partie entière est-elle continue en $1$ ? :: Limites à gauche et à droite. :: Comparez. :: À gauche la limite est $0$, à droite $1$. ;; Elle n'est pas continue en $1$.
F :: a :: Polynômes :: Pourquoi un polynôme est-il continu sur $\mathbb R$ ? :: Sommes et produits. :: L'identité est continue. :: Il s'obtient à partir de l'identité et des constantes par sommes et produits. ;; Ces opérations conservent la continuité.
F :: a :: Sinus cardinal :: Quelle valeur donner en $0$ à $\dfrac{\sin x}x$ pour la rendre continue ? :: Limite classique. :: Taux d'accroissement. :: $\dfrac{\sin x}x\to1$. ;; On pose la valeur $1$.
I :: m :: Prolonger x ln x :: Prolonger par continuité $x\mapsto x\ln x$ en $0$. :: Croissances comparées. :: Limite à droite. :: $x\ln x\to0$ quand $x\to0^+$. ;; On pose la valeur $0$.
I :: p :: Pas de limite :: Montrer que $x\mapsto\sin(1/x)$ n'a pas de limite en $0$. :: Utilisez deux suites. :: Choisissez des angles remarquables. :: Avec $x_n=\dfrac1{n\pi}$ on obtient $0$ ; avec $y_n=\dfrac1{\pi/2+2n\pi}$ on obtient $1$. ;; Deux limites différentes : pas de limite en $0$.
I :: d :: Lipschitz implique continue :: Montrer qu'une fonction $k$-lipschitzienne est continue. :: Écrivez la définition. :: Choisissez δ. :: $|f(x)-f(a)|\le k|x-a|$. ;; Pour $k>0$, $\delta=\varepsilon/k$ convient ; pour $k=0$, $f$ est constante.
I :: m :: Existence d'un point fixe du cosinus :: Montrer que $\cos x=x$ a une solution dans $[0,1]$. :: Fonction différence. :: Valeurs aux bornes. :: $g(x)=\cos x-x$ est continue, $g(0)=1>0$ et $g(1)<0$. ;; Par le théorème des valeurs intermédiaires, $g$ s'annule.
I :: d :: Point fixe sur un segment :: Soit $f:[0,1]\to[0,1]$ continue. Montrer qu'elle a un point fixe. :: Étudiez f(x) − x. :: Signe aux bornes. :: $g(x)=f(x)-x$ vérifie $g(0)\ge0$ et $g(1)\le0$. ;; $g$ est continue : elle s'annule sur $[0,1]$.
I :: p :: Image d'un segment :: Quelle est l'image de $[-1,2]$ par $x\mapsto x^2$ ? :: La fonction n'est pas monotone. :: Cherchez le minimum. :: Le minimum est $0$ en $0$, le maximum $4$ en $2$. ;; L'image est $[0,4]$, et non $[1,4]$.
A :: d :: Une fonction nulle part continue :: Soit $f$ valant $1$ sur $\mathbb Q$ et $0$ ailleurs. Montrer qu'elle n'est continue en aucun point. :: Densité de ℚ et des irrationnels. :: Deux suites vers a. :: Pour tout $a$, il existe des rationnels $r_n\to a$ et des irrationnels $s_n\to a$. ;; $f(r_n)=1$ et $f(s_n)=0$ : pas de limite, donc pas de continuité.
A :: d :: Équation de Cauchy :: Soit $f$ continue sur $\mathbb R$ avec $f(x+y)=f(x)+f(y)$. Montrer que $f(x)=xf(1)$. :: Entiers puis rationnels. :: Concluez par densité. :: Par récurrence $f(nx)=nf(x)$, y compris pour $n$ entier négatif. ;; Pour $r=p/q$ : $qf(r)=f(p)=pf(1)$, donc $f(r)=rf(1)$. ;; $\mathbb Q$ est dense et $f$ continue : l'égalité vaut pour tout réel.
A :: d :: Injective et continue :: Montrer qu'une fonction continue et injective sur un intervalle est strictement monotone. :: Raisonnez par l'absurde avec trois points. :: Valeurs intermédiaires. :: Sinon il existe $a<b<c$ avec par exemple $f(b)>\max\big(f(a),f(c)\big)$, ou le cas opposé. ;; Un réel $y$ strictement entre ce maximum et $f(b)$ est atteint dans $]a,b[$ et dans $]b,c[$. ;; Cela contredit l'injectivité.
`);

fill("derivative", R`
I :: s :: Dérivable sans dérivée continue :: Soit $f(x)=x^2\sin(1/x)$ pour $x\neq0$ et $f(0)=0$. Étudier la dérivabilité en $0$ et la continuité de $f'$. :: Revenez au taux d'accroissement en 0. :: Calculez f' ailleurs. :: $\dfrac{f(x)-f(0)}x=x\sin(1/x)\to0$, donc $f'(0)=0$. ;; Pour $x\neq0$ : $f'(x)=2x\sin(1/x)-\cos(1/x)$. ;; $\cos(1/x)$ n'a pas de limite en $0$ : $f'$ n'est pas continue en $0$.
F :: a :: Dérivée de arctan :: Donner la dérivée de $\arctan$. :: Fonction réciproque de tan. :: 1 + tan². :: $(\tan)'=1+\tan^2$. ;; $\arctan'(x)=\dfrac1{1+x^2}$.
F :: a :: Logarithme du cosinus :: Dériver $\ln(\cos x)$ sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$. :: u'/u. :: u = cos x. :: $\dfrac{-\sin x}{\cos x}$. ;; $-\tan x$.
F :: c :: Valeur absolue en 0 :: La fonction $|x|$ est-elle dérivable en $0$ ? :: Taux à droite et à gauche. :: Comparez. :: Le taux vaut $1$ à droite et $-1$ à gauche. ;; Elle n'est pas dérivable en $0$, bien que continue.
F :: a :: Exponentielle d'un sinus :: Dériver $e^{\sin x}$. :: u'eᵘ. :: u = sin x. :: $u'=\cos x$. ;; $\cos x\,e^{\sin x}$.
I :: m :: Dérivée d'une réciproque :: Soit $f(x)=x^3+x$. Calculer $(f^{-1})'(2)$. :: Trouvez l'antécédent de 2. :: 1 / f'(a). :: $f(1)=2$ et $f'(1)=4$. ;; $(f^{-1})'(2)=\dfrac14$.
I :: d :: Dérivées successives :: Calculer la dérivée $n$-ième de $xe^x$. :: Leibniz ou récurrence. :: Calculez les premières. :: La dérivée de $(x+n)e^x$ est $(x+n+1)e^x$. ;; Par récurrence, la dérivée $n$-ième est $(x+n)e^x$.
I :: d :: Inégalité des accroissements finis :: Démontrer que $|\sin a-\sin b|\le|a-b|$. :: Théorème des accroissements finis. :: |cos| ≤ 1. :: $\sin a-\sin b=\cos c\,(a-b)$ pour un $c$ entre $a$ et $b$. ;; Comme $|\cos c|\le1$, l'inégalité suit.
I :: a :: Puissance variable :: Dériver $x\mapsto x^x$ sur $]0,+\infty[$. :: Écrivez en exponentielle. :: Produit x ln x. :: $x^x=e^{x\ln x}$. ;; La dérivée est $(\ln x+1)\,x^x$.
I :: d :: Rolle entre deux racines :: Soit $P$ un polynôme ayant deux racines réelles distinctes $a<b$. Montrer que $P'$ a une racine dans $]a,b[$. :: Hypothèses de Rolle. :: P(a) = P(b). :: $P$ est continue sur $[a,b]$, dérivable sur $]a,b[$, et $P(a)=P(b)=0$. ;; Par Rolle, il existe $c\in]a,b[$ avec $P'(c)=0$.
A :: d :: Limite de la dérivée :: Soit $f$ continue sur $I$, dérivable sur $I\setminus\{a\}$, avec $f'(x)\to\ell$ en $a$. Montrer que $f'(a)=\ell$. :: Accroissements finis entre a et x. :: Le point intermédiaire tend vers a. :: $\dfrac{f(x)-f(a)}{x-a}=f'(c_x)$ avec $c_x$ entre $a$ et $x$. ;; Quand $x\to a$, $c_x\to a$, donc le taux tend vers $\ell$.
`);

fill("integrals", R`
I :: s :: Intégrer arctan :: Calculer $\int_0^1\arctan x\,dx$. :: Intégration par parties avec v' = 1. :: Reconnaissez u'/u. :: $\int_0^1\arctan x\,dx=[x\arctan x]_0^1-\int_0^1\dfrac{x}{1+x^2}dx$. ;; La seconde intégrale vaut $\dfrac12\ln2$. ;; Résultat : $\dfrac\pi4-\dfrac{\ln2}2$.
F :: a :: Exponentielle :: Calculer $\int_0^1e^{2x}dx$. :: Primitive e^{2x}/2. :: Bornes. :: $\left[\dfrac{e^{2x}}2\right]_0^1$. ;; $\dfrac{e^2-1}2$.
F :: a :: Tangente :: Calculer $\int_0^{\pi/4}\dfrac{dx}{\cos^2x}$. :: Primitive tan. :: tan(π/4) = 1. :: $[\tan x]_0^{\pi/4}$. ;; $1$.
F :: a :: Arctangente :: Calculer $\int_0^1\dfrac{dx}{1+x^2}$. :: Primitive arctan. :: arctan 1. :: $[\arctan x]_0^1$. ;; $\dfrac\pi4$.
F :: a :: Valeur moyenne du sinus :: Valeur moyenne de $\sin$ sur $[0,\pi]$. :: Intégrale puis division. :: ∫ = 2. :: $\int_0^\pi\sin=2$. ;; $\dfrac2\pi$.
F :: p :: Valeur absolue :: Calculer $\int_{-1}^2|x|\,dx$. :: Découpez en 0. :: Chasles. :: $\int_{-1}^0(-x)\,dx+\int_0^2x\,dx=\dfrac12+2$. ;; $\dfrac52$.
I :: m :: Changement de variable circulaire :: Calculer $\int_0^1\sqrt{1-x^2}\,dx$. :: Posez x = sin t. :: Linéarisez cos². :: On obtient $\int_0^{\pi/2}\cos^2t\,dt$. ;; $\dfrac\pi4$ : l'aire d'un quart de disque.
I :: m :: Forme u'/√u :: Calculer $\int_0^1\dfrac{x}{\sqrt{1+x^2}}dx$. :: Primitive √(1+x²). :: Vérifiez en dérivant. :: $\left[\sqrt{1+x^2}\right]_0^1$. ;; $\sqrt2-1$.
I :: m :: Parties avec logarithme :: Calculer $\int_1^ex\ln x\,dx$. :: u = ln x. :: v = x²/2. :: $\left[\dfrac{x^2}2\ln x\right]_1^e-\int_1^e\dfrac x2dx$. ;; $\dfrac{e^2+1}4$.
I :: m :: Éléments simples :: Calculer $\int_0^1\dfrac{dx}{(x+1)(x+2)}$. :: Décomposez en différence. :: 1/(x+1) − 1/(x+2). :: $\left[\ln\dfrac{x+1}{x+2}\right]_0^1$. ;; $\ln\dfrac43$.
I :: m :: Carré du sinus :: Calculer $\int_0^\pi\sin^2x\,dx$. :: Linéarisez. :: (1 − cos 2x)/2. :: $\int_0^\pi\dfrac{1-\cos2x}2dx$. ;; $\dfrac\pi2$.
I :: c :: Parité :: Calculer $\int_{-2}^2\dfrac{x^3}{1+x^2}dx$ sans primitive. :: La fonction est impaire. :: Intervalle symétrique. :: L'intégrande est impaire. ;; L'intégrale est nulle.
`);

fill("series", R`
I :: s :: Somme télescopique complète :: Montrer que $\sum_{n\ge1}\dfrac1{n(n+2)}$ converge et calculer sa somme. :: Décomposez en éléments simples. :: Deux termes survivent au début. :: $\dfrac1{n(n+2)}=\dfrac12\left(\dfrac1n-\dfrac1{n+2}\right)$. ;; La somme partielle vaut $\dfrac12\left(1+\dfrac12-\dfrac1{N+1}-\dfrac1{N+2}\right)$. ;; La série converge et sa somme est $\dfrac34$.
F :: a :: Géométrique à partir de 1 :: Calculer $\sum_{n\ge1}\left(\dfrac12\right)^n$. :: Premier terme 1/2. :: Raison 1/2. :: $\dfrac{1/2}{1-1/2}$. ;; $1$.
F :: p :: Divergence grossière :: La série $\sum\dfrac n{n+1}$ converge-t-elle ? :: Limite du terme général. :: Condition nécessaire. :: Le terme général tend vers $1$. ;; La série diverge grossièrement.
F :: c :: Riemann :: La série $\sum_{n\ge1}\dfrac1{\sqrt n}$ converge-t-elle ? :: Exposant de Riemann. :: Comparez à 1. :: C'est une série de Riemann d'exposant $\tfrac12\le1$. ;; Elle diverge.
F :: a :: Facteur constant :: Calculer $\sum_{n\ge0}\dfrac3{4^n}$. :: Géométrique de raison 1/4. :: Sortez 3. :: $3\times\dfrac1{1-1/4}$. ;; $4$.
I :: m :: D'Alembert :: Étudier $\sum\dfrac n{2^n}$. :: Quotient de termes consécutifs. :: Limite. :: $\dfrac{u_{n+1}}{u_n}=\dfrac{n+1}{2n}\to\dfrac12<1$. ;; La série converge.
I :: m :: Factorielle :: Étudier $\sum\dfrac1{n!}$. :: Quotient. :: 1/(n+1). :: $\dfrac{u_{n+1}}{u_n}=\dfrac1{n+1}\to0$. ;; Convergence par la règle de d'Alembert.
I :: m :: Équivalent :: Étudier $\sum\dfrac{n+1}{n^3+2}$. :: Équivalent du terme général. :: Termes positifs. :: $u_n\sim\dfrac1{n^2}$, à termes positifs. ;; La série converge.
I :: c :: Série alternée :: Étudier $\sum_{n\ge1}\dfrac{(-1)^n}n$. :: Critère des séries alternées. :: Valeur absolue décroissante vers 0. :: $\dfrac1n$ décroît vers $0$. ;; La série converge, mais non absolument.
I :: m :: Comparaison avec un sinus :: Étudier $\sum_{n\ge1}\sin\dfrac1{n^2}$. :: sin u ~ u. :: Termes positifs. :: $\sin\dfrac1{n^2}\sim\dfrac1{n^2}$. ;; La série converge.
I :: m :: Logarithme télescopique :: Étudier $\sum_{n\ge1}\ln\left(1+\dfrac1n\right)$. :: Écrivez ln(n+1) − ln n. :: Somme partielle. :: La somme partielle vaut $\ln(N+1)$. ;; Elle tend vers $+\infty$ : divergence, bien que le terme général tende vers $0$.
I :: m :: Convergence absolue :: Étudier $\sum_{n\ge1}\dfrac{\cos n}{n^2}$. :: Majorez la valeur absolue. :: Riemann. :: $\left|\dfrac{\cos n}{n^2}\right|\le\dfrac1{n^2}$. ;; La série converge absolument.
I :: m :: Puissance n-ième :: Étudier $\sum\left(\dfrac n{2n+1}\right)^n$. :: Majorez la fraction. :: Géométrique. :: $\dfrac n{2n+1}\le\dfrac12$. ;; Le terme est majoré par $\dfrac1{2^n}$ : convergence.
A :: d :: Comparaison à une intégrale :: Montrer que $\sum_{n\ge2}\dfrac1{n(\ln n)^2}$ converge. :: La fonction est décroissante. :: Primitive −1/ln t. :: Pour $n\ge3$ : $\dfrac1{n\ln^2n}\le\int_{n-1}^n\dfrac{dt}{t\ln^2t}$. ;; La somme est majorée par $\dfrac1{\ln2}$ plus le premier terme : la série converge.
A :: d :: Encadrer un reste :: Soit $R_n=\sum_{k>n}\dfrac1{k^2}$. Montrer que $\dfrac1{n+1}\le R_n\le\dfrac1n$. :: Comparez à des intégrales. :: Décroissance de 1/t². :: $\int_k^{k+1}\dfrac{dt}{t^2}\le\dfrac1{k^2}\le\int_{k-1}^k\dfrac{dt}{t^2}$. ;; En sommant pour $k>n$ : $\dfrac1{n+1}\le R_n\le\dfrac1n$.
`, ["m4-90"]);

fill("taylor", R`
I :: s :: Une limite et sa lecture :: Déterminer la limite en $0$ de $\dfrac{\ln(1+x)-\sin x}{x^2}$. :: Développez à l'ordre 2. :: Le terme en x s'annule. :: $\ln(1+x)=x-\dfrac{x^2}2+o(x^2)$ et $\sin x=x+o(x^2)$. ;; La différence vaut $-\dfrac{x^2}2+o(x^2)$. ;; La limite est $-\dfrac12$.
F :: a :: Cosinus :: Donner le développement limité de $\cos$ à l'ordre $4$ en $0$. :: Puissances paires. :: Signes alternés. :: Formule de Taylor-Young. ;; $1-\dfrac{x^2}2+\dfrac{x^4}{24}+o(x^4)$.
F :: a :: Sinus :: DL de $\sin$ à l'ordre $5$ en $0$. :: Puissances impaires. :: Factorielles. :: Taylor-Young. ;; $x-\dfrac{x^3}6+\dfrac{x^5}{120}+o(x^5)$.
F :: a :: Logarithme :: DL de $\ln(1+x)$ à l'ordre $3$. :: Intégrez 1/(1+x). :: Signes alternés. :: $\dfrac1{1+x}=1-x+x^2+o(x^2)$. ;; $x-\dfrac{x^2}2+\dfrac{x^3}3+o(x^3)$.
F :: a :: Racine :: DL de $\sqrt{1+x}$ à l'ordre $2$. :: (1+x)^α avec α = 1/2. :: α(α−1)/2. :: $\alpha=\tfrac12$. ;; $1+\dfrac x2-\dfrac{x^2}8+o(x^2)$.
F :: m :: Substitution :: DL de $\dfrac1{1+x^2}$ à l'ordre $4$. :: Remplacez u par x². :: 1/(1+u). :: $\dfrac1{1+u}=1-u+u^2+o(u^2)$. ;; $1-x^2+x^4+o(x^4)$.
I :: a :: Produit :: DL à l'ordre $2$ de $e^x\cos x$. :: Multipliez et tronquez. :: Les termes en x² se compensent. :: $\left(1+x+\dfrac{x^2}2\right)\left(1-\dfrac{x^2}2\right)$. ;; $1+x+o(x^2)$.
I :: m :: Tangente :: DL de $\tan$ à l'ordre $3$. :: Quotient sin/cos. :: 1/(1−u). :: $\tan x=\left(x-\dfrac{x^3}6\right)\left(1+\dfrac{x^2}2\right)+o(x^3)$. ;; $x+\dfrac{x^3}3+o(x^3)$.
I :: m :: Composition :: DL de $\ln(\cos x)$ à l'ordre $4$. :: Écrivez cos x = 1 + u. :: Développez ln(1+u). :: $u=-\dfrac{x^2}2+\dfrac{x^4}{24}$ et $\ln(1+u)=u-\dfrac{u^2}2$. ;; $-\dfrac{x^2}2-\dfrac{x^4}{12}+o(x^4)$.
I :: a :: Limite classique :: Limite en $0$ de $\dfrac{1-\cos x}{x^2}$. :: DL d'ordre 2. :: Simplifiez. :: $1-\cos x=\dfrac{x^2}2+o(x^2)$. ;; $\dfrac12$.
I :: a :: Ordre trois :: Limite en $0$ de $\dfrac{e^x-e^{-x}-2x}{x^3}$. :: Développez à l'ordre 3. :: Termes pairs qui s'annulent. :: $e^x-e^{-x}=2x+\dfrac{x^3}3+o(x^3)$. ;; La limite est $\dfrac13$.
I :: m :: Forme exponentielle :: Limite en $0$ de $(1+x)^{1/x}$. :: Passez au logarithme. :: ln(1+x)/x. :: $\dfrac{\ln(1+x)}x\to1$. ;; La limite est $e$.
I :: c :: Développer ailleurs qu'en 0 :: DL de $\ln x$ à l'ordre $2$ en $1$. :: Posez x = 1 + h. :: ln(1+h). :: $h=x-1$. ;; $(x-1)-\dfrac{(x-1)^2}2+o\big((x-1)^2\big)$.
A :: s :: Asymptote et position :: Étudier $f(x)=\sqrt{x^2+x+1}$ en $+\infty$ : asymptote et position. :: Factorisez x. :: DL en 1/x. :: $f(x)=x\sqrt{1+\dfrac1x+\dfrac1{x^2}}=x+\dfrac12+\dfrac3{8x}+o\!\left(\dfrac1x\right)$. ;; L'asymptote est $y=x+\dfrac12$. ;; Le terme suivant est positif : la courbe est au-dessus pour $x$ grand.
A :: m :: Forme indéterminée exponentielle :: Limite en $0$ de $\left(\dfrac{\sin x}x\right)^{1/x^2}$. :: Logarithme. :: DL de sin x / x. :: $\ln\dfrac{\sin x}x=\ln\left(1-\dfrac{x^2}6+o(x^2)\right)\sim-\dfrac{x^2}6$. ;; La limite est $e^{-1/6}$.
A :: d :: Intégrer un développement :: Obtenir le DL de $\arctan$ à l'ordre $5$. :: Partez de sa dérivée. :: Un DL s'intègre terme à terme. :: $\dfrac1{1+x^2}=1-x^2+x^4+o(x^4)$. ;; En intégrant avec $\arctan0=0$ : $x-\dfrac{x^3}3+\dfrac{x^5}5+o(x^5)$.
`, ["m4-32", "m4-66"]);

fill("compactness", R`
I :: s :: Une suite et sa limite :: Montrer que $K=\{0\}\cup\{1/n,\ n\in\mathbb N^*\}$ est un compact de $\mathbb R$. :: Borné et fermé. :: Où s'accumulent les points ? :: $K\subset[0,1]$ : il est borné. ;; Une suite convergente d'éléments de $K$ est stationnaire ou tend vers $0$, qui est dans $K$ : $K$ est fermé. ;; Fermé et borné dans $\mathbb R$, $K$ est compact.
F :: c :: Demi-droite :: $[0,+\infty[$ est-il compact ? :: Est-il borné ? :: Théorème de Borel-Lebesgue sur ℝ. :: Il est fermé mais non borné. ;; Il n'est pas compact.
F :: c :: Ensemble fini :: Un ensemble fini de réels est-il compact ? :: Borné et fermé. :: Suites. :: Il est borné et fermé. ;; Oui.
F :: c :: Les entiers :: $\mathbb Z$ est-il compact ? :: Bornitude. :: Suite sans sous-suite convergente. :: La suite $u_n=n$ n'a aucune sous-suite convergente. ;; Non.
F :: c :: Un segment quelconque :: Pourquoi $[-3,5]$ est-il compact ? :: Fermé borné. :: Dimension finie. :: C'est un intervalle fermé et borné. ;; Il est compact.
F :: a :: Extraire une sous-suite :: Donner une sous-suite convergente de $u_n=(-1)^n+\dfrac1{n+1}$. :: Choisissez les rangs pairs. :: Limite 1. :: $u_{2n}=1+\dfrac1{2n+1}$. ;; Elle converge vers $1$.
I :: d :: Image d'un compact :: Montrer que l'image d'un compact $K$ par une fonction continue est compacte. :: Prenez une suite dans f(K). :: Extrayez dans K. :: Soit $y_n=f(x_n)$ avec $x_n\in K$ ; une sous-suite de $(x_n)$ converge vers $x\in K$. ;; Par continuité, $y_{\varphi(n)}\to f(x)\in f(K)$.
I :: d :: Réunion de deux compacts :: Montrer que la réunion de deux compacts est compacte. :: Une suite visite l'un des deux une infinité de fois. :: Extrayez. :: Une infinité de termes appartiennent à l'un, disons $K_1$. ;; On en extrait une sous-suite convergeant dans $K_1$, donc dans la réunion.
I :: d :: Intersection :: Montrer que l'intersection de deux compacts de $\mathbb R$ est compacte. :: Bornée et fermée. :: Propriétés des fermés. :: Elle est bornée car incluse dans le premier. ;; Intersection de deux fermés, elle est fermée : elle est compacte.
I :: p :: Image compacte, départ non compact :: $\sin(\mathbb R)$ est-il compact ? Que dit cet exemple ? :: Quelle est l'image ? :: Réciproque du théorème. :: $\sin(\mathbb R)=[-1,1]$, compact. ;; Une image peut être compacte sans que le départ le soit : la réciproque est fausse.
I :: p :: Rationnels d'un segment :: $\mathbb Q\cap[0,1]$ est-il compact ? :: Est-il fermé ? :: Approchez un irrationnel. :: Des rationnels de $[0,1]$ tendent vers $\dfrac{\sqrt2}2\notin\mathbb Q$. ;; Il n'est pas fermé, donc pas compact.
I :: m :: Continuité uniforme simple :: Montrer que $x\mapsto x^2$ est uniformément continue sur $[0,1]$. :: Factorisez la différence. :: Majorez x + y. :: $|x^2-y^2|=|x-y|\,|x+y|\le2|x-y|$. ;; Lipschitzienne, donc uniformément continue.
A :: d :: Théorème de Heine :: Démontrer qu'une fonction continue sur un segment est uniformément continue. :: Raisonnez par l'absurde avec deux suites. :: Extrayez. :: Sinon il existe $\varepsilon>0$ et des suites avec $|x_n-y_n|\to0$ et $|f(x_n)-f(y_n)|\ge\varepsilon$. ;; Une sous-suite $x_{\varphi(n)}$ converge vers $\ell$, et $y_{\varphi(n)}$ aussi. ;; Par continuité en $\ell$, $f(x_{\varphi(n)})-f(y_{\varphi(n)})\to0$ : contradiction.
A :: p :: Pas uniformément continue :: Montrer que $x\mapsto x^2$ n'est pas uniformément continue sur $\mathbb R$. :: Deux suites proches. :: Prenez n et n + 1/n. :: $x_n=n$ et $y_n=n+\dfrac1n$ vérifient $y_n-x_n\to0$. ;; $y_n^2-x_n^2=2+\dfrac1{n^2}$ ne tend pas vers $0$.
A :: d :: Fermé dans un compact :: Montrer qu'une partie fermée d'un compact est compacte. :: Extrayez dans le compact. :: Utilisez la fermeture. :: Une suite de $F\subset K$ admet une sous-suite convergeant vers $x\in K$. ;; $F$ étant fermé, $x\in F$.
A :: d :: Compacts emboîtés :: Soit $(K_n)$ une suite décroissante de compacts non vides. Montrer que leur intersection est non vide. :: Choisissez un point dans chacun. :: Extrayez. :: On prend $x_n\in K_n\subset K_0$ et une sous-suite convergeant vers $x$. ;; Pour tout $p$, les termes finissent dans $K_p$, fermé : $x\in K_p$. ;; Donc $x$ est dans l'intersection.
`, ["m4-68"]);
fill("vector-spaces", R`
I :: s :: Un sous-espace de polynômes :: Soit $F=\{P\in\mathbb R_2[X]\mid P(1)=0\}$. Montrer que $F$ est un sous-espace vectoriel, en donner une base et un supplémentaire. :: Évaluation en 1. :: Factorisez par X − 1. :: $F$ contient le polynôme nul et est stable par combinaison linéaire. ;; $P\in F$ équivaut à $P=(X-1)(aX+b)$ : base $\big(X-1,\,X(X-1)\big)$. ;; Les constantes forment un supplémentaire : elles ne sont nulles en $1$ que si elles sont nulles, et les dimensions s'ajoutent à $3$.
F :: p :: Demi-droite :: $\{x\in\mathbb R\mid x\ge0\}$ est-il un sous-espace vectoriel de $\mathbb R$ ? :: Multipliez par −1. :: Stabilité. :: $1$ y appartient mais pas $-1$. ;; Non.
F :: c :: Le vecteur nul :: L'ensemble $\{(x,y)\mid y=x+1\}$ est-il un sous-espace vectoriel ? :: Testez (0,0). :: Condition nécessaire. :: $(0,0)$ ne vérifie pas $0=1$. ;; Non : c'est une droite affine.
F :: a :: Droite engendrée :: Décrire $\operatorname{Vect}\big((1,2)\big)$ par une équation. :: Multiples de (1,2). :: y en fonction de x. :: Les vecteurs sont $(t,2t)$. ;; La droite $y=2x$.
F :: c :: Contenu obligatoire :: Quel vecteur appartient à tout sous-espace vectoriel ? :: Multipliez par 0. :: Définition. :: Si $v\in F$, alors $0\cdot v\in F$. ;; Le vecteur nul.
I :: p :: Réunion de deux droites :: La réunion des deux axes de $\mathbb R^2$ est-elle un sous-espace ? :: Additionnez un vecteur de chaque axe. :: (1,0) + (0,1). :: $(1,1)$ n'est sur aucun axe. ;; La réunion n'est pas stable par somme.
I :: d :: Fonctions paires :: Montrer que les fonctions paires de $\mathbb R$ dans $\mathbb R$ forment un sous-espace vectoriel. :: Combinaison linéaire. :: Évaluez en −x. :: La fonction nulle est paire. ;; $(\lambda f+g)(-x)=\lambda f(x)+g(x)$ : la combinaison est paire.
I :: m :: Formule de Grassmann :: $F$ et $G$ sont deux plans distincts de $\mathbb R^3$ passant par $0$. Quelle est la dimension de $F\cap G$ ? :: dim(F+G). :: F + G est tout l'espace. :: $F+G=\mathbb R^3$ car les plans sont distincts. ;; $\dim(F\cap G)=2+2-3=1$.
I :: a :: Matrices symétriques :: Donner une base et la dimension des matrices symétriques d'ordre $2$. :: Trois coefficients libres. :: Écrivez la forme générale. :: Une telle matrice est $\begin{pmatrix}a&b\\b&c\end{pmatrix}$. ;; La dimension est $3$.
A :: d :: Intersection :: Démontrer que l'intersection de deux sous-espaces vectoriels en est un. :: Zéro et stabilité. :: Appartenance aux deux. :: $0$ appartient aux deux. ;; Si $u,v$ sont dans l'intersection, $\lambda u+v$ appartient à $F$ et à $G$.
A :: d :: Quand la réunion convient :: Démontrer que $F\cup G$ est un sous-espace si et seulement si $F\subset G$ ou $G\subset F$. :: Sens direct par l'absurde. :: Somme de deux vecteurs exclus. :: Le sens réciproque est immédiat. Sinon, soient $u\in F\setminus G$ et $v\in G\setminus F$. ;; Si $u+v\in F$ alors $v\in F$ ; si $u+v\in G$ alors $u\in G$ : contradiction, donc $F\cup G$ n'est pas stable.
A :: d :: Symétriques et antisymétriques :: Montrer que $\mathcal M_n(\mathbb R)$ est somme directe des matrices symétriques et antisymétriques. :: Analyse et synthèse. :: Utilisez la transposée. :: Si $M=S+A$, alors $M^{\top}=S-A$, d'où $S=\dfrac{M+M^{\top}}2$ et $A=\dfrac{M-M^{\top}}2$. ;; Ces matrices conviennent : existence et unicité, donc somme directe.
A :: d :: Liberté de deux exponentielles :: Montrer que $x\mapsto e^x$ et $x\mapsto e^{2x}$ forment une famille libre. :: Supposez une combinaison nulle. :: Évaluez ou dérivez. :: $ae^x+be^{2x}=0$ pour tout $x$ ; en divisant par $e^x$ : $a+be^x=0$. ;; La fonction $a+be^x$ n'est constante nulle que si $b=0$, puis $a=0$.
`, ["m4-37"]);

fill("basis", R`
I :: s :: Base et coordonnées dans R³ :: Montrer que $\big((1,1,1),(1,1,0),(1,0,0)\big)$ est une base de $\mathbb R^3$ et donner les coordonnées de $(3,2,1)$. :: Résolvez le système en a, b, c. :: Commencez par la dernière coordonnée. :: $a(1,1,1)+b(1,1,0)+c(1,0,0)=(x,y,z)$ donne $a=z$, $b=y-z$, $c=x-y$ : solution unique. ;; La famille est donc une base. ;; Pour $(3,2,1)$ : coordonnées $(1,1,1)$.
F :: c :: Dimension des polynômes :: Quelle est la dimension de $\mathbb R_3[X]$ ? :: Base canonique. :: Comptez les monômes. :: Base $(1,X,X^2,X^3)$. ;; $4$.
F :: c :: Dimension des matrices :: Dimension de $\mathcal M_{2,3}(\mathbb R)$ ? :: Matrices élémentaires. :: Lignes fois colonnes. :: Il y a une matrice élémentaire par coefficient. ;; $6$.
F :: c :: Trop de vecteurs :: Quatre vecteurs de $\mathbb R^3$ peuvent-ils être libres ? :: Dimension. :: Théorème. :: Une famille libre a au plus $\dim E$ vecteurs. ;; Non.
I :: m :: Calculer un rang :: Rang de la famille $\big((1,2,3),(2,4,6),(1,0,1)\big)$ ? :: Cherchez une relation. :: Les deux premiers. :: Le deuxième est le double du premier. ;; Les premier et troisième sont libres : rang $2$.
I :: a :: Compléter une famille :: Compléter $(1,1,0)$ en une base de $\mathbb R^3$. :: Ajoutez des vecteurs canoniques. :: Vérifiez la liberté. :: On ajoute $(0,1,0)$ et $(0,0,1)$. ;; La famille obtenue est libre à trois vecteurs : c'est une base.
I :: a :: Coordonnées dans une base :: Coordonnées de $(2,3)$ dans la base $\big((1,0),(1,1)\big)$. :: Système 2×2. :: Seconde coordonnée d'abord. :: $a+b=2$ et $b=3$. ;; $(-1,3)$.
I :: m :: Hyperplan de R⁴ :: Base et dimension de $\{(x,y,z,t)\mid x+y+z+t=0\}$. :: Exprimez t. :: Trois paramètres. :: $t=-x-y-z$. ;; Base $\big((1,0,0,-1),(0,1,0,-1),(0,0,1,-1)\big)$, dimension $3$.
I :: a :: Trace nulle :: Dimension des matrices $2\times2$ de trace nulle. :: d = −a. :: Trois paramètres. :: La forme générale est $\begin{pmatrix}a&b\\c&-a\end{pmatrix}$. ;; Dimension $3$.
I :: a :: Polynômes nuls en 0 :: Base de $\{P\in\mathbb R_2[X]\mid P(0)=0\}$. :: Terme constant nul. :: Monômes restants. :: $P=aX+bX^2$. ;; Base $(X,X^2)$, dimension $2$.
A :: d :: Égalité par la dimension :: Soit $F\subset E$ avec $\dim F=\dim E$ finie. Montrer que $F=E$. :: Prenez une base de F. :: Elle est libre dans E. :: Une base de $F$ est une famille libre de $E$ à $\dim E$ éléments. ;; C'est donc une base de $E$, d'où $E=F$.
A :: d :: Degrés échelonnés :: Montrer qu'une famille de polynômes non nuls de degrés deux à deux distincts est libre. :: Regardez le plus haut degré. :: Son coefficient doit être nul. :: Dans une combinaison nulle à coefficients non tous nuls, le terme de plus haut degré ne peut être compensé. ;; Contradiction : tous les coefficients sont nuls.
A :: s :: Base de Lagrange :: On pose $L_0=\dfrac{(X-1)(X-2)}2$, $L_1=-X(X-2)$, $L_2=\dfrac{X(X-1)}2$. Montrer que c'est une base de $\mathbb R_2[X]$. :: Évaluez en 0, 1, 2. :: L_i vaut 1 en i et 0 ailleurs. :: Si $\sum a_iL_i=0$, l'évaluation en $j$ donne $a_j=0$. ;; Famille libre de trois éléments en dimension $3$ : c'est une base.
A :: s :: Matrice de passage :: Donner la matrice de passage de la base canonique à $\big((1,1),(1,-1)\big)$ et son inverse. :: Les nouveaux vecteurs en colonnes. :: P² = 2I. :: $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. ;; $P^2=2I$, donc $P^{-1}=\dfrac12P$.
`);

fill("linear-maps", R`
I :: s :: Noyau, image et théorème du rang :: Soit $f(x,y,z)=(x-y,\,y-z,\,z-x)$. Déterminer $\ker f$ et $\operatorname{Im}f$, puis vérifier le théorème du rang. :: Résolvez f = 0. :: La somme des coordonnées de l'image. :: $\ker f$ : $x=y=z$, soit $\operatorname{Vect}(1,1,1)$. ;; Les images vérifient $a+b+c=0$ ; le rang vaut $2$, donc l'image est ce plan. ;; $1+2=3$.
F :: p :: Translation :: $f(x)=x+1$ est-elle linéaire de $\mathbb R$ dans $\mathbb R$ ? :: f(0). :: Condition nécessaire. :: $f(0)=1\neq0$. ;; Non : elle est affine.
F :: c :: Image du vecteur nul :: Que vaut $f(0)$ pour $f$ linéaire ? :: 0 = 0·v. :: Homogénéité. :: $f(0\cdot v)=0\cdot f(v)$. ;; $f(0)=0$.
F :: a :: Matrice d'une application :: Matrice de $f(x,y)=(x+y,\,x-y)$ dans la base canonique. :: Images des vecteurs de base. :: En colonnes. :: $f(1,0)=(1,1)$ et $f(0,1)=(1,-1)$. ;; $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
F :: a :: Dérivation :: Montrer que $P\mapsto P'$ est un endomorphisme de $\mathbb R_n[X]$. :: Linéarité et stabilité. :: Le degré baisse. :: $(\lambda P+Q)'=\lambda P'+Q'$. ;; Le degré n'augmente pas : c'est un endomorphisme.
F :: a :: Noyau de la dérivation :: Quel est le noyau de $P\mapsto P'$ ? :: Dérivée nulle. :: Sur ℝ. :: $P'=0$. ;; Les polynômes constants.
F :: a :: Composer :: Pour $f(x,y)=(2x,2y)$, calculer $f\circ f$. :: Appliquez deux fois. :: Facteur 4. :: $f(f(x,y))=f(2x,2y)$. ;; $(4x,4y)$.
I :: a :: Image d'une application de rang 1 :: Image de $f(x,y)=(x+y,\,2x+2y)$ ? :: Factorisez. :: Direction fixe. :: $f(x,y)=(x+y)(1,2)$. ;; $\operatorname{Vect}(1,2)$.
I :: m :: Forme linéaire trace :: Dimension du noyau de la trace sur $\mathcal M_2(\mathbb R)$ ? :: Théorème du rang. :: Le rang vaut 1. :: La trace est une forme linéaire non nulle, de rang $1$. ;; $\dim\ker=4-1=3$.
I :: s :: Inverser une application :: Montrer que $f(x,y)=(x+2y,\,3x+5y)$ est bijective et donner $f^{-1}$. :: Déterminant. :: Résolvez f(x,y) = (a,b). :: Le déterminant vaut $-1\neq0$. ;; $f^{-1}(a,b)=(-5a+2b,\,3a-b)$.
I :: s :: Rang sur des polynômes :: Soit $f(P)=P-XP'$ sur $\mathbb R_2[X]$. Donner noyau et rang. :: Images de 1, X, X². :: f(X) = 0. :: $f(1)=1$, $f(X)=0$, $f(X^2)=-X^2$. ;; $\ker f=\operatorname{Vect}(X)$ et le rang vaut $2$.
I :: a :: Une projection :: Soit $p(x,y)=(x-y,\,0)$. Montrer que $p\circ p=p$ et préciser noyau et image. :: Calculez p(p(v)). :: Quels vecteurs sont annulés ? :: $p(x-y,0)=(x-y,0)$. ;; Noyau : la droite $y=x$ ; image : l'axe des abscisses.
I :: a :: Symétrie associée :: Avec ce projecteur $p$, calculer $s=2p-\mathrm{Id}$ et $s\circ s$. :: Développez (2p − Id)². :: p² = p. :: $s(x,y)=(x-2y,\,-y)$. ;; $s^2=4p^2-4p+\mathrm{Id}=\mathrm{Id}$ : c'est une symétrie.
A :: d :: Noyaux itérés :: Montrer que $\ker f\subset\ker f^2$, avec égalité si et seulement si $\ker f\cap\operatorname{Im}f=\{0\}$. :: Prenez y = f(x). :: Les deux sens. :: Si $f(x)=0$ alors $f^2(x)=0$. ;; $y\in\ker f\cap\operatorname{Im}f$ s'écrit $y=f(x)$ avec $x\in\ker f^2$ ; $y=0$ équivaut à $x\in\ker f$.
A :: d :: Injective et familles libres :: Montrer qu'une application linéaire injective transforme une famille libre en famille libre. :: Combinaison nulle des images. :: Noyau réduit à 0. :: Si $\sum a_if(e_i)=0$ alors $f\left(\sum a_ie_i\right)=0$. ;; Par injectivité $\sum a_ie_i=0$, donc tous les $a_i$ sont nuls.
I :: m :: Application définie sur une base :: $f$ linéaire de $\mathbb R^2$ vérifie $f(1,0)=(2,1)$ et $f(0,1)=(-1,3)$. Calculer $f(4,2)$. :: Décomposez (4,2) sur la base. :: Utilisez la linéarité. :: $(4,2)=4(1,0)+2(0,1)$. ;; $f(4,2)=4(2,1)+2(-1,3)=(6,10)$.
`);

fill("matrices", R`
I :: s :: Inverser une matrice d'ordre 3 :: Soit $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$. Calculer $\det A$, puis $A^{-1}$ et vérifier. :: Développez selon la première ligne. :: Résolvez AX = Y. :: $\det A=1\times1-1\times(0-1)=2$. ;; En résolvant le système : $A^{-1}=\dfrac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$. ;; Le produit $AA^{-1}$ redonne l'identité.
F :: a :: Transposée :: Transposer $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$. :: Lignes en colonnes. :: Taille 3×2. :: Chaque ligne devient une colonne. ;; $\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.
F :: a :: Trace :: Trace de $\begin{pmatrix}2&7\\1&-5\end{pmatrix}$ ? :: Diagonale. :: Somme. :: $2+(-5)$. ;; $-3$.
F :: c :: Taille d'un produit :: Taille de $AB$ si $A$ est $2\times3$ et $B$ est $3\times4$ ? :: Dimensions intérieures. :: Dimensions extérieures. :: Les $3$ coïncident. ;; $2\times4$.
F :: a :: Déterminant triangulaire :: Déterminant d'une matrice triangulaire de diagonale $1,2,3$ ? :: Produit diagonal. :: Théorème. :: $1\times2\times3$. ;; $6$.
I :: a :: Sarrus :: Calculer $\det\begin{pmatrix}2&0&1\\1&3&0\\0&1&1\end{pmatrix}$. :: Développez la première ligne. :: Un zéro aide. :: $2\times(3\times1-0)+1\times(1\times1-3\times0)$. ;; $7$.
I :: p :: Homogénéité du déterminant :: Pour $A$ d'ordre $3$, que vaut $\det(2A)$ ? :: Chaque colonne est multipliée. :: Multilinéarité. :: Les trois colonnes sont multipliées par $2$. ;; $8\det A$, et non $2\det A$.
I :: p :: Identité remarquable matricielle :: A-t-on toujours $(A+B)^2=A^2+2AB+B^2$ ? :: Développez sans commuter. :: Quand AB = BA. :: $(A+B)^2=A^2+AB+BA+B^2$. ;; La formule exige $AB=BA$.
I :: d :: Inverse avec un nilpotent :: Si $N^3=0$, montrer que $I-N$ est inversible. :: Somme géométrique. :: Développez le produit. :: $(I-N)(I+N+N^2)=I-N^3$. ;; Cela vaut $I$ : $(I-N)^{-1}=I+N+N^2$.
I :: d :: Déterminant de l'inverse :: Exprimer $\det(A^{-1})$ en fonction de $\det A$. :: det(AB). :: AA⁻¹ = I. :: $\det A\det(A^{-1})=\det I=1$. ;; $\det(A^{-1})=\dfrac1{\det A}$.
A :: d :: Trace d'un produit :: Démontrer que $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. :: Écrivez les coefficients. :: Échangez les sommes. :: $\operatorname{tr}(AB)=\sum_i\sum_ka_{ik}b_{ki}$. ;; En échangeant les sommes on obtient $\sum_k\sum_ib_{ki}a_{ik}=\operatorname{tr}(BA)$.
A :: d :: Un commutateur impossible :: Montrer qu'il n'existe pas $A,B\in\mathcal M_n(\mathbb R)$ avec $AB-BA=I_n$. :: Prenez la trace. :: tr(AB) = tr(BA). :: La trace du premier membre est nulle. ;; Celle de $I_n$ vaut $n\neq0$ : impossible.
A :: s :: Commutant d'une diagonale :: Déterminer les matrices qui commutent avec $\operatorname{diag}(1,2)$. :: Comparez les coefficients. :: Les hors diagonale. :: Avec $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $DM=MD$ impose $b=2b$ et $2c=c$. ;; $b=c=0$ : ce sont les matrices diagonales.
A :: d :: Vandermonde d'ordre 3 :: Montrer que le déterminant de lignes $(1,a,a^2)$, $(1,b,b^2)$, $(1,c,c^2)$ vaut $(b-a)(c-a)(c-b)$. :: Soustrayez la première ligne. :: Factorisez. :: Après $L_2-L_1$ et $L_3-L_1$, on factorise $b-a$ et $c-a$. ;; Il reste $\det\begin{pmatrix}1&b+a\\1&c+a\end{pmatrix}=c-b$.
I :: m :: Puissance d'une matrice nilpotente :: Calculer $N^2$ et $N^3$ pour $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. :: Multipliez ligne par colonne. :: Les 1 se décalent. :: $N^2$ a un unique $1$, en haut à droite. ;; $N^3=0$ : la matrice est nilpotente.
`, ["f34-matrices-0"]);

fill("eigenvalues", R`
I :: s :: Diagonaliser et calculer les puissances :: Soit $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Diagonaliser $A$ puis exprimer $A^n$. :: Polynôme caractéristique. :: A^n = P D^n P⁻¹. :: $\chi_A=\lambda^2-7\lambda+10$ : valeurs propres $2$ et $5$, vecteurs $(1,-2)$ et $(1,1)$. ;; $P=\begin{pmatrix}1&1\\-2&1\end{pmatrix}$, $P^{-1}=\dfrac13\begin{pmatrix}1&-1\\2&1\end{pmatrix}$. ;; $A^n=\dfrac13\begin{pmatrix}2^n+2\cdot5^n&5^n-2^n\\2\cdot5^n-2^{n+1}&2^{n+1}+5^n\end{pmatrix}$.
F :: c :: Matrice triangulaire :: Valeurs propres de $\begin{pmatrix}1&5\\0&7\end{pmatrix}$ ? :: Diagonale. :: Triangulaire. :: Le polynôme caractéristique est $(\lambda-1)(\lambda-7)$. ;; $1$ et $7$.
F :: c :: Trace et déterminant :: Une matrice $2\times2$ a pour valeurs propres $1$ et $4$. Donner trace et déterminant. :: Somme et produit. :: Racines du polynôme. :: La trace est la somme, le déterminant le produit. ;; Trace $5$, déterminant $4$.
F :: c :: Valeur propre nulle :: Que signifie que $0$ est valeur propre de $A$ ? :: Noyau. :: Inversibilité. :: Il existe $X\neq0$ avec $AX=0$. ;; $A$ n'est pas inversible.
F :: c :: L'identité :: Valeurs et vecteurs propres de $I_n$ ? :: IX = X. :: Tous les vecteurs. :: $IX=X$ pour tout $X$. ;; Seule valeur propre $1$, tout vecteur non nul est propre.
F :: a :: Polynôme caractéristique :: Polynôme caractéristique de $\begin{pmatrix}0&1\\1&0\end{pmatrix}$. :: det(λI − A). :: Différence de carrés. :: $\lambda^2-1$. ;; Valeurs propres $\pm1$.
I :: c :: Rotation sans valeur propre réelle :: La rotation d'angle $\pi/2$ a-t-elle des valeurs propres réelles ? complexes ? :: λ² + 1. :: Racines. :: $\chi=\lambda^2+1$. ;; Aucune réelle ; $\pm i$ sur $\mathbb C$.
I :: d :: Valeurs propres de A² :: Si $AX=\lambda X$ avec $X\neq0$, que dire de $A^2$ ? :: Appliquez A deux fois. :: Linéarité. :: $A^2X=A(\lambda X)=\lambda^2X$. ;; $\lambda^2$ est valeur propre de $A^2$.
I :: a :: Diagonaliser une symétrique :: Diagonaliser $\begin{pmatrix}3&1\\1&3\end{pmatrix}$. :: Somme des lignes. :: Vecteurs (1,1) et (1,−1). :: $(1,1)$ est propre pour $4$, $(1,-1)$ pour $2$. ;; $D=\operatorname{diag}(4,2)$ dans cette base.
I :: d :: Projecteur :: Quelles valeurs propres peut avoir $p$ tel que $p^2=p$ ? :: Appliquez à un vecteur propre. :: λ² = λ. :: $\lambda^2X=\lambda X$ avec $X\neq0$. ;; $\lambda\in\{0,1\}$.
A :: d :: Liberté des vecteurs propres :: Montrer que deux vecteurs propres associés à des valeurs propres distinctes sont libres. :: Combinaison nulle puis appliquez f. :: Éliminez un terme. :: De $au+bv=0$ on tire $a\lambda u+b\mu v=0$. ;; En retranchant $\lambda$ fois la première : $b(\mu-\lambda)v=0$, donc $b=0$ puis $a=0$.
A :: d :: AB et BA :: Montrer que $AB$ et $BA$ ont les mêmes valeurs propres non nulles. :: Partez de ABX = λX. :: Appliquez B. :: $BA(BX)=B(ABX)=\lambda BX$. ;; $BX\neq0$, sinon $\lambda X=0$ : $\lambda$ est valeur propre de $BA$.
A :: s :: Fibonacci :: Soit $F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$. Exprimer $F_n$ à l'aide des racines de $r^2=r+1$. :: Valeurs propres de la matrice compagnon. :: Conditions initiales. :: Les racines sont $\varphi=\dfrac{1+\sqrt5}2$ et $\psi=\dfrac{1-\sqrt5}2$, et $F_n=a\varphi^n+b\psi^n$. ;; $F_0=0$ et $F_1=1$ donnent $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$.
`);

fill("polynomials", R`
I :: s :: Factoriser sur R et sur C :: Factoriser $X^4-1$ sur $\mathbb R$ puis sur $\mathbb C$. :: Différence de carrés. :: X² + 1 sur ℂ. :: $X^4-1=(X^2-1)(X^2+1)$. ;; Sur $\mathbb R$ : $(X-1)(X+1)(X^2+1)$, le dernier étant irréductible. ;; Sur $\mathbb C$ : $(X-1)(X+1)(X-i)(X+i)$.
F :: c :: Degré d'un produit :: $\deg P=3$ et $\deg Q=4$. Degré de $PQ$ ? :: Ajoutez. :: Coefficients dominants. :: Les degrés s'ajoutent. ;; $7$.
F :: c :: Sans racine réelle :: $X^2+1$ a-t-il une racine réelle ? :: Signe. :: Un carré est positif. :: $x^2+1\ge1$. ;; Non.
F :: a :: Polynôme dérivé :: Dériver $X^3-3X$. :: Terme à terme. :: Puissances. :: $3X^2-3$. ;; $3(X-1)(X+1)$.
I :: m :: Racine multiple :: Multiplicité de $1$ dans $X^3-3X+2$ ? :: Testez P et P'. :: Puis P''. :: $P(1)=0$ et $P'(1)=0$, mais $P''(1)=6\neq0$. ;; Multiplicité $2$.
I :: a :: Reste sans diviser :: Reste de la division de $X^{10}$ par $X-1$. :: P(1). :: Théorème du reste. :: Le reste est la valeur en $1$. ;; $1$.
I :: m :: Diviseur de degré 2 :: Reste de la division de $X^n$ par $(X-1)(X-2)$. :: Reste de la forme aX + b. :: Évaluez en 1 et 2. :: $a+b=1$ et $2a+b=2^n$. ;; $(2^n-1)X+2-2^n$.
I :: a :: PGCD :: PGCD de $X^2-1$ et $X^2-3X+2$. :: Factorisez. :: Facteur commun. :: $(X-1)(X+1)$ et $(X-1)(X-2)$. ;; $X-1$.
I :: a :: Relations coefficients-racines :: Somme et produit des racines de $X^3-6X^2+11X-6$. :: Formules de Viète. :: Signes. :: La somme vaut $6$ et le produit $6$. ;; Les racines sont $1,2,3$.
I :: s :: Interpolation :: Trouver $P$ de degré au plus $2$ avec $P(0)=1$, $P(1)=3$, $P(2)=7$. :: P = aX² + bX + c. :: Système. :: $c=1$, $a+b=2$, $4a+2b=6$. ;; $P=X^2+X+1$.
I :: m :: Identité de Sophie Germain :: Factoriser $X^4+4$ sur $\mathbb R$. :: Ajoutez et retirez 4X². :: Différence de carrés. :: $X^4+4=(X^2+2)^2-(2X)^2$. ;; $(X^2-2X+2)(X^2+2X+2)$.
A :: d :: Trop de racines :: Montrer qu'un polynôme ayant une infinité de racines est nul. :: Degré. :: Au plus n racines. :: Un polynôme non nul de degré $n$ a au plus $n$ racines. ;; S'il en a une infinité, il est nul.
A :: d :: Polynôme périodique :: Montrer que $P(X+1)=P(X)$ impose $P$ constant. :: Considérez P − P(0). :: Racines entières. :: $Q=P-P(0)$ s'annule en tous les entiers. ;; $Q$ a une infinité de racines : $Q=0$.
A :: s :: Divisibilité par X² + X + 1 :: Montrer que $X^2+X+1$ divise $X^8+X^4+1$. :: Racines j et son conjugué. :: j³ = 1. :: $j^8=j^2$ et $j^4=j$, donc $j^8+j^4+1=0$. ;; Le polynôme étant réel, $\overline j$ est aussi racine : les deux racines simples donnent la divisibilité.
A :: d :: Racines conjuguées :: Montrer que si $P\in\mathbb R[X]$ et $P(z)=0$, alors $P(\overline z)=0$. :: Conjuguez l'égalité. :: Les coefficients sont réels. :: $\overline{P(z)}=\sum\overline{a_k}\,\overline z^{\,k}=P(\overline z)$. ;; Comme $P(z)=0$, on a $P(\overline z)=0$.
`, ["f37-polynomials-0"]);

fill("linear-systems", R`
I :: s :: Pivot de Gauss pas à pas :: Résoudre $x+y+z=3$, $x+2y+3z=6$, $2x-y+z=2$. :: Éliminez x dans les lignes 2 et 3. :: Remontez. :: $L_2-L_1$ : $y+2z=3$. $L_3-2L_1$ : $-3y-z=-4$. ;; Avec $y=3-2z$ : $5z=5$, donc $z=1$. ;; $(x,y,z)=(1,1,1)$.
F :: c :: Système homogène :: Un système homogène peut-il n'avoir aucune solution ? :: Solution évidente. :: Zéro. :: Le vecteur nul convient toujours. ;; Non.
F :: a :: Somme et différence :: Résoudre $x+y=2$ et $x-y=0$. :: Ajoutez. :: Puis retranchez. :: $2x=2$. ;; $(1,1)$.
F :: c :: Équations proportionnelles :: Résoudre $x+y=1$ et $2x+2y=2$. :: Même équation. :: Un paramètre. :: La seconde est le double de la première. ;; $\{(t,1-t),\ t\in\mathbb R\}$.
I :: a :: Deux équations, trois inconnues :: Résoudre $x+y+z=1$ et $x-y+z=3$. :: Retranchez. :: Un paramètre. :: $2y=-2$, donc $y=-1$ et $x+z=2$. ;; $\{(t,-1,2-t)\}$.
I :: m :: Condition de compatibilité :: Pour quel $a$ le système $x+y=1$, $y+z=2$, $x-z=a$ a-t-il des solutions ? :: Combinez les deux premières. :: Comparez. :: $L_1-L_2$ donne $x-z=-1$. ;; Compatible si et seulement si $a=-1$.
I :: a :: Dimension des solutions :: Dimension de l'espace des solutions de $x+y-z=0$, $2x+2y-2z=0$. :: Rang. :: Une seule équation utile. :: Le rang vaut $1$ en dimension $3$. ;; Dimension $2$.
I :: d :: Formules de Cramer :: Résoudre $ax+by=e$, $cx+dy=f$ lorsque $ad-bc\neq0$. :: Éliminez y. :: Divisez par le déterminant. :: En multipliant et retranchant : $(ad-bc)x=ed-bf$. ;; $x=\dfrac{ed-bf}{ad-bc}$ et $y=\dfrac{af-ec}{ad-bc}$.
I :: s :: Discussion à un paramètre :: Discuter selon $m$ : $x+my=1$, $mx+y=1$. :: Déterminant 1 − m². :: Traitez m = ±1. :: Si $m\neq\pm1$ : $x=y=\dfrac1{1+m}$. ;; $m=1$ : infinité de solutions ($x+y=1$). ;; $m=-1$ : les équations $x-y=1$ et $y-x=1$ sont incompatibles.
I :: s :: Parabole par trois points :: Trouver $y=ax^2+bx+c$ passant par $(1,2)$, $(2,3)$, $(3,6)$. :: Trois équations. :: Différences successives. :: $3a+b=1$ et $5a+b=3$. ;; $a=1$, $b=-2$, $c=3$.
I :: c :: Rang et inconnues :: Un système compatible a $5$ inconnues et un rang $3$. Combien de paramètres ? :: Inconnues moins rang. :: Théorème du rang. :: $5-3$. ;; $2$ paramètres.
A :: d :: Structure des solutions :: Montrer que les solutions de $AX=B$ sont $X_0+\ker A$ si $X_0$ est une solution. :: Différence de deux solutions. :: Linéarité. :: $AX=B$ équivaut à $A(X-X_0)=0$. ;; Donc $X\in X_0+\ker A$.
A :: d :: Plus d'inconnues que d'équations :: Montrer qu'un système homogène de $n$ équations à $p>n$ inconnues a une solution non nulle. :: Théorème du rang. :: Le rang est au plus n. :: $\dim\ker A=p-\operatorname{rg}A\ge p-n$. ;; $p-n>0$ : il existe une solution non nulle.
A :: d :: Inversibilité :: Montrer que $A$ carrée est inversible si et seulement si $AX=B$ a une unique solution pour tout $B$. :: Sens direct puis réciproque. :: Noyau nul. :: Si $A$ est inversible, $X=A^{-1}B$. ;; Réciproquement, l'unicité pour $B=0$ donne $\ker A=\{0\}$, donc $A$ est inversible en dimension finie.
A :: s :: Système cyclique :: Résoudre $x_1+x_2=1$, $x_2+x_3=2$, $x_3+x_4=3$, $x_4+x_1=2$. :: Vérifiez la compatibilité. :: Paramétrez par x1. :: $L_1+L_3=L_2+L_4=4$ : le système est compatible. ;; $\{(t,\,1-t,\,1+t,\,2-t),\ t\in\mathbb R\}$.
`, ["f36-linear-systems-0"]);

fill("euclidean", R`
I :: s :: Projection sur un plan :: Dans $\mathbb R^3$ euclidien, projeter $v=(1,2,6)$ sur le plan $x+y+z=0$ et calculer la distance de $v$ à ce plan. :: Vecteur normal (1,1,1). :: Retirez la composante normale. :: $p(v)=v-\dfrac{\langle v,n\rangle}{\|n\|^2}n=v-3(1,1,1)$. ;; $p(v)=(-2,-1,3)$. ;; La distance est $\|3(1,1,1)\|=3\sqrt3$.
F :: a :: Norme dans R³ :: Norme de $(1,2,2)$. :: Racine de la somme des carrés. :: 9. :: $\sqrt{1+4+4}$. ;; $3$.
F :: a :: Orthogonalité dans R³ :: $(1,2,-1)$ et $(3,0,3)$ sont-ils orthogonaux ? :: Produit scalaire. :: Nul ? :: $3+0-3=0$. ;; Oui.
F :: a :: Normaliser :: Donner le vecteur unitaire positivement colinéaire à $(3,4)$. :: Divisez par la norme. :: Norme 5. :: $\|(3,4)\|=5$. ;; $\left(\dfrac35,\dfrac45\right)$.
F :: a :: Vérifier Cauchy-Schwarz :: Comparer $|\langle u,v\rangle|$ et $\|u\|\|v\|$ pour $u=(1,0)$, $v=(1,1)$. :: Calculez les deux. :: Inégalité stricte. :: $|\langle u,v\rangle|=1$ et $\|u\|\|v\|=\sqrt2$. ;; $1\le\sqrt2$ : stricte car les vecteurs ne sont pas colinéaires.
I :: a :: Orthogonal d'une droite :: Déterminer l'orthogonal de $\operatorname{Vect}(1,1,0)$ dans $\mathbb R^3$. :: Produit scalaire nul. :: Deux paramètres. :: $x+y=0$. ;; Le plan de base $\big((1,-1,0),(0,0,1)\big)$.
I :: d :: Pythagore pour n vecteurs :: Montrer que pour une famille orthogonale, $\left\|\sum u_i\right\|^2=\sum\|u_i\|^2$. :: Développez le produit scalaire. :: Termes croisés nuls. :: $\left\|\sum u_i\right\|^2=\sum_{i,j}\langle u_i,u_j\rangle$. ;; Seuls les termes $i=j$ subsistent.
I :: d :: Identité du parallélogramme :: Démontrer que $\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2$. :: Développez. :: Les doubles produits s'opposent. :: $\|u\pm v\|^2=\|u\|^2\pm2\langle u,v\rangle+\|v\|^2$. ;; En additionnant, les termes croisés disparaissent.
I :: a :: Coordonnées en base orthonormée :: Coordonnées de $(3,1)$ dans la base $\left(\dfrac{(1,1)}{\sqrt2},\dfrac{(1,-1)}{\sqrt2}\right)$. :: Produits scalaires. :: Base orthonormée. :: Les coordonnées sont les produits scalaires avec les vecteurs de base. ;; $\left(2\sqrt2,\ \sqrt2\right)$.
I :: a :: Distance à une droite :: Distance de $(3,1)$ à $\operatorname{Vect}(1,1)$. :: Projetez. :: Norme de l'écart. :: Le projeté est $(2,2)$. ;; La distance est $\|(1,-1)\|=\sqrt2$.
`, ["m4-86", "m4-87", "m4-50"]);
fill("multivariable", R`
I :: s :: Minimum d'une forme quadratique :: Étudier les extremums de $f(x,y)=x^2+xy+y^2-3x$. :: Annulez le gradient. :: Étudiez la hessienne. :: $\nabla f=(2x+y-3,\ x+2y)$ s'annule en $(2,-1)$. ;; La hessienne $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ est définie positive. ;; $f$ étant quadratique, c'est un minimum global : $f(2,-1)=-3$.
F :: a :: Dérivées partielles d'une exponentielle :: Calculer les dérivées partielles de $e^{xy}$. :: Une variable fixée. :: Composée. :: On dérive par rapport à $x$ en traitant $y$ comme une constante. ;; $\left(ye^{xy},\ xe^{xy}\right)$.
F :: c :: Domaine :: Domaine de définition de $\ln(x-y)$. :: Argument positif. :: Demi-plan. :: Il faut $x-y>0$. ;; Le demi-plan ouvert sous la droite $y=x$.
F :: c :: Ligne de niveau d'une affine :: Quelle est la ligne de niveau $2$ de $f(x,y)=x+y$ ? :: f = 2. :: Une droite. :: $x+y=2$. ;; La droite $y=2-x$.
F :: c :: Continuité d'un polynôme :: Pourquoi $f(x,y)=x^2y-3y$ est-elle continue sur $\mathbb R^2$ ? :: Projections continues. :: Sommes et produits. :: Les applications coordonnées sont continues. ;; Sommes et produits de fonctions continues le sont.
I :: a :: Plan tangent :: Plan tangent à $z=x^2+y^2$ au point d'abscisses $(1,2)$. :: z = f(a) + gradient · écart. :: Gradient (2,4). :: $f(1,2)=5$. ;; $z=2x+4y-5$.
I :: m :: Règle de la chaîne :: Dériver $g(t)=f(\cos t,\sin t)$ pour $f(x,y)=x^2+y^2$. :: Gradient scalaire vitesse. :: Contrôlez directement. :: $g'(t)=2\cos t(-\sin t)+2\sin t\cos t$. ;; $g'=0$, cohérent avec $g=1$.
I :: a :: Dérivée directionnelle :: Dérivée de $f(x,y)=x^2y$ en $(1,1)$ selon $\left(\dfrac35,\dfrac45\right)$. :: Gradient. :: Produit scalaire. :: $\nabla f(1,1)=(2,1)$. ;; $\dfrac65+\dfrac45=2$.
A :: p :: Séparément continue seulement :: Soit $f(x,y)=\dfrac{xy}{x^2+y^2}$, $f(0,0)=0$. Est-elle continue en $(0,0)$ ? :: Approchez par des droites. :: y = x. :: $f(x,0)=0$ mais $f(x,x)=\dfrac12$. ;; Les limites diffèrent : $f$ n'est pas continue, bien que ses restrictions aux axes le soient.
A :: a :: Dérivées croisées :: Vérifier le théorème de Schwarz sur $f(x,y)=x^3y^2$. :: Dérivez dans les deux ordres. :: Comparez. :: $\partial_xf=3x^2y^2$ donne $\partial_{yx}f=6x^2y$. ;; $\partial_yf=2x^3y$ donne $\partial_{xy}f=6x^2y$ : égalité.
A :: s :: Extremum sous contrainte :: Maximiser $x+y$ sur le cercle $x^2+y^2=1$. :: Paramétrez le cercle ou Cauchy-Schwarz. :: Cas d'égalité. :: $x+y=\langle(x,y),(1,1)\rangle\le\sqrt2$. ;; Égalité pour $x=y=\dfrac{\sqrt2}2$ : le maximum est $\sqrt2$.
A :: s :: Trois points critiques :: Étudier les points critiques de $f(x,y)=x^4+y^4-4xy$. :: y = x³ et x = y³. :: Hessienne en chaque point. :: Points critiques : $(0,0)$, $(1,1)$, $(-1,-1)$. ;; En $(0,0)$, la hessienne a pour déterminant $-16<0$ : point selle. ;; Aux deux autres, elle est définie positive : minimums, de valeur $-2$.
A :: d :: Fonction harmonique :: Montrer que $\ln(x^2+y^2)$ a un laplacien nul hors de l'origine. :: Dérivées secondes. :: Additionnez. :: $\partial_{xx}=\dfrac{2(y^2-x^2)}{(x^2+y^2)^2}$. ;; $\partial_{yy}$ est son opposée : le laplacien est nul.
`);

fill("spe-reduction", R`
I :: s :: Réduire à l'aide d'un annulateur :: Soit $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Trouver ses éléments propres, un polynôme annulateur et $A^{-1}$. :: Regardez A + I. :: Annulateur de degré 2. :: $A+I$ a tous ses coefficients égaux à $1$ : $-1$ est valeur propre, de sous-espace $x+y+z=0$ (dimension $2$), et $2$ a pour vecteur $(1,1,1)$. ;; $A$ est diagonalisable et $(A-2I)(A+I)=0$, soit $A^2=A+2I$. ;; $A(A-I)=2I$, donc $A^{-1}=\dfrac12(A-I)$.
F :: a :: Polynôme caractéristique diagonal :: Donner $\chi_A$ pour $A=\operatorname{diag}(3,3,5)$. :: Produit. :: Multiplicité. :: Le déterminant d'une diagonale est le produit. ;; $(X-3)^2(X-5)$.
F :: c :: Trace et déterminant :: $A$ d'ordre $3$ a pour valeurs propres $1,2,3$. Trace et déterminant ? :: Somme et produit. :: Avec multiplicité. :: La trace est la somme, le déterminant le produit. ;; $6$ et $6$.
F :: c :: Valeurs propres simples :: Une matrice $n\times n$ à $n$ valeurs propres distinctes est-elle diagonalisable ? :: Sous-espaces propres. :: Somme directe. :: Les $n$ vecteurs propres sont libres. ;; Oui.
F :: a :: Cayley-Hamilton :: Écrire la relation de Cayley-Hamilton pour $\begin{pmatrix}1&2\\0&3\end{pmatrix}$. :: χ(A) = 0. :: Racines sur la diagonale. :: $\chi=(X-1)(X-3)$. ;; $(A-I)(A-3I)=0$.
F :: c :: Nilpotent :: Quelles valeurs propres a une matrice nilpotente ? :: AX = λX. :: Puissances. :: $A^p=0$ impose $\lambda^p=0$. ;; Seulement $0$.
I :: p :: Bloc non diagonalisable :: $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ est-elle diagonalisable ? :: Dimension du sous-espace propre. :: Si elle l'était... :: La seule valeur propre est $1$, de sous-espace de dimension $1$. ;; Non : diagonalisable avec cette unique valeur propre, elle vaudrait $I$.
I :: d :: Projecteurs :: Montrer qu'un projecteur est diagonalisable. :: Annulateur. :: Racines simples. :: $p^2-p=0$, annulé par $X(X-1)$. ;; Scindé à racines simples : diagonalisable.
I :: d :: Symétries :: Quelles sont les valeurs propres possibles d'une symétrie $s^2=\mathrm{Id}$, et est-elle diagonalisable ? :: X² − 1. :: Racines simples en caractéristique nulle. :: $(X-1)(X+1)$ annule $s$. ;; Valeurs propres dans $\{-1,1\}$, et $s$ est diagonalisable.
I :: s :: Trigonaliser :: Trigonaliser $\begin{pmatrix}3&1\\-1&1\end{pmatrix}$. :: Valeur propre double. :: Complétez le vecteur propre. :: $\chi=(X-2)^2$ et le vecteur propre est $(1,-1)$. ;; Avec $e_2=(1,0)$ : $Ae_2=(3,-1)=e_1+2e_2$. ;; Matrice $\begin{pmatrix}2&1\\0&2\end{pmatrix}$.
I :: c :: Polynôme minimal :: Polynôme minimal de $\operatorname{diag}(2,2,3)$ ? :: Racines distinctes. :: Multiplicité un. :: Il suffit que chaque valeur propre soit racine. ;; $(X-2)(X-3)$.
I :: m :: Inverse par annulateur :: $A^2-3A+2I=0$. Exprimer $A^{-1}$. :: Isolez I. :: Factorisez A. :: $A(3I-A)=2I$. ;; $A^{-1}=\dfrac12(3I-A)$.
I :: d :: Stabilité des sous-espaces propres :: Si $uv=vu$, montrer que chaque sous-espace propre de $u$ est stable par $v$. :: Appliquez u à v(x). :: Commutation. :: Pour $u(x)=\lambda x$ : $u(v(x))=v(u(x))=\lambda v(x)$. ;; $v(x)$ appartient au sous-espace propre.
I :: c :: Corps de base :: La rotation d'angle $\pi/3$ est-elle diagonalisable sur $\mathbb R$ ? sur $\mathbb C$ ? :: Racines de χ. :: Non réelles. :: Les valeurs propres sont $e^{\pm i\pi/3}$. ;; Non sur $\mathbb R$, oui sur $\mathbb C$ car elles sont distinctes.
A :: d :: Lemme des noyaux sur un cas :: Pour $p^2=p$, montrer directement $E=\ker p\oplus\ker(p-\mathrm{Id})$. :: x = (x − p(x)) + p(x). :: Intersection nulle. :: $x-p(x)\in\ker p$ et $p(x)\in\ker(p-\mathrm{Id})$. ;; Si $p(x)=0$ et $p(x)=x$ alors $x=0$ : somme directe.
A :: s :: Récurrence linéaire :: Résoudre $u_{n+2}=5u_{n+1}-6u_n$ avec $u_0=0$, $u_1=1$. :: Matrice compagnon. :: Racines 2 et 3. :: $u_n=a2^n+b3^n$. ;; $a+b=0$ et $2a+3b=1$ : $u_n=3^n-2^n$.
A :: d :: Nilpotence et polynôme caractéristique :: Sur $\mathbb C$, montrer que $A$ est nilpotente si et seulement si $\chi_A=X^n$. :: Valeurs propres. :: Cayley-Hamilton. :: Si $A$ est nilpotente, sa seule valeur propre est $0$, donc $\chi_A=X^n$. ;; Réciproquement, Cayley-Hamilton donne $A^n=0$.
A :: d :: Racines de l'identité :: Montrer que si $A\in\mathcal M_n(\mathbb C)$ vérifie $A^k=I$, alors $A$ est diagonalisable. :: Polynôme annulateur. :: Racines de l'unité. :: $X^k-1$ annule $A$. ;; Sur $\mathbb C$ il est scindé à racines simples : $A$ est diagonalisable.
A :: s :: Racine carrée d'une matrice :: Trouver une matrice $B$ avec $B^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$. :: Diagonalisez. :: Racines des valeurs propres. :: Valeurs propres $9$ et $1$, vecteurs $(1,1)$ et $(1,-1)$. ;; Avec les racines $3$ et $1$ : $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
`);

fill("spe-symmetric", R`
I :: s :: Diagonalisation orthonormée et extremums :: Pour $A=\begin{pmatrix}1&2\\2&-2\end{pmatrix}$, donner une base orthonormée de vecteurs propres, puis le maximum et le minimum de $X^{\top}AX$ sur le cercle unité. :: Polynôme caractéristique. :: Normez les vecteurs. :: $\chi=\lambda^2+\lambda-6$ : valeurs propres $2$ et $-3$. ;; Base orthonormée $\dfrac{(2,1)}{\sqrt5}$, $\dfrac{(1,-2)}{\sqrt5}$. ;; Sur le cercle unité, $X^{\top}AX$ varie entre $-3$ et $2$.
F :: c :: Diagonalisabilité immédiate :: Pourquoi $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ est-elle diagonalisable ? :: Symétrique réelle. :: Théorème spectral. :: La matrice est symétrique réelle. ;; Le théorème spectral s'applique.
F :: c :: Inverse d'une rotation :: Quelle est l'inverse d'une matrice de rotation $R$ ? :: Orthogonale. :: Transposée. :: $R^{\top}R=I$. ;; $R^{-1}=R^{\top}$.
F :: c :: Déterminant d'une réflexion :: Déterminant d'une réflexion plane ? :: Valeurs propres. :: 1 et −1. :: Les valeurs propres sont $1$ et $-1$. ;; $-1$.
F :: a :: Matrice orthogonale :: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ est-elle orthogonale ? :: Colonnes. :: Orthonormées ? :: Les colonnes sont unitaires et orthogonales. ;; Oui.
F :: c :: Conservation de la norme :: Que vaut $\|MX\|$ si $M$ est orthogonale ? :: Calculez le carré. :: MᵀM = I. :: $\|MX\|^2=X^{\top}M^{\top}MX$. ;; $\|MX\|=\|X\|$.
F :: c :: Symétrique diagonale :: Valeurs propres de $\operatorname{diag}(4,-1)$ et vecteurs propres. :: Lecture. :: Base canonique. :: La matrice est déjà diagonale. ;; $4$ et $-1$, sur la base canonique, orthonormée.
I :: a :: Vérifier une rotation :: Montrer que la matrice de lignes $(\cos\theta,-\sin\theta)$ et $(\sin\theta,\cos\theta)$ est orthogonale de déterminant $1$. :: Colonnes. :: cos² + sin². :: Les colonnes sont unitaires et leur produit scalaire est nul. ;; Le déterminant vaut $\cos^2\theta+\sin^2\theta=1$.
I :: c :: Composer des rotations :: Que vaut $R_\alpha R_\beta$ ? :: Addition des angles. :: Formules trigonométriques. :: Le produit matriciel fait apparaître les formules d'addition. ;; $R_{\alpha+\beta}$.
I :: a :: Réflexion :: Matrice de la réflexion par rapport à la droite $y=x$. :: Images des vecteurs de base. :: Échange. :: $(1,0)$ devient $(0,1)$ et inversement. ;; $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
I :: a :: Base propre :: Diagonaliser en base orthonormée $\begin{pmatrix}5&4\\4&5\end{pmatrix}$. :: Somme des lignes. :: Normez. :: Valeurs propres $9$ et $1$. ;; Base $\dfrac{(1,1)}{\sqrt2}$, $\dfrac{(1,-1)}{\sqrt2}$.
I :: m :: Définie positive :: $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ est-elle définie positive ? :: Signe des valeurs propres. :: 3 et 1. :: Les valeurs propres sont $3$ et $1$. ;; Strictement positives : oui.
I :: d :: Produit d'orthogonales :: Montrer que le produit de deux matrices orthogonales est orthogonal. :: Transposée d'un produit. :: Simplifiez. :: $(MN)^{\top}MN=N^{\top}M^{\top}MN$. ;; $=N^{\top}N=I$.
I :: d :: Trace de AᵀA :: Montrer que $\operatorname{tr}(A^{\top}A)=0$ impose $A=0$. :: Calculez la trace. :: Somme de carrés. :: $\operatorname{tr}(A^{\top}A)=\sum_{i,j}a_{ij}^2$. ;; Une somme de carrés nulle impose tous les $a_{ij}=0$.
I :: c :: Reconnaître l'angle :: Quelle transformation représente $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ ? :: Image de (1,0). :: Déterminant. :: Orthogonale de déterminant $1$ ; $(1,0)$ devient $(0,1)$. ;; La rotation d'angle $\dfrac\pi2$.
A :: d :: Valeurs propres d'une isométrie :: Montrer qu'une valeur propre complexe d'une matrice orthogonale est de module $1$. :: Calculez la norme de MX. :: X complexe. :: Pour $MX=\lambda X$ : $\overline{MX}^{\top}MX=\overline X^{\top}X$. ;; Donc $|\lambda|^2\|X\|^2=\|X\|^2$, et $|\lambda|=1$.
A :: d :: AᵀA est positive :: Montrer que $A^{\top}A$ est symétrique positive pour toute matrice réelle $A$. :: Transposée puis forme quadratique. :: Norme. :: $(A^{\top}A)^{\top}=A^{\top}A$. ;; $X^{\top}A^{\top}AX=\|AX\|^2\ge0$.
A :: d :: Symétrique nilpotente :: Montrer qu'une matrice symétrique réelle avec $A^2=0$ est nulle. :: Norme de AX. :: AᵀA = A². :: $\|AX\|^2=X^{\top}A^{\top}AX=X^{\top}A^2X=0$. ;; $AX=0$ pour tout $X$ : $A=0$.
A :: d :: Encadrement de Rayleigh :: Montrer que $m\|x\|^2\le\langle u(x),x\rangle\le M\|x\|^2$ pour $u$ symétrique de valeurs propres extrêmes $m,M$. :: Base orthonormée propre. :: Décomposez x. :: Avec $x=\sum x_ie_i$ : $\langle u(x),x\rangle=\sum\lambda_ix_i^2$. ;; Comme $m\le\lambda_i\le M$ et $\sum x_i^2=\|x\|^2$, l'encadrement suit.
A :: d :: Axe d'une rotation de l'espace :: Montrer qu'une matrice orthogonale $M$ d'ordre $3$ de déterminant $1$ admet la valeur propre $1$. :: Écrivez I = MMᵀ. :: det(−B) = −det B en dimension 3. :: $\det(M-I)=\det(M-MM^{\top})=\det M\,\det(I-M^{\top})=\det(I-M)$. ;; Or $\det(I-M)=-\det(M-I)$ en dimension $3$ : donc $\det(M-I)=0$.
`);

fill("spe-groups", R`
I :: s :: Sous-groupes et morphisme de Z/12Z :: Dans $(\mathbb Z/12\mathbb Z,+)$ : lister les générateurs, puis noyau et image de $f(k)=3k$. :: Générateurs : premiers avec 12. :: Résolvez 3k ≡ 0. :: Générateurs : les classes de $1,5,7,11$. ;; $\ker f=\{0,4,8\}$. ;; $\operatorname{Im}f=\{0,3,6,9\}$, de cardinal $12/3=4$.
F :: c :: Neutre :: Quel est le neutre de $(\mathbb Z,+)$ ? :: x + e = x. :: Addition. :: $x+0=x$. ;; $0$.
F :: a :: Inverse modulaire :: Inverse de $\overline5$ dans $(\mathbb Z/7\mathbb Z)^*$ ? :: 5 × ? ≡ 1. :: Testez. :: $5\times3=15\equiv1$. ;; $\overline3$.
F :: p :: Pas un groupe :: $(\mathbb Z,\times)$ est-il un groupe ? :: Inverses. :: Testez 2. :: $2$ n'a pas d'inverse entier. ;; Non.
F :: a :: Ordre de −1 :: Ordre de $-1$ dans $(\mathbb R^*,\times)$ ? :: Puissances. :: Première égale à 1. :: $(-1)^2=1$ et $-1\neq1$. ;; $2$.
F :: a :: Ordre dans Z/6Z :: Ordre de $\overline2$ dans $\mathbb Z/6\mathbb Z$ ? :: Multiples. :: Jusqu'à 0. :: $2,4,0$. ;; $3$.
I :: a :: Inversibles modulo 10 :: Décrire $(\mathbb Z/10\mathbb Z)^*$ et montrer qu'il est cyclique. :: Premiers avec 10. :: Puissances de 3. :: Les inversibles sont $1,3,7,9$. ;; $3,9,7,1$ sont les puissances de $3$ : le groupe est cyclique.
I :: a :: Noyau de l'exponentielle réelle :: Noyau de $\exp:(\mathbb R,+)\to(\mathbb R^*,\times)$ ? :: Neutre à l'arrivée : 1. :: Injectivité. :: $e^x=1$ équivaut à $x=0$. ;; Noyau trivial : le morphisme est injectif.
I :: a :: Noyau de l'exponentielle complexe :: Noyau de $t\mapsto e^{it}$ de $(\mathbb R,+)$ vers $(\mathbb C^*,\times)$ ? :: e^{it} = 1. :: Périodicité. :: $e^{it}=1$ équivaut à $t\in2\pi\mathbb Z$. ;; Le noyau est $2\pi\mathbb Z$.
I :: d :: Racines de l'unité :: Montrer que les racines $n$-ièmes de l'unité forment un sous-groupe de $\mathbb C^*$. :: Non vide, produit et inverse. :: Puissances. :: $1^n=1$. ;; Si $a^n=b^n=1$, alors $(ab^{-1})^n=1$.
I :: d :: Inverse d'un produit :: Démontrer que $(gh)^{-1}=h^{-1}g^{-1}$. :: Multipliez. :: Associativité. :: $(gh)(h^{-1}g^{-1})=g(hh^{-1})g^{-1}=e$. ;; Même chose de l'autre côté : c'est l'inverse.
I :: a :: Un 3-cycle :: Ordre et signature du cycle $(1\,2\,3)$ ? :: Composez. :: Deux transpositions. :: Son cube est l'identité. ;; Ordre $3$, signature $+1$.
I :: a :: Composer des transpositions :: Calculer $(1\,2)\circ(2\,3)$. :: Appliquez d'abord (2 3). :: Suivez chaque élément. :: $1\mapsto2$, $2\mapsto3$, $3\mapsto1$. ;; C'est le cycle $(1\,2\,3)$.
I :: p :: Anneau non intègre :: Résoudre $4x=2$ dans $\mathbb Z/6\mathbb Z$. :: Testez les six classes. :: 4 n'est pas inversible. :: $4x\equiv2\ [6]$ pour $x=2$ et $x=5$. ;; Deux solutions : $\mathbb Z/6\mathbb Z$ n'est pas un corps.
A :: d :: Carrés triviaux :: Montrer qu'un groupe où $x^2=e$ pour tout $x$ est commutatif. :: Chaque élément est son inverse. :: Appliquez à xy. :: $x^{-1}=x$ pour tout $x$. ;; $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$.
A :: d :: Ordre premier :: Montrer qu'un groupe fini de cardinal premier est cyclique. :: Lagrange. :: Prenez x différent de e. :: L'ordre de $x\neq e$ divise $p$ et n'est pas $1$. ;; Il vaut $p$ : $x$ engendre le groupe.
A :: d :: Image d'un morphisme :: Montrer que l'image d'un morphisme de groupes est un sous-groupe. :: Neutre, produits, inverses. :: f(x)f(y)⁻¹. :: $f(e)=e'$. ;; $f(x)f(y)^{-1}=f(xy^{-1})$ appartient à l'image.
A :: d :: Puissance égale au cardinal :: Dans un groupe fini commutatif $G$ de cardinal $n$, montrer que $a^n=e$. :: Multiplication par a bijective. :: Produit de tous les éléments. :: $x\mapsto ax$ permute $G$, donc $\prod_{x}ax=\prod_xx$. ;; Le premier produit vaut $a^n\prod x$ : d'où $a^n=e$.
A :: s :: Fermat par les groupes :: En déduire que si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$. :: Groupe des inversibles. :: Son cardinal. :: $(\mathbb Z/p\mathbb Z)^*$ est un groupe de cardinal $p-1$. ;; La classe de $a$ vérifie $\overline a^{\,p-1}=\overline1$.
`);

fill("spe-function-series", R`
I :: s :: Continuité et dérivabilité d'une somme :: Soit $S(x)=\sum_{n\ge1}\dfrac{\sin(nx)}{n^3}$. Montrer que $S$ est de classe $C^1$ sur $\mathbb R$. :: Convergence normale de la série. :: Puis de la série dérivée. :: $\left|\dfrac{\sin nx}{n^3}\right|\le\dfrac1{n^3}$ : convergence normale, donc $S$ est définie et continue. ;; La série dérivée $\sum\dfrac{\cos nx}{n^2}$ converge normalement. ;; $S$ est $C^1$ et $S'(x)=\sum_{n\ge1}\dfrac{\cos nx}{n^2}$.
F :: a :: Limite simple de xⁿ :: Limite simple de $x^n$ sur $[0,1]$. :: Séparez x < 1 et x = 1. :: Suite géométrique. :: $x^n\to0$ si $x<1$. ;; La limite vaut $0$ sur $[0,1[$ et $1$ en $1$.
F :: a :: Fraction qui s'annule :: Limite simple de $\dfrac x{1+nx}$ sur $\mathbb R_+$. :: Cas x = 0. :: Dénominateur. :: Pour $x>0$, le quotient tend vers $0$ ; en $0$ il est nul. ;; La limite est la fonction nulle.
F :: a :: Translation uniforme :: $f_n(x)=x+\dfrac1n$ converge-t-elle uniformément sur $\mathbb R$ ? :: Écart à la limite. :: Indépendant de x. :: $|f_n(x)-x|=\dfrac1n$. ;; Oui, car ce majorant tend vers $0$.
F :: a :: Limite discontinue :: Limite simple de $\dfrac{nx}{nx+1}$ sur $[0,1]$. :: x = 0 à part. :: Termes dominants. :: Nulle en $0$, elle vaut $1$ pour $x>0$. ;; La limite est discontinue.
F :: a :: Borne supérieure :: Calculer $\sup_{\mathbb R}\left|\dfrac{\sin x}n\right|$. :: |sin| ≤ 1. :: Atteinte. :: Le sinus atteint $1$. ;; $\dfrac1n$.
I :: m :: Uniforme sur la demi-droite :: Montrer que $\dfrac x{1+nx}$ converge uniformément sur $\mathbb R_+$. :: Majorez indépendamment de x. :: x ≤ (1+nx)/n. :: $0\le\dfrac x{1+nx}\le\dfrac1n$. ;; Convergence uniforme vers $0$.
I :: p :: Bosse glissante :: Soit $f_n(x)=nxe^{-nx}$ sur $\mathbb R_+$. Convergence simple ? uniforme ? :: Évaluez en 1/n. :: La valeur ne tend pas vers 0. :: Pour chaque $x$, $f_n(x)\to0$. ;; $f_n(1/n)=e^{-1}$ : pas de convergence uniforme.
I :: m :: Loin de la bosse :: Pour la même suite, montrer l'uniformité sur $[a,+\infty[$ avec $a>0$. :: Décroissance après 1/n. :: Majorez par la valeur en a. :: Dès que $1/n\le a$, $f_n$ décroît sur $[a,+\infty[$. ;; $\sup f_n=f_n(a)\to0$.
I :: m :: Maximum qui s'écrase :: Étudier la convergence uniforme de $x^n(1-x)$ sur $[0,1]$. :: Maximum en n/(n+1). :: Majorez. :: Le maximum est atteint en $\dfrac n{n+1}$ et majoré par $\dfrac1{n+1}$. ;; Convergence uniforme vers $0$.
I :: a :: Convergence normale :: Montrer que $\sum\dfrac{e^{-nx}}{n^2}$ converge normalement sur $\mathbb R_+$. :: Majorez l'exponentielle. :: Riemann. :: Pour $x\ge0$, $e^{-nx}\le1$. ;; Le sup vaut $\dfrac1{n^2}$, terme d'une série convergente.
I :: m :: Continuité de zêta :: Montrer que $\zeta(x)=\sum n^{-x}$ est continue sur $]1,+\infty[$. :: Convergence normale sur [a, +∞[. :: a > 1. :: Pour $x\ge a>1$ : $n^{-x}\le n^{-a}$. ;; Convergence normale sur tout $[a,+\infty[$ : $\zeta$ est continue sur $]1,+\infty[$.
I :: s :: Intégrer terme à terme :: Calculer $\int_0^1\sum_{n\ge1}\dfrac{x^n}{n^2}dx$ sous forme de série. :: Convergence normale. :: Intégrez chaque terme. :: Convergence normale sur $[0,1]$ : on peut intervertir. ;; L'intégrale vaut $\sum_{n\ge1}\dfrac1{n^2(n+1)}$.
I :: p :: Normale sur les compacts :: La série $\sum x^n$ converge-t-elle normalement sur $]-1,1[$ ? sur $[-a,a]$ avec $a<1$ ? :: Calculez le sup. :: Il vaut 1 sur l'ouvert. :: Sur $]-1,1[$ le sup de $|x^n|$ vaut $1$ : pas de convergence normale. ;; Sur $[-a,a]$ il vaut $a^n$ : convergence normale.
A :: d :: Limite uniforme de bornées :: Montrer qu'une limite uniforme de fonctions bornées est bornée. :: Choisissez un rang. :: Inégalité triangulaire. :: Il existe $n$ avec $|f-f_n|\le1$ partout. ;; $|f|\le|f_n|+1$, borné.
A :: d :: Interversion limite-intégrale :: Si $f_n$ continues convergent uniformément vers $f$ sur $[a,b]$, montrer que $\int f_n\to\int f$. :: Majorez la différence. :: Longueur du segment. :: $\left|\int(f_n-f)\right|\le(b-a)\sup|f_n-f|$. ;; Le majorant tend vers $0$.
A :: p :: Interversion impossible :: Pour $f_n(x)=nx(1-x^2)^n$ sur $[0,1]$, comparer $\lim\int f_n$ et $\int\lim f_n$. :: Primitive explicite. :: Limite simple nulle. :: $\int_0^1f_n=\dfrac n{2(n+1)}\to\dfrac12$. ;; La limite simple est nulle, d'intégrale $0$ : la convergence n'est pas uniforme.
A :: s :: Uniforme sans être normale :: Étudier $\sum\dfrac{(-1)^n}{n+x}$ ($n\ge1$) sur $\mathbb R_+$. :: Séries alternées. :: Majorez le reste. :: Le reste est majoré par la valeur absolue du premier terme négligé, $\le\dfrac1{N+1}$ : convergence uniforme. ;; Le sup de chaque terme vaut $\dfrac1n$, de série divergente : pas de convergence normale.
A :: s :: Dériver zêta :: Montrer que $\zeta$ est dérivable sur $]1,+\infty[$ et donner $\zeta'$. :: Série des dérivées. :: ln n / n^a. :: La dérivée de $n^{-x}$ est $-\ln n\,n^{-x}$. ;; Sur $[a,+\infty[$ elle est majorée par $\ln n\,n^{-a}$, sommable. ;; $\zeta'(x)=-\sum\dfrac{\ln n}{n^x}$.
`);

fill("spe-power-series", R`
I :: s :: Somme, rayon et bords :: Soit $f(x)=\sum_{n\ge0}\dfrac{x^n}{n+1}$. Donner le rayon, la somme et le comportement en $\pm1$. :: Multipliez par x. :: Reconnaissez un logarithme. :: Le rayon vaut $1$. ;; Pour $0<|x|<1$ : $xf(x)=-\ln(1-x)$, et $f(0)=1$. ;; En $1$ la série diverge ; en $-1$ elle converge et vaut $\ln2$.
F :: a :: Rayon avec 1/n :: Rayon de $\sum_{n\ge1}\dfrac{x^n}n$. :: D'Alembert. :: Quotient vers 1. :: $\dfrac n{n+1}\to1$. ;; $R=1$.
F :: p :: Rayon nul :: Rayon de $\sum n!\,x^n$. :: Quotient. :: Il tend vers l'infini. :: $\dfrac{(n+1)!}{n!}=n+1\to+\infty$. ;; $R=0$.
F :: a :: Développer e^{2x} :: Développement en série entière de $e^{2x}$. :: Remplacez x par 2x. :: Exponentielle. :: $e^u=\sum\dfrac{u^n}{n!}$. ;; $\sum\dfrac{2^nx^n}{n!}$, de rayon infini.
F :: a :: Géométrique alternée :: Développement de $\dfrac1{1+x}$. :: 1/(1 − u). :: u = −x. :: Série géométrique de raison $-x$. ;; $\sum(-1)^nx^n$ pour $|x|<1$.
F :: a :: Dériver l'exponentielle :: Dériver terme à terme $\sum\dfrac{x^n}{n!}$. :: Décalez l'indice. :: n/n!. :: La dérivée est $\sum_{n\ge1}\dfrac{x^{n-1}}{(n-1)!}$. ;; On retrouve la même série.
I :: m :: Facteur polynomial :: Rayon de $\sum n^2x^n$. :: D'Alembert. :: Les polynômes ne changent pas le rayon. :: $\dfrac{(n+1)^2}{n^2}\to1$. ;; $R=1$.
I :: p :: Série lacunaire :: Rayon de $\sum\dfrac{x^{2n}}{4^n}$. :: Posez u = x². :: Ne pas appliquer d'Alembert sur les coefficients. :: $\sum(x^2/4)^n$ converge si et seulement si $x^2<4$. ;; $R=2$.
I :: a :: Somme de n xⁿ :: Calculer $\sum_{n\ge1}nx^n$ pour $|x|<1$. :: Dérivez la géométrique. :: Multipliez par x. :: $\sum nx^{n-1}=\dfrac1{(1-x)^2}$. ;; $\dfrac x{(1-x)^2}$.
I :: m :: Logarithme :: Développer $\ln(1+x)$. :: Primitivez 1/(1+x). :: Valeur en 0. :: En intégrant $\sum(-1)^nx^n$. ;; $\sum_{n\ge1}\dfrac{(-1)^{n+1}}nx^n$, $|x|<1$.
I :: a :: Reconnaître une somme :: Calculer $\sum_{n\ge0}\dfrac{(-1)^nx^n}{n!}$. :: Exponentielle. :: Remplacez par −x. :: C'est la série de $e^u$ avec $u=-x$. ;; $e^{-x}$.
I :: s :: Éléments simples :: Développer $\dfrac1{(1-x)(1-2x)}$ et donner son rayon. :: Décomposez. :: Deux géométriques. :: $\dfrac2{1-2x}-\dfrac1{1-x}$. ;; $\sum(2^{n+1}-1)x^n$, de rayon $\dfrac12$.
I :: m :: Coefficient binomial central :: Rayon de $\sum\dbinom{2n}nx^n$. :: D'Alembert. :: Limite 4. :: $\dfrac{(2n+2)(2n+1)}{(n+1)^2}\to4$. ;; $R=\dfrac14$.
I :: a :: Cosinus hyperbolique :: Développer $\operatorname{ch}x$. :: Demi-somme d'exponentielles. :: Termes pairs. :: $\operatorname{ch}x=\dfrac{e^x+e^{-x}}2$. ;; $\sum\dfrac{x^{2n}}{(2n)!}$.
A :: s :: Arctangente et π :: Développer $\arctan x$ et justifier $\dfrac\pi4=\sum\dfrac{(-1)^n}{2n+1}$. :: Intégrez 1/(1+x²). :: Convergence uniforme sur [0,1] par séries alternées. :: $\arctan x=\sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$ pour $|x|<1$. ;; Sur $[0,1]$ le reste est majoré par $\dfrac1{2N+3}$ : convergence uniforme, la somme est continue en $1$. ;; D'où $\arctan1=\dfrac\pi4$.
A :: d :: Résoudre y' = y par séries :: Trouver les solutions développables de $y'=y$. :: Récurrence sur les coefficients. :: (n+1)a_{n+1} = a_n. :: $(n+1)a_{n+1}=a_n$ donne $a_n=\dfrac{a_0}{n!}$. ;; $y=a_0e^x$, de rayon infini.
A :: d :: Produit de Cauchy :: Retrouver $e^xe^y=e^{x+y}$ avec les séries. :: Produit de Cauchy. :: Binôme. :: Le terme d'ordre $n$ est $\sum_k\dfrac{x^ky^{n-k}}{k!(n-k)!}$. ;; C'est $\dfrac{(x+y)^n}{n!}$ par la formule du binôme.
A :: s :: Une somme numérique :: Calculer $\sum_{n\ge1}\dfrac{n^2}{2^n}$. :: Dérivez deux fois la géométrique. :: x(1+x)/(1−x)³. :: $\sum n^2x^n=\dfrac{x(1+x)}{(1-x)^3}$. ;; En $x=\tfrac12$ : $6$.
A :: d :: Unicité du développement :: Montrer que si $\sum a_nx^n=0$ sur un intervalle autour de $0$, tous les $a_n$ sont nuls. :: Dérivez et évaluez en 0. :: Taylor. :: La somme est $C^\infty$ et sa dérivée $n$-ième en $0$ vaut $n!\,a_n$. ;; La fonction étant nulle, $a_n=0$.
`);

fill("spe-integrals", R`
I :: s :: La fonction Gamma aux entiers :: Montrer que $I_n=\int_0^{+\infty}t^ne^{-t}dt$ converge et que $I_n=n!$. :: Comparez à 1/t². :: Intégration par parties. :: $t^ne^{-t}=o(1/t^2)$ en $+\infty$ : convergence. ;; Par parties sur $[0,X]$ puis passage à la limite : $I_n=nI_{n-1}$. ;; $I_0=1$, donc $I_n=n!$.
F :: a :: Logarithme intégrable :: Calculer $\int_0^1\ln t\,dt$. :: Primitive t ln t − t. :: Limite en 0. :: $[t\ln t-t]_\varepsilon^1\to-1$. ;; L'intégrale vaut $-1$.
F :: a :: Riemann cubique :: Calculer $\int_1^{+\infty}\dfrac{dt}{t^3}$. :: Primitive −1/(2t²). :: Limite. :: $\left[-\dfrac1{2t^2}\right]_1^X\to\dfrac12$. ;; $\dfrac12$.
F :: a :: Arctangente à l'infini :: Calculer $\int_0^{+\infty}\dfrac{dt}{1+t^2}$. :: arctan. :: Limite π/2. :: $\arctan X\to\dfrac\pi2$. ;; $\dfrac\pi2$.
F :: c :: Divergence de Riemann :: $\int_1^{+\infty}\dfrac{dt}{\sqrt t}$ converge-t-elle ? :: Exposant. :: α = 1/2. :: $2\sqrt X-2\to+\infty$. ;; Elle diverge.
I :: a :: Singularité en 0 :: Calculer $\int_0^1\dfrac{dt}{\sqrt t}$. :: Primitive 2√t. :: Limite en 0. :: $2-2\sqrt\varepsilon\to2$. ;; $2$.
I :: m :: Gaussienne :: Montrer que $\int_1^{+\infty}e^{-t^2}dt$ converge. :: Majorez. :: t² ≥ t. :: Pour $t\ge1$ : $e^{-t^2}\le e^{-t}$. ;; Convergence par comparaison de fonctions positives.
I :: m :: Divergence logarithmique :: Étudier $\int_2^{+\infty}\dfrac{dt}{t\ln t}$. :: Primitive ln(ln t). :: Limite. :: $\ln(\ln X)-\ln(\ln2)\to+\infty$. ;; Elle diverge.
I :: a :: Moment d'ordre 1 :: Calculer $\int_0^{+\infty}te^{-t}dt$. :: Parties. :: Primitive −(t+1)e^{−t}. :: $\left[-(t+1)e^{-t}\right]_0^X\to1$. ;; $1$.
I :: a :: Logarithme sur carré :: Calculer $\int_1^{+\infty}\dfrac{\ln t}{t^2}dt$. :: u = ln t. :: v = −1/t. :: $\left[-\dfrac{\ln t}t\right]_1^X+\int_1^X\dfrac{dt}{t^2}$. ;; La limite vaut $1$.
I :: m :: Convergence absolue :: Montrer que $\int_1^{+\infty}\dfrac{\sin t}{t^2}dt$ converge. :: Majorez la valeur absolue. :: Riemann. :: $\left|\dfrac{\sin t}{t^2}\right|\le\dfrac1{t^2}$. ;; Convergence absolue.
I :: p :: Problème en 0 :: Étudier $\int_0^1\dfrac{dt}{t+t^2}$. :: Équivalent en 0. :: 1/t. :: $\dfrac1{t+t^2}\sim\dfrac1t$ en $0$, positif. ;; L'intégrale diverge.
I :: s :: Fraction rationnelle :: Calculer $\int_0^{+\infty}\dfrac{dt}{(1+t)(2+t)}$. :: Éléments simples. :: Ne séparez pas avant la limite. :: Primitive : $\ln\dfrac{1+t}{2+t}$. ;; La limite en $+\infty$ est $0$ : l'intégrale vaut $\ln2$.
I :: m :: Continuité sous l'intégrale :: Montrer que $F(x)=\int_0^{+\infty}e^{-t}\cos(xt)\,dt$ est continue sur $\mathbb R$. :: Domination. :: Indépendante de x. :: $(x,t)\mapsto e^{-t}\cos xt$ est continue et $|e^{-t}\cos xt|\le e^{-t}$, intégrable. ;; $F$ est continue sur $\mathbb R$.
A :: d :: L'intégrale de Dirichlet converge :: Montrer que $\int_1^{+\infty}\dfrac{\sin t}tdt$ converge. :: Intégrez par parties. :: Reste en cos t / t². :: $\int_1^X\dfrac{\sin t}tdt=\left[-\dfrac{\cos t}t\right]_1^X-\int_1^X\dfrac{\cos t}{t^2}dt$. ;; Les deux termes ont une limite finie.
A :: d :: Mais pas absolument :: Montrer que $\int_1^{+\infty}\dfrac{|\sin t|}tdt$ diverge. :: |sin t| ≥ sin² t. :: Linéarisez. :: $\dfrac{|\sin t|}t\ge\dfrac{\sin^2t}t=\dfrac1{2t}-\dfrac{\cos2t}{2t}$. ;; Le second terme a une intégrale convergente, le premier diverge : divergence.
A :: s :: Dériver sous l'intégrale :: Soit $F(x)=\int_0^{+\infty}e^{-t^2}\cos(xt)\,dt$. Montrer que $F'(x)=-\dfrac x2F(x)$. :: Domination de la dérivée. :: Intégration par parties. :: $F'(x)=-\int_0^{+\infty}te^{-t^2}\sin(xt)\,dt$, dominée par $te^{-t^2}$. ;; Par parties avec la primitive $-\tfrac12e^{-t^2}$ de $te^{-t^2}$ : $F'(x)=-\dfrac x2F(x)$.
A :: s :: Limite par domination :: Calculer $\lim_{n\to\infty}\int_0^{+\infty}\dfrac{e^{-t}}{1+t/n}dt$. :: Limite simple. :: Majorant e^{−t}. :: L'intégrande tend vers $e^{-t}$ et reste majoré par $e^{-t}$. ;; Par convergence dominée, la limite est $\int_0^{+\infty}e^{-t}dt=1$.
A :: s :: Une intégrale à paramètre calculable :: Pour $x>0$, montrer que $G(x)=\int_0^{+\infty}e^{-xt}\dfrac{\sin t}tdt$ vérifie $G'(x)=-\dfrac1{1+x^2}$. :: Dérivez sous le signe. :: Partie imaginaire d'une exponentielle. :: Sur $[a,+\infty[$ : $G'(x)=-\int_0^{+\infty}e^{-xt}\sin t\,dt$, dominée par $e^{-at}$. ;; Cette intégrale vaut $\dfrac1{1+x^2}$, d'où le résultat.
`);
})();
