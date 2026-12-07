/* Cours de Seconde, de Première et de Spé, avec leurs flashcards et automatismes.
   Chargé après content-extra.js et automatismes.js. Relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;

// La Spé remplace l'ancien niveau L2 : le chapitre à plusieurs variables y est rattaché.
for (const t of window.TOPICS) if (t.level === "L2") t.level = "Spé";
for (const e of window.EXERCISES) if (e.level === "L2") e.level = "Spé";

function course(c) {
  window.TOPICS.push({
    id: c.id, title: c.title, category: c.category, level: c.level, chapter: c.category + " — " + c.title, summary: c.summary,
    definitions: c.defs, properties: c.props, theorems: [{ title: c.theorem[0], statement: c.theorem[1], proof: c.theorem[2] }],
    methods: c.methods, commonErrors: c.errors, example: c.example, prerequisites: c.needs || [],
    lessonSections: c.sections.map(([title, body]) => ({ title, body })), counterExamples: []
  });
  for (const [front, back] of c.cards) window.FLASHCARDS.push({ topic: c.id, front, back });
  c.auto.forEach(([question, answer], i) => window.AUTOMATISMES.push({ id: "q-" + c.id + "-" + i, topic: c.id, question, answer }));
}

/* ───────── Seconde ───────── */
course({
  id: "sec-calcul", title: "Calcul littéral", category: "Algèbre", level: "Seconde",
  summary: "Développer, factoriser et utiliser les identités remarquables.",
  defs: [["Développer", R`Transformer un produit en somme, par exemple $k(a+b)=ka+kb$.`], ["Factoriser", R`Transformer une somme en produit, par exemple $ka+kb=k(a+b)$.`], ["Puissance", R`Pour $n$ entier naturel non nul, $a^n$ est le produit de $n$ facteurs égaux à $a$.`]],
  props: [R`$(a+b)^2=a^2+2ab+b^2$`, R`$(a-b)^2=a^2-2ab+b^2$`, R`$(a+b)(a-b)=a^2-b^2$`],
  theorem: ["Troisième identité remarquable", R`Pour tous réels $a$ et $b$ : $(a+b)(a-b)=a^2-b^2$.`, R`**Développement.** On distribue : $(a+b)(a-b)=a^2-ab+ba-b^2$.

**Réduction.** Les termes $-ab$ et $+ba$ s'annulent, il reste $a^2-b^2$.`],
  methods: [R`Pour factoriser, chercher d'abord un facteur commun, puis une identité remarquable.`, R`Contrôler un calcul en remplaçant $x$ par une valeur simple dans les deux écritures.`],
  errors: [R`Écrire $(a+b)^2=a^2+b^2$ : il manque le double produit $2ab$.`, R`Oublier de changer les signes devant une parenthèse précédée d'un « moins ».`],
  example: R`Factoriser $9x^2-16$. On reconnaît $(3x)^2-4^2$, donc $9x^2-16=(3x-4)(3x+4)$.`,
  sections: [["Développer un produit", R`Développer, c'est distribuer chaque terme d'un facteur sur l'autre : $(a+b)(c+d)=ac+ad+bc+bd$. On réduit ensuite les termes de même degré pour obtenir l'écriture la plus courte.`], ["Les identités remarquables", R`Trois égalités reviennent sans cesse. Elles se lisent dans les deux sens : de gauche à droite pour développer, de droite à gauche pour factoriser. Reconnaître un carré est la clé.`], ["Factoriser avec méthode", R`On cherche un facteur commun à tous les termes. S'il n'y en a pas, on teste une différence de deux carrés ou un carré parfait. Une expression factorisée permet de résoudre une équation produit nul.`]],
  cards: [["Développer (a+b)²", "a² + 2ab + b²"], ["Factoriser a² − b²", "(a − b)(a + b)"], ["Équation produit nul", "A·B = 0 équivaut à A = 0 ou B = 0."]],
  auto: [[R`Développer $(x+3)^2$.`, R`$x^2+6x+9$`], [R`Factoriser $x^2-25$.`, R`$(x-5)(x+5)$`], [R`Factoriser $4x+12$.`, R`$4(x+3)$`], [R`$2^3\times 2^2$ ?`, R`$2^5=32$`]]
});
course({
  id: "sec-equations", title: "Équations et inéquations", category: "Algèbre", level: "Seconde",
  summary: "Résoudre des équations et des inéquations du premier degré, y compris sous forme de produit.", needs: ["sec-calcul"],
  defs: [["Solution", R`Une valeur de l'inconnue qui rend l'égalité (ou l'inégalité) vraie.`], ["Équations équivalentes", R`Deux équations qui ont exactement les mêmes solutions.`]],
  props: [R`On peut ajouter un même nombre aux deux membres.`, R`Multiplier une inégalité par un nombre strictement négatif change son sens.`, R`$AB=0$ équivaut à $A=0$ ou $B=0$.`],
  theorem: ["Équation du premier degré", R`Si $a\neq0$, l'équation $ax+b=0$ admet une unique solution $x=-\dfrac ba$.`, R`**Existence.** $ax+b=0$ équivaut à $ax=-b$. Comme $a\neq0$, on divise par $a$ : $x=-b/a$.

**Vérification.** Réciproquement, $a\times(-b/a)+b=0$ : cette valeur est bien solution, et c'est la seule.`],
  methods: [R`Regrouper les termes en $x$ d'un côté et les constantes de l'autre.`, R`Pour un produit ou un quotient, dresser un tableau de signes.`],
  errors: [R`Oublier de renverser le sens en divisant par un nombre négatif.`, R`Diviser par une expression qui peut être nulle.`],
  example: R`Résoudre $-2x+5>1$. On a $-2x>-4$ ; en divisant par $-2$ (négatif) : $x<2$. $S=\,]-\infty,2[$.`,
  sections: [["Résoudre une équation", R`On transforme l'équation en équations équivalentes jusqu'à isoler l'inconnue. Chaque opération doit être appliquée aux deux membres, et l'on vérifie la solution à la fin.`], ["Résoudre une inéquation", R`La méthode est la même, avec une règle supplémentaire : multiplier ou diviser par un nombre négatif renverse l'inégalité. L'ensemble des solutions s'écrit avec un intervalle.`], ["Produit nul et tableau de signes", R`Quand un membre est factorisé et l'autre nul, chaque facteur est étudié séparément. Pour une inéquation, le tableau de signes résume le signe du produit sur chaque intervalle.`]],
  cards: [["Solution de ax + b = 0 (a ≠ 0)", "x = −b/a"], ["Multiplier une inégalité par un négatif", "Le sens de l'inégalité change."], ["Intervalle ]a ; +∞[", "L'ensemble des réels strictement supérieurs à a."]],
  auto: [[R`Résoudre $3x=12$.`, R`$x=4$`], [R`Résoudre $x-7>0$.`, R`$x>7$`], [R`Résoudre $-x<2$.`, R`$x>-2$`], [R`Résoudre $(x-1)(x+4)=0$.`, R`$x=1$ ou $x=-4$`]]
});
course({
  id: "sec-vectors", title: "Vecteurs et droites", category: "Algèbre", level: "Seconde",
  summary: "Coordonnées, colinéarité, milieu, distance et équations de droites dans le plan.",
  defs: [["Coordonnées d'un vecteur", R`$\overrightarrow{AB}$ a pour coordonnées $(x_B-x_A,\;y_B-y_A)$.`], ["Colinéarité", R`$\vec u(a,b)$ et $\vec v(c,d)$ sont colinéaires lorsque $ad-bc=0$.`]],
  props: [R`Le milieu de $[AB]$ est $\left(\dfrac{x_A+x_B}{2},\dfrac{y_A+y_B}{2}\right)$.`, R`Dans un repère orthonormé, $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`, R`Une droite non verticale a une équation $y=mx+p$.`],
  theorem: ["Pente d'une droite", R`Si $x_A\neq x_B$, la droite $(AB)$ a pour coefficient directeur $m=\dfrac{y_B-y_A}{x_B-x_A}$.`, R`**Équation.** La droite n'est pas verticale : elle a une équation $y=mx+p$, vérifiée par $A$ et par $B$.

**Soustraction.** On obtient $y_B-y_A=m(x_B-x_A)$. Comme $x_B-x_A\neq0$, on divise.`],
  methods: [R`Pour prouver que trois points sont alignés, tester la colinéarité de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`, R`Trouver d'abord $m$, puis $p$ avec les coordonnées d'un point.`],
  errors: [R`Inverser l'ordre : c'est « extrémité moins origine ».`, R`Utiliser la formule de distance dans un repère non orthonormé.`],
  example: R`Avec $A(1,2)$ et $B(3,8)$ : $m=\dfrac{8-2}{3-1}=3$ puis $2=3\times1+p$ donne $p=-1$. La droite est $y=3x-1$.`,
  sections: [["Coordonnées et opérations", R`Un vecteur traduit un déplacement. On additionne les vecteurs coordonnée par coordonnée et on les multiplie par un réel de la même façon. Deux vecteurs égaux ont les mêmes coordonnées.`], ["Colinéarité et alignement", R`Deux vecteurs colinéaires ont la même direction. Le déterminant $ad-bc$ donne un critère rapide, utile pour l'alignement de points ou le parallélisme de droites.`], ["Équations de droites", R`Une droite non verticale s'écrit $y=mx+p$ ; une droite verticale s'écrit $x=c$. Deux droites non verticales sont parallèles quand elles ont le même coefficient directeur.`]],
  cards: [["Coordonnées de AB", "(xB − xA ; yB − yA)"], ["Colinéarité de u(a,b) et v(c,d)", "ad − bc = 0"], ["Droites parallèles (non verticales)", "Même coefficient directeur."]],
  auto: [[R`$A(0,0)$, $B(3,4)$ : distance $AB$ ?`, R`$5$`], [R`Milieu de $A(2,6)$ et $B(4,0)$ ?`, R`$(3,3)$`], [R`Pente de $y=4-2x$ ?`, R`$-2$`], [R`$(1,2)$ et $(3,6)$ sont-ils colinéaires ?`, R`Oui.`]]
});
course({
  id: "sec-functions", title: "Fonctions de référence", category: "Analyse", level: "Seconde",
  summary: "Image, antécédent, variations et fonctions affine, carré, inverse et racine carrée.",
  defs: [["Image et antécédent", R`Si $f(a)=b$, alors $b$ est l'image de $a$ et $a$ est un antécédent de $b$.`], ["Fonction croissante", R`$f$ est croissante sur $I$ si $a\le b$ implique $f(a)\le f(b)$ pour tous $a,b\in I$.`], ["Fonction affine", R`$f(x)=mx+p$.`]],
  props: [R`$x\mapsto mx+p$ est croissante si $m>0$, décroissante si $m<0$.`, R`$x\mapsto x^2$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$.`, R`$x\mapsto 1/x$ décroît sur $]-\infty,0[$ et sur $]0,+\infty[$.`],
  theorem: ["Variations de la fonction carré", R`La fonction $x\mapsto x^2$ est croissante sur $[0,+\infty[$.`, R`**Factorisation.** Soient $0\le a<b$. Alors $b^2-a^2=(b-a)(b+a)$.

**Signe.** Les facteurs $b-a$ et $b+a$ sont strictement positifs, donc $b^2>a^2$.`],
  methods: [R`Pour comparer deux images, utiliser le sens de variation sur un intervalle.`, R`Pour résoudre $f(x)=k$ graphiquement, lire les abscisses des points d'ordonnée $k$.`],
  errors: [R`Confondre image et antécédent.`, R`Dire que $1/x$ est décroissante sur $\mathbb R^*$ tout entier.`],
  example: R`Comparer $(-3)^2$ et $(-2)^2$ : $-3<-2$ et la fonction carré décroît sur les négatifs, donc $9>4$.`,
  sections: [["Vocabulaire des fonctions", R`Une fonction associe à chaque nombre de son ensemble de définition une unique image. Un même nombre peut avoir plusieurs antécédents, ou aucun. La courbe rassemble les points $(x,f(x))$.`], ["Variations", R`Le tableau de variations indique où la fonction monte et où elle descend. Un maximum est la plus grande valeur atteinte sur l'intervalle ; un minimum est la plus petite.`], ["Les fonctions de référence", R`Affine, carré, inverse et racine carrée servent de modèles. Connaître leurs courbes et leurs variations permet de comparer des nombres sans calculatrice.`]],
  cards: [["Antécédent de b", "Tout nombre a tel que f(a) = b."], ["Variations de x ↦ x²", "Décroissante puis croissante, minimum 0 en 0."], ["Ensemble de définition de 1/x", "Tous les réels sauf 0."]],
  auto: [[R`$f(x)=2x-3$ : $f(5)$ ?`, R`$7$`], [R`Antécédents de $9$ par $x\mapsto x^2$ ?`, R`$-3$ et $3$`], [R`$\sqrt{49}$ ?`, R`$7$`], [R`$x\mapsto -3x+1$ est-elle croissante ?`, R`Non, elle est décroissante.`]]
});
course({
  id: "sec-probability", title: "Statistiques et probabilités", category: "Analyse", level: "Seconde",
  summary: "Moyenne, médiane, fréquences et premiers calculs de probabilités.",
  defs: [["Moyenne", R`La somme des valeurs divisée par leur nombre.`], ["Médiane", R`Une valeur qui partage la série ordonnée en deux moitiés.`], ["Probabilité en équiprobabilité", R`$P(A)=\dfrac{\text{issues favorables}}{\text{issues possibles}}$.`]],
  props: [R`$0\le P(A)\le 1$.`, R`$P(\overline A)=1-P(A)$.`, R`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`],
  theorem: ["Événement contraire", R`Pour tout événement $A$, $P(\overline A)=1-P(A)$.`, R`**Partition.** $A$ et $\overline A$ sont incompatibles et leur réunion est l'univers $\Omega$.

**Conclusion.** Donc $P(A)+P(\overline A)=P(\Omega)=1$.`],
  methods: [R`Ranger la série avant de chercher la médiane.`, R`Utiliser un arbre ou un tableau pour deux épreuves.`],
  errors: [R`Chercher la médiane sans ordonner les valeurs.`, R`Additionner des probabilités d'événements qui se recoupent sans retirer l'intersection.`],
  example: R`Série $4,9,5,12,10$ : moyenne $40/5=8$ ; ordonnée $4,5,9,10,12$, médiane $9$.`,
  sections: [["Résumer une série", R`La moyenne tient compte de toutes les valeurs et réagit aux valeurs extrêmes. La médiane dépend surtout de l'ordre et résiste mieux à ces valeurs. L'étendue mesure l'écart entre la plus grande et la plus petite.`], ["Modéliser le hasard", R`On décrit l'univers des issues puis on attribue des probabilités dont la somme vaut $1$. Lorsque les issues sont également probables, il suffit de compter.`], ["Combiner des événements", R`La réunion correspond à « ou », l'intersection à « et ». Le contraire est souvent plus simple à calculer, notamment pour « au moins un ».`]],
  cards: [["Moyenne", "Somme des valeurs divisée par leur nombre."], ["Médiane", "Valeur centrale de la série ordonnée."], ["P(contraire de A)", "1 − P(A)"]],
  auto: [[R`Moyenne de $2,4,9$ ?`, R`$5$`], [R`Médiane de $7,1,3$ ?`, R`$3$`], [R`Dé équilibré : $P(\text{obtenir }5)$ ?`, R`$1/6$`], [R`$P(A)=0{,}3$ : $P(\overline A)$ ?`, R`$0{,}7$`]]
});

