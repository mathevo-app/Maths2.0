/* Lycée : chapitres de Terminale, Seconde et Première qui manquaient, et chaînes d'entraînement. */
(() => {
"use strict";
const R = String.raw;
const { course, chain } = window.MathEvoContentKit;

/* ───────── Terminale : logarithme népérien ───────── */
course({
  id: "term-logarithm", title: "Logarithme népérien", category: "Analyse", level: "Terminale",
  summary: "La fonction ln, ses propriétés algébriques, sa dérivée, ses limites et les équations ou inéquations associées.", needs: ["term-functions"],
  defs: [["Logarithme népérien", R`Pour $x>0$, $\ln x$ est l'unique réel $y$ tel que $e^{y}=x$.`], ["Fonction réciproque", R`$\ln(e^x)=x$ pour tout réel $x$, et $e^{\ln x}=x$ pour tout $x>0$.`]],
  props: [R`$\ln(ab)=\ln a+\ln b$ pour $a,b>0$.`, R`$\ln(a/b)=\ln a-\ln b$ et $\ln(a^n)=n\ln a$.`, R`$\ln$ est strictement croissante sur $]0,+\infty[$.`, R`$\ln1=0$ et $\ln e=1$.`],
  theorems: [
    ["Dérivée du logarithme", R`La fonction $\ln$ est dérivable sur $]0,+\infty[$ et $(\ln x)'=1/x$.`, [["Relation", R`Pour $x>0$, $e^{\ln x}=x$. On admet que $\ln$ est dérivable.`], ["Dérivation", R`En dérivant les deux membres : $(\ln x)'\,e^{\ln x}=1$, donc $(\ln x)'=1/x$.`]]],
    ["Logarithme d'un produit", R`Pour $a,b>0$ : $\ln(ab)=\ln a+\ln b$.`, [["Exponentielle", R`$e^{\ln a+\ln b}=e^{\ln a}e^{\ln b}=ab$.`], ["Injectivité", R`Par définition de $\ln$, l'unique réel dont l'exponentielle vaut $ab$ est $\ln(ab)$.`]]]
  ],
  sections: [
    ["Une fonction réciproque de l'exponentielle", R`L'exponentielle est strictement croissante et prend toutes les valeurs strictement positives : on peut donc remonter d'une valeur à son antécédent. Les courbes de $\exp$ et de $\ln$ sont symétriques par rapport à la droite $y=x$.`],
    ["Calculer avec le logarithme", R`Le logarithme transforme les produits en sommes et les puissances en produits. Ces règles ne s'appliquent qu'à des nombres strictement positifs : on précise toujours le domaine avant de transformer une équation.`],
    ["Variations et limites", R`$\ln$ tend vers $-\infty$ en $0^+$ et vers $+\infty$ en $+\infty$, mais très lentement. Les croissances comparées donnent $\ln x/x\to0$ en $+\infty$ et $x\ln x\to0$ en $0^+$.`],
    ["Dériver ln u", R`Si $u$ est dérivable et strictement positive, $(\ln u)'=u'/u$. Le signe de la dérivée est alors celui de $u'$, ce qui simplifie l'étude des variations.`],
    ["Résoudre avec les suites", R`Pour trouver le premier entier tel que $q^n$ passe sous un seuil avec $0<q<1$, on applique $\ln$ aux deux membres. Comme $\ln q<0$, la division renverse l'inégalité : c'est le point le plus délicat.`]
  ],
  methods: [R`Écrire d'abord les conditions d'existence, résoudre, puis ne garder que les solutions qui les respectent.`, R`Utiliser la stricte croissance : $\ln a\le\ln b$ équivaut à $a\le b$ pour $a,b>0$.`],
  errors: [R`Écrire $\ln(a+b)=\ln a+\ln b$.`, R`Diviser par $\ln q<0$ sans changer le sens de l'inégalité.`],
  counter: [R`$\ln(1+1)=\ln2$ alors que $\ln1+\ln1=0$.`],
  example: R`Résoudre $\ln(2x-1)=0$ : il faut $x>1/2$ ; $2x-1=1$ donne $x=1$.`,
  cards: [["Dérivée de ln u", "u′ / u (avec u > 0)"], ["ln(a^n)", "n·ln a"], ["Limite de ln x / x en +∞", "0"]],
  auto: [[R`$\ln e^4$ ?`, R`$4$`], [R`$\ln1$ ?`, R`$0$`], [R`$e^{\ln7}$ ?`, R`$7$`], [R`$\ln4-\ln2$ ?`, R`$\ln2$`]]
});

chain("term-logarithm", [
  ["I", "syn", "Étude complète de x ln x − x", R`Étudier $f(x)=x\ln x-x$ sur $]0,+\infty[$ : dérivée, variations, minimum et limites aux bornes.`, "Dérivez le produit x ln x.", "Utilisez x ln x → 0 en 0.", [
    R`**Dérivée.** $f'(x)=\ln x+1-1=\ln x$.`,
    R`**Variations.** $f'<0$ sur $]0,1[$ et $f'>0$ sur $]1,+\infty[$ : $f$ décroît puis croît.`,
    R`**Minimum.** $f(1)=-1$.`,
    R`**Limites.** En $0^+$, $x\ln x\to0$ donc $f\to0$. En $+\infty$, $f(x)=x(\ln x-1)\to+\infty$.`]],
  ["F", "app", "Simplifier une somme", R`Écrire $\ln8+\ln\dfrac12$ en fonction de $\ln2$.`, "8 = 2³.", "ln(1/2) = −ln 2.", [R`$\ln8=3\ln2$ et $\ln\tfrac12=-\ln2$.`, R`La somme vaut $2\ln2$.`]],
  ["F", "app", "Équation avec ln", R`Résoudre $\ln x=3$.`, "Appliquez l'exponentielle.", "x doit être positif.", [R`$x=e^{3}$.`, R`$S=\{e^3\}$.`]],
  ["F", "app", "Équation avec exp", R`Résoudre $e^{2x}=5$.`, "Appliquez ln.", "Divisez par 2.", [R`$2x=\ln5$.`, R`$x=\dfrac{\ln5}{2}$.`]],
  ["F", "comp", "Domaine de définition", R`Sur quel ensemble la fonction $x\mapsto\ln(4-2x)$ est-elle définie ?`, "L'argument doit être strictement positif.", "Attention au sens de l'inégalité.", [R`$4-2x>0$ équivaut à $x<2$.`, R`Le domaine est $]-\infty,2[$.`]],
  ["F", "app", "Dériver ln u", R`Dériver $f(x)=\ln(x^2+1)$.`, "u = x² + 1.", "(ln u)' = u'/u.", [R`$u'=2x$ et $u>0$.`, R`$f'(x)=\dfrac{2x}{x^2+1}$.`]],
  ["F", "piege", "Inéquation et domaine", R`Résoudre $\ln(x-1)\le0$.`, "Commencez par le domaine.", "ln u ≤ 0 équivaut à 0 < u ≤ 1.", [R`Il faut $x>1$.`, R`$x-1\le1$ donne $x\le2$ : $S=]1,2]$.`], R`Oublier $x>1$ donnerait des valeurs interdites.`],
  ["F", "app", "Puissances et racine", R`Calculer $\ln\left(e^3\sqrt e\right)$.`, "√e = e^{1/2}.", "ln(e^a) = a.", [R`$e^3\sqrt e=e^{7/2}$.`, R`Le résultat est $\dfrac72$.`]],
  ["I", "piege", "Solution à rejeter", R`Résoudre $\ln x+\ln(x-3)=\ln4$.`, "Conditions : x > 3.", "Résolvez x(x−3) = 4.", [R`Domaine : $x>3$. L'équation devient $x(x-3)=4$.`, R`$x^2-3x-4=0$ donne $4$ ou $-1$.`, R`Seul $4$ est dans le domaine : $S=\{4\}$.`]],
  ["I", "meth", "Changement d'inconnue", R`Résoudre $(\ln x)^2-3\ln x+2=0$.`, "Posez X = ln x.", "Résolvez le trinôme en X.", [R`$X^2-3X+2=0$ donne $X=1$ ou $X=2$.`, R`$S=\{e,\,e^2\}$.`]],
  ["I", "meth", "Équation en e^x", R`Résoudre $e^{2x}-5e^{x}+6=0$.`, "Posez X = e^x > 0.", "Deux racines positives.", [R`$X^2-5X+6=0$ donne $X=2$ ou $X=3$.`, R`$S=\{\ln2,\,\ln3\}$.`]],
  ["I", "syn", "Seuil d'une suite géométrique", R`Déterminer le plus petit entier $n$ tel que $0{,}8^n<0{,}01$.`, "Appliquez ln.", "ln 0,8 est négatif.", [R`$n\ln0{,}8<\ln0{,}01$.`, R`En divisant par un nombre négatif : $n>\dfrac{\ln0{,}01}{\ln0{,}8}\approx20{,}6$.`, R`Le plus petit entier est $21$.`]],
  ["I", "syn", "Temps de doublement", R`Un capital augmente de $3\%$ par an. Au bout de combien d'années aura-t-il au moins doublé ?`, "Résolvez 1,03^n ≥ 2.", "Utilisez ln.", [R`$n\ge\dfrac{\ln2}{\ln1{,}03}\approx23{,}45$.`, R`Il faut $24$ ans.`]],
  ["I", "syn", "Maximum de ln x / x", R`Étudier les variations de $g(x)=\dfrac{\ln x}{x}$ et donner son maximum.`, "Dérivée d'un quotient.", "Le signe est celui de 1 − ln x.", [R`$g'(x)=\dfrac{1-\ln x}{x^2}$.`, R`$g$ croît sur $]0,e]$ puis décroît : maximum $g(e)=\dfrac1e$.`]],
  ["I", "dem", "Inégalité fondamentale", R`Démontrer que pour tout $x>0$ : $\ln x\le x-1$.`, "Étudiez h(x) = ln x − x + 1.", "Cherchez son maximum.", [R`$h'(x)=\dfrac{1-x}{x}$ : $h$ croît sur $]0,1]$ et décroît ensuite.`, R`Son maximum est $h(1)=0$, donc $h\le0$.`]],
  ["I", "piege", "ln(x²) et 2 ln x", R`Les fonctions $x\mapsto\ln(x^2)$ et $x\mapsto2\ln x$ sont-elles égales ?`, "Comparez les domaines.", "Que vaut ln(x²) pour x négatif ?", [R`$\ln(x^2)$ est définie pour $x\neq0$, tandis que $2\ln x$ exige $x>0$.`, R`Elles ne sont pas égales ; sur $\mathbb R^*$, on a $\ln(x^2)=2\ln|x|$.`]],
  ["A", "syn", "Asymptote oblique", R`Soit $f(x)=\ln(1+e^{x})$. Montrer que la droite $y=x$ est asymptote en $+\infty$ et préciser la position de la courbe.`, "Factorisez e^x dans le logarithme.", "Étudiez f(x) − x.", [R`$f(x)=\ln\big(e^x(1+e^{-x})\big)=x+\ln(1+e^{-x})$.`, R`$f(x)-x\to0$ et reste strictement positif : la courbe est au-dessus de son asymptote.`]],
  ["A", "dem", "Concavité du logarithme", R`Démontrer que pour $a,b>0$ : $\dfrac{\ln a+\ln b}{2}\le\ln\dfrac{a+b}{2}$.`, "Comparez √(ab) et (a+b)/2.", "(√a − √b)² ≥ 0.", [R`$(\sqrt a-\sqrt b)^2\ge0$ donne $\sqrt{ab}\le\dfrac{a+b}{2}$.`, R`En appliquant $\ln$, croissante : $\dfrac12\ln(ab)\le\ln\dfrac{a+b}2$.`]],
  ["A", "syn", "La limite définissant e", R`Déterminer la limite de $u_n=\left(1+\dfrac1n\right)^n$.`, "Passez au logarithme.", "Utilisez ln(1+h)/h → 1.", [R`$\ln u_n=n\ln\left(1+\dfrac1n\right)=\dfrac{\ln(1+h)}{h}$ avec $h=1/n$.`, R`Quand $h\to0$, ce quotient tend vers $1$.`, R`Par continuité de l'exponentielle, $u_n\to e$.`]],
  ["A", "syn", "Existence d'une solution unique", R`Montrer que l'équation $\ln x=-x$ admet une unique solution et l'encadrer entre $0{,}5$ et $1$.`, "Étudiez g(x) = ln x + x.", "Théorème des valeurs intermédiaires.", [R`$g$ est continue et strictement croissante sur $]0,+\infty[$.`, R`$g(0{,}5)<0$ et $g(1)=1>0$.`, R`Par le théorème des valeurs intermédiaires et la stricte monotonie, il y a une unique solution $\alpha\in]0{,}5;1[$.`]],
  ["A", "syn", "Étude de ln x / x²", R`Déterminer le maximum de $x\mapsto\dfrac{\ln x}{x^2}$ sur $]0,+\infty[$.`, "Dérivez le quotient.", "Le numérateur est x(1 − 2 ln x).", [R`La dérivée vaut $\dfrac{1-2\ln x}{x^3}$.`, R`Elle s'annule en $\sqrt e$ en passant du positif au négatif.`, R`Le maximum vaut $\dfrac{1}{2e}$.`]]
]);

/* ───────── Terminale : primitives et intégrales ───────── */
course({
  id: "term-integrals", title: "Primitives et intégrales", category: "Analyse", level: "Terminale",
  summary: "Primitives usuelles, intégrale d'une fonction continue, aire, valeur moyenne et intégration par parties.", needs: ["term-functions"],
  defs: [["Primitive", R`$F$ est une primitive de $f$ sur $I$ si $F'=f$ sur $I$.`], ["Intégrale", R`Pour $f$ continue et $F$ une primitive : $\int_a^bf(x)\,dx=F(b)-F(a)$.`], ["Valeur moyenne", R`$\dfrac1{b-a}\int_a^bf(x)\,dx$ pour $a<b$.`]],
  props: [R`Linéarité : $\int(\lambda f+g)=\lambda\int f+\int g$.`, R`Relation de Chasles : $\int_a^c=\int_a^b+\int_b^c$.`, R`Si $f\ge0$ et $a\le b$, alors $\int_a^bf\ge0$.`],
  theorems: [
    ["Théorème fondamental", R`Si $f$ est continue sur $I$ et $a\in I$, la fonction $x\mapsto\int_a^xf(t)\,dt$ est la primitive de $f$ qui s'annule en $a$.`, [["Cas croissant positif", R`On démontre le cas où $f$ est positive et croissante : pour $h>0$, $hf(x)\le F(x+h)-F(x)\le hf(x+h)$.`], ["Limite", R`En divisant par $h$ et en faisant tendre $h$ vers $0$, la continuité donne $F'(x)=f(x)$ ; le cas $h<0$ est analogue.`]]],
    ["Intégration par parties", R`Si $u,v$ ont des dérivées continues : $\int_a^bu\,v'=[uv]_a^b-\int_a^bu'v$.`, [["Produit", R`$(uv)'=u'v+uv'$.`], ["Intégration", R`On intègre entre $a$ et $b$ puis on isole $\int uv'$.`]]]
  ],
  sections: [
    ["Primitives", R`Chercher une primitive, c'est dériver à l'envers. Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante, et une condition en un point la détermine. On vérifie toujours en dérivant.`],
    ["Formes à reconnaître", R`Les formes $u'e^u$, $u'/u$, $u'u^n$ et $u'/\sqrt u$ se primitivent directement. Avant d'envisager une intégration par parties, on examine si l'une d'elles apparaît à une constante multiplicative près.`],
    ["Intégrale et aire", R`Pour une fonction positive, l'intégrale est l'aire sous la courbe. Lorsque la fonction change de signe, l'intégrale compte négativement les parties sous l'axe : pour une aire géométrique, il faut découper selon le signe.`],
    ["Intégration par parties", R`On choisit $u$ de façon que $u'$ soit plus simple, et $v'$ facile à primitiver. Pour $\int x e^x$, on dérive $x$ ; pour $\int\ln x$, on écrit $v'=1$.`],
    ["Suites d'intégrales", R`Une intégrale dépendant d'un entier se manipule par encadrement ou par relation de récurrence. La positivité et la croissance de l'intégrale donnent des limites sans calculer chaque terme.`]
  ],
  methods: [R`Écrire la primitive entre crochets, puis remplacer par les bornes dans l'ordre : borne haute moins borne basse.`, R`Pour une aire entre deux courbes, étudier le signe de la différence puis intégrer.`],
  errors: [R`Oublier le facteur correctif dans une forme composée.`, R`Confondre intégrale et aire quand la fonction change de signe.`],
  counter: [R`$\int_{-1}^{1}x\,dx=0$ alors que l'aire comprise entre la courbe et l'axe vaut $1$.`],
  example: R`$\int_0^1 2x e^{x^2}dx=\left[e^{x^2}\right]_0^1=e-1$.`,
  cards: [["Primitive de u′e^u", "e^u"], ["Primitive de u′/u (u > 0)", "ln u"], ["Valeur moyenne", "(1/(b−a))·∫ f"]],
  auto: [[R`Primitive de $x^2$ ?`, R`$x^3/3$`], [R`$\int_0^1 3x^2dx$ ?`, R`$1$`], [R`Primitive de $e^{3x}$ ?`, R`$e^{3x}/3$`], [R`$\int_2^2 f$ ?`, R`$0$`]]
});

chain("term-integrals", [
  ["I", "syn", "Intégration par parties pas à pas", R`Calculer $I=\int_0^1xe^{x}\,dx$.`, "Quelle fonction devient plus simple en dérivant ?", "u = x, v' = e^x.", [
    R`**Choix.** $u=x$, $v'=e^x$, donc $u'=1$ et $v=e^x$.`,
    R`**Formule.** $I=[xe^x]_0^1-\int_0^1e^x\,dx$.`,
    R`**Calcul.** $I=e-(e-1)=1$.`]],
  ["F", "app", "Primitive d'un polynôme", R`Donner les primitives de $3x^2-4x+5$.`, "Augmentez l'exposant.", "N'oubliez pas la constante.", [R`Terme à terme : $x^3$, $-2x^2$, $5x$.`, R`$F(x)=x^3-2x^2+5x+C$.`]],
  ["F", "app", "Primitives usuelles", R`Donner une primitive de $\dfrac1x+e^{2x}$ sur $]0,+\infty[$.`, "Primitive de 1/x.", "Pensez au facteur 1/2.", [R`Une primitive de $1/x$ est $\ln x$, de $e^{2x}$ est $e^{2x}/2$.`, R`$F(x)=\ln x+\dfrac{e^{2x}}2$.`]],
  ["F", "app", "Une intégrale simple", R`Calculer $\int_1^32x\,dx$.`, "Primitive x².", "F(3) − F(1).", [R`$[x^2]_1^3$.`, R`$9-1=8$.`]],
  ["F", "app", "Exponentielle", R`Calculer $\int_0^{\ln2}e^{x}\,dx$.`, "La primitive est e^x.", "e^{ln 2} = 2.", [R`$[e^x]_0^{\ln2}=2-1$.`, R`L'intégrale vaut $1$.`]],
  ["F", "app", "Logarithme comme aire", R`Calculer $\int_1^{e}\dfrac{dx}{x}$.`, "Primitive ln x.", "ln e = 1.", [R`$[\ln x]_1^e=\ln e-\ln1$.`, R`L'intégrale vaut $1$.`]],
  ["F", "comp", "Primitive avec condition", R`Déterminer la primitive $F$ de $x\mapsto2x$ telle que $F(1)=5$.`, "F(x) = x² + C.", "Utilisez la condition.", [R`$F(x)=x^2+C$ et $1+C=5$.`, R`$F(x)=x^2+4$.`]],
  ["F", "app", "Sinus", R`Calculer $\int_0^{\pi}\sin x\,dx$.`, "Primitive −cos x.", "cos π = −1.", [R`$[-\cos x]_0^\pi=1+1$.`, R`L'intégrale vaut $2$.`]],
  ["I", "meth", "Forme u'/u", R`Calculer $\int_0^1\dfrac{2x}{x^2+1}\,dx$.`, "Le numérateur est la dérivée du dénominateur.", "Primitive ln u.", [R`$[\ln(x^2+1)]_0^1$.`, R`L'intégrale vaut $\ln2$.`]],
  ["I", "meth", "Forme u'/u²", R`Calculer $\int_0^1\dfrac{x}{(x^2+1)^2}\,dx$.`, "Une primitive de u'/u² est −1/u.", "Ajustez le facteur 1/2.", [R`Une primitive est $-\dfrac1{2(x^2+1)}$.`, R`$-\dfrac14+\dfrac12=\dfrac14$.`]],
  ["I", "app", "Aire sous une parabole", R`Calculer l'aire sous la courbe de $x\mapsto x^2+1$ entre $0$ et $2$.`, "La fonction est positive.", "Primitive x³/3 + x.", [R`$\left[\dfrac{x^3}3+x\right]_0^2$.`, R`Aire $=\dfrac{14}{3}$ unités d'aire.`]],
  ["I", "app", "Valeur moyenne", R`Calculer la valeur moyenne de $x\mapsto x^2$ sur $[0,3]$.`, "Divisez par la longueur.", "∫ x² = 9.", [R`$\int_0^3x^2dx=9$.`, R`Valeur moyenne : $\dfrac93=3$.`]],
  ["I", "meth", "Primitiver ln par parties", R`Calculer $\int_1^e\ln x\,dx$.`, "Posez v' = 1.", "u = ln x.", [R`$[x\ln x]_1^e-\int_1^e1\,dx$.`, R`$e-(e-1)=1$.`]],
  ["I", "app", "Aire entre deux courbes", R`Calculer l'aire comprise entre les courbes de $y=x$ et $y=x^2$ sur $[0,1]$.`, "Quelle courbe est au-dessus ?", "Intégrez la différence.", [R`Sur $[0,1]$, $x\ge x^2$.`, R`$\int_0^1(x-x^2)\,dx=\dfrac12-\dfrac13=\dfrac16$.`]],
  ["I", "piege", "Intégrale nulle, aire non nulle", R`Calculer $\int_{-1}^{1}x^3\,dx$, puis l'aire entre la courbe de $x^3$ et l'axe sur $[-1,1]$.`, "La fonction est impaire.", "Découpez selon le signe.", [R`$\left[\dfrac{x^4}4\right]_{-1}^1=0$.`, R`L'aire est $2\int_0^1x^3dx=\dfrac12$.`]],
  ["I", "meth", "Parties avec un sinus", R`Calculer $\int_0^{\pi}x\sin x\,dx$.`, "u = x, v' = sin x.", "v = −cos x.", [R`$[-x\cos x]_0^\pi+\int_0^\pi\cos x\,dx$.`, R`$\pi+0=\pi$.`]],
  ["A", "dem", "Limite par encadrement", R`Soit $I_n=\int_0^1\dfrac{x^n}{1+x}\,dx$. Montrer que $I_n\to0$.`, "Majorez 1/(1+x) par 1.", "Intégrez x^n.", [R`$0\le\dfrac{x^n}{1+x}\le x^n$ sur $[0,1]$.`, R`$0\le I_n\le\dfrac1{n+1}$, donc par encadrement $I_n\to0$.`]],
  ["A", "syn", "Relation de récurrence", R`Avec $I_n=\int_0^1\dfrac{x^n}{1+x}\,dx$, montrer que $I_n+I_{n+1}=\dfrac1{n+1}$, puis calculer $I_0$ et $I_1$.`, "Additionnez sous l'intégrale.", "I_0 = ln 2.", [R`$I_n+I_{n+1}=\int_0^1\dfrac{x^n(1+x)}{1+x}dx=\dfrac1{n+1}$.`, R`$I_0=\ln2$.`, R`$I_1=1-\ln2$.`]],
  ["A", "meth", "Double intégration par parties", R`Calculer $\int_0^1x^2e^{x}\,dx$.`, "Dérivez x² deux fois.", "Réutilisez ∫ x e^x = 1.", [R`$[x^2e^x]_0^1-2\int_0^1xe^x\,dx$.`, R`$\int_0^1xe^x=1$, donc le résultat est $e-2$.`]],
  ["A", "comp", "Fonction définie par une intégrale", R`Soit $F(x)=\int_0^xe^{-t^2}\,dt$. Donner $F'$, le sens de variation et la parité de $F$.`, "Théorème fondamental.", "L'intégrande est paire.", [R`$F'(x)=e^{-x^2}>0$ : $F$ est strictement croissante.`, R`$F(0)=0$ et la fonction $x\mapsto F(x)+F(-x)$ a pour dérivée $e^{-x^2}-e^{-x^2}=0$.`, R`Donc $F(-x)=-F(x)$ : $F$ est impaire.`]],
  ["A", "syn", "Aire entre exponentielle et droite", R`Calculer l'aire entre les courbes de $y=e^x$ et $y=x+1$ sur $[0,1]$.`, "e^x ≥ x + 1.", "Intégrez la différence.", [R`Pour tout réel $x$, $e^x\ge x+1$.`, R`$\int_0^1(e^x-x-1)\,dx=(e-1)-\dfrac12-1=e-\dfrac52$.`]]
]);

/* ───────── Terminale : équations différentielles ───────── */
course({
  id: "term-differential", title: "Équations différentielles en Terminale", category: "Analyse", level: "Terminale",
  summary: "Les équations y' = f, y' = ay et y' = ay + b, et leur usage en modélisation.", needs: ["term-integrals"],
  defs: [["Solution", R`Une fonction dérivable sur un intervalle qui vérifie l'égalité en tout point.`], ["Solution particulière constante", R`Pour $y'=ay+b$ avec $a\neq0$, la fonction constante $-b/a$.`]],
  props: [R`Les solutions de $y'=f$ sont les primitives de $f$.`, R`Les solutions de $y'=ay$ sont $x\mapsto Ce^{ax}$.`, R`Les solutions de $y'=ay+b$ sont $x\mapsto Ce^{ax}-b/a$.`],
  theorems: [["Solutions de y' = ay + b", R`Pour $a\neq0$, les solutions sont $y(x)=Ce^{ax}-\dfrac ba$.`, [["Écart à la constante", R`Posons $z=y+b/a$. Alors $z'=y'=ay+b=az$.`], ["Conclusion", R`Les solutions de $z'=az$ sont $Ce^{ax}$, d'où la formule.`]]]],
  sections: [
    ["Ce qu'est une équation différentielle", R`L'inconnue est une fonction. Vérifier qu'une fonction proposée est solution consiste à la dériver et à comparer les deux membres sur tout l'intervalle, pas seulement en un point.`],
    ["L'équation y' = ay", R`La vitesse de variation est proportionnelle à la quantité. Selon le signe de $a$, on observe une croissance ou une décroissance exponentielle. Une condition initiale fixe la constante.`],
    ["L'équation y' = ay + b", R`On cherche l'équilibre, solution constante, puis on ajoute les solutions de l'équation sans second membre. Quand $a<0$, toutes les solutions tendent vers l'équilibre.`]
  ],
  methods: [R`Trouver la constante d'équilibre, écrire la solution générale, puis utiliser la condition initiale.`],
  errors: [R`Écrire $Ce^{ax}+b/a$ avec le mauvais signe.`, R`Appliquer la condition initiale avant d'ajouter la solution constante.`],
  counter: [R`La somme de deux solutions de $y'=y+1$ n'est pas solution : $-1+(-1)=-2$ ne vérifie pas l'équation.`],
  example: R`$y'=2y-6$ : équilibre $3$, solutions $Ce^{2x}+3$.`
});

chain("term-differential", [
  ["I", "syn", "Résoudre avec condition initiale", R`Résoudre $y'=-2y+8$ avec $y(0)=1$ et donner la limite en $+\infty$.`, "Cherchez la solution constante.", "Puis Ce^{−2x}.", [R`La constante $4$ est solution.`, R`$y=Ce^{-2x}+4$ et $y(0)=1$ donne $C=-3$.`, R`$y=4-3e^{-2x}$, qui tend vers $4$.`]],
  ["F", "app", "y' = ay", R`Résoudre $y'=5y$ avec $y(0)=2$.`, "Ce^{5x}.", "C = y(0).", [R`$y=Ce^{5x}$.`, R`$y=2e^{5x}$.`]],
  ["F", "comp", "Vérifier une solution", R`La fonction $x\mapsto e^{3x}+1$ est-elle solution de $y'=3y-3$ ?`, "Calculez les deux membres.", "Comparez.", [R`$y'=3e^{3x}$ et $3y-3=3e^{3x}$.`, R`Oui, elle est solution.`]],
  ["F", "app", "Solutions générales", R`Résoudre $y'=y+3$.`, "Équilibre −3.", "Ajoutez Ce^x.", [R`La constante $-3$ est solution.`, R`$y=Ce^{x}-3$.`]],
  ["I", "syn", "Charge d'un condensateur", R`La tension vérifie $u'=-0{,}5u+6$ avec $u(0)=0$. Exprimer $u(t)$ et la valeur limite.`, "Équilibre 12.", "u(0) = 0.", [R`$u=Ce^{-0{,}5t}+12$.`, R`$C=-12$ : $u(t)=12\big(1-e^{-0{,}5t}\big)$, de limite $12$.`]],
  ["A", "syn", "Demi-vie", R`Une quantité vérifie $N'=-kN$ et est divisée par deux au bout de $8$ jours. Déterminer $k$.`, "N(t) = N0 e^{−kt}.", "N(8) = N0/2.", [R`$e^{-8k}=\tfrac12$.`, R`$k=\dfrac{\ln2}{8}$.`]]
]);

/* ───────── Terminale : dénombrement ───────── */
course({
  id: "term-counting", title: "Combinatoire et dénombrement", category: "Algèbre", level: "Terminale",
  summary: "Principes additif et multiplicatif, listes, arrangements, permutations, combinaisons et binôme.",
  defs: [["k-uplet", R`Une liste ordonnée de $k$ éléments, avec répétition possible.`], ["Factorielle", R`$n!=1\times2\times\dots\times n$ et $0!=1$.`], ["Combinaison", R`Une partie à $k$ éléments d'un ensemble à $n$ éléments ; leur nombre est $\dbinom nk=\dfrac{n!}{k!(n-k)!}$.`]],
  props: [R`Il y a $n^k$ listes de $k$ éléments parmi $n$.`, R`Il y a $n!$ permutations de $n$ éléments.`, R`$\dbinom nk=\dbinom n{n-k}$ et un ensemble à $n$ éléments a $2^n$ parties.`],
  theorems: [["Relation de Pascal", R`Pour $1\le k\le n-1$ : $\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}{k}$.`, [["Élément distingué", R`Fixons un élément $a$. Les parties à $k$ éléments contiennent $a$ ou ne le contiennent pas.`], ["Comptage", R`Dans le premier cas, on choisit $k-1$ autres éléments parmi $n-1$ ; dans le second, $k$ éléments parmi $n-1$.`]]]],
  sections: [
    ["Additionner ou multiplier", R`On additionne quand les cas s'excluent, on multiplie quand les choix se succèdent. Avant tout calcul, on précise si l'ordre compte et si un élément peut être choisi plusieurs fois : ces deux questions déterminent la formule.`],
    ["Listes et arrangements", R`Avec répétition, chaque position offre $n$ choix. Sans répétition, les choix diminuent d'une unité à chaque position, ce qui donne $n(n-1)\cdots(n-k+1)$.`],
    ["Combinaisons et binôme", R`Quand l'ordre ne compte pas, on divise par le nombre de façons d'ordonner. Les mêmes coefficients apparaissent dans la formule du binôme $(a+b)^n=\sum\binom nka^kb^{n-k}$.`]
  ],
  methods: [R`Se demander : l'ordre compte-t-il ? les répétitions sont-elles possibles ?`, R`Pour « au moins un », compter le contraire.`],
  errors: [R`Compter plusieurs fois la même situation.`, R`Utiliser des combinaisons quand l'ordre compte.`],
  counter: [R`Choisir un président puis un trésorier parmi $3$ personnes donne $6$ possibilités, et non $\binom32=3$.`],
  example: R`Nombre de mains de $2$ cartes dans un jeu de $32$ : $\binom{32}2=496$.`
});

chain("term-counting", [
  ["I", "syn", "Au moins un", R`Un code comporte $4$ chiffres de $0$ à $9$. Combien de codes contiennent au moins un $7$ ?`, "Comptez les codes sans 7.", "Soustrayez du total.", [R`Total : $10^4=10000$.`, R`Sans $7$ : $9^4=6561$.`, R`Avec au moins un $7$ : $3439$.`]],
  ["F", "app", "Principe multiplicatif", R`Un menu propose $3$ entrées, $4$ plats et $2$ desserts. Combien de menus complets ?`, "Choix successifs.", "Multipliez.", [R`$3\times4\times2$.`, R`$24$ menus.`]],
  ["F", "app", "Permutations", R`De combien de façons peut-on ranger $5$ livres distincts sur une étagère ?`, "L'ordre compte.", "Factorielle.", [R`$5!=5\times4\times3\times2\times1$.`, R`$120$ façons.`]],
  ["F", "app", "Combinaisons", R`Combien de binômes peut-on former dans un groupe de $10$ élèves ?`, "L'ordre ne compte pas.", "10 parmi 2.", [R`$\binom{10}2=\dfrac{10\times9}2$.`, R`$45$ binômes.`]],
  ["I", "meth", "Avec ou sans ordre", R`Parmi $8$ coureurs, combien de podiums possibles ? Combien de groupes de $3$ qualifiés ?`, "Dans un podium, l'ordre compte.", "Comparez les deux.", [R`Podiums : $8\times7\times6=336$.`, R`Groupes : $\binom83=56=336/3!$.`]],
  ["A", "dem", "Nombre de parties", R`Démontrer que $\sum_{k=0}^{n}\dbinom nk=2^n$.`, "Appliquez le binôme.", "a = b = 1.", [R`$(1+1)^n=\sum_{k=0}^n\binom nk1^k1^{n-k}$.`, R`La somme vaut $2^n$ : c'est le nombre total de parties.`]]
]);

/* ───────── Terminale : limites et continuité ───────── */
course({
  id: "term-limits", title: "Limites et continuité en Terminale", category: "Analyse", level: "Terminale",
  summary: "Limites de fonctions, formes indéterminées, asymptotes, continuité et théorème des valeurs intermédiaires.", needs: ["term-functions"],
  defs: [["Asymptote horizontale", R`Si $f(x)\to\ell$ en $\pm\infty$, la droite $y=\ell$ est asymptote à la courbe.`], ["Asymptote verticale", R`Si $|f(x)|\to+\infty$ quand $x\to a$, la droite $x=a$ est asymptote.`], ["Continuité", R`$f$ est continue en $a$ si $f(x)\to f(a)$ quand $x\to a$.`]],
  props: [R`Les formes $\infty-\infty$, $0\times\infty$, $\infty/\infty$ et $0/0$ sont indéterminées.`, R`En $+\infty$, $e^x/x^n\to+\infty$.`, R`Toute fonction dérivable est continue.`],
  theorems: [["Valeurs intermédiaires (cas strictement monotone)", R`Si $f$ est continue et strictement monotone sur $[a,b]$, tout réel $k$ entre $f(a)$ et $f(b)$ a un unique antécédent.`, [["Existence", R`La continuité assure que $f$ prend toutes les valeurs entre $f(a)$ et $f(b)$ (théorème admis).`], ["Unicité", R`La stricte monotonie interdit à deux points distincts d'avoir la même image.`]]]],
  sections: [
    ["Calculer une limite", R`On applique les opérations sur les limites. En cas de forme indéterminée, on transforme l'écriture : factorisation par le terme dominant, quantité conjuguée ou croissances comparées. On ne conclut jamais directement à partir d'une forme indéterminée.`],
    ["Comparer et encadrer", R`Une minoration par une fonction tendant vers $+\infty$ suffit à conclure. Le théorème des gendarmes traite les fonctions qui oscillent entre deux fonctions de même limite.`],
    ["Continuité et équations", R`Pour montrer qu'une équation $f(x)=k$ a une unique solution, on vérifie continuité, stricte monotonie et encadrement de $k$ par les valeurs aux bornes. On localise ensuite la solution par balayage ou dichotomie.`]
  ],
  methods: [R`Fraction rationnelle à l'infini : factoriser numérateur et dénominateur par le terme de plus haut degré.`],
  errors: [R`Écrire $\infty-\infty=0$.`, R`Utiliser le théorème des valeurs intermédiaires sans citer la continuité.`],
  counter: [R`La fonction qui vaut $0$ avant $0$ et $1$ ensuite ne prend jamais la valeur $0{,}5$ : sans continuité, pas de valeurs intermédiaires.`],
  example: R`$\dfrac{2x^2+1}{x^2-3}=\dfrac{2+1/x^2}{1-3/x^2}\to2$ en $+\infty$.`
});

chain("term-limits", [
  ["I", "syn", "Solution unique d'une équation", R`Montrer que $x^3+x-1=0$ admet une unique solution réelle, située entre $0$ et $1$.`, "Étudiez f(x) = x³ + x − 1.", "Continuité, monotonie, valeurs aux bornes.", [R`$f$ est continue et $f'(x)=3x^2+1>0$ : strictement croissante sur $\mathbb R$.`, R`$f(0)=-1<0<f(1)=1$.`, R`Il existe une unique solution, dans $]0,1[$.`]],
  ["F", "app", "Quotient à l'infini", R`Calculer la limite en $+\infty$ de $\dfrac{3x-1}{x+2}$.`, "Factorisez par x.", "Les quotients 1/x tendent vers 0.", [R`$\dfrac{3-1/x}{1+2/x}$.`, R`La limite vaut $3$.`]],
  ["F", "app", "Forme infini moins infini", R`Calculer la limite en $+\infty$ de $x^2-5x$.`, "Factorisez par x².", "Étudiez le facteur restant.", [R`$x^2\left(1-\dfrac5x\right)$.`, R`La limite est $+\infty$.`]],
  ["F", "comp", "Asymptote verticale", R`Étudier la limite de $\dfrac1{x-2}$ à droite de $2$ et interpréter.`, "Le dénominateur tend vers 0⁺.", "1/0⁺.", [R`Pour $x>2$, $x-2\to0^+$, donc le quotient tend vers $+\infty$.`, R`La droite $x=2$ est asymptote verticale.`]],
  ["I", "meth", "Quantité conjuguée", R`Calculer la limite en $+\infty$ de $\sqrt{x^2+x}-x$.`, "Multipliez par la quantité conjuguée.", "Factorisez par x.", [R`L'expression vaut $\dfrac{x}{\sqrt{x^2+x}+x}$.`, R`$=\dfrac1{\sqrt{1+1/x}+1}\to\dfrac12$.`]],
  ["A", "syn", "Gendarmes", R`Calculer la limite en $+\infty$ de $\dfrac{x+\sin x}{x}$.`, "Le sinus est borné.", "Encadrez sin x / x.", [R`$\dfrac{x+\sin x}x=1+\dfrac{\sin x}x$ et $\left|\dfrac{\sin x}x\right|\le\dfrac1x$.`, R`Par encadrement, la limite vaut $1$.`]]
]);

/* ───────── Première : chaîne sur le second degré ───────── */
chain("pre-quadratic", [
  ["I", "syn", "Étude complète d'un trinôme", R`Soit $f(x)=2x^2-8x+6$. Donner la forme canonique, les racines, la forme factorisée, le signe et les variations.`, "Factorisez par 2.", "Le sommet donne les variations.", [R`**Forme canonique.** $f(x)=2(x-2)^2-2$.`, R`**Racines.** $(x-2)^2=1$ donne $x=1$ ou $x=3$, donc $f(x)=2(x-1)(x-3)$.`, R`**Signe.** Négatif sur $]1,3[$, positif à l'extérieur.`, R`**Variations.** Décroissante sur $]-\infty,2]$, croissante ensuite, minimum $-2$.`]],
  ["F", "app", "Discriminant et racines", R`Résoudre $x^2-5x+4=0$.`, "Calculez Δ.", "Deux racines.", [R`$\Delta=25-16=9$.`, R`$S=\{1,4\}$.`]],
  ["F", "app", "Compléter le carré", R`Écrire $x^2+6x+5$ sous forme canonique.`, "(x+3)² contient 6x.", "Corrigez la constante.", [R`$x^2+6x=(x+3)^2-9$.`, R`$x^2+6x+5=(x+3)^2-4$.`]],
  ["F", "piege", "Ne pas diviser par x", R`Résoudre $x^2=7x$.`, "Tout dans un membre.", "Factorisez.", [R`$x^2-7x=0$ équivaut à $x(x-7)=0$.`, R`$S=\{0,7\}$.`], R`Diviser par $x$ ferait perdre la solution $0$.`],
  ["F", "app", "Racine double", R`Résoudre $x^2-6x+9=0$.`, "Identité remarquable.", "Δ = 0.", [R`$(x-3)^2=0$.`, R`$S=\{3\}$.`]],
  ["F", "comp", "Aucune racine", R`Résoudre $x^2+x+1=0$.`, "Calculez Δ.", "Signe de Δ.", [R`$\Delta=1-4=-3<0$.`, R`Il n'y a pas de solution réelle.`]],
  ["F", "meth", "Factoriser", R`Factoriser $3x^2-3x-6$.`, "Mettez 3 en facteur.", "Cherchez les racines.", [R`$3(x^2-x-2)$.`, R`$3(x-2)(x+1)$.`]],
  ["F", "app", "Sommet d'une parabole", R`Donner le sommet de la parabole $y=-x^2+4x+1$.`, "α = −b/(2a).", "β = f(α).", [R`$\alpha=2$.`, R`$\beta=5$ : le sommet est $(2,5)$, un maximum.`]],
  ["I", "app", "Inéquation", R`Résoudre $x^2-x-6<0$.`, "Cherchez les racines.", "Signe de a entre les racines.", [R`Racines $-2$ et $3$.`, R`Le trinôme est négatif entre elles : $S=]-2,3[$.`]],
  ["I", "piege", "Coefficient dominant négatif", R`Résoudre $-2x^2+5x+3\ge0$.`, "Racines puis signe de a.", "a est négatif.", [R`Racines $-\tfrac12$ et $3$.`, R`Comme $a<0$, le trinôme est positif entre les racines : $S=\left[-\tfrac12,3\right]$.`]],
  ["I", "meth", "Racine évidente", R`Résoudre $2x^2-5x+3=0$ sans calculer le discriminant.`, "Testez x = 1.", "Produit des racines = c/a.", [R`$1$ est racine.`, R`Le produit vaut $\tfrac32$ : l'autre racine est $\tfrac32$.`]],
  ["I", "meth", "Somme et produit", R`Trouver deux nombres de somme $7$ et de produit $12$.`, "Ils sont racines d'un trinôme.", "x² − Sx + P = 0.", [R`$x^2-7x+12=0$.`, R`Les deux nombres sont $3$ et $4$.`]],
  ["I", "syn", "Parabole et droite", R`Déterminer les points d'intersection de $y=x^2$ et $y=2x+3$.`, "Égalez les expressions.", "Calculez les ordonnées.", [R`$x^2-2x-3=0$ donne $x=-1$ ou $3$.`, R`Points $(-1,1)$ et $(3,9)$.`]],
  ["I", "syn", "Aire maximale", R`Un rectangle a pour périmètre $20$. Quelle est son aire maximale ?`, "Notez x un côté.", "L'autre vaut 10 − x.", [R`$A(x)=x(10-x)=-(x-5)^2+25$.`, R`L'aire maximale est $25$, pour un carré de côté $5$.`]],
  ["I", "piege", "Inéquation quotient", R`Résoudre $\dfrac{x^2-4}{x-1}\ge0$.`, "Valeur interdite 1.", "Tableau de signes.", [R`Valeurs charnières : $-2$, $1$, $2$.`, R`$S=[-2,1[\cup[2,+\infty[$.`]],
  ["I", "comp", "Retrouver un trinôme", R`Trouver le trinôme de racines $-1$ et $3$ qui vaut $6$ en $0$.`, "Forme a(x+1)(x−3).", "Utilisez f(0).", [R`$f(x)=a(x+1)(x-3)$ et $f(0)=-3a=6$.`, R`$f(x)=-2(x+1)(x-3)$.`]],
  ["A", "meth", "Équation bicarrée", R`Résoudre $x^4-13x^2+36=0$.`, "Posez X = x².", "Quatre solutions.", [R`$X^2-13X+36=0$ donne $X=4$ ou $9$.`, R`$S=\{-3,-2,2,3\}$.`]],
  ["A", "piege", "Équation avec racine carrée", R`Résoudre $x-\sqrt x-6=0$.`, "Posez X = √x ≥ 0.", "Rejetez la valeur négative.", [R`$X^2-X-6=0$ donne $X=3$ ou $-2$.`, R`$X\ge0$ impose $X=3$, soit $x=9$.`]],
  ["A", "syn", "Paramètre et racine double", R`Pour quelles valeurs de $m$ l'équation $x^2+mx+4=0$ a-t-elle une unique solution ?`, "Δ = 0.", "Deux valeurs de m.", [R`$\Delta=m^2-16$.`, R`$m=4$ ou $m=-4$.`]],
  ["A", "syn", "Tangente à une parabole", R`Pour quelle valeur de $k$ la droite $y=2x+k$ est-elle tangente à $y=x^2$ ?`, "Une seule intersection.", "Δ = 0.", [R`$x^2-2x-k=0$ doit avoir une racine double.`, R`$\Delta=4+4k=0$ : $k=-1$.`]],
  ["A", "dem", "Démontrer la formule des racines", R`Démontrer que si $\Delta>0$, les racines de $ax^2+bx+c$ sont $\dfrac{-b\pm\sqrt\Delta}{2a}$.`, "Partez de la forme canonique.", "Différence de deux carrés.", [R`$ax^2+bx+c=a\left[\left(x+\dfrac b{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$.`, R`Le crochet est nul si $x+\dfrac b{2a}=\pm\dfrac{\sqrt\Delta}{2a}$, d'où les deux racines.`]]
]);

/* ───────── Seconde : chaîne de calcul littéral ───────── */
chain("sec-calcul", [
  ["I", "syn", "Développer, factoriser, résoudre", R`Soit $A(x)=(2x+3)^2-(x-1)^2$. Développer, puis factoriser $A(x)$, et résoudre $A(x)=0$.`, "Identités remarquables.", "Différence de deux carrés.", [R`**Développement.** $A(x)=4x^2+12x+9-(x^2-2x+1)=3x^2+14x+8$.`, R`**Factorisation.** $A(x)=\big((2x+3)-(x-1)\big)\big((2x+3)+(x-1)\big)=(x+4)(3x+2)$.`, R`**Équation.** $S=\left\{-4,\,-\tfrac23\right\}$.`]],
  ["F", "app", "Distribuer", R`Développer $3(2x-5)$.`, "Multipliez chaque terme.", "Attention au signe.", [R`$3\times2x-3\times5$.`, R`$6x-15$.`]],
  ["F", "app", "Double distributivité", R`Développer et réduire $(x+4)(x-7)$.`, "Quatre produits.", "Regroupez les x.", [R`$x^2-7x+4x-28$.`, R`$x^2-3x-28$.`]],
  ["F", "app", "Facteur commun", R`Factoriser $6x^2+9x$.`, "Facteur commun 3x.", "Vérifiez en développant.", [R`$6x^2=3x\times2x$ et $9x=3x\times3$.`, R`$3x(2x+3)$.`]],
  ["F", "app", "Carré d'une différence", R`Développer $(x-5)^2$.`, "(a−b)².", "N'oubliez pas le double produit.", [R`$x^2-2\times5x+25$.`, R`$x^2-10x+25$.`]],
  ["F", "app", "Différence de carrés", R`Factoriser $x^2-49$.`, "49 = 7².", "(a−b)(a+b).", [R`$x^2-7^2$.`, R`$(x-7)(x+7)$.`]],
  ["F", "comp", "Carré parfait", R`Factoriser $x^2+10x+25$.`, "Reconnaissez a² + 2ab + b².", "b = 5.", [R`$10x=2\times5\times x$.`, R`$(x+5)^2$.`]],
  ["F", "app", "Puissances", R`Calculer $\dfrac{2^3\times2^4}{2^5}$.`, "Additionnez les exposants.", "Puis soustrayez.", [R`$2^{3+4-5}=2^2$.`, R`Le résultat est $4$.`]],
  ["I", "meth", "Facteur commun caché", R`Factoriser $(x+1)(x-2)+(x+1)(3x+5)$.`, "(x+1) est commun.", "Réduisez le crochet.", [R`$(x+1)\big((x-2)+(3x+5)\big)$.`, R`$(x+1)(4x+3)$.`]],
  ["I", "meth", "Carré moins un nombre", R`Factoriser $(2x-1)^2-16$.`, "16 = 4².", "a = 2x − 1.", [R`$(2x-1-4)(2x-1+4)$.`, R`$(2x-5)(2x+3)$.`]],
  ["I", "app", "Réduire au même dénominateur", R`Écrire $\dfrac1x-\dfrac1{x+1}$ sous forme d'une seule fraction.`, "Dénominateur x(x+1).", "Attention au signe.", [R`$\dfrac{(x+1)-x}{x(x+1)}$.`, R`$\dfrac1{x(x+1)}$.`]],
  ["I", "app", "Simplifier des racines", R`Écrire $\sqrt{50}+\sqrt{18}$ sous la forme $a\sqrt2$.`, "50 = 25×2.", "18 = 9×2.", [R`$5\sqrt2+3\sqrt2$.`, R`$8\sqrt2$.`]],
  ["I", "meth", "Quantité conjuguée", R`Écrire $\dfrac1{\sqrt3-1}$ sans racine au dénominateur.`, "Multipliez par √3 + 1.", "Le dénominateur vaut 2.", [R`$\dfrac{\sqrt3+1}{(\sqrt3-1)(\sqrt3+1)}$.`, R`$\dfrac{\sqrt3+1}2$.`]],
  ["I", "meth", "Calcul mental astucieux", R`Calculer $101\times99$ sans poser l'opération.`, "101 = 100 + 1.", "(a+b)(a−b).", [R`$(100+1)(100-1)=10000-1$.`, R`$9999$.`]],
  ["I", "piege", "Racine d'une somme", R`A-t-on $\sqrt{9+16}=\sqrt9+\sqrt{16}$ ?`, "Calculez les deux.", "Comparez.", [R`$\sqrt{25}=5$ mais $3+4=7$.`, R`Non : la racine d'une somme n'est pas la somme des racines.`]],
  ["I", "dem", "Carrés consécutifs", R`Montrer que la différence des carrés de deux entiers consécutifs est un nombre impair.`, "Notez n et n+1.", "Développez.", [R`$(n+1)^2-n^2=2n+1$.`, R`$2n+1$ est impair pour tout entier $n$.`]],
  ["A", "dem", "Quatre entiers consécutifs", R`Montrer que $n(n+1)(n+2)(n+3)+1$ est un carré parfait.`, "Groupez n(n+3) et (n+1)(n+2).", "Posez X = n² + 3n.", [R`$n(n+3)=X$ et $(n+1)(n+2)=X+2$ avec $X=n^2+3n$.`, R`$X(X+2)+1=(X+1)^2$.`, R`C'est $(n^2+3n+1)^2$.`]],
  ["A", "meth", "Somme et produit connus", R`On sait que $a+b=5$ et $ab=3$. Calculer $a^2+b^2$.`, "Développez (a+b)².", "Isolez a² + b².", [R`$(a+b)^2=a^2+2ab+b^2$.`, R`$a^2+b^2=25-6=19$.`]],
  ["A", "meth", "Factorisation en deux temps", R`Factoriser complètement $x^3-x$.`, "Facteur commun x.", "Puis une identité.", [R`$x(x^2-1)$.`, R`$x(x-1)(x+1)$.`]],
  ["A", "piege", "Simplifier une fraction", R`Simplifier $\dfrac{x^2-9}{x^2-6x+9}$ en précisant la valeur interdite.`, "Factorisez haut et bas.", "x ≠ 3.", [R`$\dfrac{(x-3)(x+3)}{(x-3)^2}$.`, R`Pour $x\neq3$ : $\dfrac{x+3}{x-3}$.`]],
  ["A", "dem", "Moyennes", R`Montrer que pour $a,b\ge0$ : $\dfrac{a+b}2\ge\sqrt{ab}$.`, "Étudiez un carré.", "(√a − √b)².", [R`$(\sqrt a-\sqrt b)^2=a+b-2\sqrt{ab}\ge0$.`, R`En divisant par $2$ : $\dfrac{a+b}2\ge\sqrt{ab}$.`]]
]);

/* ───────── Seconde : nombres ───────── */
course({
  id: "sec-numbers", title: "Nombres, intervalles et valeur absolue", category: "Algèbre", level: "Seconde",
  summary: "Les ensembles de nombres, les intervalles, la valeur absolue et les multiples et diviseurs.",
  defs: [["Ensembles de nombres", R`$\mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R$.`], ["Valeur absolue", R`$|x|=x$ si $x\ge0$ et $|x|=-x$ si $x<0$.`], ["Multiple", R`$a$ est un multiple de $b$ s'il existe un entier $k$ tel que $a=kb$.`]],
  props: [R`$|x-a|$ est la distance entre $x$ et $a$.`, R`Pour $r>0$ : $|x-a|\le r$ équivaut à $x\in[a-r,a+r]$.`, R`La somme de deux multiples de $a$ est un multiple de $a$.`],
  theorems: [["Somme de deux nombres impairs", R`La somme de deux entiers impairs est paire.`, [["Écriture", R`Notons $2k+1$ et $2m+1$ les deux entiers.`], ["Conclusion", R`Leur somme vaut $2(k+m+1)$, qui est pair.`]]]],
  sections: [
    ["Les ensembles de nombres", R`Les entiers naturels, relatifs, décimaux, rationnels et réels s'emboîtent. Un rationnel a une écriture décimale finie ou périodique ; $\sqrt2$ et $\pi$ sont irrationnels. Un arrondi n'est pas une valeur exacte.`],
    ["Intervalles", R`Un intervalle décrit tous les réels entre deux bornes. Le crochet tourné vers l'intérieur inclut la borne. L'intersection contient les nombres communs, la réunion ceux qui appartiennent à l'un au moins des intervalles.`],
    ["Valeur absolue et distance", R`La valeur absolue mesure un écart sans tenir compte du sens. Elle traduit des conditions comme « à moins de $0{,}1$ de $3$ » par un intervalle centré.`]
  ],
  methods: [R`Placer les nombres sur une droite graduée avant de décrire un intervalle.`],
  errors: [R`Écrire $|x|=x$ pour un nombre négatif.`, R`Croire qu'une valeur approchée est exacte.`],
  counter: [R`$1/3$ est rationnel mais n'est pas décimal.`],
  example: R`$|x-3|\le2$ équivaut à $x\in[1,5]$.`
});
chain("sec-numbers", [
  ["I", "syn", "Valeur absolue et intervalle", R`Résoudre $|x-4|<3$.`, "Distance à 4.", "Borne exclue.", [R`La distance de $x$ à $4$ est inférieure à $3$.`, R`$S=]1,7[$.`]],
  ["F", "comp", "Quel ensemble ?", R`À quel plus petit ensemble appartient $\dfrac{12}{4}$ ?`, "Simplifiez.", "Est-ce un entier ?", [R`$\dfrac{12}4=3$.`, R`Il appartient à $\mathbb N$.`]],
  ["F", "app", "Intersection d'intervalles", R`Déterminer $[-2,5]\cap]3,8]$.`, "Nombres communs.", "Regardez les bornes.", [R`Les nombres doivent vérifier $x>3$ et $x\le5$.`, R`$]3,5]$.`]],
  ["F", "app", "Calculer une valeur absolue", R`Calculer $|3-8|+|-2|$.`, "Calculez l'intérieur.", "La valeur absolue est positive.", [R`$|-5|+|-2|$.`, R`$7$.`]],
  ["I", "dem", "Multiples", R`Montrer que la somme de trois entiers consécutifs est un multiple de $3$.`, "Notez n, n+1, n+2.", "Factorisez.", [R`$n+(n+1)+(n+2)=3n+3$.`, R`$3(n+1)$ est un multiple de $3$.`]],
  ["A", "dem", "Parité d'un carré", R`Montrer que si $n$ est impair, alors $n^2$ est impair.`, "n = 2k+1.", "Développez.", [R`$(2k+1)^2=4k^2+4k+1$.`, R`$=2(2k^2+2k)+1$ : impair.`]]
]);

/* ───────── Première : géométrie repérée ───────── */
course({
  id: "pre-geometry", title: "Géométrie repérée : droites et cercles", category: "Algèbre", level: "Première",
  summary: "Équations cartésiennes de droites, vecteur normal, équations de cercles et projeté orthogonal.", needs: ["sec-vectors"],
  defs: [["Équation cartésienne", R`Une droite admet une équation $ax+by+c=0$ avec $(a,b)\neq(0,0)$.`], ["Vecteur normal", R`Un vecteur non nul orthogonal à la droite ; $\vec n(a,b)$ convient pour $ax+by+c=0$.`], ["Cercle", R`Le cercle de centre $(x_0,y_0)$ et de rayon $r$ a pour équation $(x-x_0)^2+(y-y_0)^2=r^2$.`]],
  props: [R`$\vec u(-b,a)$ est un vecteur directeur de la droite $ax+by+c=0$.`, R`Deux droites sont perpendiculaires si leurs vecteurs normaux sont orthogonaux.`],
  theorems: [["Droite définie par un point et un vecteur normal", R`$M(x,y)$ appartient à la droite passant par $A$ de vecteur normal $\vec n(a,b)$ si et seulement si $a(x-x_A)+b(y-y_A)=0$.`, [["Orthogonalité", R`$M$ est sur la droite exactement lorsque $\overrightarrow{AM}\perp\vec n$.`], ["Coordonnées", R`Le produit scalaire $\overrightarrow{AM}\cdot\vec n$ s'écrit $a(x-x_A)+b(y-y_A)$ et doit être nul.`]]]],
  sections: [
    ["Vecteur directeur et vecteur normal", R`Une équation cartésienne contient directement un vecteur normal. On en déduit un vecteur directeur en échangeant les coordonnées et en changeant un signe, ce qui permet de passer d'une description à l'autre.`],
    ["Équations de cercles", R`On reconnaît un cercle en complétant les carrés en $x$ et en $y$. Le second membre obtenu est le carré du rayon : s'il est négatif, l'ensemble est vide ; s'il est nul, il se réduit à un point.`],
    ["Projeté orthogonal", R`Pour projeter un point sur une droite, on écrit la perpendiculaire passant par ce point, puis on calcule l'intersection. La distance du point à la droite est celle au projeté.`]
  ],
  methods: [R`Compléter les deux carrés avant de lire centre et rayon.`],
  errors: [R`Confondre vecteur normal et vecteur directeur.`, R`Oublier de prendre la racine pour obtenir le rayon.`],
  counter: [R`$x^2+y^2+1=0$ n'est l'équation d'aucun cercle : l'ensemble est vide.`],
  example: R`$x^2+y^2-2x=3$ s'écrit $(x-1)^2+y^2=4$ : centre $(1,0)$, rayon $2$.`
});
chain("pre-geometry", [
  ["I", "syn", "Centre et rayon", R`Déterminer le centre et le rayon du cercle $x^2+y^2-4x+6y-3=0$.`, "Complétez les carrés.", "Le second membre est r².", [R`$(x-2)^2-4+(y+3)^2-9-3=0$.`, R`$(x-2)^2+(y+3)^2=16$.`, R`Centre $(2,-3)$, rayon $4$.`]],
  ["F", "app", "Point et vecteur normal", R`Équation de la droite passant par $A(1,2)$ de vecteur normal $(3,-1)$.`, "a(x−xA) + b(y−yA) = 0.", "Développez.", [R`$3(x-1)-(y-2)=0$.`, R`$3x-y-1=0$.`]],
  ["F", "comp", "Lire un vecteur directeur", R`Donner un vecteur directeur de la droite $2x+5y-7=0$.`, "(−b, a).", "a = 2, b = 5.", [R`$a=2$, $b=5$.`, R`$\vec u(-5,2)$ convient.`]],
  ["F", "app", "Équation d'un cercle", R`Donner l'équation du cercle de centre $(-1,4)$ et de rayon $3$.`, "(x−x0)² + (y−y0)² = r².", "Attention au signe.", [R`Centre $(-1,4)$, rayon $3$.`, R`$(x+1)^2+(y-4)^2=9$.`]],
  ["I", "syn", "Projeté orthogonal", R`Déterminer le projeté orthogonal de $P(3,3)$ sur la droite $x+y-2=0$.`, "Perpendiculaire passant par P.", "Vecteur directeur (1,1).", [R`La perpendiculaire est $x=3+t$, $y=3+t$.`, R`$6+2t-2=0$ donne $t=-2$.`, R`Le projeté est $(1,1)$.`]],
  ["A", "dem", "Cercle de diamètre [AB]", R`Soient $A(0,0)$ et $B(4,2)$. Déterminer l'équation de l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$.`, "Écrivez le produit scalaire.", "Complétez les carrés.", [R`$x(x-4)+y(y-2)=0$.`, R`$(x-2)^2+(y-1)^2=5$ : cercle de diamètre $[AB]$.`]]
]);
})();
