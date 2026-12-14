/* 3ème (brevet) — Équations, fonctions, proportionnalité, statistiques et probabilités.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const brevet = window.MathEvoBrevet;
const C = "Nombres et calculs", F = "Fonctions et données";

/* ───────── Équations ───────── */
brevet(C, {
  id: "b3-equations", title: "Équations",
  summary: "Équations du premier degré, équation produit nul, équation x² = a et mise en équation.",
  needs: ["b3-litteral"],
  defs: [
    ["Équation", R`Une égalité contenant un nombre inconnu, noté par une lettre.`],
    ["Solution", R`Une valeur de l'inconnue pour laquelle l'égalité est vraie.`],
    ["Résoudre", R`Trouver toutes les solutions.`]
  ],
  props: [
    R`On ne change pas les solutions en ajoutant ou retranchant un même nombre aux deux membres.`,
    R`On ne change pas les solutions en multipliant ou divisant les deux membres par un même nombre non nul.`,
    R`Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.`,
    R`L'équation $x^2=a$ a deux solutions $-\sqrt a$ et $\sqrt a$ si $a>0$, une seule ($0$) si $a=0$, aucune si $a<0$.`
  ],
  theorems: [
    ["Équation du premier degré", R`Si $a\neq0$, l'équation $ax+b=0$ a une unique solution : $x=-\dfrac ba$.`, [
      ["On isole", R`$ax+b=0$ équivaut à $ax=-b$, en retranchant $b$ aux deux membres.`],
      ["On divise", R`Comme $a\neq0$, on peut diviser par $a$ : $x=-\dfrac ba$. Toutes les étapes sont réversibles.`]]],
    ["Équation produit nul", R`$A\times B=0$ si et seulement si $A=0$ ou $B=0$.`, [
      ["Sens réciproque", R`Si l'un des facteurs est nul, le produit est nul.`],
      ["Sens direct", R`Supposons $AB=0$ et $A\neq0$. En divisant par $A$, on obtient $B=0$.`]]]
  ],
  sections: [
    ["Tester une valeur", R`Pour savoir si un nombre est solution, on remplace l'inconnue par ce nombre dans chaque membre, séparément, puis on compare. Pour $3x-1=x+5$ et $x=3$ : à gauche $8$, à droite $8$. Donc $3$ est solution.`],
    ["Résoudre pas à pas", R`On regroupe les termes en $x$ d'un côté et les nombres de l'autre, puis on divise. $7x-4=3x+10$ donne $4x=14$, puis $x=\dfrac72$. Chaque ligne est équivalente à la précédente.`],
    ["Parenthèses et fractions", R`On développe d'abord les parenthèses. Avec des dénominateurs, on multiplie les deux membres par un multiple commun : $\dfrac x3+\dfrac12=2$ devient $2x+3=12$.`],
    ["Produit nul", R`Pour $(2x-5)(x+3)=0$, on écrit $2x-5=0$ ou $x+3=0$, d'où $x=\dfrac52$ ou $x=-3$. On ne développe surtout pas.`],
    ["L'équation x² = a", R`$x^2=25$ a deux solutions, $5$ et $-5$. En géométrie, une longueur est positive : on ne garde alors que la solution positive. $x^2=-4$ n'a aucune solution car un carré n'est jamais négatif.`],
    ["Mettre un problème en équation", R`Quatre étapes : choisir l'inconnue et dire ce qu'elle représente (avec son unité) ; traduire l'énoncé par une équation ; la résoudre ; conclure par une phrase en vérifiant que la solution a un sens.`]
  ],
  methods: [
    R`Vérifier la solution trouvée dans l'équation de départ.`,
    R`Devant un carré, se ramener à un produit nul : $x^2-9=0$ équivaut à $(x-3)(x+3)=0$.`,
    R`Toujours conclure un problème par une phrase avec l'unité.`
  ],
  errors: [
    R`Changer un terme de membre sans changer son signe.`,
    R`Oublier la solution négative de $x^2=a$.`,
    R`Écrire « $AB=6$ donc $A=6$ ou $B=6$ » : la règle ne vaut que pour un produit égal à $0$.`
  ],
  counter: [
    R`$x+1=x+2$ n'a aucune solution.`,
    R`$2(x+3)=2x+6$ est vraie pour tous les nombres : elle a une infinité de solutions.`
  ],
  example: R`Résoudre $5x+8=2x-7$. On a $3x=-15$, donc $x=-5$. Vérification : $5\times(-5)+8=-17$ et $2\times(-5)-7=-17$.`,
  cards: [
    [R`Solution de $ax+b=0$ avec $a\neq0$`, R`$x=-\dfrac ba$`],
    ["Produit nul", "A × B = 0 équivaut à A = 0 ou B = 0."],
    [R`Solutions de $x^2=a$ avec $a>0$`, R`$\sqrt a$ et $-\sqrt a$.`],
    [R`Solutions de $x^2=-1$`, "Aucune."],
    ["Que signifie résoudre ?", "Trouver toutes les valeurs qui rendent l'égalité vraie."],
    ["Première étape d'un problème", "Choisir et nommer l'inconnue."]
  ],
  auto: [
    [R`Résoudre $x+9=4$.`, R`$x=-5$`], [R`Résoudre $5x=35$.`, R`$x=7$`], [R`Résoudre $-2x=14$.`, R`$x=-7$`], [R`Résoudre $3x-4=11$.`, R`$x=5$`],
    [R`Résoudre $\dfrac x4=3$.`, R`$x=12$`], [R`Résoudre $(x-2)(x+8)=0$.`, R`$x=2$ ou $x=-8$`], [R`Résoudre $x^2=81$.`, R`$x=9$ ou $x=-9$`], [R`$4$ est-il solution de $2x+1=9$ ?`, R`Oui : $2\times4+1=9$.`],
    [R`Résoudre $x^2=7$.`, R`$x=\sqrt7$ ou $x=-\sqrt7$`], [R`Résoudre $2x+5=2x-1$.`, R`Aucune solution.`], [R`Résoudre $7-x=2$.`, R`$x=5$`]
  ]
}, R`
I :: s :: Les billets de spectacle :: Un théâtre a vendu $250$ billets pour une recette de $2\,230$ €. Un billet plein tarif coûte $10$ € et un billet réduit $7$ €. Combien de billets de chaque sorte ont été vendus ? :: Notez x le nombre de billets à plein tarif. :: Le nombre de billets réduits est 250 − x. :: **Inconnue.** Soit $x$ le nombre de billets à plein tarif ; il y a alors $250-x$ billets à tarif réduit. ;; **Équation.** La recette s'écrit $10x+7(250-x)=2\,230$. ;; **Développement.** $10x+1\,750-7x=2\,230$, donc $3x+1\,750=2\,230$. ;; **Résolution.** $3x=480$, donc $x=160$. ;; **Vérification.** $250-160=90$ et $160\times10+90\times7=1\,600+630=2\,230$. ;; **Conclusion.** $160$ billets à plein tarif et $90$ billets à tarif réduit ont été vendus.
F :: c :: Tester une solution :: Le nombre $-2$ est-il solution de $x^2+3x=4x+6$ ? :: Calculez chaque membre séparément. :: Attention au carré d'un négatif. :: Membre de gauche : $(-2)^2+3\times(-2)=4-6=-2$. ;; Membre de droite : $4\times(-2)+6=-2$. ;; Les deux membres sont égaux : $-2$ est solution.
F :: a :: Équation à une étape :: Résoudre $-4x=26$. :: Divisez les deux membres. :: Le résultat peut être un décimal négatif. :: On divise les deux membres par $-4$, qui est non nul. ;; $x=\dfrac{26}{-4}=-6{,}5$. ;; La solution est $-6{,}5$.
F :: a :: Inconnue des deux côtés :: Résoudre $8x-5=3x+20$. :: Regroupez les x à gauche. :: Puis les nombres à droite. :: $8x-3x=20+5$. ;; $5x=25$. ;; $x=5$. Vérification : $35=35$.
F :: a :: Avec parenthèses :: Résoudre $4(x-3)=2x+1$. :: Développez d'abord. :: Puis isolez x. :: $4x-12=2x+1$. ;; $2x=13$. ;; $x=\dfrac{13}{2}=6{,}5$.
F :: a :: Avec une fraction :: Résoudre $\dfrac{x}{5}-2=1$. :: Ajoutez 2. :: Puis multipliez par 5. :: $\dfrac x5=3$. ;; En multipliant par $5$ : $x=15$. ;; La solution est $15$.
F :: a :: Produit nul simple :: Résoudre $(x+7)(x-4)=0$. :: Un produit nul a un facteur nul. :: Résolvez deux équations. :: $x+7=0$ ou $x-4=0$. ;; $x=-7$ ou $x=4$. ;; L'équation a deux solutions : $-7$ et $4$.
F :: a :: Carré égal à un nombre :: Résoudre $x^2=144$ puis $x^2=-9$. :: Un carré est positif ou nul. :: N'oubliez pas la solution négative. :: $144>0$ : les solutions sont $12$ et $-12$. ;; Un carré n'est jamais négatif. ;; $x^2=-9$ n'a aucune solution.
F :: m :: Mise en équation rapide :: Le triple d'un nombre augmenté de $8$ vaut $35$. Quel est ce nombre ? :: Notez x le nombre. :: Triple : 3x. :: L'énoncé se traduit par $3x+8=35$. ;; $3x=27$. ;; Le nombre est $9$.
I :: a :: Développer des deux côtés :: Résoudre $5(2x+1)-3(x-2)=4x-1$. :: Développez avec soin. :: Réduisez avant de regrouper. :: $10x+5-3x+6=4x-1$. ;; $7x+11=4x-1$. ;; $3x=-12$, donc $x=-4$.
I :: a :: Deux fractions :: Résoudre $\dfrac{x}{3}+\dfrac{x}{4}=14$. :: Multipliez tout par 12. :: Puis réduisez. :: En multipliant par $12$ : $4x+3x=168$. ;; $7x=168$. ;; $x=24$. Vérification : $8+6=14$.
I :: m :: Produit nul avec coefficients :: Résoudre $(3x+2)(5-2x)=0$. :: Ne développez pas. :: Chaque facteur est du premier degré. :: $3x+2=0$ ou $5-2x=0$. ;; $x=-\dfrac23$ ou $x=\dfrac52$. ;; Les solutions sont $-\dfrac23$ et $\dfrac52$.
I :: m :: Factoriser pour résoudre :: Résoudre $x^2-49=0$. :: Reconnaissez une différence de carrés. :: Puis un produit nul. :: $x^2-49=(x-7)(x+7)$. ;; Le produit est nul si $x=7$ ou $x=-7$. ;; Les solutions sont $7$ et $-7$.
I :: m :: Facteur commun caché :: Résoudre $x^2=6x$. :: Ne divisez pas par x. :: Ramenez tout d'un côté. :: L'équation équivaut à $x^2-6x=0$, soit $x(x-6)=0$. ;; $x=0$ ou $x=6$. ;; Diviser par $x$ aurait fait perdre la solution $0$.
I :: s :: Les âges :: Un père a $42$ ans et sa fille $12$ ans. Dans combien d'années l'âge du père sera-t-il le double de celui de sa fille ? :: Notez n le nombre d'années. :: Les deux vieillissent de n. :: Dans $n$ années, ils auront $42+n$ et $12+n$ ans. ;; L'équation est $42+n=2(12+n)$. ;; $42+n=24+2n$, donc $n=18$. ;; Dans $18$ ans : $60$ ans et $30$ ans.
I :: s :: Le rectangle et son périmètre :: La longueur d'un rectangle dépasse sa largeur de $7$ cm et son périmètre mesure $54$ cm. Trouver ses dimensions. :: Notez x la largeur. :: Le périmètre est deux fois la somme. :: Si la largeur est $x$, la longueur est $x+7$. ;; $2(x+x+7)=54$, soit $4x+14=54$. ;; $x=10$ : le rectangle mesure $10$ cm sur $17$ cm.
I :: s :: Deux abonnements :: Abonnement A : $12$ € puis $2$ € par séance. Abonnement B : $3{,}50$ € par séance sans frais fixes. Pour combien de séances les deux coûtent-ils le même prix ? :: Écrivez chaque prix en fonction de x. :: Égalisez. :: Pour $x$ séances, A coûte $12+2x$ et B coûte $3{,}5x$. ;; $12+2x=3{,}5x$ donne $1{,}5x=12$. ;; $x=8$ : pour $8$ séances, les deux coûtent $28$ €.
I :: p :: Résolution fausse :: Un élève écrit : « $3x+4=10$ donc $3x=14$ ». Trouver l'erreur et résoudre. :: Que fait-on au 4 ? :: On le retranche. :: L'élève a ajouté $4$ à droite alors qu'il fallait le retrancher aux deux membres. ;; $3x=10-4=6$. ;; $x=2$.
A :: s :: Aire égale :: Un carré a pour côté $x+3$ et un rectangle a pour dimensions $x$ et $x+10$ (en cm). Pour quelle valeur de $x$ ont-ils la même aire ? :: Développez les deux aires. :: Les x² s'annulent. :: Aire du carré : $(x+3)^2=x^2+6x+9$. ;; Aire du rectangle : $x(x+10)=x^2+10x$. ;; L'égalité donne $6x+9=10x$, donc $x=\dfrac94=2{,}25$. ;; Cette longueur est positive : elle convient.
A :: m :: Carré d'une expression :: Résoudre $(x-4)^2=25$. :: Si un carré vaut 25, le nombre vaut 5 ou −5. :: Deux équations. :: $(x-4)^2=25$ équivaut à $x-4=5$ ou $x-4=-5$. ;; $x=9$ ou $x=-1$. ;; Vérification : $5^2=25$ et $(-5)^2=25$.
A :: s :: Trois nombres consécutifs :: La somme de trois entiers consécutifs est $2\,028$. Quels sont ces nombres ? :: Notez n celui du milieu. :: Les autres sont n−1 et n+1. :: Les trois nombres sont $n-1$, $n$ et $n+1$, de somme $3n$. ;; $3n=2\,028$, donc $n=676$. ;; Ce sont $675$, $676$ et $677$.
A :: d :: Équation produit puis facteur commun :: Résoudre $(2x-1)(x+3)=(2x-1)(4-x)$. :: Ramenez tout d'un côté. :: Factorisez par (2x−1). :: L'équation équivaut à $(2x-1)\big((x+3)-(4-x)\big)=0$. ;; Soit $(2x-1)(2x-1)=0$. ;; Donc $2x-1=0$ : l'unique solution est $x=\dfrac12$.
A :: s :: La course :: Nino part à vélo à $15$ km/h. Une demi-heure plus tard, Sacha part du même endroit, sur la même route, à $20$ km/h. Après combien de temps Sacha rattrape-t-il Nino ? :: Notez t la durée de Sacha en heures. :: Nino roule depuis t + 0,5 heures. :: Au bout de $t$ heures après son départ, Sacha a parcouru $20t$ km et Nino $15(t+0{,}5)$ km. ;; $20t=15t+7{,}5$. ;; $t=1{,}5$ : Sacha rattrape Nino après $1$ h $30$, à $30$ km du départ.
`);

