/* 3ème (brevet) — Espace, géométrie, algorithmique et programmation.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const brevet = window.MathEvoBrevet;
const G = "Géométrie", A = "Algorithmique";

/* ───────── Pythagore ───────── */
brevet(G, {
  id: "b3-pythagore", title: "Théorème de Pythagore",
  summary: "Calculer une longueur dans un triangle rectangle et prouver qu'un triangle est rectangle ou non.",
  needs: ["b3-puissances"],
  defs: [
    ["Triangle rectangle", R`Un triangle qui a un angle droit.`],
    ["Hypoténuse", R`Le côté opposé à l'angle droit ; c'est le plus long côté du triangle rectangle.`],
    ["Racine carrée d'une longueur", R`Si $c>0$ et $c^2=a$, alors $c=\sqrt a$.`]
  ],
  props: [
    R`L'égalité de Pythagore relie le carré de l'hypoténuse à la somme des carrés des deux autres côtés.`,
    R`Elle permet de calculer un côté quand on connaît les deux autres dans un triangle rectangle.`,
    R`Si le carré du plus long côté n'est pas égal à la somme des carrés des deux autres, le triangle n'est pas rectangle.`,
    R`Triplets à reconnaître : $3,4,5$ ; $5,12,13$ ; $8,15,17$ et leurs multiples.`
  ],
  theorems: [
    ["Théorème de Pythagore", R`Si le triangle $ABC$ est rectangle en $A$, alors $BC^2=AB^2+AC^2$.`, [
      ["Figure", R`On place quatre copies du triangle, de côtés de l'angle droit $a$ et $b$, dans un carré de côté $a+b$. Au centre reste un carré de côté $c$, l'hypoténuse.`],
      ["Deux calculs d'aire", R`L'aire du grand carré vaut $(a+b)^2=a^2+2ab+b^2$. Elle vaut aussi $c^2+4\times\dfrac{ab}2=c^2+2ab$.`],
      ["Conclusion", R`En retranchant $2ab$ aux deux expressions, il reste $c^2=a^2+b^2$.`]]],
    ["Réciproque du théorème de Pythagore", R`Si, dans un triangle $ABC$, $BC^2=AB^2+AC^2$, alors ce triangle est rectangle en $A$.`, [
      ["Triangle témoin", R`On construit un triangle rectangle dont les côtés de l'angle droit mesurent $AB$ et $AC$. D'après le théorème direct, son hypoténuse $h$ vérifie $h^2=AB^2+AC^2$.`],
      ["Comparaison", R`Donc $h^2=BC^2$, et comme des longueurs sont positives, $h=BC$.`],
      ["Conclusion", R`Les deux triangles ont les trois mêmes côtés : ils sont égaux. $ABC$ est donc rectangle en $A$.`]]]
  ],
  sections: [
    ["Repérer l'hypoténuse", R`Avant tout calcul, on repère l'angle droit : l'hypoténuse est le côté d'en face. L'égalité de Pythagore a toujours l'hypoténuse seule d'un côté. Dans un triangle $MNP$ rectangle en $N$, on écrit $MP^2=MN^2+NP^2$.`],
    ["Calculer l'hypoténuse", R`Avec $AB=6$ et $AC=8$ dans un triangle rectangle en $A$ : $BC^2=36+64=100$, donc $BC=10$. On n'écrit pas $BC=36+64$ : il faut prendre la racine carrée à la fin.`],
    ["Calculer un côté de l'angle droit", R`Si $BC=13$ et $AB=5$ : $13^2=5^2+AC^2$, donc $AC^2=169-25=144$ et $AC=12$. Cette fois on soustrait. Le résultat doit être plus petit que l'hypoténuse.`],
    ["La rédaction attendue", R`On cite les hypothèses (« le triangle $ABC$ est rectangle en $A$ »), le théorème (« d'après le théorème de Pythagore »), l'égalité avec les lettres, puis avec les nombres, et l'on conclut avec l'unité.`],
    ["Montrer qu'un triangle est rectangle", R`On calcule séparément le carré du plus long côté et la somme des carrés des deux autres. Si les résultats sont égaux, on conclut avec la réciproque ; sinon, avec la conséquence du théorème direct (contraposée).`],
    ["Valeurs exactes et arrondies", R`Si $BC^2=41$, la valeur exacte est $BC=\sqrt{41}$ cm et l'on peut donner l'arrondi $BC\approx6{,}4$ cm. Le signe $\approx$ signale un arrondi.`]
  ],
  methods: [
    R`Écrire l'égalité avec les noms des côtés avant de remplacer par les valeurs.`,
    R`Pour la réciproque, faire les deux calculs séparément, sans écrire l'égalité avant de l'avoir constatée.`,
    R`Contrôler que l'hypoténuse reste le plus grand côté.`
  ],
  errors: [
    R`Additionner au lieu de soustraire pour calculer un côté de l'angle droit.`,
    R`Oublier la racine carrée : répondre $BC=100$ au lieu de $10$.`,
    R`Appliquer le théorème sans savoir que le triangle est rectangle.`
  ],
  counter: [
    R`Le triangle $4,5,6$ n'est pas rectangle : $36\neq16+25$.`,
    R`$\sqrt{3^2+4^2}=5$ et non $3+4$.`
  ],
  example: R`Le triangle $RST$ est rectangle en $S$ avec $RS=9$ cm et $ST=12$ cm. $RT^2=81+144=225$, donc $RT=15$ cm.`,
  cards: [
    ["Énoncé de Pythagore (rectangle en A)", R`$BC^2=AB^2+AC^2$`],
    ["Hypoténuse", "Côté opposé à l'angle droit, le plus long."],
    ["Triplet classique", R`$3,4,5$`],
    ["Calculer un côté de l'angle droit", "Carré de l'hypoténuse moins carré de l'autre côté, puis racine."],
    ["Montrer qu'un triangle est rectangle", "Réciproque de Pythagore."],
    ["Montrer qu'il ne l'est pas", "Les carrés ne vérifient pas l'égalité."],
    ["Longueur exacte si c² = 20", R`$\sqrt{20}$`]
  ],
  auto: [
    [R`Rectangle, côtés $3$ et $4$ : hypoténuse ?`, R`$5$`], [R`Rectangle, côtés $6$ et $8$ : hypoténuse ?`, R`$10$`], [R`Hypoténuse $13$, un côté $5$ : l'autre ?`, R`$12$`], [R`Triangle $8,15,17$ : rectangle ?`, R`Oui : $64+225=289$.`],
    [R`Triangle $2,3,4$ : rectangle ?`, R`Non : $16\neq13$.`], [R`Diagonale d'un carré de côté $1$ ?`, R`$\sqrt2$`], [R`Rectangle $MNP$ en $M$ : hypoténuse ?`, R`$[NP]$`], [R`Si $c^2=50$, encadrer $c$ par des entiers.`, R`$7<c<8$`],
    [R`Côtés $9$ et $12$ : hypoténuse ?`, R`$15$`], [R`$13^2$`, R`$169$`]
  ]
}, R`
I :: s :: L'échelle contre le mur :: Une échelle de $3{,}9$ m est posée contre un mur vertical, son pied à $1{,}5$ m du mur sur un sol horizontal. À quelle hauteur arrive son sommet ? Peut-on atteindre une fenêtre située à $3{,}7$ m ? :: Le mur et le sol forment un angle droit. :: L'échelle est l'hypoténuse. :: **Hypothèses.** Le mur est vertical et le sol horizontal : le triangle formé est rectangle au pied du mur, et l'échelle est l'hypoténuse. ;; **Pythagore.** $3{,}9^2=1{,}5^2+h^2$. ;; **Calcul.** $h^2=15{,}21-2{,}25=12{,}96$. ;; **Hauteur.** $h=\sqrt{12{,}96}=3{,}6$ m. ;; **Conclusion.** Le sommet arrive à $3{,}6$ m : la fenêtre à $3{,}7$ m n'est pas atteinte.
F :: a :: Hypoténuse entière :: $ABC$ est rectangle en $A$ avec $AB=12$ cm et $AC=5$ cm. Calculer $BC$. :: L'hypoténuse est [BC]. :: Additionnez les carrés. :: Le triangle est rectangle en $A$ : d'après Pythagore, $BC^2=AB^2+AC^2$. ;; $BC^2=144+25=169$. ;; $BC=13$ cm.
F :: a :: Côté de l'angle droit :: $DEF$ est rectangle en $E$, $DF=10$ cm et $DE=6$ cm. Calculer $EF$. :: L'hypoténuse est [DF]. :: Soustrayez. :: D'après Pythagore, $DF^2=DE^2+EF^2$. ;; $EF^2=100-36=64$. ;; $EF=8$ cm.
F :: c :: Identifier l'hypoténuse :: Le triangle $KLM$ est rectangle en $L$. Écrire l'égalité de Pythagore. :: Quel côté est en face de L ? :: C'est [KM]. :: L'angle droit est en $L$, donc l'hypoténuse est $[KM]$. ;; D'après le théorème de Pythagore, $KM^2=KL^2+LM^2$. ;; L'hypoténuse est seule dans son membre.
F :: a :: Réciproque positive :: Un triangle a pour côtés $7$ cm, $24$ cm et $25$ cm. Est-il rectangle ? :: Carré du plus long côté. :: Somme des deux autres carrés. :: Le plus long côté vaut $25$ : $25^2=625$. ;; $7^2+24^2=49+576=625$. ;; Les résultats sont égaux : d'après la réciproque de Pythagore, le triangle est rectangle.
F :: a :: Triangle non rectangle :: Un triangle a pour côtés $5$ cm, $7$ cm et $9$ cm. Est-il rectangle ? :: Comparez 81 et 25 + 49. :: Concluez avec soin. :: $9^2=81$. ;; $5^2+7^2=74$. ;; $81\neq74$ : l'égalité de Pythagore n'est pas vérifiée, le triangle n'est pas rectangle.
F :: a :: Valeur arrondie :: Un triangle rectangle a des côtés de l'angle droit de $4$ cm et $7$ cm. Donner l'hypoténuse exacte puis arrondie au millimètre. :: Calculez c². :: La calculatrice donne la racine. :: $c^2=16+49=65$. ;; La valeur exacte est $c=\sqrt{65}$ cm. ;; L'arrondi au millimètre est $c\approx8{,}1$ cm.
F :: p :: L'oubli de la racine :: Un élève écrit : « $AB^2=20^2-16^2=144$, donc $AB=144$ cm ». Corriger. :: AB² n'est pas AB. :: Une hypoténuse de 20 majore AB. :: Le calcul $AB^2=144$ est juste. ;; La longueur est la racine carrée : $AB=12$ cm. ;; Un côté de l'angle droit ne peut pas dépasser l'hypoténuse de $20$ cm.
F :: c :: Choisir le bon théorème :: On sait que $ABC$ a des côtés $AB=4$, $BC=5$, $AC=3$. Quel théorème permet de dire qu'il est rectangle, et en quel point ? :: On connaît les trois côtés. :: L'angle droit est face au plus long. :: $BC^2=25$ et $AB^2+AC^2=16+9=25$. ;; On utilise la réciproque du théorème de Pythagore. ;; Le triangle est rectangle en $A$.
I :: a :: Diagonale d'un écran :: Un écran rectangulaire mesure $48$ cm sur $36$ cm. Quelle est la longueur de sa diagonale ? :: La diagonale coupe le rectangle en deux triangles rectangles. :: Appliquez Pythagore. :: Les côtés d'un rectangle sont perpendiculaires : la diagonale est une hypoténuse. ;; $d^2=48^2+36^2=2\,304+1\,296=3\,600$. ;; $d=60$ cm.
I :: s :: Le toit :: Un pignon de maison est un triangle isocèle de base $8$ m et de côtés $5$ m. Quelle est sa hauteur ? :: La hauteur coupe la base en son milieu. :: Vous obtenez un triangle rectangle. :: Dans un triangle isocèle, la hauteur issue du sommet principal coupe la base en son milieu : la demi-base mesure $4$ m. ;; Dans le triangle rectangle obtenu, $5^2=4^2+h^2$. ;; $h^2=9$, donc $h=3$ m.
I :: a :: Losange :: Un losange a des diagonales de $16$ cm et $30$ cm. Calculer la longueur d'un côté. :: Les diagonales sont perpendiculaires en leur milieu. :: Demi-diagonales 8 et 15. :: Les diagonales d'un losange se coupent en leur milieu et sont perpendiculaires. ;; Un côté $c$ vérifie $c^2=8^2+15^2=289$. ;; $c=17$ cm.
I :: s :: Deux triangles à la suite :: $ABC$ est rectangle en $B$ avec $AB=2$ cm et $BC=2$ cm. $ACD$ est rectangle en $C$ avec $CD=1$ cm. Calculer $AD$. :: Calculez d'abord AC². :: Inutile d'arrondir. :: Dans $ABC$ rectangle en $B$ : $AC^2=4+4=8$. ;; Dans $ACD$ rectangle en $C$ : $AD^2=AC^2+CD^2=8+1=9$. ;; $AD=3$ cm.
I :: m :: Équerre du maçon :: Pour vérifier qu'un mur est d'équerre, un maçon marque $60$ cm sur un mur et $80$ cm sur l'autre, puis mesure $102$ cm entre les marques. L'angle est-il droit ? :: Appliquez la réciproque. :: Comparez 102² et 60² + 80². :: $102^2=10\,404$. ;; $60^2+80^2=10\,000$. ;; Les nombres diffèrent : l'angle n'est pas droit. Il faudrait mesurer $100$ cm.
I :: c :: Distance au sol :: Un cerf-volant est à $24$ m de hauteur et son fil, tendu et rectiligne, mesure $26$ m. À quelle distance horizontale se trouve-t-il de celui qui le tient, main au sol ? :: Le fil est l'hypoténuse. :: Soustrayez les carrés. :: La hauteur est verticale et la distance cherchée horizontale : le triangle est rectangle. ;; $d^2=26^2-24^2=676-576=100$. ;; La distance horizontale est $10$ m.
I :: a :: Diagonale d'un carré :: Quelle est la longueur exacte de la diagonale d'un carré de côté $5$ cm ? Arrondir au mm. :: c² = 25 + 25. :: La racine de 50. :: La diagonale est l'hypoténuse d'un triangle rectangle isocèle de côtés $5$ cm. ;; $d^2=50$, donc $d=\sqrt{50}$ cm. ;; $d\approx7{,}1$ cm.
I :: s :: Le raccourci :: Pour aller de $A$ à $C$, on peut suivre deux rues perpendiculaires de $90$ m puis $120$ m, ou couper tout droit par le parc. Combien de mètres économise-t-on ? :: Calculez la diagonale. :: Comparez avec 210 m. :: Le chemin direct est l'hypoténuse : $AC^2=90^2+120^2=22\,500$. ;; $AC=150$ m. ;; On économise $210-150=60$ m.
I :: p :: Réciproque mal rédigée :: Un élève écrit : « $BC^2=AB^2+AC^2$, or $BC^2=100$ et $AB^2+AC^2=98$, donc le triangle n'est pas rectangle ». Qu'est-ce qui ne va pas dans sa rédaction ? :: Peut-on écrire une égalité fausse ? :: Calculez séparément. :: Il écrit d'abord une égalité qu'il contredit ensuite : c'est incohérent. ;; Il faut calculer séparément $BC^2=100$ puis $AB^2+AC^2=98$. ;; Puis constater $100\neq98$ et conclure que le triangle n'est pas rectangle en $A$.
A :: s :: La boîte :: Quelle est la longueur de la plus grande tige rectiligne que l'on peut ranger dans une boîte pavé droit de $12$ cm, $4$ cm et $3$ cm ? :: Calculez d'abord la diagonale d'une face. :: Puis un second triangle rectangle. :: La diagonale de la face $12\times4$ vérifie $d^2=144+16=160$. ;; L'arête de $3$ cm est perpendiculaire à cette face : la diagonale du pavé vérifie $D^2=d^2+9=169$. ;; La plus longue tige mesure $13$ cm.
A :: m :: Côté inconnu avec x :: Un triangle rectangle a pour côtés de l'angle droit $x$ et $x+7$, et pour hypoténuse $13$ (cm). Vérifier que $x=5$ convient. :: Calculez x + 7. :: Testez l'égalité de Pythagore. :: Pour $x=5$, les côtés de l'angle droit valent $5$ cm et $12$ cm. ;; $5^2+12^2=25+144=169$. ;; $13^2=169$ : l'égalité est vérifiée, $x=5$ convient.
A :: s :: La hauteur d'un triangle rectangle :: $ABC$ est rectangle en $A$ avec $AB=6$ et $AC=8$ cm. Calculer $BC$, puis la longueur de la hauteur issue de $A$. :: Calculez l'aire de deux façons. :: Aire = base × hauteur ÷ 2. :: $BC^2=36+64=100$, donc $BC=10$ cm. ;; L'aire vaut $\dfrac{6\times8}2=24$ cm². ;; Elle vaut aussi $\dfrac{10\times h}2=5h$ ; donc $h=4{,}8$ cm.
A :: d :: Famille de triplets :: Montrer que pour tout entier $n\ge1$, le triangle de côtés $3n$, $4n$, $5n$ est rectangle. :: Calculez les carrés avec n. :: Utilisez la réciproque. :: Le plus long côté est $5n$ et $(5n)^2=25n^2$. ;; $(3n)^2+(4n)^2=9n^2+16n^2=25n^2$. ;; D'après la réciproque de Pythagore, le triangle est rectangle.
`);

