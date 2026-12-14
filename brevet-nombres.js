/* 3ème (brevet) — Nombres et calculs : cours, flashcards, automatismes et exercices.
   Programme de cycle 4 applicable en 3ème en 2026-2027. Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;

/* Une notion de 3ème : le cours, puis sa chaîne (la première ligne est l'exercice type). */
window.MathEvoBrevet = (strand, course, rows) => {
  const kit = window.MathEvoContentKit;
  kit.course({ ...course, category: "Brevet", level: "3ème" });
  const topic = window.TOPICS.find(t => t.id === course.id);
  topic.strand = strand;
  topic.chapter = strand + " — " + course.title;
  kit.fill(course.id, rows);
};
const brevet = window.MathEvoBrevet;
const S = "Nombres et calculs";

/* ───────── Arithmétique ───────── */
brevet(S, {
  id: "b3-arithmetique", title: "Arithmétique et nombres premiers",
  summary: "Diviseurs, multiples, critères de divisibilité, nombres premiers et fractions irréductibles.",
  defs: [
    ["Division euclidienne", R`Diviser l'entier $a$ par l'entier non nul $b$, c'est écrire $a=b\times q+r$ avec $q$ et $r$ entiers et $0\le r<b$. $q$ est le quotient, $r$ le reste.`],
    ["Diviseur et multiple", R`Pour deux entiers positifs, $b$ divise $a$ lorsque le reste de la division de $a$ par $b$ est nul : $a=b\times q$. On dit aussi que $a$ est un multiple de $b$.`],
    ["Nombre premier", R`Un entier qui a exactement deux diviseurs positifs : $1$ et lui-même. Les premiers sont $2,3,5,7,11,13,17,19,23,29,\dots$`],
    ["Fraction irréductible", R`Une fraction dont le numérateur et le dénominateur n'ont pas d'autre diviseur commun que $1$.`]
  ],
  props: [
    R`Un nombre est divisible par $2$ s'il se termine par $0,2,4,6,8$ ; par $5$ s'il se termine par $0$ ou $5$ ; par $10$ s'il se termine par $0$.`,
    R`Un nombre est divisible par $3$ (resp. $9$) si la somme de ses chiffres est divisible par $3$ (resp. $9$).`,
    R`$1$ n'est pas premier : il n'a qu'un seul diviseur. $2$ est le seul nombre premier pair.`,
    R`Tout entier supérieur ou égal à $2$ se décompose en un produit de nombres premiers, de façon unique à l'ordre près.`
  ],
  theorems: [
    ["Décomposition en facteurs premiers", R`Tout entier $n\ge2$ est premier ou s'écrit comme un produit de nombres premiers. Cette écriture est unique à l'ordre des facteurs près (unicité admise).`, [
      ["Cas simple", R`Si $n$ est premier, il n'y a rien à faire.`],
      ["Sinon", R`$n$ a un diviseur $d$ avec $1<d<n$ : on écrit $n=d\times q$, avec $d$ et $q$ strictement plus petits que $n$.`],
      ["On recommence", R`On applique le même raisonnement à $d$ et à $q$. Les facteurs diminuent à chaque étape, donc le procédé s'arrête, et il ne s'arrête que sur des nombres premiers.`]]],
    ["Diviseur d'une somme", R`Si $d$ divise $a$ et $b$, alors $d$ divise $a+b$, et $a-b$ lorsque $a\ge b$.`, [
      ["Traduction", R`Dire que $d$ divise $a$ et $b$, c'est écrire $a=d\times k$ et $b=d\times k'$ avec $k$ et $k'$ entiers.`],
      ["Factorisation", R`Alors $a+b=d\times k+d\times k'=d\times(k+k')$. Comme $k+k'$ est entier, $d$ divise $a+b$. La différence se traite de même.`]]]
  ],
  sections: [
    ["La division euclidienne", R`Quand on partage $a$ objets en paquets de $b$, on obtient $q$ paquets complets et il reste $r$ objets, avec $r<b$. Par exemple $157=12\times13+1$ : le quotient de $157$ par $12$ est $13$ et le reste est $1$. L'égalité ne suffit pas : il faut vérifier que le reste est strictement plus petit que le diviseur.`],
    ["Trouver tous les diviseurs", R`Les diviseurs vont par paires. Pour $36$ : $1\times36$, $2\times18$, $3\times12$, $4\times9$, $6\times6$. On peut s'arrêter dès que le premier facteur dépasse le second. Les diviseurs de $36$ sont $1,2,3,4,6,9,12,18,36$.`],
    ["Reconnaître un nombre premier", R`Pour savoir si $n$ est premier, on essaie de le diviser par les nombres premiers $2,3,5,7,\dots$ tant que leur carré ne dépasse pas $n$. Pour $97$, il suffit de tester $2,3,5$ et $7$, car $11^2=121>97$. Aucun ne divise $97$ : il est premier.`],
    ["Décomposer en facteurs premiers", R`On divise par $2$ autant que possible, puis par $3$, par $5$, etc. Exemple : $360=2\times180=2\times2\times90=2\times2\times2\times45$, puis $45=3\times3\times5$. Donc $360=2^3\times3^2\times5$.`],
    ["Simplifier une fraction", R`On décompose le numérateur et le dénominateur, puis on barre les facteurs communs. $\dfrac{84}{126}=\dfrac{2^2\times3\times7}{2\times3^2\times7}=\dfrac23$. Le résultat est irréductible puisqu'il ne reste aucun facteur premier commun.`],
    ["Les problèmes de partage", R`Pour faire des paquets identiques avec $a$ objets d'une sorte et $b$ d'une autre, sans reste, le nombre de paquets doit diviser à la fois $a$ et $b$. Le plus grand nombre possible est le plus grand diviseur commun. Pour des rendez-vous périodiques, on cherche au contraire un multiple commun.`]
  ],
  methods: [
    R`Pour une fraction irréductible, décomposer les deux nombres en facteurs premiers puis simplifier.`,
    R`Pour un problème de lots identiques, chercher un diviseur commun ; pour une prochaine coïncidence, chercher un multiple commun.`,
    R`Vérifier une division euclidienne : $a=bq+r$ et $r<b$.`
  ],
  errors: [
    R`Croire que $1$ est un nombre premier.`,
    R`Croire que tout nombre impair est premier : $9=3\times3$ et $15=3\times5$.`,
    R`Écrire $\dfrac{a+c}{b+c}=\dfrac ab$ : on ne simplifie que des facteurs, jamais des termes d'une somme.`
  ],
  counter: [
    R`$91$ n'est pas premier bien qu'il en ait l'air : $91=7\times13$.`,
    R`$157=12\times12+13$ est une égalité vraie, mais ce n'est pas la division euclidienne de $157$ par $12$ car $13>12$.`
  ],
  example: R`Simplifier $\dfrac{42}{70}$. $42=2\times3\times7$ et $70=2\times5\times7$. Après simplification par $2$ et par $7$, il reste $\dfrac35$.`,
  cards: [
    ["Nombre premier", R`Entier qui a exactement deux diviseurs : $1$ et lui-même.`],
    ["Critère de divisibilité par 3", R`La somme des chiffres est divisible par $3$.`],
    ["Critère de divisibilité par 9", R`La somme des chiffres est divisible par $9$.`],
    ["Les dix premiers nombres premiers", R`$2,3,5,7,11,13,17,19,23,29$.`],
    ["Division euclidienne de a par b", R`$a=bq+r$ avec $0\le r<b$.`],
    ["Fraction irréductible", R`Numérateur et dénominateur n'ont que $1$ comme diviseur commun.`],
    ["1 est-il premier ?", R`Non : il n'a qu'un seul diviseur.`]
  ],
  auto: [
    [R`Quels sont les diviseurs de $12$ ?`, R`$1,2,3,4,6,12$`], [R`$51$ est-il premier ?`, R`Non : $51=3\times17$.`],
    [R`Décomposer $60$ en facteurs premiers.`, R`$2^2\times3\times5$`], [R`Reste de la division de $50$ par $7$ ?`, R`$1$, car $50=7\times7+1$.`],
    [R`Simplifier $\dfrac{18}{24}$.`, R`$\dfrac34$`], [R`$2\,346$ est-il divisible par $3$ ?`, R`Oui : $2+3+4+6=15$, divisible par $3$.`],
    [R`Le plus petit nombre premier supérieur à $30$ ?`, R`$31$`], [R`$45$ est-il un multiple de $9$ ?`, R`Oui : $45=9\times5$.`],
    [R`Décomposer $100$ en facteurs premiers.`, R`$2^2\times5^2$`], [R`Plus grand diviseur commun de $12$ et $18$ ?`, R`$6$`]
  ]
}, R`
I :: s :: Des sachets identiques :: Un fleuriste a $96$ roses et $72$ tulipes. Il veut composer le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets fera-t-il et quelle sera la composition de chacun ? :: Le nombre de bouquets doit diviser 96 et 72. :: Décomposez 96 et 72 en facteurs premiers. :: **Traduction.** Toutes les fleurs sont utilisées et les bouquets sont identiques : le nombre de bouquets doit diviser $96$ et diviser $72$. ;; **Décompositions.** $96=2^5\times3$ et $72=2^3\times3^2$. ;; **Plus grand diviseur commun.** Les facteurs communs sont $2^3$ et $3$, donc le plus grand diviseur commun est $2^3\times3=24$. ;; **Composition.** $96\div24=4$ et $72\div24=3$ : il fera $24$ bouquets, chacun formé de $4$ roses et $3$ tulipes.
F :: a :: Liste des diviseurs :: Donner tous les diviseurs positifs de $48$. :: Cherchez les produits égaux à 48. :: Les diviseurs vont par paires. :: $48=1\times48=2\times24=3\times16=4\times12=6\times8$. ;; On s'arrête là, car le facteur suivant $7$ ne divise pas $48$ et $8$ est déjà trouvé. ;; Les diviseurs sont $1,2,3,4,6,8,12,16,24,48$.
F :: a :: Division euclidienne :: Effectuer la division euclidienne de $263$ par $15$. :: Cherchez le plus grand multiple de 15 inférieur à 263. :: Le reste doit être plus petit que 15. :: $15\times17=255$ et $15\times18=270>263$, donc le quotient est $17$. ;; Le reste vaut $263-255=8$, et $8<15$. ;; $263=15\times17+8$.
F :: c :: Critères de divisibilité :: Le nombre $4\,230$ est-il divisible par $2$, par $3$, par $5$, par $9$ ? Justifier. :: Regardez le dernier chiffre. :: Additionnez les chiffres. :: Il se termine par $0$ : il est divisible par $2$ et par $5$. ;; La somme de ses chiffres est $4+2+3+0=9$, divisible par $3$ et par $9$. ;; $4\,230$ est donc divisible par $2$, $3$, $5$ et $9$.
F :: a :: Premier ou non :: Le nombre $89$ est-il premier ? Justifier. :: Testez les nombres premiers dont le carré ne dépasse pas 89. :: Il suffit d'aller jusqu'à 7. :: $11^2=121>89$ : il suffit de tester $2,3,5,7$. ;; $89$ est impair ; $8+9=17$ n'est pas divisible par $3$ ; il ne finit ni par $0$ ni par $5$ ; $89=7\times12+5$. ;; Aucun de ces nombres ne divise $89$ : il est premier.
F :: a :: Décomposition de 84 :: Décomposer $84$ en produit de facteurs premiers. :: Commencez par diviser par 2. :: Continuez avec 3 puis 7. :: $84=2\times42=2\times2\times21$. ;; $21=3\times7$. ;; $84=2^2\times3\times7$.
F :: m :: Fraction irréductible simple :: Rendre irréductible $\dfrac{45}{60}$. :: Cherchez un diviseur commun. :: 45 et 60 sont divisibles par 5. :: $45=3^2\times5$ et $60=2^2\times3\times5$. ;; On simplifie par $3\times5=15$ : $\dfrac{45}{60}=\dfrac{3}{4}$. ;; $3$ et $4$ n'ont aucun diviseur commun autre que $1$ : la fraction est irréductible.
F :: c :: Somme de multiples :: Sans calculer le quotient, expliquer pourquoi $7\,014$ est divisible par $7$. :: Écrivez 7014 comme une somme. :: 7000 et 14 sont des multiples de 7. :: $7\,014=7\,000+14$. ;; $7\,000=7\times1\,000$ et $14=7\times2$. ;; Donc $7\,014=7\times(1\,000+2)=7\times1\,002$ : il est divisible par $7$.
F :: p :: L'intrus premier :: Parmi $21$, $27$, $31$, $39$, quel est le seul nombre premier ? Justifier pour les trois autres. :: Cherchez un diviseur de chacun. :: Pensez à 3. :: $21=3\times7$, $27=3\times9$ et $39=3\times13$ : ils ont chacun d'autres diviseurs que $1$ et eux-mêmes. ;; $31$ n'est divisible ni par $2$, ni par $3$, ni par $5$, et $7^2=49>31$. ;; Le seul nombre premier est $31$.
I :: a :: Grande décomposition :: Décomposer $1\,386$ en facteurs premiers, puis dire s'il est divisible par $22$. :: 1386 est pair. :: La somme des chiffres vaut 18. :: $1\,386=2\times693$, puis $693=9\times77=3^2\times7\times11$. ;; $1\,386=2\times3^2\times7\times11$. ;; La décomposition contient $2$ et $11$, donc $1\,386=22\times63$ : il est divisible par $22$.
I :: s :: Carreaux sans découpe :: Une salle rectangulaire mesure $540$ cm sur $420$ cm. On la carrelle avec des carreaux carrés identiques, les plus grands possibles, sans découpe. Quel est le côté d'un carreau et combien en faut-il ? :: Le côté doit diviser les deux dimensions. :: Cherchez le plus grand diviseur commun. :: Le côté du carreau, en centimètres, doit diviser $540$ et $420$ ; on veut le plus grand possible. ;; $540=2^2\times3^3\times5$ et $420=2^2\times3\times5\times7$, donc le plus grand diviseur commun est $2^2\times3\times5=60$. ;; Le côté mesure $60$ cm. Il faut $540\div60=9$ carreaux en longueur et $420\div60=7$ en largeur, soit $63$ carreaux.
I :: s :: Les deux bus :: Un bus A passe toutes les $12$ minutes, un bus B toutes les $18$ minutes. Ils partent ensemble à $8$ h. À quelle heure repartiront-ils ensemble pour la première fois ? :: Cherchez un multiple commun. :: Listez les multiples de 18. :: Les départs de A ont lieu aux multiples de $12$ minutes après $8$ h, ceux de B aux multiples de $18$. ;; Les multiples de $18$ sont $18,36,54,\dots$ ; le premier qui est aussi multiple de $12$ est $36=12\times3=18\times2$. ;; Ils repartent ensemble à $8$ h $36$.
I :: m :: Irréductible par décomposition :: Rendre irréductible $\dfrac{252}{294}$ en utilisant des décompositions. :: Les deux nombres sont pairs. :: Ils contiennent aussi le facteur 7. :: $252=2^2\times3^2\times7$. ;; $294=2\times3\times7^2$. ;; Les facteurs communs sont $2$, $3$ et $7$, de produit $42$. ;; $\dfrac{252}{294}=\dfrac{2\times3}{7}=\dfrac67$, fraction irréductible.
I :: c :: Reste d'une division :: Un entier a pour quotient $14$ et pour reste $9$ dans la division euclidienne par $23$. Quel est cet entier ? Peut-on avoir un reste de $25$ ? :: Utilisez a = bq + r. :: Le reste est toujours inférieur au diviseur. :: $a=23\times14+9=331$. ;; Dans une division euclidienne par $23$, le reste $r$ vérifie $0\le r<23$. ;; L'entier est $331$, et un reste égal à $25$ est impossible.
I :: m :: Des équipes identiques :: Un club réunit $126$ garçons et $90$ filles. On forme des équipes ayant toutes la même composition, avec tout le monde. Peut-on en former $6$ ? $12$ ? Quel est le nombre maximal ? :: Le nombre d'équipes divise les deux effectifs. :: Testez puis décomposez. :: $126=6\times21$ et $90=6\times15$ : on peut former $6$ équipes. ;; $126\div12$ n'est pas entier ($126=12\times10+6$) : on ne peut pas en former $12$. ;; $126=2\times3^2\times7$ et $90=2\times3^2\times5$, donc le plus grand diviseur commun est $2\times3^2=18$ : au maximum $18$ équipes de $7$ garçons et $5$ filles.
I :: d :: Somme de deux pairs :: Démontrer que la somme de deux nombres impairs est paire. :: Un nombre impair s'écrit 2k + 1. :: Utilisez deux lettres différentes. :: Soient deux nombres impairs ; on les écrit $2k+1$ et $2m+1$ avec $k$ et $m$ entiers. ;; Leur somme est $2k+1+2m+1=2k+2m+2$. ;; En factorisant, $2(k+m+1)$ : c'est le double d'un entier, donc un nombre pair.
I :: d :: Trois entiers consécutifs :: Démontrer que la somme de trois entiers consécutifs est toujours divisible par $3$. :: Notez n le premier. :: Factorisez par 3. :: Trois entiers consécutifs s'écrivent $n$, $n+1$ et $n+2$. ;; Leur somme vaut $3n+3$. ;; $3n+3=3(n+1)$ avec $n+1$ entier : la somme est divisible par $3$.
I :: p :: Une fraction trompeuse :: Un élève écrit $\dfrac{16}{64}=\dfrac14$ « en barrant les 6 ». Le résultat est-il juste ? La méthode l'est-elle ? Donner un contre-exemple. :: Vérifiez avec une vraie simplification. :: Essayez la méthode sur une autre fraction. :: $\dfrac{16}{64}=\dfrac{16\times1}{16\times4}=\dfrac14$ : le résultat est juste. ;; Mais on ne peut pas barrer un chiffre : un chiffre n'est pas un facteur. ;; Contre-exemple : la même méthode donnerait $\dfrac{13}{34}=\dfrac14$, ce qui est faux car $13\times4=52\neq34$.
A :: s :: Le code du coffre :: Je suis un entier compris entre $100$ et $200$. Divisé par $4$, par $5$ ou par $6$, je donne toujours un reste de $3$. Qui suis-je ? :: Retirez 3 au nombre. :: Le résultat est un multiple commun de 4, 5 et 6. :: Notons $n$ le nombre. Alors $n-3$ est divisible par $4$, par $5$ et par $6$. ;; Le plus petit multiple commun de $4$, $5$ et $6$ est $60$ ; les multiples communs sont les multiples de $60$. ;; $n-3$ est compris entre $97$ et $197$ : $n-3=120$ ou $n-3=180$, donc $n=123$ ou $n=183$. ;; Les deux conviennent : il y a deux solutions, $123$ et $183$.
A :: d :: Le carré d'un impair :: Démontrer que le carré d'un nombre impair est impair. :: Écrivez le nombre sous la forme 2k + 1. :: Développez puis faites apparaître un multiple de 2. :: Soit $n=2k+1$ avec $k$ entier. ;; $n^2=(2k+1)^2=4k^2+4k+1$. ;; Donc $n^2=2(2k^2+2k)+1$, de la forme $2\times\text{entier}+1$ : $n^2$ est impair.
A :: d :: Produit de consécutifs :: Démontrer que le produit de deux entiers consécutifs est toujours pair. :: L'un des deux est pair. :: Distinguez deux cas. :: Soient $n$ et $n+1$. ;; Si $n$ est pair, $n=2k$, alors $n(n+1)=2k(n+1)$ est pair. ;; Si $n$ est impair, $n=2k+1$, alors $n+1=2(k+1)$ et $n(n+1)=2n(k+1)$ est pair. ;; Dans les deux cas, le produit est pair.
A :: s :: Les engrenages :: Une roue de $24$ dents entraîne une roue de $40$ dents. Deux dents marquées sont en contact. Au bout de combien de tours de chaque roue le seront-elles de nouveau ? :: Comptez les dents passées au point de contact. :: Cherchez le plus petit multiple commun. :: Les deux dents se retrouvent quand le nombre de dents passées est un multiple de $24$ et de $40$. ;; $24=2^3\times3$ et $40=2^3\times5$, donc le plus petit multiple commun est $2^3\times3\times5=120$. ;; La petite roue a fait $120\div24=5$ tours et la grande $120\div40=3$ tours.
`);