/* ───────── Notion de fonction ───────── */
brevet(F, {
  id: "b3-fonctions", title: "Notion de fonction",
  summary: "Image, antécédent, tableau de valeurs et lecture d'une courbe.",
  needs: ["b3-litteral"],
  defs: [
    ["Fonction", R`Un procédé qui, à un nombre $x$, associe un unique nombre noté $f(x)$. On écrit $f:x\mapsto f(x)$.`],
    ["Image", R`$f(a)$ est l'image de $a$ par $f$.`],
    ["Antécédent", R`Un antécédent de $b$ est un nombre $a$ tel que $f(a)=b$.`],
    ["Courbe représentative", R`L'ensemble des points de coordonnées $(x;f(x))$.`]
  ],
  props: [
    R`Un nombre a exactement une image.`,
    R`Un nombre peut avoir zéro, un ou plusieurs antécédents.`,
    R`Sur un graphique, l'image de $a$ se lit sur l'axe des ordonnées à partir de l'abscisse $a$.`,
    R`Les antécédents de $b$ sont les abscisses des points de la courbe d'ordonnée $b$.`
  ],
  theorems: [
    ["Point et courbe", R`Le point $M(a;b)$ appartient à la courbe de $f$ si et seulement si $f(a)=b$.`, [
      ["Définition", R`La courbe de $f$ est formée des points $(x;f(x))$.`],
      ["Conséquence", R`$M(a;b)$ est de cette forme exactement lorsque $x=a$ et $f(a)=b$.`]]],
    ["Antécédents par la fonction carré", R`Par $f:x\mapsto x^2$, un nombre strictement positif $b$ a deux antécédents, $0$ en a un, un nombre négatif n'en a aucun.`, [
      ["Équation", R`Chercher les antécédents de $b$, c'est résoudre $x^2=b$.`],
      ["Conclusion", R`Cette équation a deux solutions si $b>0$, une si $b=0$, aucune si $b<0$.`]]]
  ],
  sections: [
    ["Comprendre une fonction", R`Une fonction est comme une machine : on entre un nombre, elle en sort un seul. Avec $f(x)=3x-2$, l'entrée $4$ donne la sortie $10$. On écrit $f(4)=10$.`],
    ["Image et antécédent", R`Dans $f(4)=10$, $10$ est l'image de $4$ et $4$ est un antécédent de $10$. Pour calculer une image on remplace $x$ ; pour chercher un antécédent on résout une équation.`],
    ["Tableau de valeurs", R`La première ligne contient les valeurs de $x$, la seconde les images. On lit une image de haut en bas et un antécédent de bas en haut.`],
    ["Lire un graphique", R`Les valeurs de $x$ sont en abscisse (axe horizontal), les images en ordonnée (axe vertical). Une lecture graphique donne une valeur approchée ; seul le calcul la confirme.`],
    ["Plusieurs antécédents", R`Avec $g(x)=x^2$, on a $g(3)=9$ et $g(-3)=9$ : le nombre $9$ a deux antécédents. En revanche, $3$ n'a qu'une image.`],
    ["Le tableur", R`Dans une feuille de calcul, la formule $=3*A2-2$ saisie en $B2$ calcule l'image du nombre écrit en $A2$. En la recopiant vers le bas, chaque ligne utilise sa propre cellule de la colonne $A$.`]
  ],
  methods: [
    R`Pour une image : remplacer $x$ par le nombre, avec des parenthèses s'il est négatif.`,
    R`Pour un antécédent : écrire et résoudre l'équation $f(x)=b$.`,
    R`Pour vérifier qu'un point est sur la courbe : calculer l'image de son abscisse.`
  ],
  errors: [
    R`Confondre image et antécédent.`,
    R`Écrire $f(-2)=-2^2$ pour $f(x)=x^2$ au lieu de $(-2)^2=4$.`,
    R`Inverser abscisse et ordonnée.`
  ],
  counter: [
    R`Par $x\mapsto x^2$, le nombre $-4$ n'a aucun antécédent.`,
    R`Une courbe verticale ne représente pas une fonction : un nombre aurait plusieurs images.`
  ],
  example: R`Pour $f(x)=x^2-1$ : $f(3)=8$ et les antécédents de $8$ sont $3$ et $-3$.`,
  cards: [
    [R`Dans $f(a)=b$, que représente $b$ ?`, R`L'image de $a$.`],
    [R`Dans $f(a)=b$, que représente $a$ ?`, R`Un antécédent de $b$.`],
    ["Combien d'images a un nombre ?", "Exactement une."],
    ["Combien d'antécédents ?", "Aucun, un ou plusieurs."],
    ["Lire une image sur un graphique", "Partir de l'abscisse, lire l'ordonnée."],
    ["Trouver un antécédent par le calcul", "Résoudre f(x) = b."],
    ["Point sur la courbe de f", R`$(a;f(a))$`]
  ],
  auto: [
    [R`$f(x)=2x+5$. Image de $3$ ?`, R`$11$`], [R`$f(x)=2x+5$. Antécédent de $1$ ?`, R`$-2$`], [R`$g(x)=x^2$. $g(-6)$ ?`, R`$36$`], [R`$g(x)=x^2$. Antécédents de $49$ ?`, R`$-7$ et $7$`],
    [R`$h(x)=4-x$. $h(-1)$ ?`, R`$5$`], [R`$(2;7)$ est-il sur la courbe de $x\mapsto 3x+1$ ?`, R`Oui : $3\times2+1=7$.`], [R`$f(x)=\dfrac{x}{2}-3$. $f(8)$ ?`, R`$1$`], [R`$f(0)$ pour $f(x)=5x-9$ ?`, R`$-9$`],
    [R`Antécédent de $0$ par $x\mapsto x-6$ ?`, R`$6$`], [R`Si $f(5)=-2$, quelle est l'image de $5$ ?`, R`$-2$`]
  ]
}, R`
I :: s :: La trajectoire du ballon :: La hauteur (en m) d'un ballon après $t$ secondes est $h(t)=-5t^2+10t+2$, pour $t\ge0$ tant que $h(t)\ge0$. Calculer $h(0)$, $h(1)$ et $h(2)$, puis donner un antécédent de $7$. :: Remplacez t par sa valeur. :: Regardez vos résultats. :: **Au départ.** $h(0)=2$ : le ballon part à $2$ m de hauteur. ;; **Après 1 s.** $h(1)=-5+10+2=7$. ;; **Après 2 s.** $h(2)=-5\times4+20+2=2$. ;; **Antécédent.** Comme $h(1)=7$, le nombre $1$ est un antécédent de $7$ : le ballon est à $7$ m au bout d'une seconde.
F :: a :: Calculer des images :: Soit $f(x)=4x-7$. Calculer $f(2)$, $f(-1)$ et $f(0)$. :: Remplacez x. :: Parenthèses pour le négatif. :: $f(2)=4\times2-7=1$. ;; $f(-1)=4\times(-1)-7=-11$. ;; $f(0)=-7$.
F :: a :: Chercher un antécédent :: Soit $f(x)=4x-7$. Déterminer l'antécédent de $13$. :: Résolvez une équation. :: f(x) = 13. :: On résout $4x-7=13$. ;; $4x=20$. ;; L'antécédent de $13$ est $5$.
F :: c :: Vocabulaire :: Sachant que $g(-3)=8$, compléter : « … est l'image de … par $g$ » et « … est un antécédent de … ». :: L'image est le résultat. :: L'antécédent est l'entrée. :: Le résultat de la fonction est $8$. ;; $8$ est l'image de $-3$ par $g$. ;; $-3$ est un antécédent de $8$.
F :: a :: Fonction avec un carré :: Soit $g(x)=x^2+3x$. Calculer $g(-4)$. :: Mettez des parenthèses. :: (−4)² = 16. :: $g(-4)=(-4)^2+3\times(-4)$. ;; $g(-4)=16-12$. ;; $g(-4)=4$.
F :: a :: Lire un tableau :: Tableau de valeurs : $x$ vaut $-2,-1,0,1,2$ et $f(x)$ vaut $5,2,1,2,5$. Donner l'image de $-1$ et les antécédents de $5$ dans le tableau. :: L'image se lit sous x. :: Les antécédents au-dessus de 5. :: Sous $x=-1$ on lit $2$ : l'image de $-1$ est $2$. ;; La valeur $5$ apparaît sous $-2$ et sous $2$. ;; Les antécédents de $5$ lus dans le tableau sont $-2$ et $2$.
F :: c :: Point sur une courbe :: Le point $A(3;11)$ appartient-il à la courbe de $h:x\mapsto x^2+2$ ? Et $B(-1;1)$ ? :: Calculez l'image de l'abscisse. :: Comparez avec l'ordonnée. :: $h(3)=11$ : $A$ est sur la courbe. ;; $h(-1)=1+2=3$. ;; $3\neq1$ : $B$ n'est pas sur la courbe.
F :: m :: Programme et fonction :: Programme : choisir un nombre, le multiplier par $-2$, puis ajouter $9$. Écrire la fonction $p$ correspondante et calculer $p(6)$. :: Suivez l'ordre. :: p(x) = … :: Le programme donne $p(x)=-2x+9$. ;; $p(6)=-12+9$. ;; $p(6)=-3$.
F :: p :: Image ou antécédent :: Pour $f(x)=2x$, un élève dit que l'image de $10$ est $5$. Corriger. :: L'image s'obtient en appliquant f. :: 5 est autre chose. :: L'image de $10$ est $f(10)=20$. ;; Le nombre $5$ vérifie $f(5)=10$. ;; $5$ est l'antécédent de $10$, pas son image.
I :: a :: Antécédents par un carré :: Soit $g(x)=x^2-5$. Déterminer les antécédents de $20$. :: Résolvez g(x) = 20. :: N'oubliez pas le négatif. :: On résout $x^2-5=20$. ;; $x^2=25$. ;; Les antécédents de $20$ sont $-5$ et $5$.
I :: a :: Antécédents par un produit :: Soit $k(x)=(x-2)(x+6)$. Déterminer les antécédents de $0$. :: Équation produit nul. :: Ne développez pas. :: $k(x)=0$ équivaut à $x-2=0$ ou $x+6=0$. ;; $x=2$ ou $x=-6$. ;; Les antécédents de $0$ sont $2$ et $-6$.
I :: c :: Formule de tableur :: En $A2$ on écrit $-3$, et en $B2$ la formule $=A2*A2+4*A2$. Qu'affiche $B2$ ? Écrire la fonction calculée. :: A2 désigne le nombre de la cellule. :: Remplacez par −3. :: La formule calcule $f(x)=x^2+4x$. ;; $f(-3)=9-12$. ;; La cellule affiche $-3$.
I :: s :: Aire en fonction du côté :: Un rectangle a un périmètre de $20$ cm et une largeur $x$. Exprimer son aire $A(x)$, préciser les valeurs possibles de $x$, puis calculer $A(3)$ et $A(5)$. :: La longueur vaut 10 − x. :: Une longueur est positive. :: La somme longueur + largeur vaut $10$, donc la longueur est $10-x$, avec $0<x<10$. ;; $A(x)=x(10-x)$. ;; $A(3)=21$ cm² et $A(5)=25$ cm².
I :: s :: Course en taxi :: Le prix d'une course est $p(d)=1{,}8d+4$ euros pour $d$ km. Quel est le prix de $15$ km ? Quelle distance parcourt-on avec $40$ € ? :: Une image puis un antécédent. :: Résolvez p(d) = 40. :: $p(15)=1{,}8\times15+4=31$ €. ;; On résout $1{,}8d+4=40$, soit $1{,}8d=36$. ;; $d=20$ km.
I :: m :: Comparer deux fonctions :: Soit $f(x)=5x-2$ et $g(x)=2x+10$. Pour quel nombre ont-elles la même image ? :: Résolvez f(x) = g(x). :: Puis calculez l'image. :: $5x-2=2x+10$ donne $3x=12$. ;; $x=4$. ;; L'image commune est $f(4)=18$.
I :: c :: Courbe et axes :: La courbe de $f(x)=2x-6$ coupe-t-elle les axes ? En quels points ? :: Axe vertical : x = 0. :: Axe horizontal : f(x) = 0. :: $f(0)=-6$ : elle coupe l'axe des ordonnées en $(0;-6)$. ;; $f(x)=0$ donne $x=3$. ;; Elle coupe l'axe des abscisses en $(3;0)$.
I :: d :: Image d'une somme :: Soit $f(x)=x^2$. A-t-on $f(2+3)=f(2)+f(3)$ ? Conclure. :: Calculez les deux côtés. :: Un contre-exemple suffit. :: $f(5)=25$. ;; $f(2)+f(3)=4+9=13$. ;; Les résultats diffèrent : en général $f(a+b)\neq f(a)+f(b)$.
I :: a :: Fonction avec quotient :: Soit $q(x)=\dfrac{6}{x-2}$. Quel nombre n'a pas d'image ? Calculer $q(5)$ et l'antécédent de $3$. :: On ne divise pas par zéro. :: Résolvez 6/(x−2) = 3. :: Le dénominateur s'annule pour $x=2$ : $2$ n'a pas d'image. ;; $q(5)=\dfrac63=2$. ;; $\dfrac6{x-2}=3$ donne $x-2=2$, donc $x=4$.
A :: s :: Aire maximale observée :: Avec $A(x)=x(10-x)$, montrer que $25-A(x)=(x-5)^2$. En déduire la plus grande aire possible. :: Développez les deux expressions. :: Un carré est positif. :: $25-A(x)=25-10x+x^2$. ;; $(x-5)^2=x^2-10x+25$ : les deux expressions sont égales. ;; Comme $(x-5)^2\ge0$, on a $A(x)\le25$. ;; La valeur $25$ cm² est atteinte pour $x=5$ : le rectangle est un carré.
A :: m :: Antécédents et factorisation :: Soit $m(x)=x^2+4x$. Déterminer les antécédents de $0$, puis vérifier que $-1$ et $-3$ sont des antécédents de $-3$. :: Factorisez par x. :: Calculez m(−1) et m(−3). :: $x^2+4x=x(x+4)=0$ donne $x=0$ ou $x=-4$. ;; $m(-1)=1-4=-3$. ;; $m(-3)=9-12=-3$.
A :: d :: Toujours la même différence :: Soit $f(x)=7x+2$. Montrer que $f(x+1)-f(x)$ ne dépend pas de $x$. :: Calculez f(x+1). :: Remplacez x par x + 1 entre parenthèses. :: $f(x+1)=7(x+1)+2=7x+9$. ;; $f(x+1)-f(x)=7x+9-7x-2$. ;; La différence vaut $7$ pour tout $x$.
A :: s :: Retrouver la formule :: Une fonction de la forme $f(x)=x^2+c$ vérifie $f(4)=9$. Trouver $c$ puis les antécédents de $-3$. :: Utilisez f(4) = 9. :: Résolvez ensuite x² + c = −3. :: $16+c=9$, donc $c=-7$. ;; $x^2-7=-3$ donne $x^2=4$. ;; Les antécédents de $-3$ sont $-2$ et $2$.
`);

