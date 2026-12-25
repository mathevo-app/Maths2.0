/* Les démonstrations à reconstituer, du collège à la Spé : en priorité celles que les programmes demandent de connaître.
   Format expliqué dans preuves.js. */
(function (root) {
"use strict";
const { preuve } = root.MathEvoPreuvesData || require("./preuves.js"), R = String.raw;

/* ───────── 3ème ───────── */
preuve("b3-litteral", "impairs", "La somme de deux nombres impairs est paire", "La somme de deux nombres impairs est toujours un nombre pair.", "Écris chaque nombre impair avec une lettre différente.", R`
Un nombre impair s’écrit $2n+1$ avec $n$ entier. On prend donc deux nombres impairs $2n+1$ et $2p+1$.
On les additionne : $(2n+1)+(2p+1)=2n+2p+2$.
On met $2$ en facteur : $2n+2p+2=2(n+p+1)$.
Comme $n+p+1$ est un entier, la somme est un multiple de $2$ : elle est paire.
? On vérifie sur un exemple : $3+5=8$, qui est pair. La propriété est donc démontrée. :: Un exemple ne prouve pas une propriété vraie pour tous les nombres.
? On prend le même entier pour les deux : $2n+1$ et $2n+1$. :: Ce serait additionner deux nombres égaux : il faut deux lettres différentes.`);
preuve("b3-litteral", "carre", "Le carré d’une somme", "Pour tous nombres $a$ et $b$ : $(a+b)^2=a^2+2ab+b^2$.", "Un carré, c’est un nombre multiplié par lui-même.", R`
Par définition du carré : $(a+b)^2=(a+b)(a+b)$.
On développe par double distributivité : $(a+b)(a+b)=a^2+ab+ba+b^2$.
Comme $ab=ba$, on regroupe : $ab+ba=2ab$.
Donc $(a+b)^2=a^2+2ab+b^2$.
? On distribue le carré : $(a+b)^2=a^2+b^2$. :: Avec $a=b=1$, on obtiendrait $4=2$ : le double produit $2ab$ a été oublié.`);
preuve("b3-pythagore", "aires", "Le théorème de Pythagore, avec des aires", "Si un triangle rectangle a pour côtés de l’angle droit $a$ et $b$ et pour hypoténuse $c$, alors $a^2+b^2=c^2$.", "Calcule de deux façons l’aire d’un grand carré de côté $a+b$.", R`
On construit un carré de côté $a+b$ et on place dans ses coins quatre triangles identiques au triangle de départ.
Au centre, il reste un quadrilatère dont les quatre côtés mesurent $c$ et dont les angles sont droits : c’est un carré de côté $c$.
L’aire du grand carré vaut donc $c^2+4\times\dfrac{ab}2=c^2+2ab$.
= Elle vaut aussi $(a+b)^2=a^2+2ab+b^2$.
Les deux expressions sont égales : $a^2+2ab+b^2=c^2+2ab$.
On soustrait $2ab$ des deux côtés : $a^2+b^2=c^2$.
? On mesure les trois côtés avec une règle pour vérifier l’égalité. :: Une mesure est toujours approchée et ne concerne qu’un seul triangle.`);
preuve("b3-puissances", "exposant-nul", "Pourquoi a⁰ vaut 1", "Pour tout nombre $a\\neq0$ : $a^0=1$ et $a^{-n}=\\dfrac1{a^n}$.", "On veut que la règle $a^m\\times a^p=a^{m+p}$ reste vraie.", R`
On veut garder la règle $a^m\times a^p=a^{m+p}$ pour tous les exposants entiers.
Avec $m=0$, elle donne $a^0\times a^p=a^{0+p}=a^p$.
On divise par $a^p$, qui n’est pas nul : $a^0=1$.
Avec $m=-n$ et $p=n$, la règle donne maintenant $a^{-n}\times a^n=a^0=1$.
Donc $a^{-n}$ est l’inverse de $a^n$ : $a^{-n}=\dfrac1{a^n}$.
? Comme il y a zéro facteur, $a^0=0$. :: On aurait alors $a^0\times a^p=0$, et non $a^p$.`);
preuve("b3-equations", "produit-nul", "La règle du produit nul", "Si un produit $A\\times B$ est nul, alors $A=0$ ou $B=0$.", "Sépare deux cas : $A$ est nul, ou $A$ n’est pas nul.", R`
On suppose que $A\times B=0$. Si $A=0$, il n’y a rien à démontrer.
Supposons maintenant $A\neq0$ : on a le droit de diviser par $A$.
On divise les deux côtés de $A\times B=0$ par $A$ : $B=\dfrac0A=0$.
Dans tous les cas, l’un des deux facteurs est donc nul.
? On divise les deux côtés par $B$ : $A=0$. :: On ne peut diviser par $B$ que s’il n’est pas nul, ce qu’on ne sait pas.`);

/* ───────── Seconde ───────── */
preuve("sec-numbers", "racine2", "√2 n’est pas rationnel", "Le nombre $\\sqrt2$ ne s’écrit pas comme une fraction de deux entiers.", "Raisonne par l’absurde avec une fraction irréductible.", R`
On suppose, par l’absurde, que $\sqrt2=\dfrac pq$, où $\dfrac pq$ est une fraction irréductible.
On élève au carré : $2=\dfrac{p^2}{q^2}$, donc $p^2=2q^2$.
Ainsi $p^2$ est pair, donc $p$ est pair : $p=2k$ avec $k$ entier.
On remplace : $4k^2=2q^2$, donc $q^2=2k^2$.
Ainsi $q^2$ est pair, donc $q$ est pair aussi.
$p$ et $q$ sont tous deux divisibles par $2$ : c’est impossible, car la fraction est irréductible.
L’hypothèse de départ est donc fausse : $\sqrt2$ n’est pas rationnel.
? La calculatrice affiche $\sqrt2\approx1{,}414213562$, qui ne se répète pas. :: Quelques décimales ne disent rien des suivantes.`);
preuve("sec-numbers", "un-tiers", "1/3 n’est pas décimal", "Le nombre $\\dfrac13$ n’est pas un nombre décimal.", "Un décimal s’écrit $\\dfrac a{10^n}$ : regarde la divisibilité par $3$.", R`
On suppose, par l’absurde, que $\dfrac13$ est décimal : $\dfrac13=\dfrac a{10^n}$ avec $a$ entier et $n$ entier naturel.
On fait le produit en croix : $10^n=3a$.
Donc $10^n$ est un multiple de $3$.
= Or la somme des chiffres de $10^n$ vaut $1$ : $10^n$ n’est pas divisible par $3$.
C’est une contradiction : $\dfrac13$ n’est pas décimal.
? $\dfrac13=0{,}333$, qui a trois décimales. :: $0{,}333$ est une valeur approchée : $3\times0{,}333=0{,}999\neq1$.`);
preuve("sec-calcul", "racine-produit", "La racine d’un produit", "Pour $a\\geqslant0$ et $b\\geqslant0$ : $\\sqrt{ab}=\\sqrt a\\,\\sqrt b$.", "$\\sqrt{ab}$ est le seul nombre positif dont le carré vaut $ab$.", R`
$\sqrt a$ et $\sqrt b$ existent et sont positifs, donc le nombre $\sqrt a\,\sqrt b$ est positif.
= On calcule son carré : $\left(\sqrt a\,\sqrt b\right)^2=\left(\sqrt a\right)^2\left(\sqrt b\right)^2=ab$.
Donc $\sqrt a\,\sqrt b$ est un nombre positif dont le carré vaut $ab$.
Or $\sqrt{ab}$ est, par définition, le seul nombre positif dont le carré vaut $ab$.
Ces deux nombres sont égaux : $\sqrt{ab}=\sqrt a\,\sqrt b$.
? De la même façon, $\sqrt{a+b}=\sqrt a+\sqrt b$. :: C’est faux : avec $a=9$ et $b=16$, $\sqrt{25}=5$ alors que $3+4=7$.`);
preuve("sec-calcul", "racine-somme", "La racine d’une somme", "Pour $a>0$ et $b>0$ : $\\sqrt{a+b}<\\sqrt a+\\sqrt b$.", "Compare les carrés des deux nombres.", R`
Les deux nombres $\sqrt{a+b}$ et $\sqrt a+\sqrt b$ sont positifs : ils sont rangés dans le même ordre que leurs carrés.
D’un côté, $\left(\sqrt{a+b}\right)^2=a+b$.
= De l’autre, $\left(\sqrt a+\sqrt b\right)^2=a+2\sqrt{ab}+b$.
Comme $a>0$ et $b>0$, on a $2\sqrt{ab}>0$, donc $a+b<a+2\sqrt{ab}+b$.
Le carré de $\sqrt{a+b}$ est le plus petit des deux, donc $\sqrt{a+b}<\sqrt a+\sqrt b$.
? On développe : $\left(\sqrt a+\sqrt b\right)^2=a+b$. :: Le double produit $2\sqrt a\,\sqrt b$ a été oublié.`);
preuve("sec-functions", "carre", "Variations de la fonction carré", "La fonction $f:x\\mapsto x^2$ est strictement croissante sur $[0\\,;+\\infty[$.", "Prends $0\\leqslant a<b$ et étudie le signe de $f(b)-f(a)$.", R`
Soit $a$ et $b$ deux réels tels que $0\leqslant a<b$.
On calcule la différence : $f(b)-f(a)=b^2-a^2=(b-a)(b+a)$.
Comme $a<b$, le facteur $b-a$ est strictement positif.
= Comme $a\geqslant0$ et $b>0$, le facteur $b+a$ est strictement positif.
Le produit est donc strictement positif : $f(b)-f(a)>0$.
Ainsi $a<b$ entraîne $f(a)<f(b)$ : $f$ est strictement croissante sur $[0\,;+\infty[$.
? On vérifie : $f(1)=1$, $f(2)=4$, $f(3)=9$. La fonction est donc croissante. :: Trois valeurs ne disent rien de ce qui se passe entre elles.
? Comme $a<b$, on a toujours $a^2<b^2$. :: C’est faux pour des négatifs : $-3<1$ mais $9>1$.`);
preuve("sec-functions", "inverse", "Variations de la fonction inverse", "La fonction $f:x\\mapsto\\dfrac1x$ est strictement décroissante sur $]0\\,;+\\infty[$.", "Réduis $f(b)-f(a)$ au même dénominateur.", R`
Soit $a$ et $b$ deux réels tels que $0<a<b$.
On calcule la différence : $f(b)-f(a)=\dfrac1b-\dfrac1a=\dfrac{a-b}{ab}$.
Comme $a<b$, le numérateur $a-b$ est strictement négatif.
= Comme $a>0$ et $b>0$, le dénominateur $ab$ est strictement positif.
Le quotient est donc strictement négatif : $f(b)<f(a)$.
L’ordre est inversé : $f$ est strictement décroissante sur $]0\,;+\infty[$.
? Donc $f$ est décroissante sur $\mathbb R^*$ tout entier. :: Non : $-1<1$ et $f(-1)=-1<f(1)=1$. On travaille séparément de chaque côté de $0$.`);
preuve("sec-vectors", "droite", "Équation d’une droite", "Le point $M(x\\,;y)$ est sur la droite passant par $A(x_A\\,;y_A)$ et dirigée par $\\vec u(\\alpha\\,;\\beta)$ si et seulement si $\\beta(x-x_A)-\\alpha(y-y_A)=0$.", "$M$ est sur la droite quand $\\overrightarrow{AM}$ et $\\vec u$ sont colinéaires.", R`
$M$ est sur la droite si et seulement si les vecteurs $\overrightarrow{AM}$ et $\vec u$ sont colinéaires.
Deux vecteurs sont colinéaires si et seulement si leur déterminant est nul : $\det(\overrightarrow{AM},\vec u)=0$.
Or $\overrightarrow{AM}$ a pour coordonnées $(x-x_A\,;y-y_A)$, donc ce déterminant vaut $(x-x_A)\beta-(y-y_A)\alpha$.
Ainsi $M$ est sur la droite si et seulement si $\beta(x-x_A)-\alpha(y-y_A)=0$.
En développant, on obtient une équation de la forme $ax+by+c=0$, avec $a=\beta$ et $b=-\alpha$.
? $M$ est sur la droite si et seulement si $\overrightarrow{AM}=\vec u$. :: Cette égalité ne donne qu’un seul point : il faut $\overrightarrow{AM}=t\,\vec u$ pour un réel $t$.`);

/* ───────── Première ───────── */
preuve("pre-quadratic", "racines", "Les racines d’un trinôme", "Si $\\Delta=b^2-4ac>0$, l’équation $ax^2+bx+c=0$ a deux solutions : $\\dfrac{-b-\\sqrt\\Delta}{2a}$ et $\\dfrac{-b+\\sqrt\\Delta}{2a}$.", "Passe par la forme canonique, puis par une différence de deux carrés.", R`
Comme $a\neq0$, on met $a$ en facteur : $ax^2+bx+c=a\left(x^2+\dfrac bax+\dfrac ca\right)$.
On complète le carré : $x^2+\dfrac bax=\left(x+\dfrac b{2a}\right)^2-\dfrac{b^2}{4a^2}$.
On obtient la forme canonique : $ax^2+bx+c=a\left(\left(x+\dfrac b{2a}\right)^2-\dfrac\Delta{4a^2}\right)$.
Comme $\Delta>0$, on écrit $\dfrac\Delta{4a^2}=\left(\dfrac{\sqrt\Delta}{2a}\right)^2$ et on factorise la différence de deux carrés.
Donc $ax^2+bx+c=a\left(x+\dfrac{b-\sqrt\Delta}{2a}\right)\left(x+\dfrac{b+\sqrt\Delta}{2a}\right)$.
Un produit est nul quand l’un de ses facteurs est nul : $x=\dfrac{-b+\sqrt\Delta}{2a}$ ou $x=\dfrac{-b-\sqrt\Delta}{2a}$.
? On prend la racine carrée des deux côtés de $ax^2=-bx-c$. :: L’inconnue reste sous la racine : on n’avance pas.`);
preuve("pre-sequences", "somme-entiers", "La somme 1 + 2 + … + n", "Pour tout entier $n\\geqslant1$ : $1+2+\\dots+n=\\dfrac{n(n+1)}2$.", "Écris la somme à l’endroit, puis à l’envers.", R`
On note $S=1+2+\dots+(n-1)+n$.
On écrit la même somme à l’envers : $S=n+(n-1)+\dots+2+1$.
On additionne les deux lignes terme à terme : $2S=(1+n)+(2+n-1)+\dots+(n+1)$.
Chaque parenthèse vaut $n+1$, et il y en a $n$ : $2S=n(n+1)$.
On divise par $2$ : $S=\dfrac{n(n+1)}2$.
? Chaque parenthèse vaut $n+1$, et il y en a $n+1$ : $2S=(n+1)^2$. :: De $1$ à $n$, il y a $n$ termes, pas $n+1$.`);
preuve("pre-sequences", "somme-geometrique", "La somme 1 + q + … + qⁿ", "Pour $q\\neq1$ : $1+q+q^2+\\dots+q^n=\\dfrac{1-q^{n+1}}{1-q}$.", "Multiplie la somme par $q$ et soustrais.", R`
On note $S=1+q+q^2+\dots+q^n$.
On multiplie par $q$ : $qS=q+q^2+\dots+q^n+q^{n+1}$.
On soustrait : dans $S-qS$, tous les termes de $q$ à $q^n$ disparaissent.
Il reste $S-qS=1-q^{n+1}$, c’est-à-dire $(1-q)S=1-q^{n+1}$.
Comme $q\neq1$, on peut diviser par $1-q$ : $S=\dfrac{1-q^{n+1}}{1-q}$.
? Il reste $S-qS=1-q^n$. :: Le dernier terme de $qS$ est $q\times q^n=q^{n+1}$.
? On peut diviser par $1-q$ pour toute valeur de $q$. :: Si $q=1$, on diviserait par zéro ; la somme vaut alors $n+1$.`);
preuve("pre-derivative", "tangente", "L’équation de la tangente", "Si $f$ est dérivable en $a$, la tangente au point d’abscisse $a$ a pour équation $y=f'(a)(x-a)+f(a)$.", "Une droite est déterminée par son coefficient directeur et un point.", R`
Par définition, la tangente passe par $A(a\,;f(a))$ et son coefficient directeur est $f'(a)$.
Son équation est donc de la forme $y=f'(a)\,x+p$.
Le point $A$ est sur la droite : $f(a)=f'(a)\,a+p$.
On en tire $p=f(a)-a\,f'(a)$.
On remplace $p$ : $y=f'(a)\,x-a\,f'(a)+f(a)$.
On met $f'(a)$ en facteur : $y=f'(a)(x-a)+f(a)$.
? Le coefficient directeur de la tangente est $f(a)$. :: $f(a)$ est l’ordonnée du point ; la pente est $f'(a)$.`);
preuve("pre-derivative", "produit", "La dérivée d’un produit", "Si $u$ et $v$ sont dérivables en $a$, alors $uv$ l’est aussi et $(uv)'(a)=u'(a)v(a)+u(a)v'(a)$.", "Dans le taux de variation, ajoute et retranche $u(a)v(a+h)$.", R`
Pour $h\neq0$, le taux de variation de $uv$ entre $a$ et $a+h$ est $\dfrac{u(a+h)v(a+h)-u(a)v(a)}h$.
On ajoute et on retranche $u(a)v(a+h)$ au numérateur : il devient $\big(u(a+h)-u(a)\big)v(a+h)+u(a)\big(v(a+h)-v(a)\big)$.
Le taux s’écrit donc $\dfrac{u(a+h)-u(a)}h\,v(a+h)+u(a)\,\dfrac{v(a+h)-v(a)}h$.
Quand $h\to0$, les deux quotients tendent vers $u'(a)$ et $v'(a)$.
= Quand $h\to0$, $v(a+h)$ tend vers $v(a)$, car une fonction dérivable est continue.
Le taux de variation tend donc vers $u'(a)v(a)+u(a)v'(a)$ : c’est la dérivée de $uv$ en $a$.
? On dérive chaque facteur : $(uv)'(a)=u'(a)\,v'(a)$. :: Avec $u(x)=v(x)=x$, on trouverait $1$ au lieu de $2a$.`);
preuve("pre-derivative", "carre", "La dérivée de la fonction carré", "La fonction $f:x\\mapsto x^2$ est dérivable en tout réel $a$ et $f'(a)=2a$.", "Simplifie le taux de variation avant de faire tendre $h$ vers $0$.", R`
Pour $h\neq0$, le taux de variation de $f$ entre $a$ et $a+h$ est $\dfrac{(a+h)^2-a^2}h$.
On développe le numérateur : $(a+h)^2-a^2=2ah+h^2$.
On simplifie par $h$, qui n’est pas nul : le taux vaut $2a+h$.
Quand $h\to0$, $2a+h$ tend vers $2a$.
Donc $f$ est dérivable en $a$ et $f'(a)=2a$.
? On remplace directement $h$ par $0$ : le taux vaut $\dfrac00$, donc $f'(a)=0$. :: $\dfrac00$ n’a pas de valeur : il faut simplifier d’abord.`);
preuve("pre-derivative", "racine-zero", "La racine carrée n’est pas dérivable en 0", "La fonction $f:x\\mapsto\\sqrt x$ n’est pas dérivable en $0$.", "Calcule le taux de variation entre $0$ et $h>0$.", R`
Pour $h>0$, le taux de variation de $f$ entre $0$ et $h$ est $\dfrac{\sqrt h-\sqrt0}h=\dfrac{\sqrt h}h$.
Comme $h=\sqrt h\times\sqrt h$, on simplifie : $\dfrac{\sqrt h}h=\dfrac1{\sqrt h}$.
Quand $h$ se rapproche de $0$, $\sqrt h$ se rapproche de $0$ et $\dfrac1{\sqrt h}$ dépasse tout nombre fixé.
Le taux de variation n’a donc pas de limite finie en $0$.
Ainsi $f$ n’est pas dérivable en $0$ : sa courbe y a une tangente verticale.
? $f$ n’est pas définie en $0$, donc elle n’y est pas dérivable. :: $f(0)=\sqrt0=0$ existe bien.`);
preuve("pre-scalar", "al-kashi", "La formule d’Al-Kashi", "Dans un triangle $ABC$ avec $a=BC$, $b=CA$, $c=AB$ : $a^2=b^2+c^2-2bc\\cos\\widehat A$.", "Écris $\\overrightarrow{BC}$ à partir de $A$ et calcule son carré scalaire.", R`
D’après la relation de Chasles, $\overrightarrow{BC}=\overrightarrow{BA}+\overrightarrow{AC}=\overrightarrow{AC}-\overrightarrow{AB}$.
On passe au carré scalaire : $BC^2=\left\|\overrightarrow{AC}-\overrightarrow{AB}\right\|^2$.
On développe : $BC^2=AC^2-2\,\overrightarrow{AC}\cdot\overrightarrow{AB}+AB^2$.
= Or $\overrightarrow{AC}\cdot\overrightarrow{AB}=AC\times AB\times\cos\widehat A=bc\cos\widehat A$.
On remplace : $a^2=b^2+c^2-2bc\cos\widehat A$.
? D’après le théorème de Pythagore, $BC^2=AB^2+AC^2$. :: Rien ne dit que le triangle est rectangle en $A$.`);
preuve("pre-scalar", "cercle", "Le cercle de diamètre [AB]", "L’ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$.", "Introduis le milieu $I$ de $[AB]$.", R`
On note $I$ le milieu de $[AB]$ : $\overrightarrow{IB}=-\overrightarrow{IA}$.
On décompose avec Chasles : $\overrightarrow{MA}\cdot\overrightarrow{MB}=\left(\overrightarrow{MI}+\overrightarrow{IA}\right)\cdot\left(\overrightarrow{MI}-\overrightarrow{IA}\right)$.
On développe : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-IA^2$.
Donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $MI^2=IA^2$, c’est-à-dire $MI=IA$.
C’est l’ensemble des points situés à la distance $IA$ de $I$ : le cercle de centre $I$ passant par $A$, donc de diamètre $[AB]$.
? Un produit scalaire est nul quand l’un des vecteurs est nul, donc $M=A$ ou $M=B$. :: Il est nul aussi quand les deux vecteurs sont orthogonaux.`);
preuve("pre-exponential", "non-nulle", "L’exponentielle ne s’annule jamais", "Pour tout réel $x$ : $e^x\\times e^{-x}=1$, donc $e^x\\neq0$.", "Étudie la fonction $x\\mapsto e^xe^{-x}$ : elle est constante.", R`
On pose $g(x)=e^x\times e^{-x}$, dérivable sur $\mathbb R$.
On dérive le produit, avec $\left(e^{-x}\right)'=-e^{-x}$ : $g'(x)=e^x\,e^{-x}-e^x\,e^{-x}$.
Donc $g'(x)=0$ pour tout réel $x$ : $g$ est constante sur $\mathbb R$.
= Or $g(0)=e^0\times e^0=1$.
Donc $e^x\times e^{-x}=1$ pour tout réel $x$.
Si $e^x$ valait $0$ pour un certain $x$, ce produit serait nul : c’est impossible, donc $e^x\neq0$.
? On dérive : $g'(x)=e^x\times\left(-e^{-x}\right)=-1$. :: Il faut utiliser la dérivée d’un produit, $u'v+uv'$, pas $u'v'$.`);
preuve("pre-probability", "variance", "Une autre formule pour la variance", "Pour une variable aléatoire $X$ : $V(X)=E\\left(X^2\\right)-E(X)^2$.", "Développe $(X-m)^2$, avec $m=E(X)$.", R`
On note $m=E(X)$. Par définition, $V(X)=E\left((X-m)^2\right)$.
On développe : $(X-m)^2=X^2-2mX+m^2$.
Par linéarité de l’espérance : $V(X)=E\left(X^2\right)-2m\,E(X)+m^2$.
Comme $E(X)=m$, on obtient $V(X)=E\left(X^2\right)-2m^2+m^2$.
Donc $V(X)=E\left(X^2\right)-m^2=E\left(X^2\right)-E(X)^2$.
? Comme $E(X-m)=0$, on a $V(X)=0^2=0$. :: L’espérance d’un carré n’est pas le carré de l’espérance.`);

/* ───────── Terminale ───────── */
preuve("term-sequences", "bernoulli", "L’inégalité de Bernoulli", "Pour $a>0$ et tout entier naturel $n$ : $(1+a)^n\\geqslant1+na$.", "Raisonne par récurrence sur $n$.", R`
Initialisation : pour $n=0$, $(1+a)^0=1$ et $1+0\times a=1$ ; l’inégalité est vraie.
Hérédité : on suppose que $(1+a)^n\geqslant1+na$ pour un certain entier $n$.
On multiplie les deux membres par $1+a$, qui est strictement positif : $(1+a)^{n+1}\geqslant(1+na)(1+a)$.
On développe : $(1+na)(1+a)=1+(n+1)a+na^2$.
Comme $na^2\geqslant0$, on obtient $(1+a)^{n+1}\geqslant1+(n+1)a$.
Conclusion : l’inégalité est vraie au rang $0$ et héréditaire, donc vraie pour tout entier naturel $n$.
? Hérédité : on suppose que $(1+a)^n\geqslant1+na$ pour tout entier $n$. :: Ce serait supposer ce qu’on veut démontrer.`);
preuve("term-sequences", "qn", "La limite de qⁿ quand q > 1", "Si $q>1$, alors $\\displaystyle\\lim_{n\\to+\\infty}q^n=+\\infty$.", "Écris $q=1+a$ et utilise l’inégalité de Bernoulli.", R`
Comme $q>1$, on peut écrire $q=1+a$ avec $a>0$.
D’après l’inégalité de Bernoulli, pour tout entier $n$ : $q^n=(1+a)^n\geqslant1+na$.
= Comme $a>0$, $1+na$ tend vers $+\infty$.
Par comparaison, $q^n$ tend vers $+\infty$.
? $(q^n)$ est croissante, donc elle tend vers $+\infty$. :: Une suite croissante peut converger : $1-\dfrac1n$, par exemple.`);
preuve("term-sequences", "non-majoree", "Croissante et non majorée", "Toute suite croissante et non majorée tend vers $+\\infty$.", "Prends un réel $A$ quelconque et utilise « non majorée ».", R`
Soit $(u_n)$ une suite croissante et non majorée, et soit $A$ un réel quelconque.
Comme $(u_n)$ n’est pas majorée, $A$ n’est pas un majorant : il existe un rang $N$ tel que $u_N>A$.
Comme $(u_n)$ est croissante, pour tout $n\geqslant N$ : $u_n\geqslant u_N$.
Donc $u_n>A$ pour tout $n\geqslant N$.
Tout intervalle $]A\,;+\infty[$ contient tous les termes à partir d’un certain rang : $u_n\to+\infty$.
? Comme $(u_n)$ n’est pas majorée, tous ses termes sont supérieurs à $A$. :: « Non majorée » garantit un terme au-dessus de $A$, pas tous.`);
preuve("term-limits", "exp-infini", "La limite de l’exponentielle en +∞", "$\\displaystyle\\lim_{x\\to+\\infty}e^x=+\\infty$, puis $\\displaystyle\\lim_{x\\to-\\infty}e^x=0$.", "Montre que $e^x\\geqslant x$ en étudiant une fonction.", R`
On pose $f(x)=e^x-x$ : $f$ est dérivable sur $\mathbb R$ et $f'(x)=e^x-1$.
$f'$ est négative sur $]-\infty\,;0]$ et positive sur $[0\,;+\infty[$ : $f$ admet donc un minimum en $0$.
Ce minimum vaut $f(0)=1>0$, donc $e^x>x$ pour tout réel $x$.
Comme $x\to+\infty$, on conclut par comparaison : $e^x\to+\infty$.
Pour l’autre limite, on écrit $e^x=\dfrac1{e^{-x}}$ : quand $x\to-\infty$, $-x\to+\infty$, donc $e^{-x}\to+\infty$ et $e^x\to0$.
? $e^x$ est croissante, donc elle tend vers $+\infty$. :: Une fonction croissante peut avoir une limite finie.`);
preuve("term-limits", "croissance", "L’exponentielle l’emporte sur x", "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{e^x}x=+\\infty$.", "Montre d’abord que $e^x\\geqslant\\dfrac{x^2}2$ pour $x\\geqslant0$.", R`
On pose $f(x)=e^x-\dfrac{x^2}2$ sur $[0\,;+\infty[$ : $f'(x)=e^x-x$.
On sait que $e^x>x$ pour tout réel $x$, donc $f'(x)>0$ : $f$ est croissante sur $[0\,;+\infty[$.
Donc, pour tout $x\geqslant0$, $f(x)\geqslant f(0)=1>0$, c’est-à-dire $e^x>\dfrac{x^2}2$.
On divise par $x>0$ : $\dfrac{e^x}x>\dfrac x2$.
Comme $\dfrac x2\to+\infty$, on conclut par comparaison : $\dfrac{e^x}x\to+\infty$.
? $e^x\to+\infty$ et $x\to+\infty$, donc le quotient tend vers $1$. :: $\dfrac\infty\infty$ est une forme indéterminée.`);
preuve("term-functions", "convexe", "Une fonction convexe est au-dessus de ses tangentes", "Si $f$ est deux fois dérivable sur un intervalle $I$ et si $f''\\geqslant0$, sa courbe est au-dessus de toutes ses tangentes.", "Étudie la différence entre $f$ et sa tangente en $a$.", R`
Soit $a\in I$. On pose $g(x)=f(x)-\big(f'(a)(x-a)+f(a)\big)$, la différence entre $f$ et sa tangente.
$g$ est dérivable et $g'(x)=f'(x)-f'(a)$.
Comme $f''\geqslant0$, $f'$ est croissante : $g'(x)\leqslant0$ pour $x\leqslant a$ et $g'(x)\geqslant0$ pour $x\geqslant a$.
$g$ est donc décroissante avant $a$, puis croissante après $a$ : elle atteint son minimum en $a$.
Or $g(a)=f(a)-f(a)=0$, donc $g(x)\geqslant0$ pour tout $x\in I$.
La courbe de $f$ est au-dessus de sa tangente en $a$, et cela pour tout $a\in I$.
? Comme $f''\geqslant0$, $f$ est croissante. :: Le signe de $f''$ renseigne sur les variations de $f'$, pas de $f$.`);
preuve("term-logarithm", "produit", "Le logarithme d’un produit", "Pour $a>0$ et $b>0$ : $\\ln(ab)=\\ln a+\\ln b$.", "Compare les exponentielles des deux membres.", R`
Comme $a>0$ et $b>0$, on a $ab>0$ : les trois logarithmes existent.
D’un côté, par définition du logarithme, $e^{\ln(ab)}=ab$.
= De l’autre, $e^{\ln a+\ln b}=e^{\ln a}\times e^{\ln b}=ab$.
Donc $e^{\ln(ab)}=e^{\ln a+\ln b}$.
Or $e^x=e^y$ équivaut à $x=y$ : on conclut $\ln(ab)=\ln a+\ln b$.
? De même, $e^{\ln a+\ln b}=e^{\ln a}+e^{\ln b}=a+b$. :: L’exponentielle transforme une somme en produit.`);
preuve("term-logarithm", "derivee", "La dérivée du logarithme", "On admet que $\\ln$ est dérivable sur $]0\\,;+\\infty[$. Alors $(\\ln)'(x)=\\dfrac1x$.", "Dérive l’égalité $e^{\\ln x}=x$.", R`
Pour tout $x>0$, on a $e^{\ln x}=x$.
On dérive les deux membres. À droite, la dérivée de $x$ est $1$.
= À gauche, la dérivée de $e^{u}$ avec $u=\ln x$ est $(\ln)'(x)\times e^{\ln x}$.
On obtient $(\ln)'(x)\times e^{\ln x}=1$.
Comme $e^{\ln x}=x$, cela donne $(\ln)'(x)\times x=1$.
On divise par $x>0$ : $(\ln)'(x)=\dfrac1x$.
? À gauche, la dérivée de $e^{\ln x}$ est $e^{\ln x}$. :: C’est une composée : il manque le facteur $u'=(\ln)'(x)$.`);
preuve("term-logarithm", "xlnx", "La limite de x ln x en 0", "$\\displaystyle\\lim_{x\\to0^+}x\\ln x=0$.", "Pose $X=\\ln x$ et utilise une croissance comparée.", R`
On pose $X=\ln x$, donc $x=e^X$ et $x\ln x=X\,e^X$.
Quand $x\to0^+$, $X=\ln x\to-\infty$.
= Or, par croissances comparées, $X\,e^X\to0$ quand $X\to-\infty$.
Par composition, $x\ln x\to0$ quand $x\to0^+$.
? Comme $x\to0$, le produit $x\ln x$ tend vers $0$ quel que soit l’autre facteur. :: $0\times\infty$ est une forme indéterminée : il faut un argument.`);
preuve("term-integrals", "ipp", "L’intégration par parties", "Si $u$ et $v$ sont dérivables à dérivées continues sur $[a\\,;b]$ : $\\displaystyle\\int_a^bu'v=\\Big[uv\\Big]_a^b-\\int_a^buv'$.", "Pars de la dérivée d’un produit.", R`
Le produit $uv$ est dérivable et $(uv)'=u'v+uv'$.
Ces fonctions sont continues sur $[a\,;b]$ : on peut intégrer cette égalité de $a$ à $b$.
Par linéarité : $\displaystyle\int_a^b(uv)'=\int_a^bu'v+\int_a^buv'$.
= Or $uv$ est une primitive de $(uv)'$, donc $\displaystyle\int_a^b(uv)'=\Big[uv\Big]_a^b$.
On isole la première intégrale : $\displaystyle\int_a^bu'v=\Big[uv\Big]_a^b-\int_a^buv'$.
? L’intégrale d’un produit est le produit des intégrales. :: C’est faux : avec $u'=v=x$ sur $[0\,;1]$, on aurait $\dfrac13=\dfrac14$.`);
preuve("term-integrals", "fondamental", "Dériver une fonction aire", "Si $f$ est continue, positive et croissante sur $[a\\,;b]$, la fonction $F:x\\mapsto\\displaystyle\\int_a^xf(t)\\,dt$ est dérivable et $F'=f$.", "Encadre l’aire entre $x$ et $x+h$ par deux rectangles.", R`
Soit $x\in[a\,;b[$ et $h>0$ tel que $x+h\leqslant b$. D’après la relation de Chasles, $F(x+h)-F(x)=\displaystyle\int_x^{x+h}f(t)\,dt$.
Comme $f$ est croissante, pour $t\in[x\,;x+h]$ : $f(x)\leqslant f(t)\leqslant f(x+h)$.
On intègre sur un intervalle de longueur $h$ : $h\,f(x)\leqslant F(x+h)-F(x)\leqslant h\,f(x+h)$.
On divise par $h>0$ : $f(x)\leqslant\dfrac{F(x+h)-F(x)}h\leqslant f(x+h)$.
Quand $h\to0$, $f(x+h)\to f(x)$ car $f$ est continue : le taux tend vers $f(x)$ d’après le théorème des gendarmes.
On raisonne de même pour $h<0$ : $F$ est dérivable en $x$ et $F'(x)=f(x)$.
? On divise par $h$ : $\dfrac{F(x+h)-F(x)}h=f(x)$ pour tout $h>0$. :: Ce n’est qu’un encadrement : l’égalité n’apparaît qu’à la limite.`);
preuve("term-differential", "yay", "Toutes les solutions de y′ = ay", "Les solutions de $y'=ay$ sur $\\mathbb R$ sont exactement les fonctions $x\\mapsto Ce^{ax}$, avec $C\\in\\mathbb R$.", "Si $f$ est solution, étudie $g(x)=f(x)\\,e^{-ax}$.", R`
On vérifie d’abord que $y=Ce^{ax}$ est solution : $y'=aCe^{ax}=ay$.
Réciproquement, soit $f$ une solution. On pose $g(x)=f(x)\,e^{-ax}$.
On dérive : $g'(x)=f'(x)\,e^{-ax}-a\,f(x)\,e^{-ax}=\big(f'(x)-af(x)\big)e^{-ax}$.
Comme $f'=af$, on a $g'(x)=0$ pour tout réel $x$.
Donc $g$ est constante sur $\mathbb R$ : il existe un réel $C$ tel que $f(x)\,e^{-ax}=C$.
On multiplie par $e^{ax}$ : $f(x)=Ce^{ax}$.
? On divise par $y$ et on intègre : $\ln y=ax+C$. :: Il faudrait savoir que $y$ ne s’annule pas et reste positive.`);
preuve("term-counting", "pascal", "La relation de Pascal", "Pour $0\\leqslant k<n$ : $\\dbinom nk+\\dbinom n{k+1}=\\dbinom{n+1}{k+1}$.", "Compte les parties à $k+1$ éléments selon qu’elles contiennent ou non un élément fixé.", R`
On considère un ensemble $E$ à $n+1$ éléments et on y choisit un élément $a$.
Les parties de $E$ à $k+1$ éléments sont au nombre de $\dbinom{n+1}{k+1}$ ; on les sépare selon qu’elles contiennent $a$ ou non.
Pour celles qui contiennent $a$, il reste à choisir $k$ éléments parmi les $n$ autres : il y en a $\dbinom nk$.
= Pour celles qui ne contiennent pas $a$, on choisit $k+1$ éléments parmi les $n$ autres : il y en a $\dbinom n{k+1}$.
Ces deux cas s’excluent et couvrent tout : $\dbinom{n+1}{k+1}=\dbinom nk+\dbinom n{k+1}$.
? On multiplie les deux nombres, car il faut faire les deux choix. :: Les deux cas ne se produisent pas ensemble : on additionne.`);
preuve("term-counting", "parties", "Le nombre de parties d’un ensemble", "Un ensemble à $n$ éléments a $2^n$ parties, donc $\\displaystyle\\sum_{k=0}^n\\dbinom nk=2^n$.", "Compte les parties de deux façons.", R`
Soit $E=\{x_1,\dots,x_n\}$. Construire une partie de $E$, c’est décider pour chaque élément s’il en fait partie ou non.
Il y a $2$ choix pour chacun des $n$ éléments, donc $2^n$ parties en tout.
= On peut aussi compter les parties selon leur nombre d’éléments $k$, qui va de $0$ à $n$ : il y en a $\dbinom nk$ pour chaque $k$.
Le nombre total de parties est donc aussi $\displaystyle\sum_{k=0}^n\dbinom nk$.
Les deux comptes donnent le même nombre : $\displaystyle\sum_{k=0}^n\dbinom nk=2^n$.
? Il y a $2$ choix pour chacun des $n$ éléments, donc $2n$ parties. :: Des choix successifs se multiplient : $2\times2\times\dots\times2=2^n$.`);
preuve("term-probability", "esperance", "L’espérance et la variance de la loi binomiale", "Si $X$ suit la loi $\\mathcal B(n,p)$, alors $E(X)=np$ et $V(X)=np(1-p)$.", "Écris $X$ comme une somme de variables de Bernoulli.", R`
On note $X_i$ la variable qui vaut $1$ si la $i$-ième épreuve est un succès et $0$ sinon : $X=X_1+X_2+\dots+X_n$.
Chaque $X_i$ suit la loi de Bernoulli de paramètre $p$ : $E(X_i)=p$ et $V(X_i)=p(1-p)$.
Par linéarité de l’espérance : $E(X)=E(X_1)+\dots+E(X_n)=np$.
= Les épreuves sont indépendantes, donc les variances s’additionnent aussi.
On en déduit $V(X)=V(X_1)+\dots+V(X_n)=np(1-p)$.
? Comme $X=nX_1$, on a $V(X)=n^2p(1-p)$. :: Les $X_i$ ont la même loi mais ne sont pas égales entre elles.`);
preuve("term-vectors", "projete", "Le projeté orthogonal est le point le plus proche", "Soit $H$ le projeté orthogonal de $M$ sur le plan $\\mathcal P$. Pour tout point $K$ de $\\mathcal P$ : $MK\\geqslant MH$.", "Utilise le théorème de Pythagore dans le triangle $MHK$.", R`
Soit $K$ un point de $\mathcal P$ distinct de $H$.
La droite $(MH)$ est orthogonale au plan $\mathcal P$, donc à toutes les droites de $\mathcal P$, en particulier à $(HK)$.
Le triangle $MHK$ est donc rectangle en $H$.
D’après le théorème de Pythagore : $MK^2=MH^2+HK^2$.
Comme $HK^2>0$, on a $MK^2>MH^2$, donc $MK>MH$.
Tout point de $\mathcal P$ autre que $H$ est plus loin de $M$ : $H$ est le point de $\mathcal P$ le plus proche de $M$.
? Le triangle $MHK$ est rectangle en $M$. :: L’angle droit est en $H$ : c’est $(MH)$ qui est orthogonale au plan.`);
preuve("term-vectors", "plan", "Équation d’un plan", "Le plan passant par $A$ et de vecteur normal $\\vec n(a\\,;b\\,;c)$ a une équation de la forme $ax+by+cz+d=0$.", "$M$ est dans le plan quand $\\overrightarrow{AM}$ est orthogonal à $\\vec n$.", R`
$M(x\,;y\,;z)$ est dans le plan si et seulement si $\overrightarrow{AM}\cdot\vec n=0$.
$\overrightarrow{AM}$ a pour coordonnées $(x-x_A\,;y-y_A\,;z-z_A)$, donc cela s’écrit $a(x-x_A)+b(y-y_A)+c(z-z_A)=0$.
On développe : $ax+by+cz-(ax_A+by_A+cz_A)=0$.
En posant $d=-(ax_A+by_A+cz_A)$, on obtient $ax+by+cz+d=0$.
? $M$ est dans le plan si et seulement si $\overrightarrow{AM}$ et $\vec n$ sont colinéaires. :: Ce serait la droite passant par $A$ et orthogonale au plan.`);

/* ───────── Maths expertes ───────── */
preuve("term-complex", "conjugue", "Le conjugué d’un produit", "Pour tous complexes $z$ et $z'$ : $\\overline{zz'}=\\overline z\\,\\overline{z'}$.", "Passe par les formes algébriques et compare.", R`
On écrit $z=a+ib$ et $z'=a'+ib'$, avec $a$, $b$, $a'$, $b'$ réels.
On calcule le produit : $zz'=(aa'-bb')+i(ab'+a'b)$.
Son conjugué est donc $\overline{zz'}=(aa'-bb')-i(ab'+a'b)$.
= D’autre part, $\overline z\,\overline{z'}=(a-ib)(a'-ib')=(aa'-bb')-i(ab'+a'b)$.
Les deux résultats sont égaux : $\overline{zz'}=\overline z\,\overline{z'}$.
? On calcule le produit : $zz'=aa'+ibb'$. :: Il faut développer les quatre termes et utiliser $i^2=-1$.`);
preuve("term-complex", "racines", "Un polynôme de degré n a au plus n racines", "Un polynôme de degré $n\\geqslant1$ a au plus $n$ racines dans $\\mathbb C$.", "Récurrence sur le degré : chaque racine permet de factoriser.", R`
Initialisation : un polynôme de degré $1$, $az+b$ avec $a\neq0$, a une seule racine : $-\dfrac ba$.
Hérédité : on suppose le résultat vrai pour les polynômes de degré $n$, et on prend $P$ de degré $n+1$.
Si $P$ n’a pas de racine, il n’y a rien à démontrer. Sinon, soit $\alpha$ une racine : $P(z)=(z-\alpha)\,Q(z)$ avec $Q$ de degré $n$.
Une racine de $P$ est donc égale à $\alpha$ ou est une racine de $Q$.
D’après l’hypothèse de récurrence, $Q$ a au plus $n$ racines, donc $P$ en a au plus $n+1$.
Conclusion : le résultat est vrai pour tout $n\geqslant1$.
? Donc $P$ a exactement $n+1$ racines. :: Une racine peut être double : $z^2$ n’a qu’une seule racine.`);
preuve("exp-arithmetic", "premiers", "Il y a une infinité de nombres premiers", "L’ensemble des nombres premiers est infini.", "Suppose qu’il y en a un nombre fini et fabrique un nombre qui n’est divisible par aucun d’eux.", R`
On suppose, par l’absurde, qu’il n’y a qu’un nombre fini de nombres premiers : $p_1,\ p_2,\dots,\ p_k$.
On considère le nombre $N=p_1p_2\cdots p_k+1$.
Comme $N\geqslant2$, il a au moins un diviseur premier, qui est l’un des nombres de la liste : notons-le $p_i$.
$p_i$ divise $N$ et divise le produit $p_1p_2\cdots p_k$, donc il divise leur différence, qui vaut $1$.
C’est impossible, car un nombre premier est au moins égal à $2$.
L’hypothèse est donc fausse : il y a une infinité de nombres premiers.
? Donc $N$ est un nombre premier. :: Pas forcément : $2\times3\times5\times7\times11\times13+1=30\,031=59\times509$.`);
preuve("exp-arithmetic", "gauss", "Le théorème de Gauss", "Si $a$ divise $bc$ et si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$.", "Écris l’identité de Bézout et multiplie par $c$.", R`
Comme $a$ et $b$ sont premiers entre eux, il existe des entiers $u$ et $v$ tels que $au+bv=1$.
On multiplie par $c$ : $acu+bcv=c$.
$a$ divise $acu$, de façon évidente.
= $a$ divise $bc$ par hypothèse, donc $a$ divise $bcv$.
Donc $a$ divise leur somme, qui vaut $c$.
? $a$ ne divise pas $b$, donc $a$ divise $c$. :: Cela ne suffit pas : $6$ divise $4\times3$, mais ne divise ni $4$ ni $3$.`);
preuve("complex", "module", "Le module d’un produit", "Pour tous complexes $z$ et $z'$ : $|zz'|=|z|\\times|z'|$.", "Utilise $|z|^2=z\\overline z$.", R`
Pour tout complexe $w$, on a $|w|^2=w\,\overline w$.
Avec $w=zz'$ : $|zz'|^2=zz'\,\overline{zz'}$.
Or $\overline{zz'}=\overline z\,\overline{z'}$, donc $|zz'|^2=z\overline z\times z'\overline{z'}$.
C’est-à-dire $|zz'|^2=|z|^2\,|z'|^2=\big(|z|\,|z'|\big)^2$.
Un module est positif : on peut prendre la racine carrée et $|zz'|=|z|\,|z'|$.
? De même, $|z+z'|=|z|+|z'|$. :: C’est faux en général : on a seulement $|z+z'|\leqslant|z|+|z'|$.`);

/* ───────── Licence 1 et Sup ───────── */
preuve("limits", "unicite", "L’unicité de la limite", "Une suite réelle convergente a une seule limite.", "Par l’absurde, avec $\\varepsilon=\\dfrac{|\\ell-\\ell'|}3$.", R`
On suppose, par l’absurde, que $(u_n)$ converge vers $\ell$ et vers $\ell'$, avec $\ell\neq\ell'$.
On pose $\varepsilon=\dfrac{|\ell-\ell'|}3$, qui est strictement positif.
Il existe $N$ tel que $|u_n-\ell|\leqslant\varepsilon$ pour tout $n\geqslant N$, et $N'$ tel que $|u_n-\ell'|\leqslant\varepsilon$ pour tout $n\geqslant N'$.
On prend $n=\max(N,N')$ : d’après l’inégalité triangulaire, $|\ell-\ell'|\leqslant|\ell-u_n|+|u_n-\ell'|\leqslant2\varepsilon$.
Donc $|\ell-\ell'|\leqslant\dfrac23|\ell-\ell'|$, ce qui est impossible puisque $|\ell-\ell'|>0$.
Les deux limites sont donc égales.
? On prend $\varepsilon=0$ dans la définition : $u_n=\ell$ et $u_n=\ell'$. :: La définition ne concerne que les $\varepsilon$ strictement positifs.`);
preuve("limits", "bornee", "Une suite convergente est bornée", "Toute suite réelle convergente est bornée.", "Applique la définition avec $\\varepsilon=1$, puis traite à part les premiers termes.", R`
Soit $(u_n)$ une suite qui converge vers $\ell$. On applique la définition avec $\varepsilon=1$.
Il existe $N$ tel que, pour tout $n\geqslant N$ : $|u_n-\ell|\leqslant1$, donc $|u_n|\leqslant|\ell|+1$.
Il ne reste qu’un nombre fini de termes : $u_0,\dots,u_{N-1}$.
On pose $M=\max\left(|u_0|,\dots,|u_{N-1}|,|\ell|+1\right)$.
Alors $|u_n|\leqslant M$ pour tout entier $n$ : la suite est bornée.
? Réciproquement, une suite bornée converge. :: C’est faux : $u_n=(-1)^n$ est bornée et diverge.`);
preuve("derivative", "rolle", "Le théorème de Rolle", "Si $f$ est continue sur $[a\\,;b]$, dérivable sur $]a\\,;b[$ et si $f(a)=f(b)$, il existe $c\\in\\,]a\\,;b[$ tel que $f'(c)=0$.", "Une fonction continue sur un segment atteint son maximum et son minimum.", R`
$f$ est continue sur le segment $[a\,;b]$ : elle y atteint un maximum $M$ et un minimum $m$.
Si $M=m$, $f$ est constante et $f'(c)=0$ pour tout $c\in\,]a\,;b[$ : c’est terminé.
Sinon, l’un des deux nombres $M$ et $m$ est différent de $f(a)=f(b)$ : disons $M$, l’autre cas étant analogue.
Le maximum $M$ est alors atteint en un point $c$ qui n’est ni $a$ ni $b$ : $c\in\,]a\,;b[$.
En ce point intérieur, $f$ est dérivable et admet un extremum : $f'(c)=0$.
? Comme $f(a)=f(b)$, on a $f'(a)=f'(b)=0$. :: $f$ n’est même pas supposée dérivable en $a$ et en $b$.`);
preuve("derivative", "accroissements", "Le théorème des accroissements finis", "Si $f$ est continue sur $[a\\,;b]$ et dérivable sur $]a\\,;b[$, il existe $c\\in\\,]a\\,;b[$ tel que $f(b)-f(a)=f'(c)(b-a)$.", "Retranche à $f$ la corde, puis applique Rolle.", R`
On pose $\tau=\dfrac{f(b)-f(a)}{b-a}$ et $g(x)=f(x)-\tau(x-a)$.
$g$ est continue sur $[a\,;b]$ et dérivable sur $]a\,;b[$, comme $f$.
= On calcule $g(a)=f(a)$ et $g(b)=f(b)-\big(f(b)-f(a)\big)=f(a)$, donc $g(a)=g(b)$.
D’après le théorème de Rolle, il existe $c\in\,]a\,;b[$ tel que $g'(c)=0$.
Or $g'(x)=f'(x)-\tau$, donc $f'(c)=\tau$.
C’est-à-dire $f(b)-f(a)=f'(c)(b-a)$.
? On applique directement le théorème de Rolle à $f$. :: Il faudrait $f(a)=f(b)$, ce qui n’est pas supposé.`);
preuve("l1-sets", "injective", "Si g ∘ f est injective, f l’est aussi", "Soit $f:E\\to F$ et $g:F\\to G$. Si $g\\circ f$ est injective, alors $f$ est injective.", "Pars de $f(x)=f(x')$ et applique $g$.", R`
Soit $x$ et $x'$ deux éléments de $E$ tels que $f(x)=f(x')$.
On applique $g$ aux deux membres : $g\big(f(x)\big)=g\big(f(x')\big)$.
C’est-à-dire $(g\circ f)(x)=(g\circ f)(x')$.
Comme $g\circ f$ est injective, on en déduit $x=x'$.
Donc $f(x)=f(x')$ entraîne $x=x'$ : $f$ est injective.
? On en déduit aussi que $g$ est injective. :: C’est faux : $g$ peut confondre deux éléments qui ne sont pas dans l’image de $f$.`);
preuve("linear-maps", "noyau", "Injectivité et noyau", "Soit $f:E\\to F$ linéaire. $f$ est injective si et seulement si $\\operatorname{Ker}f=\\{0\\}$.", "Utilise $f(x)-f(y)=f(x-y)$.", R`
Sens direct : on suppose $f$ injective et on prend $x\in\operatorname{Ker}f$, donc $f(x)=0$.
Comme $f$ est linéaire, $f(0)=0$ : ainsi $f(x)=f(0)$, et l’injectivité donne $x=0$. Donc $\operatorname{Ker}f=\{0\}$.
Réciproque : on suppose maintenant $\operatorname{Ker}f=\{0\}$ et on prend $x,y$ tels que $f(x)=f(y)$.
Par linéarité, $f(x-y)=f(x)-f(y)=0$, donc $x-y\in\operatorname{Ker}f$.
Comme $\operatorname{Ker}f=\{0\}$, on obtient $x-y=0$, donc $x=y$ : $f$ est injective.
? Si $\operatorname{Ker}f=\{0\}$, alors $f$ est surjective. :: C’est vrai seulement si $E$ et $F$ ont la même dimension finie.`);
preuve("linear-maps", "rang", "Le théorème du rang", "Soit $f:E\\to F$ linéaire, avec $E$ de dimension finie $n$. Alors $n=\\dim\\operatorname{Ker}f+\\operatorname{rg}f$.", "Complète une base du noyau en une base de $E$.", R`
On prend une base $(e_1,\dots,e_p)$ de $\operatorname{Ker}f$ et on la complète en une base $(e_1,\dots,e_n)$ de $E$.
$\operatorname{Im}f$ est engendrée par $f(e_1),\dots,f(e_n)$ ; les $p$ premiers sont nuls, donc $f(e_{p+1}),\dots,f(e_n)$ engendrent $\operatorname{Im}f$.
Montrons que cette famille est libre : on suppose $\lambda_{p+1}f(e_{p+1})+\dots+\lambda_nf(e_n)=0$.
Par linéarité, $\lambda_{p+1}e_{p+1}+\dots+\lambda_ne_n$ est dans $\operatorname{Ker}f$ : c’est une combinaison de $e_1,\dots,e_p$.
Comme $(e_1,\dots,e_n)$ est libre, tous les $\lambda_i$ sont nuls.
$f(e_{p+1}),\dots,f(e_n)$ est donc une base de $\operatorname{Im}f$ : $\operatorname{rg}f=n-p$, d’où $n=\dim\operatorname{Ker}f+\operatorname{rg}f$.
? $E$ est la somme directe de $\operatorname{Ker}f$ et de $\operatorname{Im}f$. :: $\operatorname{Im}f$ est dans $F$, et même si $E=F$, c’est faux en général.`);
preuve("eigenvalues", "libre", "Des vecteurs propres de valeurs propres distinctes sont libres", "Si $v_1$ et $v_2$ sont des vecteurs propres de $A$ associés à $\\lambda_1\\neq\\lambda_2$, la famille $(v_1,v_2)$ est libre.", "Applique $A$ à une combinaison nulle, puis élimine.", R`
Soit $\alpha$ et $\beta$ tels que $\alpha v_1+\beta v_2=0$.
On applique $A$ : $\alpha\lambda_1v_1+\beta\lambda_2v_2=0$.
On soustrait $\lambda_2$ fois la première égalité : $\alpha(\lambda_1-\lambda_2)v_1=0$.
Or $\lambda_1-\lambda_2\neq0$ et $v_1\neq0$, donc $\alpha=0$.
Il reste $\beta v_2=0$ avec $v_2\neq0$, donc $\beta=0$ : la famille est libre.
? $v_1$ et $v_2$ sont orthogonaux, donc libres. :: Des vecteurs propres ne sont orthogonaux que dans des cas particuliers, comme les matrices symétriques.`);
preuve("euclidean", "cauchy-schwarz", "L’inégalité de Cauchy-Schwarz", "Pour tous $x$ et $y$ : $|\\langle x,y\\rangle|\\leqslant\\|x\\|\\,\\|y\\|$.", "Étudie le trinôme $t\\mapsto\\|x+ty\\|^2$.", R`
Si $y=0$, les deux membres sont nuls. On suppose donc $y\neq0$.
Pour tout réel $t$, on pose $P(t)=\|x+ty\|^2$, qui est toujours positif ou nul.
On développe : $P(t)=\|y\|^2t^2+2\langle x,y\rangle t+\|x\|^2$, un trinôme du second degré car $\|y\|^2\neq0$.
Un trinôme qui ne change pas de signe a un discriminant négatif ou nul : $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2\leqslant0$.
Donc $\langle x,y\rangle^2\leqslant\|x\|^2\,\|y\|^2$.
On prend la racine carrée : $|\langle x,y\rangle|\leqslant\|x\|\,\|y\|$.
? Comme $P(t)\geqslant0$, son discriminant est positif. :: C’est l’inverse : avec $\Delta>0$, le trinôme prendrait des valeurs négatives entre ses racines.`);
preuve("polynomials", "racine", "Racine et factorisation", "Soit $P$ un polynôme et $a$ un scalaire. $P(a)=0$ si et seulement si $X-a$ divise $P$.", "Fais la division euclidienne de $P$ par $X-a$.", R`
On effectue la division euclidienne de $P$ par $X-a$ : $P=(X-a)\,Q+R$ avec $\deg R<1$.
Donc $R$ est une constante $r$.
On évalue en $a$ : $P(a)=(a-a)\,Q(a)+r=r$.
Ainsi $P=(X-a)\,Q+P(a)$.
Donc $P(a)=0$ équivaut à $P=(X-a)\,Q$, c’est-à-dire à $X-a$ divise $P$.
? Le reste $R$ est nul, car $X-a$ est de degré $1$. :: Le degré de $X-a$ dit seulement que $R$ est constant.`);
preuve("compactness", "image", "L’image continue d’un compact est compacte", "Si $K$ est compact et si $f:K\\to\\mathbb R$ est continue, alors $f(K)$ est compact.", "Pars d’une suite de $f(K)$ et remonte dans $K$.", R`
Soit $(y_n)$ une suite d’éléments de $f(K)$. Pour chaque $n$, il existe $x_n\in K$ tel que $y_n=f(x_n)$.
Comme $K$ est compact, $(x_n)$ a une sous-suite $\left(x_{\varphi(n)}\right)$ qui converge vers un point $x\in K$.
$f$ est continue en $x$, donc $y_{\varphi(n)}=f\left(x_{\varphi(n)}\right)$ converge vers $f(x)$.
= Or $f(x)\in f(K)$.
Toute suite de $f(K)$ a donc une sous-suite convergente dans $f(K)$ : $f(K)$ est compact.
? Comme $f$ est continue, elle est lipschitzienne, donc $f(K)$ est borné. :: Une fonction continue n’est pas toujours lipschitzienne : $\sqrt x$ sur $[0\,;1]$.`);
preuve("series", "terme-general", "Le terme général d’une série convergente", "Si la série $\\sum u_n$ converge, alors $u_n\\to0$.", "Écris $u_n$ comme différence de deux sommes partielles.", R`
On note $S_n=u_0+u_1+\dots+u_n$ les sommes partielles : par hypothèse, $S_n\to S$, un réel.
Pour $n\geqslant1$, $u_n=S_n-S_{n-1}$.
= Or $S_{n-1}$ tend aussi vers $S$ : c’est la même suite, décalée d’un rang.
Donc $u_n\to S-S=0$.
? Réciproquement, si $u_n\to0$, la série converge. :: C’est faux : $\dfrac1n\to0$ et $\sum\dfrac1n$ diverge.`);
preuve("series", "harmonique", "La série harmonique diverge", "La série $\\displaystyle\\sum\\dfrac1n$ diverge.", "Compare $H_{2n}$ et $H_n$.", R`
On note $H_n=1+\dfrac12+\dots+\dfrac1n$ et on suppose, par l’absurde, que $(H_n)$ converge vers un réel $\ell$.
Alors $H_{2n}$ converge aussi vers $\ell$, donc $H_{2n}-H_n\to0$.
= Or $H_{2n}-H_n=\dfrac1{n+1}+\dfrac1{n+2}+\dots+\dfrac1{2n}$ : c’est une somme de $n$ termes, tous supérieurs ou égaux à $\dfrac1{2n}$.
Donc $H_{2n}-H_n\geqslant n\times\dfrac1{2n}=\dfrac12$ pour tout $n\geqslant1$.
Une suite minorée par $\dfrac12$ ne peut pas tendre vers $0$ : contradiction. La série diverge.
? Comme $\dfrac1n\to0$, la série converge. :: Cette condition est nécessaire, mais pas suffisante.`);
preuve("prob-finite-rv", "markov", "L’inégalité de Markov", "Si $X\\geqslant0$ et $a>0$, alors $P(X\\geqslant a)\\leqslant\\dfrac{E(X)}a$.", "Dans la somme qui définit $E(X)$, garde seulement les valeurs supérieures à $a$.", R`
Par définition, $E(X)=\displaystyle\sum_xx\,P(X=x)$, où tous les $x$ sont positifs ou nuls.
On ne garde que les valeurs $x\geqslant a$ : on retire des termes positifs, donc $E(X)\geqslant\displaystyle\sum_{x\geqslant a}x\,P(X=x)$.
Dans cette somme, chaque $x$ est au moins égal à $a$ : $\displaystyle\sum_{x\geqslant a}x\,P(X=x)\geqslant a\sum_{x\geqslant a}P(X=x)$.
Or $\displaystyle\sum_{x\geqslant a}P(X=x)=P(X\geqslant a)$, donc $E(X)\geqslant a\,P(X\geqslant a)$.
On divise par $a>0$ : $P(X\geqslant a)\leqslant\dfrac{E(X)}a$.
? L’inégalité est vraie aussi si $X$ prend des valeurs négatives. :: Non : on a retiré des termes en les supposant positifs.`);

/* ───────── Spé ───────── */
preuve("spe-function-series", "continuite", "Une limite uniforme de fonctions continues est continue", "Si les $f_n$ sont continues sur $I$ et convergent uniformément vers $f$ sur $I$, alors $f$ est continue sur $I$.", "Découpe $|f(x)-f(a)|$ en trois morceaux.", R`
Soit $a\in I$ et $\varepsilon>0$. Par convergence uniforme, il existe $N$ tel que $|f_N(x)-f(x)|\leqslant\dfrac\varepsilon3$ pour tout $x\in I$.
Ce $N$ étant fixé, $f_N$ est continue en $a$ : il existe $\delta>0$ tel que $|x-a|\leqslant\delta$ entraîne $|f_N(x)-f_N(a)|\leqslant\dfrac\varepsilon3$.
Pour $x\in I$ avec $|x-a|\leqslant\delta$, on écrit $|f(x)-f(a)|\leqslant|f(x)-f_N(x)|+|f_N(x)-f_N(a)|+|f_N(a)-f(a)|$.
Chacun des trois termes est inférieur ou égal à $\dfrac\varepsilon3$, donc $|f(x)-f(a)|\leqslant\varepsilon$.
$f$ est continue en $a$, et cela pour tout $a\in I$.
? Il suffit que la convergence soit simple. :: C’est faux : $x^n$ sur $[0\,;1]$ converge simplement vers une fonction discontinue en $1$.`);
preuve("spe-symmetric", "orthogonaux", "Les sous-espaces propres d’une matrice symétrique sont orthogonaux", "Soit $S$ symétrique réelle, $Sx=\\lambda x$ et $Sy=\\mu y$ avec $\\lambda\\neq\\mu$. Alors $\\langle x,y\\rangle=0$.", "Calcule $\\langle Sx,y\\rangle$ de deux façons.", R`
Comme $S$ est symétrique, $\langle Sx,y\rangle=\langle x,Sy\rangle$.
D’un côté, $\langle Sx,y\rangle=\langle\lambda x,y\rangle=\lambda\langle x,y\rangle$.
= De l’autre, $\langle x,Sy\rangle=\langle x,\mu y\rangle=\mu\langle x,y\rangle$.
Donc $\lambda\langle x,y\rangle=\mu\langle x,y\rangle$, c’est-à-dire $(\lambda-\mu)\langle x,y\rangle=0$.
Comme $\lambda\neq\mu$, on conclut $\langle x,y\rangle=0$.
? C’est vrai pour toute matrice diagonalisable. :: Non : sans symétrie, des vecteurs propres peuvent former un angle quelconque.`);
preuve("spe-groups", "ordre", "Dans un groupe abélien fini, x puissance card G vaut e", "Soit $G$ un groupe abélien fini à $n$ éléments. Pour tout $x\\in G$ : $x^n=e$.", "Multiplie entre eux tous les éléments de $G$, puis tous les $xg$.", R`
On note $\pi$ le produit de tous les éléments de $G$, dans un ordre quelconque puisque $G$ est abélien.
L’application $g\mapsto xg$ est une bijection de $G$ dans $G$, d’inverse $g\mapsto x^{-1}g$.
Le produit de tous les $xg$, pour $g\in G$, est donc aussi égal à $\pi$.
= Comme $G$ est abélien, ce produit vaut aussi $x^n\,\pi$ : il y a $n$ facteurs $x$.
On obtient $x^n\,\pi=\pi$, et on simplifie par $\pi$ : $x^n=e$.
? L’ordre de $x$ est donc égal à $n$. :: Non : l’ordre de $x$ divise $n$, sans lui être toujours égal.`);
preuve("spe-integrals", "gamma", "La fonction Gamma et la factorielle", "Pour $x>0$ : $\\Gamma(x+1)=x\\,\\Gamma(x)$, donc $\\Gamma(n+1)=n!$.", "Intègre $t^xe^{-t}$ par parties.", R`
Pour $x>0$, $\Gamma(x+1)=\displaystyle\int_0^{+\infty}t^x\,e^{-t}\,dt$.
On intègre par parties en dérivant $t^x$ et en prenant pour primitive de $e^{-t}$ la fonction $-e^{-t}$.
Le crochet $\Big[-t^xe^{-t}\Big]_0^{+\infty}$ est nul : $t^xe^{-t}\to0$ en $+\infty$ par croissances comparées, et en $0$ car $x>0$.
Il reste $\Gamma(x+1)=x\displaystyle\int_0^{+\infty}t^{x-1}e^{-t}\,dt=x\,\Gamma(x)$.
Comme $\Gamma(1)=\displaystyle\int_0^{+\infty}e^{-t}\,dt=1$, une récurrence donne $\Gamma(n+1)=n!$.
? Le crochet vaut $x$, d’où le facteur $x$. :: Le facteur $x$ vient de la dérivée de $t^x$, qui est $x\,t^{x-1}$.`);
preuve("prob-discrete-rv", "memoire", "La loi géométrique n’a pas de mémoire", "Si $X$ suit la loi géométrique de paramètre $p$ : $P_{X>k}(X>k+\\ell)=P(X>\\ell)$.", "Commence par calculer $P(X>k)$.", R`
L’événement $\{X>k\}$ signifie que les $k$ premières épreuves sont des échecs : $P(X>k)=(1-p)^k$.
= Par définition, $P_{X>k}(X>k+\ell)=\dfrac{P\big(\{X>k+\ell\}\cap\{X>k\}\big)}{P(X>k)}$.
Or $\{X>k+\ell\}$ est inclus dans $\{X>k\}$ : l’intersection est $\{X>k+\ell\}$.
On obtient $\dfrac{(1-p)^{k+\ell}}{(1-p)^k}=(1-p)^\ell$.
C’est exactement $P(X>\ell)$ : avoir déjà attendu ne change rien.
? Après $k$ échecs, le succès devient plus probable. :: C’est l’erreur du joueur : les épreuves sont indépendantes.`);
preuve("prob-density", "exponentielle", "L’espérance de la loi exponentielle", "Si $X$ suit la loi exponentielle de paramètre $\\lambda>0$ : $E(X)=\\dfrac1\\lambda$.", "Intègre par parties sur $[0\\,;A]$, puis fais tendre $A$ vers $+\\infty$.", R`
Par définition, $E(X)=\displaystyle\int_0^{+\infty}x\,\lambda e^{-\lambda x}\,dx$, limite de l’intégrale sur $[0\,;A]$ quand $A\to+\infty$.
Sur $[0\,;A]$, on intègre par parties en dérivant $x$ : $\displaystyle\int_0^Ax\,\lambda e^{-\lambda x}\,dx=\Big[-xe^{-\lambda x}\Big]_0^A+\int_0^Ae^{-\lambda x}\,dx$.
Le calcul donne $-A\,e^{-\lambda A}+\dfrac{1-e^{-\lambda A}}\lambda$.
Quand $A\to+\infty$, $e^{-\lambda A}\to0$ et $A\,e^{-\lambda A}\to0$ par croissances comparées.
La limite vaut $\dfrac1\lambda$ : $E(X)=\dfrac1\lambda$.
? Comme $x\to+\infty$, l’intégrale diverge. :: L’exponentielle l’emporte sur $x$ : l’intégrale converge.`);

if (typeof module !== "undefined" && module.exports) module.exports = root.MathEvoPreuvesData;
})(typeof globalThis !== "undefined" ? globalThis : this);