/* ───────── Thalès ───────── */
brevet(G, {
  id: "b3-thales", title: "Théorème de Thalès et triangles semblables",
  summary: "Calculer des longueurs avec des parallèles, prouver le parallélisme et reconnaître des triangles semblables.",
  needs: ["b3-proportion"],
  defs: [
    ["Configuration de Thalès", R`Deux droites $(BM)$ et $(CN)$ sécantes en $A$, coupées par deux droites $(MN)$ et $(BC)$. Il y a la configuration des triangles emboîtés et la configuration « papillon ».`],
    ["Triangles semblables", R`Deux triangles dont les angles sont deux à deux de même mesure.`],
    ["Coefficient d'agrandissement ou de réduction", R`Le nombre par lequel on multiplie les longueurs d'un triangle pour obtenir celles de l'autre.`]
  ],
  props: [
    R`Dans la configuration de Thalès avec $(MN)\parallel(BC)$, les longueurs des deux triangles sont proportionnelles.`,
    R`Deux triangles semblables ont des côtés homologues proportionnels.`,
    R`Il suffit que deux angles soient égaux deux à deux pour que deux triangles soient semblables.`,
    R`Un coefficient plus grand que $1$ agrandit ; entre $0$ et $1$, il réduit.`
  ],
  theorems: [
    ["Théorème de Thalès", R`Soient $A,M,B$ alignés et $A,N,C$ alignés. Si $(MN)\parallel(BC)$, alors $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`, [
      ["Angles", R`Les droites $(MN)$ et $(BC)$ sont parallèles : les angles en $M$ et en $B$ sont égaux (correspondants ou alternes-internes), de même en $N$ et en $C$.`],
      ["Triangles semblables", R`Les triangles $AMN$ et $ABC$ ont donc leurs angles égaux deux à deux : ils sont semblables.`],
      ["Proportionnalité", R`Des triangles semblables ont des côtés homologues proportionnels (résultat admis en 3ème), d'où les trois quotients égaux.`]]],
    ["Réciproque du théorème de Thalès", R`Si $A,M,B$ et $A,N,C$ sont alignés dans le même ordre et si $\dfrac{AM}{AB}=\dfrac{AN}{AC}$, alors $(MN)\parallel(BC)$.`, [
      ["Parallèle témoin", R`La parallèle à $(BC)$ passant par $M$ coupe $(AC)$ en un point $N'$. D'après Thalès, $\dfrac{AN'}{AC}=\dfrac{AM}{AB}$.`],
      ["Identification", R`Ainsi $AN'=AN$. Comme $N$ et $N'$ sont du même côté de $A$ sur $(AC)$, ils sont confondus : $(MN)$ est la parallèle construite.`]]]
  ],
  sections: [
    ["Reconnaître la configuration", R`Il faut deux droites sécantes en un point $A$ et deux droites parallèles qui les coupent. Les points sont notés dans les quotients en partant toujours de $A$ : $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`],
    ["Calculer une longueur", R`On écrit l'égalité des trois quotients, on garde les deux utiles (celui qui contient l'inconnue et un quotient entièrement connu), puis on effectue un produit en croix.`],
    ["La configuration papillon", R`Lorsque $A$ est entre $M$ et $B$, les triangles sont de part et d'autre de $A$. Les quotients sont les mêmes : on compare toujours des longueurs issues de $A$ sur une même droite.`],
    ["Prouver que des droites sont parallèles", R`On calcule séparément $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$. S'ils sont égaux et si les points sont dans le même ordre, la réciproque conclut. S'ils sont différents, les droites ne sont pas parallèles.`],
    ["Triangles semblables", R`Si $\widehat A=\widehat D$ et $\widehat B=\widehat E$, les triangles $ABC$ et $DEF$ sont semblables : $\dfrac{DE}{AB}=\dfrac{EF}{BC}=\dfrac{DF}{AC}$. Les côtés homologues sont ceux qui sont opposés à des angles égaux.`],
    ["Des applications concrètes", R`Thalès permet de mesurer une hauteur inaccessible avec des ombres, la largeur d'une rivière ou la distance d'un bateau, à partir de longueurs faciles à mesurer au sol.`]
  ],
  methods: [
    R`Citer les alignements et le parallélisme avant d'écrire les quotients.`,
    R`Placer l'inconnue au numérateur pour simplifier le calcul.`,
    R`Pour la réciproque, vérifier aussi l'ordre des points.`
  ],
  errors: [
    R`Écrire $\dfrac{AM}{MB}$ à la place de $\dfrac{AM}{AB}$ dans la formule.`,
    R`Appliquer Thalès sans savoir que les droites sont parallèles.`,
    R`Mélanger les côtés des deux triangles dans un même quotient.`
  ],
  counter: [
    R`Avec $\dfrac{AM}{AB}=0{,}5$ et $\dfrac{AN}{AC}=0{,}52$, les droites $(MN)$ et $(BC)$ ne sont pas parallèles, même si la figure le laisse croire.`,
    R`Deux triangles isocèles ne sont pas forcément semblables.`
  ],
  example: R`$M\in[AB]$, $N\in[AC]$, $(MN)\parallel(BC)$, $AM=3$, $AB=9$, $BC=12$. Alors $\dfrac39=\dfrac{MN}{12}$, donc $MN=4$.`,
  cards: [
    ["Égalité de Thalès", R`$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$`],
    ["Hypothèse indispensable", R`$(MN)\parallel(BC)$, avec les alignements.`],
    ["Prouver un parallélisme", "Réciproque de Thalès."],
    ["Triangles semblables", "Leurs angles sont deux à deux égaux."],
    ["Côtés de triangles semblables", "Ils sont proportionnels."],
    ["Coefficient 0,5", "C'est une réduction."],
    ["Coefficient 3", "C'est un agrandissement."]
  ],
  auto: [
    [R`$\dfrac{AM}{AB}=\dfrac25$ et $AC=20$ : $AN$ ?`, R`$8$`], [R`Triangles semblables, côtés $3$ et $9$ homologues : coefficient ?`, R`$3$`], [R`$\dfrac{x}{6}=\dfrac{10}{15}$ : $x$ ?`, R`$4$`], [R`Angles $40°$ et $60°$ : le troisième ?`, R`$80°$`],
    [R`$\dfrac{3}{7}$ et $\dfrac{6}{14}$ sont-ils égaux ?`, R`Oui.`], [R`Réduction de rapport $\dfrac12$ d'un côté de $14$ ?`, R`$7$`], [R`Pour la réciproque, que compare-t-on ?`, R`$\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$`], [R`Ombre double : hauteur ?`, R`Double, à la même heure.`],
    [R`$\dfrac{4}{x}=\dfrac{2}{5}$ : $x$ ?`, R`$10$`], [R`Deux triangles équilatéraux sont-ils semblables ?`, R`Oui : tous les angles valent $60°$.`]
  ]
}, R`
I :: s :: La hauteur de l'arbre :: Au même instant, un bâton vertical de $1{,}5$ m a une ombre de $2$ m et un arbre a une ombre de $12$ m, sur un sol horizontal. Les rayons du soleil sont parallèles. Quelle est la hauteur de l'arbre ? :: Les deux triangles ont les mêmes angles. :: Écrivez la proportion hauteur sur ombre. :: **Modèle.** Le bâton et l'arbre sont perpendiculaires au sol, et les rayons sont parallèles : les deux triangles formés ont des angles égaux, ils sont semblables. ;; **Proportion.** $\dfrac{h}{1{,}5}=\dfrac{12}{2}$. ;; **Calcul.** $h=1{,}5\times6=9$. ;; **Conclusion.** L'arbre mesure $9$ m.
F :: a :: Triangles emboîtés :: $M\in[AB]$, $N\in[AC]$, $(MN)\parallel(BC)$, $AM=4$, $AB=10$, $AC=15$. Calculer $AN$. :: Écrivez Thalès. :: Produit en croix. :: D'après Thalès, $\dfrac{AM}{AB}=\dfrac{AN}{AC}$. ;; $\dfrac4{10}=\dfrac{AN}{15}$. ;; $AN=\dfrac{4\times15}{10}=6$.
F :: a :: Longueur du côté parallèle :: Même configuration avec $AM=5$, $AB=8$ et $BC=12$. Calculer $MN$. :: Utilisez MN/BC. :: 5/8 de 12. :: $\dfrac{MN}{BC}=\dfrac{AM}{AB}$. ;; $\dfrac{MN}{12}=\dfrac58$. ;; $MN=7{,}5$.
F :: c :: Écrire les rapports :: Les droites $(BD)$ et $(CE)$ se coupent en $A$ et $(BC)\parallel(DE)$. Écrire les trois quotients égaux. :: Partez toujours de A. :: B va avec D, C avec E. :: Les points $A,B,D$ sont alignés ainsi que $A,C,E$. ;; Les droites $(BC)$ et $(DE)$ sont parallèles. ;; $\dfrac{AB}{AD}=\dfrac{AC}{AE}=\dfrac{BC}{DE}$.
F :: a :: Côté entier :: $(EF)\parallel(BC)$ avec $E\in[AB]$, $F\in[AC]$, $AE=6$, $EB=3$ et $AF=8$. Calculer $AC$. :: Calculez d'abord AB. :: Puis Thalès. :: $AB=AE+EB=9$. ;; $\dfrac{AE}{AB}=\dfrac{AF}{AC}$ donne $\dfrac69=\dfrac8{AC}$. ;; $AC=\dfrac{8\times9}6=12$.
F :: a :: Coefficient de réduction :: Un triangle de côtés $6,8,10$ cm est réduit avec le coefficient $\dfrac34$. Quels sont les nouveaux côtés ? :: Multipliez chaque côté. :: Le même coefficient. :: $\dfrac34\times6=4{,}5$ et $\dfrac34\times8=6$. ;; $\dfrac34\times10=7{,}5$. ;; Les côtés mesurent $4{,}5$, $6$ et $7{,}5$ cm.
F :: c :: Reconnaître des triangles semblables :: $ABC$ a des angles de $50°$ et $70°$ ; $DEF$ a des angles de $70°$ et $60°$. Sont-ils semblables ? :: Calculez les troisièmes angles. :: La somme vaut 180°. :: Le troisième angle de $ABC$ vaut $60°$. ;; Le troisième angle de $DEF$ vaut $50°$. ;; Les deux triangles ont les angles $50°,60°,70°$ : ils sont semblables.
F :: m :: Choisir l'outil :: On connaît $AM=3$, $AB=6$, $AN=4$, $AC=8$, avec les points alignés dans le même ordre. Que peut-on prouver ? :: Comparez les quotients. :: Réciproque. :: $\dfrac{AM}{AB}=\dfrac36=0{,}5$. ;; $\dfrac{AN}{AC}=\dfrac48=0{,}5$. ;; D'après la réciproque de Thalès, $(MN)\parallel(BC)$.
F :: p :: Le mauvais quotient :: Avec $AM=2$, $MB=4$, $(MN)\parallel(BC)$ et $BC=9$, un élève écrit $\dfrac{MN}{9}=\dfrac24$. Corriger. :: Quel est le côté AB ? :: AB = AM + MB. :: Le quotient de Thalès utilise le côté entier $AB=6$, et non $MB$. ;; $\dfrac{MN}{9}=\dfrac26$. ;; $MN=3$.
I :: s :: La largeur de la rivière :: Des points $A,B,D$ sont alignés, ainsi que $A,C,E$, avec $(BC)\parallel(DE)$. $AB=8$ m, $AD=20$ m et $BC=6$ m, où $[DE]$ représente la largeur cherchée. Calculer $DE$. :: Thalès avec le troisième quotient. :: 20/8 = 2,5. :: Les alignements et le parallélisme permettent d'appliquer Thalès. ;; $\dfrac{AB}{AD}=\dfrac{BC}{DE}$, soit $\dfrac8{20}=\dfrac6{DE}$. ;; $DE=\dfrac{6\times20}8=15$ m.
I :: a :: Configuration papillon :: Les droites $(MB)$ et $(NC)$ se coupent en $A$, avec $A$ entre $M$ et $B$ et $(MN)\parallel(BC)$. $AM=3$, $AB=7{,}5$, $AN=4$, $MN=5$. Calculer $AC$ et $BC$. :: Le coefficient est 7,5 ÷ 3. :: Multipliez AN et MN. :: D'après Thalès, $\dfrac{AB}{AM}=\dfrac{AC}{AN}=\dfrac{BC}{MN}$. ;; $\dfrac{7{,}5}3=2{,}5$. ;; $AC=2{,}5\times4=10$ et $BC=2{,}5\times5=12{,}5$.
I :: m :: Parallèles ou non :: $M\in[AB]$ et $N\in[AC]$ avec $AM=4$, $AB=7$, $AN=5$, $AC=9$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ? :: Comparez 4/7 et 5/9. :: Réduisez au même dénominateur 63. :: $\dfrac{AM}{AB}=\dfrac47=\dfrac{36}{63}$. ;; $\dfrac{AN}{AC}=\dfrac59=\dfrac{35}{63}$. ;; Les quotients diffèrent : les droites ne sont pas parallèles.
I :: a :: Semblables et longueurs :: $ABC$ et $DEF$ sont semblables avec $\widehat A=\widehat D$ et $\widehat B=\widehat E$. $AB=4$, $BC=6$, $AC=8$ et $DE=10$. Calculer $EF$ et $DF$. :: Coefficient DE/AB. :: Multipliez les autres côtés. :: Le coefficient d'agrandissement est $\dfrac{DE}{AB}=2{,}5$. ;; $EF$ correspond à $BC$ : $EF=15$. ;; $DF$ correspond à $AC$ : $DF=20$.
I :: s :: Le support incliné :: Une rampe monte de $0{,}9$ m pour $6$ m parcourus sur la rampe. À quelle hauteur se trouve-t-on après $4$ m sur la rampe ? :: Les hauteurs sont parallèles. :: Proportion. :: Les deux hauteurs sont verticales, donc parallèles : on est dans une configuration de Thalès. ;; $\dfrac{h}{0{,}9}=\dfrac46$. ;; $h=0{,}6$ m.
I :: s :: Deux segments dans un trapèze :: Dans le triangle $SAB$, $C\in[SA]$, $D\in[SB]$ et $(CD)\parallel(AB)$, avec $SC=5$, $CA=3$, $AB=12$. Calculer $CD$. :: Calculez SA. :: Puis le rapport. :: $SA=SC+CA=8$. ;; $\dfrac{CD}{AB}=\dfrac{SC}{SA}=\dfrac58$. ;; $CD=12\times\dfrac58=7{,}5$.
I :: c :: Périmètres de triangles semblables :: Un triangle de périmètre $24$ cm est agrandi avec le coefficient $1{,}5$. Quel est le nouveau périmètre ? :: Chaque côté est multiplié. :: La somme aussi. :: Chaque côté est multiplié par $1{,}5$. ;; Par distributivité, leur somme est aussi multipliée par $1{,}5$. ;; Le nouveau périmètre est $36$ cm.
I :: a :: Point sur le côté :: $M\in[AB]$, $N\in[AC]$, $(MN)\parallel(BC)$, $AB=12$, $MN=5$, $BC=15$. Calculer $AM$ puis $MB$. :: MN/BC donne le rapport. :: Appliquez-le à AB. :: $\dfrac{AM}{AB}=\dfrac{MN}{BC}=\dfrac5{15}=\dfrac13$. ;; $AM=\dfrac13\times12=4$. ;; $MB=12-4=8$.
I :: p :: Une figure trompeuse :: Sur une figure, $(MN)$ « semble » parallèle à $(BC)$. $AM=2{,}1$, $AB=3$, $AN=2{,}8$, $AC=4{,}1$. Que conclure ? :: Calculez les deux quotients. :: Une figure ne prouve rien. :: $\dfrac{2{,}1}3=0{,}7$. ;; $\dfrac{2{,}8}{4{,}1}\approx0{,}683$. ;; Les quotients sont différents : les droites ne sont pas parallèles.
A :: s :: Le croisement des ombres :: Un lampadaire de $6$ m éclaire un enfant de $1{,}2$ m situé à $4$ m de son pied, sur un sol horizontal. Quelle est la longueur de l'ombre de l'enfant ? :: Le sommet de l'ombre, la tête et la lampe sont alignés. :: Notez x l'ombre. :: Notons $x$ la longueur de l'ombre. L'enfant et le lampadaire sont verticaux, donc parallèles. ;; Thalès depuis l'extrémité de l'ombre : $\dfrac{x}{x+4}=\dfrac{1{,}2}6$. ;; Soit $6x=1{,}2x+4{,}8$. ;; $4{,}8x=4{,}8$, donc $x=1$ : l'ombre mesure $1$ m.
A :: m :: Thalès puis Pythagore :: $ABC$ est rectangle en $B$ avec $AB=8$ et $BC=6$. $M\in[AB]$ avec $AM=2$ et $(MN)\parallel(BC)$, $N\in[AC]$. Calculer $MN$ et $AN$. :: Calculez d'abord AC. :: Le rapport est 2/8. :: Dans $ABC$ rectangle en $B$ : $AC^2=64+36=100$, donc $AC=10$. ;; Le rapport de Thalès est $\dfrac{AM}{AB}=\dfrac14$. ;; $MN=\dfrac14\times6=1{,}5$. ;; $AN=\dfrac14\times10=2{,}5$.
A :: d :: La droite des milieux :: $M$ et $N$ sont les milieux de $[AB]$ et $[AC]$. Montrer que $(MN)\parallel(BC)$ et que $MN=\dfrac12BC$. :: Calculez les deux quotients. :: Réciproque puis théorème. :: $\dfrac{AM}{AB}=\dfrac12$ et $\dfrac{AN}{AC}=\dfrac12$, les points étant dans le même ordre. ;; D'après la réciproque de Thalès, $(MN)\parallel(BC)$. ;; On applique alors Thalès : $\dfrac{MN}{BC}=\dfrac12$, donc $MN=\dfrac12BC$.
A :: s :: Aire et réduction :: Dans un triangle $ABC$ d'aire $45$ cm², on a $(MN)\parallel(BC)$ avec $\dfrac{AM}{AB}=\dfrac23$. Quelle est l'aire de $AMN$, puis du trapèze $MNCB$ ? :: Les aires sont multipliées par le carré du rapport. :: (2/3)² = 4/9. :: $AMN$ est une réduction de $ABC$ de rapport $\dfrac23$. ;; Son aire est $45\times\dfrac49=20$ cm². ;; Le trapèze $MNCB$ a pour aire $45-20=25$ cm².
`);