/* ───────── Relatifs et fractions ───────── */
brevet(S, {
  id: "b3-calcul", title: "Fractions et nombres relatifs",
  summary: "Priorités de calcul, règle des signes, somme, produit et quotient de fractions.",
  defs: [
    ["Nombre relatif", R`Un nombre muni d'un signe $+$ ou $-$. Sa distance à zéro est le nombre sans son signe.`],
    ["Opposé et inverse", R`L'opposé de $a$ est $-a$ (leur somme vaut $0$). L'inverse de $a\neq0$ est $\dfrac1a$ (leur produit vaut $1$).`],
    ["Fraction", R`$\dfrac ab$ avec $b\neq0$ est le nombre qui, multiplié par $b$, donne $a$.`]
  ],
  props: [
    R`Priorités : parenthèses, puis puissances, puis multiplications et divisions de gauche à droite, enfin additions et soustractions.`,
    R`Le produit de deux nombres de même signe est positif, de signes contraires est négatif.`,
    R`$\dfrac ac+\dfrac bc=\dfrac{a+b}c$ : on additionne les numérateurs seulement quand les dénominateurs sont égaux.`,
    R`$\dfrac ab\times\dfrac cd=\dfrac{ac}{bd}$.`,
    R`Diviser par $\dfrac cd$ revient à multiplier par $\dfrac dc$ (avec $c\neq0$ et $d\neq0$).`
  ],
  theorems: [
    ["Égalité des fractions", R`Pour $b\neq0$ et $k\neq0$ : $\dfrac{a\times k}{b\times k}=\dfrac ab$.`, [
      ["Définition", R`Notons $q=\dfrac ab$ : c'est le nombre tel que $q\times b=a$.`],
      ["Multiplication", R`En multipliant les deux membres par $k$, on obtient $q\times(b\times k)=a\times k$.`],
      ["Conclusion", R`Donc $q$ est aussi le quotient de $a\times k$ par $b\times k$, c'est-à-dire $\dfrac{ak}{bk}$.`]]],
    ["Produit en croix", R`Pour $b\neq0$ et $d\neq0$ : $\dfrac ab=\dfrac cd$ si et seulement si $a\times d=b\times c$.`, [
      ["Même dénominateur", R`$\dfrac ab=\dfrac{ad}{bd}$ et $\dfrac cd=\dfrac{bc}{bd}$.`],
      ["Comparaison", R`Deux fractions de même dénominateur non nul sont égales si et seulement si leurs numérateurs sont égaux, soit $ad=bc$.`]]]
  ],
  sections: [
    ["Additionner des relatifs", R`Deux nombres de même signe : on ajoute les distances à zéro et on garde le signe. Deux nombres de signes contraires : on soustrait la plus petite distance de la plus grande et on prend le signe du nombre qui a la plus grande distance. Exemple : $-7+3=-4$. Soustraire un nombre revient à ajouter son opposé : $5-(-2)=5+2=7$.`],
    ["Multiplier et diviser des relatifs", R`On multiplie (ou divise) les distances à zéro, puis on détermine le signe. Avec plusieurs facteurs, le produit est négatif si le nombre de facteurs négatifs est impair : $(-2)\times(-3)\times(-5)=-30$.`],
    ["Les priorités opératoires", R`Dans $7-2\times(3+1)^2$, on calcule la parenthèse ($4$), puis le carré ($16$), puis le produit ($32$), enfin la soustraction : $7-32=-25$. On n'effectue jamais $7-2$ en premier.`],
    ["Somme de fractions", R`On met au même dénominateur avant d'additionner. $\dfrac56+\dfrac34=\dfrac{10}{12}+\dfrac9{12}=\dfrac{19}{12}$. Le dénominateur commun le plus simple est le plus petit multiple commun des deux dénominateurs.`],
    ["Produit et quotient de fractions", R`Pour un produit, on simplifie avant de multiplier : $\dfrac{14}{15}\times\dfrac{25}{21}=\dfrac{2\times7\times5\times5}{3\times5\times3\times7}=\dfrac{10}9$. Pour un quotient, on multiplie par l'inverse du diviseur, jamais du dividende.`],
    ["Prendre une fraction d'une quantité", R`Les $\dfrac35$ d'une quantité $Q$ valent $\dfrac35\times Q$. Attention au « reste » : si l'on dépense $\dfrac14$ d'une somme puis $\dfrac13$ du reste, la deuxième dépense vaut $\dfrac13\times\dfrac34=\dfrac14$ de la somme initiale.`]
  ],
  methods: [
    R`Écrire une ligne par étape, en recopiant ce qui n'est pas encore calculé.`,
    R`Donner un résultat fractionnaire sous forme irréductible.`,
    R`Contrôler l'ordre de grandeur et le signe avant de conclure.`
  ],
  errors: [
    R`Additionner les dénominateurs : $\dfrac12+\dfrac13$ ne vaut pas $\dfrac25$ mais $\dfrac56$.`,
    R`Confondre $(-3)^2=9$ et $-3^2=-9$.`,
    R`Appliquer « moins par moins donne plus » à une addition : $-2+(-3)=-5$.`
  ],
  counter: [
    R`$\dfrac{2+3}{4+3}=\dfrac57$ n'est pas égal à $\dfrac24$ : on ne simplifie pas des termes.`,
    R`$12\div6\times2$ vaut $4$ (de gauche à droite), pas $1$.`
  ],
  example: R`$\dfrac23-\dfrac56\times\dfrac45=\dfrac23-\dfrac23=0$ : la multiplication est prioritaire.`,
  cards: [
    ["Signe d'un produit de deux négatifs", "Positif."],
    ["Diviser par une fraction", "C'est multiplier par son inverse."],
    ["Additionner deux fractions", "Même dénominateur, puis on additionne les numérateurs."],
    ["Inverse de a non nul", R`$\dfrac1a$`],
    ["Opposé de −5", R`$5$`],
    [R`Différence entre $(-4)^2$ et $-4^2$`, R`$(-4)^2=16$ et $-4^2=-16$.`],
    ["Ordre des priorités", "Parenthèses, puissances, multiplications et divisions, additions et soustractions."]
  ],
  auto: [
    [R`$-8+3$`, R`$-5$`], [R`$-4-(-9)$`, R`$5$`], [R`$(-6)\times(-7)$`, R`$42$`], [R`$\dfrac12+\dfrac13$`, R`$\dfrac56$`],
    [R`$\dfrac34\times\dfrac89$`, R`$\dfrac23$`], [R`$\dfrac35\div\dfrac{9}{10}$`, R`$\dfrac23$`], [R`$5+3\times4$`, R`$17$`],
    [R`$-5^2$`, R`$-25$`], [R`Les $\dfrac34$ de $60$ ?`, R`$45$`], [R`Inverse de $-\dfrac27$ ?`, R`$-\dfrac72$`],
    [R`$20-4\times(2-5)$`, R`$32$`], [R`$\dfrac78-\dfrac14$`, R`$\dfrac58$`]
  ]
}, R`
I :: s :: Le budget de Lina :: Lina dépense $\dfrac25$ de ses économies pour un vélo, puis $\dfrac13$ du reste pour un casque et des accessoires. Il lui reste $80$ €. Quelle était la somme de départ ? :: Calculez la fraction restante après le premier achat. :: Le tiers porte sur le reste. :: **Après le vélo.** Il reste $1-\dfrac25=\dfrac35$ de la somme. ;; **Deuxième dépense.** Elle vaut $\dfrac13\times\dfrac35=\dfrac15$ de la somme de départ. ;; **Reste final.** $\dfrac35-\dfrac15=\dfrac25$ de la somme, et cela représente $80$ €. ;; **Conclusion.** $\dfrac15$ de la somme vaut $40$ €, donc la somme de départ est $200$ €. Vérification : $200-80-40=80$.
F :: a :: Somme de relatifs :: Calculer $A=-12+7-(-9)-15$. :: Soustraire un négatif, c'est ajouter. :: Regroupez positifs et négatifs. :: $A=-12+7+9-15$. ;; Les positifs donnent $16$ et les négatifs $-27$. ;; $A=16-27=-11$.
F :: a :: Produit de relatifs :: Calculer $B=(-2)\times5\times(-3)\times(-4)$. :: Comptez les facteurs négatifs. :: Multipliez les distances à zéro. :: Il y a trois facteurs négatifs : le produit est négatif. ;; $2\times5\times3\times4=120$. ;; $B=-120$.
F :: a :: Priorités opératoires :: Calculer $C=18-3\times(7-9)^2$. :: Commencez par la parenthèse. :: Puis le carré, puis le produit. :: $7-9=-2$ puis $(-2)^2=4$. ;; $3\times4=12$. ;; $C=18-12=6$.
F :: a :: Somme de fractions :: Calculer $D=\dfrac{7}{12}+\dfrac{5}{18}$. :: Cherchez un multiple commun de 12 et 18. :: C'est 36. :: $\dfrac7{12}=\dfrac{21}{36}$ et $\dfrac5{18}=\dfrac{10}{36}$. ;; $D=\dfrac{31}{36}$. ;; $31$ est premier et ne divise pas $36$ : la fraction est irréductible.
F :: a :: Produit simplifié :: Calculer $E=\dfrac{15}{28}\times\dfrac{14}{25}$ sous forme irréductible. :: Simplifiez avant de multiplier. :: 15 et 25 ont 5 en commun. :: $E=\dfrac{3\times5\times14}{2\times14\times5\times5}$. ;; On simplifie par $5$ et par $14$. ;; $E=\dfrac{3}{10}$.
F :: a :: Quotient de fractions :: Calculer $F=\dfrac{9}{14}\div\dfrac{3}{7}$. :: Multipliez par l'inverse. :: Simplifiez par 3 et par 7. :: $F=\dfrac9{14}\times\dfrac73$. ;; $\dfrac{9\times7}{14\times3}=\dfrac{63}{42}$. ;; En simplifiant par $21$, $F=\dfrac32$.
F :: p :: Carré et signe :: Calculer $(-7)^2$, $-7^2$ et $-(-7)^2$. Expliquer la différence. :: Sur quoi porte l'exposant ? :: Les parenthèses changent tout. :: $(-7)^2=(-7)\times(-7)=49$. ;; $-7^2$ est l'opposé de $7^2$ : il vaut $-49$. ;; $-(-7)^2$ est l'opposé de $(-7)^2$ : il vaut $-49$.
F :: c :: Comparer deux fractions :: Comparer $\dfrac58$ et $\dfrac7{11}$. :: Réduisez au même dénominateur. :: Le produit 88 convient. :: $\dfrac58=\dfrac{55}{88}$ et $\dfrac7{11}=\dfrac{56}{88}$. ;; $55<56$. ;; Donc $\dfrac58<\dfrac7{11}$.
I :: a :: Expression à étages :: Calculer $G=\dfrac{2}{3}-\dfrac{5}{6}\times\left(\dfrac{1}{2}-\dfrac{4}{5}\right)$. :: La parenthèse d'abord. :: Puis le produit. :: $\dfrac12-\dfrac45=\dfrac5{10}-\dfrac8{10}=-\dfrac3{10}$. ;; $\dfrac56\times\left(-\dfrac3{10}\right)=-\dfrac{15}{60}=-\dfrac14$. ;; $G=\dfrac23+\dfrac14=\dfrac8{12}+\dfrac3{12}=\dfrac{11}{12}$.
I :: a :: Quotient de sommes :: Calculer $H=\dfrac{1+\dfrac13}{2-\dfrac16}$. :: Calculez séparément le haut et le bas. :: Puis divisez. :: Numérateur : $1+\dfrac13=\dfrac43$. ;; Dénominateur : $2-\dfrac16=\dfrac{11}6$. ;; $H=\dfrac43\times\dfrac6{11}=\dfrac{24}{33}=\dfrac8{11}$.
I :: s :: La bouteille :: Une bouteille contient $\dfrac34$ L de jus. On remplit $5$ verres de $\dfrac18$ L chacun. Quelle quantité reste-t-il ? Combien de verres pleins peut-on encore servir ? :: Calculez le volume servi. :: Divisez le reste par le volume d'un verre. :: On a servi $5\times\dfrac18=\dfrac58$ L. ;; Il reste $\dfrac34-\dfrac58=\dfrac68-\dfrac58=\dfrac18$ L. ;; $\dfrac18\div\dfrac18=1$ : on peut encore servir exactement un verre.
I :: c :: Programme de calcul :: Programme : choisir un nombre, ajouter $-4$, multiplier le résultat par $-3$, puis retrancher $5$. Appliquer au nombre $-2$, puis trouver le nombre qui donne $13$. :: Suivez les étapes dans l'ordre. :: Remontez le programme à l'envers. :: Avec $-2$ : $-2+(-4)=-6$, puis $-6\times(-3)=18$, puis $18-5=13$. ;; Pour le résultat $13$, on remonte : $13+5=18$, puis $18\div(-3)=-6$, puis $-6+4=-2$. ;; Le programme appliqué à $-2$ donne $13$, et c'est le seul nombre qui donne $13$.
I :: s :: Le réservoir :: Un réservoir est plein aux $\dfrac56$. Après un trajet, il est plein aux $\dfrac38$. Le trajet a consommé $33$ L. Quelle est la capacité du réservoir ? :: Calculez la fraction consommée. :: Réduisez au dénominateur 24. :: Fraction consommée : $\dfrac56-\dfrac38=\dfrac{20}{24}-\dfrac9{24}=\dfrac{11}{24}$. ;; $\dfrac{11}{24}$ de la capacité représente $33$ L, donc $\dfrac1{24}$ représente $3$ L. ;; La capacité est $24\times3=72$ L.
I :: m :: Choisir le bon calcul :: Dans un collège de $600$ élèves, $\dfrac35$ sont demi-pensionnaires et, parmi eux, $\dfrac14$ mangent au premier service. Combien d'élèves mangent au premier service ? Quelle fraction du collège représentent-ils ? :: Une fraction d'une fraction : multipliez. :: Appliquez ensuite à 600. :: La fraction du collège est $\dfrac14\times\dfrac35=\dfrac3{20}$. ;; $\dfrac3{20}\times600=90$. ;; $90$ élèves mangent au premier service, soit $\dfrac3{20}$ du collège.
I :: c :: Signe d'une expression :: Sans calculer, donner le signe de $\dfrac{(-5)\times(-8)\times(-1{,}5)}{(-2)\times7}$. :: Comptez les facteurs négatifs. :: Numérateur puis dénominateur. :: Le numérateur contient trois facteurs négatifs : il est négatif. ;; Le dénominateur contient un facteur négatif : il est négatif. ;; Le quotient de deux nombres négatifs est positif.
I :: a :: Moyenne de fractions :: Quel nombre est situé exactement au milieu de $\dfrac13$ et $\dfrac12$ sur une droite graduée ? :: C'est leur moyenne. :: Additionnez puis divisez par 2. :: Le milieu est $\left(\dfrac13+\dfrac12\right)\div2$. ;; $\dfrac13+\dfrac12=\dfrac56$. ;; $\dfrac56\div2=\dfrac5{12}$.
I :: p :: Trouver l'erreur :: Un élève écrit $\dfrac{3}{4}+\dfrac{2}{5}=\dfrac{5}{9}$. Expliquer pourquoi c'est impossible sans calculer la bonne valeur, puis la calculer. :: Comparez 5/9 à 3/4. :: Une somme de positifs dépasse chacun des termes. :: $\dfrac59<\dfrac34$ car $5\times4=20<27=9\times3$, or ajouter un nombre positif à $\dfrac34$ donne plus que $\dfrac34$. ;; La bonne méthode : $\dfrac34=\dfrac{15}{20}$ et $\dfrac25=\dfrac8{20}$. ;; La somme vaut $\dfrac{23}{20}$.
A :: s :: Le partage de l'héritage :: Trois enfants se partagent une somme : l'aîné reçoit $\dfrac38$, le second $\dfrac25$ de ce qui reste après l'aîné, le benjamin le reste, soit $4\,500$ €. Quelle est la somme totale ? :: Calculez la part du second en fraction du total. :: Déduisez la part du benjamin. :: Après l'aîné, il reste $\dfrac58$ de la somme. ;; Le second reçoit $\dfrac25\times\dfrac58=\dfrac14$ du total. ;; Le benjamin reçoit $\dfrac58-\dfrac14=\dfrac38$ du total, qui valent $4\,500$ €. ;; $\dfrac18$ du total vaut $1\,500$ €, donc la somme totale est $12\,000$ €.
A :: d :: Une somme télescopique :: Vérifier que $\dfrac12-\dfrac13=\dfrac1{6}$, puis calculer $S=\dfrac12+\dfrac16+\dfrac1{12}+\dfrac1{20}$. :: Écrivez chaque terme comme une différence. :: 1/2 = 1 − 1/2. :: $\dfrac12-\dfrac13=\dfrac{3-2}6=\dfrac16$. ;; De même $\dfrac12=1-\dfrac12$, $\dfrac1{12}=\dfrac13-\dfrac14$ et $\dfrac1{20}=\dfrac14-\dfrac15$. ;; En additionnant, les termes intermédiaires se compensent : $S=1-\dfrac15=\dfrac45$.
A :: s :: Fraction continue :: Calculer $K=1+\dfrac{1}{1+\dfrac{1}{1+\dfrac12}}$. :: Partez du bas. :: 1 + 1/2 = 3/2. :: $1+\dfrac12=\dfrac32$, donc $\dfrac1{3/2}=\dfrac23$. ;; $1+\dfrac23=\dfrac53$, donc l'inverse vaut $\dfrac35$. ;; $K=1+\dfrac35=\dfrac85$.
A :: m :: Retrouver un terme :: Trouver la fraction $x$ telle que $\dfrac{2}{3}\times x-\dfrac14=\dfrac12$. :: Ajoutez d'abord 1/4 aux deux membres. :: Puis divisez par 2/3. :: $\dfrac23x=\dfrac12+\dfrac14=\dfrac34$. ;; $x=\dfrac34\div\dfrac23=\dfrac34\times\dfrac32$. ;; $x=\dfrac98$. Vérification : $\dfrac23\times\dfrac98=\dfrac34$ et $\dfrac34-\dfrac14=\dfrac12$.
`);

