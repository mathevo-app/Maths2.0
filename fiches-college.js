/* Fiches de révision de 3ème et de Seconde. Une ligne : Nom :: formule :: condition ou précision (voir fiches.js). */
(function (root) {
"use strict";
const { fiche } = root.MathEvoFichesData || require("./fiches.js"), R = String.raw;

/* ───────── 3ème : nombres et calculs ───────── */
fiche("b3-arithmetique", R`
Division euclidienne :: a=b\times q+r :: avec $0\leqslant r<b$ ; $q$ est le quotient, $r$ le reste
Diviseur, multiple :: $b$ divise $a$ quand le reste est $0$ : $a=b\times q$ :: on dit aussi que $a$ est un multiple de $b$
Divisible par 2, 5, 10 :: « le dernier chiffre est pair ; il vaut $0$ ou $5$ ; il vaut $0$ »
Divisible par 3 ou 9 :: « la somme des chiffres est divisible par $3$ ; par $9$ »
Nombre premier :: « il a exactement deux diviseurs : $1$ et lui-même » :: $2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\dots$ ; $1$ n’est pas premier
Tester si n est premier :: on essaie seulement les nombres premiers $p$ tels que $p^2\leqslant n$
Décomposition en facteurs premiers :: 84=2^2\times3\times7 :: une seule écriture possible, à l’ordre près
Rendre une fraction irréductible :: \dfrac{84}{126}=\dfrac{2^2\times3\times7}{2\times3^2\times7}=\dfrac23 :: on simplifie par tous les facteurs communs
Partager en lots identiques :: « le plus grand nombre de lots est le plus grand diviseur commun »
Se retrouver au même moment :: « c’est au bout du plus petit multiple commun »`);
fiche("b3-calcul", R`
Additionner deux relatifs de même signe :: « on additionne les distances à zéro, on garde le signe »
Additionner deux relatifs de signes contraires :: « on soustrait les distances à zéro, on garde le signe du plus éloigné de zéro »
Soustraire un nombre :: a-(-b)=a+b :: soustraire, c’est ajouter l’opposé
Signe d’un produit ou d’un quotient :: « deux signes identiques donnent $+$, deux signes différents donnent $-$ »
Priorités :: « parenthèses, puis puissances, puis $\times$ et $\div$, puis $+$ et $-$ » :: à égalité, de gauche à droite
Somme de fractions :: \dfrac ad+\dfrac cd=\dfrac{a+c}d :: on commence par le même dénominateur
Produit de fractions :: \dfrac ab\times\dfrac cd=\dfrac{a\times c}{b\times d}
Diviser par une fraction :: \dfrac ab\div\dfrac cd=\dfrac ab\times\dfrac dc :: on multiplie par l’inverse
Fraction d’une quantité :: \dfrac ab\text{ de }x=\dfrac ab\times x`);
fiche("b3-puissances", R`
Puissance :: a^n=\underbrace{a\times a\times\dots\times a}_{n\text{ facteurs}} :: $a^1=a$ et $a^0=1$ si $a\neq0$
Exposant négatif :: a^{-n}=\dfrac1{a^n} :: $a\neq0$ ; ce n’est pas un nombre négatif
Produit :: a^m\times a^n=a^{m+n}
Quotient :: \dfrac{a^m}{a^n}=a^{m-n} :: $a\neq0$
Puissance d’une puissance :: \left(a^m\right)^n=a^{m\times n}
Même exposant :: (a\times b)^n=a^n\times b^n
Puissances de dix :: 10^3=1\,000\qquad10^{-3}=0{,}001
Notation scientifique :: a\times10^n :: avec $1\leqslant a<10$ et $n$ entier relatif
Préfixes :: « giga $10^9$, méga $10^6$, kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$ »
Racine carrée :: \left(\sqrt a\right)^2=a\qquad\sqrt{a^2}=a :: $a\geqslant0$ ; $\sqrt a$ est toujours positive
Carrés parfaits :: 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,\ 100,\ 121,\ 144`);
fiche("b3-litteral", R`
Réduire :: 3x+5x=8x\qquad3x\times5x=15x^2
Développer :: k(a+b)=ka+kb
Double distributivité :: (a+b)(c+d)=ac+ad+bc+bd
Enlever des parenthèses :: -(a-b)=-a+b :: un signe $-$ devant change tous les signes
Factoriser :: ka+kb=k(a+b)
Différence de deux carrés :: a^2-b^2=(a-b)(a+b)
Carré d’une somme :: (a+b)^2=a^2+2ab+b^2 :: on le retrouve par double distributivité
Écrire un nombre pair, impair :: 2n\qquad2n+1 :: $n$ entier ; un multiple de $3$ s’écrit $3n$
Prouver une égalité :: « on transforme un membre jusqu’à obtenir l’autre »
Réfuter une égalité :: « un seul contre-exemple suffit »`);
fiche("b3-equations", R`
Solution d’une équation :: « nombre qui rend l’égalité vraie quand il remplace $x$ »
Règle d’or :: « on fait la même opération des deux côtés » :: ajouter, soustraire, multiplier ou diviser par un nombre non nul
Équation du premier degré :: ax+b=c\iff x=\dfrac{c-b}a :: $a\neq0$
Produit nul :: A\times B=0\iff A=0\ \text{ou}\ B=0
Équation x² = a, a positif :: x=\sqrt a\ \text{ou}\ x=-\sqrt a :: $a>0$ ; une seule solution, $0$, si $a=0$
Équation x² = a, a négatif :: « aucune solution : un carré est toujours positif ou nul »
Mettre en équation :: « choisir l’inconnue, traduire l’énoncé, résoudre, vérifier, répondre par une phrase »`);

/* ───────── 3ème : fonctions et données ───────── */
fiche("b3-fonctions", R`
Notation :: f:x\mapsto f(x) :: $f(x)$ se lit « $f$ de $x$ »
Image de a :: « c’est $f(a)$ : on remplace $x$ par $a$ » :: un nombre a une seule image
Antécédents de b :: « ce sont les solutions de $f(x)=b$ » :: il peut y en avoir plusieurs, ou aucun
Courbe :: « elle est formée des points de coordonnées $(x\,;f(x))$ »
Lire une image :: « de l’axe des abscisses à la courbe, puis à l’axe des ordonnées »
Lire des antécédents :: « le chemin inverse, en prenant toutes les intersections avec la courbe »
Formule de tableur :: « elle commence par $=$ et désigne des cellules, comme $=3*\mathrm{A2}-5$ »`);
fiche("b3-affines", R`
Fonction linéaire :: f(x)=ax :: sa droite passe par l’origine ; elle traduit une proportionnalité
Fonction affine :: f(x)=ax+b
Ordonnée à l’origine :: b=f(0) :: la droite coupe l’axe des ordonnées en $(0\,;b)$
Coefficient directeur :: a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1} :: de combien on monte quand on avance de $1$
Sens de la droite :: « elle monte si $a>0$, descend si $a<0$, est horizontale si $a=0$ »
Retrouver b :: b=f(x_1)-a\,x_1
Droites parallèles :: « même coefficient directeur »`);
fiche("b3-proportion", R`
Quatrième proportionnelle :: \dfrac ab=\dfrac cx\ \text{donne}\ x=\dfrac{b\times c}a
Prendre t % de x :: \dfrac t{100}\times x
Augmenter de t % :: x\times\left(1+\dfrac t{100}\right)
Diminuer de t % :: x\times\left(1-\dfrac t{100}\right)
Vitesse moyenne :: v=\dfrac dt\qquad d=v\times t\qquad t=\dfrac dv :: attention aux unités : $15$ min $=0{,}25$ h
Conversion de vitesses :: 1\ \text{m/s}=3{,}6\ \text{km/h}
Échelle :: \dfrac{\text{distance sur le plan}}{\text{distance réelle}} :: dans la même unité
Agrandissement de rapport k :: « longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$ » :: c’est une réduction si $0<k<1$`);
fiche("b3-statistiques", R`
Moyenne :: \dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}
Moyenne pondérée :: \dfrac{n_1x_1+n_2x_2+\dots+n_kx_k}{n_1+n_2+\dots+n_k} :: $n_i$ est l’effectif, ou le coefficient, de $x_i$
Médiane :: « elle partage la série rangée en deux moitiés de même effectif » :: effectif pair : moyenne des deux valeurs du milieu
Étendue :: \text{plus grande valeur}-\text{plus petite valeur}
Fréquence :: \dfrac{\text{effectif}}{\text{effectif total}} :: entre $0$ et $1$, ou en pourcentage
Diagramme circulaire :: \text{angle}=\text{fréquence}\times360^\circ`);
fiche("b3-probabilites", R`
Probabilité d’un événement :: P(A)=\dfrac{\text{nombre d’issues favorables}}{\text{nombre d’issues possibles}} :: quand toutes les issues ont la même chance
Encadrement :: 0\leqslant P(A)\leqslant1 :: $0$ : impossible ; $1$ : certain
Événement contraire :: P(\overline A)=1-P(A) :: utile pour « au moins un »
Toutes les issues :: « la somme de leurs probabilités vaut $1$ »
Événements incompatibles :: P(A\ \text{ou}\ B)=P(A)+P(B)
Arbre à deux épreuves :: « on multiplie le long d’un chemin, on additionne les chemins »
Fréquence et hasard :: « sur un grand nombre d’essais, la fréquence se rapproche de la probabilité »`);

/* ───────── 3ème : géométrie ───────── */
fiche("b3-pythagore", R`
Théorème de Pythagore :: BC^2=AB^2+AC^2 :: triangle $ABC$ rectangle en $A$ ; $[BC]$ est l’hypoténuse
Calculer l’hypoténuse :: BC=\sqrt{AB^2+AC^2}
Calculer un côté de l’angle droit :: AB=\sqrt{BC^2-AC^2}
Réciproque :: « si $BC^2=AB^2+AC^2$, alors $ABC$ est rectangle en $A$ »
Contraposée :: « si $BC^2\neq AB^2+AC^2$ et si $[BC]$ est le plus grand côté, alors $ABC$ n’est pas rectangle »
Triangles à connaître :: (3\,;4\,;5)\quad(5\,;12\,;13)\quad(8\,;15\,;17) :: et leurs multiples, comme $(6\,;8\,;10)$`);
fiche("b3-thales", R`
Théorème de Thalès :: \dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC} :: $(MN)\parallel(BC)$, $M$ sur $(AB)$ et $N$ sur $(AC)$
Calculer une longueur :: MN=\dfrac{AM\times BC}{AB} :: produit en croix
Réciproque :: « si $\dfrac{AM}{AB}=\dfrac{AN}{AC}$, alors $(MN)\parallel(BC)$ » :: $A,M,B$ et $A,N,C$ sont alignés dans le même ordre
Contraposée :: « si les deux quotients sont différents, les droites ne sont pas parallèles »
Configuration papillon :: « mêmes égalités, avec $A$ entre les deux parallèles »
Triangles semblables :: « angles égaux deux à deux et côtés proportionnels » :: deux angles égaux suffisent`);
fiche("b3-trigo", R`
Cosinus :: \cos\widehat B=\dfrac{\text{côté adjacent}}{\text{hypoténuse}} :: triangle rectangle ; CAH
Sinus :: \sin\widehat B=\dfrac{\text{côté opposé}}{\text{hypoténuse}} :: SOH
Tangente :: \tan\widehat B=\dfrac{\text{côté opposé}}{\text{côté adjacent}} :: TOA
Calculer une longueur :: \text{adjacent}=\text{hypoténuse}\times\cos\widehat B
Calculer un angle :: « touches $\arccos$, $\arcsin$ ou $\arctan$ de la calculatrice, en degrés »
Encadrement :: 0<\cos\widehat B<1\qquad0<\sin\widehat B<1 :: pour un angle aigu
Vérifier :: « l’hypoténuse doit rester le plus grand côté »`);
fiche("b3-transformations", R`
Symétrie axiale :: « l’axe est la médiatrice de $[MM']$ » :: la figure est retournée
Symétrie centrale :: « le centre est le milieu de $[MM']$ » :: demi-tour
Translation de A vers B :: « $ABM'M$ est un parallélogramme » :: glissement
Rotation :: OM'=OM\qquad\widehat{MOM'}=\alpha :: centre $O$, angle $\alpha$ et sens
Homothétie :: OM'=k\times OM :: centre $O$, rapport $k>0$ : du même côté que $M$ ; si $k<0$, de l’autre côté et $OM'=-k\times OM$
Ce qui est conservé :: « symétries, translations et rotations gardent longueurs, angles et aires »
Effet d’une homothétie :: « angles conservés, longueurs multipliées par $k$, aires par $k^2$ » :: pour $k>0$`);
fiche("b3-espace", R`
Cercle et disque :: \text{périmètre}=2\pi r\qquad\text{aire}=\pi r^2
Prisme, cylindre :: V=\text{aire de la base}\times h :: cylindre : $\pi r^2h$
Pyramide, cône :: V=\dfrac13\times\text{aire de la base}\times h :: cône : $\dfrac13\pi r^2h$
Boule :: V=\dfrac43\pi r^3
Sphère :: \text{aire}=4\pi r^2
Contenances :: 1\ \text{dm}^3=1\ \text{L}\qquad1\ \text{m}^3=1\,000\ \text{L}
Section d’une sphère :: « un cercle ; son rayon $r'$ vérifie $r'^2=r^2-d^2$ » :: $d$ est la distance du centre au plan
Section parallèle à la base :: « pour une pyramide ou un cône, c’est une réduction de la base »
Se repérer sur la Terre :: « latitude : nord ou sud de l’équateur ; longitude : est ou ouest de Greenwich »`);
fiche("b3-algorithmique", R`
Variable :: « une boîte qui a un nom et contient une valeur ; la nouvelle valeur efface l’ancienne »
Boucle :: « « répéter $n$ fois » exécute $n$ fois le bloc qu’elle entoure »
Condition :: « « si… alors… sinon… » choisit un seul des deux blocs »
Tracer un polygone régulier :: \text{tourner de }\dfrac{360^\circ}n :: $n$ côtés de même longueur
Programme de calcul :: « on note $x$ le nombre de départ et on écrit l’expression obtenue »
Tester un programme :: « on suit la valeur de chaque variable, ligne après ligne, dans un tableau »`);

/* ───────── Seconde ───────── */
fiche("sec-numbers", R`
Ensembles de nombres :: \mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R
Rationnel, décimal :: \dfrac ab\qquad\dfrac a{10^n} :: $a$ entier, $b$ entier non nul ; $\dfrac13$ n’est pas décimal, $\sqrt2$ et $\pi$ ne sont pas rationnels
Intervalle fermé, ouvert :: a\leqslant x\leqslant b\iff x\in[a\,;b]\qquad a<x<b\iff x\in\,]a\,;b[
Intersection, réunion :: « $\cap$ : dans les deux à la fois ; $\cup$ : dans l’un ou l’autre »
Valeur absolue :: |x|=x\ \text{si}\ x\geqslant0\qquad|x|=-x\ \text{si}\ x<0
Distance entre deux nombres :: |a-b|
Intervalle centré :: |x-a|\leqslant r\iff x\in[a-r\,;a+r] :: $r\geqslant0$
Racine d’un carré :: \sqrt{a^2}=|a|
Encadrement décimal :: \dfrac k{10^n}\leqslant x<\dfrac{k+1}{10^n} :: encadrement à $10^{-n}$ près`);
fiche("sec-calcul", R`
Carré d’une somme :: (a+b)^2=a^2+2ab+b^2
Carré d’une différence :: (a-b)^2=a^2-2ab+b^2
Différence de deux carrés :: (a-b)(a+b)=a^2-b^2
Puissances :: a^na^m=a^{n+m}\qquad\dfrac{a^n}{a^m}=a^{n-m}\qquad\left(a^n\right)^m=a^{nm}
Racines carrées :: \sqrt{ab}=\sqrt a\,\sqrt b\qquad\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b} :: $a\geqslant0$, $b\geqslant0$ ($b>0$ pour le quotient)
Racine d’une somme :: \sqrt{a+b}\neq\sqrt a+\sqrt b :: dès que $a>0$ et $b>0$
Enlever une racine au dénominateur :: \dfrac1{\sqrt a}=\dfrac{\sqrt a}a :: $a>0$
Somme de quotients :: \dfrac ab+\dfrac cd=\dfrac{ad+bc}{bd}
Quotient de quotients :: \dfrac{\ \dfrac ab\ }{\dfrac cd}=\dfrac ab\times\dfrac dc`);
fiche("sec-equations", R`
Produit nul :: A\times B=0\iff A=0\ \text{ou}\ B=0
Quotient nul :: \dfrac AB=0\iff A=0\ \text{et}\ B\neq0
Multiplier une inégalité :: « par un nombre strictement négatif, le sens change »
Signe de ax + b :: « il s’annule en $-\dfrac ba$ ; à droite de cette valeur, il a le signe de $a$ » :: $a\neq0$
Signe d’un produit, d’un quotient :: « tableau de signes ; double barre là où le dénominateur s’annule »
Équation x² = k :: x=\sqrt k\ \text{ou}\ x=-\sqrt k :: $k>0$ ; aucune solution si $k<0$
Équation avec racine :: \sqrt x=a\iff x=a^2 :: $a\geqslant0$
Équation avec inverse :: \dfrac1x=a\iff x=\dfrac1a :: $a\neq0$
Système de deux équations :: « substitution, ou combinaison pour éliminer une inconnue »`);
fiche("sec-functions", R`
Fonction croissante :: a<b\implies f(a)\leqslant f(b) :: sur un intervalle ; décroissante : l’ordre est inversé
Fonction paire :: f(-x)=f(x) :: symétrie par rapport à l’axe des ordonnées
Fonction impaire :: f(-x)=-f(x) :: symétrie par rapport à l’origine
Fonction carré :: « décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$ ; paire »
Fonction inverse :: « décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$ ; impaire » :: définie pour $x\neq0$
Fonction racine carrée :: « croissante sur $[0\,;+\infty[$ »
Fonction cube :: « croissante sur $\mathbb R$ ; impaire »
Comparer x, x², x³ :: 0<x<1\implies x^3<x^2<x\qquad x>1\implies x<x^2<x^3
Résoudre f(x) = k :: « lire les abscisses des points d’intersection de la courbe et de la droite $y=k$ »
Résoudre f(x) > g(x) :: « lire où la courbe de $f$ est au-dessus de celle de $g$ »`);
fiche("sec-vectors", R`
Coordonnées d’un vecteur :: \overrightarrow{AB}\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}
Milieu de [AB] :: \left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\right)
Longueur :: AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2} :: repère orthonormé
Relation de Chasles :: \overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}
Parallélogramme ABCD :: \overrightarrow{AB}=\overrightarrow{DC}
Déterminant :: \det(\vec u,\vec v)=xy'-x'y :: $\vec u(x\,;y)$ et $\vec v(x'\,;y')$
Vecteurs colinéaires :: \det(\vec u,\vec v)=0 :: points alignés, droites parallèles
Équation cartésienne :: ax+by+c=0 :: vecteur directeur $(-b\,;a)$
Équation réduite :: y=mx+p\qquad m=\dfrac{y_B-y_A}{x_B-x_A} :: droite non verticale
Droites parallèles :: m=m'`);
fiche("sec-probability", R`
Moyenne pondérée :: \overline x=\dfrac{n_1x_1+n_2x_2+\dots+n_kx_k}{n_1+n_2+\dots+n_k}
Linéarité de la moyenne :: \overline{ax+b}=a\,\overline x+b
Écart type :: s=\sqrt{\dfrac1N\sum n_i\left(x_i-\overline x\right)^2} :: dispersion autour de la moyenne
Écart interquartile :: Q_3-Q_1 :: contient environ la moitié centrale des valeurs
Taux d’évolution :: t=\dfrac{V_{\text{arrivée}}-V_{\text{départ}}}{V_{\text{départ}}}
Coefficient multiplicateur :: CM=1+t :: évolutions successives : on multiplie les coefficients
Évolution réciproque :: \dfrac1{CM}
Réunion :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
Contraire :: P(\overline A)=1-P(A)
Fluctuation :: « sur $n$ essais, la fréquence observée est le plus souvent à moins de $\dfrac1{\sqrt n}$ de la probabilité »`);

if (typeof module !== "undefined" && module.exports) module.exports = root.MathEvoFichesData;
})(typeof globalThis !== "undefined" ? globalThis : this);
