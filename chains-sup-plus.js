/* Compléments de L1 et de Sup : logique, ensembles et applications ; nombres complexes.
   Deux cours complets, chacun avec un exercice type corrigé et une chaîne d'exercices du facile au difficile.
   Rédigé en français ; relecture par un enseignant : à faire. */
(() => {
"use strict";
const R = String.raw;
const { course, fill } = window.MathEvoContentKit;

/* ───────── Logique, ensembles et applications ───────── */
course({
  id: "l1-sets", title: "Logique, ensembles et applications", category: "Algèbre", level: "L1",
  summary: "Quantificateurs et négations, modes de raisonnement, opérations sur les ensembles, applications injectives, surjectives et bijectives, images directes et réciproques, relations d'équivalence.",
  needs: [],
  defs: [
    ["Quantificateurs", R`$\forall x\in E,\ P(x)$ : la propriété est vraie pour tous les éléments ; $\exists x\in E,\ P(x)$ : elle est vraie pour au moins un. L'ordre des quantificateurs de natures différentes compte.`],
    ["Négation", R`La négation de $\forall x,\ P(x)$ est $\exists x,\ \text{non }P(x)$ ; celle de $\exists x,\ P(x)$ est $\forall x,\ \text{non }P(x)$. La négation de $P\Rightarrow Q$ est « $P$ et non $Q$ ».`],
    ["Inclusion, réunion, intersection", R`$A\subset B$ signifie $\forall x\in A,\ x\in B$. On pose $A\cup B=\{x:x\in A\text{ ou }x\in B\}$, $A\cap B=\{x:x\in A\text{ et }x\in B\}$ et $A\setminus B=\{x\in A:x\notin B\}$.`],
    ["Application", R`Une application $f:E\to F$ associe à chaque $x\in E$ un unique $f(x)\in F$. L'image directe de $A\subset E$ est $f(A)=\{f(x):x\in A\}$, l'image réciproque de $B\subset F$ est $f^{-1}(B)=\{x\in E:f(x)\in B\}$.`],
    ["Injective, surjective, bijective", R`$f$ est injective si $f(x)=f(x')\Rightarrow x=x'$, surjective si tout $y\in F$ a au moins un antécédent, bijective si elle est injective et surjective (tout $y$ a un unique antécédent).`],
    ["Relation d'équivalence", R`Une relation $\sim$ sur $E$ réflexive ($x\sim x$), symétrique ($x\sim y\Rightarrow y\sim x$) et transitive ($x\sim y$ et $y\sim z\Rightarrow x\sim z$). La classe de $x$ est $\{y:y\sim x\}$ ; les classes partitionnent $E$.`]
  ],
  props: [
    R`Lois de De Morgan : $\overline{A\cup B}=\overline A\cap\overline B$ et $\overline{A\cap B}=\overline A\cup\overline B$.`,
    R`$f(A\cup B)=f(A)\cup f(B)$ et $f(A\cap B)\subset f(A)\cap f(B)$, avec égalité si $f$ est injective.`,
    R`L'image réciproque respecte tout : $f^{-1}(B\cup C)=f^{-1}(B)\cup f^{-1}(C)$, $f^{-1}(B\cap C)=f^{-1}(B)\cap f^{-1}(C)$, $f^{-1}(\overline B)=\overline{f^{-1}(B)}$.`,
    R`Si $g\circ f$ est injective, alors $f$ est injective ; si $g\circ f$ est surjective, alors $g$ est surjective.`,
    R`$f:E\to F$ est bijective si et seulement s'il existe $g:F\to E$ avec $g\circ f=\mathrm{id}_E$ et $f\circ g=\mathrm{id}_F$ ; $g=f^{-1}$ est alors unique.`,
    R`Si $E$ et $F$ sont finis de cardinaux $p$ et $n$, il y a $n^p$ applications de $E$ dans $F$ et $\dfrac{n!}{(n-p)!}$ injections.`
  ],
  theorems: [
    ["Image directe d'une intersection", R`Pour $f:E\to F$ et $A,B\subset E$, $f(A\cap B)\subset f(A)\cap f(B)$, avec égalité si $f$ est injective.`, [
      ["Inclusion", R`Si $y\in f(A\cap B)$, il existe $x\in A\cap B$ tel que $y=f(x)$ ; donc $y\in f(A)$ et $y\in f(B)$.`],
      ["Égalité si $f$ injective", R`Soit $y\in f(A)\cap f(B)$ : $y=f(a)=f(b)$ avec $a\in A$ et $b\in B$. Par injectivité $a=b$, donc $a\in A\cap B$ et $y\in f(A\cap B)$.`]]],
    ["Composée, injectivité et surjectivité", R`Si $g\circ f$ est injective, alors $f$ est injective. Si $g\circ f$ est surjective, alors $g$ est surjective.`, [
      ["Injectivité de $f$", R`Si $f(x)=f(x')$, alors $g(f(x))=g(f(x'))$, donc $x=x'$ par injectivité de $g\circ f$.`],
      ["Surjectivité de $g$", R`Pour $z$ dans l'ensemble d'arrivée, $g\circ f$ étant surjective, il existe $x$ avec $g(f(x))=z$ : $f(x)$ est un antécédent de $z$ par $g$.`]]],
    ["Caractérisation des bijections", R`$f:E\to F$ est bijective si et seulement si tout $y\in F$ a un unique antécédent. L'application $f^{-1}:y\mapsto x$ est alors bijective, d'inverse $f$.`, [
      ["Définition de la réciproque", R`Si tout $y$ a un unique antécédent, on pose $f^{-1}(y)=$ cet antécédent. Alors $f(f^{-1}(y))=y$ et $f^{-1}(f(x))=x$ car $x$ est l'unique antécédent de $f(x)$.`],
      ["Bijectivité de $f^{-1}$", R`Les deux égalités montrent que $f^{-1}$ admet $f$ pour réciproque : elle est bijective.`]]],
    ["Théorème de Cantor", R`Il n'existe aucune surjection d'un ensemble $E$ vers l'ensemble $\mathcal P(E)$ de ses parties.`, [
      ["Argument diagonal", R`Soit $\varphi:E\to\mathcal P(E)$. Posons $A=\{x\in E:x\notin\varphi(x)\}$.`],
      ["Contradiction", R`Si $A=\varphi(a)$ pour un $a\in E$, alors $a\in A\iff a\notin\varphi(a)=A$ : c'est absurde.`],
      ["Conclusion", R`$A$ n'a pas d'antécédent : $\varphi$ n'est pas surjective.`]]]
  ],
  sections: [
    ["Écrire et nier une phrase quantifiée", R`Pour nier, on inverse chaque quantificateur et on nie la conclusion, en gardant l'ordre. La négation de « $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$ » est « $\exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ |u_n-\ell|>\varepsilon$ ». On vérifie toujours sur un exemple que phrase et négation ne peuvent être vraies ensemble.`],
    ["Les raisonnements", R`Direct : on déroule les implications. Contraposée : pour montrer $P\Rightarrow Q$, on montre non $Q\Rightarrow$ non $P$. Absurde : on suppose le contraire et on cherche une contradiction. Récurrence pour les entiers. Contre-exemple pour réfuter un « pour tout ». Analyse-synthèse pour déterminer des objets : on suppose l'existence pour trouver une forme, puis on vérifie.`],
    ["Double inclusion", R`Pour prouver $A=B$, on prouve $A\subset B$ puis $B\subset A$, en partant d'un élément générique. C'est la méthode standard de toute égalité d'ensembles.`],
    ["Applications : image et antécédent", R`Une image directe se calcule en balayant l'ensemble de départ ; une image réciproque se calcule en résolvant une condition sur la valeur. Elles ne sont pas inverses l'une de l'autre : $f^{-1}$ au sens de l'image réciproque existe toujours, même si $f$ n'est pas bijective.`],
    ["Injection et surjection en pratique", R`Pour l'injectivité : on prend $f(x)=f(x')$ et on déduit $x=x'$. Pour la surjectivité : on se donne $y$ et on résout $f(x)=y$ en précisant l'ensemble de départ. Pour réfuter, on exhibe deux antécédents distincts ou une valeur sans antécédent. Le résultat dépend de l'ensemble de départ et d'arrivée : $x\mapsto x^2$ n'est ni injective ni surjective de $\mathbb R$ dans $\mathbb R$, mais bijective de $\mathbb R_+$ dans $\mathbb R_+$.`],
    ["Composition et bijection réciproque", R`On calcule $f^{-1}$ en résolvant $y=f(x)$ pour $x$. Pour vérifier qu'une application est bijective, on peut aussi exhiber une candidate $g$ et contrôler $g\circ f=\mathrm{id}$ et $f\circ g=\mathrm{id}$.`],
    ["Relations d'équivalence et classes", R`Une relation d'équivalence découpe l'ensemble en classes disjointes. Exemple : la congruence modulo $n$ sur $\mathbb Z$. Toute application $f$ définit une relation d'équivalence $x\sim x'\iff f(x)=f(x')$, dont les classes sont les ensembles des antécédents d'une même valeur.`],
    ["Erreurs fréquentes", R`Intervertir $\forall$ et $\exists$ ; nier une implication par une autre implication ; confondre image réciproque et application réciproque ; oublier de préciser les ensembles de départ et d'arrivée ; raisonner sur un seul élément pour prouver une propriété universelle.`]
  ],
  methods: [
    R`Nier : inverser les quantificateurs un par un, puis nier la conclusion.`,
    R`Montrer une égalité d'ensembles : double inclusion avec un élément générique.`,
    R`Injectivité : $f(x)=f(x')\Rightarrow x=x'$. Surjectivité : résoudre $f(x)=y$. Bijection : unicité de la solution, ou réciproque explicite.`,
    R`Réfuter : donner un contre-exemple précis et le vérifier.`
  ],
  errors: [
    R`Écrire que la négation de « pour tout $x$, $P(x)$ » est « pour tout $x$, non $P(x)$ ».`,
    R`Confondre $\forall x\,\exists y$ et $\exists y\,\forall x$.`,
    R`Ne pas préciser l'ensemble d'arrivée pour parler de surjectivité.`
  ],
  counter: [
    R`$\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ y>x$ est vraie, mais $\exists y\in\mathbb R,\ \forall x\in\mathbb R,\ y>x$ est fausse.`,
    R`Pour $f(x)=x^2$, $A=[-2,-1]$ et $B=[1,2]$, $f(A\cap B)=\varnothing$ alors que $f(A)\cap f(B)=[1,4]$.`
  ],
  example: R`L'application $f:\mathbb R\to\mathbb R$, $f(x)=x^2$ n'est pas injective ($f(-1)=f(1)$) ni surjective ($-1$ n'a pas d'antécédent).`,
  cards: [["Négation de ∀x P(x)", "∃x, non P(x)."], ["Injective", "f(x) = f(x') ⟹ x = x'."], ["Surjective", "∀y ∈ F, ∃x ∈ E, f(x) = y."], ["Image directe d'une intersection", "f(A ∩ B) ⊂ f(A) ∩ f(B), égalité si f injective."], ["Relation d'équivalence", "Réflexive, symétrique, transitive ; les classes partitionnent E."]],
  auto: [
    [R`Négation de « $\exists x,\ x^2<0$ » ?`, R`$\forall x,\ x^2\ge0$`],
    [R`Contraposée de « $P\Rightarrow Q$ » ?`, R`$\text{non }Q\Rightarrow\text{non }P$`],
    [R`Combien de parties a un ensemble à $3$ éléments ?`, R`$2^3=8$`],
    [R`Combien d'applications d'un ensemble à $2$ éléments dans un ensemble à $3$ éléments ?`, R`$3^2=9$`],
    [R`$f(x)=2x+1$ de $\mathbb R$ dans $\mathbb R$ est-elle bijective ?`, R`Oui, de réciproque $y\mapsto\dfrac{y-1}2$`],
    [R`$f(x)=x^2$ de $\mathbb R$ dans $\mathbb R$ est-elle injective ?`, R`Non : $f(-1)=f(1)$`],
    [R`Complémentaire de $A\cup B$ ?`, R`$\overline A\cap\overline B$`]
  ]
});

fill("l1-sets", R`
I :: m :: Injective, surjective, bijective ? :: Soit $f:\mathbb R\to\mathbb R$ définie par $f(x)=x^2-2x$. Cette application est-elle injective ? surjective ? Trouver deux ensembles $A$ et $B$ pour lesquels sa restriction $A\to B$ est bijective, et exprimer la réciproque. :: Écrivez $f(x)=(x-1)^2-1$. :: Cherchez deux antécédents d'une même valeur. :: $f(0)=f(2)=0$ avec $0\neq2$ : $f$ n'est pas injective. ;; $f(x)=(x-1)^2-1\ge-1$ : la valeur $-2$ n'a pas d'antécédent, $f$ n'est pas surjective. ;; Sur $A=[1,+\infty[$, $f$ est strictement croissante et $f(A)=[-1,+\infty[=B$ : la restriction $A\to B$ est bijective. ;; Pour $y\ge-1$, $y=(x-1)^2-1$ avec $x\ge1$ équivaut à $x=1+\sqrt{y+1}$. La réciproque est $y\mapsto1+\sqrt{y+1}$.
F :: a :: Négation d'une phrase quantifiée :: Écrire la négation de « $\forall x\in\mathbb R,\ x^2>0$ » et dire laquelle des deux phrases est vraie. :: Inversez le quantificateur et la conclusion. :: Cherchez un réel dont le carré n'est pas strictement positif. :: La négation est « $\exists x\in\mathbb R,\ x^2\le0$ ». ;; Avec $x=0$, $x^2=0\le0$ : la négation est vraie, donc la phrase initiale est fausse.
F :: a :: Opérations sur des ensembles :: Soit $A=\{1,2,3,4\}$ et $B=\{3,4,5\}$. Déterminer $A\cup B$, $A\cap B$ et $A\setminus B$. :: Un élément appartient à $A\cap B$ s'il est dans les deux ensembles. :: $A\setminus B$ garde les éléments de $A$ absents de $B$. :: $A\cup B=\{1,2,3,4,5\}$. ;; $A\cap B=\{3,4\}$. ;; $A\setminus B=\{1,2\}$.
F :: a :: Contraposée :: Écrire la contraposée de « si $n^2$ est pair, alors $n$ est pair », puis la démontrer. :: La contraposée de $P\Rightarrow Q$ est non $Q\Rightarrow$ non $P$. :: Écrivez $n=2k+1$. :: Contraposée : « si $n$ est impair, alors $n^2$ est impair ». ;; Si $n=2k+1$, alors $n^2=4k^2+4k+1=2(2k^2+2k)+1$ est impair. ;; La contraposée est vraie, donc l'implication initiale aussi.
F :: a :: Images directe et réciproque :: Soit $f:\mathbb R\to\mathbb R$, $f(x)=x^2$. Déterminer $f([-2,1])$ et $f^{-1}([1,4])$. :: Pour l'image directe, balayez l'intervalle. :: Pour l'image réciproque, résolvez $1\le x^2\le4$. :: Pour $x\in[-2,1]$, $x^2$ prend toutes les valeurs de $0$ à $4$ : $f([-2,1])=[0,4]$. ;; $1\le x^2\le4$ équivaut à $1\le|x|\le2$. ;; Donc $f^{-1}([1,4])=[-2,-1]\cup[1,2]$.
F :: c :: Ordre des quantificateurs :: Comparer « $\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ x+y=0$ » et « $\exists y\in\mathbb R,\ \forall x\in\mathbb R,\ x+y=0$ ». :: Dans la première, $y$ peut dépendre de $x$. :: Dans la seconde, $y$ est choisi avant $x$. :: La première est vraie : pour tout $x$, on prend $y=-x$. ;; La seconde est fausse : un seul $y$ ne peut convenir à $x=0$ et à $x=1$ à la fois (il faudrait $y=0$ et $y=-1$).
F :: a :: Composition d'applications :: Soit $f(x)=2x+1$ et $g(x)=x^2$ de $\mathbb R$ dans $\mathbb R$. Calculer $g\circ f$ et $f\circ g$. Sont-elles égales ? :: $(g\circ f)(x)=g(f(x))$. :: Comparez les deux résultats en $x=1$. :: $(g\circ f)(x)=(2x+1)^2=4x^2+4x+1$. ;; $(f\circ g)(x)=2x^2+1$. ;; En $x=1$, on obtient $9$ et $3$ : la composition n'est pas commutative.
F :: a :: Une bijection affine :: Montrer que $f:\mathbb R\to\mathbb R$, $f(x)=3x-5$ est bijective et déterminer sa réciproque. :: Résolvez $y=3x-5$ d'inconnue $x$. :: L'unicité de la solution donne la bijectivité. :: Pour tout $y\in\mathbb R$, l'équation $y=3x-5$ a l'unique solution $x=\dfrac{y+5}3$. ;; Tout réel a donc un unique antécédent : $f$ est bijective, de réciproque $f^{-1}(y)=\dfrac{y+5}3$.
F :: a :: Cardinaux et parties :: Combien d'éléments a $A\times B$ si $|A|=3$ et $|B|=4$ ? Combien de parties a $A$ ? Lister $\mathcal P(\{a,b\})$. :: $|A\times B|=|A||B|$. :: Chaque élément est dans la partie ou non. :: $|A\times B|=3\times4=12$. ;; $A$ a $2^3=8$ parties. ;; $\mathcal P(\{a,b\})=\{\varnothing,\{a\},\{b\},\{a,b\}\}$, soit $4=2^2$ éléments.
I :: m :: Injectivité et surjectivité sur les entiers :: Étudier l'injectivité et la surjectivité de $f:\mathbb Z\to\mathbb Z$, $f(n)=2n$. :: Pour la surjectivité, cherchez un entier impair dans l'image. :: Pour l'injectivité, partez de $2n=2n'$. :: Si $2n=2n'$, alors $n=n'$ : $f$ est injective. ;; Un entier impair comme $1$ n'est pas de la forme $2n$ : $f$ n'est pas surjective.
I :: m :: Deux applications de ℕ dans ℕ :: Soit $f(n)=n+1$ et $g(n)=\lfloor n/2\rfloor$ de $\mathbb N$ dans $\mathbb N$. Étudier leur injectivité et leur surjectivité, puis celles de $g\circ f$. :: $0$ a-t-il un antécédent par $f$ ? :: $g(0)=g(1)$. :: $f$ est injective ; $0$ n'a pas d'antécédent : elle n'est pas surjective. ;; $g(0)=g(1)=0$ : $g$ n'est pas injective ; $g(2m)=m$ : elle est surjective. ;; $(g\circ f)(n)=\lfloor(n+1)/2\rfloor$ : $g\circ f(0)=g\circ f(1)=0$, non injective ; $g\circ f(2m-1)=m$ pour $m\ge1$ et $g\circ f(0)=0$, donc surjective.
I :: d :: Une équivalence avec la réunion :: Montrer que $A\subset B\iff A\cup B=B$. :: Prouvez les deux implications. :: Pour $A\cup B=B$, une inclusion est toujours vraie. :: Supposons $A\subset B$. Toujours $B\subset A\cup B$ ; et si $x\in A\cup B$, alors $x\in A\subset B$ ou $x\in B$, donc $x\in B$ : $A\cup B=B$. ;; Réciproquement, si $A\cup B=B$ et $x\in A$, alors $x\in A\cup B=B$ : $A\subset B$.
I :: d :: Loi de De Morgan :: Montrer que $\overline{A\cup B}=\overline A\cap\overline B$. :: Double inclusion avec un élément générique. :: Traduisez « $x\notin A\cup B$ ». :: $x\in\overline{A\cup B}$ équivaut à $x\notin A\cup B$, c'est-à-dire « $x\notin A$ et $x\notin B$ ». ;; Cela signifie $x\in\overline A$ et $x\in\overline B$, c'est-à-dire $x\in\overline A\cap\overline B$. ;; Les équivalences successives donnent directement l'égalité des ensembles.
I :: m :: Valeur absolue : images directe et réciproque :: Soit $f:\mathbb R\to\mathbb R$, $f(x)=|x|$. Déterminer $f(\mathbb R)$, $f^{-1}([1,3])$ et $f^{-1}(]-\infty,-1[)$. :: $|x|$ est toujours positif. :: $|x|\in[1,3]$ équivaut à $1\le|x|\le3$. :: $f(\mathbb R)=[0,+\infty[$. ;; $f^{-1}([1,3])=[-3,-1]\cup[1,3]$. ;; Aucune valeur absolue n'est strictement inférieure à $-1$ : $f^{-1}(]-\infty,-1[)=\varnothing$.
I :: m :: Une relation d'équivalence sur ℝ :: On pose $x\sim y\iff x-y\in\mathbb Z$ sur $\mathbb R$. Montrer qu'il s'agit d'une relation d'équivalence et décrire les classes. :: Vérifiez les trois propriétés. :: La classe de $x$ est $x+\mathbb Z$. :: Réflexive : $x-x=0\in\mathbb Z$. Symétrique : si $x-y\in\mathbb Z$, alors $y-x\in\mathbb Z$. Transitive : $x-z=(x-y)+(y-z)\in\mathbb Z$. ;; La classe de $x$ est $\{x+k:k\in\mathbb Z\}$. ;; Chaque classe contient un unique représentant dans $[0,1[$ : la partie fractionnaire de $x$.
I :: c :: L'image d'une intersection :: Pour $f(x)=x^2$, $A=[-2,-1]$ et $B=[1,2]$, comparer $f(A\cap B)$ et $f(A)\cap f(B)$. :: Calculez $A\cap B$. :: Calculez $f(A)$ et $f(B)$. :: $A\cap B=\varnothing$, donc $f(A\cap B)=\varnothing$. ;; $f(A)=[1,4]$ et $f(B)=[1,4]$, donc $f(A)\cap f(B)=[1,4]$. ;; L'inclusion $f(A\cap B)\subset f(A)\cap f(B)$ est stricte ici : $f$ n'est pas injective.
I :: m :: Négation d'une limite :: Écrire la négation de « $\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$ » et l'interpréter pour $u_n=(-1)^n$ et $\ell=0$. :: Inversez chaque quantificateur dans l'ordre. :: Pour la suite $(-1)^n$, choisissez $\varepsilon=\frac12$. :: La négation est « $\exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ |u_n-\ell|>\varepsilon$ ». ;; Pour $u_n=(-1)^n$ et $\ell=0$, on a $|u_n-0|=1>\frac12$ pour tout $n$. ;; Avec $\varepsilon=\frac12$, la négation est vraie : $(u_n)$ ne converge pas vers $0$.
I :: d :: Irrationalité de la racine de 2 :: Montrer par l'absurde que $\sqrt2$ n'est pas rationnel. :: Supposez $\sqrt2=p/q$ avec $p,q$ premiers entre eux. :: Montrez que $p$ puis $q$ sont pairs. :: Si $\sqrt2=p/q$ avec $\gcd(p,q)=1$, alors $p^2=2q^2$ : $p^2$ est pair, donc $p$ est pair (contraposée de l'exercice sur la parité). ;; Écrivons $p=2k$ : $4k^2=2q^2$, donc $q^2=2k^2$ est pair, donc $q$ est pair. ;; $p$ et $q$ sont tous deux pairs : cela contredit $\gcd(p,q)=1$. Donc $\sqrt2\notin\mathbb Q$.
A :: d :: Le théorème de Cantor :: Montrer qu'aucune application $\varphi:E\to\mathcal P(E)$ n'est surjective. :: Considérez $A=\{x\in E:x\notin\varphi(x)\}$. :: Supposez que $A=\varphi(a)$. :: Posons $A=\{x\in E:x\notin\varphi(x)\}\in\mathcal P(E)$. ;; Si $A=\varphi(a)$ pour un $a\in E$, alors $a\in A$ équivaut à $a\notin\varphi(a)$, c'est-à-dire à $a\notin A$ : contradiction. ;; $A$ n'a pas d'antécédent : $\varphi$ n'est pas surjective.
A :: d :: Composée bijective sans f surjective :: Montrer que si $g\circ f$ est injective alors $f$ l'est, et que si $g\circ f$ est surjective alors $g$ l'est. Donner un exemple où $g\circ f$ est bijective sans que $f$ soit surjective ni $g$ injective. :: Prenez des ensembles très petits. :: Cherchez $E=\{1\}$, $F=\{1,2\}$, $G=\{1\}$. :: Si $f(x)=f(x')$, alors $(g\circ f)(x)=(g\circ f)(x')$, donc $x=x'$. ;; Pour $z\in G$, il existe $x$ avec $g(f(x))=z$ : $f(x)$ est un antécédent de $z$ par $g$. ;; Exemple : $E=G=\{1\}$, $F=\{1,2\}$, $f(1)=1$, $g(1)=g(2)=1$. Alors $g\circ f=\mathrm{id}$ est bijective, mais $f$ n'est pas surjective (2 n'a pas d'antécédent) et $g$ n'est pas injective.
A :: d :: Décomposition en partie paire et impaire :: Montrer que toute fonction $f:\mathbb R\to\mathbb R$ s'écrit de manière unique $f=p+i$ avec $p$ paire et $i$ impaire. Appliquer à $f(x)=e^x$. :: Analyse : évaluez $f(x)$ et $f(-x)$. :: Synthèse : vérifiez que les fonctions trouvées conviennent. :: Analyse : si $f=p+i$, alors $f(-x)=p(x)-i(x)$, donc $p(x)=\dfrac{f(x)+f(-x)}2$ et $i(x)=\dfrac{f(x)-f(-x)}2$ : unicité. ;; Synthèse : ces fonctions sont bien paire et impaire, de somme $f$ : existence. ;; Pour $f(x)=e^x$, on obtient $p=\cosh$ et $i=\sinh$.
A :: m :: Une bijection homographique :: Montrer que $f:\mathbb R\setminus\{1\}\to\mathbb R\setminus\{2\}$, $f(x)=\dfrac{2x+1}{x-1}$ est bijective et déterminer sa réciproque. :: Écrivez $f(x)=2+\dfrac3{x-1}$. :: Résolvez $y=f(x)$ pour $y\neq2$. :: $f(x)=2+\dfrac3{x-1}$ prend ses valeurs dans $\mathbb R\setminus\{2\}$ car $\dfrac3{x-1}\neq0$. ;; Pour $y\neq2$, $y=2+\dfrac3{x-1}$ équivaut à $x-1=\dfrac3{y-2}$, soit $x=\dfrac{y+1}{y-2}$, qui est bien différent de $1$. ;; Chaque $y$ a un unique antécédent : $f$ est bijective et $f^{-1}(y)=\dfrac{y+1}{y-2}$.
A :: d :: Les classes d'une application :: Soit $f:E\to F$. Montrer que $x\sim x'\iff f(x)=f(x')$ est une relation d'équivalence, puis décrire ses classes pour $f:\mathbb Z\to\mathbb Z$, $f(n)=n^2$. :: Les trois propriétés viennent de celles de l'égalité. :: Une classe est l'ensemble des antécédents d'une valeur. :: Réflexive, symétrique et transitive : ces propriétés sont celles de l'égalité des images. ;; La classe de $x$ est l'ensemble des antécédents de $f(x)$. ;; Pour $f(n)=n^2$, la classe de $n$ est $\{n,-n\}$, réduite à $\{0\}$ pour $n=0$.
A :: s :: Compter les applications :: Combien y a-t-il d'applications de $\{1,2,3\}$ dans $\{a,b,c,d\}$, d'injections et de surjections de $\{1,2,3,4\}$ sur $\{a,b,c\}$ ? :: Une application choisit une image par élément. :: Pour les surjections, utilisez le complémentaire et le principe d'inclusion-exclusion. :: Applications de $\{1,2,3\}$ dans $\{a,b,c,d\}$ : $4^3=64$ ; injections : $4\times3\times2=24$. ;; De $\{1,2,3,4\}$ dans $\{a,b,c\}$ : $3^4=81$ applications, aucune injection (4 éléments, 3 images). ;; Surjections : $81-\binom31\,2^4+\binom32\,1^4=81-48+3=36$.
`);

/* ───────── Nombres complexes ───────── */
course({
  id: "l1-complex", title: "Nombres complexes : algèbre, géométrie et racines", category: "Algèbre", level: "L1",
  summary: "Module, conjugué et argument, exponentielle complexe, racines carrées et $n$-ièmes, équations polynomiales, applications à la trigonométrie et à la géométrie du plan.",
  needs: [],
  defs: [
    ["Nombre complexe", R`Un nombre $z=a+ib$ avec $a,b\in\mathbb R$ et $i^2=-1$. On note $\operatorname{Re}z=a$, $\operatorname{Im}z=b$ ; l'ensemble est $\mathbb C$.`],
    ["Conjugué et module", R`$\overline z=a-ib$ et $|z|=\sqrt{a^2+b^2}$, avec $z\overline z=|z|^2$ et $\dfrac1z=\dfrac{\overline z}{|z|^2}$ pour $z\neq0$.`],
    ["Exponentielle complexe", R`Pour $\theta\in\mathbb R$, $e^{i\theta}=\cos\theta+i\sin\theta$. Tout $z\neq0$ s'écrit $z=re^{i\theta}$ avec $r=|z|$ et $\theta$ un argument, défini modulo $2\pi$.`],
    ["Racines carrées", R`Une racine carrée de $Z\in\mathbb C$ est un nombre $\delta$ tel que $\delta^2=Z$. Un complexe non nul en a exactement deux, opposées.`],
    ["Racines n-ièmes de l'unité", R`Les solutions de $z^n=1$ : $\omega_k=e^{2ik\pi/n}$ pour $k=0,\dots,n-1$. On note $\mathbb U_n$ leur ensemble.`],
    ["Interprétation géométrique", R`À $z=a+ib$ correspond le point $M(a,b)$ du plan. $|z-z_0|$ est la distance de $M$ à $M_0$ ; $z\mapsto e^{i\theta}z$ est la rotation de centre $O$ et d'angle $\theta$.`]
  ],
  props: [
    R`$|zw|=|z||w|$, $\overline{zw}=\overline z\,\overline w$, $\arg(zw)=\arg z+\arg w\pmod{2\pi}$.`,
    R`Inégalité triangulaire : $|z+w|\le|z|+|w|$, avec égalité si et seulement si $z$ et $w$ sont positivement liés.`,
    R`Formules d'Euler : $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2$ et $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$.`,
    R`Formule de Moivre : $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ pour $n\in\mathbb Z$.`,
    R`Les solutions de $z^n=Z=re^{i\varphi}$ sont $r^{1/n}e^{i(\varphi+2k\pi)/n}$ pour $k=0,\dots,n-1$ : $n$ solutions exactement.`,
    R`Pour $az^2+bz+c=0$ ($a\neq0$) et $\delta^2=\Delta=b^2-4ac$, les solutions sont $\dfrac{-b\pm\delta}{2a}$ ; leur somme est $-\dfrac ba$ et leur produit $\dfrac ca$.`
  ],
  theorems: [
    ["Racines n-ièmes de l'unité", R`L'équation $z^n=1$ a exactement $n$ solutions $\omega_k=e^{2ik\pi/n}$, $0\le k\le n-1$. Pour $n\ge2$, leur somme est nulle.`, [
      ["Solutions", R`Si $z=re^{i\theta}$, $z^n=1$ équivaut à $r^n=1$ et $n\theta\equiv0\pmod{2\pi}$, donc $r=1$ et $\theta=\dfrac{2k\pi}n$.`],
      ["Nombre de solutions", R`Les valeurs $k=0,\dots,n-1$ donnent $n$ nombres distincts ; $k$ et $k+n$ donnent le même.`],
      ["Somme", R`$\sum_{k=0}^{n-1}\omega_1^k=\dfrac{1-\omega_1^n}{1-\omega_1}=0$ car $\omega_1^n=1$ et $\omega_1\neq1$ pour $n\ge2$.`]]],
    ["Inégalité triangulaire", R`Pour tous complexes $z,w$, $|z+w|\le|z|+|w|$.`, [
      ["Développement", R`$|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)$.`],
      ["Majoration", R`$\operatorname{Re}(z\overline w)\le|z\overline w|=|z||w|$.`],
      ["Conclusion", R`$|z+w|^2\le(|z|+|w|)^2$ ; la racine carrée est croissante.`]]],
    ["Formule de Moivre", R`Pour $\theta\in\mathbb R$ et $n\in\mathbb N$, $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$.`, [
      ["Initialisation", R`Pour $n=0$ les deux membres valent $1$.`],
      ["Hérédité", R`Si la formule est vraie au rang $n$, alors $(\cos\theta+i\sin\theta)^{n+1}=(\cos n\theta+i\sin n\theta)(\cos\theta+i\sin\theta)$.`],
      ["Formules d'addition", R`Ce produit vaut $\cos(n\theta+\theta)+i\sin(n\theta+\theta)$ par les formules d'addition.`]]],
    ["Équation du second degré dans ℂ", R`Soit $a\neq0$ et $\delta$ une racine carrée de $\Delta=b^2-4ac$. Les solutions de $az^2+bz+c=0$ sont $\dfrac{-b+\delta}{2a}$ et $\dfrac{-b-\delta}{2a}$.`, [
      ["Forme canonique", R`$az^2+bz+c=a\left[\left(z+\dfrac b{2a}\right)^2-\dfrac\Delta{4a^2}\right]$.`],
      ["Factorisation", R`Comme $\Delta=\delta^2$, cela vaut $a\left(z+\dfrac b{2a}-\dfrac\delta{2a}\right)\left(z+\dfrac b{2a}+\dfrac\delta{2a}\right)$.`],
      ["Conclusion", R`Un produit est nul si et seulement si l'un de ses facteurs l'est : on lit les deux solutions.`]]]
  ],
  sections: [
    ["Forme algébrique et conjugué", R`On calcule avec $i^2=-1$ comme avec les polynômes. Pour un quotient, on multiplie numérateur et dénominateur par le conjugué du dénominateur. Le conjugué transforme sommes et produits en sommes et produits : c'est la clé pour montrer qu'un nombre est réel ($z=\overline z$) ou imaginaire pur ($z=-\overline z$).`],
    ["Module et argument", R`Le module est une distance ; il est multiplicatif. L'argument se lit sur le cercle trigonométrique : pour $a+ib$, on cherche $\theta$ tel que $\cos\theta=a/r$ et $\sin\theta=b/r$. Attention : $\arctan(b/a)$ ne donne l'argument que pour $a>0$.`],
    ["L'exponentielle complexe", R`La notation $e^{i\theta}$ transforme produits et puissances en sommes d'angles : $e^{i\theta}e^{i\varphi}=e^{i(\theta+\varphi)}$ et $(e^{i\theta})^n=e^{in\theta}$. C'est l'outil pour la trigonométrie : linéarisation, formules d'addition, sommes de cosinus.`],
    ["Racines carrées sous forme algébrique", R`Pour $\delta=a+ib$ avec $\delta^2=x+iy$, on résout $a^2-b^2=x$, $2ab=y$ et $a^2+b^2=|x+iy|$. On obtient $a^2$ et $b^2$ ; le signe de $ab$ est celui de $y$.`],
    ["Racines n-ièmes", R`Pour $z^n=Z$, on passe en forme polaire : module $r^{1/n}$, arguments $(\varphi+2k\pi)/n$. Les solutions forment un polygone régulier à $n$ côtés inscrit dans le cercle de rayon $r^{1/n}$. Pour $Z=1$, leur somme est nulle, d'où des identités sur les cosinus.`],
    ["Équations polynomiales", R`Le second degré se résout toujours dans $\mathbb C$ avec une racine carrée de $\Delta$. Pour les équations de degré supérieur, on cherche une racine évidente ou on se ramène à $z^n=Z$ par un changement d'inconnue. Les relations somme-produit relient coefficients et racines.`],
    ["Géométrie du plan", R`Distance : $AB=|b-a|$. Milieu : $\dfrac{a+b}2$. Alignement : $\dfrac{c-a}{b-a}\in\mathbb R$. Orthogonalité : ce quotient est imaginaire pur. Rotation de centre $\omega$ et d'angle $\theta$ : $z\mapsto\omega+e^{i\theta}(z-\omega)$. Triangle équilatéral : un quotient égal à $e^{\pm i\pi/3}$.`],
    ["Erreurs fréquentes", R`Écrire $\sqrt{-1}\sqrt{-1}=\sqrt{1}$ (la racine n'est pas définie sur $\mathbb C$) ; confondre $|z|^2$ et $z^2$ ; donner un argument sans vérifier le quadrant ; oublier la deuxième racine d'une équation ; additionner les arguments dans une somme au lieu d'un produit.`]
  ],
  methods: [
    R`Quotient : multiplier par le conjugué du dénominateur.`,
    R`Argument : calculer le module, puis $\cos\theta$ et $\sin\theta$ ; ne pas utiliser $\arctan$ aveuglément.`,
    R`Puissances et racines : passer en forme exponentielle.`,
    R`Lieu géométrique : poser $z=x+iy$ et traduire en équation de $x$ et $y$, ou raisonner par distances.`
  ],
  errors: [
    R`Utiliser $\arctan(b/a)$ pour tout $a+ib$.`,
    R`Oublier une des $n$ racines $n$-ièmes.`,
    R`Écrire $|z+w|=|z|+|w|$.`
  ],
  counter: [
    R`$|1+i|=\sqrt2\neq2=|1|+|i|$ : l'inégalité triangulaire est stricte ici.`,
    R`Pour $z=-1+i$, $\arctan(b/a)=\arctan(-1)=-\frac\pi4$, mais un argument de $z$ est $\frac{3\pi}4$.`
  ],
  example: R`$1+i=\sqrt2\,e^{i\pi/4}$, donc $(1+i)^8=16e^{2i\pi}=16$.`,
  cards: [["Formule d'Euler", "cos θ = (e^(iθ) + e^(−iθ))/2 ; sin θ = (e^(iθ) − e^(−iθ))/(2i)."], ["Module du produit", "|zw| = |z||w| ; arg(zw) = arg z + arg w."], ["Racines n-ièmes de l'unité", "e^(2ikπ/n), k = 0, …, n−1 ; leur somme est nulle."], ["Inégalité triangulaire", "|z + w| ≤ |z| + |w|."], ["Second degré dans ℂ", "Solutions (−b ± δ)/(2a), avec δ² = b² − 4ac."]],
  auto: [
    [R`Calculer $(1+i)(1-i)$.`, R`$2$`],
    [R`Module de $3-4i$ ?`, R`$5$`],
    [R`Forme exponentielle de $i$ ?`, R`$e^{i\pi/2}$`],
    [R`Combien de solutions complexes a $z^5=1$ ?`, R`$5$`],
    [R`$e^{i\pi}$ ?`, R`$-1$`],
    [R`Conjugué de $2-3i$ ?`, R`$2+3i$`],
    [R`Racines carrées de $-4$ ?`, R`$2i$ et $-2i$`]
  ]
});

fill("l1-complex", R`
I :: m :: Équation du second degré dans ℂ :: Résoudre dans $\mathbb C$ l'équation $z^2-3z+3+i=0$. :: Calculez le discriminant. :: Cherchez une racine carrée de $\Delta$ sous la forme $a+ib$. :: $\Delta=9-4(3+i)=-3-4i$. ;; On remarque que $(1-2i)^2=1-4i-4=-3-4i$ : $\delta=1-2i$ est une racine carrée de $\Delta$. ;; $z=\dfrac{3\pm(1-2i)}2$ donne $z_1=2-i$ et $z_2=1+i$. ;; L'ensemble des solutions est $\{1+i,\ 2-i\}$ ; la somme vaut $3$ et le produit $3+i$, comme prévu.
F :: a :: Produit de deux complexes :: Calculer $(2+3i)(1-i)$ sous forme algébrique. :: Développez comme dans un polynôme. :: Remplacez $i^2$ par $-1$. :: $(2+3i)(1-i)=2-2i+3i-3i^2$. ;; $=2+i+3=5+i$.
F :: a :: Conjugué, module et inverse :: Pour $z=3-4i$, calculer $\overline z$, $|z|$ et $\dfrac1z$. :: $\dfrac1z=\dfrac{\overline z}{|z|^2}$. :: $|z|^2=a^2+b^2$. :: $\overline z=3+4i$. ;; $|z|=\sqrt{9+16}=5$. ;; $\dfrac1z=\dfrac{3+4i}{25}=\dfrac3{25}+\dfrac4{25}i$.
F :: a :: Forme exponentielle de 1 + i :: Donner le module, un argument et la forme exponentielle de $1+i$. :: Le module vaut $\sqrt{1+1}$. :: $\cos\theta=\sin\theta=\dfrac1{\sqrt2}$. :: $|1+i|=\sqrt2$. ;; $\cos\theta=\sin\theta=\dfrac{\sqrt2}2$ donne $\theta=\dfrac\pi4$. ;; Donc $1+i=\sqrt2\,e^{i\pi/4}$.
F :: a :: Une puissance :: Écrire $z=-1+i\sqrt3$ sous forme exponentielle et calculer $z^3$. :: Calculez $|z|$ puis un argument. :: $e^{2i\pi}=1$. :: $|z|=\sqrt{1+3}=2$ ; $\cos\theta=-\dfrac12$ et $\sin\theta=\dfrac{\sqrt3}2$ donnent $\theta=\dfrac{2\pi}3$. ;; $z=2e^{2i\pi/3}$, donc $z^3=8e^{2i\pi}=8$.
F :: a :: Racines carrées de −9 :: Résoudre $z^2=-9$ dans $\mathbb C$. :: Écrivez $-9=9i^2$. :: Il y a deux solutions opposées. :: $z^2=-9=(3i)^2$. ;; Donc $z=3i$ ou $z=-3i$.
F :: a :: Racines cubiques de l'unité :: Résoudre $z^3=1$ dans $\mathbb C$ et vérifier que la somme des solutions est nulle. :: Les solutions sont $e^{2ik\pi/3}$. :: Écrivez $j=e^{2i\pi/3}$ sous forme algébrique. :: Les solutions sont $1$, $j=e^{2i\pi/3}=-\dfrac12+\dfrac{\sqrt3}2i$ et $j^2=e^{4i\pi/3}=-\dfrac12-\dfrac{\sqrt3}2i$. ;; Leur somme est $1-\dfrac12-\dfrac12+i\left(\dfrac{\sqrt3}2-\dfrac{\sqrt3}2\right)=0$.
F :: a :: Un quotient :: Calculer $\dfrac{1+2i}{3-i}$ sous forme algébrique. :: Multipliez par le conjugué du dénominateur. :: $(3-i)(3+i)=10$. :: $\dfrac{1+2i}{3-i}=\dfrac{(1+2i)(3+i)}{(3-i)(3+i)}=\dfrac{3+i+6i+2i^2}{10}$. ;; $=\dfrac{1+7i}{10}$.
I :: m :: Une puissance de quotient :: Calculer $\dfrac{(1+i\sqrt3)^6}{(1-i)^4}$. :: Passez en forme exponentielle. :: $1+i\sqrt3=2e^{i\pi/3}$ et $1-i=\sqrt2e^{-i\pi/4}$. :: $(1+i\sqrt3)^6=2^6e^{2i\pi}=64$. ;; $(1-i)^4=(\sqrt2)^4e^{-i\pi}=-4$. ;; Le quotient vaut $\dfrac{64}{-4}=-16$.
I :: m :: Une équation avec le conjugué :: Résoudre $\overline z=z^2$ dans $\mathbb C$. :: Prenez le module des deux membres. :: Pour $|z|=1$, écrivez $z=e^{i\theta}$. :: En prenant les modules, $|z|=|z|^2$, donc $z=0$ ou $|z|=1$. ;; Si $z=e^{i\theta}$, l'équation devient $e^{-i\theta}=e^{2i\theta}$, soit $e^{3i\theta}=1$ : $z$ est une racine cubique de l'unité. ;; L'ensemble des solutions est $\{0,1,j,j^2\}$.
I :: m :: Linéariser cos³θ :: Exprimer $\cos^3\theta$ à l'aide de $\cos\theta$ et $\cos3\theta$. :: Utilisez la formule d'Euler et la formule du binôme. :: Regroupez $e^{3i\theta}$ avec $e^{-3i\theta}$. :: $\cos^3\theta=\dfrac{(e^{i\theta}+e^{-i\theta})^3}8=\dfrac{e^{3i\theta}+3e^{i\theta}+3e^{-i\theta}+e^{-3i\theta}}8$. ;; $=\dfrac{2\cos3\theta+6\cos\theta}8$. ;; Donc $\cos^3\theta=\dfrac{\cos3\theta+3\cos\theta}4$.
I :: m :: Racines carrées de 3 + 4i :: Déterminer les racines carrées de $3+4i$ sous forme algébrique. :: Posez $\delta=a+ib$ et écrivez $\delta^2=3+4i$. :: Utilisez aussi $|\delta|^2=|3+4i|=5$. :: Avec $\delta=a+ib$ : $a^2-b^2=3$, $2ab=4$ et $a^2+b^2=5$. ;; On obtient $a^2=4$ et $b^2=1$, avec $ab>0$ : $\delta=2+i$ ou $\delta=-2-i$. ;; Vérification : $(2+i)^2=4+4i-1=3+4i$.
I :: a :: Racines quatrièmes de −4 :: Résoudre $z^4=-4$ dans $\mathbb C$. :: Écrivez $-4=4e^{i\pi}$. :: Le module des solutions est $\sqrt2$. :: $-4=4e^{i\pi}$ : les solutions ont pour module $4^{1/4}=\sqrt2$ et pour arguments $\dfrac{\pi+2k\pi}4$, $k=0,1,2,3$. ;; Elles valent $\sqrt2e^{i\pi/4}=1+i$, $\sqrt2e^{3i\pi/4}=-1+i$, $\sqrt2e^{5i\pi/4}=-1-i$ et $\sqrt2e^{7i\pi/4}=1-i$. ;; L'ensemble des solutions est $\{1+i,\ -1+i,\ -1-i,\ 1-i\}$.
I :: m :: Un lieu géométrique :: Déterminer l'ensemble des points $M(z)$ tels que $|z-1|=|z+i|$. :: Traduisez avec des distances. :: Ou posez $z=x+iy$. :: $|z-1|=|z+i|$ signifie que $M$ est équidistant des points d'affixes $1$ et $-i$. ;; En posant $z=x+iy$ : $(x-1)^2+y^2=x^2+(y+1)^2$, soit $-2x+1=2y+1$. ;; L'ensemble est la droite d'équation $y=-x$, médiatrice du segment joignant les points d'affixes $1$ et $-i$.
I :: d :: L'identité du parallélogramme :: Montrer que $|z+1|^2+|z-1|^2=2(|z|^2+1)$ pour tout complexe $z$. :: Développez $|u|^2=u\overline u$. :: Les termes croisés se compensent. :: $|z+1|^2=(z+1)(\overline z+1)=|z|^2+z+\overline z+1$. ;; $|z-1|^2=(z-1)(\overline z-1)=|z|^2-z-\overline z+1$. ;; En additionnant, $|z+1|^2+|z-1|^2=2|z|^2+2$.
I :: m :: Une valeur exacte de cos(π/12) :: Calculer $\cos\dfrac\pi{12}$ à l'aide de $\dfrac\pi3-\dfrac\pi4$. :: Formule d'addition du cosinus. :: Valeurs de $\cos$ et $\sin$ en $\frac\pi3$ et $\frac\pi4$. :: $\cos\left(\dfrac\pi3-\dfrac\pi4\right)=\cos\dfrac\pi3\cos\dfrac\pi4+\sin\dfrac\pi3\sin\dfrac\pi4$. ;; $=\dfrac12\cdot\dfrac{\sqrt2}2+\dfrac{\sqrt3}2\cdot\dfrac{\sqrt2}2=\dfrac{\sqrt2+\sqrt6}4$. ;; Donc $\cos\dfrac\pi{12}=\dfrac{\sqrt2+\sqrt6}4$.
I :: a :: Utiliser 1 + j + j² = 0 :: Soit $j=e^{2i\pi/3}$. Calculer $(1+j)^3$ puis $1+j^2$ en fonction de $j$. :: $1+j+j^2=0$. :: $j^3=1$. :: Comme $1+j+j^2=0$, $1+j=-j^2$. ;; $(1+j)^3=(-j^2)^3=-j^6=-(j^3)^2=-1$. ;; De même $1+j^2=-j$.
A :: s :: Une somme de cosinus :: Montrer que $\cos\dfrac{2\pi}5+\cos\dfrac{4\pi}5=-\dfrac12$. :: Utilisez la somme des racines cinquièmes de l'unité. :: Prenez la partie réelle. :: $\sum_{k=0}^4e^{2ik\pi/5}=0$ (somme des racines cinquièmes de l'unité). ;; Parties réelles : $1+\cos\dfrac{2\pi}5+\cos\dfrac{4\pi}5+\cos\dfrac{6\pi}5+\cos\dfrac{8\pi}5=0$. ;; Or $\cos\dfrac{6\pi}5=\cos\dfrac{4\pi}5$ et $\cos\dfrac{8\pi}5=\cos\dfrac{2\pi}5$ : $1+2\left(\cos\dfrac{2\pi}5+\cos\dfrac{4\pi}5\right)=0$, d'où le résultat.
A :: d :: Cas d'égalité dans l'inégalité triangulaire :: Montrer que $|z+w|\le|z|+|w|$ pour tous complexes, et que l'égalité a lieu si et seulement si l'un des deux est un multiple réel positif de l'autre. :: Développez $|z+w|^2$. :: L'égalité demande $\operatorname{Re}(z\overline w)=|z\overline w|$. :: $|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\overline w)\le|z|^2+|w|^2+2|z||w|=(|z|+|w|)^2$, d'où l'inégalité. ;; L'égalité équivaut à $\operatorname{Re}(z\overline w)=|z\overline w|$, c'est-à-dire à $z\overline w\in\mathbb R_+$. ;; Si $w\neq0$, cela revient à $\dfrac zw=\dfrac{z\overline w}{|w|^2}\in\mathbb R_+$ : $z$ est un multiple réel positif de $w$ (et le cas $w=0$ est trivial).
A :: m :: Somme de cosinus en progression :: Calculer $S_n(\theta)=\sum_{k=0}^n\cos k\theta$ pour $\theta\notin2\pi\mathbb Z$. :: $S_n=\operatorname{Re}\sum_{k=0}^ne^{ik\theta}$. :: Mettez le quotient sous forme symétrique avec $e^{i\theta/2}$. :: $\sum_{k=0}^ne^{ik\theta}=\dfrac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}$. ;; En factorisant par les demi-angles : $\dfrac{e^{i(n+1)\theta/2}\cdot2i\sin\frac{(n+1)\theta}2}{e^{i\theta/2}\cdot2i\sin\frac\theta2}=e^{in\theta/2}\dfrac{\sin\frac{(n+1)\theta}2}{\sin\frac\theta2}$. ;; En prenant la partie réelle, $S_n(\theta)=\cos\dfrac{n\theta}2\cdot\dfrac{\sin\frac{(n+1)\theta}2}{\sin\frac\theta2}$.
A :: m :: Un triangle équilatéral :: Montrer que les points d'affixes $1$, $j$ et $j^2$ forment un triangle équilatéral, avec $j=e^{2i\pi/3}$. :: Calculez les trois distances. :: Utilisez $j^3=1$ et $|j|=1$. :: $|j-1|^2=(\cos\frac{2\pi}3-1)^2+\sin^2\frac{2\pi}3=\left(-\frac32\right)^2+\frac34=3$. ;; $|j^2-j|=|j||j-1|=|j-1|$ et $|1-j^2|=|j^3-j^2|=|j^2||j-1|=|j-1|$. ;; Les trois côtés mesurent $\sqrt3$ : le triangle est équilatéral.
A :: d :: Une équation avec un quotient :: Résoudre dans $\mathbb C\setminus\{1\}$ l'équation $\left(\dfrac{z+1}{z-1}\right)^3=1$. :: Posez $u=\dfrac{z+1}{z-1}$. :: Exprimez $z$ en fonction de $u$. :: Posons $u=\dfrac{z+1}{z-1}$ : on doit avoir $u^3=1$, donc $u\in\{1,j,j^2\}$. ;; $u=1$ est impossible : $z+1=z-1$ n'a pas de solution. ;; Pour $u\neq1$, $z=\dfrac{u+1}{u-1}$. Avec $u=e^{i\varphi}$, $\dfrac{e^{i\varphi}+1}{e^{i\varphi}-1}=\dfrac{2\cos(\varphi/2)}{2i\sin(\varphi/2)}=-i\cot\dfrac\varphi2$. ;; Pour $\varphi=\dfrac{2\pi}3$ : $z=-i\cot\dfrac\pi3=-\dfrac i{\sqrt3}$ ; pour $\varphi=\dfrac{4\pi}3$ : $z=-i\cot\dfrac{2\pi}3=\dfrac i{\sqrt3}$. Les solutions sont $\pm\dfrac{i}{\sqrt3}$.
A :: d :: Moivre par récurrence :: Démontrer par récurrence que $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ pour tout $n\in\mathbb N$, puis exprimer $\cos3\theta$ en fonction de $\cos\theta$. :: Utilisez les formules d'addition pour l'hérédité. :: Pour $n=3$, prenez la partie réelle du binôme. :: Pour $n=0$, les deux membres valent $1$. ;; Si la formule est vraie au rang $n$, alors $(\cos\theta+i\sin\theta)^{n+1}=(\cos n\theta+i\sin n\theta)(\cos\theta+i\sin\theta)=\cos(n+1)\theta+i\sin(n+1)\theta$ par les formules d'addition. ;; Pour $n=3$, $\cos3\theta=\operatorname{Re}(\cos\theta+i\sin\theta)^3=\cos^3\theta-3\cos\theta\sin^2\theta$. ;; Avec $\sin^2\theta=1-\cos^2\theta$ : $\cos3\theta=4\cos^3\theta-3\cos\theta$.
`);
})();