/* ───────── Trigonométrie ───────── */
brevet(G, {
  id: "b3-trigo", title: "Trigonométrie dans le triangle rectangle",
  summary: "Cosinus, sinus et tangente d'un angle aigu pour calculer une longueur ou un angle.",
  needs: ["b3-pythagore"],
  defs: [
    ["Côté adjacent et côté opposé", R`Dans un triangle rectangle, pour un angle aigu donné, le côté adjacent touche l'angle (sans être l'hypoténuse) et le côté opposé est en face.`],
    ["Cosinus", R`$\cos\hat a=\dfrac{\text{côté adjacent}}{\text{hypoténuse}}$.`],
    ["Sinus", R`$\sin\hat a=\dfrac{\text{côté opposé}}{\text{hypoténuse}}$.`],
    ["Tangente", R`$\tan\hat a=\dfrac{\text{côté opposé}}{\text{côté adjacent}}$.`]
  ],
  props: [
    R`Le cosinus et le sinus d'un angle aigu sont compris entre $0$ et $1$.`,
    R`Ces rapports ne dépendent que de l'angle, pas de la taille du triangle.`,
    R`La calculatrice doit être en mode degrés.`,
    R`Les deux angles aigus d'un triangle rectangle ont une somme de $90°$.`
  ],
  theorems: [
    ["Le rapport ne dépend que de l'angle", R`Deux triangles rectangles ayant un même angle aigu ont le même cosinus, le même sinus et la même tangente pour cet angle.`, [
      ["Semblables", R`Ils ont un angle droit et un angle aigu en commun : leurs trois angles sont égaux deux à deux, ils sont semblables.`],
      ["Proportion", R`Leurs côtés sont proportionnels : en faisant le quotient de deux côtés d'un même triangle, le coefficient se simplifie.`]]],
    ["Relation entre sinus et cosinus", R`Pour tout angle aigu : $\cos^2\hat a+\sin^2\hat a=1$.`, [
      ["Rapports", R`Notons $c$ l'adjacent, $s$ l'opposé et $h$ l'hypoténuse : $\cos^2\hat a+\sin^2\hat a=\dfrac{c^2+s^2}{h^2}$.`],
      ["Pythagore", R`Dans le triangle rectangle, $c^2+s^2=h^2$, donc le quotient vaut $1$.`]]]
  ],
  sections: [
    ["Nommer les côtés", R`On repère d'abord l'angle droit (hypoténuse en face), puis l'angle utilisé. Le côté opposé à cet angle ne le touche pas ; le côté adjacent le touche. Changer d'angle échange opposé et adjacent.`],
    ["Retenir les trois rapports", R`Le moyen mnémotechnique « CAH SOH TOA » : Cosinus = Adjacent sur Hypoténuse, Sinus = Opposé sur Hypoténuse, Tangente = Opposé sur Adjacent.`],
    ["Calculer une longueur", R`On choisit le rapport qui relie le côté connu et le côté cherché. Avec une hypoténuse de $10$ cm et un angle de $30°$, le côté opposé vaut $10\times\sin30°=5$ cm.`],
    ["Calculer un angle", R`Si l'on connaît deux côtés, on calcule le rapport puis on utilise la touche réciproque de la calculatrice : $\cos\hat a=0{,}5$ donne $\hat a=60°$.`],
    ["Rédiger", R`On écrit : « le triangle est rectangle en…, donc $\cos\widehat{ABC}=\dfrac{AB}{BC}$ », puis les nombres, le calcul et une valeur arrondie avec son unité.`],
    ["Vérifier", R`Un côté de l'angle droit est plus court que l'hypoténuse. Un angle aigu est entre $0°$ et $90°$. Plus l'angle est grand, plus le côté opposé est long.`]
  ],
  methods: [
    R`Faire une figure et coder les côtés : H, A, O.`,
    R`Choisir le rapport d'après les deux côtés en jeu.`,
    R`Garder la valeur exacte le plus longtemps possible et n'arrondir qu'à la fin.`
  ],
  errors: [
    R`Inverser côté opposé et côté adjacent.`,
    R`Utiliser la trigonométrie dans un triangle qui n'est pas rectangle.`,
    R`Laisser la calculatrice en radians ou en grades.`
  ],
  counter: [
    R`$\cos(60°)=0{,}5$ mais $\cos(30°)$ n'est pas le double : le cosinus n'est pas proportionnel à l'angle.`,
    R`Un résultat $\sin\hat a=1{,}3$ signale forcément une erreur.`
  ],
  example: R`Triangle rectangle en $A$ avec $\widehat B=40°$ et $BC=8$ cm : $AB=8\times\cos40°\approx6{,}1$ cm.`,
  cards: [
    [R`$\cos\hat a$`, "Adjacent sur hypoténuse."],
    [R`$\sin\hat a$`, "Opposé sur hypoténuse."],
    [R`$\tan\hat a$`, "Opposé sur adjacent."],
    [R`$\cos60°$`, R`$0{,}5$`],
    [R`$\sin30°$`, R`$0{,}5$`],
    [R`$\tan45°$`, R`$1$`],
    [R`$\cos^2\hat a+\sin^2\hat a$`, R`$1$`]
  ],
  auto: [
    [R`Adjacent $3$, hypoténuse $5$ : cosinus ?`, R`$0{,}6$`], [R`Opposé $4$, hypoténuse $5$ : sinus ?`, R`$0{,}8$`], [R`Opposé $4$, adjacent $3$ : tangente ?`, R`$\dfrac43$`], [R`Deux angles aigus : l'un vaut $35°$, l'autre ?`, R`$55°$`],
    [R`Hypoténuse $12$, angle $30°$ : côté opposé ?`, R`$6$`], [R`Hypoténuse $14$, angle $60°$ : côté adjacent ?`, R`$7$`], [R`Adjacent $7$, angle $45°$ : côté opposé ?`, R`$7$`], [R`Un sinus peut-il valoir $2$ ?`, R`Non.`],
    [R`Quel rapport relie opposé et adjacent ?`, R`La tangente.`], [R`$\cos\hat a=0{,}5$ : $\hat a$ ?`, R`$60°$`]
  ]
}, R`
I :: s :: La pente de la route :: Une route rectiligne monte de $84$ m pour $1\,200$ m parcourus sur la route. Quel angle fait-elle avec l'horizontale (au dixième de degré) ? De combien s'est-on élevé après $500$ m ? :: La route est l'hypoténuse. :: Utilisez le sinus. :: **Modèle.** L'élévation est verticale : le triangle est rectangle, la route est l'hypoténuse et la montée est le côté opposé à l'angle. ;; **Sinus.** $\sin\hat a=\dfrac{84}{1\,200}=0{,}07$. ;; **Angle.** La calculatrice donne $\hat a\approx4{,}0°$. ;; **Après 500 m.** L'angle est le même : la hauteur vaut $500\times0{,}07=35$ m.
F :: c :: Nommer les côtés :: $ABC$ est rectangle en $A$. Pour l'angle $\widehat{ABC}$, nommer l'hypoténuse, le côté adjacent et le côté opposé. :: L'hypoténuse est face à l'angle droit. :: Le côté adjacent touche B. :: L'angle droit est en $A$ : l'hypoténuse est $[BC]$. ;; Le côté adjacent à $\widehat{ABC}$ est $[AB]$. ;; Le côté opposé est $[AC]$.
F :: a :: Calculer un côté adjacent :: $ABC$ rectangle en $A$, $BC=10$ cm, $\widehat{B}=35°$. Calculer $AB$ au dixième. :: Adjacent et hypoténuse : cosinus. :: AB = BC × cos B. :: $\cos35°=\dfrac{AB}{10}$. ;; $AB=10\times\cos35°$. ;; $AB\approx8{,}2$ cm.
F :: a :: Calculer un côté opposé :: $DEF$ rectangle en $D$, $EF=12$ cm, $\widehat{E}=25°$. Calculer $DF$ au dixième. :: Opposé et hypoténuse : sinus. :: DF est en face de E. :: $\sin25°=\dfrac{DF}{12}$. ;; $DF=12\times\sin25°$. ;; $DF\approx5{,}1$ cm.
F :: a :: Avec la tangente :: $GHI$ rectangle en $G$, $GH=6$ cm, $\widehat{H}=50°$. Calculer $GI$ au dixième. :: Opposé et adjacent : tangente. :: GI = GH × tan H. :: $\tan50°=\dfrac{GI}{GH}$. ;; $GI=6\times\tan50°$. ;; $GI\approx7{,}2$ cm.
F :: a :: Calculer un angle :: $JKL$ rectangle en $J$, $JK=4$ cm et $KL=8$ cm. Calculer $\widehat{K}$. :: JK est adjacent à K. :: KL est l'hypoténuse. :: $\cos\widehat K=\dfrac{JK}{KL}$. ;; $\cos\widehat K=\dfrac48=0{,}5$. ;; $\widehat K=60°$.
F :: m :: Choisir le rapport :: On connaît le côté opposé et on cherche l'hypoténuse. Quel rapport utiliser ? Écrire la formule donnant l'hypoténuse $h$ avec l'opposé $o$ et l'angle $a$. :: SOH. :: Isolez h. :: Le rapport qui relie opposé et hypoténuse est le sinus. ;; $\sin a=\dfrac oh$. ;; Donc $h=\dfrac{o}{\sin a}$.
F :: p :: Erreur de rapport :: Dans un triangle rectangle, l'adjacent mesure $5$ et l'hypoténuse $13$. Un élève écrit $\sin\hat a=\dfrac5{13}$. Corriger. :: Adjacent sur hypoténuse, c'est quoi ? :: CAH. :: Le quotient adjacent sur hypoténuse est le cosinus. ;; $\cos\hat a=\dfrac5{13}$. ;; Le côté opposé vaut $12$, donc $\sin\hat a=\dfrac{12}{13}$.
F :: a :: Angle complémentaire :: Un triangle rectangle a un angle aigu de $38°$. Quel est l'autre angle aigu ? :: La somme des angles vaut 180°. :: 90 − 38. :: La somme des trois angles vaut $180°$. ;; L'angle droit en prend $90°$. ;; L'autre angle aigu vaut $52°$.
I :: s :: Hauteur d'un immeuble :: À $50$ m du pied d'un immeuble, sur un sol horizontal, on voit son sommet sous un angle de $32°$ depuis le sol. Quelle est sa hauteur, au mètre près ? :: Opposé et adjacent. :: Tangente. :: Le triangle est rectangle au pied de l'immeuble. ;; $\tan32°=\dfrac{h}{50}$. ;; $h=50\times\tan32°\approx31$ m.
I :: a :: Longueur de l'échelle :: Une échelle fait un angle de $75°$ avec le sol et son pied est à $0{,}9$ m du mur. Quelle est sa longueur, au cm près ? :: Adjacent et hypoténuse. :: L = 0,9 ÷ cos 75°. :: $\cos75°=\dfrac{0{,}9}{L}$. ;; $L=\dfrac{0{,}9}{\cos75°}$. ;; $L\approx3{,}48$ m.
I :: a :: Angle d'un toit :: Un toit monte de $1{,}8$ m pour une distance horizontale de $4$ m. Quelle est son inclinaison, au degré près ? :: Opposé sur adjacent. :: Touche tan⁻¹. :: $\tan\hat a=\dfrac{1{,}8}4=0{,}45$. ;; La calculatrice donne $\hat a\approx24{,}2°$. ;; Au degré près, l'inclinaison est $24°$.
I :: s :: Le tremplin :: Une planche de $2$ m est posée avec une extrémité au sol et l'autre à $0{,}5$ m de hauteur. Quel angle fait-elle avec le sol, au degré près ? :: La planche est l'hypoténuse. :: Sinus. :: La hauteur est le côté opposé à l'angle cherché. ;; $\sin\hat a=\dfrac{0{,}5}2=0{,}25$. ;; $\hat a\approx14°$.
I :: m :: Deux méthodes :: $ABC$ rectangle en $A$ avec $BC=13$ et $AB=5$. Calculer $AC$, puis $\widehat B$ au degré près. :: Pythagore d'abord. :: Puis un rapport. :: $AC^2=169-25=144$, donc $AC=12$. ;; $\cos\widehat B=\dfrac5{13}$. ;; $\widehat B\approx67°$.
I :: c :: Cosinus et sinus liés :: Pour un angle aigu, $\cos\hat a=0{,}6$. Calculer $\sin\hat a$ puis $\tan\hat a$. :: cos² + sin² = 1. :: Un sinus d'angle aigu est positif. :: $\sin^2\hat a=1-0{,}36=0{,}64$. ;; $\sin\hat a=0{,}8$. ;; $\tan\hat a=\dfrac{0{,}8}{0{,}6}=\dfrac43$.
I :: s :: Le phare :: Depuis le haut d'un phare de $40$ m au-dessus de la mer, on vise un bateau : la ligne de visée fait un angle de $10°$ avec l'horizontale. À quelle distance horizontale est le bateau, au mètre près ? :: L'angle à la surface est aussi 10°. :: Tangente. :: Les horizontales sont parallèles : l'angle vu depuis le bateau vaut aussi $10°$. ;; $\tan10°=\dfrac{40}{d}$. ;; $d=\dfrac{40}{\tan10°}\approx227$ m.
I :: a :: Diagonale et angle :: Un rectangle mesure $8$ cm sur $6$ cm. Quel angle fait la diagonale avec le grand côté, au degré près ? :: Opposé 6, adjacent 8. :: tan⁻¹. :: Le triangle formé par deux côtés et la diagonale est rectangle. ;; $\tan\hat a=\dfrac68=0{,}75$. ;; $\hat a\approx37°$.
I :: p :: Hypoténuse trop courte :: Un élève trouve une hypoténuse de $4$ cm alors qu'un côté de l'angle droit mesure $7$ cm. Que peut-on dire ? :: Comparez les longueurs. :: L'hypoténuse est le plus long côté. :: Dans un triangle rectangle, l'hypoténuse est le plus long côté. ;; $4<7$ est donc impossible. ;; L'élève s'est trompé, probablement en inversant le quotient.
A :: s :: La tour depuis deux points :: Du point $A$, à $30$ m du pied d'une tour, on voit son sommet sous $45°$. Quelle est la hauteur de la tour ? Sous quel angle la voit-on à $60$ m (au degré près) ? :: tan 45° = 1. :: Puis tan⁻¹(0,5). :: $\tan45°=\dfrac h{30}=1$, donc $h=30$ m. ;; À $60$ m : $\tan\hat b=\dfrac{30}{60}=0{,}5$. ;; $\hat b\approx27°$, ce n'est pas la moitié de $45°$.
A :: m :: Périmètre :: $ABC$ est rectangle en $A$ avec $BC=20$ cm et $\widehat B=30°$. Calculer le périmètre au dixième. :: AC avec le sinus. :: AB avec le cosinus. :: $AC=20\times\sin30°=10$ cm. ;; $AB=20\times\cos30°\approx17{,}3$ cm. ;; Le périmètre vaut environ $47{,}3$ cm.
A :: s :: Aire d'un triangle :: Un triangle isocèle a des côtés égaux de $10$ cm et une base de $12$ cm. Calculer sa hauteur et l'angle à la base au degré près. :: La hauteur coupe la base en deux. :: Pythagore puis cosinus. :: La hauteur coupe la base en deux segments de $6$ cm. ;; $h^2=100-36=64$, donc $h=8$ cm. ;; $\cos\hat a=\dfrac6{10}=0{,}6$. ;; $\hat a\approx53°$.
A :: d :: Angle de 45 degrés :: Montrer que dans un triangle rectangle isocèle, $\tan45°=1$, et calculer la valeur exacte de $\cos45°$. :: Les deux côtés de l'angle droit sont égaux. :: Hypoténuse a√2. :: Dans un triangle rectangle isocèle de côtés $a$, les angles aigus valent $45°$. ;; $\tan45°=\dfrac aa=1$. ;; L'hypoténuse vérifie $h^2=2a^2$, donc $h=a\sqrt2$. ;; $\cos45°=\dfrac{a}{a\sqrt2}=\dfrac1{\sqrt2}$.
`);

