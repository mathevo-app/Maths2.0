/* Lycée : chapitres de Terminale, Seconde et Première qui manquaient, et chaînes d'entraînement. */
(() => {
"use strict";
const R = String.raw;
const { course, extend, chain, add } = window.MathEvoContentKit;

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
/* ───────── Terminale : suites numériques ───────── */
chain("term-sequences", [
  ["I", "syn", "Une suite récurrente de bout en bout", R`On pose $u_0=5$ et $u_{n+1}=\dfrac{u_n}{2}+2$. 1) Montrer que $u_n\ge4$ pour tout $n$. 2) Étudier les variations. 3) Justifier la convergence et donner la limite. 4) Exprimer $u_n$ en fonction de $n$.`, "Raisonnez par récurrence pour la minoration.", "Posez v_n = u_n − 4.", [
    R`**Minoration.** $u_0=5\ge4$. Si $u_n\ge4$, alors $u_{n+1}=\dfrac{u_n}2+2\ge4$. Par récurrence, $u_n\ge4$ pour tout $n$.`,
    R`**Variations.** $u_{n+1}-u_n=\dfrac{4-u_n}{2}\le0$ : la suite est décroissante.`,
    R`**Convergence.** Décroissante et minorée, elle converge. Sa limite vérifie $\ell=\dfrac\ell2+2$, donc $\ell=4$.`,
    R`**Terme général.** $v_n=u_n-4$ vérifie $v_{n+1}=\dfrac{v_n}2$ et $v_0=1$, d'où $u_n=4+\left(\dfrac12\right)^n$.`]],
  "term-ex-1", "x-term-sequences-4",
  ["F", "app", "Calculer les premiers termes", R`On pose $u_0=2$ et $u_{n+1}=3u_n-1$. Calculer $u_1$, $u_2$ et $u_3$.`, "Chaque terme se calcule à partir du précédent.", "Remplacez u_n par sa valeur.", [R`$u_1=3\times2-1=5$ et $u_2=3\times5-1=14$.`, R`$u_3=3\times14-1=41$.`]],
  ["F", "comp", "Reconnaître une suite arithmétique", R`Soit $u_n=5-2n$. Montrer que la suite est arithmétique, donner sa raison et son sens de variation.`, "Calculez u_{n+1} − u_n.", "Le signe de la raison donne les variations.", [R`$u_{n+1}-u_n=5-2(n+1)-(5-2n)=-2$.`, R`La suite est arithmétique de raison $-2$ et de premier terme $5$ ; elle est décroissante.`]],
  ["F", "meth", "Une limite à factoriser", R`Déterminer la limite de $u_n=n^2-3n$.`, "La forme est indéterminée.", "Mettez n² en facteur.", [R`$u_n=n^2\left(1-\dfrac3n\right)$.`, R`Le premier facteur tend vers $+\infty$ et le second vers $1$ : $u_n\to+\infty$.`]],
  ["F", "app", "Évolution en pourcentage", R`Un site a $1500$ abonnés et en gagne $4\%$ par an. Exprimer le nombre $u_n$ d'abonnés après $n$ années, puis estimer $u_2$.`, "Une hausse de 4 % multiplie par 1,04.", "La suite est géométrique.", [R`$u_n=1500\times1{,}04^n$.`, R`$u_2=1500\times1{,}0816=1622{,}4$, soit environ $1622$ abonnés.`]],
  ["F", "app", "Sens de variation d'un quotient", R`Étudier le sens de variation de $u_n=\dfrac{n}{n+1}$.`, "Calculez la différence de deux termes consécutifs.", "Réduisez au même dénominateur.", [R`$u_{n+1}-u_n=\dfrac{n+1}{n+2}-\dfrac{n}{n+1}=\dfrac{1}{(n+1)(n+2)}$.`, R`La différence est strictement positive : la suite est strictement croissante.`]],
  "term-ex-2", "x-term-sequences-5", "x-term-sequences-6",
  ["I", "dem", "Somme des premiers impairs", R`Démontrer par récurrence que pour tout $n\ge1$ : $1+3+5+\dots+(2n-1)=n^2$.`, "Vérifiez le rang 1.", "Ajoutez le terme suivant, 2n+1.", [R`**Initialisation.** Pour $n=1$ : $1=1^2$.`, R`**Hérédité.** Si la somme jusqu'à $2n-1$ vaut $n^2$, alors en ajoutant $2n+1$ on obtient $n^2+2n+1=(n+1)^2$.`, R`**Conclusion.** La propriété est vraie pour tout $n\ge1$.`]],
  ["I", "meth", "Limite avec une raison négative", R`Déterminer la limite de $u_n=2+\left(-\dfrac13\right)^n$. La suite est-elle monotone ?`, "|−1/3| < 1.", "Regardez le signe de la puissance.", [R`Comme $\left|-\dfrac13\right|<1$, $\left(-\dfrac13\right)^n\to0$, donc $u_n\to2$.`, R`La puissance change de signe à chaque rang : la suite oscille autour de $2$ et n'est pas monotone.`]],
  ["I", "syn", "Franchir un seuil", R`Soit $u_n=3\times1{,}2^n$. Déterminer le plus petit entier $n$ tel que $u_n\ge100$.`, "Isolez 1,2^n.", "Appliquez ln, croissante.", [R`$u_n\ge100$ équivaut à $1{,}2^n\ge\dfrac{100}3$.`, R`$n\ge\dfrac{\ln(100/3)}{\ln1{,}2}\approx19{,}2$, car $\ln1{,}2>0$.`, R`Le plus petit entier est $20$.`], R`$u_{19}\approx95{,}8$ et $u_{20}\approx115$.`],
  ["I", "meth", "Quotient de puissances", R`Déterminer la limite de $u_n=\dfrac{3^n-2^n}{3^n+2^n}$.`, "Mettez 3^n en facteur.", "(2/3)^n tend vers 0.", [R`$u_n=\dfrac{1-(2/3)^n}{1+(2/3)^n}$.`, R`$(2/3)^n\to0$, donc $u_n\to1$.`]],
  ["I", "piege", "Bornée veut-il dire convergente ?", R`Vrai ou faux : toute suite bornée converge. Justifier.`, "Cherchez une suite qui oscille.", "Pensez à (−1)^n.", [R`La suite $u_n=(-1)^n$ est bornée par $-1$ et $1$.`, R`Elle prend alternativement les valeurs $1$ et $-1$ et n'a pas de limite : l'affirmation est fausse.`, R`Il faut en plus une hypothèse de monotonie pour conclure.`]],
  "term-ex-13",
  ["A", "dem", "Inégalité de Bernoulli", R`Soit $a>0$. Démontrer que $(1+a)^n\ge1+na$ pour tout $n\in\mathbb N$, puis en déduire la limite de $q^n$ lorsque $q>1$.`, "Récurrence sur n.", "Posez q = 1 + a.", [R`Pour $n=0$ : $1\ge1$. Si l'inégalité est vraie au rang $n$, alors $(1+a)^{n+1}\ge(1+na)(1+a)=1+(n+1)a+na^2\ge1+(n+1)a$.`, R`Pour $q=1+a>1$ : $q^n\ge1+na$ et $1+na\to+\infty$.`, R`Par comparaison, $q^n\to+\infty$.`]],
  ["A", "meth", "Suite auxiliaire inverse", R`On pose $u_0=1$ et $u_{n+1}=\dfrac{u_n}{1+u_n}$. En étudiant $v_n=\dfrac1{u_n}$, exprimer $u_n$.`, "Les termes restent strictement positifs.", "Calculez v_{n+1} − v_n.", [R`Par récurrence, $u_n>0$, donc $v_n$ existe.`, R`$v_{n+1}=\dfrac{1+u_n}{u_n}=v_n+1$ et $v_0=1$ : $v_n=n+1$.`, R`$u_n=\dfrac1{n+1}$.`]],
  ["A", "meth", "Somme télescopique", R`Calculer $S_n=\sum_{k=1}^{n}\dfrac{1}{k(k+1)}$ et sa limite.`, "Décomposez la fraction en différence.", "Les termes intermédiaires s'annulent.", [R`$\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$.`, R`$S_n=1-\dfrac1{n+1}$.`, R`$S_n\to1$.`]],
  ["A", "syn", "Racines emboîtées", R`On pose $u_0=0$ et $u_{n+1}=\sqrt{u_n+2}$. Montrer que $0\le u_n\le u_{n+1}\le2$, puis déterminer la limite.`, "Récurrence avec la croissance de x ↦ √(x+2).", "Résolvez ℓ = √(ℓ+2).", [R`Au rang $0$ : $0\le0\le\sqrt2\le2$. La fonction $x\mapsto\sqrt{x+2}$ étant croissante, elle conserve ces inégalités : la propriété est héréditaire.`, R`La suite est croissante et majorée par $2$ : elle converge vers un réel $\ell\ge0$ vérifiant $\ell=\sqrt{\ell+2}$.`, R`$\ell^2-\ell-2=0$ donne $\ell=2$ ou $-1$ ; donc $\ell=2$.`]]
]);

/* ───────── Terminale : dérivation et étude de fonctions ───────── */
chain("term-functions", [
  ["I", "syn", "Étude complète d'un polynôme de degré 3", R`Soit $f(x)=x^3-3x^2+2$. 1) Étudier les variations et les extremums. 2) Donner la tangente au point d'abscisse $1$. 3) Étudier la position de la courbe par rapport à cette tangente.`, "Factorisez la dérivée.", "Étudiez le signe de f(x) moins l'équation de la tangente.", [
    R`**Dérivée.** $f'(x)=3x^2-6x=3x(x-2)$.`,
    R`**Variations.** $f$ croît sur $]-\infty,0]$, décroît sur $[0,2]$, croît sur $[2,+\infty[$ ; maximum local $f(0)=2$, minimum local $f(2)=-2$.`,
    R`**Tangente.** $f(1)=0$ et $f'(1)=-3$ : $y=-3x+3$.`,
    R`**Position.** $f(x)-(-3x+3)=(x-1)^3$ : la courbe est sous la tangente avant $1$, au-dessus après. Elle la traverse.`]],
  "term-ex-3", "x-term-functions-4",
  ["F", "app", "Dériver un quotient", R`Dériver $f(x)=\dfrac{2x-1}{x+3}$ sur son ensemble de définition.`, "Formule (u/v)'.", "Développez le numérateur.", [R`$f'(x)=\dfrac{2(x+3)-(2x-1)}{(x+3)^2}$ pour $x\neq-3$.`, R`$f'(x)=\dfrac{7}{(x+3)^2}$.`]],
  ["F", "app", "Dériver une puissance", R`Dériver $f(x)=(3x-2)^5$.`, "Composée u^n.", "(u^n)' = n u' u^{n−1}.", [R`$u(x)=3x-2$ et $u'(x)=3$.`, R`$f'(x)=15(3x-2)^4$.`]],
  ["F", "app", "Dériver une exponentielle composée", R`Dériver $f(x)=e^{x^2-x}$.`, "(e^u)' = u' e^u.", "Dérivez l'exposant.", [R`$u'(x)=2x-1$.`, R`$f'(x)=(2x-1)e^{x^2-x}$.`]],
  ["F", "app", "Dériver une racine", R`Dériver $f(x)=\sqrt{x^2+1}$.`, "(√u)' = u'/(2√u).", "u est strictement positive.", [R`$u(x)=x^2+1>0$ et $u'(x)=2x$.`, R`$f'(x)=\dfrac{x}{\sqrt{x^2+1}}$.`]],
  ["F", "app", "Équation d'une tangente", R`Déterminer la tangente à la courbe de $x\mapsto\dfrac1x$ au point d'abscisse $2$.`, "y = f(a) + f'(a)(x − a).", "f'(x) = −1/x².", [R`$f(2)=\dfrac12$ et $f'(2)=-\dfrac14$.`, R`$y=-\dfrac x4+1$.`]],
  "term-ex-4", "x-term-functions-5", "x-term-functions-6",
  ["I", "syn", "Produit avec exponentielle", R`Étudier les variations de $f(x)=(x-1)e^{x}$ et donner son minimum.`, "Dérivez le produit.", "L'exponentielle est positive.", [R`$f'(x)=e^x+(x-1)e^x=xe^x$.`, R`$f'$ a le signe de $x$ : $f$ décroît puis croît, avec un minimum $f(0)=-1$.`]],
  ["I", "syn", "Quotient avec exponentielle", R`Étudier $f(x)=\dfrac{e^x}{x}$ sur $]0,+\infty[$.`, "Dérivée d'un quotient.", "Le signe est celui de x − 1.", [R`$f'(x)=\dfrac{e^x(x-1)}{x^2}$.`, R`$f$ décroît sur $]0,1]$ et croît sur $[1,+\infty[$ ; son minimum est $f(1)=e$.`]],
  ["I", "app", "Minimum d'une somme", R`Déterminer le minimum de $f(x)=x+\dfrac4x$ sur $]0,+\infty[$.`, "Dérivez puis factorisez.", "La solution positive de x² = 4.", [R`$f'(x)=1-\dfrac4{x^2}=\dfrac{(x-2)(x+2)}{x^2}$.`, R`$f$ décroît puis croît : le minimum est $f(2)=4$.`]],
  ["I", "piege", "Dérivée nulle sans extremum", R`Soit $f(x)=(x-1)^3$. Calculer $f'(1)$. La fonction a-t-elle un extremum en $1$ ?`, "Étudiez le signe de f' de part et d'autre.", "Un carré ne change pas de signe.", [R`$f'(x)=3(x-1)^2$, donc $f'(1)=0$.`, R`$f'$ reste positive : $f$ est croissante et n'a pas d'extremum en $1$.`, R`$f'(a)=0$ est nécessaire, mais non suffisant.`]],
  ["I", "syn", "Boîte de volume maximal", R`Dans un carré de côté $12$ cm, on découpe aux quatre coins des carrés de côté $x$ puis on relève les bords. Pour quel $x$ le volume de la boîte est-il maximal ?`, "Le volume est x(12−2x)².", "x est entre 0 et 6.", [R`$V(x)=x(12-2x)^2$ sur $]0,6[$.`, R`$V'(x)=(12-2x)(12-6x)$, positif avant $2$ et négatif après.`, R`Le volume est maximal pour $x=2$ cm et vaut $128$ cm³.`]],
  "term-ex-14",
  ["A", "dem", "Une inégalité par les variations", R`Démontrer que pour tout réel $x$ : $e^{x}\ge x+1$.`, "Étudiez la différence des deux membres.", "Cherchez son minimum.", [R`Posons $g(x)=e^x-x-1$. Alors $g'(x)=e^x-1$.`, R`$g$ décroît sur $]-\infty,0]$ et croît sur $[0,+\infty[$ : son minimum est $g(0)=0$.`, R`Donc $g\ge0$ sur $\mathbb R$.`]],
  ["A", "syn", "Compter les solutions", R`Combien l'équation $x^3-3x=1$ a-t-elle de solutions réelles ?`, "Dressez le tableau de variations de x³ − 3x.", "Appliquez le théorème des valeurs intermédiaires sur chaque intervalle.", [R`Pour $f(x)=x^3-3x$ : croissante, puis décroissante sur $[-1,1]$, puis croissante, avec $f(-1)=2$ et $f(1)=-2$.`, R`$f$ est continue, tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$, et la valeur $1$ est comprise dans chacun des trois intervalles images.`, R`L'équation a exactement trois solutions.`]],
  ["A", "comp", "Discussion selon un paramètre", R`Pour quelles valeurs de $a$ la fonction $x\mapsto x^3+ax$ est-elle strictement croissante sur $\mathbb R$ ?`, "Étudiez le signe de 3x² + a.", "Séparez a ≥ 0 et a < 0.", [R`La dérivée est $3x^2+a$.`, R`Si $a\ge0$, elle est positive et ne s'annule qu'au plus en un point : la fonction est strictement croissante.`, R`Si $a<0$, elle est négative entre ses deux racines : la fonction y décroît. La condition est $a\ge0$.`]],
  ["A", "syn", "Fonction rationnelle bornée", R`Étudier $f(x)=\dfrac{x}{x^2+1}$ : parité, variations, limites et extremums.`, "Le dénominateur ne s'annule jamais.", "La dérivée a le signe de 1 − x².", [R`$f$ est impaire et définie sur $\mathbb R$.`, R`$f'(x)=\dfrac{1-x^2}{(x^2+1)^2}$ : décroissante, puis croissante sur $[-1,1]$, puis décroissante.`, R`Les limites en $\pm\infty$ valent $0$ ; le minimum est $-\dfrac12$ en $-1$ et le maximum $\dfrac12$ en $1$.`]]
]);

/* ───────── Terminale : probabilités et loi binomiale ───────── */
chain("term-probability", [
  ["I", "syn", "Test de dépistage", R`Une maladie touche $2\%$ d'une population. Un test est positif chez $95\%$ des malades et chez $10\%$ des non-malades. 1) Calculer la probabilité d'un test positif. 2) Sachant le test positif, quelle est la probabilité d'être malade ? 3) On teste $10$ personnes indépendamment : probabilité d'au moins un test positif ?`, "Dressez un arbre pondéré.", "Pour la question 3, passez par le contraire.", [
    R`**Probabilités totales.** $P(T)=0{,}02\times0{,}95+0{,}98\times0{,}10=0{,}117$.`,
    R`**Probabilité conditionnelle.** $P_T(M)=\dfrac{0{,}019}{0{,}117}=\dfrac{19}{117}\approx0{,}162$.`,
    R`**Au moins un.** Le nombre de tests positifs suit $\mathcal B(10;\,0{,}117)$, donc $P(X\ge1)=1-0{,}883^{10}\approx0{,}712$.`]],
  "term-ex-5", "x-term-probability-4",
  ["F", "app", "Événements incompatibles", R`$A$ et $B$ sont incompatibles avec $P(A)=0{,}3$ et $P(B)=0{,}5$. Calculer $P(A\cup B)$ puis la probabilité qu'aucun des deux ne se réalise.`, "L'intersection est vide.", "Utilisez l'événement contraire.", [R`$P(A\cup B)=0{,}3+0{,}5=0{,}8$.`, R`La probabilité qu'aucun ne se réalise est $1-0{,}8=0{,}2$.`]],
  ["F", "app", "Événements indépendants", R`$A$ et $B$ sont indépendants avec $P(A)=0{,}4$ et $P(B)=0{,}25$. Calculer $P(A\cap B)$ et $P(A\cup B)$.`, "Indépendance : produit.", "Retirez l'intersection de la somme.", [R`$P(A\cap B)=0{,}4\times0{,}25=0{,}1$.`, R`$P(A\cup B)=0{,}4+0{,}25-0{,}1=0{,}55$.`]],
  ["F", "app", "Lire un arbre pondéré", R`$P(A)=0{,}3$, $P_A(B)=0{,}6$ et $P_{\overline A}(B)=0{,}1$. Calculer $P(A\cap B)$ et $P(\overline A\cap B)$.`, "Multipliez le long de chaque chemin.", "P(non A) = 0,7.", [R`$P(A\cap B)=0{,}3\times0{,}6=0{,}18$.`, R`$P(\overline A\cap B)=0{,}7\times0{,}1=0{,}07$.`]],
  ["F", "app", "Espérance d'une variable", R`$X$ prend les valeurs $0$, $2$ et $5$ avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$. Calculer $E(X)$.`, "Somme des valeurs pondérées.", "Vérifiez que la somme des probabilités vaut 1.", [R`$E(X)=0\times0{,}5+2\times0{,}3+5\times0{,}2$.`, R`$E(X)=1{,}6$.`]],
  ["F", "app", "Paramètres d'une loi binomiale", R`$X$ suit $\mathcal B(20;\,0{,}3)$. Calculer son espérance et sa variance.`, "E(X) = np.", "V(X) = np(1−p).", [R`$E(X)=20\times0{,}3=6$.`, R`$V(X)=20\times0{,}3\times0{,}7=4{,}2$.`]],
  "term-ex-6", "x-term-probability-5", "x-term-probability-6",
  ["I", "syn", "Nombre minimal d'essais", R`Chaque essai réussit avec la probabilité $0{,}1$, indépendamment. Combien d'essais faut-il au minimum pour obtenir au moins un succès avec une probabilité d'au moins $0{,}95$ ?`, "Probabilité d'au moins un succès : 1 − 0,9^n.", "ln 0,9 est négatif.", [R`Il faut $1-0{,}9^n\ge0{,}95$, soit $0{,}9^n\le0{,}05$.`, R`$n\ge\dfrac{\ln0{,}05}{\ln0{,}9}\approx28{,}4$ (le sens change).`, R`Il faut au moins $29$ essais.`]],
  ["I", "meth", "Tirages sans remise", R`Une urne contient $4$ boules rouges et $6$ noires. On tire deux boules successivement sans remise. Calculer la probabilité de deux rouges, puis celle que la seconde soit rouge.`, "La composition change après le premier tirage.", "Probabilités totales pour la seconde.", [R`$P(R_1\cap R_2)=\dfrac4{10}\times\dfrac39=\dfrac2{15}$.`, R`$P(R_2)=\dfrac4{10}\times\dfrac39+\dfrac6{10}\times\dfrac49=\dfrac25$.`]],
  ["I", "app", "Au plus un succès", R`$X$ suit $\mathcal B(10;\,0{,}1)$. Calculer $P(X\le1)$ à $10^{-3}$ près.`, "Additionnez P(X=0) et P(X=1).", "Il y a 10 façons d'avoir un succès.", [R`$P(X=0)=0{,}9^{10}\approx0{,}3487$ et $P(X=1)=10\times0{,}1\times0{,}9^9\approx0{,}3874$.`, R`$P(X\le1)\approx0{,}736$.`]],
  ["I", "piege", "Incompatibles ou indépendants ?", R`$A$ et $B$ sont incompatibles, avec $P(A)>0$ et $P(B)>0$. Peuvent-ils être indépendants ?`, "Comparez P(A∩B) et P(A)P(B).", "L'un vaut zéro.", [R`Incompatibles : $P(A\cap B)=0$.`, R`Or $P(A)P(B)>0$.`, R`Les deux ne sont pas égaux : $A$ et $B$ ne sont pas indépendants.`]],
  ["I", "meth", "Quel modèle choisir ?", R`On tire $5$ cartes d'un jeu de $32$ et on note $X$ le nombre de cœurs. $X$ suit-elle une loi binomiale si le tirage se fait avec remise ? et sans remise ?`, "Il faut des épreuves identiques et indépendantes.", "Que devient le jeu sans remise ?", [R`Avec remise, les cinq épreuves sont identiques et indépendantes, de succès $\dfrac14$ : $X$ suit $\mathcal B\left(5,\dfrac14\right)$.`, R`Sans remise, la probabilité de tirer un cœur dépend des cartes déjà sorties : les épreuves ne sont pas indépendantes et la loi n'est pas binomiale.`]],
  "term-ex-15",
  ["A", "syn", "Remonter à la cause", R`Deux machines produisent respectivement $60\%$ et $40\%$ des pièces, avec $2\%$ et $5\%$ de défauts. Une pièce est défectueuse : quelle est la probabilité qu'elle vienne de la seconde machine ?`, "Calculez d'abord la probabilité d'un défaut.", "Puis une probabilité conditionnelle.", [R`$P(D)=0{,}6\times0{,}02+0{,}4\times0{,}05=0{,}032$.`, R`$P_D(M_2)=\dfrac{0{,}4\times0{,}05}{0{,}032}=0{,}625$.`], R`La seconde machine produit moins, mais cause la majorité des défauts.`],
  ["A", "meth", "Retrouver le paramètre", R`On répète $3$ fois indépendamment une épreuve de succès $p$. La probabilité d'au moins un succès vaut $0{,}488$. Déterminer $p$.`, "Passez par aucun succès.", "Cherchez une racine cubique.", [R`$1-(1-p)^3=0{,}488$, donc $(1-p)^3=0{,}512$.`, R`$0{,}512=0{,}8^3$ et la fonction cube est strictement croissante : $p=0{,}2$.`]],
  ["A", "syn", "Valeur la plus probable", R`$X$ suit $\mathcal B(10;\,0{,}3)$. Quelle est la valeur de $k$ pour laquelle $P(X=k)$ est maximale ?`, "Étudiez le quotient P(X=k+1)/P(X=k).", "Comparez-le à 1.", [R`$\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{10-k}{k+1}\times\dfrac{3}{7}$.`, R`Ce quotient dépasse $1$ si et seulement si $30-3k>7k+7$, soit $k<2{,}3$.`, R`Les probabilités croissent jusqu'à $k=3$ puis décroissent : le maximum est en $k=3$.`]],
  ["A", "syn", "Jeu équitable", R`On lance deux dés équilibrés. Le joueur reçoit $12$ € si la somme vaut $7$, rien sinon. Quelle mise rend le jeu équitable ?`, "Comptez les couples de somme 7.", "Équitable : gain algébrique moyen nul.", [R`$6$ couples sur $36$ donnent $7$ : la probabilité est $\dfrac16$.`, R`Avec une mise $m$, l'espérance du gain est $12\times\dfrac16-m=2-m$.`, R`Le jeu est équitable pour $m=2$ €.`]]
]);

/* ───────── Terminale : géométrie vectorielle dans l'espace ───────── */
chain("term-vectors", [
  ["I", "syn", "Plan défini par trois points et distance à l'origine", R`Soient $A(1,0,0)$, $B(0,2,0)$ et $C(0,0,3)$. 1) Vérifier que $n(6,3,2)$ est normal au plan $(ABC)$. 2) Donner une équation du plan. 3) Déterminer le projeté orthogonal de $O$ sur ce plan et la distance de $O$ au plan.`, "Testez n avec deux vecteurs du plan.", "La droite passant par O dirigée par n coupe le plan au projeté.", [
    R`**Normale.** $\overrightarrow{AB}=(-1,2,0)$ et $\overrightarrow{AC}=(-1,0,3)$, non colinéaires ; $n\cdot\overrightarrow{AB}=0$ et $n\cdot\overrightarrow{AC}=0$.`,
    R`**Équation.** $6(x-1)+3y+2z=0$, soit $6x+3y+2z=6$.`,
    R`**Projeté.** $H=(6t,3t,2t)$ avec $49t=6$ : $H\left(\dfrac{36}{49},\dfrac{18}{49},\dfrac{12}{49}\right)$.`,
    R`**Distance.** $OH=\dfrac6{49}\sqrt{49}=\dfrac67$.`]],
  "term-ex-9", "x-term-vectors-4",
  ["F", "app", "Milieu d'un segment", R`Déterminer le milieu de $[AB]$ avec $A(2,-1,4)$ et $B(0,3,2)$.`, "Moyenne des coordonnées.", "Trois coordonnées.", [R`On prend les demi-sommes des coordonnées.`, R`Le milieu est $(1,1,3)$.`]],
  ["F", "comp", "Vecteurs colinéaires", R`Les vecteurs $u(2,-4,6)$ et $v(-1,2,-3)$ sont-ils colinéaires ?`, "Cherchez un coefficient commun.", "Comparez coordonnée par coordonnée.", [R`$u=-2v$.`, R`Les vecteurs sont colinéaires.`]],
  ["F", "app", "Représentation paramétrique", R`Donner une représentation paramétrique de la droite passant par $A(1,2,3)$ et dirigée par $u(2,-1,0)$.`, "M = A + t·u.", "Une équation par coordonnée.", [R`$\overrightarrow{AM}=t\,u$ avec $t\in\mathbb R$.`, R`$x=1+2t,\ y=2-t,\ z=3$.`]],
  ["F", "app", "Norme d'un vecteur", R`Calculer la norme de $u(2,-3,6)$.`, "Racine de la somme des carrés.", "4 + 9 + 36.", [R`$\|u\|=\sqrt{4+9+36}=\sqrt{49}$.`, R`$\|u\|=7$.`]],
  ["F", "comp", "Point d'un plan", R`Soit le plan $P:3x-y+2z-5=0$. Donner un vecteur normal et dire si $A(1,0,1)$ appartient à $P$.`, "Les coefficients donnent la normale.", "Remplacez les coordonnées.", [R`Un vecteur normal est $n(3,-1,2)$.`, R`$3\times1-0+2\times1-5=0$ : $A$ appartient à $P$.`]],
  "term-ex-10", "x-term-vectors-5", "x-term-vectors-6",
  ["I", "app", "Mesurer un angle", R`Calculer l'angle entre $u(1,1,0)$ et $v(0,1,1)$.`, "u·v = ‖u‖ ‖v‖ cos θ.", "Les deux normes sont égales.", [R`$u\cdot v=1$ et $\|u\|=\|v\|=\sqrt2$.`, R`$\cos\theta=\dfrac12$, donc $\theta=60^\circ$.`]],
  ["I", "meth", "Trois points alignés ?", R`Les points $A(1,1,1)$, $B(2,3,4)$ et $C(4,7,10)$ sont-ils alignés ?`, "Calculez deux vecteurs d'origine A.", "Sont-ils colinéaires ?", [R`$\overrightarrow{AB}=(1,2,3)$ et $\overrightarrow{AC}=(3,6,9)$.`, R`$\overrightarrow{AC}=3\,\overrightarrow{AB}$ : les trois points sont alignés.`]],
  ["I", "syn", "Intersection de deux droites", R`Les droites $d_1:(x,y,z)=(1+t,\,2-t,\,t)$ et $d_2:(x,y,z)=(2,\,1+s,\,1+2s)$ sont-elles sécantes ?`, "Utilisez deux paramètres différents.", "Résolvez puis contrôlez la troisième équation.", [R`$1+t=2$ donne $t=1$ ; puis $2-1=1+s$ donne $s=0$.`, R`La troisième coordonnée vaut $1$ des deux côtés : les droites sont sécantes en $(2,1,1)$.`, R`Leurs vecteurs directeurs ne sont pas colinéaires : elles ne sont pas confondues.`]],
  ["I", "meth", "Droite parallèle à un plan", R`La droite $(x,y,z)=(t,t,-t)$ est-elle sécante, parallèle ou incluse dans le plan $x+2y+3z=4$ ?`, "Comparez la direction avec la normale.", "Testez ensuite un point de la droite.", [R`La direction $(1,1,-1)$ vérifie $1+2-3=0$ : elle est orthogonale à la normale.`, R`L'origine, point de la droite, ne vérifie pas l'équation : la droite est strictement parallèle au plan.`]],
  ["I", "piege", "Ni parallèles ni sécantes", R`Deux droites de l'espace non parallèles se coupent-elles toujours ? Étudier $d_1:(t,0,0)$ et $d_2:(0,s,1)$.`, "Comparez les directions.", "Cherchez un point commun.", [R`Les directions $(1,0,0)$ et $(0,1,0)$ ne sont pas colinéaires : les droites ne sont pas parallèles.`, R`Un point commun exigerait $0=1$ pour la troisième coordonnée : impossible.`, R`La réponse est non : en dimension $3$, deux droites peuvent n'être ni parallèles ni sécantes.`]],
  "term-ex-17",
  ["A", "syn", "Intersection de deux plans", R`Déterminer l'intersection des plans $x+y+z=3$ et $x-y+z=1$.`, "Soustrayez les deux équations.", "Choisissez x comme paramètre.", [R`La différence donne $2y=2$, soit $y=1$ ; il reste $x+z=2$.`, R`L'intersection est la droite $(x,y,z)=(t,\,1,\,2-t)$, $t\in\mathbb R$.`]],
  ["A", "meth", "Projeté sur une droite", R`Déterminer le projeté orthogonal de $M(3,1,2)$ sur la droite $(t,t,t)$, puis la distance de $M$ à cette droite.`, "H = (t,t,t).", "MH doit être orthogonal à (1,1,1).", [R`$(t-3)+(t-1)+(t-2)=0$ donne $t=2$.`, R`$H(2,2,2)$.`, R`$MH=\sqrt{1+1+0}=\sqrt2$.`]],
  ["A", "syn", "Distance d'un point à un plan", R`Calculer la distance de $M(1,2,3)$ au plan $2x-y+2z-3=0$ en déterminant d'abord le projeté orthogonal.`, "Droite passant par M dirigée par la normale.", "Remplacez dans l'équation du plan.", [R`La droite est $(1+2t,\,2-t,\,3+2t)$.`, R`Dans le plan : $9t+3=0$, donc $t=-\dfrac13$ et $H\left(\dfrac13,\dfrac73,\dfrac73\right)$.`, R`$MH=|t|\times\|(2,-1,2)\|=1$.`]],
  ["A", "dem", "Diagonale d'un cube", R`Dans le cube unité, on pose $B(1,0,0)$, $D(0,1,0)$, $E(0,0,1)$ et $G(1,1,1)$, l'origine étant $A$. Montrer que $(AG)$ est orthogonale au plan $(BDE)$ et déterminer leur point d'intersection.`, "Testez deux vecteurs du plan.", "Le plan a pour équation x + y + z = 1.", [R`$\overrightarrow{BD}=(-1,1,0)$ et $\overrightarrow{BE}=(-1,0,1)$ sont orthogonaux à $\overrightarrow{AG}=(1,1,1)$.`, R`$(AG)$ est donc orthogonale au plan $(BDE)$, d'équation $x+y+z=1$.`, R`Le point $(t,t,t)$ du plan vérifie $3t=1$ : intersection $\left(\dfrac13,\dfrac13,\dfrac13\right)$, au tiers de la diagonale.`]]
]);
/* ───────── Compléments des cours de Terminale ───────── */
extend("term-sequences", {
  sections: [
    ["Le raisonnement par récurrence", R`Pour démontrer qu'une propriété est vraie pour tout entier à partir d'un rang, on vérifie qu'elle est vraie à ce rang (initialisation), puis que si elle est vraie au rang $n$, elle l'est au rang $n+1$ (hérédité). Les deux étapes sont indispensables, et l'on conclut en citant le principe de récurrence.`],
    ["Comparaison et encadrement", R`Quand on ne sait pas calculer directement une limite, on compare la suite à des suites connues. Une minoration par une suite tendant vers $+\infty$ suffit. Un encadrement par deux suites de même limite finie donne cette limite : c'est le théorème des gendarmes.`]
  ],
  theorems: [
    ["Théorème de comparaison", R`Si $u_n\ge v_n$ à partir d'un certain rang et si $v_n\to+\infty$, alors $u_n\to+\infty$.`, [
      ["Seuil", R`Soit $A$ un réel. À partir d'un certain rang, $v_n>A$.`],
      ["Conclusion", R`À partir du plus grand des deux rangs, $u_n\ge v_n>A$ : la suite $(u_n)$ tend vers $+\infty$.`]]],
    ["Théorème des gendarmes", R`Si $v_n\le u_n\le w_n$ à partir d'un certain rang et si $(v_n)$ et $(w_n)$ tendent vers $\ell$, alors $u_n\to\ell$.`, [
      ["Intervalle", R`Soit $J$ un intervalle ouvert contenant $\ell$. À partir d'un certain rang, $v_n$ et $w_n$ sont dans $J$.`],
      ["Conclusion", R`Comme $u_n$ est compris entre ces deux nombres de $J$, il est aussi dans $J$ : $u_n\to\ell$.`]]]
  ],
  errors: [R`Oublier l'initialisation d'une récurrence.`, R`Conclure par encadrement avec deux limites différentes.`],
  counter: [R`« $2^n>n^2$ » est vraie pour $n=1$ mais fausse pour $n=3$ : vérifier quelques valeurs ne démontre rien.`]
});

extend("term-functions", {
  defs: [
    ["Fonction convexe", R`$f$ est convexe sur un intervalle $I$ si, pour tous $a,b\in I$ et $t\in[0,1]$, $f(ta+(1-t)b)\le tf(a)+(1-t)f(b)$ : la courbe est sous ses cordes. Elle est concave si $-f$ est convexe.`],
    ["Point d'inflexion", R`Un point où la courbe traverse sa tangente, la fonction passant de convexe à concave ou inversement.`]
  ],
  props: [R`Si $f$ est deux fois dérivable, $f$ est convexe sur $I$ si et seulement si $f''\ge0$ sur $I$.`, R`La fonction exponentielle et la fonction carré sont convexes ; la fonction logarithme est concave.`],
  sections: [
    ["Convexité et dérivée seconde", R`La dérivée seconde $f''$ est la dérivée de $f'$. Pour une fonction deux fois dérivable, trois affirmations sont équivalentes : $f$ est convexe, $f'$ est croissante, $f''$ est positive. Géométriquement, la courbe d'une fonction convexe est au-dessus de toutes ses tangentes et en dessous de ses cordes.`],
    ["Points d'inflexion", R`On cherche les points d'inflexion là où $f''$ s'annule en changeant de signe. L'annulation seule ne suffit pas. On donne les deux coordonnées du point en calculant $f$, et non $f'$ ou $f''$.`],
    ["Des inégalités par la convexité", R`Écrire que la courbe d'une fonction convexe est au-dessus de sa tangente en un point bien choisi fournit une inégalité valable partout. Comparer avec une corde donne des majorations, par exemple sur le milieu d'un segment.`]
  ],
  theorems: [["Courbe convexe et tangentes", R`Si $f''\ge0$ sur $I$ et $a\in I$, alors pour tout $x\in I$ : $f(x)\ge f(a)+f'(a)(x-a)$.`, [
    ["Fonction écart", R`Posons $g(x)=f(x)-f(a)-f'(a)(x-a)$. Alors $g'(x)=f'(x)-f'(a)$.`],
    ["Signe", R`$f'$ est croissante car $f''\ge0$ : $g'\le0$ avant $a$ et $g'\ge0$ après.`],
    ["Conclusion", R`$g$ admet en $a$ son minimum, égal à $g(a)=0$, donc $g\ge0$.`]]]],
  methods: [R`Pour étudier la convexité : calculer $f''$, étudier son signe, puis lire les points d'inflexion.`],
  errors: [R`Confondre le signe de $f'$ (variations) et celui de $f''$ (convexité).`],
  counter: [R`Pour $f(x)=x^4$, $f''(0)=0$ mais il n'y a pas de point d'inflexion : $f''$ ne change pas de signe.`]
});

extend("term-probability", {
  defs: [
    ["Variance et écart type", R`$V(X)=E\big((X-E(X))^2\big)$ et $\sigma(X)=\sqrt{V(X)}$.`],
    ["Échantillon et moyenne", R`Un échantillon de taille $n$ est une liste de $n$ variables indépendantes $X_1,\dots,X_n$ de même loi. Sa moyenne est $M_n=\dfrac{X_1+\dots+X_n}{n}$.`]
  ],
  props: [R`$E(aX+b)=aE(X)+b$ et $V(aX+b)=a^2V(X)$.`, R`$E(X+Y)=E(X)+E(Y)$ pour toutes variables $X$ et $Y$.`, R`Si $X$ et $Y$ sont indépendantes : $V(X+Y)=V(X)+V(Y)$.`, R`Pour un échantillon d'espérance $\mu$ et de variance $V$ : $E(M_n)=\mu$ et $V(M_n)=\dfrac Vn$.`],
  sections: [
    ["Sommes de variables aléatoires", R`L'espérance d'une somme est toujours la somme des espérances. Pour la variance, il faut l'indépendance. Une variable binomiale est la somme de $n$ variables de Bernoulli indépendantes, ce qui redonne $np$ et $np(1-p)$ sans calcul compliqué.`],
    ["Moyenne d'un échantillon", R`En répétant une expérience, la moyenne $M_n$ garde la même espérance, mais sa variance est divisée par $n$ : les résultats se resserrent autour de $\mu$. L'écart type n'est divisé que par $\sqrt n$, il faut donc quatre fois plus d'essais pour le diviser par deux.`],
    ["Concentration et loi des grands nombres", R`L'inégalité de Bienaymé-Tchebychev majore la probabilité qu'une variable s'écarte de son espérance, quelle que soit sa loi. Appliquée à la moyenne d'un échantillon, elle montre que cette moyenne s'approche de $\mu$ avec une probabilité de plus en plus grande. La majoration est souvent très large : elle garantit, elle n'estime pas.`]
  ],
  theorems: [
    ["Inégalité de Bienaymé-Tchebychev", R`Pour tout $\delta>0$ : $P\big(|X-E(X)|\ge\delta\big)\le\dfrac{V(X)}{\delta^2}$.`, [
      ["Variable positive", R`Posons $Y=(X-E(X))^2$. C'est une variable positive d'espérance $V(X)$.`],
      ["Minoration", R`Sur l'événement $|X-E(X)|\ge\delta$, on a $Y\ge\delta^2$. En ne gardant que ces valeurs : $E(Y)\ge\delta^2\,P(|X-E(X)|\ge\delta)$.`],
      ["Conclusion", R`On divise par $\delta^2>0$.`]]],
    ["Loi des grands nombres", R`Pour un échantillon d'espérance $\mu$ et de variance $V$, et tout $\delta>0$ : $P\big(|M_n-\mu|\ge\delta\big)\to0$ quand $n\to+\infty$.`, [
      ["Concentration", R`L'inégalité de Bienaymé-Tchebychev appliquée à $M_n$ donne $P(|M_n-\mu|\ge\delta)\le\dfrac{V}{n\delta^2}$.`],
      ["Limite", R`Le majorant tend vers $0$ quand $n\to+\infty$, et une probabilité est positive : on conclut par encadrement.`]]]
  ],
  methods: [R`Pour une taille d'échantillon, majorer avec Bienaymé-Tchebychev puis résoudre l'inéquation en $n$.`],
  errors: [R`Additionner des variances sans indépendance.`, R`Additionner des écarts types.`],
  counter: [R`Si $Y=-X$ avec $V(X)>0$, alors $V(X+Y)=0$, et non $2V(X)$ : $X$ et $Y$ ne sont pas indépendantes.`]
});

extend("term-vectors", {
  defs: [
    ["Combinaison linéaire", R`Un vecteur de la forme $au+bv+cw$, où $a,b,c$ sont des réels.`],
    ["Vecteurs coplanaires", R`$u,v,w$ sont coplanaires s'il existe des réels $a,b,c$ non tous nuls tels que $au+bv+cw=0$.`],
    ["Base de l'espace", R`Trois vecteurs non coplanaires : tout vecteur s'écrit alors d'une unique façon comme leur combinaison linéaire.`]
  ],
  sections: [
    ["Vecteurs coplanaires et bases", R`Deux vecteurs non colinéaires dirigent un plan. Un troisième vecteur est coplanaire avec eux s'il s'écrit comme leur combinaison. On résout pour cela un système à deux inconnues avec trois équations : les deux premières donnent les coefficients, la troisième doit être vérifiée.`],
    ["Points coplanaires", R`Quatre points $A,B,C,D$ sont coplanaires lorsque les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ le sont. Si $A,B,C$ ne sont pas alignés, il suffit de décomposer $\overrightarrow{AD}$ sur les deux premiers.`]
  ],
  theorems: [["Critère de coplanarité", R`Si $u$ et $v$ ne sont pas colinéaires, alors $u,v,w$ sont coplanaires si et seulement s'il existe $a,b$ tels que $w=au+bv$.`, [
    ["Sens direct", R`Soit $\alpha u+\beta v+\gamma w=0$ avec des coefficients non tous nuls. Si $\gamma=0$, $u$ et $v$ seraient colinéaires ; donc $\gamma\neq0$ et $w=-\dfrac{\alpha}{\gamma}u-\dfrac{\beta}{\gamma}v$.`],
    ["Réciproque", R`Si $w=au+bv$, alors $au+bv-w=0$ avec le coefficient $-1$ non nul.`]]]],
  methods: [R`Pour tester la coplanarité, résoudre $w=au+bv$ et contrôler l'équation restante.`],
  counter: [R`$(1,0,0)$, $(0,1,0)$ et $(0,0,1)$ sont deux à deux non colinéaires, mais ne sont pas coplanaires.`]
});

/* ───────── Exercices sur ces compléments ───────── */
add("term-sequences", [
  ["I", "meth", "Encadrer un sinus", R`Déterminer la limite de $u_n=\dfrac{\sin n}{n}$ pour $n\ge1$.`, "Le sinus est compris entre −1 et 1.", "Utilisez les gendarmes.", [R`$-\dfrac1n\le u_n\le\dfrac1n$.`, R`Les deux bornes tendent vers $0$ : par le théorème des gendarmes, $u_n\to0$.`]],
  ["I", "meth", "Minorer pour conclure", R`Déterminer la limite de $u_n=n+(-1)^n$.`, "(−1)^n vaut au moins −1.", "Théorème de comparaison.", [R`$u_n\ge n-1$.`, R`$n-1\to+\infty$ : par comparaison, $u_n\to+\infty$, bien que la suite ne soit pas monotone.`]],
  ["A", "dem", "Une somme qui diverge", R`Soit $S_n=\sum_{k=1}^{n}\dfrac1{\sqrt k}$. Montrer que $S_n\ge\sqrt n$ et en déduire la limite.`, "Chaque terme est au moins égal au dernier.", "Il y a n termes.", [R`Pour $1\le k\le n$ : $\dfrac1{\sqrt k}\ge\dfrac1{\sqrt n}$.`, R`$S_n\ge n\times\dfrac1{\sqrt n}=\sqrt n$.`, R`$\sqrt n\to+\infty$, donc $S_n\to+\infty$.`]]
]);

add("term-functions", [
  ["F", "app", "Convexité du cube", R`Étudier la convexité de $f(x)=x^3$ et préciser son point d'inflexion.`, "Calculez f''.", "Cherchez le changement de signe.", [R`$f''(x)=6x$.`, R`$f$ est concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$ ; l'origine est un point d'inflexion.`]],
  ["I", "app", "Deux points d'inflexion", R`Étudier la convexité de $f(x)=x^4-6x^2$ et donner les points d'inflexion.`, "Factorisez f''.", "Calculez f en ±1.", [R`$f''(x)=12x^2-12=12(x-1)(x+1)$.`, R`$f$ est convexe sur $]-\infty,-1]$ et sur $[1,+\infty[$, concave sur $[-1,1]$.`, R`Les points d'inflexion sont $(-1,-5)$ et $(1,-5)$.`]],
  ["I", "syn", "Inflexion avec une exponentielle", R`Étudier la convexité de $f(x)=xe^{-x}$.`, "Dérivez deux fois.", "L'exponentielle est positive.", [R`$f'(x)=(1-x)e^{-x}$ puis $f''(x)=(x-2)e^{-x}$.`, R`$f$ est concave sur $]-\infty,2]$ et convexe sur $[2,+\infty[$.`, R`Le point d'inflexion est $\left(2,\,2e^{-2}\right)$.`]],
  ["I", "piege", "Dérivée seconde nulle sans inflexion", R`Soit $f(x)=x^4$. La courbe a-t-elle un point d'inflexion en $0$ ?`, "Calculez f''(0).", "Étudiez le signe de part et d'autre.", [R`$f''(x)=12x^2$, nulle en $0$.`, R`$f''$ reste positive : elle ne change pas de signe, il n'y a pas de point d'inflexion.`]],
  ["A", "dem", "Bernoulli par la convexité", R`Soit $n\ge2$ un entier. Montrer que $(1+x)^n\ge1+nx$ pour tout $x>-1$.`, "Étudiez la convexité de x ↦ (1+x)^n.", "Tangente en 0.", [R`$f(x)=(1+x)^n$ vérifie $f''(x)=n(n-1)(1+x)^{n-2}\ge0$ sur $]-1,+\infty[$ : elle est convexe.`, R`Sa tangente en $0$ est $y=1+nx$.`, R`La courbe est au-dessus de cette tangente : $(1+x)^n\ge1+nx$.`]],
  ["A", "dem", "Exponentielle et milieu", R`Démontrer que pour tous réels $a,b$ : $e^{\frac{a+b}2}\le\dfrac{e^a+e^b}{2}$.`, "L'exponentielle est convexe.", "Prenez t = 1/2.", [R`La fonction exponentielle est convexe car sa dérivée seconde est positive.`, R`L'inégalité de convexité avec $t=\dfrac12$ donne le résultat.`]]
]);

add("term-probability", [
  ["F", "app", "Linéarité de l'espérance", R`On a $E(X)=3$ et $E(Y)=5$. Calculer $E(X+Y)$ et $E(2X-Y)$.`, "L'espérance est linéaire.", "Aucune indépendance n'est nécessaire.", [R`$E(X+Y)=8$.`, R`$E(2X-Y)=2\times3-5=1$.`]],
  ["F", "app", "Variance et transformation affine", R`On a $V(X)=4$. Calculer $V(3X+2)$ et $\sigma(3X+2)$.`, "La constante ajoutée ne change pas la variance.", "Le coefficient est au carré.", [R`$V(3X+2)=3^2\times4=36$.`, R`$\sigma(3X+2)=6$.`]],
  ["I", "syn", "Somme de deux dés", R`On lance deux dés équilibrés. Sachant qu'un dé a pour espérance $\dfrac72$ et pour variance $\dfrac{35}{12}$, donner l'espérance et la variance de la somme.`, "Les deux dés sont indépendants.", "Additionnez.", [R`$E(S)=\dfrac72+\dfrac72=7$.`, R`Les dés étant indépendants, $V(S)=\dfrac{35}{12}+\dfrac{35}{12}=\dfrac{35}{6}$.`]],
  ["I", "app", "Appliquer Bienaymé-Tchebychev", R`$X$ a pour espérance $50$ et pour variance $25$. Minorer $P(40<X<60)$.`, "L'événement contraire est |X − 50| ≥ 10.", "δ = 10.", [R`$P(|X-50|\ge10)\le\dfrac{25}{100}=0{,}25$.`, R`$P(40<X<60)\ge0{,}75$.`]],
  ["I", "app", "Moyenne d'un échantillon", R`Un échantillon de taille $100$ suit une loi d'espérance $10$ et de variance $4$. Donner l'espérance, la variance et l'écart type de la moyenne $M_{100}$.`, "E(M_n) = μ.", "V(M_n) = V/n.", [R`$E(M_{100})=10$ et $V(M_{100})=\dfrac4{100}=0{,}04$.`, R`$\sigma(M_{100})=0{,}2$.`]],
  ["I", "piege", "Deux fois la même variable", R`Soit $X$ avec $V(X)=5$. A-t-on $V(X+X)=V(X)+V(X)$ ?`, "X est-elle indépendante d'elle-même ?", "X + X = 2X.", [R`$V(X+X)=V(2X)=4V(X)=20$.`, R`$V(X)+V(X)=10$ : la formule d'addition exige l'indépendance, absente ici.`]],
  ["A", "syn", "Taille d'échantillon", R`On répète des épreuves de Bernoulli de paramètre $0{,}5$. À partir de quel $n$ l'inégalité de Bienaymé-Tchebychev garantit-elle $P(|M_n-0{,}5|\ge0{,}05)\le0{,}05$ ?`, "V(M_n) = 0,25/n.", "Résolvez en n.", [R`$P(|M_n-0{,}5|\ge0{,}05)\le\dfrac{0{,}25}{n\times0{,}0025}=\dfrac{100}{n}$.`, R`Il suffit que $\dfrac{100}n\le0{,}05$.`, R`La garantie est obtenue à partir de $n=2000$.`]]
]);

add("term-vectors", [
  ["F", "app", "Combinaison linéaire", R`Avec $u(1,2,0)$ et $v(0,1,1)$, calculer les coordonnées de $2u-3v$.`, "Multipliez puis soustrayez.", "Coordonnée par coordonnée.", [R`$2u=(2,4,0)$ et $3v=(0,3,3)$.`, R`$2u-3v=(2,1,-3)$.`]],
  ["I", "meth", "Trois vecteurs coplanaires", R`Les vecteurs $u(1,0,1)$, $v(0,1,1)$ et $w(2,3,5)$ sont-ils coplanaires ?`, "Cherchez w = a u + b v.", "Contrôlez la troisième coordonnée.", [R`Les deux premières coordonnées donnent $a=2$ et $b=3$.`, R`La troisième vaut $2+3=5$ : $w=2u+3v$, les vecteurs sont coplanaires.`]],
  ["I", "meth", "Former une base", R`Les vecteurs $u(1,1,0)$, $v(0,1,1)$ et $w(1,0,1)$ forment-ils une base de l'espace ?`, "Testez la coplanarité.", "Résolvez w = a u + b v.", [R`$u$ et $v$ ne sont pas colinéaires. $w=au+bv$ impose $a=1$ puis $b=-1$.`, R`La troisième coordonnée donnerait $-1=1$ : impossible.`, R`Les trois vecteurs ne sont pas coplanaires : ils forment une base.`]],
  ["A", "syn", "Quatre points coplanaires", R`Les points $A(0,0,0)$, $B(1,1,0)$, $C(0,1,1)$ et $D(2,3,1)$ sont-ils coplanaires ?`, "Décomposez AD sur AB et AC.", "Vérifiez les trois coordonnées.", [R`$\overrightarrow{AB}=(1,1,0)$ et $\overrightarrow{AC}=(0,1,1)$ ne sont pas colinéaires.`, R`$\overrightarrow{AD}=(2,3,1)=a\overrightarrow{AB}+b\overrightarrow{AC}$ donne $a=2$, $b=1$, et la troisième coordonnée vaut bien $1$.`, R`Les quatre points sont coplanaires.`]]
]);
/* ───────── Terminale : fin des chaînes ───────── */
extend("term-differential", {
  sections: [["L'équation y' = ay + f", R`Lorsque le second membre est une fonction $f$, l'énoncé fournit ou fait vérifier une solution particulière $g$. L'écart $y-g$ vérifie alors l'équation sans second membre. Toutes les solutions s'écrivent donc $g(x)+Ce^{ax}$, et la condition initiale s'applique à la solution complète.`]],
  theorems: [["Solutions de y' = ay + f", R`Si $g$ est une solution particulière de $y'=ay+f$, les solutions sont les fonctions $x\mapsto g(x)+Ce^{ax}$.`, [
    ["Écart", R`Comme $g'=ag+f$, la fonction $y$ est solution si et seulement si $(y-g)'=a(y-g)$.`],
    ["Conclusion", R`Les solutions de $z'=az$ sont les $Ce^{ax}$, donc $y=g+Ce^{ax}$.`]]]]
});

add("term-differential", [
  ["F", "app", "Chercher une primitive", R`Résoudre $y'=2x+3$ avec $y(0)=1$.`, "Les solutions sont les primitives.", "La condition fixe la constante.", [R`$y=x^2+3x+C$.`, R`$y(0)=C=1$ : $y=x^2+3x+1$.`]],
  ["F", "app", "Décroissance exponentielle", R`Résoudre $y'=-4y$ avec $y(0)=3$, puis donner le sens de variation et la limite en $+\infty$.`, "y = Ce^{−4x}.", "Dérivez la solution.", [R`$y=3e^{-4x}$.`, R`$y'=-12e^{-4x}<0$ : la fonction est décroissante, de limite $0$.`]],
  ["F", "comp", "Solution constante", R`Déterminer la solution constante de $y'=3y-12$.`, "La dérivée d'une constante est nulle.", "Résolvez 3k − 12 = 0.", [R`Si $y=k$, alors $0=3k-12$.`, R`La solution constante est $y=4$.`]],
  ["F", "piege", "Normaliser avant de résoudre", R`Résoudre $2y'+6y=0$.`, "Isolez y'.", "Le coefficient change.", [R`L'équation s'écrit $y'=-3y$.`, R`$y=Ce^{-3x}$.`]],
  ["I", "app", "Équation avec second membre constant", R`Résoudre $y'=2y-4$ avec $y(0)=5$.`, "Cherchez l'équilibre.", "Ajoutez Ce^{2x}.", [R`La solution constante est $2$, donc $y=Ce^{2x}+2$.`, R`$C+2=5$ : $y=3e^{2x}+2$.`]],
  ["I", "piege", "Coefficient devant la dérivée", R`Résoudre $3y'=y+6$ avec $y(0)=0$.`, "Divisez par 3.", "L'équilibre est −6.", [R`$y'=\dfrac y3+2$.`, R`$y=Ce^{x/3}-6$ et $y(0)=0$ donne $C=6$.`, R`$y=6e^{x/3}-6$.`], R`$3y'=6e^{x/3}=y+6$.`],
  ["I", "meth", "Condition en un autre point", R`Résoudre $y'=\dfrac y2$ avec $y(2)=3$.`, "Écrivez y = Ce^{x/2}.", "Remplacez x par 2.", [R`$Ce^{1}=3$, donc $C=3e^{-1}$.`, R`$y=3e^{(x-2)/2}$.`]],
  ["I", "comp", "Tangente sans résoudre", R`$y$ vérifie $y'=-y+2$ et $y(0)=5$. Donner la tangente à sa courbe au point d'abscisse $0$.`, "L'équation donne y'(0).", "y = y(0) + y'(0)x.", [R`$y'(0)=-5+2=-3$.`, R`La tangente est $y=-3x+5$.`]],
  ["I", "meth", "Retrouver le coefficient", R`Une solution de $y'=ay$ vérifie $y(0)=2$ et $y(1)=6$. Déterminer $a$.`, "y = 2e^{ax}.", "Appliquez ln.", [R`$2e^{a}=6$, donc $e^a=3$.`, R`$a=\ln3$.`]],
  ["I", "comp", "Rôle de la condition initiale", R`Selon la valeur de $y(0)$, quel est le sens de variation des solutions de $y'=-2y+8$ ?`, "Écrivez y = 4 + Ce^{−2x}.", "Le signe de C décide.", [R`$y=4+Ce^{-2x}$ avec $C=y(0)-4$ et $y'=-2Ce^{-2x}$.`, R`Croissante si $y(0)<4$, décroissante si $y(0)>4$, constante si $y(0)=4$.`]],
  ["I", "syn", "Croissance d'une population", R`Une population vérifie $P'=0{,}03P$ avec $P(0)=2000$ ($t$ en années). Exprimer $P(t)$ et le temps de doublement.`, "Solution exponentielle.", "Résolvez e^{0,03t} = 2.", [R`$P(t)=2000e^{0{,}03t}$.`, R`$t=\dfrac{\ln2}{0{,}03}\approx23{,}1$ années.`]],
  ["A", "meth", "Second membre affine", R`Vérifier que $g(x)=-x-1$ est solution de $y'=y+x$, puis résoudre avec $y(0)=0$.`, "Calculez les deux membres pour g.", "Ajoutez Ce^x.", [R`$g'(x)=-1$ et $g(x)+x=-1$ : $g$ est solution.`, R`Les solutions sont $Ce^x-x-1$.`, R`$y(0)=C-1=0$ : $y=e^x-x-1$.`]],
  ["A", "syn", "Second membre exponentiel", R`Vérifier que $g(x)=xe^{-2x}$ est solution de $y'=-2y+e^{-2x}$ et donner toutes les solutions.`, "Dérivez le produit.", "Solution homogène Ce^{−2x}.", [R`$g'(x)=e^{-2x}-2xe^{-2x}=-2g(x)+e^{-2x}$.`, R`Les solutions sont $y=(x+C)e^{-2x}$.`]],
  ["A", "syn", "Refroidissement et seuil", R`Une température vérifie $\theta'=-0{,}1(\theta-20)$ avec $\theta(0)=80$ ($t$ en minutes). Au bout de combien de temps passe-t-elle sous $35$ ?`, "Équilibre 20.", "Isolez l'exponentielle puis appliquez ln.", [R`$\theta(t)=20+60e^{-0{,}1t}$.`, R`$\theta(t)<35$ équivaut à $e^{-0{,}1t}<\dfrac14$.`, R`$t>10\ln4\approx13{,}9$ : après environ $14$ minutes.`]],
  ["A", "dem", "Toutes les solutions sont trouvées", R`Démontrer que toute solution de $y'=ay$ sur $\mathbb R$ est de la forme $Ce^{ax}$.`, "Étudiez y·e^{−ax}.", "Dérivée nulle sur un intervalle.", [R`Soit $y$ une solution et $z(x)=y(x)e^{-ax}$.`, R`$z'(x)=\big(y'(x)-ay(x)\big)e^{-ax}=0$.`, R`$z$ est constante sur $\mathbb R$, d'où $y(x)=Ce^{ax}$.`]]
]);

add("term-counting", [
  ["F", "app", "Principe additif", R`Un élève emprunte un seul livre parmi $5$ romans et $3$ bandes dessinées. Combien de choix a-t-il ?`, "Les cas s'excluent.", "Additionnez.", [R`Il choisit un roman ou une bande dessinée.`, R`$5+3=8$ choix.`]],
  ["F", "app", "Mots de trois lettres", R`Combien de mots de $3$ lettres, avec répétition possible, peut-on former avec $26$ lettres ?`, "Chaque position a 26 choix.", "Multipliez.", [R`Il s'agit de triplets : $26^3$.`, R`$17576$ mots.`]],
  ["F", "app", "Simplifier des factorielles", R`Calculer $\dfrac{7!}{5!}$.`, "7! = 7 × 6 × 5!.", "Simplifiez.", [R`$\dfrac{7\times6\times5!}{5!}$.`, R`Le résultat est $42$.`]],
  ["F", "app", "Un coefficient binomial", R`Calculer $\dbinom73$.`, "n!/(k!(n−k)!).", "Simplifiez par 4!.", [R`$\dbinom73=\dfrac{7\times6\times5}{3\times2\times1}$.`, R`$35$.`]],
  ["I", "meth", "Anagrammes", R`Combien d'anagrammes le mot MATHS a-t-il ? Combien commencent par M ?`, "Les cinq lettres sont distinctes.", "Fixez la première lettre.", [R`$5!=120$ anagrammes.`, R`Avec M en tête, on range les $4$ autres lettres : $4!=24$.`]],
  ["I", "meth", "Constituer un bureau", R`Parmi $10$ élèves, on désigne un président, un secrétaire et un trésorier distincts. Combien de bureaux possibles ?`, "Les rôles sont différents.", "L'ordre compte.", [R`$10$ choix, puis $9$, puis $8$.`, R`$720$ bureaux.`]],
  ["I", "syn", "Choisir dans deux groupes", R`On forme une équipe de $3$ filles parmi $6$ et $2$ garçons parmi $5$. Combien d'équipes ?`, "Deux choix successifs.", "L'ordre ne compte pas.", [R`$\dbinom63=20$ et $\dbinom52=10$.`, R`$20\times10=200$ équipes.`]],
  ["I", "syn", "Exactement deux rois", R`Dans un jeu de $32$ cartes contenant $4$ rois, combien de mains de $5$ cartes ont exactement deux rois ?`, "Choisissez les rois puis les autres.", "Il reste 28 cartes sans roi.", [R`$\dbinom42=6$ choix de rois et $\dbinom{28}3=3276$ choix pour les autres cartes.`, R`$6\times3276=19656$ mains.`]],
  ["I", "piege", "Au moins un roi", R`Dans un jeu de $32$ cartes, combien de mains de $5$ cartes contiennent au moins un roi ?`, "Comptez les mains sans roi.", "Évitez de choisir « un roi puis le reste ».", [R`Total : $\dbinom{32}5=201376$ ; sans roi : $\dbinom{28}5=98280$.`, R`Au moins un roi : $201376-98280=103096$.`], R`Le calcul $4\times\dbinom{31}4$ compte plusieurs fois les mains à plusieurs rois.`],
  ["I", "app", "Développer avec le binôme", R`Développer $(x+2)^4$.`, "Coefficients 1, 4, 6, 4, 1.", "Les puissances de 2 augmentent.", [R`$(x+2)^4=\sum_{k=0}^4\dbinom4kx^k2^{4-k}$.`, R`$x^4+8x^3+24x^2+32x+16$.`]],
  ["I", "meth", "Retrouver l'effectif", R`Dans un tournoi où chacun rencontre une fois chacun des autres, on joue $45$ matchs. Combien y a-t-il de joueurs ?`, "Un match est une paire.", "n(n−1)/2 = 45.", [R`$\dbinom n2=\dfrac{n(n-1)}2=45$.`, R`$n^2-n-90=0$ donne $n=10$.`]],
  ["A", "meth", "Un coefficient dans un développement", R`Quel est le coefficient de $x^3$ dans $(1+2x)^6$ ?`, "Terme général du binôme.", "N'oubliez pas 2³.", [R`Le terme en $x^3$ est $\dbinom63(2x)^3$.`, R`Le coefficient est $20\times8=160$.`]],
  ["A", "dem", "Formule du capitaine", R`Démontrer que pour $1\le k\le n$ : $k\dbinom nk=n\dbinom{n-1}{k-1}$.`, "Comptez les équipes avec un capitaine.", "Choisissez le capitaine avant ou après.", [R`On compte les équipes de $k$ personnes avec un capitaine, parmi $n$.`, R`Choisir l'équipe puis le capitaine donne $k\dbinom nk$.`, R`Choisir le capitaine puis ses $k-1$ équipiers donne $n\dbinom{n-1}{k-1}$ : les deux comptages sont égaux.`]],
  ["A", "syn", "Chemins sur un quadrillage", R`Combien de chemins mènent de $(0,0)$ à $(4,3)$ en avançant d'une unité vers la droite ou vers le haut ?`, "Un chemin comporte 7 pas.", "Choisissez la place des pas vers le haut.", [R`Il faut $4$ pas vers la droite et $3$ vers le haut.`, R`On choisit la place des $3$ pas vers le haut : $\dbinom73=35$.`]],
  ["A", "dem", "Somme alternée", R`Démontrer que pour $n\ge1$ : $\sum_{k=0}^{n}(-1)^k\dbinom nk=0$.`, "Appliquez le binôme.", "Prenez 1 et −1.", [R`$(1+(-1))^n=\sum_{k=0}^n\dbinom nk(-1)^k$.`, R`Le premier membre vaut $0^n=0$ pour $n\ge1$.`]]
]);

add("term-limits", [
  ["F", "app", "Degré du dénominateur plus grand", R`Calculer la limite en $+\infty$ de $\dfrac{2x^2+3}{x^3+1}$.`, "Factorisez par les termes de plus haut degré.", "Il reste 2/x.", [R`Pour $x>0$, le quotient vaut $\dfrac1x\times\dfrac{2+3/x^2}{1+1/x^3}$.`, R`La limite est $0$.`]],
  ["F", "comp", "Asymptote horizontale", R`Soit $f(x)=3+e^{-x}$. Déterminer la limite en $+\infty$ et l'asymptote.`, "e^{−x} tend vers 0.", "Droite horizontale.", [R`$e^{-x}\to0$, donc $f(x)\to3$.`, R`La droite $y=3$ est asymptote en $+\infty$.`]],
  ["F", "app", "Polynôme à l'infini", R`Calculer la limite en $+\infty$ de $-x^3+x$.`, "Factorisez par x³.", "Attention au signe.", [R`$x^3\left(-1+\dfrac1{x^2}\right)$.`, R`La limite est $-\infty$.`]],
  ["F", "comp", "Continuité d'une fonction par morceaux", R`Soit $f(x)=x^2$ si $x\le1$ et $f(x)=2x-1$ si $x>1$. La fonction est-elle continue en $1$ ?`, "Comparez les deux limites.", "Calculez f(1).", [R`$f(1)=1$ et la limite à droite vaut $2\times1-1=1$.`, R`Les deux coïncident : $f$ est continue en $1$.`]],
  ["I", "meth", "Lever une forme zéro sur zéro", R`Calculer la limite en $2$ de $\dfrac{x^2-4}{x-2}$.`, "Factorisez le numérateur.", "Simplifiez pour x ≠ 2.", [R`Pour $x\neq2$ : $\dfrac{(x-2)(x+2)}{x-2}=x+2$.`, R`La limite est $4$.`]],
  ["I", "piege", "À gauche et à droite", R`Étudier les limites de $\dfrac{x+1}{x-3}$ à droite et à gauche de $3$.`, "Le numérateur tend vers 4.", "Signe du dénominateur.", [R`À droite, $x-3\to0^+$ : la limite est $+\infty$.`, R`À gauche, $x-3\to0^-$ : la limite est $-\infty$.`]],
  ["I", "meth", "Croissances comparées", R`Calculer la limite en $+\infty$ de $e^x-x^2$.`, "Mettez e^x en facteur.", "x²/e^x tend vers 0.", [R`$e^x-x^2=e^x\left(1-\dfrac{x^2}{e^x}\right)$.`, R`Le facteur entre parenthèses tend vers $1$ : la limite est $+\infty$.`]],
  ["I", "app", "Limite d'une composée", R`Calculer la limite en $+\infty$ de $\sqrt{4+\dfrac1x}$.`, "Étudiez l'intérieur.", "La racine est continue.", [R`$4+\dfrac1x\to4$.`, R`Par composition, la limite est $2$.`]],
  ["I", "meth", "Minorer par une droite", R`Calculer la limite en $+\infty$ de $x+\cos x$.`, "cos x ≥ −1.", "Comparaison.", [R`$x+\cos x\ge x-1$.`, R`$x-1\to+\infty$ : la limite est $+\infty$.`]],
  ["I", "syn", "Choisir un paramètre", R`Soit $f(x)=ax+1$ si $x<2$ et $f(x)=x^2$ si $x\ge2$. Pour quel $a$ la fonction est-elle continue ?`, "Raccordez en 2.", "2a + 1 = 4.", [R`La limite à gauche vaut $2a+1$ et $f(2)=4$.`, R`$a=\dfrac32$.`]],
  ["I", "piege", "Une forme vraiment indéterminée", R`Montrer sur des exemples que la forme $0\times\infty$ peut donner des limites différentes en $+\infty$.`, "Prenez des puissances de x.", "Comparez trois produits.", [R`$x\times\dfrac1x=1$ tend vers $1$ et $x\times\dfrac1{x^2}$ tend vers $0$.`, R`$x^2\times\dfrac1x$ tend vers $+\infty$.`, R`On ne peut donc rien conclure sans transformer l'écriture.`]],
  ["A", "syn", "Un taux d'accroissement", R`Calculer la limite en $0$ de $\dfrac{e^x-1}{x}$.`, "Reconnaissez un nombre dérivé.", "e^0 = 1.", [R`Le quotient est $\dfrac{\exp(x)-\exp(0)}{x-0}$.`, R`Il tend vers $\exp'(0)=1$.`]],
  ["A", "meth", "Différence de racines", R`Calculer la limite en $+\infty$ de $\sqrt{x+1}-\sqrt x$.`, "Quantité conjuguée.", "Le numérateur devient 1.", [R`$\sqrt{x+1}-\sqrt x=\dfrac1{\sqrt{x+1}+\sqrt x}$.`, R`La limite est $0$.`]],
  ["A", "dem", "Un point fixe du cosinus", R`Montrer que l'équation $\cos x=x$ admet une unique solution dans $[0,1]$.`, "Étudiez cos x − x.", "Continuité et stricte monotonie.", [R`$f(x)=\cos x-x$ est continue et $f'(x)=-\sin x-1<0$ sur $[0,1]$.`, R`$f(0)=1>0$ et $f(1)=\cos1-1<0$.`, R`Il existe une unique solution dans $]0,1[$.`]],
  ["A", "dem", "Un polynôme de degré 3 a une racine", R`Démontrer que $P(x)=x^3+ax^2+bx+c$ s'annule au moins une fois sur $\mathbb R$.`, "Limites en ±∞.", "Théorème des valeurs intermédiaires.", [R`$P$ tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$.`, R`Il existe donc $\alpha<\beta$ avec $P(\alpha)<0<P(\beta)$.`, R`$P$ étant continue, elle s'annule entre $\alpha$ et $\beta$.`]]
]);
})();