/* ───────── Première ───────── */
course({
  id: "pre-quadratic", title: "Second degré", category: "Algèbre", level: "Première",
  summary: "Forme canonique, discriminant, racines et signe d'un trinôme.", needs: ["sec-calcul"],
  defs: [["Trinôme", R`$f(x)=ax^2+bx+c$ avec $a\neq0$.`], ["Discriminant", R`$\Delta=b^2-4ac$.`], ["Forme canonique", R`$a(x-\alpha)^2+\beta$ avec $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$.`]],
  props: [R`Si $\Delta>0$, deux racines $\dfrac{-b\pm\sqrt\Delta}{2a}$.`, R`Si $\Delta=0$, une racine double $-\dfrac{b}{2a}$.`, R`Le trinôme est du signe de $a$ à l'extérieur des racines.`],
  theorem: ["Somme et produit des racines", R`Si $x_1,x_2$ sont les racines, alors $x_1+x_2=-\dfrac ba$ et $x_1x_2=\dfrac ca$.`, R`**Factorisation.** $ax^2+bx+c=a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$.

**Identification.** On identifie les coefficients et on divise par $a\neq0$.`],
  methods: [R`Chercher une racine évidente avant de calculer $\Delta$.`, R`Pour une inéquation, trouver les racines puis appliquer la règle des signes.`],
  errors: [R`Oublier les parenthèses dans $b^2$ quand $b$ est négatif.`, R`Dire qu'un trinôme sans racine réelle est nul quelque part.`],
  example: R`$x^2-6x+5$ : $\Delta=36-20=16$, racines $1$ et $5$, négatif entre elles.`,
  sections: [["Forme canonique", R`En complétant le carré, on met en évidence le sommet de la parabole $(\alpha,\beta)$. Elle donne immédiatement l'extremum et le sens de variation.`], ["Résoudre avec le discriminant", R`Le signe de $\Delta$ indique le nombre de racines réelles. La parabole coupe l'axe des abscisses deux fois, le touche une fois, ou ne le rencontre pas.`], ["Signe du trinôme", R`Un trinôme garde le signe de $a$ sauf entre ses racines lorsqu'elles existent. Cette règle suffit à résoudre les inéquations du second degré.`]],
  cards: [["Discriminant", "Δ = b² − 4ac"], ["Abscisse du sommet", "−b/(2a)"], ["Somme des racines", "−b/a"]],
  auto: [[R`$\Delta$ de $x^2+x-2$ ?`, R`$9$`], [R`Racines de $x^2-4$ ?`, R`$-2$ et $2$`], [R`Sommet de $y=(x-3)^2+1$ ?`, R`$(3,1)$`], [R`Signe de $x^2+1$ ?`, R`Toujours strictement positif.`]]
});
course({
  id: "pre-scalar", title: "Produit scalaire", category: "Algèbre", level: "Première",
  summary: "Calculer un produit scalaire, prouver une orthogonalité et obtenir une longueur ou un angle.", needs: ["sec-vectors"],
  defs: [["Produit scalaire en repère orthonormé", R`$\vec u\cdot\vec v=xx'+yy'$.`], ["Forme géométrique", R`$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos\theta$ pour des vecteurs non nuls.`]],
  props: [R`$\vec u\cdot\vec v=\vec v\cdot\vec u$.`, R`$\vec u\cdot\vec u=\|\vec u\|^2$.`, R`$\vec u\perp\vec v$ équivaut à $\vec u\cdot\vec v=0$.`],
  theorem: ["Formule d'Al-Kashi", R`Dans un triangle $ABC$ : $BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A$.`, R`**Décomposition.** $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$.

**Carré scalaire.** $BC^2=AC^2+AB^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$.

**Angle.** Or $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\cdot AC\cos\widehat A$.`],
  methods: [R`Choisir la formule selon les données : coordonnées, angle ou longueurs.`, R`Pour un angle droit, calculer le produit scalaire et vérifier qu'il est nul.`],
  errors: [R`Additionner les produits des mauvaises coordonnées.`, R`Oublier que le résultat est un nombre, pas un vecteur.`],
  example: R`$\vec u(2,1)$ et $\vec v(-1,2)$ : $\vec u\cdot\vec v=-2+2=0$, les vecteurs sont orthogonaux.`,
  sections: [["Trois façons de calculer", R`Selon la situation, on utilise les coordonnées, les normes et l'angle, ou la projection orthogonale. Ces trois méthodes donnent le même nombre.`], ["Orthogonalité", R`Un produit scalaire nul caractérise la perpendicularité. C'est l'outil le plus direct pour démontrer qu'un triangle est rectangle.`], ["Longueurs et angles", R`La formule d'Al-Kashi généralise le théorème de Pythagore et permet de calculer une longueur ou un angle dans un triangle quelconque.`]],
  cards: [["Produit scalaire avec coordonnées", "xx′ + yy′ (repère orthonormé)"], ["Vecteurs orthogonaux", "Leur produit scalaire est nul."], ["Al-Kashi", "a² = b² + c² − 2bc·cos A"]],
  auto: [[R`$(1,2)\cdot(3,4)$ ?`, R`$11$`], [R`$(2,0)\cdot(0,5)$ ?`, R`$0$`], [R`$\|(6,8)\|$ ?`, R`$10$`], [R`$\cos 90^\circ$ ?`, R`$0$`]]
});
course({
  id: "pre-sequences", title: "Suites arithmétiques et géométriques", category: "Analyse", level: "Première",
  summary: "Définir une suite, calculer un terme et une somme.", needs: ["sec-functions"],
  defs: [["Suite arithmétique", R`$u_{n+1}=u_n+r$.`], ["Suite géométrique", R`$u_{n+1}=q\,u_n$.`]],
  props: [R`Arithmétique : $u_n=u_0+nr$.`, R`Géométrique : $u_n=u_0q^n$.`, R`$1+2+\dots+n=\dfrac{n(n+1)}{2}$.`],
  theorem: ["Somme géométrique", R`Si $q\neq1$ : $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`, R`**Décalage.** Notons $S$ la somme. Alors $qS=q+\dots+q^{n+1}$.

**Différence.** $S-qS=1-q^{n+1}$, et l'on divise par $1-q\neq0$.`],
  methods: [R`Pour reconnaître le type de suite, étudier la différence ou le quotient de deux termes consécutifs.`, R`Compter soigneusement le nombre de termes d'une somme.`],
  errors: [R`Confondre raison et premier terme.`, R`Oublier un terme : de $u_0$ à $u_n$ il y en a $n+1$.`],
  example: R`$u_0=5$, $r=3$ : $u_{10}=5+30=35$.`,
  sections: [["Deux façons de définir une suite", R`Une suite peut être donnée par une formule en fonction de $n$ ou par une relation de récurrence avec un premier terme. La seconde demande de calculer les termes de proche en proche.`], ["Les suites arithmétiques", R`On ajoute toujours le même nombre : la croissance est régulière et les points sont alignés. La somme de termes consécutifs vaut le nombre de termes multiplié par la moyenne des extrêmes.`], ["Les suites géométriques", R`On multiplie toujours par le même nombre : la croissance ou la décroissance est exponentielle. Elles modélisent les évolutions en pourcentage constant.`]],
  cards: [["Terme général arithmétique", "uₙ = u₀ + n·r"], ["Terme général géométrique", "uₙ = u₀·qⁿ"], ["1 + 2 + … + n", "n(n+1)/2"]],
  auto: [[R`$u_0=2$, $r=5$ : $u_3$ ?`, R`$17$`], [R`$u_0=1$, $q=3$ : $u_4$ ?`, R`$81$`], [R`$1+2+\dots+10$ ?`, R`$55$`], [R`Raison d'une hausse de $10\,\%$ par an ?`, R`$1{,}1$`]]
});
course({
  id: "pre-derivative", title: "Dérivation en Première", category: "Analyse", level: "Première",
  summary: "Nombre dérivé, tangente et variations d'une fonction.", needs: ["sec-functions"],
  defs: [["Nombre dérivé", R`$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$, lorsque cette limite existe et est finie.`], ["Tangente", R`La droite d'équation $y=f'(a)(x-a)+f(a)$.`]],
  props: [R`$(x^n)'=nx^{n-1}$.`, R`$(uv)'=u'v+uv'$.`, R`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ là où $v\neq0$.`],
  theorem: ["Dérivée de la fonction carré", R`La fonction $f(x)=x^2$ est dérivable et $f'(a)=2a$.`, R`**Taux de variation.** Pour $h\neq0$ : $\dfrac{(a+h)^2-a^2}{h}=\dfrac{2ah+h^2}{h}=2a+h$.

**Limite.** Quand $h\to0$, ce taux tend vers $2a$.`],
  methods: [R`Dériver, factoriser $f'(x)$, puis étudier son signe.`, R`Pour la tangente, calculer $f(a)$ et $f'(a)$ séparément.`],
  errors: [R`Écrire $(uv)'=u'v'$.`, R`Confondre $f(a)$ et $f'(a)$ dans l'équation de la tangente.`],
  example: R`$f(x)=x^3-3x$ : $f'(x)=3(x-1)(x+1)$, donc $f$ croît, décroît sur $[-1,1]$, puis croît.`,
  sections: [["Du taux de variation à la dérivée", R`Le taux de variation mesure la pente d'une sécante. En rapprochant les deux points, la sécante tend vers la tangente et sa pente vers le nombre dérivé.`], ["Règles de calcul", R`Somme, produit et quotient se dérivent avec des formules précises. Les puissances suivent la règle $nx^{n-1}$, à combiner avec ces formules.`], ["Variations et extremums", R`Sur un intervalle, une dérivée positive donne une fonction croissante et une dérivée négative une fonction décroissante. Un changement de signe signale un extremum local.`]],
  cards: [["Équation de la tangente", "y = f′(a)(x − a) + f(a)"], ["Dérivée de xⁿ", "n·xⁿ⁻¹"], ["Dérivée d'un produit", "u′v + uv′"]],
  auto: [[R`Dérivée de $x^3$ ?`, R`$3x^2$`], [R`Dérivée de $5x-2$ ?`, R`$5$`], [R`Dérivée de $1/x$ ?`, R`$-1/x^2$`], [R`$f'(x)>0$ sur $I$ : variations ?`, R`$f$ est croissante sur $I$.`]]
});
course({
  id: "pre-exponential", title: "Exponentielle et trigonométrie", category: "Analyse", level: "Première",
  summary: "La fonction exponentielle, ses règles de calcul, et le cercle trigonométrique.", needs: ["pre-derivative"],
  defs: [["Exponentielle", R`L'unique fonction dérivable sur $\mathbb R$ telle que $f'=f$ et $f(0)=1$.`], ["Radian", R`La mesure d'un angle qui intercepte, sur le cercle de rayon $1$, un arc de longueur égale à la mesure.`]],
  props: [R`$e^{a+b}=e^ae^b$.`, R`$e^x>0$ pour tout réel $x$.`, R`$\cos^2x+\sin^2x=1$.`],
  theorem: ["Inverse d'une exponentielle", R`Pour tout réel $x$, $e^{-x}=\dfrac1{e^x}$.`, R`**Produit.** $e^{x}e^{-x}=e^{x+(-x)}=e^0=1$.

**Conclusion.** Comme $e^x\neq0$, on obtient $e^{-x}=1/e^x$.`],
  methods: [R`Utiliser que l'exponentielle est strictement croissante : $e^a=e^b$ équivaut à $a=b$.`, R`Placer l'angle sur le cercle avant de lire cosinus et sinus.`],
  errors: [R`Écrire $e^{a+b}=e^a+e^b$.`, R`Mélanger degrés et radians.`],
  example: R`Résoudre $e^{2x}=e^{x+3}$ : $2x=x+3$, donc $x=3$.`,
  sections: [["Une fonction égale à sa dérivée", R`L'exponentielle modélise les phénomènes dont la vitesse de variation est proportionnelle à la quantité présente. Elle est strictement positive et strictement croissante.`], ["Calculer avec les puissances de e", R`Les règles des puissances s'appliquent : un produit devient une somme d'exposants, un quotient une différence. Elles permettent de simplifier puis de résoudre.`], ["Le cercle trigonométrique", R`À chaque réel correspond un point du cercle de rayon $1$ ; ses coordonnées sont le cosinus et le sinus. La périodicité de $2\pi$ traduit un tour complet.`]],
  cards: [["e^(a+b)", "e^a · e^b"], ["Dérivée de e^x", "e^x"], ["180 degrés en radians", "π"]],
  auto: [[R`$e^0$ ?`, R`$1$`], [R`$e^2\times e^3$ ?`, R`$e^5$`], [R`$\cos 0$ ?`, R`$1$`], [R`$90^\circ$ en radians ?`, R`$\pi/2$`]]
});
course({
  id: "pre-probability", title: "Probabilités conditionnelles", category: "Analyse", level: "Première",
  summary: "Arbres pondérés, probabilités conditionnelles, indépendance et variables aléatoires.", needs: ["sec-probability"],
  defs: [["Probabilité conditionnelle", R`Si $P(A)>0$ : $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$.`], ["Indépendance", R`$P(A\cap B)=P(A)P(B)$.`], ["Espérance", R`$E(X)=\sum x_i\,P(X=x_i)$.`]],
  props: [R`$P(A\cap B)=P(A)\,P_A(B)$.`, R`La somme des probabilités issues d'un même nœud vaut $1$.`],
  theorem: ["Probabilités totales", R`Si $0<P(A)<1$ : $P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$.`, R`**Découpage.** $B$ est la réunion disjointe de $A\cap B$ et de $\overline A\cap B$.

**Produit.** On additionne les deux probabilités et on applique la formule du produit à chacune.`],
  methods: [R`Dessiner l'arbre, multiplier le long d'un chemin, additionner les chemins.`, R`Dresser la loi d'une variable aléatoire avant de calculer son espérance.`],
  errors: [R`Confondre $P_A(B)$ et $P_B(A)$.`, R`Confondre indépendance et incompatibilité.`],
  example: R`$P(A)=0{,}4$, $P_A(B)=0{,}5$, $P_{\overline A}(B)=0{,}2$ : $P(B)=0{,}2+0{,}12=0{,}32$.`,
  sections: [["Conditionner", R`Savoir qu'un événement est réalisé réduit l'univers à cet événement. La probabilité conditionnelle mesure alors la part des cas favorables parmi ceux qui restent.`], ["Les arbres pondérés", R`L'arbre organise les étapes d'une expérience. Chaque branche porte une probabilité conditionnelle ; le produit le long d'un chemin donne la probabilité de l'intersection.`], ["Variables aléatoires", R`Une variable aléatoire associe un nombre à chaque issue. Son espérance représente la valeur moyenne attendue sur un grand nombre d'expériences.`]],
  cards: [["P_A(B)", "P(A∩B) / P(A)"], ["Indépendance", "P(A∩B) = P(A)·P(B)"], ["Espérance", "Σ xᵢ·P(X = xᵢ)"]],
  auto: [[R`$P(A)=0{,}5$, $P_A(B)=0{,}4$ : $P(A\cap B)$ ?`, R`$0{,}2$`], [R`Somme des branches d'un nœud ?`, R`$1$`], [R`$X$ vaut $0$ ou $10$ à parts égales : $E(X)$ ?`, R`$5$`], [R`Indépendants, $0{,}2$ et $0{,}5$ : $P(A\cap B)$ ?`, R`$0{,}1$`]]
});

