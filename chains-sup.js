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
})();