/* ───────── Transformations ───────── */
brevet(G, {
  id: "b3-transformations", title: "Transformations et homothéties",
  summary: "Symétries, translation, rotation et homothétie : images, propriétés conservées, frises et pavages.",
  needs: ["b3-thales"],
  defs: [
    ["Symétrie axiale", R`L'image de $M$ est le point $M'$ tel que l'axe soit la médiatrice de $[MM']$ (si $M$ n'est pas sur l'axe).`],
    ["Symétrie centrale", R`L'image de $M$ par la symétrie de centre $O$ est le point $M'$ tel que $O$ soit le milieu de $[MM']$.`],
    ["Translation", R`Un glissement qui transforme $A$ en $B$ : chaque point se déplace dans la même direction, le même sens et de la même longueur.`],
    ["Rotation", R`Un tour autour d'un centre $O$, d'un angle et dans un sens donnés.`],
    ["Homothétie", R`De centre $O$ et de rapport $k\neq0$ : $M'$ est sur la droite $(OM)$ avec $OM'=|k|\times OM$, du même côté que $M$ si $k>0$, de l'autre côté si $k<0$.`]
  ],
  props: [
    R`Symétries, translations et rotations conservent les longueurs, les angles et les aires.`,
    R`Une homothétie de rapport $k$ multiplie les longueurs par $|k|$ et les aires par $k^2$.`,
    R`Une homothétie conserve les angles et transforme une droite en une droite parallèle.`,
    R`La symétrie centrale est la rotation d'angle $180°$ de même centre.`
  ],
  theorems: [
    ["Translation et parallélogramme", R`Si la translation qui transforme $A$ en $B$ transforme $C$ en $D$ (avec $C$ non aligné avec $A$ et $B$), alors $ABDC$ est un parallélogramme.`, [
      ["Définition", R`$D$ est obtenu à partir de $C$ par le même glissement que $B$ à partir de $A$ : $(CD)\parallel(AB)$ et $CD=AB$, dans le même sens.`],
      ["Conclusion", R`Un quadrilatère dont deux côtés opposés sont parallèles et de même longueur (et non croisé) est un parallélogramme.`]]],
    ["Homothétie et aires", R`Une homothétie de rapport $k$ multiplie l'aire d'un rectangle par $k^2$.`, [
      ["Longueurs", R`Le rectangle de côtés $a$ et $b$ devient un rectangle de côtés $|k|a$ et $|k|b$.`],
      ["Aire", R`L'aire devient $|k|a\times|k|b=k^2ab$.`]]]
  ],
  sections: [
    ["Les deux symétries", R`Dans une symétrie axiale, on « plie » le long de l'axe ; dans une symétrie centrale, on fait un demi-tour autour du centre. La première retourne la figure, pas la seconde.`],
    ["La translation", R`On la définit par deux points : « la translation qui transforme $A$ en $B$ ». Toutes les flèches de déplacement sont identiques. La figure image est superposable et orientée de la même façon.`],
    ["La rotation", R`Il faut un centre, un angle et un sens (horaire ou anti-horaire). Le centre ne bouge pas, et chaque point reste à la même distance du centre.`],
    ["L'homothétie", R`Elle agrandit ou réduit à partir d'un centre. Rapport $2$ : on double la distance au centre. Rapport $0{,}5$ : on la divise par deux. Rapport négatif : l'image passe de l'autre côté du centre.`],
    ["Frises et pavages", R`Une frise répète un motif par translation ; un pavage recouvre le plan sans trou ni superposition par translations, rotations ou symétries d'un motif.`],
    ["Lien avec Thalès", R`Une homothétie de centre $A$ transforme $B$ en $M$ et $C$ en $N$ : on retrouve la configuration de Thalès, avec $(MN)\parallel(BC)$ et $MN=|k|\times BC$.`]
  ],
  methods: [
    R`Pour identifier une transformation, regarder si la figure est retournée, tournée, glissée ou agrandie.`,
    R`Pour le rapport d'une homothétie, diviser une longueur image par la longueur de départ, puis déterminer le signe.`,
    R`Construire une image point par point, puis vérifier les longueurs.`
  ],
  errors: [
    R`Confondre symétrie centrale et symétrie axiale.`,
    R`Oublier le sens d'une rotation.`,
    R`Multiplier une aire par $k$ au lieu de $k^2$.`
  ],
  counter: [
    R`Une homothétie de rapport $2$ ne conserve pas les longueurs.`,
    R`Un agrandissement qui double les longueurs ne double pas l'aire : il la quadruple.`
  ],
  example: R`Par l'homothétie de centre $O$ et de rapport $3$, un segment de $4$ cm devient un segment de $12$ cm et un triangle d'aire $5$ cm² un triangle d'aire $45$ cm².`,
  cards: [
    ["Symétrie centrale", "Demi-tour autour d'un point."],
    ["Translation", "Glissement : même direction, même sens, même longueur."],
    ["Rotation : les données", "Un centre, un angle, un sens."],
    ["Homothétie de rapport k : longueurs", R`Multipliées par $|k|$.`],
    ["Homothétie de rapport k : aires", R`Multipliées par $k^2$.`],
    ["Rapport négatif", "L'image est de l'autre côté du centre."],
    ["Transformations qui conservent les longueurs", "Symétries, translations, rotations."]
  ],
  auto: [
    [R`Rapport $3$ : un côté de $5$ devient ?`, R`$15$`], [R`Rapport $3$ : une aire de $2$ devient ?`, R`$18$`], [R`Rapport $\dfrac12$ : un côté de $14$ devient ?`, R`$7$`], [R`Une rotation change-t-elle les angles d'une figure ?`, R`Non.`],
    [R`Image d'un carré par une translation ?`, R`Un carré de même côté.`], [R`Symétrie centrale = rotation de quel angle ?`, R`$180°$`], [R`$OM=4$, rapport $-2$ : $OM'$ ?`, R`$8$, de l'autre côté de $O$.`], [R`Rapport $1$ : effet ?`, R`La figure ne change pas.`],
    [R`Une homothétie transforme une droite en ?`, R`Une droite parallèle.`], [R`Rectangle d'aire $12$, rapport $0{,}5$ : aire image ?`, R`$3$`]
  ]
}, R`
I :: s :: Le logo agrandi :: Un logo triangulaire de côtés $3$, $4$ et $5$ cm, rectangle, est agrandi par une homothétie de rapport $4$. Calculer les nouveaux côtés, l'aire avant et après. L'image est-elle rectangle ? :: Multipliez les longueurs par 4. :: Les aires par 16. :: **Longueurs.** Les côtés deviennent $12$, $16$ et $20$ cm. ;; **Aire initiale.** $\dfrac{3\times4}2=6$ cm². ;; **Aire finale.** $\dfrac{12\times16}2=96=6\times16$ cm². ;; **Angle droit.** Une homothétie conserve les angles : l'image est rectangle.
F :: c :: Reconnaître la transformation :: Une figure est déplacée sans tourner ni se retourner, chaque point avançant de $5$ cm vers la droite. Nommer la transformation. :: Aucune rotation. :: C'est un glissement. :: Tous les points se déplacent de la même façon. ;; La figure n'est ni tournée ni retournée. ;; Il s'agit d'une translation.
F :: a :: Image par symétrie centrale :: $O$ est le centre d'une symétrie, $OA=3{,}5$ cm. Où se trouve l'image $A'$ de $A$ et quelle est la longueur $AA'$ ? :: O est le milieu de [AA']. :: Doublez. :: $A'$ est sur la droite $(OA)$, de l'autre côté de $O$. ;; $OA'=OA=3{,}5$ cm. ;; $AA'=7$ cm.
F :: a :: Longueur par homothétie :: Par une homothétie de rapport $2{,}5$, un segment mesure $6$ cm. Quelle est la longueur de son image ? :: Multipliez par le rapport. :: 2,5 × 6. :: Les longueurs sont multipliées par $|k|$. ;; $2{,}5\times6=15$. ;; L'image mesure $15$ cm.
F :: c :: Conservation :: Un triangle d'aire $14$ cm² subit une rotation. Quelle est l'aire de son image ? Et son périmètre, s'il valait $18$ cm ? :: Que conserve une rotation ? :: Longueurs et aires. :: Une rotation conserve les longueurs et les aires. ;; L'aire reste $14$ cm². ;; Le périmètre reste $18$ cm.
F :: a :: Trouver le rapport :: Une homothétie transforme un segment de $8$ cm en un segment de $2$ cm, sans changer de côté par rapport au centre. Quel est son rapport ? :: Image divisée par départ. :: Positif ou négatif ? :: $\dfrac28=0{,}25$. ;; L'image est du même côté du centre : le rapport est positif. ;; Le rapport est $0{,}25$ : c'est une réduction.
F :: c :: Rapport négatif :: $M'$ est l'image de $M$ par l'homothétie de centre $O$ et de rapport $-1$. Quelle transformation reconnaît-on ? :: M' est de l'autre côté. :: Même distance. :: $OM'=OM$ et les points sont de part et d'autre de $O$. ;; $O$ est donc le milieu de $[MM']$. ;; C'est la symétrie centrale de centre $O$.
F :: a :: Rotation d'un quart de tour :: Sur une horloge, la grande aiguille passe du $12$ au $3$. Quel est le centre, l'angle et le sens de cette rotation ? :: Un tour complet vaut 360°. :: 3 heures sur 12. :: Le centre est l'axe de l'horloge. ;; $\dfrac{3}{12}\times360°=90°$. ;; C'est une rotation de $90°$ dans le sens horaire.
F :: p :: Aire mal calculée :: Un élève affirme : « par une homothétie de rapport $3$, une aire de $10$ cm² devient $30$ cm² ». Corriger. :: Les deux dimensions sont multipliées. :: 3². :: Les aires sont multipliées par $k^2$ et non par $k$. ;; $k^2=9$. ;; L'aire de l'image est $90$ cm².
I :: s :: La photo :: Une photo de $10$ cm sur $15$ cm est agrandie pour que son petit côté mesure $25$ cm. Quel est le rapport, la nouvelle longueur et le rapport des aires ? :: 25 ÷ 10. :: Aires : k². :: $k=\dfrac{25}{10}=2{,}5$. ;; La longueur devient $15\times2{,}5=37{,}5$ cm. ;; L'aire est multipliée par $2{,}5^2=6{,}25$.
I :: a :: Homothétie et parallèles :: L'homothétie de centre $A$ et de rapport $\dfrac35$ transforme $B$ en $M$ et $C$ en $N$, avec $BC=20$ cm. Calculer $MN$ et la position de $(MN)$. :: Longueurs multipliées par 3/5. :: Droite parallèle. :: $MN=\dfrac35\times20=12$ cm. ;; Une homothétie transforme une droite en une droite parallèle. ;; $(MN)\parallel(BC)$.
I :: m :: Retrouver le centre :: Par une symétrie centrale, $A(1;2)$ a pour image $A'(5;6)$ dans un repère. Quelles sont les coordonnées du centre ? :: Le centre est le milieu. :: Moyenne des coordonnées. :: Le centre est le milieu de $[AA']$. ;; Son abscisse vaut $\dfrac{1+5}2=3$ et son ordonnée $\dfrac{2+6}2=4$. ;; Le centre est $(3;4)$.
I :: a :: Translation dans un repère :: La translation qui transforme $A(2;1)$ en $B(5;-1)$ transforme $C(0;4)$ en $D$. Trouver $D$. :: Quel est le déplacement de A à B ? :: Appliquez-le à C. :: De $A$ à $B$ : $3$ unités vers la droite et $2$ vers le bas. ;; On applique le même déplacement à $C$. ;; $D(3;2)$.
I :: c :: Symétrie par rapport aux axes :: Donner les images de $M(3;-2)$ par la symétrie d'axe $(Ox)$, d'axe $(Oy)$, puis de centre $O$. :: Quelle coordonnée change de signe ? :: Le centre change les deux. :: Par rapport à l'axe $(Ox)$ : $(3;2)$. ;; Par rapport à l'axe $(Oy)$ : $(-3;-2)$. ;; Par rapport à $O$ : $(-3;2)$.
I :: s :: Aire réduite :: Un terrain est représenté sur un plan à l'échelle $\dfrac1{200}$ par un rectangle de $6$ cm sur $4$ cm. Quelle est son aire réelle en m² ? :: Passez aux longueurs réelles. :: Multipliez les longueurs par 200. :: Les dimensions réelles sont $6\times200=1\,200$ cm et $4\times200=800$ cm. ;; Soit $12$ m et $8$ m. ;; L'aire réelle est $96$ m².
I :: c :: Rotation d'un hexagone :: Un hexagone régulier est tourné autour de son centre. Quel est le plus petit angle non nul qui le superpose à lui-même ? :: Six sommets identiques. :: 360 ÷ 6. :: Les six sommets sont régulièrement répartis sur un tour. ;; $\dfrac{360°}6=60°$. ;; Le plus petit angle est $60°$.
I :: p :: Sens oublié :: Pourquoi la consigne « rotation de centre $O$ et d'angle $90°$ » est-elle incomplète ? Dans quel cas le sens n'a-t-il pas d'importance ? :: Deux images possibles. :: Pensez au demi-tour. :: On peut tourner dans le sens horaire ou anti-horaire, ce qui donne en général deux images différentes. ;; Il faut préciser le sens. ;; Pour un angle de $180°$, les deux sens donnent la même image.
A :: s :: Volume et agrandissement :: Une maquette est à l'échelle $\dfrac1{50}$. Son réservoir contient $0{,}2$ L. Quel volume contient le réservoir réel en m³ ? :: Les volumes sont multipliés par k³. :: 50³ = 125 000. :: Le rapport d'agrandissement est $50$. ;; Les volumes sont multipliés par $50^3=125\,000$. ;; $0{,}2\times125\,000=25\,000$ L. ;; Soit $25$ m³.
A :: d :: Composer deux symétries :: Montrer que deux symétries centrales successives de même centre ramènent chaque point à sa place. :: Appliquez la définition deux fois. :: Le milieu reste le même. :: Soit $M'$ l'image de $M$ : $O$ est le milieu de $[MM']$. ;; L'image de $M'$ est le point $M''$ tel que $O$ soit le milieu de $[M'M'']$. ;; Ce point est $M$ : $M''=M$.
A :: m :: Deux homothéties :: Un segment de $4$ cm subit une homothétie de rapport $3$ puis une de rapport $\dfrac12$, de même centre. Quel est le rapport global et la longueur finale ? :: Multipliez les rapports. :: Puis la longueur. :: Les longueurs sont multipliées par $3$ puis par $\dfrac12$. ;; Le rapport global est $\dfrac32$. ;; La longueur finale est $6$ cm.
A :: s :: Aire et rapport :: Un polygone d'aire $20$ cm² a pour image un polygone d'aire $180$ cm² par une homothétie de rapport positif. Quel est ce rapport ? :: k² = 180 ÷ 20. :: k positif. :: $k^2=\dfrac{180}{20}=9$. ;; $k$ est positif, donc $k=3$. ;; Les longueurs sont multipliées par $3$.
`);