/* ───────── Spé ───────── */
course({
  id: "spe-reduction", title: "Réduction des endomorphismes", category: "Algèbre", level: "Spé",
  summary: "Polynôme caractéristique, polynômes annulateurs, diagonalisation et trigonalisation.", needs: ["eigenvalues"],
  defs: [["Polynôme caractéristique", R`$\chi_u(X)=\det(X\,\mathrm{Id}-u)$.`], ["Polynôme annulateur", R`$P$ tel que $P(u)=0$.`], ["Nilpotence", R`$u$ est nilpotent s'il existe $p$ tel que $u^p=0$.`]],
  props: [R`Les valeurs propres sont les racines de $\chi_u$.`, R`Toute valeur propre est racine de tout polynôme annulateur.`, R`$u$ est diagonalisable si et seulement s'il admet un polynôme annulateur scindé à racines simples.`],
  theorem: ["Valeurs propres et polynôme annulateur", R`Si $P(u)=0$ et si $\lambda$ est valeur propre de $u$, alors $P(\lambda)=0$.`, R`**Vecteur propre.** Soit $x\neq0$ avec $u(x)=\lambda x$. Par récurrence, $u^k(x)=\lambda^kx$.

**Polynôme.** Par linéarité, $P(u)(x)=P(\lambda)x$.

**Conclusion.** Comme $P(u)=0$ et $x\neq0$, on a $P(\lambda)=0$.`],
  methods: [R`Calculer $\chi_u$, puis comparer pour chaque valeur propre la dimension du sous-espace propre à la multiplicité.`, R`Chercher un annulateur simple, par exemple pour une projection ($p^2=p$).`],
  errors: [R`Croire que toute racine d'un annulateur est valeur propre.`, R`Conclure à la non-diagonalisabilité dès qu'une valeur propre est multiple.`],
  example: R`Une projection vérifie $p^2-p=0$ : le polynôme $X(X-1)$ est scindé à racines simples, donc $p$ est diagonalisable.`,
  sections: [["Pourquoi réduire", R`Réduire un endomorphisme, c'est trouver une base où sa matrice est la plus simple possible. Les puissances, les suites récurrentes et les systèmes différentiels deviennent alors accessibles.`], ["Critères de diagonalisation", R`La somme des sous-espaces propres est directe. L'endomorphisme est diagonalisable exactement lorsque cette somme remplit tout l'espace, c'est-à-dire lorsque les dimensions s'additionnent à la dimension totale.`], ["Polynômes annulateurs", R`Le théorème de Cayley-Hamilton affirme que $\chi_u(u)=0$. Un polynôme annulateur permet de calculer un inverse, des puissances, et fournit des critères de diagonalisation.`]],
  cards: [["Cayley-Hamilton", "χᵤ(u) = 0"], ["Critère par annulateur", "Diagonalisable ⇔ annulateur scindé à racines simples."], ["Trigonalisable", "⇔ χᵤ est scindé."]],
  auto: [[R`Valeurs propres possibles si $u^2=u$ ?`, R`$0$ et $1$`], [R`Valeur propre d'un nilpotent ?`, R`Seulement $0$.`], [R`$\chi$ d'une matrice $\operatorname{diag}(1,2)$ ?`, R`$(X-1)(X-2)$`], [R`$n$ valeurs propres distinctes en dimension $n$ ?`, R`Diagonalisable.`]]
});
course({
  id: "spe-symmetric", title: "Endomorphismes symétriques et orthogonaux", category: "Algèbre", level: "Spé",
  summary: "Théorème spectral, isométries vectorielles et matrices orthogonales.", needs: ["euclidean"],
  defs: [["Endomorphisme symétrique", R`$\langle u(x),y\rangle=\langle x,u(y)\rangle$ pour tous $x,y$.`], ["Matrice orthogonale", R`$M^{\top}M=I_n$.`]],
  props: [R`Dans une base orthonormée, un endomorphisme symétrique a une matrice symétrique.`, R`Une matrice orthogonale vérifie $\det M=\pm1$.`, R`Toute matrice symétrique réelle est diagonalisable dans une base orthonormée.`],
  theorem: ["Orthogonalité des sous-espaces propres", R`Pour $u$ symétrique, deux vecteurs propres associés à des valeurs propres distinctes sont orthogonaux.`, R`**Deux calculs.** Si $u(x)=\lambda x$ et $u(y)=\mu y$, la symétrie donne $\lambda\langle x,y\rangle=\langle u(x),y\rangle=\langle x,u(y)\rangle=\mu\langle x,y\rangle$.

**Conclusion.** Comme $\lambda\neq\mu$, on obtient $\langle x,y\rangle=0$.`],
  methods: [R`Diagonaliser, puis orthonormaliser chaque sous-espace propre.`, R`En dimension $2$, identifier rotation ($\det=1$) ou réflexion ($\det=-1$).`],
  errors: [R`Appliquer le théorème spectral à une matrice symétrique complexe.`, R`Oublier de normer les vecteurs de la base.`],
  example: R`$\begin{pmatrix}2&1\\1&2\end{pmatrix}$ a pour valeurs propres $3$ et $1$, de vecteurs propres orthogonaux $(1,1)$ et $(1,-1)$.`,
  sections: [["Symétrie et produit scalaire", R`La symétrie permet de faire passer l'endomorphisme d'un côté à l'autre du produit scalaire. Elle impose une structure très rigide aux sous-espaces propres.`], ["Le théorème spectral", R`En dimension finie, tout endomorphisme symétrique d'un espace euclidien possède une base orthonormée de vecteurs propres. C'est le résultat central du chapitre.`], ["Les isométries vectorielles", R`Elles conservent la norme et le produit scalaire. Leurs matrices dans une base orthonormée sont orthogonales ; en dimension $2$ ce sont les rotations et les réflexions.`]],
  cards: [["Théorème spectral", "Symétrique réel ⇒ diagonalisable en base orthonormée."], ["Matrice orthogonale", "ᵗM·M = I"], ["Déterminant d'une isométrie", "±1"]],
  auto: [[R`Inverse d'une matrice orthogonale $M$ ?`, R`$M^{\top}$`], [R`$\det$ d'une rotation plane ?`, R`$1$`], [R`Une matrice symétrique réelle est-elle diagonalisable ?`, R`Oui.`], [R`Valeurs propres réelles possibles d'une isométrie ?`, R`$-1$ et $1$`]]
});
course({
  id: "spe-groups", title: "Groupes et structures", category: "Algèbre", level: "Spé",
  summary: "Groupes, sous-groupes, morphismes et groupe des entiers modulo n.",
  defs: [["Groupe", R`Un ensemble muni d'une loi associative, avec un neutre, où tout élément admet un inverse.`], ["Morphisme", R`$f(xy)=f(x)f(y)$.`], ["Ordre d'un élément", R`Le plus petit $k\ge1$ tel que $x^k=e$, s'il existe.`]],
  props: [R`Le neutre et l'inverse sont uniques.`, R`Le noyau d'un morphisme est un sous-groupe.`, R`Un morphisme est injectif si et seulement si son noyau est réduit au neutre.`],
  theorem: ["Injectivité d'un morphisme", R`Un morphisme de groupes $f$ est injectif si et seulement si $\ker f=\{e\}$.`, R`**Sens direct.** Si $f$ est injectif et $f(x)=e=f(e)$, alors $x=e$.

**Réciproque.** Si $f(x)=f(y)$, alors $f(xy^{-1})=e$, donc $xy^{-1}=e$ et $x=y$.`],
  methods: [R`Pour un sous-groupe, vérifier : non vide et stable par $(x,y)\mapsto xy^{-1}$.`, R`Pour un ordre, tester les diviseurs possibles.`],
  errors: [R`Supposer la loi commutative sans le vérifier.`, R`Oublier de vérifier que la partie est non vide.`],
  example: R`Dans $(\mathbb Z/6\mathbb Z,+)$, l'élément $\bar2$ est d'ordre $3$ car $2,4,6\equiv0$.`,
  sections: [["La notion de groupe", R`Les groupes unifient des situations très différentes : entiers pour l'addition, réels non nuls pour la multiplication, permutations pour la composition. Les mêmes démonstrations valent partout.`], ["Sous-groupes et morphismes", R`Un morphisme transporte la loi d'un groupe vers un autre. Son noyau mesure le défaut d'injectivité et son image est un sous-groupe de l'arrivée.`], ["Le groupe des entiers modulo n", R`On calcule avec les restes de la division par $n$. Les générateurs de ce groupe cyclique sont les classes des entiers premiers avec $n$.`]],
  cards: [["Test de sous-groupe", "Non vide et stable par (x,y) ↦ x·y⁻¹."], ["Noyau d'un morphisme", "Les éléments envoyés sur le neutre."], ["Générateurs de Z/nZ", "Les classes de k avec pgcd(k,n) = 1."]],
  auto: [[R`$(\mathbb N,+)$ est-il un groupe ?`, R`Non : pas d'opposés.`], [R`Ordre de $\bar1$ dans $\mathbb Z/5\mathbb Z$ ?`, R`$5$`], [R`Inverse de $xy$ ?`, R`$y^{-1}x^{-1}$`], [R`Neutre de $(\mathbb R^*,\times)$ ?`, R`$1$`]]
});
course({
  id: "spe-function-series", title: "Suites et séries de fonctions", category: "Analyse", level: "Spé",
  summary: "Convergence simple, uniforme et normale, et ce qu'elles permettent d'échanger.", needs: ["series", "continuity"],
  defs: [["Convergence simple", R`Pour chaque $x$, $f_n(x)\to f(x)$.`], ["Convergence uniforme", R`$\sup_{x\in I}|f_n(x)-f(x)|\to0$.`], ["Convergence normale", R`La série $\sum\sup_I|f_n|$ converge.`]],
  props: [R`La convergence normale entraîne la convergence uniforme d'une série de fonctions.`, R`La convergence uniforme entraîne la convergence simple.`, R`Une limite uniforme de fonctions continues est continue.`],
  theorem: ["Continuité de la limite uniforme", R`Si les $f_n$ sont continues sur $I$ et $f_n\to f$ uniformément, alors $f$ est continue.`, R`**Choix du rang.** Soient $a\in I$ et $\varepsilon>0$. On choisit $n$ avec $\sup|f_n-f|<\varepsilon/3$.

**Continuité.** Il existe $\delta>0$ tel que $|f_n(x)-f_n(a)|<\varepsilon/3$ dès que $|x-a|<\delta$.

**Conclusion.** L'inégalité triangulaire donne alors $|f(x)-f(a)|<\varepsilon$.`],
  methods: [R`Calculer la limite simple, puis majorer $|f_n-f|$ indépendamment de $x$.`, R`Pour réfuter l'uniformité, trouver $x_n$ tel que $|f_n(x_n)-f(x_n)|$ ne tende pas vers $0$.`],
  errors: [R`Confondre un majorant dépendant de $x$ avec un majorant uniforme.`, R`Échanger limite et intégrale avec la seule convergence simple.`],
  example: R`$f_n(x)=x^n$ sur $[0,1]$ converge simplement vers une fonction discontinue : la convergence n'est pas uniforme.`,
  sections: [["Deux modes de convergence", R`La convergence simple étudie chaque point séparément. La convergence uniforme exige une vitesse commune à tous les points, ce qui préserve davantage de propriétés.`], ["La convergence normale", R`Majorer chaque terme par une constante dont la série converge donne en une fois la convergence absolue et uniforme. C'est le critère le plus pratique.`], ["Échanger les opérations", R`Sur un segment, la convergence uniforme permet d'intervertir limite et intégrale. Pour dériver, il faut en plus contrôler la convergence des dérivées.`]],
  cards: [["Convergence uniforme", "sup |fₙ − f| → 0"], ["Convergence normale", "Σ sup |fₙ| converge."], ["Limite uniforme de continues", "Elle est continue."]],
  auto: [[R`Limite simple de $x/n$ ?`, R`$0$`], [R`$x^n$ sur $[0,1/2]$ : uniforme vers $0$ ?`, R`Oui.`], [R`Normale implique uniforme ?`, R`Oui.`], [R`$\sum x^n/n^2$ sur $[-1,1]$ : convergence normale ?`, R`Oui.`]]
});
course({
  id: "spe-power-series", title: "Séries entières", category: "Analyse", level: "Spé",
  summary: "Rayon de convergence, opérations et développements usuels.", needs: ["series", "taylor"],
  defs: [["Série entière", R`$\sum a_nz^n$.`], ["Rayon de convergence", R`La borne supérieure des $r\ge0$ tels que $(a_nr^n)$ soit bornée.`]],
  props: [R`La série converge absolument si $|z|<R$ et diverge grossièrement si $|z|>R$.`, R`Sur $]-R,R[$, la somme est de classe $C^\infty$ et se dérive terme à terme.`, R`Les séries $\sum a_nz^n$ et $\sum na_nz^n$ ont le même rayon.`],
  theorem: ["Règle de d'Alembert", R`Si $a_n\neq0$ et $\left|\dfrac{a_{n+1}}{a_n}\right|\to\ell\in\,]0,+\infty[$, alors $R=1/\ell$.`, R`**Quotient.** Pour $z\neq0$, le quotient des modules de deux termes consécutifs tend vers $\ell|z|$.

**Critère.** D'Alembert donne la convergence absolue si $\ell|z|<1$ et la divergence grossière si $\ell|z|>1$.`],
  methods: [R`Calculer $R$, puis étudier séparément les bords $\pm R$.`, R`Se ramener à un développement usuel par dérivation, intégration ou changement de variable.`],
  errors: [R`Conclure sur le comportement au bord à partir du seul rayon.`, R`Appliquer d'Alembert à une série lacunaire sans revenir aux termes.`],
  example: R`$\sum x^n/n$ a pour rayon $1$ : elle diverge en $x=1$ et converge en $x=-1$.`,
  sections: [["Le rayon de convergence", R`Une série entière converge sur un disque dont le rayon se lit sur la croissance des coefficients. À l'intérieur, la convergence est absolue ; à l'extérieur, le terme général ne tend pas vers zéro.`], ["Régularité de la somme", R`Sur l'intervalle ouvert de convergence, on dérive et on intègre terme à terme sans changer le rayon. Les coefficients sont alors donnés par les dérivées en zéro.`], ["Les développements usuels", R`Exponentielle, série géométrique, logarithme et fonctions trigonométriques servent de briques. On les combine pour développer des fonctions plus complexes.`]],
  cards: [["Développement de e^x", "Σ xⁿ/n! (R = +∞)"], ["Développement de 1/(1−x)", "Σ xⁿ pour |x| < 1"], ["Dérivation terme à terme", "Même rayon de convergence."]],
  auto: [[R`Rayon de $\sum z^n$ ?`, R`$1$`], [R`Rayon de $\sum z^n/n!$ ?`, R`$+\infty$`], [R`Rayon de $\sum 2^nz^n$ ?`, R`$1/2$`], [R`Somme de $\sum (-x)^n$ pour $|x|<1$ ?`, R`$\dfrac1{1+x}$`]]
});
course({
  id: "spe-integrals", title: "Intégrales généralisées et à paramètre", category: "Analyse", level: "Spé",
  summary: "Intégrabilité, comparaison et continuité des intégrales dépendant d'un paramètre.", needs: ["integrals"],
  defs: [["Intégrale généralisée convergente", R`$\int_a^{+\infty}f$ converge si $\int_a^Xf$ a une limite finie quand $X\to+\infty$.`], ["Fonction intégrable", R`Une fonction continue par morceaux dont l'intégrale de la valeur absolue converge.`]],
  props: [R`$\int_1^{+\infty}t^{-\alpha}dt$ converge si et seulement si $\alpha>1$.`, R`$\int_0^1t^{-\alpha}dt$ converge si et seulement si $\alpha<1$.`, R`L'intégrabilité entraîne la convergence de l'intégrale.`],
  theorem: ["Comparaison des fonctions positives", R`Si $0\le f\le g$ sur $[a,+\infty[$ et si $\int g$ converge, alors $\int f$ converge.`, R`**Monotonie.** $F(X)=\int_a^Xf$ est croissante car $f\ge0$.

**Majoration.** Elle est majorée par $\int_a^{+\infty}g$ : une fonction croissante et majorée admet une limite finie.`],
  methods: [R`Repérer toutes les bornes à problème et les étudier une par une.`, R`Pour un paramètre, dominer par une fonction intégrable indépendante de lui.`],
  errors: [R`Écrire une intégration par parties sur une intégrale non convergente.`, R`Choisir une fonction dominante qui dépend du paramètre.`],
  example: R`$\int_0^{+\infty}e^{-t}dt=\lim_{X\to+\infty}(1-e^{-X})=1$.`,
  sections: [["Définir une intégrale généralisée", R`Quand l'intervalle n'est pas borné ou que la fonction explose à une borne, l'intégrale est définie comme une limite. Elle peut converger ou diverger.`], ["Critères de convergence", R`Comparaison, équivalent et intégrales de référence évitent de calculer une primitive. Ils s'appliquent aux fonctions de signe constant.`], ["Intégrales à paramètre", R`Une fonction définie par une intégrale hérite de la continuité de l'intégrande sous une hypothèse de domination. La dérivation sous le signe intégral demande la même précaution.`]],
  cards: [["Riemann en +∞", "∫ t^(−α) converge ⇔ α > 1"], ["Riemann en 0", "∫ t^(−α) converge ⇔ α < 1"], ["Domination", "|f(x,t)| ≤ φ(t) avec φ intégrable et indépendante de x."]],
  auto: [[R`$\int_1^{+\infty}dt/t^2$ ?`, R`$1$`], [R`$\int_1^{+\infty}dt/t$ converge-t-elle ?`, R`Non.`], [R`$\int_0^1dt/\sqrt t$ ?`, R`$2$`], [R`$\int_0^{+\infty}e^{-2t}dt$ ?`, R`$1/2$`]]
});
/* Un contre-exemple par chapitre. */
const counters = {
  "sec-calcul": R`$(1+1)^2=4$ alors que $1^2+1^2=2$ : le carré d'une somme n'est pas la somme des carrés.`,
  "sec-equations": R`$-1<2$ mais en multipliant par $-1$ : $1>-2$. Le sens change.`,
  "sec-vectors": R`$(1,0)$ et $(0,1)$ ont la même norme mais ne sont pas colinéaires.`,
  "sec-functions": R`$1/x$ n'est pas décroissante sur $\mathbb R^*$ : $-1<1$ et pourtant $f(-1)<f(1)$.`,
  "sec-probability": R`La série $1,1,10$ a pour moyenne $4$ et pour médiane $1$ : les deux indicateurs peuvent être très différents.`,
  "pre-quadratic": R`$x^2+1$ est un trinôme sans racine réelle : il ne se factorise pas dans $\mathbb R$.`,
  "pre-scalar": R`$\vec u\cdot\vec v=0$ n'impose pas qu'un vecteur soit nul : $(1,0)$ et $(0,1)$.`,
  "pre-sequences": R`La suite $u_n=n^2$ n'est ni arithmétique ni géométrique.`,
  "pre-derivative": R`$f(x)=x^3$ vérifie $f'(0)=0$ sans avoir d'extremum en $0$.`,
  "pre-exponential": R`$e^{1+1}=e^2\neq e+e$.`,
  "pre-probability": R`Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`,
  "spe-reduction": R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ a un polynôme caractéristique scindé mais n'est pas diagonalisable.`,
  "spe-symmetric": R`La matrice complexe symétrique $\begin{pmatrix}1&i\\i&-1\end{pmatrix}$ est nilpotente non nulle, donc non diagonalisable.`,
  "spe-groups": R`La réunion de $2\mathbb Z$ et $3\mathbb Z$ n'est pas un sous-groupe : $2+3=5$ n'y appartient pas.`,
  "spe-function-series": R`$x^n$ converge simplement sur $[0,1]$, mais pas uniformément.`,
  "spe-power-series": R`$\sum x^n$, $\sum x^n/n$ et $\sum x^n/n^2$ ont le même rayon $1$ mais des comportements différents au bord.`,
  "spe-integrals": R`$\int_0^{+\infty}\sin t\,dt$ diverge bien que $\sin$ soit bornée.`
};
for (const t of window.TOPICS) if (counters[t.id]) t.counterExamples = [counters[t.id]];
})();