/* ───────── Puissances et racine carrée ───────── */
brevet(S, {
  id: "b3-puissances", title: "Puissances et notation scientifique",
  summary: "Puissances de dix, règles de calcul, notation scientifique, préfixes et racine carrée.",
  needs: ["b3-calcul"],
  defs: [
    ["Puissance", R`Pour $n$ entier positif non nul, $a^n$ est le produit de $n$ facteurs égaux à $a$. Par convention, si $a\neq0$, $a^0=1$.`],
    ["Exposant négatif", R`Pour $a\neq0$, $a^{-n}=\dfrac1{a^n}$.`],
    ["Notation scientifique", R`Écriture $a\times10^n$ où $1\le a<10$ (pour un nombre positif) et $n$ est un entier relatif.`],
    ["Racine carrée", R`Pour $a\ge0$, $\sqrt a$ est le nombre positif ou nul dont le carré est $a$.`]
  ],
  props: [
    R`$a^m\times a^n=a^{m+n}$.`,
    R`$\dfrac{a^m}{a^n}=a^{m-n}$ pour $a\neq0$.`,
    R`$(a^m)^n=a^{mn}$ et $(ab)^n=a^nb^n$.`,
    R`$10^n$ s'écrit $1$ suivi de $n$ zéros ; $10^{-n}$ s'écrit avec le chiffre $1$ à la $n$-ième place après la virgule.`,
    R`Préfixes : giga $10^9$, méga $10^6$, kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$.`
  ],
  theorems: [
    ["Produit de puissances", R`Pour tout nombre $a$ et tous entiers positifs $m$ et $n$ : $a^m\times a^n=a^{m+n}$.`, [
      ["Écriture", R`$a^m$ est un produit de $m$ facteurs $a$, et $a^n$ un produit de $n$ facteurs $a$.`],
      ["Comptage", R`Leur produit contient $m+n$ facteurs $a$ : c'est $a^{m+n}$.`]]],
    ["Carrés parfaits et encadrement", R`Si $0\le a<b$, alors $\sqrt a<\sqrt b$.`, [
      ["Hypothèse", R`Posons $x=\sqrt a$ et $y=\sqrt b$, deux nombres positifs avec $x^2=a$ et $y^2=b$.`],
      ["Contraposée", R`Si l'on avait $x\ge y$, on aurait $x^2\ge y^2$ car les deux sont positifs, soit $a\ge b$, ce qui est faux. Donc $x<y$.`]]]
  ],
  sections: [
    ["Comprendre l'écriture", R`L'exposant compte les facteurs : $2^5=2\times2\times2\times2\times2=32$. Il ne faut pas confondre avec $2\times5=10$. Une puissance d'un nombre négatif est positive si l'exposant est pair, négative s'il est impair : $(-2)^4=16$ et $(-2)^3=-8$.`],
    ["Règles sur les puissances", R`Pour multiplier deux puissances d'un même nombre, on additionne les exposants ; pour les diviser, on les soustrait. Ces règles ne s'appliquent pas à une somme : $10^2+10^3=100+1\,000=1\,100$, ce qui n'est pas $10^5$.`],
    ["Puissances de dix", R`Multiplier par $10^n$ déplace la virgule de $n$ rangs vers la droite ; multiplier par $10^{-n}$ la déplace de $n$ rangs vers la gauche. Ainsi $3{,}7\times10^4=37\,000$ et $3{,}7\times10^{-3}=0{,}0037$.`],
    ["La notation scientifique", R`On place la virgule juste après le premier chiffre non nul, puis on compense avec une puissance de dix. $45\,000=4{,}5\times10^4$ et $0{,}00062=6{,}2\times10^{-4}$. Elle permet de comparer d'un coup d'œil des nombres très grands ou très petits : on compare d'abord les exposants.`],
    ["Préfixes et unités", R`$1$ Go $=10^9$ octets, $1$ Mo $=10^6$ octets, $1$ µm $=10^{-6}$ m, $1$ nm $=10^{-9}$ m. Pour convertir, on remplace le préfixe par la puissance de dix correspondante.`],
    ["La racine carrée", R`$\sqrt{49}=7$ car $7\ge0$ et $7^2=49$. Les carrés parfaits $1,4,9,16,25,36,49,64,81,100,121,144$ sont à connaître. Pour un nombre comme $\sqrt{30}$, on l'encadre : $25<30<36$, donc $5<\sqrt{30}<6$.`]
  ],
  methods: [
    R`Pour une notation scientifique, vérifier que le premier facteur est compris entre $1$ (inclus) et $10$ (exclu).`,
    R`Dans un calcul avec des puissances de dix, regrouper les nombres d'un côté et les puissances de dix de l'autre.`,
    R`Encadrer une racine entre deux carrés parfaits consécutifs.`
  ],
  errors: [
    R`Écrire $2^3=6$ au lieu de $8$.`,
    R`Additionner les exposants pour une somme : $a^2+a^3$ n'est pas $a^5$.`,
    R`Écrire $\sqrt{a+b}=\sqrt a+\sqrt b$ : $\sqrt{9+16}=5$ alors que $\sqrt9+\sqrt{16}=7$.`
  ],
  counter: [
    R`$10^{-2}$ n'est pas un nombre négatif : il vaut $0{,}01$.`,
    R`$12\times10^3$ n'est pas une notation scientifique : il faut écrire $1{,}2\times10^4$.`
  ],
  example: R`$\dfrac{6\times10^5\times2\times10^{-2}}{4\times10^7}=\dfrac{12}{4}\times10^{5-2-7}=3\times10^{-4}$.`,
  cards: [
    [R`$a^m\times a^n$`, R`$a^{m+n}$`],
    [R`$\dfrac{a^m}{a^n}$`, R`$a^{m-n}$`],
    [R`$a^0$ pour $a\neq0$`, R`$1$`],
    [R`$10^{-3}$`, R`$0{,}001$`],
    ["Notation scientifique", R`$a\times10^n$ avec $1\le a<10$.`],
    [R`Définition de $\sqrt a$`, R`Le nombre positif dont le carré est $a$ (avec $a\ge0$).`],
    ["Préfixe méga", R`$10^6$`],
    ["Préfixe micro", R`$10^{-6}$`]
  ],
  auto: [
    [R`$3^4$`, R`$81$`], [R`$10^{-2}$`, R`$0{,}01$`], [R`Notation scientifique de $7\,200$ ?`, R`$7{,}2\times10^3$`], [R`Notation scientifique de $0{,}005$ ?`, R`$5\times10^{-3}$`],
    [R`$2^5\times2^{-2}$`, R`$2^3=8$`], [R`$\sqrt{121}$`, R`$11$`], [R`$(-5)^2$`, R`$25$`], [R`$\dfrac{10^7}{10^4}$`, R`$10^3$`],
    [R`Encadrer $\sqrt{50}$ entre deux entiers consécutifs.`, R`$7<\sqrt{50}<8$`], [R`$2\,500\,000$ octets en Mo ?`, R`$2{,}5$ Mo`], [R`$(10^3)^2$`, R`$10^6$`], [R`$5^{-1}$`, R`$0{,}2$`]
  ]
}, R`
I :: s :: La lumière du Soleil :: La distance Terre–Soleil est d'environ $150$ millions de kilomètres et la lumière parcourt environ $3\times10^5$ km par seconde. Combien de temps met la lumière pour venir du Soleil ? Répondre en minutes et secondes. :: Écrivez la distance en notation scientifique. :: Temps = distance ÷ vitesse. :: **Distance.** $150$ millions $=150\times10^6=1{,}5\times10^8$ km. ;; **Temps.** $t=\dfrac{1{,}5\times10^8}{3\times10^5}=0{,}5\times10^3=500$ s. ;; **Conversion.** $500=8\times60+20$. ;; **Conclusion.** La lumière met environ $8$ minutes et $20$ secondes.
F :: a :: Calculer des puissances :: Calculer $2^6$, $(-3)^3$, $5^0$ et $4^{-1}$. :: Comptez les facteurs. :: Un exposant négatif donne un inverse. :: $2^6=64$ et $(-3)^3=-27$. ;; $5^0=1$ par convention. ;; $4^{-1}=\dfrac14=0{,}25$.
F :: a :: Règles de calcul :: Écrire sous la forme d'une seule puissance : $7^3\times7^5$, $\dfrac{5^9}{5^4}$, $(2^3)^4$. :: Additionnez ou soustrayez les exposants. :: Pour une puissance de puissance, multipliez. :: $7^3\times7^5=7^8$. ;; $\dfrac{5^9}{5^4}=5^5$. ;; $(2^3)^4=2^{12}$.
F :: a :: Écriture décimale :: Donner l'écriture décimale de $4{,}06\times10^3$ et de $8{,}5\times10^{-4}$. :: Déplacez la virgule. :: Exposant négatif : vers la gauche. :: $4{,}06\times10^3=4\,060$. ;; $8{,}5\times10^{-4}=0{,}00085$.
F :: a :: Notation scientifique :: Écrire en notation scientifique $386\,000$ et $0{,}000\,047$. :: Un seul chiffre non nul avant la virgule. :: Comptez les rangs déplacés. :: $386\,000=3{,}86\times10^5$. ;; $0{,}000\,047=4{,}7\times10^{-5}$.
F :: p :: Somme de puissances :: Calculer $10^3+10^2$ et le comparer à $10^5$. Que remarque-t-on ? :: Écrivez les nombres en entier. :: La règle des exposants concerne les produits. :: $10^3+10^2=1\,000+100=1\,100$. ;; $10^5=100\,000$. ;; On n'additionne les exposants que pour un produit : $10^3\times10^2=10^5$.
F :: a :: Racines de carrés parfaits :: Calculer $\sqrt{81}$, $\sqrt{0{,}25}$ et $\left(\sqrt{13}\right)^2$. :: Cherchez le nombre positif dont le carré est donné. :: 0,5 × 0,5 = 0,25. :: $\sqrt{81}=9$ car $9^2=81$. ;; $\sqrt{0{,}25}=0{,}5$. ;; $\left(\sqrt{13}\right)^2=13$ par définition de la racine carrée.
F :: c :: Encadrer une racine :: Encadrer $\sqrt{70}$ entre deux entiers consécutifs, puis au dixième près. :: Cherchez les carrés parfaits voisins. :: Testez 8,3 et 8,4. :: $64<70<81$, donc $8<\sqrt{70}<9$. ;; $8{,}3^2=68{,}89$ et $8{,}4^2=70{,}56$. ;; $68{,}89<70<70{,}56$, donc $8{,}3<\sqrt{70}<8{,}4$.
F :: a :: Conversions d'unités :: Un fichier pèse $3{,}2$ Go. Exprimer sa taille en octets puis en Mo. :: Giga signifie 10^9. :: Méga signifie 10^6. :: $3{,}2$ Go $=3{,}2\times10^9$ octets. ;; $\dfrac{3{,}2\times10^9}{10^6}=3{,}2\times10^3$. ;; La taille est $3\,200$ Mo.
I :: a :: Quotient de puissances de dix :: Calculer $A=\dfrac{5\times10^7\times8\times10^{-3}}{2\times10^2}$ et donner la notation scientifique. :: Regroupez les nombres et les puissances. :: 5 × 8 ÷ 2 = 20. :: $A=\dfrac{5\times8}{2}\times\dfrac{10^7\times10^{-3}}{10^2}$. ;; $A=20\times10^{2}$. ;; En notation scientifique, $A=2\times10^3$.
I :: a :: Comparer des grands nombres :: Ranger dans l'ordre croissant $A=3\times10^8$, $B=9{,}9\times10^7$ et $C=0{,}4\times10^9$. :: Mettez tout en notation scientifique. :: Comparez les exposants. :: $C=4\times10^8$. ;; $B=9{,}9\times10^7$ a le plus petit exposant ; $A=3\times10^8<C=4\times10^8$. ;; $B<A<C$.
I :: s :: Les globules rouges :: Un adulte a environ $5$ L de sang, et $1$ mm³ de sang contient environ $5\times10^6$ globules rouges. Estimer le nombre total de globules rouges. :: 1 L = 1 dm³ = 10^6 mm³. :: Multipliez. :: $5$ L $=5\times10^6$ mm³. ;; $5\times10^6\times5\times10^6=25\times10^{12}$. ;; Il y en a environ $2{,}5\times10^{13}$.
I :: s :: Épaisseur d'une feuille :: Une rame de $500$ feuilles mesure $5$ cm. Quelle est l'épaisseur d'une feuille en mètres, en notation scientifique ? :: Divisez la hauteur par le nombre de feuilles. :: Convertissez en mètres. :: $5$ cm $=5\times10^{-2}$ m. ;; $\dfrac{5\times10^{-2}}{5\times10^2}=10^{-4}$. ;; Une feuille mesure $1\times10^{-4}$ m, soit $0{,}1$ mm.
I :: c :: Décomposition et puissances :: Écrire $\dfrac{2^7\times3^4}{2^4\times3^6}$ sous forme de fraction irréductible. :: Simplifiez base par base. :: Il reste un exposant négatif pour 3. :: $\dfrac{2^7}{2^4}=2^3$ et $\dfrac{3^4}{3^6}=3^{-2}$. ;; Le quotient vaut $2^3\times3^{-2}$. ;; C'est $\dfrac89$.
I :: p :: Racine d'une somme :: Calculer $\sqrt{36+64}$ et $\sqrt{36}+\sqrt{64}$. Conclure. :: Calculez d'abord sous le radical. :: Comparez les deux résultats. :: $\sqrt{36+64}=\sqrt{100}=10$. ;; $\sqrt{36}+\sqrt{64}=6+8=14$. ;; En général, la racine d'une somme n'est pas la somme des racines.
I :: a :: Côté d'un carré :: Un terrain carré a une aire de $1\,849$ m². Quelle est la longueur de la clôture nécessaire pour l'entourer ? :: Le côté est la racine carrée de l'aire. :: Essayez 43. :: Le côté $c$ est positif et vérifie $c^2=1\,849$. ;; $43^2=1\,849$, donc $c=43$ m. ;; Le périmètre, et donc la clôture, mesure $4\times43=172$ m.
I :: m :: Doublement :: Une bactérie se divise en deux toutes les $20$ minutes. On part d'une seule bactérie. Combien y en a-t-il au bout de $4$ heures ? :: Comptez le nombre de divisions. :: 4 heures = 240 minutes. :: En $240$ minutes, il y a $240\div20=12$ divisions. ;; Chaque division double l'effectif, on obtient $2^{12}$. ;; $2^{12}=4\,096$ bactéries.
I :: c :: Inverse et exposant :: Écrire $\dfrac{1}{8}$ et $0{,}001$ comme des puissances à exposant négatif. :: 8 = 2^3. :: 0,001 = 1/1000. :: $\dfrac18=\dfrac1{2^3}=2^{-3}$. ;; $0{,}001=\dfrac1{10^3}=10^{-3}$.
A :: s :: Le disque dur :: Un disque de $2$ To contient des photos de $4{,}8$ Mo. Combien de photos entières peut-il contenir ? (1 To $=10^{12}$ octets.) :: Convertissez tout en octets. :: Prenez la partie entière. :: Capacité : $2\times10^{12}$ octets ; photo : $4{,}8\times10^6$ octets. ;; $\dfrac{2\times10^{12}}{4{,}8\times10^6}=\dfrac{2}{4{,}8}\times10^6=\dfrac{5}{12}\times10^6$. ;; $\dfrac{5\times10^6}{12}\approx416\,666{,}7$. ;; Il peut contenir $416\,666$ photos entières.
A :: d :: Dernier chiffre :: Quel est le dernier chiffre de $3^{50}$ ? :: Calculez les premières puissances de 3. :: Les derniers chiffres se répètent. :: Les derniers chiffres de $3^1,3^2,3^3,3^4,3^5$ sont $3,9,7,1,3$. ;; Le cycle a pour longueur $4$ et $50=4\times12+2$. ;; $3^{50}$ a le même dernier chiffre que $3^2$, c'est-à-dire $9$.
A :: d :: Mettre en facteur :: Montrer que $2^{10}+2^{11}+2^{12}$ est divisible par $7$. :: Mettez la plus petite puissance en facteur. :: 1 + 2 + 4 = 7. :: $2^{11}=2^{10}\times2$ et $2^{12}=2^{10}\times4$. ;; La somme vaut $2^{10}\times(1+2+4)$. ;; Elle vaut $2^{10}\times7$ : elle est divisible par $7$.
A :: s :: Comparer sans calculatrice :: Comparer $2^{30}$ et $10^9$. :: 2^10 = 1024. :: Écrivez 2^30 = (2^10)^3. :: $2^{30}=(2^{10})^3=1\,024^3$. ;; $10^9=1\,000^3$. ;; Comme $1\,024>1\,000$, on a $2^{30}>10^9$.
`);