/* ───────── Aires, volumes, espace ───────── */
brevet(G, {
  id: "b3-espace", title: "Aires, volumes et géométrie dans l'espace",
  summary: "Prisme, cylindre, pyramide, cône, boule : volumes, sections, agrandissements et repérage sur la sphère.",
  needs: ["b3-proportion"],
  defs: [
    ["Prisme droit et cylindre", R`Solides qui ont deux bases superposables et parallèles ; la hauteur est la distance entre ces bases.`],
    ["Pyramide et cône", R`Solides avec une base et un sommet ; la hauteur est la distance du sommet au plan de la base.`],
    ["Sphère et boule", R`La sphère de centre $O$ et de rayon $r$ est l'ensemble des points à la distance $r$ de $O$ ; la boule est son intérieur, surface comprise.`],
    ["Latitude et longitude", R`Sur la Terre, la latitude situe un point au nord ou au sud de l'équateur, la longitude à l'est ou à l'ouest du méridien de Greenwich.`]
  ],
  props: [
    R`Prisme ou cylindre : $V=\text{aire de la base}\times\text{hauteur}$.`,
    R`Pyramide ou cône : $V=\dfrac13\times\text{aire de la base}\times\text{hauteur}$.`,
    R`Boule : $V=\dfrac43\pi r^3$. Sphère : aire $=4\pi r^2$. Disque : aire $=\pi r^2$, cercle : longueur $=2\pi r$.`,
    R`$1$ dm³ $=1$ L et $1$ m³ $=1\,000$ L.`,
    R`Dans un agrandissement de rapport $k$, les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.`
  ],
  theorems: [
    ["Volumes et agrandissement", R`Un pavé droit agrandi avec le rapport $k>0$ a un volume multiplié par $k^3$.`, [
      ["Dimensions", R`Un pavé de dimensions $a,b,c$ devient un pavé de dimensions $ka,kb,kc$.`],
      ["Volume", R`Son volume est $ka\times kb\times kc=k^3abc$.`]]],
    ["Section d'une boule par un plan", R`La section d'une sphère de rayon $r$ par un plan situé à la distance $d<r$ de son centre est un cercle de rayon $\sqrt{r^2-d^2}$.`, [
      ["Triangle rectangle", R`Soit $H$ le pied de la perpendiculaire menée du centre $O$ au plan, et $M$ un point de la section : $OHM$ est rectangle en $H$.`],
      ["Pythagore", R`$r^2=d^2+HM^2$, donc $HM=\sqrt{r^2-d^2}$, indépendant du point $M$ choisi : c'est un cercle de centre $H$.`]]]
  ],
  sections: [
    ["Les aires à connaître", R`Rectangle : $L\times l$. Triangle : $\dfrac{b\times h}2$. Parallélogramme : $b\times h$. Disque : $\pi r^2$. La base et la hauteur sont toujours perpendiculaires.`],
    ["Volumes des prismes et cylindres", R`On calcule l'aire de la base puis on multiplie par la hauteur. Un cylindre de rayon $3$ cm et de hauteur $10$ cm a pour volume $\pi\times9\times10=90\pi$ cm³, environ $283$ cm³.`],
    ["Pyramides et cônes", R`Leur volume est le tiers de celui du prisme ou du cylindre de même base et de même hauteur. Il ne faut pas confondre la hauteur et la longueur d'une arête.`],
    ["La boule", R`Son volume $\dfrac43\pi r^3$ utilise le rayon : avec un diamètre de $12$ cm, on prend $r=6$. La section par un plan est un disque ; si le plan passe par le centre, c'est un grand cercle.`],
    ["Les sections de solides", R`La section d'un pavé par un plan parallèle à une face est un rectangle identique ; celle d'un cylindre parallèlement à la base est un disque ; celle d'une pyramide parallèlement à la base est une réduction de la base.`],
    ["Se repérer", R`Dans un pavé, un point est repéré par abscisse, ordonnée et altitude. Sur la sphère terrestre, on donne la latitude puis la longitude, par exemple $45°$ N, $5°$ E.`]
  ],
  methods: [
    R`Tout convertir dans la même unité avant de calculer un volume.`,
    R`Garder la valeur exacte avec $\pi$, puis arrondir à la fin.`,
    R`Identifier le rapport de réduction avant de calculer une aire ou un volume réduit.`
  ],
  errors: [
    R`Utiliser le diamètre à la place du rayon.`,
    R`Oublier le coefficient $\dfrac13$ pour un cône ou une pyramide.`,
    R`Confondre cm², cm³ et litres.`
  ],
  counter: [
    R`Doubler le rayon d'une boule ne double pas son volume : il est multiplié par $8$.`,
    R`$1$ m³ ne vaut pas $100$ L mais $1\,000$ L.`
  ],
  example: R`Une pyramide de base carrée de côté $6$ cm et de hauteur $5$ cm a pour volume $\dfrac13\times36\times5=60$ cm³.`,
  cards: [
    ["Volume d'un prisme ou d'un cylindre", "Aire de la base × hauteur."],
    ["Volume d'une pyramide ou d'un cône", "(Aire de la base × hauteur) ÷ 3."],
    ["Volume d'une boule", R`$\dfrac43\pi r^3$`],
    ["Aire d'un disque", R`$\pi r^2$`],
    ["1 litre", R`$1$ dm³`],
    ["1 m³ en litres", R`$1\,000$ L`],
    ["Agrandissement k : volumes", R`Multipliés par $k^3$.`]
  ],
  auto: [
    [R`Volume d'un cube d'arête $3$ cm ?`, R`$27$ cm³`], [R`Aire d'un disque de rayon $5$ (avec $\pi$) ?`, R`$25\pi$`], [R`$2$ m³ en litres ?`, R`$2\,000$ L`], [R`$500$ cm³ en litres ?`, R`$0{,}5$ L`],
    [R`Pavé $2\times3\times4$ : volume ?`, R`$24$`], [R`Périmètre d'un cercle de diamètre $10$ (avec $\pi$) ?`, R`$10\pi$`], [R`Cône : base $12$ cm², hauteur $5$ cm : volume ?`, R`$20$ cm³`], [R`Aire d'un triangle base $8$, hauteur $3$ ?`, R`$12$`],
    [R`Rapport $2$ : un volume de $7$ devient ?`, R`$56$`], [R`Section d'une sphère par un plan ?`, R`Un cercle.`]
  ]
}, R`
I :: s :: La piscine :: Une piscine a la forme d'un pavé de $8$ m sur $4$ m et de $1{,}5$ m de profondeur. On la remplit aux $\dfrac45$ avec un tuyau qui débite $2$ m³ par heure. Quel volume d'eau, en litres, et combien de temps faut-il ? :: Volume du pavé puis les 4/5. :: 1 m³ = 1000 L. :: **Volume total.** $8\times4\times1{,}5=48$ m³. ;; **Eau.** $\dfrac45\times48=38{,}4$ m³. ;; **En litres.** $38{,}4$ m³ $=38\,400$ L. ;; **Durée.** $\dfrac{38{,}4}2=19{,}2$ h. ;; **Conclusion.** Il faut $19$ h $12$ min.
F :: a :: Volume d'un cylindre :: Calculer le volume d'un cylindre de rayon $4$ cm et de hauteur $10$ cm, exact puis arrondi au cm³. :: Aire du disque de base. :: π r² h. :: L'aire de la base est $\pi\times4^2=16\pi$ cm². ;; $V=16\pi\times10=160\pi$ cm³. ;; $V\approx503$ cm³.
F :: a :: Volume d'un cône :: Un cône a un rayon de $3$ cm et une hauteur de $7$ cm. Calculer son volume. :: Un tiers base fois hauteur. :: Rayon au carré. :: L'aire de la base est $9\pi$ cm². ;; $V=\dfrac13\times9\pi\times7=21\pi$ cm³. ;; $V\approx66$ cm³.
F :: a :: Volume d'une pyramide :: Une pyramide a une base rectangulaire de $9$ cm sur $5$ cm et une hauteur de $8$ cm. Calculer son volume. :: Aire de la base. :: Divisez par 3. :: L'aire de la base est $45$ cm². ;; $V=\dfrac13\times45\times8$. ;; $V=120$ cm³.
F :: a :: Boule :: Calculer le volume exact d'une boule de diamètre $6$ cm. :: Le rayon vaut la moitié. :: 4/3 π r³. :: Le rayon est $3$ cm. ;; $V=\dfrac43\pi\times27$. ;; $V=36\pi$ cm³, soit environ $113$ cm³.
F :: c :: Conversions :: Convertir $3{,}5$ L en cm³ et $0{,}25$ m³ en litres. :: 1 L = 1 dm³ = 1000 cm³. :: 1 m³ = 1000 L. :: $3{,}5$ L $=3{,}5\times1\,000$ cm³. ;; Soit $3\,500$ cm³. ;; $0{,}25$ m³ $=250$ L.
F :: a :: Prisme à base triangulaire :: Un prisme droit a pour base un triangle rectangle de côtés de l'angle droit $3$ cm et $4$ cm, et pour hauteur $10$ cm. Calculer son volume. :: Aire du triangle. :: Puis fois la hauteur. :: L'aire de la base est $\dfrac{3\times4}2=6$ cm². ;; $V=6\times10$. ;; $V=60$ cm³.
F :: c :: Nature d'une section :: Quelle est la section d'un cylindre par un plan parallèle à ses bases ? Et par un plan contenant son axe ? :: Pensez à couper une boîte de conserve. :: Deux cas différents. :: Parallèlement aux bases, on obtient un disque de même rayon. ;; Le long de l'axe, on obtient un rectangle. ;; Ses dimensions sont le diamètre et la hauteur du cylindre.
F :: p :: Rayon ou diamètre :: Pour un disque de diamètre $10$ cm, un élève calcule $\pi\times10^2$. Corriger. :: r = d/2. :: 5 au carré. :: La formule utilise le rayon, ici $5$ cm. ;; L'aire vaut $\pi\times5^2=25\pi$ cm². ;; Le résultat de l'élève est quatre fois trop grand.
I :: s :: Le verre :: Un verre cylindrique a un diamètre intérieur de $7$ cm et une hauteur de $11$ cm. Peut-il contenir $40$ cL ? :: Calculez le volume en cm³. :: 1 cL = 10 cm³. :: Le rayon est $3{,}5$ cm et le volume $\pi\times3{,}5^2\times11$. ;; $V=134{,}75\pi\approx423$ cm³. ;; $40$ cL $=400$ cm³, et $423>400$ : oui, le verre peut les contenir.
I :: a :: Boîte de balles :: Trois balles de rayon $3{,}3$ cm sont empilées dans un cylindre de même rayon et de hauteur $19{,}8$ cm. Quelle fraction du volume occupent-elles ? :: Calculez les deux volumes avec π. :: La fraction est exacte. :: Les trois balles occupent $3\times\dfrac43\pi r^3=4\pi r^3$. ;; Le cylindre a pour volume $\pi r^2\times6r=6\pi r^3$. ;; La fraction est $\dfrac{4}{6}=\dfrac23$.
I :: s :: Réduction d'une pyramide :: Une pyramide de volume $96$ cm³ et de hauteur $12$ cm est coupée par un plan parallèle à la base à $6$ cm du sommet. Quel est le volume de la petite pyramide ? :: Le rapport de réduction est 6/12. :: Les volumes : k³. :: La section parallèle à la base donne une réduction de rapport $k=\dfrac{6}{12}=\dfrac12$. ;; Les volumes sont multipliés par $k^3=\dfrac18$. ;; La petite pyramide a un volume de $12$ cm³.
I :: m :: Hauteur à retrouver :: Un pavé de base $12$ cm sur $5$ cm contient $0{,}9$ L. Quelle est la hauteur d'eau ? :: Convertissez en cm³. :: Divisez par l'aire de la base. :: $0{,}9$ L $=900$ cm³. ;; L'aire de la base est $60$ cm². ;; La hauteur est $\dfrac{900}{60}=15$ cm.
I :: a :: Section d'une sphère :: Une sphère de rayon $13$ cm est coupée par un plan à $5$ cm du centre. Quel est le rayon du cercle obtenu ? :: Triangle rectangle. :: Pythagore. :: Le triangle formé par le centre de la sphère, le centre du cercle et un point du cercle est rectangle. ;; $13^2=5^2+r^2$. ;; $r^2=144$, donc $r=12$ cm.
I :: c :: La Terre :: Le rayon de la Terre est d'environ $6\,370$ km. Quelle est la longueur de l'équateur, arrondie au millier de km ? :: Périmètre d'un grand cercle. :: 2 π r. :: L'équateur est un grand cercle de rayon $6\,370$ km. ;; $L=2\pi\times6\,370$. ;; $L\approx40\,024$ km, soit environ $40\,000$ km.
I :: s :: Peinture :: Une pièce de $4$ m sur $3$ m et de $2{,}5$ m de haut doit être repeinte (les quatre murs, sans déduire les ouvertures). Un pot couvre $12$ m². Combien de pots faut-il ? :: Aire latérale : périmètre × hauteur. :: Arrondissez au pot supérieur. :: Le périmètre du sol est $14$ m. ;; L'aire des murs est $14\times2{,}5=35$ m². ;; $\dfrac{35}{12}\approx2{,}9$ : il faut $3$ pots.
I :: p :: Aire et volume doublés :: On double toutes les dimensions d'un cube. Par combien sont multipliées l'aire totale et le volume ? :: Testez avec une arête de 1. :: k = 2. :: Les aires sont multipliées par $k^2=4$. ;; Les volumes sont multipliés par $k^3=8$. ;; Avec une arête de $1$ puis $2$ : aire $6$ puis $24$, volume $1$ puis $8$.
A :: s :: Le cornet :: Une glace est formée d'un cône de rayon $3$ cm et de hauteur $11$ cm, surmonté d'une demi-boule de même rayon. Calculer le volume total exact puis arrondi. :: Cône plus demi-boule. :: La demi-boule : 2/3 π r³. :: Volume du cône : $\dfrac13\pi\times9\times11=33\pi$ cm³. ;; Volume de la demi-boule : $\dfrac23\pi\times27=18\pi$ cm³. ;; Total : $51\pi$ cm³. ;; Soit environ $160$ cm³.
A :: m :: Faire fondre :: On fond une boule de métal de rayon $6$ cm pour en faire un cylindre de rayon $4$ cm. Quelle est sa hauteur ? :: Les volumes sont égaux. :: Simplifiez par π. :: Volume de la boule : $\dfrac43\pi\times216=288\pi$ cm³. ;; Volume du cylindre : $\pi\times16\times h$. ;; L'égalité donne $16h=288$, donc $h=18$ cm.
A :: s :: Tronc de cône :: D'un cône de hauteur $20$ cm et de rayon $10$ cm, on retire le petit cône du haut de hauteur $10$ cm. Quel volume reste-t-il, en fonction de π ? :: Rapport 1/2. :: Retirez 1/8 du volume. :: Le grand cône a pour volume $\dfrac13\pi\times100\times20=\dfrac{2\,000}3\pi$ cm³. ;; Le petit cône est une réduction de rapport $\dfrac12$ : son volume est le huitième. ;; Il reste les $\dfrac78$, soit $\dfrac{1\,750}{3}\pi$ cm³.
A :: d :: Cône dans un cylindre :: Un cône et un cylindre ont même rayon $r$ et même hauteur $h$. Montrer que le volume situé entre les deux vaut les deux tiers de celui du cylindre. :: Écrivez les deux volumes. :: Soustrayez. :: Le cylindre a pour volume $\pi r^2h$ et le cône $\dfrac13\pi r^2h$. ;; La différence vaut $\pi r^2h-\dfrac13\pi r^2h$. ;; Elle vaut $\dfrac23\pi r^2h$, les deux tiers du cylindre.
`);