/* ───────── Fonctions linéaires et affines ───────── */
brevet(F, {
  id: "b3-affines", title: "Fonctions linéaires et affines",
  summary: "Coefficient directeur, ordonnée à l'origine, droites et lien avec la proportionnalité.",
  needs: ["b3-fonctions"],
  defs: [
    ["Fonction affine", R`$f(x)=ax+b$, où $a$ et $b$ sont des nombres fixés.`],
    ["Fonction linéaire", R`$f(x)=ax$ : c'est le cas $b=0$. Elle traduit une situation de proportionnalité.`],
    ["Coefficient directeur et ordonnée à l'origine", R`Dans $y=ax+b$, $a$ est le coefficient directeur (la pente) et $b$ l'ordonnée à l'origine.`]
  ],
  props: [
    R`La courbe d'une fonction affine est une droite ; celle d'une fonction linéaire passe par l'origine.`,
    R`Quand $x$ augmente de $1$, $f(x)$ varie de $a$.`,
    R`Si $a>0$ la droite monte, si $a<0$ elle descend, si $a=0$ elle est horizontale.`,
    R`Augmenter de $t\,\%$, c'est multiplier par $1+\dfrac t{100}$ : c'est une fonction linéaire.`
  ],
  theorems: [
    ["Accroissements proportionnels", R`Si $f(x)=ax+b$, alors pour deux nombres distincts $x_1$ et $x_2$ : $a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.`, [
      ["Différence", R`$f(x_2)-f(x_1)=ax_2+b-ax_1-b=a(x_2-x_1)$.`],
      ["Division", R`Comme $x_2\neq x_1$, on divise par $x_2-x_1$ et l'on obtient $a$.`]]],
    ["Ordonnée à l'origine", R`La droite d'équation $y=ax+b$ coupe l'axe des ordonnées au point $(0;b)$.`, [
      ["Abscisse nulle", R`Les points de l'axe des ordonnées ont pour abscisse $0$.`],
      ["Calcul", R`Pour $x=0$, $y=a\times0+b=b$.`]]]
  ],
  sections: [
    ["Reconnaître une fonction affine", R`$3x-5$, $-x$, $7$ et $\dfrac x4+1$ sont des fonctions affines. $x^2$ ou $\dfrac1x$ n'en sont pas. On identifie $a$, le nombre qui multiplie $x$, et $b$, le terme constant.`],
    ["Tracer une droite", R`Deux points suffisent. On choisit deux valeurs de $x$ éloignées, on calcule leurs images, on place les points et on trace la droite. Un troisième point sert de contrôle.`],
    ["Lire a et b sur un graphique", R`$b$ se lit où la droite coupe l'axe vertical. Pour $a$, on part d'un point de la droite, on avance de $1$ vers la droite et on compte de combien on monte (positif) ou descend (négatif).`],
    ["Déterminer la fonction", R`Avec deux images, on calcule $a$ comme quotient des variations, puis $b$ à l'aide d'un des points. Si $f(1)=5$ et $f(4)=14$ : $a=\dfrac{14-5}{4-1}=3$ puis $b=5-3=2$.`],
    ["Linéaire et proportionnalité", R`Une fonction linéaire conserve la proportionnalité : $f(2x)=2f(x)$. Son coefficient est le coefficient de proportionnalité. Une réduction de $30\,\%$ se traduit par $x\mapsto0{,}7x$.`],
    ["Comparer deux tarifs", R`Chaque tarif devient une fonction affine. Résoudre $f(x)=g(x)$ donne le point d'égalité ; la droite la plus basse correspond au tarif le moins cher.`]
  ],
  methods: [
    R`Écrire la fonction sous la forme $ax+b$ pour lire $a$ et $b$.`,
    R`Pour retrouver $a$, diviser la variation des images par celle des antécédents, dans le même ordre.`,
    R`Vérifier la formule trouvée avec les deux points de départ.`
  ],
  errors: [
    R`Confondre $a$ et $b$ en lisant un graphique.`,
    R`Croire qu'une fonction affine avec $b\neq0$ traduit une proportionnalité.`,
    R`Penser qu'une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ redonne le prix de départ.`
  ],
  counter: [
    R`$f(x)=2x+1$ n'est pas linéaire : $f(2)=5$ alors que $2f(1)=6$.`,
    R`Deux baisses de $50\,\%$ ne donnent pas $100\,\%$ de baisse mais $75\,\%$.`
  ],
  example: R`La fonction affine telle que $f(0)=-1$ et $f(2)=5$ a $b=-1$ et $a=\dfrac{5-(-1)}{2}=3$ : $f(x)=3x-1$.`,
  cards: [
    ["Forme d'une fonction affine", R`$f(x)=ax+b$`],
    ["Forme d'une fonction linéaire", R`$f(x)=ax$`],
    ["Représentation d'une fonction linéaire", "Une droite passant par l'origine."],
    [R`Calcul de $a$ avec deux points`, R`$a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$`],
    ["Signe de a et allure", "a > 0 : la droite monte ; a < 0 : elle descend."],
    [R`Augmenter de $15\,\%$`, R`Multiplier par $1{,}15$.`],
    [R`Diminuer de $40\,\%$`, R`Multiplier par $0{,}6$.`]
  ],
  auto: [
    [R`Coefficient directeur de $y=-4x+9$ ?`, R`$-4$`], [R`Ordonnée à l'origine de $y=-4x+9$ ?`, R`$9$`], [R`$f(x)=5x$ est-elle linéaire ?`, R`Oui.`], [R`$f$ linéaire et $f(3)=12$ : $a$ ?`, R`$4$`],
    [R`La droite $y=3$ monte-t-elle ?`, R`Non, elle est horizontale.`], [R`$f(x)=2x-8$ : antécédent de $0$ ?`, R`$4$`], [R`Augmenter de $20\,\%$ revient à multiplier par ?`, R`$1{,}2$`], [R`Baisser de $5\,\%$ revient à multiplier par ?`, R`$0{,}95$`],
    [R`$f(0)=7$ et $a=-2$ : $f(x)$ ?`, R`$-2x+7$`], [R`$x\mapsto x^2$ est-elle affine ?`, R`Non.`]
  ]
}, R`
I :: s :: Salle d'escalade :: Formule A : $14$ € par séance. Formule B : une carte à $45$ € puis $9$ € par séance. Écrire le prix en fonction du nombre $x$ de séances, puis dire à partir de combien de séances la formule B est plus avantageuse. :: Deux fonctions : une linéaire, une affine. :: Cherchez quand les prix sont égaux. :: **Fonctions.** $a(x)=14x$ est linéaire et $b(x)=9x+45$ est affine. ;; **Égalité.** $14x=9x+45$ donne $x=9$. ;; **Comparaison.** Pour $x=10$, $a(10)=140$ et $b(10)=135$. ;; **Conclusion.** Les deux formules coûtent $126$ € pour $9$ séances ; la formule B est plus avantageuse à partir de $10$ séances.
F :: c :: Identifier a et b :: Pour $f(x)=7-3x$, donner $a$ et $b$ et dire si la droite monte ou descend. :: Écrivez sous la forme ax + b. :: Le signe de a donne le sens. :: $f(x)=-3x+7$. ;; $a=-3$ et $b=7$. ;; Comme $a<0$, la droite descend.
F :: a :: Image et antécédent affines :: Soit $f(x)=-2x+5$. Calculer $f(4)$ et l'antécédent de $11$. :: Remplacez puis résolvez. :: −2x + 5 = 11. :: $f(4)=-8+5=-3$. ;; $-2x+5=11$ donne $-2x=6$. ;; L'antécédent de $11$ est $-3$.
F :: a :: Fonction linéaire :: La fonction linéaire $g$ vérifie $g(5)=-20$. Donner $g(x)$ puis $g(-3)$. :: g(x) = ax. :: Calculez a. :: $a=\dfrac{-20}{5}=-4$. ;; $g(x)=-4x$. ;; $g(-3)=12$.
F :: c :: Linéaire ou affine :: Parmi $p(x)=3x$, $q(x)=3x+1$, $r(x)=x^2$, lesquelles sont affines ? linéaires ? :: Forme ax + b. :: Linéaire : b = 0. :: $p$ est affine et linéaire. ;; $q$ est affine mais pas linéaire, car $b=1$. ;; $r$ n'est pas affine : elle contient $x^2$.
F :: a :: Deux points pour tracer :: Pour tracer la droite de $f(x)=\dfrac12x-2$, donner deux points d'abscisses $0$ et $6$. :: Calculez les images. :: Les points sont (x ; f(x)). :: $f(0)=-2$ donne le point $(0;-2)$. ;; $f(6)=3-2=1$ donne le point $(6;1)$. ;; On trace la droite passant par ces deux points.
F :: a :: Hausse en pourcentage :: Un abonnement de $24$ € augmente de $15\,\%$. Écrire la fonction associée et calculer le nouveau prix. :: Coefficient multiplicateur. :: 1 + 15/100. :: Le coefficient est $1{,}15$, la fonction est $x\mapsto1{,}15x$. ;; $1{,}15\times24=27{,}6$. ;; Le nouveau prix est $27{,}60$ €.
F :: a :: Baisse en pourcentage :: Après une réduction de $30\,\%$, un article coûte $42$ €. Quel était son prix ? :: La fonction est x ↦ 0,7x. :: Cherchez un antécédent. :: On résout $0{,}7x=42$. ;; $x=\dfrac{42}{0{,}7}=60$. ;; L'article coûtait $60$ €.
F :: m :: Point sur la droite :: Le point $(4;3)$ est-il sur la droite d'équation $y=2x-5$ ? :: Calculez 2 × 4 − 5. :: Comparez avec 3. :: $2\times4-5=3$. ;; C'est l'ordonnée du point. ;; Le point appartient à la droite.
I :: a :: Retrouver la fonction affine :: La fonction affine $f$ vérifie $f(2)=1$ et $f(5)=10$. Déterminer $f(x)$. :: Calculez a. :: Puis b avec un point. :: $a=\dfrac{10-1}{5-2}=3$. ;; $f(2)=6+b=1$, donc $b=-5$. ;; $f(x)=3x-5$, et l'on a bien $f(5)=10$.
I :: a :: Pente négative :: Déterminer la fonction affine dont la droite passe par $(-1;6)$ et $(3;-2)$. :: Variation des ordonnées sur celle des abscisses. :: Puis l'ordonnée à l'origine. :: $a=\dfrac{-2-6}{3-(-1)}=\dfrac{-8}{4}=-2$. ;; $-2\times(-1)+b=6$ donne $b=4$. ;; $f(x)=-2x+4$.
I :: c :: Lecture graphique :: Une droite coupe l'axe des ordonnées en $(0;3)$ et passe par $(2;7)$. Donner la fonction. :: b se lit sur l'axe. :: De 0 à 2 on monte de 4. :: $b=3$. ;; $a=\dfrac{7-3}{2-0}=2$. ;; $f(x)=2x+3$.
I :: s :: Évolutions successives :: Un prix de $80$ € augmente de $25\,\%$ puis baisse de $20\,\%$. Quel est le prix final ? Quelle est l'évolution globale ? :: Multipliez les coefficients. :: 1,25 × 0,8. :: Les coefficients sont $1{,}25$ puis $0{,}8$. ;; Le coefficient global vaut $1{,}25\times0{,}8=1$. ;; Le prix final est $80$ € : l'évolution globale est nulle.
I :: p :: Hausse puis baisse :: Un prix augmente de $20\,\%$ puis baisse de $20\,\%$. Revient-on au prix initial ? :: Testez avec 100 €. :: Multipliez les coefficients. :: $1{,}2\times0{,}8=0{,}96$. ;; Avec $100$ € on arrive à $96$ €. ;; L'évolution globale est une baisse de $4\,\%$.
I :: s :: La bougie :: Une bougie de $24$ cm brûle de $3$ cm par heure. Exprimer sa hauteur $h(t)$ après $t$ heures. Quand mesurera-t-elle $9$ cm ? Quand sera-t-elle entièrement consumée ? :: Elle diminue : a est négatif. :: Résolvez deux équations. :: $h(t)=24-3t$ pour $0\le t\le8$. ;; $24-3t=9$ donne $t=5$ heures. ;; $24-3t=0$ donne $t=8$ heures.
I :: m :: Température :: La température en degrés Fahrenheit est $f(c)=1{,}8c+32$. Convertir $25$ °C, puis trouver la température Celsius qui correspond à $212$ °F. :: Image puis antécédent. :: 1,8c + 32 = 212. :: $f(25)=45+32=77$ °F. ;; $1{,}8c=180$. ;; $c=100$ °C.
I :: c :: Droites parallèles :: Les droites $y=4x-1$ et $y=4x+7$ se coupent-elles ? Justifier. :: Résolvez 4x − 1 = 4x + 7. :: Comparez les pentes. :: L'équation $4x-1=4x+7$ donne $-1=7$, qui est faux. ;; Il n'y a aucun point commun. ;; Les droites ont le même coefficient directeur : elles sont parallèles et distinctes.
I :: a :: Intersection de deux droites :: Déterminer le point d'intersection des droites $y=2x+1$ et $y=-x+10$. :: Égalisez les deux expressions. :: Puis calculez y. :: $2x+1=-x+10$ donne $3x=9$. ;; $x=3$, puis $y=7$. ;; Le point d'intersection est $(3;7)$.
A :: s :: Trois tarifs :: Cinéma : tarif A $11$ € la place ; tarif B carte $18$ € puis $7$ € ; tarif C forfait $80$ € illimité. Quel est le meilleur choix pour $3$, $8$ et $12$ films ? :: Calculez les trois prix. :: Comparez pour chaque nombre. :: Pour $x$ films : $A=11x$, $B=18+7x$, $C=80$. ;; Pour $3$ films : $33$, $39$, $80$ : le tarif A. ;; Pour $8$ films : $88$, $74$, $80$ : le tarif B. ;; Pour $12$ films : $132$, $102$, $80$ : le tarif C.
A :: d :: Alignement :: Les points $A(1;2)$, $B(3;8)$ et $C(6;17)$ sont-ils alignés ? Justifier. :: Trouvez la droite (AB). :: Vérifiez C. :: La pente de $(AB)$ est $\dfrac{8-2}{3-1}=3$. ;; La droite a pour équation $y=3x-1$, vérifiée par $A$ et $B$. ;; $3\times6-1=17$ : $C$ est sur la droite, les trois points sont alignés.
A :: m :: Coefficient global :: Après deux hausses identiques de $t\,\%$, un prix est multiplié par $1{,}21$. Trouver $t$. :: Le coefficient d'une hausse est élevé au carré. :: Quel nombre positif a pour carré 1,21 ? :: Si $k$ est le coefficient d'une hausse, $k^2=1{,}21$ avec $k>0$. ;; $k=1{,}1$ car $1{,}1^2=1{,}21$. ;; Chaque hausse est de $10\,\%$.
A :: d :: Image de la moyenne :: Soit $f(x)=ax+b$. Montrer que l'image de $\dfrac{u+v}{2}$ est la moyenne de $f(u)$ et $f(v)$. :: Calculez les deux côtés. :: Développez. :: $f\left(\dfrac{u+v}2\right)=\dfrac{au+av}2+b$. ;; $\dfrac{f(u)+f(v)}2=\dfrac{au+b+av+b}2=\dfrac{au+av}2+b$. ;; Les deux expressions sont égales.
`);