/* ───────── Calcul littéral ───────── */
brevet(S, {
  id: "b3-litteral", title: "Calcul littéral",
  summary: "Réduire, développer, factoriser et utiliser l'identité remarquable a² − b².",
  needs: ["b3-calcul"],
  defs: [
    ["Expression littérale", R`Une expression contenant des lettres qui représentent des nombres.`],
    ["Développer", R`Transformer un produit en une somme.`],
    ["Factoriser", R`Transformer une somme en un produit.`],
    ["Égalité vraie pour tout x", R`Les deux membres prennent la même valeur quel que soit le nombre donné à la lettre.`]
  ],
  props: [
    R`Distributivité simple : $k(a+b)=ka+kb$ et $k(a-b)=ka-kb$.`,
    R`Double distributivité : $(a+b)(c+d)=ac+ad+bc+bd$.`,
    R`Identité remarquable : $(a+b)(a-b)=a^2-b^2$.`,
    R`Un signe « moins » devant une parenthèse change le signe de tous ses termes : $-(a-b+c)=-a+b-c$.`
  ],
  theorems: [
    ["Double distributivité", R`Pour tous nombres $a,b,c,d$ : $(a+b)(c+d)=ac+ad+bc+bd$.`, [
      ["Première distributivité", R`En considérant $c+d$ comme un seul nombre, $(a+b)(c+d)=a(c+d)+b(c+d)$.`],
      ["Seconde distributivité", R`$a(c+d)=ac+ad$ et $b(c+d)=bc+bd$, d'où le résultat en additionnant.`]]],
    ["Différence de deux carrés", R`Pour tous nombres $a$ et $b$ : $(a+b)(a-b)=a^2-b^2$.`, [
      ["Développement", R`Par double distributivité, $(a+b)(a-b)=a^2-ab+ba-b^2$.`],
      ["Réduction", R`Comme $ab=ba$, les termes $-ab$ et $+ba$ s'annulent. Il reste $a^2-b^2$.`]]]
  ],
  sections: [
    ["Écrire et réduire", R`On peut omettre le signe $\times$ devant une lettre ou une parenthèse : $3\times x=3x$. Réduire, c'est regrouper les termes de même nature : $5x^2+3x-2x^2+4x=3x^2+7x$. On ne peut pas additionner $3x^2$ et $7x$.`],
    ["Développer", R`On multiplie chaque terme du premier facteur par chaque terme du second, en gardant les signes. $(2x-3)(x+5)=2x^2+10x-3x-15=2x^2+7x-15$.`],
    ["Factoriser par un facteur commun", R`On repère un facteur présent dans tous les termes. $6x^2-9x=3x(2x-3)$. Le facteur commun peut être une parenthèse : $(x+1)(x+2)+5(x+1)=(x+1)(x+7)$.`],
    ["Factoriser avec a² − b²", R`Quand on reconnaît une différence de deux carrés, on applique l'identité de droite à gauche. $x^2-49=x^2-7^2=(x-7)(x+7)$ et $25x^2-4=(5x-2)(5x+2)$.`],
    ["Prouver ou réfuter une égalité", R`Pour montrer qu'une égalité est vraie pour tout $x$, on développe et on réduit les deux membres. Pour montrer qu'elle est fausse, une seule valeur de $x$ suffit : c'est un contre-exemple. Tester une valeur qui marche ne prouve rien.`],
    ["Démontrer avec des lettres", R`Une lettre permet de prouver une propriété pour tous les nombres à la fois. Un nombre pair s'écrit $2n$, un impair $2n+1$, deux entiers consécutifs $n$ et $n+1$, un multiple de $3$ s'écrit $3n$.`]
  ],
  methods: [
    R`Pour développer, écrire d'abord les quatre produits avant de réduire.`,
    R`Pour factoriser, chercher un facteur commun, puis une différence de deux carrés.`,
    R`Contrôler une factorisation en la redéveloppant.`
  ],
  errors: [
    R`Écrire $(x+3)^2=x^2+9$ : il manque $6x$.`,
    R`Oublier de changer tous les signes après un « moins » devant une parenthèse.`,
    R`Réduire $2x+3$ en $5x$ : ce sont des termes de natures différentes.`
  ],
  counter: [
    R`$(a+b)^2=a^2+b^2$ est fausse : avec $a=b=1$, on a $4\neq2$.`,
    R`$2x^2$ et $(2x)^2=4x^2$ sont différents.`
  ],
  example: R`Factoriser $16x^2-9$. On reconnaît $(4x)^2-3^2$, donc $16x^2-9=(4x-3)(4x+3)$.`,
  cards: [
    [R`Développer $k(a+b)$`, R`$ka+kb$`],
    [R`Développer $(a+b)(c+d)$`, R`$ac+ad+bc+bd$`],
    [R`Factoriser $a^2-b^2$`, R`$(a-b)(a+b)$`],
    ["Développer", "Transformer un produit en somme."],
    ["Factoriser", "Transformer une somme en produit."],
    ["Écriture d'un nombre impair", R`$2n+1$ avec $n$ entier.`],
    ["Prouver qu'une égalité est fausse", "Une seule valeur qui ne marche pas suffit."]
  ],
  auto: [
    [R`Développer $3(x-4)$.`, R`$3x-12$`], [R`Réduire $5x+2-3x+7$.`, R`$2x+9$`], [R`Développer $(x+2)(x+3)$.`, R`$x^2+5x+6$`], [R`Factoriser $x^2-36$.`, R`$(x-6)(x+6)$`],
    [R`Factoriser $7x+14$.`, R`$7(x+2)$`], [R`Développer $(x-5)(x+5)$.`, R`$x^2-25$`], [R`Valeur de $2x^2-1$ pour $x=-3$ ?`, R`$17$`], [R`Factoriser $x^2+4x$.`, R`$x(x+4)$`],
    [R`Développer $-(x-8)$.`, R`$-x+8$`], [R`Factoriser $9x^2-1$.`, R`$(3x-1)(3x+1)$`], [R`Développer $2x(3x-1)$.`, R`$6x^2-2x$`], [R`Réduire $4x^2-x^2+2x$.`, R`$3x^2+2x$`]
  ]
}, R`
I :: s :: Deux programmes de calcul :: Programme A : choisir un nombre, l'élever au carré, puis retrancher $9$. Programme B : choisir un nombre, retrancher $3$, puis multiplier par le nombre de départ augmenté de $3$. Tester avec $5$, puis démontrer que les deux programmes donnent toujours le même résultat. :: Notez x le nombre choisi. :: Développez le programme B. :: **Test.** Avec $5$ : A donne $25-9=16$ ; B donne $2\times8=16$. ;; **Traduction.** Pour un nombre $x$, A donne $x^2-9$ et B donne $(x-3)(x+3)$. ;; **Développement.** $(x-3)(x+3)=x^2+3x-3x-9=x^2-9$. ;; **Conclusion.** L'égalité est vraie pour tout $x$ : les deux programmes donnent toujours le même résultat.
F :: a :: Réduire une somme :: Réduire $A=4x^2-7x+3-x^2+2x-8$. :: Regroupez les termes de même nature. :: Attention aux signes. :: $4x^2-x^2=3x^2$. ;; $-7x+2x=-5x$ et $3-8=-5$. ;; $A=3x^2-5x-5$.
F :: a :: Distributivité simple :: Développer et réduire $B=5(2x-3)-4(x-2)$. :: Distribuez chaque nombre. :: Le second facteur est -4. :: $5(2x-3)=10x-15$. ;; $-4(x-2)=-4x+8$. ;; $B=6x-7$.
F :: a :: Double distributivité :: Développer et réduire $C=(3x+2)(x-4)$. :: Quatre produits. :: Réduisez les termes en x. :: $C=3x^2-12x+2x-8$. ;; $C=3x^2-10x-8$.
F :: a :: Facteur commun numérique :: Factoriser $D=12x-18$ avec le plus grand facteur entier possible. :: Cherchez le plus grand diviseur commun. :: C'est 6. :: $12x=6\times2x$ et $18=6\times3$. ;; $D=6(2x-3)$.
F :: a :: Facteur commun littéral :: Factoriser $E=5x^2+15x$. :: x est dans les deux termes. :: Ainsi que 5. :: $5x^2=5x\times x$ et $15x=5x\times3$. ;; $E=5x(x+3)$.
F :: a :: Différence de carrés :: Factoriser $F=x^2-64$. :: 64 = 8². :: Utilisez a² − b². :: $F=x^2-8^2$. ;; $F=(x-8)(x+8)$.
F :: c :: Calculer une valeur :: Calculer $G=3x^2-2x+1$ pour $x=-2$. :: Mettez des parenthèses autour de -2. :: Le carré d'un négatif est positif. :: $G=3\times(-2)^2-2\times(-2)+1$. ;; $G=3\times4+4+1$. ;; $G=17$.
F :: p :: Contre-exemple :: L'égalité $(x+2)^2=x^2+4$ est-elle vraie pour tout $x$ ? Justifier. :: Essayez x = 1. :: Un seul contre-exemple suffit. :: Pour $x=1$, le membre de gauche vaut $9$. ;; Le membre de droite vaut $5$. ;; L'égalité est fausse en général ; elle n'est vraie que pour $x=0$, car $(x+2)^2=x^2+4x+4$.
I :: a :: Développer et soustraire :: Développer et réduire $H=(2x+1)(x+3)-(x-2)(x+5)$. :: Développez chaque produit entre parenthèses. :: Changez tous les signes du second. :: $(2x+1)(x+3)=2x^2+7x+3$. ;; $(x-2)(x+5)=x^2+3x-10$. ;; $H=2x^2+7x+3-x^2-3x+10=x^2+4x+13$.
I :: a :: Carré d'une somme :: Développer $I=(2x+5)^2$. :: (2x+5)² est un produit de deux facteurs égaux. :: Appliquez la double distributivité. :: $I=(2x+5)(2x+5)$. ;; $I=4x^2+10x+10x+25$. ;; $I=4x^2+20x+25$.
I :: m :: Parenthèse en facteur :: Factoriser $J=(x-3)(2x+1)+(x-3)(x+4)$. :: Quelle parenthèse se répète ? :: Réduisez le second facteur. :: Le facteur commun est $(x-3)$. ;; $J=(x-3)\big((2x+1)+(x+4)\big)$. ;; $J=(x-3)(3x+5)$.
I :: m :: Facteur commun avec un moins :: Factoriser $K=(x+4)(3x-1)-(x+4)(x-6)$. :: Mettez (x+4) en facteur. :: Attention au signe devant la seconde parenthèse. :: $K=(x+4)\big((3x-1)-(x-6)\big)$. ;; $(3x-1)-(x-6)=2x+5$. ;; $K=(x+4)(2x+5)$.
I :: a :: Différence de carrés composée :: Factoriser $L=49x^2-100$. :: 49x² = (7x)². :: 100 = 10². :: $L=(7x)^2-10^2$. ;; $L=(7x-10)(7x+10)$.
I :: s :: Calcul mental astucieux :: Calculer $103\times97$ sans poser la multiplication. :: Écrivez les deux facteurs autour de 100. :: (a+b)(a−b). :: $103=100+3$ et $97=100-3$. ;; Le produit vaut $100^2-3^2$. ;; $103\times97=9\,991$.
I :: c :: Aire d'un cadre :: Un carré de côté $x+4$ contient un carré de côté $x$ (en cm). Exprimer l'aire comprise entre les deux sous forme développée, puis la calculer pour $x=6$. :: Soustrayez les aires. :: Développez (x+4)². :: L'aire vaut $(x+4)^2-x^2$. ;; $(x+4)^2=x^2+8x+16$, donc l'aire vaut $8x+16$. ;; Pour $x=6$ : $8\times6+16=64$ cm².
I :: d :: Somme de deux impairs consécutifs :: Démontrer que la somme de deux nombres impairs consécutifs est un multiple de $4$. :: Écrivez-les 2n+1 et 2n+3. :: Factorisez par 4. :: Deux impairs consécutifs s'écrivent $2n+1$ et $2n+3$ avec $n$ entier. ;; Leur somme vaut $4n+4$. ;; $4n+4=4(n+1)$ : c'est un multiple de $4$.
I :: p :: Le signe moins oublié :: Un élève écrit $10-(3x-4)=6-3x$. Corriger son erreur. :: Le moins porte sur les deux termes. :: Vérifiez avec x = 0. :: Pour $x=0$, le membre de gauche vaut $14$ et celui de droite $6$ : l'égalité est fausse. ;; $-(3x-4)=-3x+4$. ;; Donc $10-(3x-4)=14-3x$.
A :: s :: Factoriser puis développer :: On pose $M=(3x-2)^2-25$. Développer $M$, puis le factoriser. :: 25 = 5². :: Utilisez a² − b² avec a = 3x − 2. :: Développement : $(3x-2)^2=9x^2-12x+4$, donc $M=9x^2-12x-21$. ;; Factorisation : $M=(3x-2-5)(3x-2+5)$. ;; $M=(3x-7)(3x+3)=3(3x-7)(x+1)$. Vérification pour $x=0$ : $(-7)\times3=-21$.
A :: d :: Le carré du milieu :: Trois entiers consécutifs sont notés $n-1$, $n$, $n+1$. Démontrer que le carré de celui du milieu dépasse toujours de $1$ le produit des deux autres. :: Calculez (n−1)(n+1). :: C'est une différence de carrés. :: $(n-1)(n+1)=n^2-1$. ;; La différence $n^2-(n^2-1)$ vaut $1$. ;; Le carré du nombre du milieu dépasse donc de $1$ le produit des deux autres.
A :: d :: Différence de carrés consécutifs :: Démontrer que la différence des carrés de deux entiers consécutifs est un nombre impair égal à leur somme. :: Notez n et n+1. :: Développez (n+1)². :: $(n+1)^2-n^2=n^2+2n+1-n^2$. ;; Il reste $2n+1$, qui est impair. ;; Or $n+(n+1)=2n+1$ : la différence des carrés est égale à la somme des deux entiers.
A :: s :: Deux rectangles :: Un rectangle a pour dimensions $x+7$ et $x-2$, un autre $x+1$ et $x+3$ (en cm, avec $x>2$). Pour quelle valeur de $x$ ont-ils la même aire ? :: Développez les deux aires. :: Les termes en x² s'éliminent. :: Aire 1 : $(x+7)(x-2)=x^2+5x-14$. ;; Aire 2 : $(x+1)(x+3)=x^2+4x+3$. ;; L'égalité des aires donne $5x-14=4x+3$, soit $x=17$. ;; Comme $17>2$, la solution convient : les deux aires valent alors $360$ cm².
`);
})();