/* ───────── Algorithmique et Scratch ───────── */
brevet(A, {
  id: "b3-algorithmique", title: "Algorithmique et Scratch",
  summary: "Variables, instructions conditionnelles, boucles et figures tracées avec un programme.",
  needs: ["b3-litteral"],
  defs: [
    ["Algorithme", R`Une suite finie d'instructions précises qui résout un problème.`],
    ["Variable", R`Un emplacement nommé qui contient une valeur pouvant changer au cours du programme.`],
    ["Boucle", R`Une instruction qui répète un bloc, un nombre fixé de fois ou jusqu'à ce qu'une condition soit vraie.`],
    ["Instruction conditionnelle", R`« si … alors … sinon … » : le bloc exécuté dépend d'une condition.`]
  ],
  props: [
    R`Les instructions s'exécutent dans l'ordre, l'une après l'autre.`,
    R`« mettre x à 5 » remplace la valeur ; « ajouter 3 à x » augmente la valeur actuelle.`,
    R`Pour tracer un polygone régulier à $n$ côtés, on répète $n$ fois « avancer » puis « tourner de $\dfrac{360}{n}$ degrés ».`,
    R`« répéter jusqu'à condition » s'arrête dès que la condition est vraie au début d'un tour.`
  ],
  theorems: [
    ["Angle d'un polygone régulier", R`Pour fermer un polygone régulier à $n$ côtés, le lutin doit tourner de $\dfrac{360}n$ degrés à chaque sommet.`, [
      ["Tour complet", R`Après avoir parcouru les $n$ côtés, le lutin a repris sa direction initiale : il a tourné au total de $360°$.`],
      ["Partage", R`Les $n$ rotations sont égales, donc chacune vaut $\dfrac{360}n$ degrés.`]]],
    ["Somme des premiers entiers", R`Un programme qui ajoute successivement $1,2,\dots,n$ à une variable initialisée à $0$ obtient $\dfrac{n(n+1)}2$.`, [
      ["Deux écritures", R`On écrit la somme $S=1+2+\dots+n$ puis à l'envers $S=n+\dots+2+1$.`],
      ["Addition", R`En ajoutant terme à terme, on obtient $n$ fois $n+1$ : $2S=n(n+1)$.`]]]
  ],
  sections: [
    ["Lire un programme", R`On fait un tableau : une ligne par instruction, une colonne par variable. On note la nouvelle valeur seulement quand elle change. Cette méthode évite les erreurs de lecture.`],
    ["Les variables", R`Si $x$ contient $4$, l'instruction « mettre x à x × x » le remplace par $16$. L'ancienne valeur est perdue. L'ordre des instructions change le résultat.`],
    ["Les conditions", R`« si réponse > 10 alors dire « grand » sinon dire « petit » » : une seule des deux branches est exécutée. Avec la valeur $10$ exactement, la condition « > 10 » est fausse.`],
    ["Les boucles", R`« répéter 4 fois » exécute le bloc quatre fois. Une boucle « répéter jusqu'à » peut s'exécuter zéro fois si la condition est déjà vraie.`],
    ["Tracer des figures", R`Le lutin avance d'un nombre de pas et tourne d'un angle. « stylo en position d'écriture » laisse une trace. Un carré : répéter $4$ fois [avancer de $50$ ; tourner de $90$ degrés].`],
    ["Lien avec les programmes de calcul", R`Un programme Scratch qui demande un nombre, le multiplie puis ajoute une constante calcule une fonction affine : on peut alors écrire sa formule avec une lettre.`]
  ],
  methods: [
    R`Exécuter le programme à la main avec un tableau des variables.`,
    R`Remplacer le nombre demandé par $x$ pour trouver la formule calculée.`,
    R`Pour une figure, identifier le motif répété et l'angle de rotation.`
  ],
  errors: [
    R`Confondre « mettre à » et « ajouter à ».`,
    R`Tourner de l'angle intérieur du polygone au lieu de l'angle extérieur $\dfrac{360}{n}$.`,
    R`Oublier d'initialiser une variable avant une boucle.`
  ],
  counter: [
    R`Pour un triangle équilatéral, tourner de $60°$ ne ferme pas la figure : il faut $120°$.`,
    R`« mettre s à i » dans une boucle ne calcule pas une somme : chaque tour efface le précédent.`
  ],
  example: R`Mettre $a$ à $3$, puis répéter $4$ fois « ajouter 5 à $a$ » : $a$ vaut $8$, $13$, $18$, puis $23$.`,
  cards: [
    ["Variable", "Emplacement nommé contenant une valeur."],
    ["mettre x à 7", "La valeur de x devient 7."],
    ["ajouter 2 à x", "La valeur de x augmente de 2."],
    ["Angle pour un carré", R`$90°$`],
    ["Angle pour un triangle équilatéral", R`$120°$`],
    ["Angle pour un hexagone régulier", R`$60°$`],
    ["Boucle", "Instruction qui répète un bloc."]
  ],
  auto: [
    [R`$x$ vaut $5$, « ajouter 4 à x » : $x$ ?`, R`$9$`], [R`$x$ vaut $5$, « mettre x à 4 » : $x$ ?`, R`$4$`], [R`$x$ vaut $3$, « mettre x à x × x » : $x$ ?`, R`$9$`], [R`Angle de rotation d'un pentagone régulier ?`, R`$72°$`],
    [R`Répéter $5$ fois « ajouter 2 à s » avec $s=0$ : $s$ ?`, R`$10$`], [R`Condition « n > 5 » avec $n=5$ ?`, R`Fausse.`], [R`Longueur tracée : $4$ fois « avancer de 30 » ?`, R`$120$ pas`], [R`Reste de $17$ divisé par $5$ (bloc « modulo ») ?`, R`$2$`],
    [R`Demander $x$, dire $2x+1$ : réponse pour $7$ ?`, R`$15$`], [R`Angle pour un octogone régulier ?`, R`$45°$`]
  ]
}, R`
I :: s :: Programme de calcul codé :: Un programme demande un nombre $x$, met $a$ à $x+3$, puis met $b$ à $a\times a$, puis dit $b-9$. Qu'affiche-t-il pour $x=2$ ? Donner l'expression affichée en fonction de $x$ et la développer. :: Suivez les variables une à une. :: b = (x+3)². :: **Test.** Pour $x=2$ : $a=5$, $b=25$, le programme dit $16$. ;; **Formule.** Pour un nombre $x$ : $a=x+3$ et $b=(x+3)^2$. ;; **Affichage.** $(x+3)^2-9$. ;; **Développement.** $(x+3)^2-9=x^2+6x$. ;; **Contrôle.** Pour $x=2$ : $4+12=16$.
F :: a :: Suivre une variable :: $n$ vaut $8$. Instructions : ajouter $-3$ à $n$ ; mettre $n$ à $n\times4$ ; ajouter $2$ à $n$. Valeur finale ? :: Une instruction à la fois. :: Notez chaque valeur. :: Après la première instruction, $n=5$. ;; Puis $n=20$. ;; Enfin $n=22$.
F :: a :: Boucle additive :: $s$ est mis à $0$, puis on répète $6$ fois « ajouter $7$ à $s$ ». Que vaut $s$ ? :: Six ajouts identiques. :: 6 × 7. :: La boucle ajoute $7$ six fois à partir de $0$. ;; $s=6\times7$. ;; $s=42$.
F :: a :: Condition :: Un programme demande un âge et dit « majeur » si l'âge est supérieur à $17$, sinon « mineur ». Que dit-il pour $17$ et pour $18$ ? :: La comparaison est stricte. :: 17 > 17 est faux. :: Pour $17$, la condition $17>17$ est fausse : il dit « mineur ». ;; Pour $18$, la condition $18>17$ est vraie. ;; Il dit « majeur ».
F :: c :: Tracer un carré :: Compléter : répéter … fois [avancer de $60$ ; tourner de … degrés] pour tracer un carré. Quelle est la longueur totale tracée ? :: Un carré a quatre côtés. :: 360 ÷ 4. :: On répète $4$ fois. ;; L'angle de rotation est $90°$. ;; La longueur tracée est $4\times60=240$ pas.
F :: c :: Triangle équilatéral :: Quel angle faut-il dans « répéter $3$ fois [avancer de $80$ ; tourner de … degrés] » pour obtenir un triangle équilatéral ? :: Ce n'est pas l'angle intérieur. :: 360 ÷ 3. :: Le lutin doit faire un tour complet en trois rotations. ;; $\dfrac{360}3=120$. ;; Il faut tourner de $120°$.
F :: m :: Formule d'un programme :: Choisir un nombre ; le multiplier par $5$ ; retrancher $2$. Écrire la fonction et trouver le nombre qui donne $33$. :: f(x) = 5x − 2. :: Résolvez. :: Le programme calcule $f(x)=5x-2$. ;; On résout $5x-2=33$. ;; $x=7$.
F :: p :: Mettre ou ajouter :: $s=10$. On exécute « mettre $s$ à $3$ » puis « ajouter $3$ à $s$ ». Un élève trouve $16$. Corriger. :: « mettre » efface. :: Puis on ajoute. :: « mettre $s$ à $3$ » remplace $10$ par $3$. ;; « ajouter $3$ à $s$ » donne alors $6$. ;; La valeur finale est $6$, pas $16$.
F :: a :: Ordre des instructions :: Avec $x=4$ : programme A « ajouter 2 à x ; mettre x à x×3 » ; programme B « mettre x à x×3 ; ajouter 2 à x ». Comparer. :: Exécutez séparément. :: Les résultats diffèrent. :: A : $x=6$ puis $x=18$. ;; B : $x=12$ puis $x=14$. ;; L'ordre des instructions change le résultat : $18\neq14$.
I :: a :: Somme des entiers :: $s=0$ et $i=1$. On répète $10$ fois « ajouter $i$ à $s$ ; ajouter $1$ à $i$ ». Que valent $s$ et $i$ à la fin ? :: s reçoit 1, 2, …, 10. :: Formule n(n+1)/2. :: La variable $s$ reçoit successivement $1,2,\dots,10$. ;; $s=\dfrac{10\times11}2=55$. ;; La variable $i$ a été augmentée dix fois : $i=11$.
I :: s :: Répéter jusqu'à :: $n=1$, puis « répéter jusqu'à $n>50$ : mettre $n$ à $2n$ ». Quelle est la valeur finale et combien de tours sont effectués ? :: Listez les valeurs. :: Arrêt dès que n dépasse 50. :: Les valeurs successives sont $2,4,8,16,32,64$. ;; La boucle s'arrête quand $n=64>50$. ;; Il y a $6$ tours.
I :: c :: Hexagone :: Écrire la boucle traçant un hexagone régulier de côté $40$, et donner son périmètre. :: Six côtés. :: 360 ÷ 6. :: On répète $6$ fois « avancer de $40$ ; tourner de $60$ degrés ». ;; $\dfrac{360}6=60$. ;; Le périmètre vaut $6\times40=240$ pas.
I :: s :: Parité :: Un programme demande un entier $n$. Si le reste de $n$ divisé par $2$ est $0$, il dit $n\div2$, sinon il dit $3n+1$. Qu'obtient-on avec $12$, puis en réutilisant trois fois la réponse ? :: Testez la parité à chaque fois. :: Enchaînez. :: $12$ est pair : le programme dit $6$. ;; $6$ est pair : il dit $3$. ;; $3$ est impair : il dit $10$. ;; $10$ est pair : il dit $5$. La suite obtenue est $6,3,10,5$.
I :: a :: Escalier :: Répéter $4$ fois [avancer de $20$ ; tourner à gauche de $90°$ ; avancer de $20$ ; tourner à droite de $90°$]. Quelle figure obtient-on et quelle longueur est tracée ? :: Deux segments par tour. :: Les rotations se compensent. :: Chaque tour trace une « marche » : un segment horizontal puis un vertical. ;; Après les deux rotations, le lutin retrouve sa direction initiale. ;; On obtient un escalier de $4$ marches, de longueur $8\times20=160$ pas.
I :: m :: Retrouver l'entrée :: Programme : demander $x$ ; mettre $y$ à $x-4$ ; mettre $y$ à $y\times y$ ; dire $y$. Quels nombres font dire $36$ ? :: (x−4)² = 36. :: Deux solutions. :: Le programme dit $(x-4)^2$. ;; $(x-4)^2=36$ donne $x-4=6$ ou $x-4=-6$. ;; Les nombres sont $10$ et $-2$.
I :: c :: Deux programmes :: Programme A : dire $2(x+5)$. Programme B : dire $2x+10$. Diront-ils toujours la même chose ? Justifier. :: Développez A. :: Un test ne suffit pas. :: Par distributivité, $2(x+5)=2x+10$. ;; Les deux expressions sont égales pour tout nombre $x$. ;; Les programmes disent donc toujours la même chose.
I :: p :: Figure non fermée :: « répéter $5$ fois [avancer de $50$ ; tourner de $108°$] » veut tracer un pentagone régulier. Pourquoi est-ce faux ? :: 108° est l'angle intérieur. :: Tour total. :: $108°$ est l'angle intérieur du pentagone. ;; Le lutin doit tourner de l'angle extérieur $\dfrac{360}5=72°$. ;; Il faut remplacer $108$ par $72$.
A :: s :: Compteur de multiples :: $c=0$ ; pour $i$ allant de $1$ à $100$, si $i$ est divisible par $3$ et par $5$, ajouter $1$ à $c$. Valeur finale ? :: Divisible par 15. :: Comptez les multiples de 15. :: Être divisible par $3$ et par $5$ revient à être divisible par $15$. ;; Les multiples de $15$ jusqu'à $100$ sont $15,30,45,60,75,90$. ;; $c=6$.
A :: m :: Carrés en rotation :: On répète $12$ fois : tracer un carré de côté $50$, puis tourner de $30°$. Combien de segments sont tracés, et la figure revient-elle à sa direction initiale ? :: 4 côtés par carré. :: 12 × 30. :: Chaque carré comporte $4$ segments : $12\times4=48$ segments. ;; La rotation totale est $12\times30=360°$. ;; Le lutin retrouve sa direction initiale : la rosace est complète.
A :: s :: Le seuil d'épargne :: On met $s$ à $100$ et $n$ à $0$ ; on répète jusqu'à $s\ge200$ : ajouter $15$ à $s$, ajouter $1$ à $n$. Que vaut $n$ à la fin ? :: 100 + 15n ≥ 200. :: Le plus petit entier. :: Après $n$ tours, $s=100+15n$. ;; La condition $100+15n\ge200$ donne $n\ge\dfrac{100}{15}\approx6{,}7$. ;; Le premier entier convenable est $n=7$, avec $s=205$.
A :: d :: Programme magique :: Choisir un nombre ; ajouter $3$ ; multiplier par $2$ ; retrancher $6$ ; diviser par le nombre de départ (non nul). Montrer que le résultat est toujours le même. :: Notez x le nombre. :: Développez. :: Le calcul est $\dfrac{2(x+3)-6}{x}$. ;; $2(x+3)-6=2x$. ;; Le quotient $\dfrac{2x}x$ vaut $2$ pour tout $x\neq0$.
`);
})();