/* ───────── Proportionnalité ───────── */
brevet(F, {
  id: "b3-proportion", title: "Proportionnalité, pourcentages et vitesses",
  summary: "Quatrième proportionnelle, pourcentages, échelles, vitesse, débit et grandeurs composées.",
  needs: ["b3-calcul"],
  defs: [
    ["Grandeurs proportionnelles", R`On passe des valeurs de l'une à celles de l'autre en multipliant toujours par le même nombre, le coefficient de proportionnalité.`],
    ["Pourcentage", R`$t\,\%$ d'une quantité $Q$ vaut $\dfrac t{100}\times Q$.`],
    ["Échelle", R`Rapport entre une longueur sur le plan et la longueur réelle, exprimées dans la même unité.`],
    ["Vitesse moyenne", R`$v=\dfrac dt$ : distance parcourue divisée par la durée du parcours.`]
  ],
  props: [
    R`Dans un tableau de proportionnalité, les produits en croix sont égaux.`,
    R`$d=v\times t$ et $t=\dfrac dv$.`,
    R`$1$ h $=60$ min $=3\,600$ s ; $1{,}5$ h vaut $1$ h $30$ min et non $1$ h $50$.`,
    R`Pour convertir des m/s en km/h, on multiplie par $3{,}6$.`
  ],
  theorems: [
    ["Quatrième proportionnelle", R`Si $a$, $b$, $c$, $x$ forment un tableau de proportionnalité ($a$ correspond à $b$, $c$ à $x$) avec $a\neq0$, alors $x=\dfrac{b\times c}{a}$.`, [
      ["Coefficient", R`Le coefficient de proportionnalité est $\dfrac ba$.`],
      ["Application", R`$x=c\times\dfrac ba=\dfrac{bc}a$.`]]],
    ["Conversion des vitesses", R`$1$ m/s $=3{,}6$ km/h.`, [
      ["En une heure", R`À $1$ m/s, on parcourt $3\,600$ mètres en une heure.`],
      ["Conversion", R`$3\,600$ m $=3{,}6$ km, d'où le résultat.`]]]
  ],
  sections: [
    ["Reconnaître la proportionnalité", R`On calcule les quotients : s'ils sont tous égaux, le tableau est proportionnel. Graphiquement, les points sont alignés avec l'origine.`],
    ["Calculer une quatrième proportionnelle", R`Trois méthodes : passer à l'unité, utiliser le coefficient, ou le produit en croix. Pour $4$ cahiers à $6$ €, $10$ cahiers coûtent $\dfrac{6\times10}{4}=15$ €.`],
    ["Les pourcentages", R`Prendre $35\,\%$ de $80$, c'est calculer $0{,}35\times80=28$. Exprimer une proportion en pourcentage : $\dfrac{18}{24}=0{,}75=75\,\%$.`],
    ["Vitesse, distance, durée", R`Il faut des unités cohérentes. Une durée de $2$ h $15$ min vaut $2{,}25$ h. La vitesse moyenne sur un trajet n'est pas la moyenne des vitesses : c'est la distance totale divisée par la durée totale.`],
    ["Grandeurs composées", R`Un débit (L/min), une consommation (L/100 km), une masse volumique (g/cm³) ou un prix au kilo sont des quotients. L'énergie $E=P\times t$ en kWh est un produit.`],
    ["Échelles et agrandissements", R`À l'échelle $\dfrac1{25\,000}$, $1$ cm sur la carte représente $25\,000$ cm, soit $250$ m. L'échelle n'a pas d'unité.`]
  ],
  methods: [
    R`Convertir toutes les grandeurs dans les unités voulues avant de calculer.`,
    R`Contrôler l'ordre de grandeur du résultat.`,
    R`Pour comparer des prix, calculer le prix pour la même quantité.`
  ],
  errors: [
    R`Lire $1{,}20$ h comme $1$ h $20$ min : c'est $1$ h $12$ min.`,
    R`Faire la moyenne de deux vitesses sans tenir compte des durées.`,
    R`Ajouter des pourcentages qui portent sur des quantités différentes.`
  ],
  counter: [
    R`La taille d'une personne n'est pas proportionnelle à son âge.`,
    R`L'aire d'un carré n'est pas proportionnelle à son côté : un côté doublé donne une aire quadruplée.`
  ],
  example: R`Une voiture parcourt $150$ km en $2$ h : $v=75$ km/h. En $3$ h $20$ à cette vitesse, elle parcourt $75\times\dfrac{10}3=250$ km.`,
  cards: [
    ["Vitesse moyenne", R`$v=\dfrac dt$`],
    ["Distance", R`$d=v\times t$`],
    ["Durée", R`$t=\dfrac dv$`],
    [R`Conversion m/s vers km/h`, R`Multiplier par $3{,}6$.`],
    [R`$t\,\%$ de $Q$`, R`$\dfrac t{100}\times Q$`],
    [R`$0{,}5$ h en minutes`, R`$30$ min`],
    ["Échelle", "Longueur sur le plan ÷ longueur réelle (même unité)."]
  ],
  auto: [
    [R`$3$ kg coûtent $12$ €. Prix de $5$ kg ?`, R`$20$ €`], [R`$25\,\%$ de $60$ ?`, R`$15$`], [R`$10\,\%$ de $245$ ?`, R`$24{,}5$`], [R`$45$ km en $30$ min : vitesse en km/h ?`, R`$90$ km/h`],
    [R`$10$ m/s en km/h ?`, R`$36$ km/h`], [R`$72$ km/h en m/s ?`, R`$20$ m/s`], [R`$2{,}5$ h en heures et minutes ?`, R`$2$ h $30$ min`], [R`$12$ sur $48$ en pourcentage ?`, R`$25\,\%$`],
    [R`À $\dfrac1{1\,000}$, $4$ cm représentent ?`, R`$40$ m`], [R`Débit $8$ L/min pendant $15$ min ?`, R`$120$ L`]
  ]
}, R`
I :: s :: Le voyage en train :: Un train part à $8$ h $45$ et arrive à $11$ h $15$ après avoir parcouru $450$ km. Quelle est sa vitesse moyenne en km/h puis en m/s (arrondie au dixième) ? :: Calculez la durée en heures. :: Divisez par 3,6 pour les m/s. :: **Durée.** De $8$ h $45$ à $11$ h $15$ il s'écoule $2$ h $30$ min, soit $2{,}5$ h. ;; **Vitesse.** $v=\dfrac{450}{2{,}5}=180$ km/h. ;; **En m/s.** $\dfrac{180}{3{,}6}=50$. ;; **Conclusion.** La vitesse moyenne est de $180$ km/h, soit $50$ m/s.
F :: a :: Recette :: Pour $6$ personnes il faut $300$ g de farine. Quelle quantité pour $10$ personnes ? :: Passez par une personne. :: 300 ÷ 6. :: Pour une personne : $300\div6=50$ g. ;; Pour dix personnes : $50\times10=500$. ;; Il faut $500$ g de farine.
F :: c :: Tableau proportionnel :: Les couples $(4;10)$, $(6;15)$, $(10;24)$ forment-ils un tableau de proportionnalité ? :: Calculez les quotients. :: Comparez-les. :: $\dfrac{10}4=2{,}5$ et $\dfrac{15}6=2{,}5$. ;; $\dfrac{24}{10}=2{,}4$. ;; Les quotients ne sont pas tous égaux : ce n'est pas proportionnel.
F :: a :: Pourcentage d'une quantité :: Dans un collège de $480$ élèves, $45\,\%$ viennent en bus. Combien d'élèves ? :: Multipliez par 0,45. :: Vérifiez l'ordre de grandeur. :: $45\,\%$ de $480$ vaut $0{,}45\times480$. ;; $0{,}45\times480=216$. ;; $216$ élèves viennent en bus.
F :: a :: Exprimer en pourcentage :: Sur $40$ tirs, une joueuse en réussit $26$. Quel est son pourcentage de réussite ? :: Calculez le quotient. :: Multipliez par 100. :: $\dfrac{26}{40}=0{,}65$. ;; $0{,}65=\dfrac{65}{100}$. ;; Son taux de réussite est de $65\,\%$.
F :: a :: Distance parcourue :: Un cycliste roule à $18$ km/h pendant $1$ h $20$ min. Quelle distance parcourt-il ? :: Convertissez 20 minutes en heures. :: C'est un tiers d'heure. :: $1$ h $20$ min $=\dfrac43$ h. ;; $d=18\times\dfrac43=24$. ;; Il parcourt $24$ km.
F :: a :: Durée d'un trajet :: À $80$ km/h de moyenne, combien de temps faut-il pour $200$ km ? :: t = d ÷ v. :: Convertissez en heures et minutes. :: $t=\dfrac{200}{80}=2{,}5$ h. ;; $0{,}5$ h $=30$ min. ;; Il faut $2$ h $30$ min.
F :: a :: Échelle d'une carte :: Sur une carte au $\dfrac1{50\,000}$, deux villages sont distants de $7$ cm. Quelle est la distance réelle en km ? :: 1 cm représente 50 000 cm. :: Convertissez. :: La distance réelle vaut $7\times50\,000=350\,000$ cm. ;; $350\,000$ cm $=3\,500$ m. ;; Soit $3{,}5$ km.
F :: a :: Prix au kilo :: Quel paquet est le moins cher au kilo : $400$ g à $1{,}80$ € ou $1{,}5$ kg à $6{,}30$ € ? :: Calculez les deux prix au kilo. :: Divisez le prix par la masse en kg. :: Premier : $\dfrac{1{,}80}{0{,}4}=4{,}50$ €/kg. ;; Second : $\dfrac{6{,}30}{1{,}5}=4{,}20$ €/kg. ;; Le paquet de $1{,}5$ kg est le moins cher au kilo.
I :: p :: Vitesse moyenne piège :: Un aller de $60$ km se fait à $60$ km/h et le retour à $30$ km/h. Quelle est la vitesse moyenne sur l'ensemble ? :: Calculez les deux durées. :: Distance totale sur durée totale. :: L'aller dure $1$ h et le retour $2$ h. ;; La distance totale est $120$ km pour $3$ h. ;; La vitesse moyenne est $40$ km/h, et non $45$.
I :: a :: Débit d'un robinet :: Un robinet remplit un seau de $12$ L en $45$ s. Combien de temps faut-il pour remplir une cuve de $320$ L ? :: Quatrième proportionnelle. :: Convertissez en minutes et secondes. :: Le temps est proportionnel au volume : $t=\dfrac{45\times320}{12}$. ;; $t=1\,200$ s. ;; Il faut $20$ minutes.
I :: a :: Consommation :: Une voiture consomme $6{,}2$ L aux $100$ km. Quel est le coût d'un trajet de $350$ km avec un carburant à $1{,}80$ €/L ? :: Calculez d'abord le volume. :: Puis multipliez par le prix. :: Volume : $\dfrac{6{,}2\times350}{100}=21{,}7$ L. ;; Coût : $21{,}7\times1{,}80=39{,}06$. ;; Le trajet coûte $39{,}06$ €.
I :: s :: Énergie électrique :: Un radiateur de $1\,500$ W fonctionne $4$ h par jour pendant $30$ jours. Le kWh coûte $0{,}25$ €. Calculer l'énergie consommée et le coût. :: E = P × t en kWh. :: 1500 W = 1,5 kW. :: La durée totale est $4\times30=120$ h. ;; L'énergie vaut $1{,}5\times120=180$ kWh. ;; Le coût est $180\times0{,}25=45$ €.
I :: a :: Masse volumique :: Un bloc de $250$ cm³ pèse $2{,}15$ kg. Calculer sa masse volumique en g/cm³. :: Convertissez en grammes. :: Divisez la masse par le volume. :: La masse vaut $2\,150$ g. ;; $\dfrac{2\,150}{250}=8{,}6$. ;; La masse volumique est $8{,}6$ g/cm³.
I :: c :: Plan et échelle :: Une pièce de $4{,}5$ m de long est dessinée sur un plan avec une longueur de $9$ cm. Quelle est l'échelle ? :: Même unité. :: 4,5 m = 450 cm. :: $4{,}5$ m $=450$ cm. ;; L'échelle est $\dfrac{9}{450}$. ;; Elle vaut $\dfrac1{50}$.
I :: s :: Retrouver le total :: Dans une urne, les $84$ boules rouges représentent $35\,\%$ du total. Combien l'urne contient-elle de boules ? :: 0,35 × total = 84. :: Résolvez. :: Soit $N$ le total : $0{,}35N=84$. ;; $N=\dfrac{84}{0{,}35}$. ;; L'urne contient $240$ boules.
I :: c :: Pourcentage de pourcentage :: Dans une classe, $60\,\%$ des élèves font du sport, et parmi eux $40\,\%$ font de la natation. Quel pourcentage de la classe fait de la natation ? :: Multipliez les deux proportions. :: 0,4 × 0,6. :: La proportion est $0{,}4\times0{,}6$. ;; $0{,}4\times0{,}6=0{,}24$. ;; $24\,\%$ de la classe fait de la natation.
I :: m :: Comparer des vitesses :: Qui est le plus rapide : un sprinteur qui court $100$ m en $12$ s ou un cycliste à $28$ km/h ? :: Convertissez dans la même unité. :: Multipliez les m/s par 3,6. :: Le sprinteur court à $\dfrac{100}{12}$ m/s. ;; En km/h : $\dfrac{100}{12}\times3{,}6=30$. ;; Le sprinteur est plus rapide : $30>28$.
A :: s :: Le croisement :: Deux randonneurs distants de $14$ km marchent l'un vers l'autre, à $4$ km/h et $3$ km/h. Ils partent à $9$ h. À quelle heure se croisent-ils et où ? :: La distance entre eux diminue de 7 km par heure. :: Calculez la durée. :: Ensemble ils couvrent $4+3=7$ km chaque heure. ;; La durée est $\dfrac{14}{7}=2$ h. ;; Ils se croisent à $11$ h, à $8$ km du point de départ du plus rapide.
A :: m :: Ouvriers et durée :: Trois peintres identiques mettent $8$ h pour repeindre une salle. Combien de temps mettraient quatre peintres au même rythme ? :: Le travail total est en heures-peintres. :: Ce n'est pas proportionnel. :: Le travail total représente $3\times8=24$ heures de peintre. ;; Avec quatre peintres : $\dfrac{24}{4}$. ;; Il faut $6$ h : la durée diminue quand le nombre de peintres augmente.
A :: s :: Mélange :: On mélange $3$ L d'une boisson contenant $10\,\%$ de jus avec $2$ L d'une boisson contenant $35\,\%$ de jus. Quel est le pourcentage de jus du mélange ? :: Calculez les volumes de jus. :: Divisez par le volume total. :: Jus apporté : $0{,}10\times3=0{,}3$ L et $0{,}35\times2=0{,}7$ L. ;; Total : $1$ L de jus pour $5$ L de mélange. ;; $\dfrac15=20\,\%$.
A :: d :: Doubler les longueurs :: On multiplie par $3$ les dimensions d'un rectangle. Par combien sont multipliés son périmètre et son aire ? Justifier. :: Notez L et l. :: Écrivez les nouvelles formules. :: Le périmètre devient $2(3L+3l)=3\times2(L+l)$ : il est multiplié par $3$. ;; L'aire devient $3L\times3l=9Ll$. ;; L'aire est multipliée par $9$ : elle n'est pas proportionnelle aux longueurs avec le même coefficient.
`);

/* ───────── Statistiques ───────── */
brevet(F, {
  id: "b3-statistiques", title: "Statistiques",
  summary: "Effectifs, fréquences, moyenne, médiane, étendue et diagrammes.",
  defs: [
    ["Effectif et fréquence", R`L'effectif est le nombre d'individus ayant une valeur ; la fréquence est ce nombre divisé par l'effectif total.`],
    ["Moyenne", R`La somme de toutes les valeurs divisée par leur nombre. Avec des effectifs, chaque valeur est multipliée par son effectif.`],
    ["Médiane", R`Une valeur qui partage la série rangée dans l'ordre en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié supérieures ou égales.`],
    ["Étendue", R`La différence entre la plus grande et la plus petite valeur.`]
  ],
  props: [
    R`La somme des fréquences vaut $1$, soit $100\,\%$.`,
    R`Pour $n$ valeurs rangées : si $n$ est impair, la médiane est la valeur de rang $\dfrac{n+1}2$ ; si $n$ est pair, on prend la demi-somme des valeurs de rangs $\dfrac n2$ et $\dfrac n2+1$.`,
    R`La moyenne est sensible aux valeurs extrêmes, la médiane beaucoup moins.`,
    R`Dans un diagramme circulaire, l'angle d'un secteur est la fréquence multipliée par $360°$.`
  ],
  theorems: [
    ["Moyenne pondérée", R`Si les valeurs $x_1,\dots,x_k$ ont pour effectifs $n_1,\dots,n_k$ d'effectif total $N$, la moyenne est $\dfrac{n_1x_1+\dots+n_kx_k}{N}$.`, [
      ["Somme", R`La valeur $x_1$ apparaît $n_1$ fois, donc contribue pour $n_1x_1$ à la somme, et ainsi des autres.`],
      ["Division", R`Le nombre total de valeurs est $N=n_1+\dots+n_k$ ; on divise la somme par $N$.`]]],
    ["Ajouter un même nombre", R`Si l'on ajoute $c$ à toutes les valeurs, la moyenne augmente de $c$ et l'étendue ne change pas.`, [
      ["Moyenne", R`La somme augmente de $N\times c$ ; divisée par $N$, la moyenne augmente de $c$.`],
      ["Étendue", R`Le maximum et le minimum augmentent tous deux de $c$ : leur différence est inchangée.`]]]
  ],
  sections: [
    ["Organiser des données", R`On regroupe les valeurs dans un tableau d'effectifs. On peut ensuite calculer les fréquences, utiles pour comparer deux groupes de tailles différentes.`],
    ["Calculer une moyenne", R`Pour les notes $8$ (coefficient $1$) et $14$ (coefficient $3$) : $\dfrac{8+3\times14}{4}=12{,}5$. La moyenne est toujours comprise entre la plus petite et la plus grande valeur.`],
    ["Trouver la médiane", R`On range d'abord les valeurs. Pour $3,7,8,12,20$, la médiane est $8$. Pour $3,7,8,12$, c'est $\dfrac{7+8}{2}=7{,}5$.`],
    ["Lire la dispersion", R`L'étendue indique l'écart entre les extrêmes. Deux séries de même moyenne peuvent être très différentes : l'une serrée, l'autre dispersée.`],
    ["Les diagrammes", R`Diagramme en bâtons pour des valeurs isolées, histogramme pour des classes, diagramme circulaire pour des répartitions. L'échelle des axes doit être lue avant toute conclusion.`],
    ["Interpréter", R`Une médiane de $12$ signifie qu'au moins la moitié des élèves ont $12$ ou moins et au moins la moitié $12$ ou plus. Une moyenne de $12$ ne le signifie pas.`]
  ],
  methods: [
    R`Toujours ranger la série avant de chercher la médiane.`,
    R`Avec un tableau d'effectifs, utiliser les effectifs cumulés pour repérer le rang de la médiane.`,
    R`Vérifier que la moyenne obtenue est entre le minimum et le maximum.`
  ],
  errors: [
    R`Chercher la médiane sans ordonner les valeurs.`,
    R`Faire la moyenne des valeurs différentes en oubliant les effectifs.`,
    R`Confondre l'étendue avec la plus grande valeur.`
  ],
  counter: [
    R`La médiane de $5,1,9$ n'est pas $1$ : il faut ranger $1,5,9$, la médiane est $5$.`,
    R`La moyenne des moyennes de deux classes de tailles différentes n'est pas la moyenne générale.`
  ],
  example: R`Série $12,5,9,15,9$ : moyenne $\dfrac{50}{5}=10$ ; rangée $5,9,9,12,15$, médiane $9$ ; étendue $15-5=10$.`,
  cards: [
    ["Moyenne", "Somme des valeurs divisée par l'effectif total."],
    ["Médiane", "Valeur qui partage la série rangée en deux moitiés."],
    ["Étendue", "Maximum moins minimum."],
    ["Fréquence", "Effectif divisé par l'effectif total."],
    ["Somme des fréquences", "1, soit 100 %."],
    ["Angle d'un secteur circulaire", "Fréquence × 360°."],
    ["Avant la médiane", "Ranger les valeurs dans l'ordre."]
  ],
  auto: [
    [R`Moyenne de $4,8,12$ ?`, R`$8$`], [R`Médiane de $9,2,7,4,5$ ?`, R`$5$`], [R`Étendue de $3,17,8$ ?`, R`$14$`], [R`Effectif $6$ sur $24$ : fréquence ?`, R`$0{,}25$`],
    [R`Médiane de $2,4,6,10$ ?`, R`$5$`], [R`Angle d'un secteur de fréquence $20\,\%$ ?`, R`$72°$`], [R`Moyenne de $10$ et $15$ ?`, R`$12{,}5$`], [R`Note $14$ coef. $2$ et $8$ coef. $1$ : moyenne ?`, R`$12$`],
    [R`Moyenne de $5,5,5,5$ ?`, R`$5$`], [R`Effectif total de $3+7+5$ ?`, R`$15$`]
  ]
}, R`
I :: s :: Les temps de course :: Temps en secondes de neuf élèves au $50$ m : $8{,}1$ ; $7{,}4$ ; $9{,}0$ ; $8{,}3$ ; $7{,}9$ ; $8{,}8$ ; $7{,}6$ ; $8{,}5$ ; $8{,}1$. Calculer la moyenne (arrondie au dixième), la médiane et l'étendue. :: Rangez la série. :: La médiane est la 5e valeur. :: **Rangement.** $7{,}4$ ; $7{,}6$ ; $7{,}9$ ; $8{,}1$ ; $8{,}1$ ; $8{,}3$ ; $8{,}5$ ; $8{,}8$ ; $9{,}0$. ;; **Moyenne.** La somme vaut $73{,}7$ et $\dfrac{73{,}7}{9}\approx8{,}2$ s. ;; **Médiane.** La cinquième valeur est $8{,}1$ s. ;; **Étendue.** $9{,}0-7{,}4=1{,}6$ s. ;; **Interprétation.** Au moins la moitié des élèves ont mis $8{,}1$ s ou moins.
F :: a :: Moyenne simple :: Calculer la moyenne de $13$, $9$, $17$, $11$ et $15$. :: Additionnez. :: Divisez par 5. :: La somme vaut $65$. ;; $65\div5=13$. ;; La moyenne est $13$.
F :: a :: Médiane impaire :: Déterminer la médiane de $21$, $14$, $30$, $18$, $25$, $11$, $19$. :: Rangez d'abord. :: Prenez la 4e valeur. :: Rangées : $11,14,18,19,21,25,30$. ;; Il y a $7$ valeurs, la médiane est la quatrième. ;; La médiane est $19$.
F :: a :: Médiane paire :: Déterminer la médiane de $6$, $12$, $3$, $15$, $9$, $20$. :: Six valeurs. :: Demi-somme des deux du milieu. :: Rangées : $3,6,9,12,15,20$. ;; Les valeurs de rangs $3$ et $4$ sont $9$ et $12$. ;; La médiane est $10{,}5$.
F :: a :: Étendue :: Températures de la semaine : $-3$, $1$, $4$, $-6$, $2$, $5$, $0$ °C. Calculer l'étendue. :: Maximum moins minimum. :: Attention au signe. :: Le maximum est $5$ et le minimum $-6$. ;; $5-(-6)=11$. ;; L'étendue est $11$ °C.
F :: a :: Fréquence :: Sur $80$ élèves, $28$ ont choisi le volley. Donner la fréquence en pourcentage. :: Effectif sur total. :: Multipliez par 100. :: $\dfrac{28}{80}=0{,}35$. ;; $0{,}35=35\,\%$. ;; La fréquence est de $35\,\%$.
F :: c :: Angle d'un secteur :: Dans un diagramme circulaire, quel angle représente $18$ élèves sur $60$ ? :: Calculez la fréquence. :: Multipliez par 360. :: La fréquence est $\dfrac{18}{60}=0{,}3$. ;; $0{,}3\times360=108$. ;; L'angle est $108°$.
F :: a :: Moyenne avec effectifs :: Nombre de livres lus : valeur $0$ (effectif $3$), $1$ ($8$), $2$ ($6$), $3$ ($3$). Calculer la moyenne. :: Multipliez chaque valeur par son effectif. :: Effectif total 20. :: La somme pondérée vaut $0\times3+1\times8+2\times6+3\times3=29$. ;; L'effectif total est $20$. ;; La moyenne est $\dfrac{29}{20}=1{,}45$ livre.
F :: p :: Médiane sans ranger :: Un élève dit que la médiane de $14$, $2$, $9$ est $2$, « la valeur du milieu ». Corriger. :: Rangez d'abord. :: Puis prenez le milieu. :: La médiane se lit sur la série rangée. ;; Rangée : $2,9,14$. ;; La médiane est $9$.
I :: m :: Note manquante :: Léa a obtenu $12$, $15$ et $9$. Quelle note lui faut-il au quatrième contrôle pour avoir $13$ de moyenne ? :: La somme doit valoir 4 × 13. :: Résolvez. :: La somme des quatre notes doit être $4\times13=52$. ;; Elle a déjà $12+15+9=36$. ;; Il lui faut $52-36=16$.
I :: a :: Coefficients :: Au trimestre : $11$ (coefficient $2$), $14$ (coefficient $1$), $16$ (coefficient $3$). Calculer la moyenne. :: Pondérez. :: La somme des coefficients est 6. :: $2\times11+14+3\times16=84$. ;; La somme des coefficients est $6$. ;; La moyenne est $\dfrac{84}{6}=14$.
I :: s :: Effectifs cumulés :: Pointures de $25$ élèves : $37$ ($4$), $38$ ($6$), $39$ ($7$), $40$ ($5$), $41$ ($3$). Déterminer la médiane. :: La médiane est la 13e valeur. :: Cumulez les effectifs. :: Il y a $25$ valeurs, la médiane est la treizième. ;; Effectifs cumulés : $4$, $10$, $17$. ;; La treizième valeur est dans le groupe $39$ : la médiane est $39$.
I :: c :: Deux groupes :: La classe A ($20$ élèves) a $12$ de moyenne, la classe B ($30$ élèves) a $14$. Quelle est la moyenne des $50$ élèves ? :: Calculez la somme des notes de chaque classe. :: Ce n'est pas 13. :: Somme des notes : $20\times12=240$ et $30\times14=420$. ;; Total : $660$ pour $50$ élèves. ;; La moyenne est $13{,}2$.
I :: c :: Moyenne ou médiane :: Salaires mensuels en euros : $1\,500$, $1\,600$, $1\,600$, $1\,700$, $8\,600$. Calculer moyenne et médiane. Laquelle décrit le mieux un salaire typique ? :: La valeur extrême compte. :: Comparez les deux. :: La moyenne vaut $\dfrac{15\,000}{5}=3\,000$ €. ;; La médiane vaut $1\,600$ €. ;; La médiane décrit mieux le salaire typique : un seul salaire élevé tire la moyenne vers le haut.
I :: a :: Lire un histogramme :: Un histogramme donne : $[0;10[$ : $6$ élèves, $[10;20[$ : $14$, $[20;30[$ : $5$ (temps de trajet en minutes). Quel pourcentage met moins de $20$ minutes ? :: Additionnez les deux premières classes. :: Divisez par le total. :: Effectif total : $25$. ;; Moins de $20$ minutes : $6+14=20$. ;; $\dfrac{20}{25}=80\,\%$.
I :: s :: Comparer deux séries :: Série A : $9,10,10,11,10$. Série B : $2,18,10,5,15$. Comparer moyennes et étendues. :: Calculez les deux moyennes. :: Puis les deux étendues. :: Les deux sommes valent $50$ : les moyennes sont égales à $10$. ;; L'étendue de A est $2$, celle de B est $16$. ;; Les deux séries ont la même moyenne mais B est beaucoup plus dispersée.
I :: c :: Effet d'un ajout :: On ajoute $2$ points à toutes les notes d'une classe de moyenne $11$, médiane $10{,}5$ et étendue $13$. Que deviennent ces indicateurs ? :: Tout se décale. :: L'écart ne change pas. :: La moyenne devient $13$. ;; La médiane devient $12{,}5$. ;; L'étendue reste $13$.
I :: s :: Fréquences manquantes :: Trois catégories ont des fréquences $0{,}45$, $0{,}3$ et $x$. L'effectif total est $200$. Trouver $x$ et l'effectif correspondant. :: La somme des fréquences vaut 1. :: Multipliez par 200. :: $x=1-0{,}45-0{,}3=0{,}25$. ;; $0{,}25\times200=50$. ;; La troisième catégorie compte $50$ individus.
A :: s :: Construire une série :: Donner cinq entiers dont la médiane est $8$, la moyenne $9$ et l'étendue $10$, et vérifier. :: La somme doit valoir 45. :: Placez 8 au milieu. :: La somme doit être $5\times9=45$ et la troisième valeur rangée doit être $8$. ;; La série $4,7,8,12,14$ convient. ;; Somme : $45$ ; médiane : $8$ ; étendue : $14-4=10$.
A :: m :: Nouvel arrivant :: La moyenne des âges de $9$ personnes est $20$ ans. Une dixième personne arrive et la moyenne devient $22$. Quel est son âge ? :: Comparez les sommes. :: 10 × 22 − 9 × 20. :: La somme initiale vaut $9\times20=180$. ;; La nouvelle somme vaut $10\times22=220$. ;; La nouvelle personne a $40$ ans.
A :: d :: Moyenne et extrêmes :: Démontrer que la moyenne de deux nombres $a\le b$ est comprise entre $a$ et $b$. :: Calculez la moyenne moins a. :: Son signe est celui de b − a. :: $\dfrac{a+b}2-a=\dfrac{b-a}2$, qui est positif ou nul. ;; $b-\dfrac{a+b}2=\dfrac{b-a}2$, positif ou nul. ;; Donc $a\le\dfrac{a+b}2\le b$.
A :: s :: Effectif inconnu :: Des élèves notés $10$ sont $6$, ceux notés $14$ sont $n$. La moyenne est $12{,}8$. Trouver $n$. :: Écrivez la moyenne pondérée. :: Multipliez par 6 + n. :: $\dfrac{60+14n}{6+n}=12{,}8$. ;; $60+14n=12{,}8\times(6+n)=76{,}8+12{,}8n$. ;; $1{,}2n=16{,}8$, donc $n=14$.
`);

/* ───────── Probabilités ───────── */
brevet(F, {
  id: "b3-probabilites", title: "Probabilités",
  summary: "Issues, événements, équiprobabilité, événement contraire et expériences à deux épreuves.",
  needs: ["b3-calcul"],
  defs: [
    ["Issue et événement", R`Une issue est un résultat possible d'une expérience aléatoire ; un événement est un ensemble d'issues.`],
    ["Probabilité en équiprobabilité", R`Quand toutes les issues ont la même chance : $P(A)=\dfrac{\text{nombre d'issues favorables}}{\text{nombre d'issues possibles}}$.`],
    ["Événement contraire", R`L'événement contraire de $A$ est réalisé exactement quand $A$ ne l'est pas. On le note $\overline A$.`]
  ],
  props: [
    R`Une probabilité est comprise entre $0$ (événement impossible) et $1$ (événement certain).`,
    R`La somme des probabilités de toutes les issues vaut $1$.`,
    R`$P(\overline A)=1-P(A)$.`,
    R`Quand on répète un grand nombre de fois, la fréquence d'un événement se rapproche de sa probabilité.`
  ],
  theorems: [
    ["Événement contraire", R`Pour tout événement $A$ : $P(\overline A)=1-P(A)$.`, [
      ["Partage", R`Chaque issue réalise soit $A$, soit $\overline A$, jamais les deux.`],
      ["Somme", R`La somme des probabilités de toutes les issues vaut $1$, donc $P(A)+P(\overline A)=1$.`]]],
    ["Équiprobabilité", R`Si une expérience a $n$ issues de même probabilité, chacune a la probabilité $\dfrac1n$, et un événement formé de $k$ issues a la probabilité $\dfrac kn$.`, [
      ["Une issue", R`Les $n$ probabilités sont égales et leur somme vaut $1$ : chacune vaut $\dfrac1n$.`],
      ["Un événement", R`On additionne $k$ fois $\dfrac1n$, soit $\dfrac kn$.`]]]
  ],
  sections: [
    ["Décrire l'expérience", R`On commence par lister les issues. Pour un dé : $1,2,3,4,5,6$. Pour une urne, chaque boule est une issue : avec $3$ rouges et $2$ bleues, il y a $5$ issues équiprobables, pas $2$.`],
    ["Calculer une probabilité", R`On compte les issues favorables et on divise par le total. Obtenir un nombre pair avec un dé : $\dfrac36=\dfrac12$. Le résultat peut s'écrire en fraction, en décimal ou en pourcentage.`],
    ["Le contraire", R`« Au moins un » est souvent plus facile à calculer par son contraire « aucun ». Si $P(A)=0{,}35$, alors $P(\overline A)=0{,}65$.`],
    ["Deux épreuves : le tableau", R`Pour deux dés, un tableau à double entrée donne $36$ issues équiprobables. On compte les cases favorables. La somme $7$ apparaît dans $6$ cases : sa probabilité est $\dfrac16$.`],
    ["Deux épreuves : l'arbre", R`Un arbre représente les tirages successifs. Sur un chemin, on multiplie les probabilités ; pour réunir plusieurs chemins, on additionne.`],
    ["Fréquences et hasard", R`Après dix lancers d'une pièce, on peut obtenir $7$ « pile » : cela ne prouve pas que la pièce est truquée. Une pièce n'a pas de mémoire : après cinq « pile », la probabilité de « pile » reste $\dfrac12$.`]
  ],
  methods: [
    R`Vérifier que les issues comptées sont équiprobables.`,
    R`Pour deux épreuves, dresser un tableau ou un arbre complet.`,
    R`Contrôler que la probabilité obtenue est entre $0$ et $1$.`
  ],
  errors: [
    R`Compter les couleurs au lieu des boules.`,
    R`Croire qu'un résultat « en retard » devient plus probable.`,
    R`Oublier que $(1;2)$ et $(2;1)$ sont deux issues différentes avec deux dés.`
  ],
  counter: [
    R`Avec deux pièces, « un pile et un face » n'a pas pour probabilité $\dfrac13$ mais $\dfrac12$.`,
    R`Une probabilité ne peut pas valoir $1{,}2$ ni $-0{,}1$.`
  ],
  example: R`Dans un jeu de $32$ cartes, la probabilité de tirer un roi est $\dfrac4{32}=\dfrac18$.`,
  cards: [
    ["Probabilité en équiprobabilité", "Issues favorables ÷ issues possibles."],
    ["Probabilité d'un événement certain", "1"],
    ["Probabilité d'un événement impossible", "0"],
    ["Probabilité du contraire", R`$1-P(A)$`],
    ["Somme des probabilités des issues", "1"],
    ["Probabilité de chaque face d'un dé équilibré", R`$\dfrac16$`],
    ["Nombre d'issues avec deux dés", R`$36$`]
  ],
  auto: [
    [R`Dé : $P(\text{obtenir }3)$ ?`, R`$\dfrac16$`], [R`Dé : $P(\text{plus de }4)$ ?`, R`$\dfrac13$`], [R`Pièce : $P(\text{pile})$ ?`, R`$\dfrac12$`], [R`$P(A)=0{,}8$ : $P(\overline A)$ ?`, R`$0{,}2$`],
    [R`Urne $4$ rouges, $6$ noires : $P(\text{rouge})$ ?`, R`$0{,}4$`], [R`Dé : $P(\text{obtenir }7)$ ?`, R`$0$`], [R`Deux pièces : $P(\text{deux piles})$ ?`, R`$\dfrac14$`], [R`Roue à $8$ secteurs égaux dont $2$ verts : $P(\text{vert})$ ?`, R`$\dfrac14$`],
    [R`Lettre au hasard dans BREVET : $P(E)$ ?`, R`$\dfrac13$`], [R`Dé : $P(\text{nombre premier})$ ?`, R`$\dfrac12$`]
  ]
}, R`
I :: s :: La tombola et le dé :: Une urne contient $5$ boules rouges, $3$ vertes et $2$ jaunes, indiscernables. On tire une boule. Calculer la probabilité d'obtenir une verte, puis de ne pas obtenir de rouge. On ajoute $n$ boules jaunes : pour quelle valeur de $n$ la probabilité de tirer une jaune vaut-elle $\dfrac12$ ? :: Comptez les boules. :: Après ajout il y a 10 + n boules. :: **Total.** Il y a $10$ boules équiprobables. ;; **Verte.** $P(V)=\dfrac3{10}$. ;; **Pas rouge.** $P(\overline R)=1-\dfrac5{10}=\dfrac12$. ;; **Ajout.** Il faut $\dfrac{2+n}{10+n}=\dfrac12$, soit $2(2+n)=10+n$. ;; **Conclusion.** $n=6$ : avec $8$ jaunes sur $16$ boules, la probabilité vaut bien $\dfrac12$.
F :: a :: Carte dans un jeu :: Dans un jeu de $32$ cartes, quelle est la probabilité de tirer un cœur ? :: Il y a 8 cœurs. :: Divisez par 32. :: Les $32$ cartes sont équiprobables. ;; Il y a $8$ cœurs. ;; La probabilité est $\dfrac8{32}=\dfrac14$.
F :: a :: Multiple de 3 :: On lance un dé à six faces. Probabilité d'obtenir un multiple de $3$ ? :: Listez les faces favorables. :: 3 et 6. :: Les issues favorables sont $3$ et $6$. ;; Il y a $6$ issues. ;; La probabilité est $\dfrac26=\dfrac13$.
F :: a :: Contraire :: La probabilité qu'un bus soit à l'heure est $0{,}87$. Quelle est la probabilité qu'il ne le soit pas ? :: Événement contraire. :: 1 − p. :: « Pas à l'heure » est le contraire de « à l'heure ». ;; $1-0{,}87=0{,}13$. ;; La probabilité est $0{,}13$.
F :: a :: Lettre au hasard :: On choisit au hasard une lettre du mot MATHEMATIQUES. Probabilité d'obtenir un M ? :: Comptez les lettres. :: Comptez les M. :: Le mot a $13$ lettres. ;; Il contient $2$ fois la lettre M. ;; La probabilité est $\dfrac2{13}$.
F :: c :: Possible ou non :: Parmi $0{,}4$ ; $\dfrac75$ ; $-0{,}2$ ; $1$, quels nombres peuvent être des probabilités ? :: Entre 0 et 1. :: 7/5 dépasse 1. :: Une probabilité est comprise entre $0$ et $1$. ;; $\dfrac75=1{,}4$ et $-0{,}2$ sont exclus. ;; Seuls $0{,}4$ et $1$ conviennent.
F :: c :: Fréquence observée :: On lance $500$ fois une punaise : elle tombe pointe en l'air $310$ fois. Estimer la probabilité de cet événement. :: La fréquence approche la probabilité. :: Divisez. :: La fréquence observée est $\dfrac{310}{500}$. ;; Elle vaut $0{,}62$. ;; On peut estimer la probabilité à environ $0{,}62$ ; ce n'est pas une valeur exacte.
F :: a :: Compléter une loi :: Une roue a trois couleurs : rouge avec la probabilité $0{,}5$, bleu $0{,}3$. Quelle est la probabilité du blanc, la troisième couleur ? :: La somme vaut 1. :: Retranchez. :: La somme des probabilités vaut $1$. ;; $1-0{,}5-0{,}3=0{,}2$. ;; La probabilité du blanc est $0{,}2$.
F :: p :: La mémoire du dé :: On n'a pas obtenu de $6$ depuis dix lancers d'un dé équilibré. Quelle est la probabilité d'un $6$ au prochain lancer ? :: Le dé a-t-il une mémoire ? :: Les lancers sont indépendants. :: Les lancers précédents n'influencent pas le suivant. ;; Les six faces restent équiprobables. ;; La probabilité est toujours $\dfrac16$.
I :: s :: Deux pièces :: On lance deux pièces équilibrées. Calculer la probabilité d'obtenir exactement un « pile ». :: Listez les quatre issues. :: PF et FP sont différentes. :: Les issues équiprobables sont PP, PF, FP et FF. ;; « Exactement un pile » correspond à PF et FP. ;; La probabilité est $\dfrac24=\dfrac12$.
I :: a :: Somme de deux dés :: On lance deux dés et on additionne. Probabilité d'obtenir $8$ ? :: Tableau de 36 cases. :: Comptez les couples de somme 8. :: Il y a $36$ couples équiprobables. ;; La somme $8$ s'obtient avec $(2;6),(3;5),(4;4),(5;3),(6;2)$. ;; La probabilité est $\dfrac5{36}$.
I :: a :: Au moins un six :: On lance deux dés. Probabilité d'obtenir au moins un $6$ ? :: Passez par le contraire. :: Aucun 6 : 5 × 5 cases. :: Le contraire est « aucun six ». ;; Il correspond à $5\times5=25$ cases sur $36$. ;; La probabilité cherchée est $1-\dfrac{25}{36}=\dfrac{11}{36}$.
I :: s :: Arbre avec remise :: Une urne contient $3$ boules blanches et $2$ noires. On tire une boule, on la remet, puis on tire une seconde. Probabilité de deux blanches ? :: Arbre : multipliez le long du chemin. :: La remise garde les mêmes probabilités. :: À chaque tirage, $P(B)=\dfrac35$. ;; On multiplie le long du chemin « blanche puis blanche ». ;; La probabilité est $\dfrac35\times\dfrac35=\dfrac9{25}$.
I :: s :: Arbre sans remise :: Même urne ($3$ blanches, $2$ noires), mais on ne remet pas la première boule. Probabilité de deux blanches ? :: Après une blanche, que reste-t-il ? :: 2 blanches sur 4. :: Au premier tirage, $P(B)=\dfrac35$. ;; Après une blanche, il reste $2$ blanches sur $4$ boules. ;; La probabilité est $\dfrac35\times\dfrac24=\dfrac3{10}$.
I :: c :: Jeu équitable :: On lance un dé : on gagne avec un nombre pair, sinon l'adversaire gagne. Le jeu est-il équitable ? Et si l'on gagne avec un nombre au moins égal à $3$ ? :: Comparez les probabilités de gagner. :: Équitable : une chance sur deux. :: $P(\text{pair})=\dfrac12$ : le jeu est équitable. ;; $P(\text{au moins }3)=\dfrac46=\dfrac23$. ;; Avec la seconde règle, le jeu n'est pas équitable.
I :: m :: Trouver le nombre de boules :: Un sac contient $8$ boules bleues et des boules rouges. La probabilité de tirer une bleue est $\dfrac25$. Combien y a-t-il de rouges ? :: 8 / total = 2/5. :: Trouvez le total. :: Si $N$ est le total, $\dfrac8N=\dfrac25$. ;; $2N=40$, donc $N=20$. ;; Il y a $20-8=12$ boules rouges.
I :: a :: Deux roues :: La roue A donne $1,2,3$ et la roue B donne $1,2$, avec des secteurs égaux. On multiplie les résultats. Probabilité d'un produit pair ? :: Faites un tableau de 6 cases. :: Comptez les produits pairs. :: Les six couples sont équiprobables et les produits sont $1,2,2,4,3,6$. ;; Les produits pairs sont $2,2,4,6$ : quatre cas. ;; La probabilité est $\dfrac46=\dfrac23$.
I :: s :: Tableau d'effectifs :: Dans un groupe de $30$ élèves, $12$ filles font de la musique, $6$ filles n'en font pas, $5$ garçons en font. On choisit un élève au hasard. Probabilité de choisir un garçon qui ne fait pas de musique ? :: Trouvez l'effectif manquant. :: 30 − 12 − 6 − 5. :: Les garçons qui ne font pas de musique sont $30-12-6-5=7$. ;; Tous les élèves sont équiprobables. ;; La probabilité est $\dfrac7{30}$.
I :: c :: Comparer deux urnes :: Urne 1 : $3$ gagnantes sur $8$. Urne 2 : $5$ gagnantes sur $14$. Dans laquelle vaut-il mieux tirer ? :: Comparez les fractions. :: Réduisez au même dénominateur 56. :: $\dfrac38=\dfrac{21}{56}$ et $\dfrac5{14}=\dfrac{20}{56}$. ;; $\dfrac{21}{56}>\dfrac{20}{56}$. ;; Il vaut mieux tirer dans l'urne 1.
A :: s :: Différence de deux dés :: On lance deux dés et on calcule la différence entre le plus grand et le plus petit. Quelle différence est la plus probable ? :: Comptez les cases pour 0, 1, 2… :: Le tableau a 36 cases. :: La différence $0$ apparaît $6$ fois et la différence $1$ apparaît $10$ fois. ;; Les différences $2,3,4,5$ apparaissent $8,6,4,2$ fois ; le total fait $36$. ;; La différence la plus probable est $1$, de probabilité $\dfrac{10}{36}=\dfrac5{18}$.
A :: s :: Code à deux chiffres :: On choisit au hasard un entier de $10$ à $99$. Probabilité qu'il soit un multiple de $5$ ? :: Comptez les entiers. :: Comptez les multiples de 5. :: Il y a $90$ entiers de $10$ à $99$. ;; Les multiples de $5$ vont de $10$ à $95$ : il y en a $18$. ;; La probabilité est $\dfrac{18}{90}=\dfrac15$.
A :: d :: Trois pièces :: On lance trois pièces. Montrer que la probabilité d'obtenir au moins un « face » vaut $\dfrac78$. :: Comptez les issues. :: Passez par le contraire. :: Il y a $2\times2\times2=8$ issues équiprobables. ;; Le contraire de « au moins un face » est « trois piles », une seule issue. ;; La probabilité est $1-\dfrac18=\dfrac78$.
A :: m :: Urne à compléter :: Une urne contient $4$ boules noires et $n$ blanches. La probabilité de tirer une blanche est $0{,}75$. Trouver $n$. :: n/(n+4) = 3/4. :: Produit en croix. :: $\dfrac{n}{n+4}=\dfrac34$. ;; $4n=3(n+4)=3n+12$. ;; $n=12$ boules blanches.
`);
})();
