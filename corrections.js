/* Corrections réécrites : hypothèses, propriété citée, calculs détaillés et conclusion.
   Une ligne par exercice : identifiant ¦ étape ;; étape. Chargé après les chaînes d’exercices. */
(() => {
"use strict";
const DATA = String.raw`
c-limits-0 ¦ **Écart à la limite devinée.** Pour tout $n\ge0$ : $u_n-\dfrac12=\dfrac{2(n+\sin n)-(2n+1)}{2(2n+1)}=\dfrac{2\sin n-1}{2(2n+1)}$. ;; **Majoration.** Comme $-1\le\sin n\le1$, on a $|2\sin n-1|\le3$, donc $\left|u_n-\dfrac12\right|\le\dfrac{3}{4n+2}$. ;; **Conclusion.** Le majorant tend vers $0$ : par comparaison, $(u_n)$ converge et $\lim u_n=\dfrac12$.
c-limits-1 ¦ **Encadrement.** Pour $n\ge1$, on a $n+1>n>0$, donc $0\le\dfrac{\sqrt n}{n+1}\le\dfrac{\sqrt n}{n}=\dfrac1{\sqrt n}$. ;; **Théorème des gendarmes.** Comme $\dfrac1{\sqrt n}\to0$, la suite tend vers $0$.
c-limits-2 ¦ **Forme indéterminée.** La différence $n^2-n$ est de la forme $\infty-\infty$ : on factorise, $n^2-n=n(n-1)$. ;; **Produit.** $n\to+\infty$ et $n-1\to+\infty$, donc par produit $n^2-n\to+\infty$.
c-limits-3 ¦ **Terme perturbateur.** Pour $n\ge1$ : $\left|\dfrac{(-1)^n}n\right|=\dfrac1n$, qui tend vers $0$. ;; **Conséquence.** Donc $\dfrac{(-1)^n}{n}\to0$ (théorème des gendarmes), même si son signe alterne. ;; **Somme.** $1+\dfrac{(-1)^n}{n}\to1$.
c-limits-4 ¦ **Rangs pairs.** $u_{2n}=\dfrac{2n}{2n+1}\to1$. ;; **Rangs impairs.** $u_{2n+1}=-\dfrac{2n+1}{2n+2}\to-1$. ;; **Conclusion.** Si $(u_n)$ convergeait vers $\ell$, toutes ses suites extraites tendraient vers $\ell$. Comme $1\neq-1$, la suite diverge.
c-continuity-1 ¦ **Fonctions usuelles.** $x\mapsto x^2$ est continue sur $\mathbb R$, et $t\mapsto e^t$ est continue sur $\mathbb R$. ;; **Composition.** La composée $x\mapsto e^{x^2}$ de deux fonctions continues est définie et continue sur tout $\mathbb R$.
c-continuity-2 ¦ **Simplification.** Pour $x\neq1$ : $\dfrac{x^2-1}{x-1}=\dfrac{(x-1)(x+1)}{x-1}=x+1$. ;; **Limite.** Cette expression tend vers $2$ quand $x\to1$ : la limite existe et est finie. ;; **Prolongement.** La fonction égale au quotient pour $x\neq1$ et valant $2$ en $1$ est continue en $1$.
c-continuity-3 ¦ **À gauche.** Pour $x\in[0,1[$, $\lfloor x\rfloor=0$, donc la limite à gauche en $1$ vaut $0$. ;; **À droite.** Pour $x\in[1,2[$, $\lfloor x\rfloor=1$, donc la limite à droite vaut $1$. ;; **Conclusion.** Les deux limites diffèrent : la partie entière n'est pas continue en $1$.
c-continuity-5 ¦ **Limite usuelle.** $\dfrac{\sin x}{x}=\dfrac{\sin x-\sin0}{x-0}$ est le taux d'accroissement de $\sin$ en $0$. ;; **Dérivabilité.** Il tend donc vers $\sin'(0)=\cos0=1$. ;; **Prolongement.** En posant la valeur $1$ en $0$, on obtient une fonction continue sur $\mathbb R$.
c-continuity-6 ¦ **Domaine.** $x\ln x$ est définie pour $x>0$ : on étudie la limite à droite en $0$. ;; **Croissances comparées.** $\lim_{x\to0^+}x\ln x=0$. ;; **Prolongement.** En posant la valeur $0$ en $0$, la fonction devient continue à droite en $0$.
c-continuity-10 ¦ **Fonction auxiliaire.** Posons $g(x)=f(x)-x$, continue sur $[0,1]$ comme différence de fonctions continues. ;; **Signes aux bornes.** $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$, puisque $f$ est à valeurs dans $[0,1]$. ;; **Valeurs intermédiaires.** $0$ est compris entre $g(1)$ et $g(0)$ : il existe $c\in[0,1]$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$.
c-continuity-11 ¦ **Variations.** $x\mapsto x^2$ décroît sur $[-1,0]$ puis croît sur $[0,2]$. ;; **Extremums.** Le minimum est $f(0)=0$ ; le maximum est le plus grand de $f(-1)=1$ et $f(2)=4$. ;; **Image.** La fonction étant continue, l'image est le segment $[0,4]$, et non $[1,4]$.
m4-11 ¦ **Cas trivial.** Si $a=b$, les deux membres sont nuls. ;; **Accroissements finis.** Si $a<b$, $\exp$ est continue sur $[a,b]$ et dérivable sur $]a,b[$ : il existe $c\in\,]a,b[$ tel que $e^b-e^a=e^c(b-a)$. ;; **Majoration.** $\exp$ est croissante et $c<b$, donc $e^c\le e^b$. Comme $b-a>0$ et $e^b-e^a\ge0$, on obtient $|e^b-e^a|\le e^b(b-a)$.
c-derivative-0 ¦ **En zéro.** Pour $x\neq0$ : $\dfrac{f(x)-f(0)}{x}=x\sin\dfrac1x$, et $\left|x\sin\dfrac1x\right|\le|x|\to0$. Donc $f$ est dérivable en $0$ et $f'(0)=0$. ;; **Ailleurs.** Pour $x\neq0$, par produit et composition : $f'(x)=2x\sin\dfrac1x-\cos\dfrac1x$. ;; **Continuité de la dérivée.** $2x\sin\dfrac1x\to0$, mais $\cos\dfrac1x$ n'a pas de limite en $0$ (elle vaut $1$ en $\dfrac1{2k\pi}$ et $-1$ en $\dfrac1{(2k+1)\pi}$). ;; **Conclusion.** $f$ est dérivable sur $\mathbb R$ mais $f'$ n'est pas continue en $0$.
c-derivative-1 ¦ **Dérivée de la réciproque.** $\tan$ est une bijection dérivable de $\left]-\dfrac\pi2,\dfrac\pi2\right[$ sur $\mathbb R$, de dérivée $1+\tan^2$ qui ne s'annule pas. ;; **Formule.** $\arctan'(x)=\dfrac1{\tan'(\arctan x)}=\dfrac1{1+\tan^2(\arctan x)}$. ;; **Résultat.** Pour tout réel $x$ : $\arctan'(x)=\dfrac1{1+x^2}$.
c-derivative-2 ¦ **Domaine.** Sur $\left]-\dfrac\pi2,\dfrac\pi2\right[$, $\cos x>0$ : $\ln(\cos x)$ est bien définie et dérivable. ;; **Composition.** $(\ln u)'=\dfrac{u'}{u}$ avec $u=\cos x$ et $u'=-\sin x$. ;; **Résultat.** La dérivée est $\dfrac{-\sin x}{\cos x}=-\tan x$.
c-derivative-3 ¦ **Taux d'accroissement.** Pour $h\neq0$, il vaut $\dfrac{|h|-0}{h}$. ;; **De chaque côté.** Il vaut $1$ si $h>0$ et $-1$ si $h<0$. ;; **Conclusion.** Les limites à droite et à gauche diffèrent : $|x|$ n'est pas dérivable en $0$, bien qu'elle y soit continue.
c-derivative-4 ¦ **Composition.** $e^{\sin x}=e^{u(x)}$ avec $u=\sin$, dérivable sur $\mathbb R$ et $u'(x)=\cos x$. ;; **Formule.** $(e^u)'=u'e^u$. ;; **Résultat.** La dérivée est $\cos x\,e^{\sin x}$.
c-derivative-5 ¦ **Bijection.** $f'(x)=3x^2+1>0$ : $f$ est continue et strictement croissante, donc réalise une bijection de $\mathbb R$ sur $\mathbb R$. ;; **Antécédent.** $f(1)=1+1=2$, donc $f^{-1}(2)=1$. ;; **Dérivée de la réciproque.** Comme $f'(1)=4\neq0$ : $(f^{-1})'(2)=\dfrac1{f'(1)}=\dfrac14$.
c-derivative-6 ¦ **Hypothèse de récurrence.** Notons $P(n)$ : la dérivée $n$-ième de $xe^x$ est $(x+n)e^x$. ;; **Initialisation.** Pour $n=0$, $(x+0)e^x=xe^x$. ;; **Hérédité.** Si $P(n)$ est vraie, en dérivant le produit : $\big((x+n)e^x\big)'=e^x+(x+n)e^x=(x+n+1)e^x$. ;; **Conclusion.** Pour tout $n\in\mathbb N$, la dérivée $n$-ième est $(x+n)e^x$.
c-derivative-7 ¦ **Cas trivial.** Si $a=b$, les deux membres sont nuls. ;; **Accroissements finis.** Sinon, $\sin$ est dérivable sur $\mathbb R$ : il existe $c$ strictement entre $a$ et $b$ tel que $\sin a-\sin b=\cos c\,(a-b)$. ;; **Majoration.** Comme $|\cos c|\le1$, on obtient $|\sin a-\sin b|=|\cos c|\,|a-b|\le|a-b|$.
c-derivative-8 ¦ **Écriture exponentielle.** Pour $x>0$, par définition $x^x=e^{x\ln x}$. ;; **Dérivée de l'exposant.** $(x\ln x)'=\ln x+x\times\dfrac1x=\ln x+1$. ;; **Résultat.** $(x^x)'=(\ln x+1)\,x^x$. La règle $(x^n)'=nx^{n-1}$ ne s'applique pas : l'exposant varie.
c-integrals-0 ¦ **Intégration par parties.** Avec $u=\arctan x$ et $v'=1$, fonctions de classe $\mathcal C^1$ sur $[0,1]$ : $\int_0^1\arctan x\,dx=[x\arctan x]_0^1-\int_0^1\dfrac{x}{1+x^2}dx$. ;; **Seconde intégrale.** $\int_0^1\dfrac{x}{1+x^2}dx=\left[\dfrac12\ln(1+x^2)\right]_0^1=\dfrac{\ln2}{2}$. ;; **Résultat.** $\arctan1=\dfrac\pi4$, donc l'intégrale vaut $\dfrac\pi4-\dfrac{\ln2}{2}$.
c-integrals-1 ¦ **Primitive.** Une primitive de $x\mapsto e^{2x}$ est $x\mapsto\dfrac{e^{2x}}{2}$ (on divise par la dérivée de $2x$). ;; **Évaluation.** $\left[\dfrac{e^{2x}}2\right]_0^1=\dfrac{e^2}{2}-\dfrac12=\dfrac{e^2-1}{2}$.
c-integrals-2 ¦ **Continuité.** Sur $\left[0,\dfrac\pi4\right]$, $\cos x\neq0$ : l'intégrande est continue. ;; **Primitive.** $(\tan x)'=\dfrac1{\cos^2x}$. ;; **Évaluation.** $\tan\dfrac\pi4-\tan0=1$.
c-integrals-3 ¦ **Primitive usuelle.** $(\arctan x)'=\dfrac1{1+x^2}$. ;; **Évaluation.** $\int_0^1\dfrac{dx}{1+x^2}=\arctan1-\arctan0=\dfrac\pi4$.
c-integrals-4 ¦ **Définition.** La valeur moyenne de $f$ sur $[a,b]$ est $\dfrac1{b-a}\int_a^bf$. ;; **Intégrale.** $\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=1+1=2$. ;; **Résultat.** La valeur moyenne est $\dfrac2\pi$.
c-integrals-5 ¦ **Chasles.** On coupe en $0$, où $|x|$ change d'expression : $\int_{-1}^2|x|\,dx=\int_{-1}^0(-x)\,dx+\int_0^2x\,dx$. ;; **Calcul.** $\int_{-1}^0(-x)\,dx=\dfrac12$ et $\int_0^2x\,dx=2$. ;; **Résultat.** La somme vaut $\dfrac52$.
c-integrals-6 ¦ **Changement de variable.** Posons $x=\sin t$, $t\in\left[0,\dfrac\pi2\right]$, application de classe $\mathcal C^1$ ; alors $dx=\cos t\,dt$ et $\sqrt{1-\sin^2t}=\cos t$ car $\cos t\ge0$. ;; **Intégrale.** On obtient $\int_0^{\pi/2}\cos^2t\,dt=\int_0^{\pi/2}\dfrac{1+\cos2t}{2}dt=\dfrac\pi4$. ;; **Interprétation.** C'est l'aire d'un quart du disque unité.
c-integrals-7 ¦ **Forme $\dfrac{u'}{2\sqrt u}$.** Avec $u=1+x^2>0$ et $u'=2x$ : $\dfrac{x}{\sqrt{1+x^2}}=\dfrac{u'}{2\sqrt u}=(\sqrt u)'$. ;; **Évaluation.** $\left[\sqrt{1+x^2}\right]_0^1=\sqrt2-1$.
c-integrals-8 ¦ **Intégration par parties.** $u=\ln x$, $v'=x$, de classe $\mathcal C^1$ sur $[1,e]$ : $\int_1^ex\ln x\,dx=\left[\dfrac{x^2}2\ln x\right]_1^e-\int_1^e\dfrac x2\,dx$. ;; **Calcul.** Le crochet vaut $\dfrac{e^2}{2}$ et la seconde intégrale $\dfrac{e^2-1}{4}$. ;; **Résultat.** $\dfrac{e^2}2-\dfrac{e^2-1}4=\dfrac{e^2+1}{4}$.
c-integrals-9 ¦ **Éléments simples.** Sur $[0,1]$ : $\dfrac1{(x+1)(x+2)}=\dfrac1{x+1}-\dfrac1{x+2}$. ;; **Primitive.** $x\mapsto\ln\dfrac{x+1}{x+2}$, les deux facteurs étant positifs. ;; **Évaluation.** $\ln\dfrac23-\ln\dfrac12=\ln\dfrac43$.
c-integrals-10 ¦ **Linéarisation.** Pour tout réel $x$ : $\sin^2x=\dfrac{1-\cos2x}{2}$. ;; **Intégration.** $\int_0^\pi\sin^2x\,dx=\left[\dfrac x2-\dfrac{\sin2x}{4}\right]_0^\pi$. ;; **Résultat.** $\sin(2\pi)=0$, donc l'intégrale vaut $\dfrac\pi2$.
c-integrals-11 ¦ **Parité.** Notons $f(x)=\dfrac{x^3}{1+x^2}$ : $f(-x)=-f(x)$, donc $f$ est impaire et continue. ;; **Intervalle symétrique.** En posant $x\mapsto-x$ sur $[-2,0]$, on obtient $\int_{-2}^0f=-\int_0^2f$. ;; **Conclusion.** L'intégrale sur $[-2,2]$ est nulle.
c-series-0 ¦ **Décomposition.** Pour $n\ge1$ : $\dfrac1{n(n+2)}=\dfrac12\left(\dfrac1n-\dfrac1{n+2}\right)$. ;; **Somme télescopique.** $S_N=\dfrac12\left(1+\dfrac12-\dfrac1{N+1}-\dfrac1{N+2}\right)$. ;; **Limite.** Quand $N\to+\infty$, $S_N\to\dfrac12\times\dfrac32$. ;; **Conclusion.** La série converge et sa somme vaut $\dfrac34$.
c-series-1 ¦ **Série géométrique.** La raison $\dfrac12$ vérifie $\left|\dfrac12\right|<1$ : la série converge. ;; **Somme à partir de $n=1$.** Premier terme $\dfrac12$, donc la somme vaut $\dfrac{1/2}{1-1/2}=1$.
c-series-2 ¦ **Terme général.** $\dfrac{n}{n+1}=1-\dfrac1{n+1}\to1$. ;; **Condition nécessaire.** Une série convergente a un terme général qui tend vers $0$. ;; **Conclusion.** Ce n'est pas le cas : la série diverge grossièrement.
c-series-3 ¦ **Série de Riemann.** $\dfrac1{\sqrt n}=\dfrac1{n^{1/2}}$, d'exposant $\alpha=\dfrac12$. ;; **Critère.** $\sum\dfrac1{n^\alpha}$ converge si et seulement si $\alpha>1$. ;; **Conclusion.** Elle diverge, bien que son terme général tende vers $0$.
c-series-4 ¦ **Série géométrique.** Raison $\dfrac14\in\,]-1,1[$ : convergence. ;; **Somme.** $\sum_{n\ge0}\dfrac{3}{4^n}=3\times\dfrac1{1-1/4}=3\times\dfrac43=4$.
c-series-5 ¦ **Termes positifs.** $u_n=\dfrac{n}{2^n}>0$ pour $n\ge1$. ;; **Règle de d'Alembert.** $\dfrac{u_{n+1}}{u_n}=\dfrac{n+1}{2n}\to\dfrac12$. ;; **Conclusion.** La limite est strictement inférieure à $1$ : la série converge.
c-series-6 ¦ **Termes positifs.** $u_n=\dfrac1{n!}>0$. ;; **Règle de d'Alembert.** $\dfrac{u_{n+1}}{u_n}=\dfrac{n!}{(n+1)!}=\dfrac1{n+1}\to0<1$. ;; **Conclusion.** La série converge.
c-series-7 ¦ **Équivalent.** $\dfrac{n+1}{n^3+2}\sim\dfrac{n}{n^3}=\dfrac1{n^2}$. ;; **Théorème de comparaison.** Les deux suites sont à termes positifs et $\sum\dfrac1{n^2}$ converge (Riemann, $2>1$). ;; **Conclusion.** La série converge.
c-series-8 ¦ **Critère des séries alternées.** $\dfrac1n$ est positif, décroissant et tend vers $0$ : $\sum\dfrac{(-1)^n}{n}$ converge. ;; **Valeurs absolues.** $\sum\dfrac1n$ est la série harmonique, divergente. ;; **Conclusion.** La convergence n'est pas absolue : la série est semi-convergente.
c-series-9 ¦ **Signe.** Pour $n\ge1$, $\dfrac1{n^2}\in\,]0,1]$, donc $\sin\dfrac1{n^2}>0$. ;; **Équivalent.** $\sin t\sim t$ en $0$, donc $\sin\dfrac1{n^2}\sim\dfrac1{n^2}$. ;; **Comparaison.** $\sum\dfrac1{n^2}$ converge : la série converge.
c-series-11 ¦ **Majoration.** Pour $n\ge1$ : $\left|\dfrac{\cos n}{n^2}\right|\le\dfrac1{n^2}$. ;; **Comparaison.** La série de Riemann $\sum\dfrac1{n^2}$ converge. ;; **Conclusion.** La série converge absolument, donc converge (le terme change de signe).
c-series-12 ¦ **Majoration de la base.** $0\le\dfrac{n}{2n+1}\le\dfrac12$ car $2n\le2n+1$. ;; **Puissance.** Donc $0\le\left(\dfrac{n}{2n+1}\right)^n\le\dfrac1{2^n}$. ;; **Comparaison.** $\sum\dfrac1{2^n}$ est géométrique convergente : la série converge.
c-vector-spaces-1 ¦ **Critère.** Un sous-espace est stable par multiplication par tout scalaire. ;; **Contre-exemple.** $1$ appartient à l'ensemble, mais $(-1)\times1=-1$ n'y appartient pas. ;; **Conclusion.** Ce n'est pas un sous-espace vectoriel.
c-vector-spaces-2 ¦ **Vecteur nul.** Tout sous-espace vectoriel contient $(0,0)$. ;; **Test.** Pour $(0,0)$, l'égalité $y=x+1$ s'écrit $0=1$, fausse. ;; **Conclusion.** Ce n'est pas un sous-espace : c'est une droite affine ne passant pas par l'origine.
c-vector-spaces-3 ¦ **Description.** $\operatorname{Vect}\big((1,2)\big)=\{(t,2t),\ t\in\mathbb R\}$. ;; **Double inclusion.** Un vecteur $(x,y)$ de cette forme vérifie $y=2x$ ; réciproquement, si $y=2x$, alors $(x,y)=x(1,2)$. ;; **Équation.** C'est la droite $y=2x$.
c-vector-spaces-4 ¦ **Stabilité.** Un sous-espace $F$ est non vide : prenons $v\in F$. ;; **Produit par zéro.** $F$ est stable par multiplication par un scalaire, donc $0\cdot v\in F$. ;; **Conclusion.** Le vecteur nul appartient à tout sous-espace.
c-vector-spaces-5 ¦ **Deux vecteurs de la réunion.** $(1,0)$ est sur le premier axe et $(0,1)$ sur le second. ;; **Somme.** $(1,0)+(0,1)=(1,1)$ n'est sur aucun des deux axes. ;; **Conclusion.** La réunion n'est pas stable par addition : ce n'est pas un sous-espace.
c-vector-spaces-6 ¦ **Non vide.** La fonction nulle est paire. ;; **Stabilité.** Soient $f,g$ paires et $\lambda\in\mathbb R$ : pour tout $x$, $(\lambda f+g)(-x)=\lambda f(-x)+g(-x)=\lambda f(x)+g(x)=(\lambda f+g)(x)$. ;; **Conclusion.** Les fonctions paires forment un sous-espace vectoriel de $\mathbb R^{\mathbb R}$.
c-vector-spaces-7 ¦ **Somme.** $F$ et $G$ sont distincts et de même dimension $2$ : $G\not\subset F$, donc $\dim(F+G)>2$, soit $F+G=\mathbb R^3$. ;; **Formule de Grassmann.** $\dim(F\cap G)=\dim F+\dim G-\dim(F+G)$. ;; **Résultat.** $2+2-3=1$ : l'intersection est une droite.
c-vector-spaces-8 ¦ **Forme générale.** Une matrice symétrique d'ordre $2$ s'écrit $\begin{pmatrix}a&b\\b&c\end{pmatrix}=aE_{11}+b(E_{12}+E_{21})+cE_{22}$. ;; **Base.** Ces trois matrices engendrent l'espace, et une combinaison nulle impose $a=b=c=0$. ;; **Dimension.** La dimension est $3$.
c-basis-0 ¦ **Système.** Pour $(x,y,z)$ quelconque, $a(1,1,1)+b(1,1,0)+c(1,0,0)=(x,y,z)$ équivaut à $a+b+c=x$, $a+b=y$, $a=z$. ;; **Résolution.** $a=z$, $b=y-z$, $c=x-y$ : solution existante et unique. ;; **Conclusion.** Tout vecteur s'écrit d'une seule façon : la famille est une base. ;; **Coordonnées.** Pour $(3,2,1)$ : $a=1$, $b=1$, $c=1$.
c-basis-1 ¦ **Famille.** $(1,X,X^2,X^3)$ engendre $\mathbb R_3[X]$ par définition d'un polynôme de degré au plus $3$. ;; **Liberté.** Un polynôme nul a tous ses coefficients nuls. ;; **Dimension.** La base a quatre éléments : $\dim\mathbb R_3[X]=4$.
c-basis-2 ¦ **Base canonique.** Les matrices élémentaires $E_{ij}$, avec $i\in\{1,2\}$ et $j\in\{1,2,3\}$, forment une base. ;; **Comptage.** Il y en a $2\times3$. ;; **Dimension.** $\dim\mathcal M_{2,3}(\mathbb R)=6$.
c-basis-3 ¦ **Théorème.** Dans un espace de dimension finie $n$, toute famille libre a au plus $n$ éléments. ;; **Application.** $\dim\mathbb R^3=3<4$. ;; **Conclusion.** Quatre vecteurs de $\mathbb R^3$ sont toujours liés.
c-basis-4 ¦ **Relation.** $(2,4,6)=2(1,2,3)$ : ce vecteur n'ajoute rien à l'espace engendré. ;; **Liberté.** $(1,2,3)$ et $(1,0,1)$ ne sont pas colinéaires : ils forment une famille libre. ;; **Rang.** Le rang de la famille est $2$.
c-basis-5 ¦ **Choix.** Ajoutons $(0,1,0)$ et $(0,0,1)$ à $(1,1,0)$. ;; **Liberté.** $a(1,1,0)+b(0,1,0)+c(0,0,1)=0$ donne $a=0$, $a+b=0$, $c=0$, donc $a=b=c=0$. ;; **Conclusion.** Trois vecteurs libres en dimension $3$ forment une base.
c-basis-6 ¦ **Système.** On cherche $(a,b)$ tel que $a(1,0)+b(1,1)=(2,3)$, soit $a+b=2$ et $b=3$. ;; **Résolution.** $b=3$ puis $a=-1$. ;; **Coordonnées.** $(-1,3)$ dans cette base.
c-basis-7 ¦ **Paramétrage.** L'équation équivaut à $t=-x-y-z$, avec $x,y,z$ libres. ;; **Génération.** $(x,y,z,t)=x(1,0,0,-1)+y(0,1,0,-1)+z(0,0,1,-1)$. ;; **Liberté.** Une combinaison nulle impose $x=y=z=0$. ;; **Conclusion.** Ces trois vecteurs forment une base : la dimension est $3$.
c-basis-8 ¦ **Condition.** La trace nulle impose $d=-a$ : $\begin{pmatrix}a&b\\c&-a\end{pmatrix}$. ;; **Base.** $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $E_{12}$ et $E_{21}$ engendrent cet ensemble et sont libres. ;; **Dimension.** La dimension est $3$.
c-basis-9 ¦ **Condition.** $P=c+aX+bX^2$ vérifie $P(0)=0$ si et seulement si $c=0$. ;; **Base.** $P=aX+bX^2$ : la famille $(X,X^2)$ est génératrice et libre (degrés distincts). ;; **Dimension.** La dimension est $2$.
c-basis-13 ¦ **Matrice de passage.** Ses colonnes sont les coordonnées des nouveaux vecteurs : $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. ;; **Carré.** Un calcul direct donne $P^2=2I_2$. ;; **Inverse.** Donc $P\times\dfrac12P=I_2$ : $P^{-1}=\dfrac12P$.
c-linear-maps-0 ¦ **Noyau.** $f(x,y,z)=0$ équivaut à $x=y=z$ : $\ker f=\operatorname{Vect}\big((1,1,1)\big)$, de dimension $1$. ;; **Inclusion de l'image.** Pour $(a,b,c)=f(x,y,z)$, on a $a+b+c=0$ : l'image est incluse dans ce plan. ;; **Dimension.** $f(1,0,0)=(1,0,-1)$ et $f(0,1,0)=(-1,1,0)$ sont libres : le rang vaut $2$, donc $\operatorname{Im}f$ est le plan $a+b+c=0$. ;; **Théorème du rang.** $\dim\ker f+\operatorname{rg}f=1+2=3$.
c-linear-maps-1 ¦ **Condition nécessaire.** Une application linéaire vérifie $f(0)=0$. ;; **Test.** Ici $f(0)=0+1=1\neq0$. ;; **Conclusion.** $f$ n'est pas linéaire : elle est affine.
c-linear-maps-2 ¦ **Linéarité.** Pour un vecteur $v$ quelconque, $0_E=0\cdot v$. ;; **Image.** $f(0_E)=f(0\cdot v)=0\cdot f(v)$. ;; **Conclusion.** $f(0_E)=0_F$.
c-linear-maps-3 ¦ **Images de la base.** $f(1,0)=(1,1)$ et $f(0,1)=(1,-1)$. ;; **Matrice.** Les colonnes sont les coordonnées de ces images : $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
c-linear-maps-4 ¦ **Linéarité.** Pour $P,Q\in\mathbb R_n[X]$ et $\lambda\in\mathbb R$ : $(\lambda P+Q)'=\lambda P'+Q'$. ;; **Stabilité.** $\deg P'\le\deg P-1$ (ou $P'=0$), donc $P'\in\mathbb R_n[X]$. ;; **Conclusion.** C'est un endomorphisme de $\mathbb R_n[X]$.
c-linear-maps-5 ¦ **Définition.** $\ker$ est l'ensemble des $P$ tels que $P'=0$. ;; **Coefficients.** Avec $P=\sum a_kX^k$, $P'=\sum_{k\ge1}ka_kX^{k-1}=0$ impose $a_k=0$ pour tout $k\ge1$. ;; **Noyau.** Ce sont les polynômes constants, $\operatorname{Vect}(1)$.
c-linear-maps-6 ¦ **Composition.** $(f\circ f)(x,y)=f\big(f(x,y)\big)=f(2x,2y)$. ;; **Résultat.** $f(2x,2y)=(4x,4y)$, soit $f\circ f=4\,\mathrm{Id}$.
c-linear-maps-7 ¦ **Factorisation.** $f(x,y)=(x+y)(1,2)$ : toute image est colinéaire à $(1,2)$. ;; **Réciproque.** Pour tout $t$, $t(1,2)=f(t,0)$. ;; **Image.** $\operatorname{Im}f=\operatorname{Vect}\big((1,2)\big)$.
c-linear-maps-8 ¦ **Rang.** La trace est une forme linéaire non nulle ($\operatorname{tr}E_{11}=1$) : son image est $\mathbb R$, de dimension $1$. ;; **Théorème du rang.** $\dim\ker=\dim\mathcal M_2(\mathbb R)-1$. ;; **Résultat.** $4-1=3$.
c-linear-maps-9 ¦ **Matrice.** $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$ a pour déterminant $5-6=-1\neq0$ : $f$ est bijective. ;; **Inverse.** $A^{-1}=\dfrac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$. ;; **Réciproque.** $f^{-1}(a,b)=(-5a+2b,\,3a-b)$.
c-linear-maps-10 ¦ **Images de la base.** $f(1)=1$, $f(X)=X-X=0$, $f(X^2)=X^2-2X^2=-X^2$. ;; **Image.** $\operatorname{Im}f=\operatorname{Vect}(1,X^2)$ : le rang vaut $2$. ;; **Noyau.** $\dim\ker f=3-2=1$ et $X\in\ker f$, donc $\ker f=\operatorname{Vect}(X)$.
c-linear-maps-11 ¦ **Carré.** $p(p(x,y))=p(x-y,0)=(x-y-0,\,0)=p(x,y)$ : $p$ est un projecteur. ;; **Noyau.** $p(x,y)=0$ équivaut à $x=y$ : droite $\operatorname{Vect}\big((1,1)\big)$. ;; **Image.** C'est l'axe des abscisses, $\operatorname{Vect}\big((1,0)\big)$.
c-linear-maps-12 ¦ **Expression.** $s(x,y)=2(x-y,0)-(x,y)=(x-2y,\,-y)$. ;; **Carré.** $s^2=(2p-\mathrm{Id})^2=4p^2-4p+\mathrm{Id}$. ;; **Projecteur.** Comme $p^2=p$, on a $s^2=\mathrm{Id}$ : $s$ est une symétrie.
c-linear-maps-15 ¦ **Décomposition.** $(4,2)=4(1,0)+2(0,1)$. ;; **Linéarité.** $f(4,2)=4f(1,0)+2f(0,1)$. ;; **Calcul.** $4(2,1)+2(-1,3)=(8-2,\,4+6)=(6,10)$.
c-matrices-0 ¦ **Déterminant.** En développant selon la première ligne : $\det A=1\times(1\times1-1\times0)-1\times(0\times1-1\times1)+0=2\neq0$ : $A$ est inversible. ;; **Système.** $AX=Y$ s'écrit $x+y=a$, $y+z=b$, $x+z=c$ ; on trouve $x=\dfrac{a-b+c}{2}$, $y=\dfrac{a+b-c}2$, $z=\dfrac{-a+b+c}2$. ;; **Inverse.** $A^{-1}=\dfrac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$. ;; **Vérification.** Le produit $AA^{-1}$ redonne $I_3$.
c-matrices-1 ¦ **Définition.** La transposée a pour coefficient $(i,j)$ le coefficient $(j,i)$ de la matrice : les lignes deviennent des colonnes. ;; **Résultat.** On obtient la matrice $3\times2$ : $\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.
c-matrices-2 ¦ **Définition.** La trace est la somme des coefficients diagonaux d'une matrice carrée. ;; **Calcul.** $2+(-5)=-3$.
c-matrices-3 ¦ **Compatibilité.** Le produit $AB$ existe car le nombre de colonnes de $A$ ($3$) égale le nombre de lignes de $B$ ($3$). ;; **Taille.** $AB$ a les lignes de $A$ et les colonnes de $B$ : $2\times4$.
c-matrices-4 ¦ **Propriété.** Le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux. ;; **Calcul.** $1\times2\times3=6$.
c-matrices-6 ¦ **Multilinéarité.** Le déterminant est linéaire par rapport à chaque colonne. ;; **Trois colonnes.** Dans $2A$, les trois colonnes sont multipliées par $2$ : un facteur $2$ sort de chacune. ;; **Résultat.** $\det(2A)=2^3\det A=8\det A$.
c-matrices-7 ¦ **Développement.** $(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2$. ;; **Comparaison.** C'est $A^2+2AB+B^2$ si et seulement si $BA=AB$. ;; **Contre-exemple.** Pour $A=E_{12}$ et $B=E_{21}$, $AB=E_{11}$ et $BA=E_{22}$ diffèrent : la formule est fausse en général.
c-matrices-8 ¦ **Produit.** $I$ et $N$ commutent : $(I-N)(I+N+N^2)=I+N+N^2-N-N^2-N^3=I-N^3$. ;; **Hypothèse.** $N^3=0$ donne $(I-N)(I+N+N^2)=I$. ;; **Conclusion.** $I-N$ est inversible, d'inverse $I+N+N^2$.
c-matrices-9 ¦ **Point de départ.** $AA^{-1}=I$. ;; **Multiplicativité.** $\det A\times\det(A^{-1})=\det I=1$. ;; **Résultat.** En particulier $\det A\neq0$ et $\det(A^{-1})=\dfrac1{\det A}$.
c-matrices-11 ¦ **Trace.** La trace est linéaire et $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. ;; **Premier membre.** $\operatorname{tr}(AB-BA)=0$. ;; **Second membre.** $\operatorname{tr}(I_n)=n\neq0$. ;; **Conclusion.** L'égalité $AB-BA=I_n$ est impossible.
c-matrices-14 ¦ **Carré.** $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$. ;; **Cube.** $N^3=N^2N=0$. ;; **Conclusion.** $N$ est nilpotente d'indice $3$, puisque $N^2\neq0$.
c-eigenvalues-1 ¦ **Matrice triangulaire.** $\det(A-\lambda I)=(1-\lambda)(7-\lambda)$, produit des coefficients diagonaux. ;; **Valeurs propres.** Ce sont les racines : $1$ et $7$.
c-eigenvalues-2 ¦ **Propriété.** Pour une matrice $2\times2$, la trace est la somme et le déterminant le produit des deux valeurs propres (racines de $\lambda^2-\operatorname{tr}(A)\lambda+\det A$). ;; **Calcul.** Trace $1+4=5$, déterminant $1\times4=4$.
c-eigenvalues-3 ¦ **Définition.** $0$ valeur propre signifie qu'il existe $X\neq0$ tel que $AX=0$. ;; **Noyau.** Donc $\ker A\neq\{0\}$ : l'endomorphisme n'est pas injectif. ;; **Conclusion.** $A$ n'est pas inversible, c'est-à-dire $\det A=0$. La réciproque est vraie.
c-eigenvalues-4 ¦ **Calcul.** Pour tout $X$, $I_nX=X=1\cdot X$. ;; **Unicité.** Si $I_nX=\lambda X$ avec $X\neq0$, alors $(1-\lambda)X=0$, donc $\lambda=1$. ;; **Conclusion.** La seule valeur propre est $1$, et tout vecteur non nul est propre : $E_1=\mathbb R^n$.
c-eigenvalues-5 ¦ **Définition.** $\det\begin{pmatrix}-\lambda&1\\1&-\lambda\end{pmatrix}=\lambda^2-1$. ;; **Racines.** $(\lambda-1)(\lambda+1)=0$. ;; **Valeurs propres.** $1$ (vecteur $(1,1)$) et $-1$ (vecteur $(1,-1)$).
c-eigenvalues-6 ¦ **Matrice.** $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. ;; **Polynôme caractéristique.** $\chi_R(\lambda)=\lambda^2+1$. ;; **Sur $\mathbb R$.** $\lambda^2+1>0$ : aucune valeur propre réelle (aucune droite n'est conservée). ;; **Sur $\mathbb C$.** Les valeurs propres sont $i$ et $-i$.
c-eigenvalues-7 ¦ **Calcul.** $A^2X=A(AX)=A(\lambda X)=\lambda AX=\lambda^2X$. ;; **Conclusion.** Comme $X\neq0$, $\lambda^2$ est valeur propre de $A^2$, avec le même vecteur propre.
c-eigenvalues-8 ¦ **Polynôme caractéristique.** $(3-\lambda)^2-1=(2-\lambda)(4-\lambda)$ : valeurs propres $2$ et $4$. ;; **Vecteurs propres.** $A(1,1)=(4,4)$ et $A(1,-1)=(2,-2)$. ;; **Base propre.** Ces vecteurs ne sont pas colinéaires : ils forment une base. ;; **Résultat.** Avec $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $P^{-1}AP=\operatorname{diag}(4,2)$.
c-eigenvalues-9 ¦ **Hypothèse.** Soit $X\neq0$ avec $p(X)=\lambda X$. ;; **Carré.** $p^2(X)=\lambda^2X$, et $p^2=p$ donne $\lambda^2X=\lambda X$. ;; **Conclusion.** $(\lambda^2-\lambda)X=0$ avec $X\neq0$, donc $\lambda(\lambda-1)=0$ : $\lambda\in\{0,1\}$.
c-eigenvalues-11 ¦ **Hypothèse.** Soient $\lambda\neq0$ valeur propre de $AB$ et $X\neq0$ avec $ABX=\lambda X$. ;; **Transport.** $BA(BX)=B(ABX)=\lambda BX$. ;; **Non nullité.** Si $BX=0$, alors $ABX=0=\lambda X$, impossible car $\lambda\neq0$ et $X\neq0$. ;; **Conclusion.** $\lambda$ est valeur propre de $BA$. Par symétrie, les deux matrices ont les mêmes valeurs propres non nulles.
term-ex-1 ¦ **Nature.** $u_n=7\times0{,}6^n$ est géométrique de raison $0{,}6$. ;; **Théorème.** Si $-1<q<1$, alors $q^n\to0$ ; ici $0<0{,}6<1$. ;; **Produit par une constante.** $u_n\to7\times0=0$.
c-term-sequences-3 ¦ **Relation de récurrence.** Chaque terme se calcule à partir du précédent : $u_{n+1}=3u_n-1$. ;; **Premier terme.** $u_1=3u_0-1=3\times2-1=5$. ;; **Suite.** $u_2=3\times5-1=14$. ;; **Enfin.** $u_3=3\times14-1=41$.
c-term-sequences-6 ¦ **Modèle.** Augmenter de $4\%$ revient à multiplier par $1{,}04$ : $u_{n+1}=1{,}04\,u_n$ avec $u_0=1500$. ;; **Terme général.** La suite est géométrique : $u_n=1500\times1{,}04^n$. ;; **Après deux ans.** $u_2=1500\times1{,}0816=1622{,}4$, soit environ $1622$ abonnés.
c-term-sequences-14 ¦ **Forme indéterminée.** Numérateur et dénominateur tendent vers $+\infty$. ;; **Factorisation.** En divisant par $3^n$ : $u_n=\dfrac{1-(2/3)^n}{1+(2/3)^n}$. ;; **Limite géométrique.** $0<\dfrac23<1$, donc $(2/3)^n\to0$. ;; **Quotient.** $u_n\to\dfrac11=1$.
c-term-sequences-19 ¦ **Décomposition.** Pour $k\ge1$ : $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. ;; **Télescopage.** $S_n=\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\dots+\left(\dfrac1n-\dfrac1{n+1}\right)=1-\dfrac1{n+1}$. ;; **Limite.** $\dfrac1{n+1}\to0$, donc $S_n\to1$.
c-term-functions-3 ¦ **Domaine.** $f$ est définie et dérivable pour $x\neq-3$. ;; **Quotient.** $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ avec $u=2x-1$, $v=x+3$. ;; **Calcul.** $f'(x)=\dfrac{2(x+3)-(2x-1)}{(x+3)^2}=\dfrac{7}{(x+3)^2}$. ;; **Signe.** $f'>0$ sur chaque intervalle du domaine.
c-term-functions-4 ¦ **Forme $u^n$.** $u(x)=3x-2$, dérivable sur $\mathbb R$, avec $u'(x)=3$. ;; **Formule.** $(u^5)'=5u'u^4$. ;; **Résultat.** $f'(x)=15(3x-2)^4$.
c-term-functions-5 ¦ **Forme $e^u$.** $u(x)=x^2-x$, dérivable sur $\mathbb R$, avec $u'(x)=2x-1$. ;; **Formule.** $(e^u)'=u'e^u$. ;; **Résultat.** $f'(x)=(2x-1)e^{x^2-x}$.
c-term-functions-6 ¦ **Domaine.** $u(x)=x^2+1>0$ pour tout réel : $f=\sqrt u$ est dérivable sur $\mathbb R$. ;; **Formule.** $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ avec $u'(x)=2x$. ;; **Résultat.** $f'(x)=\dfrac{x}{\sqrt{x^2+1}}$.
c-term-functions-7 ¦ **Valeurs en 2.** $f(x)=\dfrac1x$, $f(2)=\dfrac12$ ; $f'(x)=-\dfrac1{x^2}$, donc $f'(2)=-\dfrac14$. ;; **Équation de la tangente.** $y=f'(2)(x-2)+f(2)$. ;; **Résultat.** $y=-\dfrac14(x-2)+\dfrac12=-\dfrac x4+1$.
c-term-functions-13 ¦ **Dérivée.** Sur $]0,+\infty[$ : $f'(x)=1-\dfrac4{x^2}=\dfrac{(x-2)(x+2)}{x^2}$. ;; **Signe.** $x+2>0$ et $x^2>0$, donc $f'$ est du signe de $x-2$. ;; **Variations.** $f$ décroît sur $]0,2]$ puis croît sur $[2,+\infty[$. ;; **Minimum.** Il est atteint en $2$ et vaut $f(2)=4$.
term-ex-5 ¦ **Condition.** $P(B)=0{,}3>0$ : la probabilité conditionnelle est définie. ;; **Définition.** $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$. ;; **Calcul.** $\dfrac{0{,}18}{0{,}3}=0{,}6$.
term-ex-6 ¦ **Modèle.** $5$ épreuves de Bernoulli identiques et indépendantes : le nombre de succès $X$ suit $\mathcal B(5;\,0{,}2)$. ;; **Formule.** $P(X=2)=\dbinom52\,0{,}2^2\,0{,}8^3$. ;; **Calcul.** $10\times0{,}04\times0{,}512=0{,}2048$.
c-term-probability-3 ¦ **Incompatibles.** $A\cap B=\varnothing$, donc $P(A\cup B)=P(A)+P(B)=0{,}3+0{,}5=0{,}8$. ;; **Aucun des deux.** C'est l'événement contraire de $A\cup B$. ;; **Résultat.** $1-0{,}8=0{,}2$.
c-term-probability-4 ¦ **Indépendance.** $P(A\cap B)=P(A)\times P(B)=0{,}4\times0{,}25=0{,}1$. ;; **Réunion.** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. ;; **Calcul.** $0{,}4+0{,}25-0{,}1=0{,}55$.
c-term-probability-5 ¦ **Probabilités composées.** $P(A\cap B)=P(A)\times P_A(B)=0{,}3\times0{,}6=0{,}18$. ;; **Contraire.** $P(\overline A)=1-0{,}3=0{,}7$. ;; **Second chemin.** $P(\overline A\cap B)=0{,}7\times0{,}1=0{,}07$.
c-term-probability-6 ¦ **Vérification de la loi.** $0{,}5+0{,}3+0{,}2=1$. ;; **Définition.** $E(X)=\sum x_iP(X=x_i)$. ;; **Calcul.** $0\times0{,}5+2\times0{,}3+5\times0{,}2=1{,}6$.
c-term-probability-7 ¦ **Loi binomiale.** Pour $\mathcal B(n,p)$ : $E(X)=np$ et $V(X)=np(1-p)$. ;; **Espérance.** $20\times0{,}3=6$. ;; **Variance.** $20\times0{,}3\times0{,}7=4{,}2$.
c-term-probability-n1 ¦ **Linéarité de l'espérance.** Elle est vraie pour toutes variables, indépendantes ou non. ;; **Somme.** $E(X+Y)=3+5=8$. ;; **Combinaison.** $E(2X-Y)=2E(X)-E(Y)=6-5=1$.
c-term-probability-n2 ¦ **Propriété.** $V(aX+b)=a^2V(X)$ : la translation ne change pas la dispersion. ;; **Variance.** $V(3X+2)=9\times4=36$. ;; **Écart type.** $\sigma(3X+2)=\sqrt{36}=6$.
c-term-probability-n4 ¦ **Bienaymé-Tchebychev.** Pour $\delta>0$ : $P(|X-E(X)|\ge\delta)\le\dfrac{V(X)}{\delta^2}$. ;; **Application.** Avec $\delta=10$ : $P(|X-50|\ge10)\le\dfrac{25}{100}=0{,}25$. ;; **Contraire.** $40<X<60$ équivaut à $|X-50|<10$, donc $P(40<X<60)\ge0{,}75$.
c-term-probability-n5 ¦ **Hypothèse.** Les variables de l'échantillon sont indépendantes et de même loi. ;; **Espérance.** $E(M_{100})=10$. ;; **Variance.** $V(M_{100})=\dfrac{4}{100}=0{,}04$. ;; **Écart type.** $\sigma(M_{100})=\sqrt{0{,}04}=0{,}2$.
c-term-probability-n6 ¦ **Calcul direct.** $V(X+X)=V(2X)=2^2V(X)=20$. ;; **Comparaison.** $V(X)+V(X)=10\neq20$. ;; **Explication.** $V(X+Y)=V(X)+V(Y)$ exige que $X$ et $Y$ soient indépendantes ; $X$ n'est pas indépendante d'elle-même (sauf constante).
term-ex-8 ¦ **Module.** $|z|=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt4=2$. ;; **Argument.** $\cos\theta=-\dfrac12$ et $\sin\theta=\dfrac{\sqrt3}2$. ;; **Conclusion.** $\theta=\dfrac{2\pi}3\ [2\pi]$, donc $z=2e^{2i\pi/3}$.
c-term-complex-3 ¦ **Conjugué.** On multiplie numérateur et dénominateur par $2+i$. ;; **Dénominateur réel.** $(2-i)(2+i)=4+1=5$. ;; **Forme algébrique.** $\dfrac1{2-i}=\dfrac25+\dfrac15i$.
c-term-complex-4 ¦ **Propriété.** $|zz'|=|z|\,|z'|$. ;; **Modules.** $|3+4i|=\sqrt{9+16}=5$ et $|1-i|=\sqrt2$. ;; **Résultat.** $|(3+4i)(1-i)|=5\sqrt2$.
c-term-complex-5 ¦ **Isolement.** $1+i\neq0$, donc $z=\dfrac{3-i}{1+i}$. ;; **Conjugué.** $z=\dfrac{(3-i)(1-i)}{(1+i)(1-i)}=\dfrac{2-4i}{2}$. ;; **Solution.** $z=1-2i$.
c-term-complex-6 ¦ **Période.** $i^4=1$, donc $i^n$ ne dépend que du reste de $n$ modulo $4$. ;; **Division euclidienne.** $2027=4\times506+3$. ;; **Résultat.** $i^{2027}=(i^4)^{506}\times i^3=-i$.
c-term-complex-9 ¦ **Forme algébrique.** Posons $z=a+ib$ avec $a,b$ réels : $z+2\overline z=a+ib+2a-2ib=3a-ib$. ;; **Identification.** $3a-ib=6-i$ si et seulement si $3a=6$ et $-b=-1$. ;; **Solution.** $z=2+i$.
c-term-complex-13 ¦ **Factorisation.** $z^3-1=(z-1)(z^2+z+1)$. ;; **Produit nul.** $z=1$ ou $z^2+z+1=0$. ;; **Trinôme.** $\Delta=-3<0$ : racines $\dfrac{-1\pm i\sqrt3}{2}$. ;; **Solutions.** $S=\left\{1,\ \dfrac{-1+i\sqrt3}2,\ \dfrac{-1-i\sqrt3}2\right\}$.
c-term-complex-14 ¦ **Vérification.** $P(2)=8-16+12-4=0$. ;; **Factorisation.** $P(z)=(z-2)(z^2-2z+2)$, ce que l'on contrôle en développant. ;; **Trinôme.** $\Delta=4-8=-4=(2i)^2$ : racines $1+i$ et $1-i$. ;; **Solutions.** $S=\{2,\,1+i,\,1-i\}$.
term-ex-9 ¦ **Base orthonormée.** $u\cdot v=xx'+yy'+zz'$. ;; **Calcul.** $1\times3+2\times0+(-1)\times4=-1$.
term-ex-10 ¦ **Caractérisation.** $M(x,y,z)$ appartient au plan si et seulement si $\overrightarrow{AM}\cdot n=0$. ;; **Coordonnées.** $\overrightarrow{AM}=(x-1,\,y-2,\,z)$. ;; **Produit scalaire.** $2(x-1)-(y-2)+3z=0$. ;; **Équation.** $2x-y+3z=0$.
c-term-vectors-3 ¦ **Formule.** Le milieu a pour coordonnées les demi-sommes de celles de $A$ et $B$. ;; **Calcul.** $\left(\dfrac{2+0}{2},\dfrac{-1+3}{2},\dfrac{4+2}{2}\right)=(1,1,3)$.
c-term-vectors-4 ¦ **Critère.** Deux vecteurs sont colinéaires si l'un est le produit de l'autre par un réel. ;; **Calcul.** $-2\times(-1,2,-3)=(2,-4,6)$. ;; **Conclusion.** $u=-2v$ : ils sont colinéaires.
c-term-vectors-5 ¦ **Caractérisation.** $M$ est sur la droite si et seulement s'il existe $t\in\mathbb R$ tel que $\overrightarrow{AM}=t\,u$. ;; **Représentation paramétrique.** $x=1+2t,\ y=2-t,\ z=3$, avec $t\in\mathbb R$.
c-term-vectors-6 ¦ **Base orthonormée.** $\|u\|=\sqrt{x^2+y^2+z^2}$. ;; **Calcul.** $\sqrt{2^2+(-3)^2+6^2}=\sqrt{49}=7$.
c-term-vectors-7 ¦ **Vecteur normal.** Pour $ax+by+cz+d=0$, le vecteur $(a,b,c)$ est normal : ici $n(3,-1,2)$. ;; **Test de $A$.** $3\times1-0+2\times1-5=0$. ;; **Conclusion.** Les coordonnées vérifient l'équation : $A\in P$.
c-term-vectors-11 ¦ **Formule.** $\cos\theta=\dfrac{u\cdot v}{\|u\|\,\|v\|}$, avec $\theta\in[0,\pi]$. ;; **Calculs.** $u\cdot v=1$ et $\|u\|=\|v\|=\sqrt2$. ;; **Angle.** $\cos\theta=\dfrac12$, donc $\theta=60^\circ$.
c-term-vectors-18 ¦ **Paramétrage.** Le projeté $H$ est le point $(t,t,t)$ tel que $\overrightarrow{MH}$ soit orthogonal à $(1,1,1)$. ;; **Équation.** $(t-3)+(t-1)+(t-2)=0$, soit $t=2$. ;; **Projeté.** $H(2,2,2)$. ;; **Distance.** $MH=\sqrt{(-1)^2+1^2+0^2}=\sqrt2$.
c-term-vectors-n1 ¦ **Produits.** $2u=(2,4,0)$ et $3v=(0,3,3)$. ;; **Différence coordonnée par coordonnée.** $2u-3v=(2-0,\,4-3,\,0-3)=(2,1,-3)$.
term-ex-11 ¦ **Discriminant.** $\Delta=(-5)^2-4\times6=1>0$. ;; **Formule.** $x=\dfrac{5\pm1}{2}$. ;; **Solutions.** $S=\{2,3\}$. Contrôle : somme $5$, produit $6$.
x-term-equations-4 ¦ **Discriminant.** $\Delta=(-4)^2-4\times1\times(-12)=64>0$. ;; **Formule.** $x=\dfrac{4\pm8}{2}$. ;; **Solutions.** $S=\{-2,\,6\}$. Contrôle : somme $4$, produit $-12$.
c-term-equations-0 ¦ **Racine évidente.** $P(-1)=-2-3+3+2=0$. ;; **Factorisation.** $P(x)=(x+1)(2x^2-5x+2)$ (on développe pour vérifier). ;; **Trinôme.** $\Delta=25-16=9$ : racines $\dfrac12$ et $2$. Donc $S=\left\{-1,\tfrac12,2\right\}$. ;; **Signe.** $P(x)=2(x+1)\left(x-\tfrac12\right)(x-2)$ : $P<0$ sur $]-\infty,-1[$, $P>0$ sur $]-1,\tfrac12[$, $P<0$ sur $]\tfrac12,2[$, $P>0$ sur $]2,+\infty[$.
c-term-equations-1 ¦ **Évaluation.** $1^3-2\times1^2-1+2=1-2-1+2=0$. ;; **Conséquence.** $1$ est racine, donc le polynôme se factorise par $x-1$ : $x^3-2x^2-x+2=(x-1)(x^2-x-2)$.
c-term-equations-2 ¦ **Somme et produit.** Pour $x^2-7x+10$, les racines ont pour somme $7$ et pour produit $10$. ;; **Recherche.** $2+5=7$ et $2\times5=10$. ;; **Solutions.** $S=\{2,5\}$, au plus deux racines pour un degré $2$.
c-term-equations-3 ¦ **Produit nul.** Un produit est nul si et seulement si l'un des facteurs est nul. ;; **Trois équations.** $x=0$, $x=3$ ou $x=-4$. ;; **Solutions.** $S=\{-4,0,3\}$.
c-term-equations-4 ¦ **Terme dominant.** Le terme de plus haut degré du produit est le produit des termes dominants : $2x\times x^2=2x^3$. ;; **Conclusion.** Degré $3$, coefficient dominant $2$.
c-term-equations-5 ¦ **Factorisation.** $x^3-2^3=(x-2)(x^2+2x+4)$. ;; **Trinôme.** $\Delta=4-16=-12<0$ : il ne s'annule pas sur $\mathbb R$. ;; **Solution réelle.** $S=\{2\}$.
c-term-equations-8 ¦ **Condition.** $x\neq0$. ;; **Équivalence.** En multipliant par $x\neq0$ : $x^2+6=5x$, soit $x^2-5x+6=0$. ;; **Solutions.** $x=2$ ou $x=3$, toutes deux non nulles : $S=\{2,3\}$.
c-term-equations-9 ¦ **Tout d'un côté.** $x^3-4x=0$. ;; **Factorisation.** $x(x-2)(x+2)=0$. ;; **Solutions.** $S=\{-2,0,2\}$. Diviser par $x$ au départ ferait perdre la solution $0$.
c-term-equations-10 ¦ **Développement.** $(x-1)\sum_{k=0}^{n-1}x^k=\sum_{k=0}^{n-1}x^{k+1}-\sum_{k=0}^{n-1}x^k$. ;; **Décalage d'indice.** La première somme vaut $\sum_{j=1}^{n}x^j$. ;; **Télescopage.** Les termes de $1$ à $n-1$ se compensent : il reste $x^n-1$, pour tout réel $x$.
c-term-equations-11 ¦ **Écriture.** $P(x)=\sum_kc_kx^k$ et $P(a)=0$, donc $P(x)=P(x)-P(a)=\sum_kc_k(x^k-a^k)$. ;; **Identité.** Pour $k\ge1$ : $x^k-a^k=(x-a)\sum_{j=0}^{k-1}x^ja^{k-1-j}$. ;; **Conclusion.** En mettant $x-a$ en facteur, $P(x)=(x-a)Q(x)$ où $Q$ est un polynôme.
c-trigonometry-1 ¦ **Proportionnalité.** $180^\circ$ correspond à $\pi$ radians. ;; **Calcul.** $135\times\dfrac{\pi}{180}=\dfrac{3\pi}4$.
c-trigonometry-2 ¦ **Angle associé.** $\dfrac{2\pi}3=\pi-\dfrac\pi3$. ;; **Formules.** $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$. ;; **Résultat.** $\cos\dfrac{2\pi}3=-\dfrac12$ et $\sin\dfrac{2\pi}3=\dfrac{\sqrt3}2$.
c-trigonometry-3 ¦ **Domaine.** $f(x)=x\sin x$ est définie sur $\mathbb R$, symétrique par rapport à $0$. ;; **Calcul.** $f(-x)=(-x)\sin(-x)=(-x)(-\sin x)=f(x)$. ;; **Conclusion.** $f$ est paire.
c-trigonometry-4 ¦ **Identité.** $\cos^2x+\sin^2x=1$, donc $\sin^2x=1-\dfrac9{25}=\dfrac{16}{25}$. ;; **Signe.** Sur $\left[0,\dfrac\pi2\right]$, $\sin x\ge0$. ;; **Résultat.** $\sin x=\dfrac45$.
c-trigonometry-5 ¦ **Composition.** $(\sin u)'=u'\cos u$ avec $u=3x$ et $u'=3$. ;; **Résultat.** La dérivée est $3\cos(3x)$.
c-trigonometry-6 ¦ **Angle supplémentaire.** $\cos(\pi-x)=-\cos x$ pour tout réel $x$. ;; **Somme.** $\cos(\pi-x)+\cos x=-\cos x+\cos x=0$.
c-trigonometry-8 ¦ **Lecture sur le cercle.** $\cos x$ est l'abscisse du point d'angle $x$ : elle est positive sur la moitié droite du cercle. ;; **Sur $[-\pi,\pi]$.** $S=\left[-\dfrac\pi2,\dfrac\pi2\right]$, les bornes incluses car le cosinus y est nul.
c-trigonometry-9 ¦ **Forme $u^2$.** $u=\cos x$, $u'=-\sin x$. ;; **Formule.** $(u^2)'=2uu'$. ;; **Résultat.** $-2\sin x\cos x=-\sin(2x)$.
c-trigonometry-13 ¦ **Fonction auxiliaire.** $g(x)=x-\sin x$ est dérivable sur $[0,+\infty[$ et $g'(x)=1-\cos x$. ;; **Signe.** $\cos x\le1$, donc $g'\ge0$ : $g$ est croissante. ;; **Conclusion.** Pour $x\ge0$, $g(x)\ge g(0)=0$, soit $\sin x\le x$.
c-trigonometry-15 ¦ **Taux d'accroissement.** $\dfrac{\sin x}{x}=\dfrac{\sin x-\sin0}{x-0}$ pour $x\neq0$. ;; **Dérivée.** Il tend vers $\sin'(0)=\cos0$. ;; **Limite.** Elle vaut $1$.
c-taylor-0 ¦ **Développements à l'ordre 2.** $\ln(1+x)=x-\dfrac{x^2}2+o(x^2)$ et $\sin x=x+o(x^2)$. ;; **Différence.** $\ln(1+x)-\sin x=-\dfrac{x^2}2+o(x^2)$. ;; **Quotient.** Divisé par $x^2$ : $-\dfrac12+o(1)$. La limite est $-\dfrac12$.
c-taylor-1 ¦ **Taylor-Young.** $\cos$ est de classe $\mathcal C^4$ en $0$, avec les dérivées successives en $0$ : $1,0,-1,0,1$. ;; **Développement.** $\cos x=1-\dfrac{x^2}2+\dfrac{x^4}{24}+o(x^4)$.
c-taylor-2 ¦ **Taylor-Young.** Les dérivées de $\sin$ en $0$ jusqu'à l'ordre $5$ valent $0,1,0,-1,0,1$. ;; **Développement.** $\sin x=x-\dfrac{x^3}6+\dfrac{x^5}{120}+o(x^5)$.
c-taylor-3 ¦ **Développement de la dérivée.** $\dfrac1{1+x}=1-x+x^2+o(x^2)$. ;; **Primitivation.** On intègre terme à terme, avec $\ln(1+0)=0$. ;; **Résultat.** $\ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3+o(x^3)$.
c-taylor-4 ¦ **Formule.** $(1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}2x^2+o(x^2)$. ;; **Cas $\alpha=\tfrac12$.** $\dfrac{\alpha(\alpha-1)}{2}=-\dfrac18$. ;; **Résultat.** $\sqrt{1+x}=1+\dfrac x2-\dfrac{x^2}8+o(x^2)$.
c-taylor-5 ¦ **Développement usuel.** $\dfrac1{1+u}=1-u+u^2+o(u^2)$ quand $u\to0$. ;; **Substitution.** Avec $u=x^2\to0$. ;; **Résultat.** $\dfrac1{1+x^2}=1-x^2+x^4+o(x^4)$.
c-taylor-6 ¦ **Développements.** $e^x=1+x+\dfrac{x^2}2+o(x^2)$ et $\cos x=1-\dfrac{x^2}2+o(x^2)$. ;; **Produit tronqué à l'ordre 2.** $1+x+\left(\dfrac12-\dfrac12\right)x^2+o(x^2)$. ;; **Résultat.** $e^x\cos x=1+x+o(x^2)$.
c-taylor-7 ¦ **Quotient.** $\tan x=\sin x\times\dfrac1{\cos x}$, avec $\sin x=x-\dfrac{x^3}6+o(x^3)$ et $\dfrac1{\cos x}=1+\dfrac{x^2}2+o(x^2)$. ;; **Produit.** $x+\left(\dfrac12-\dfrac16\right)x^3+o(x^3)$. ;; **Résultat.** $\tan x=x+\dfrac{x^3}3+o(x^3)$.
c-taylor-9 ¦ **Développement.** $1-\cos x=\dfrac{x^2}2+o(x^2)$. ;; **Quotient.** $\dfrac{1-\cos x}{x^2}=\dfrac12+o(1)$. ;; **Limite.** Elle vaut $\dfrac12$.
c-taylor-10 ¦ **Développements à l'ordre 3.** $e^{x}-e^{-x}=2x+\dfrac{x^3}3+o(x^3)$. ;; **Numérateur.** $e^x-e^{-x}-2x=\dfrac{x^3}{3}+o(x^3)$. ;; **Limite.** En divisant par $x^3$ : $\dfrac13$.
c-taylor-11 ¦ **Écriture exponentielle.** Pour $x>-1$, $x\neq0$ : $(1+x)^{1/x}=\exp\left(\dfrac{\ln(1+x)}{x}\right)$. ;; **Limite de l'exposant.** $\dfrac{\ln(1+x)}x\to1$. ;; **Continuité de l'exponentielle.** La limite est $e^1=e$.
c-taylor-12 ¦ **Changement de variable.** $h=x-1\to0$ et $\ln x=\ln(1+h)$. ;; **Développement.** $\ln(1+h)=h-\dfrac{h^2}2+o(h^2)$. ;; **Résultat.** $\ln x=(x-1)-\dfrac{(x-1)^2}2+o\big((x-1)^2\big)$.
c-compactness-0 ¦ **Borné.** $K\subset[0,1]$. ;; **Fermé.** Soit $(x_n)$ une suite d'éléments de $K$ convergeant vers $\ell$. Si elle prend une infinité de fois une même valeur, $\ell$ est cette valeur ; sinon ses termes sont des $1/k$ avec $k\to+\infty$ le long d'une sous-suite, et $\ell=0$. ;; **Dans les deux cas,** $\ell\in K$ : $K$ est fermé. ;; **Conclusion.** Fermé et borné dans $\mathbb R$, $K$ est compact.
c-compactness-1 ¦ **Critère.** Dans $\mathbb R$, compact équivaut à fermé et borné. ;; **Examen.** $[0,+\infty[$ est fermé mais non borné. ;; **Conclusion.** Il n'est pas compact : la suite $u_n=n$ n'a aucune sous-suite convergente.
c-compactness-2 ¦ **Borné.** Un ensemble fini de réels est majoré par son maximum et minoré par son minimum. ;; **Fermé.** Une réunion finie de singletons, qui sont fermés, est fermée. ;; **Conclusion.** Fermé et borné dans $\mathbb R$, il est compact.
c-compactness-3 ¦ **Suite témoin.** $u_n=n$ est à valeurs dans $\mathbb Z$. ;; **Sous-suites.** Toute sous-suite $u_{\varphi(n)}=\varphi(n)\ge n$ tend vers $+\infty$. ;; **Conclusion.** Aucune ne converge : $\mathbb Z$ n'est pas compact (il est fermé mais non borné).
c-compactness-4 ¦ **Borné.** $[-3,5]$ est minoré par $-3$ et majoré par $5$. ;; **Fermé.** Une limite de suite de points vérifiant $-3\le x_n\le5$ vérifie les mêmes inégalités larges. ;; **Conclusion.** Par le théorème de Borel-Lebesgue (ou Bolzano-Weierstrass), il est compact.
c-compactness-5 ¦ **Indices pairs.** $u_{2n}=(-1)^{2n}+\dfrac1{2n+1}=1+\dfrac1{2n+1}$. ;; **Limite.** $\dfrac1{2n+1}\to0$. ;; **Conclusion.** La sous-suite $(u_{2n})$ converge vers $1$.
c-compactness-11 ¦ **Factorisation.** Pour $x,y\in[0,1]$ : $|x^2-y^2|=|x-y|\,|x+y|$. ;; **Majoration.** $|x+y|\le2$, donc $|x^2-y^2|\le2|x-y|$. ;; **Uniforme continuité.** Pour $\varepsilon>0$, $\delta=\dfrac\varepsilon2$ convient, indépendamment du point : la fonction, $2$-lipschitzienne, est uniformément continue.
c-multivariable-0 ¦ **Point critique.** $f$ est polynomiale sur l'ouvert $\mathbb R^2$ : $\nabla f=(2x+y-3,\ x+2y)$. Il s'annule seulement en $(2,-1)$. ;; **Hessienne.** $H=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, de déterminant $3>0$ et de trace $4>0$ : définie positive. ;; **Caractère global.** $f$ étant quadratique, $f(a+h)=f(a)+\dfrac12h^{\top}Hh$ : le minimum est global. ;; **Valeur.** $f(2,-1)=4-2+1-6=-3$.
c-multivariable-1 ¦ **Principe.** Pour la dérivée partielle en $x$, $y$ est traité comme une constante, et inversement. ;; **Composition.** $(e^u)'=u'e^u$ avec $u=xy$. ;; **Résultat.** $\dfrac{\partial f}{\partial x}=ye^{xy}$ et $\dfrac{\partial f}{\partial y}=xe^{xy}$.
c-multivariable-2 ¦ **Condition.** $\ln t$ est définie si et seulement si $t>0$. ;; **Ici.** Il faut $x-y>0$, soit $y<x$. ;; **Domaine.** Le demi-plan ouvert situé sous la droite $y=x$, droite exclue.
c-multivariable-3 ¦ **Définition.** La ligne de niveau $2$ est $\{(x,y)\mid f(x,y)=2\}$. ;; **Équation.** $x+y=2$. ;; **Nature.** C'est la droite $y=2-x$.
c-multivariable-4 ¦ **Briques.** Les applications $(x,y)\mapsto x$ et $(x,y)\mapsto y$ sont continues sur $\mathbb R^2$. ;; **Opérations.** Produits, combinaisons linéaires de fonctions continues sont continues. ;; **Conclusion.** $f$, polynomiale en $(x,y)$, est continue sur $\mathbb R^2$.
c-multivariable-5 ¦ **Dérivées.** $\partial_xf=2x$ et $\partial_yf=2y$, soit $2$ et $4$ en $(1,2)$ ; $f(1,2)=5$. ;; **Formule.** $z=f(a,b)+\partial_xf(a,b)(x-a)+\partial_yf(a,b)(y-b)$. ;; **Résultat.** $z=5+2(x-1)+4(y-2)=2x+4y-5$.
c-multivariable-6 ¦ **Règle de la chaîne.** $g'(t)=\partial_xf\cdot x'(t)+\partial_yf\cdot y'(t)$, avec $x=\cos t$, $y=\sin t$. ;; **Calcul.** $g'(t)=2\cos t(-\sin t)+2\sin t\cos t=0$. ;; **Contrôle.** $g(t)=\cos^2t+\sin^2t=1$ est bien constante.
c-multivariable-7 ¦ **Gradient.** $\nabla f=(2xy,\,x^2)$, soit $(2,1)$ en $(1,1)$. ;; **Vecteur.** $\left(\dfrac35,\dfrac45\right)$ est unitaire. ;; **Dérivée directionnelle.** $f$ étant de classe $\mathcal C^1$ : $\nabla f\cdot u=\dfrac65+\dfrac45=2$.
c-complex-0 ¦ **Module.** $|z|=\sqrt{3+1}=2$. ;; **Argument.** $\cos\theta=\dfrac{\sqrt3}2$ et $\sin\theta=\dfrac12$, donc $\theta=\dfrac\pi6\ [2\pi]$. ;; **Formes.** $z=2\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)=2e^{i\pi/6}$. ;; **Puissance.** $z^{12}=2^{12}e^{12i\pi/6}=4096\,e^{2i\pi}=4096$.
c-complex-1 ¦ **Position.** $i$ est sur l'axe imaginaire positif, $-3$ sur l'axe réel négatif, $-2i$ sur l'axe imaginaire négatif. ;; **Arguments (modulo $2\pi$).** $\arg i=\dfrac\pi2$, $\arg(-3)=\pi$, $\arg(-2i)=-\dfrac\pi2$.
c-complex-2 ¦ **Définition.** $|a+ib|=\sqrt{a^2+b^2}$. ;; **Calcul.** $|2-2i|=\sqrt{4+4}=\sqrt8=2\sqrt2$.
c-complex-3 ¦ **Formule d'Euler.** $e^{i\pi/2}=\cos\dfrac\pi2+i\sin\dfrac\pi2=i$. ;; **Résultat.** $3e^{i\pi/2}=3i$.
c-complex-4 ¦ **Écriture.** $e^{i\theta}=\cos\theta+i\sin\theta$ avec $\theta$ réel. ;; **Conjugué.** $\cos\theta-i\sin\theta$. ;; **Parité.** $\cos(-\theta)=\cos\theta$ et $\sin(-\theta)=-\sin\theta$, donc c'est $e^{-i\theta}$.
c-complex-5 ¦ **Module.** $|1-i\sqrt3|=\sqrt{1+3}=2$. ;; **Argument.** $\cos\theta=\dfrac12$ et $\sin\theta=-\dfrac{\sqrt3}2$, donc $\theta=-\dfrac\pi3$. ;; **Forme exponentielle.** $1-i\sqrt3=2e^{-i\pi/3}$.
c-complex-6 ¦ **Produit.** Les modules se multiplient et les arguments s'ajoutent : $6e^{i(\pi/4+\pi/12)}=6e^{i\pi/3}$. ;; **Forme algébrique.** $6\left(\dfrac12+i\dfrac{\sqrt3}2\right)=3+3i\sqrt3$.
c-complex-7 ¦ **Définition.** Dans $re^{i\theta}$, on exige $r>0$ ; or $-2<0$. ;; **Correction.** $-1=e^{i\pi}$. ;; **Résultat.** $-2e^{i\pi/3}=2e^{i\pi}e^{i\pi/3}=2e^{4i\pi/3}$.
c-complex-9 ¦ **Forme exponentielle.** $1+i=\sqrt2\,e^{i\pi/4}$, donc $(1+i)^n=2^{n/2}e^{in\pi/4}$. ;; **Condition.** Un complexe non nul est réel si et seulement si son argument appartient à $\pi\mathbb Z$. ;; **Résolution.** $\dfrac{n\pi}4=k\pi$ équivaut à $n=4k$ : les multiples de $4$.
c-complex-10 ¦ **Rotation.** De centre $O$ et d'angle $\theta$ : $z'=e^{i\theta}z$. ;; **Ici.** $e^{i\pi/2}=i$. ;; **Image.** $z'=i(2+i)=-1+2i$.
c-complex-11 ¦ **Écriture.** $|z|=1$ donc $z=e^{i\theta}$ avec $\theta$ réel, et $\dfrac1z=e^{-i\theta}=\overline z$. ;; **Somme.** $z+\dfrac1z=e^{i\theta}+e^{-i\theta}=2\cos\theta$. ;; **Conclusion.** C'est un réel de $[-2,2]$.
c-complex-14 ¦ **Angle moitié.** $1+e^{i\pi/3}=e^{i\pi/6}\left(e^{-i\pi/6}+e^{i\pi/6}\right)=2\cos\dfrac\pi6\,e^{i\pi/6}$. ;; **Signe.** $2\cos\dfrac\pi6=\sqrt3>0$. ;; **Module.** Il vaut $\sqrt3$.
c-polynomials-0 ¦ **Différence de carrés.** $X^4-1=(X^2-1)(X^2+1)=(X-1)(X+1)(X^2+1)$. ;; **Sur $\mathbb R$.** $X^2+1$ est de degré $2$ sans racine réelle : irréductible. La factorisation est terminée. ;; **Sur $\mathbb C$.** $X^2+1=(X-i)(X+i)$, donc $X^4-1=(X-1)(X+1)(X-i)(X+i)$.
c-polynomials-1 ¦ **Termes dominants.** Celui de $PQ$ est le produit des termes dominants, de coefficient non nul. ;; **Degré.** $\deg(PQ)=\deg P+\deg Q=7$.
c-polynomials-2 ¦ **Minoration.** Pour tout réel $x$, $x^2\ge0$, donc $x^2+1\ge1>0$. ;; **Conclusion.** $X^2+1$ n'a aucune racine réelle (ses racines complexes sont $\pm i$).
c-polynomials-3 ¦ **Linéarité.** $(X^3)'=3X^2$ et $(3X)'=3$. ;; **Résultat.** $P'=3X^2-3=3(X-1)(X+1)$.
c-polynomials-4 ¦ **Critère.** $a$ est racine de multiplicité $m$ si $P(a)=\dots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\neq0$. ;; **Calculs.** $P(1)=0$, $P'(X)=3X^2-3$ donne $P'(1)=0$, et $P''(1)=6\neq0$. ;; **Multiplicité.** $2$. Vérification : $X^3-3X+2=(X-1)^2(X+2)$.
c-polynomials-5 ¦ **Division.** $X^{10}=(X-1)Q+r$ avec $r$ constant. ;; **Évaluation en $1$.** $1^{10}=0+r$. ;; **Reste.** $r=1$.
c-polynomials-6 ¦ **Forme du reste.** Le diviseur est de degré $2$ : $X^n=(X-1)(X-2)Q+aX+b$. ;; **Évaluations.** En $1$ : $a+b=1$. En $2$ : $2a+b=2^n$. ;; **Résolution.** $a=2^n-1$ et $b=2-2^n$. ;; **Reste.** $(2^n-1)X+2-2^n$.
c-polynomials-7 ¦ **Factorisations.** $X^2-1=(X-1)(X+1)$ et $X^2-3X+2=(X-1)(X-2)$. ;; **Facteurs communs.** Seul $X-1$ est commun. ;; **PGCD (unitaire).** $X-1$.
c-polynomials-8 ¦ **Relations de Viète.** Pour $X^3+aX^2+bX+c$ : somme $=-a$, produit $=-c$. ;; **Ici.** Somme $6$, produit $6$. ;; **Contrôle.** $X^3-6X^2+11X-6=(X-1)(X-2)(X-3)$.
c-polynomials-9 ¦ **Forme.** $P=aX^2+bX+c$. ;; **Conditions.** $c=1$, $a+b+c=3$, $4a+2b+c=7$, soit $a+b=2$ et $4a+2b=6$. ;; **Résolution.** $a=1$, $b=1$. ;; **Polynôme.** $P=X^2+X+1$, unique (interpolation de Lagrange).
c-polynomials-10 ¦ **Compléter le carré.** $X^4+4=(X^2+2)^2-4X^2$. ;; **Différence de carrés.** $(X^2-2X+2)(X^2+2X+2)$. ;; **Irréductibilité.** Chaque trinôme a un discriminant égal à $-4<0$ : la factorisation sur $\mathbb R$ est terminée.
c-polynomials-11 ¦ **Théorème.** Un polynôme non nul de degré $n$ a au plus $n$ racines distinctes. ;; **Contraposée.** S'il a une infinité de racines, il en a plus que tout entier $n$. ;; **Conclusion.** Il est donc nul.
c-polynomials-12 ¦ **Récurrence.** $P(X+1)=P(X)$ donne $P(n)=P(0)$ pour tout $n\in\mathbb N$. ;; **Polynôme auxiliaire.** $Q=P-P(0)$ a une infinité de racines. ;; **Conclusion.** $Q=0$, donc $P$ est constant.
c-linear-systems-0 ¦ **Transvections.** $L_2\leftarrow L_2-L_1$ donne $y+2z=3$ ; $L_3\leftarrow L_3-2L_1$ donne $-3y-z=-4$. ;; **Nouvelle transvection.** $L_3\leftarrow L_3+3L_2$ donne $5z=5$. ;; **Remontée.** $z=1$, puis $y=3-2=1$, puis $x=3-1-1=1$. ;; **Conclusion.** L'unique solution est $(1,1,1)$.
c-linear-systems-1 ¦ **Homogène.** Le système s'écrit $AX=0$. ;; **Solution évidente.** $A0=0$ : le vecteur nul convient toujours. ;; **Conclusion.** Non, un système homogène a toujours au moins une solution.
c-linear-systems-2 ¦ **Transvection.** $L_2\leftarrow L_2-L_1$ donne $-2y=-2$, soit $y=1$. ;; **Remontée.** $x=2-y=1$. ;; **Conclusion.** $S=\{(1,1)\}$.
c-linear-systems-3 ¦ **Transvection.** $L_2\leftarrow L_2-2L_1$ donne $0=0$. ;; **Rang.** Il reste la seule équation $x+y=1$ : rang $1$ pour $2$ inconnues. ;; **Solutions.** En posant $x=t$ : $S=\{(t,1-t),\ t\in\mathbb R\}$.
c-linear-systems-4 ¦ **Transvection.** $L_2\leftarrow L_2-L_1$ donne $-2y=2$, soit $y=-1$. ;; **Première équation.** $x+z=2$. ;; **Paramètre.** $x=t$, $z=2-t$. ;; **Solutions.** $S=\{(t,-1,2-t),\ t\in\mathbb R\}$.
c-linear-systems-5 ¦ **Combinaison.** $L_1-L_2$ donne $x-z=-1$. ;; **Comparaison avec $L_3$.** $x-z=a$ est compatible avec cette égalité si et seulement si $a=-1$. ;; **Réciproque.** Pour $a=-1$, $(x,y,z)=(t,1-t,1+t)$ convient.
c-linear-systems-6 ¦ **Équations.** La seconde est le double de la première : le rang vaut $1$. ;; **Théorème du rang.** La dimension des solutions est $3-1$. ;; **Résultat.** $2$ : c'est le plan $x+y-z=0$.
c-linear-systems-9 ¦ **Système.** $a+b+c=2$, $4a+2b+c=3$, $9a+3b+c=6$. ;; **Transvections.** $L_2-L_1$ : $3a+b=1$ ; $L_3-L_2$ : $5a+b=3$. ;; **Résolution.** $2a=2$ donne $a=1$, puis $b=-2$, $c=3$. ;; **Parabole.** $y=x^2-2x+3$.
c-linear-systems-10 ¦ **Théorème du rang.** Les solutions forment un sous-espace affine de dimension $n-\operatorname{rg}A$. ;; **Ici.** $5-3=2$ : deux paramètres libres.
c-linear-systems-11 ¦ **Équivalence.** Comme $AX_0=B$ : $AX=B$ si et seulement si $AX=AX_0$. ;; **Linéarité.** C'est $A(X-X_0)=0$, soit $X-X_0\in\ker A$. ;; **Conclusion.** L'ensemble des solutions est $X_0+\ker A$.
c-linear-systems-12 ¦ **Rang.** $A$ est de taille $n\times p$ : $\operatorname{rg}A\le n$. ;; **Théorème du rang.** $\dim\ker A=p-\operatorname{rg}A\ge p-n>0$. ;; **Conclusion.** $\ker A\neq\{0\}$ : il existe une solution non nulle.
c-linear-systems-14 ¦ **Condition nécessaire.** $L_1+L_3$ et $L_2+L_4$ ont le même premier membre, et $1+3=2+2=4$. ;; **Résolution.** $x_1=t$, puis $x_2=1-t$, $x_3=2-x_2=1+t$, $x_4=3-x_3=2-t$. ;; **Vérification.** $x_4+x_1=2$. ;; **Solutions.** $S=\{(t,1-t,1+t,2-t),\ t\in\mathbb R\}$.
c-probability-0 ¦ **Tirage sans remise.** Au second tirage, il reste $7$ boules. ;; **Deux rouges.** $\dfrac58\times\dfrac47=\dfrac5{14}$. ;; **Une de chaque.** Deux ordres possibles : $\dfrac58\times\dfrac37+\dfrac38\times\dfrac57=\dfrac{15}{28}$. ;; **Au moins une verte.** C'est le contraire de « deux rouges » : $1-\dfrac5{14}=\dfrac9{14}$.
c-probability-1 ¦ **Équiprobabilité.** Les $32$ cartes ont la même probabilité d'être tirées. ;; **Comptage.** Il y a $8$ cœurs. ;; **Probabilité.** $\dfrac{8}{32}=\dfrac14$.
c-probability-2 ¦ **Événement contraire.** « Ne pas tirer un as » est le contraire de « tirer un as ». ;; **As.** $P=\dfrac4{32}=\dfrac18$. ;; **Résultat.** $1-\dfrac18=\dfrac78$.
c-probability-3 ¦ **Univers.** $36$ couples équiprobables. ;; **Cas favorables.** La somme $12$ impose $(6,6)$, un seul couple. ;; **Probabilité.** $\dfrac1{36}$.
c-probability-4 ¦ **Propriété.** La somme des probabilités des issues vaut $1$. ;; **Calcul.** $p=1-(0{,}1+0{,}25+0{,}4)=0{,}25$, valeur bien comprise entre $0$ et $1$.
c-probability-6 ¦ **Indépendance.** Les quatre lancers sont indépendants. ;; **Contraire.** « Aucun six » : $\left(\dfrac56\right)^4=\dfrac{625}{1296}$. ;; **Résultat.** $1-\dfrac{625}{1296}=\dfrac{671}{1296}$.
c-probability-7 ¦ **Définition.** $A$ et $B$ sont indépendants si $P(A\cap B)=P(A)P(B)$. ;; **Calcul.** $P(A)P(B)=0{,}3\times0{,}6=0{,}18$. ;; **Conclusion.** $0{,}18\neq0{,}2$ : ils ne sont pas indépendants.
c-probability-8 ¦ **Modèle.** $X$ suit $\mathcal B\left(2,\tfrac12\right)$. ;; **Loi.** $P(X=0)=\tfrac14$, $P(X=1)=\tfrac12$, $P(X=2)=\tfrac14$. ;; **Espérance.** $E(X)=0\times\tfrac14+1\times\tfrac12+2\times\tfrac14=1$.
c-probability-9 ¦ **Gain.** $G$ est la recette moins la mise de $2$ €. ;; **Recette moyenne.** Seules les faces $2,4,6$ rapportent : $\dfrac{2+4+6}{6}=2$. ;; **Espérance du gain.** $E(G)=2-2=0$. ;; **Conclusion.** Le jeu est équitable, ni favorable ni défavorable.
c-probability-10 ¦ **Partition.** Le colis part par la route ($R$, $0{,}7$) ou par avion ($\overline R$, $0{,}3$). ;; **Probabilités totales.** $P(H)=P(R)P_R(H)+P(\overline R)P_{\overline R}(H)$. ;; **Calcul.** $0{,}7\times0{,}9+0{,}3\times0{,}98=0{,}63+0{,}294=0{,}924$.
c-probability-12 ¦ **Décomposition.** Le joueur 1 gagne immédiatement ($\tfrac16$), ou bien les deux échouent ($\left(\tfrac56\right)^2$) et la partie recommence à l'identique. ;; **Équation.** $p=\dfrac16+\dfrac{25}{36}p$. ;; **Résolution.** $\dfrac{11}{36}p=\dfrac16$, donc $p=\dfrac6{11}$.
c-probability-14 ¦ **Contraire.** La probabilité de n'avoir aucun pile en $n$ lancers est $\dfrac1{2^n}$. ;; **Condition.** $1-\dfrac1{2^n}\ge0{,}99$ équivaut à $2^n\ge100$. ;; **Résolution.** $2^6=64<100\le128=2^7$. ;; **Réponse.** Il faut au moins $7$ lancers.
c-differential-equations-4 ¦ **Vérification.** $y=xe^x$ donne $y'=(1+x)e^x$, donc $y'-y=e^x$. ;; **Équation homogène.** $y'-y=0$ a pour solutions $\lambda e^x$. ;; **Toutes les solutions.** Solution particulière plus homogène : $y=(x+\lambda)e^x$, $\lambda\in\mathbb R$.
c-differential-equations-5 ¦ **Homogène.** $y'+3y=0$ : $y=\lambda e^{-3x}$. ;; **Particulière.** La constante $2$ vérifie $0+3\times2=6$. ;; **Solutions.** $y=2+\lambda e^{-3x}$, $\lambda\in\mathbb R$.
c-differential-equations-6 ¦ **Primitive.** $y'+a(x)y=0$ avec $a(x)=-\dfrac1x$, de primitive $A(x)=-\ln x$ sur $]0,+\infty[$. ;; **Théorème.** Les solutions sont $y=\lambda e^{-A(x)}=\lambda e^{\ln x}$. ;; **Résultat.** $y=\lambda x$, $\lambda\in\mathbb R$.
c-differential-equations-7 ¦ **Équation caractéristique.** $r^2-5r+6=0$, de discriminant $1$. ;; **Racines.** $2$ et $3$, réelles distinctes. ;; **Solutions.** $y=\lambda e^{2x}+\mu e^{3x}$, $(\lambda,\mu)\in\mathbb R^2$.
c-differential-equations-12 ¦ **Reconnaissance.** $xy'+y=(xy)'$. ;; **Intégration.** $(xy)'=\cos x$ donne $xy=\sin x+C$. ;; **Solutions.** Comme $x>0$ : $y=\dfrac{\sin x+C}{x}$, $C\in\mathbb R$.
c-differential-equations-13 ¦ **Dérivée d'un produit.** $\big((1+x^2)y\big)'=(1+x^2)y'+2xy$. ;; **Intégration.** $(1+x^2)y=x+C$. ;; **Solutions.** $1+x^2>0$, donc $y=\dfrac{x+C}{1+x^2}$ sur $\mathbb R$.
c-differential-equations-14 ¦ **Superposition.** Pour $y'-y=e^{2x}$, $y_1=e^{2x}$ convient ; pour $y'-y=1$, $y_2=-1$. ;; **Homogène.** $\lambda e^x$. ;; **Solutions.** $y=e^{2x}-1+\lambda e^x$, $\lambda\in\mathbb R$.
c-differential-equations-15 ¦ **Équation caractéristique.** $r^2+4=0$ : $r=\pm2i$. ;; **Solutions générales.** $y=\lambda\cos2x+\mu\sin2x$. ;; **Conditions initiales.** $y(0)=\lambda=1$ et $y'(0)=2\mu=2$. ;; **Solution.** $y=\cos2x+\sin2x$.
c-differential-equations-16 ¦ **Équation caractéristique.** $(r-1)^2=0$ : racine double $1$. ;; **Solutions générales.** $y=(\lambda x+\mu)e^x$. ;; **Conditions.** $y(0)=\mu=0$, puis $y'(x)=\lambda(1+x)e^x$ donne $\lambda=1$. ;; **Solution.** $y=xe^x$.
c-euclidean-0 ¦ **Vecteur normal.** Le plan est l'orthogonal de $n=(1,1,1)$. ;; **Projection.** $p(v)=v-\dfrac{\langle v,n\rangle}{\|n\|^2}n$, avec $\langle v,n\rangle=9$ et $\|n\|^2=3$. ;; **Résultat.** $p(v)=(1,2,6)-3(1,1,1)=(-2,-1,3)$, qui vérifie bien $x+y+z=0$. ;; **Distance.** $\|v-p(v)\|=\|3(1,1,1)\|=3\sqrt3$.
c-euclidean-1 ¦ **Base orthonormée.** $\|x\|=\sqrt{x_1^2+x_2^2+x_3^2}$. ;; **Calcul.** $\sqrt{1+4+4}=\sqrt9=3$.
c-euclidean-2 ¦ **Critère.** Deux vecteurs sont orthogonaux si leur produit scalaire est nul. ;; **Calcul.** $1\times3+2\times0+(-1)\times3=0$. ;; **Conclusion.** Ils sont orthogonaux.
c-euclidean-3 ¦ **Norme.** $\|(3,4)\|=\sqrt{9+16}=5$. ;; **Normalisation.** On divise par la norme, ce qui conserve le sens. ;; **Résultat.** $\left(\dfrac35,\dfrac45\right)$.
c-euclidean-5 ¦ **Condition.** $(x,y,z)$ est orthogonal à $(1,1,0)$ si et seulement si $x+y=0$. ;; **Paramétrage.** $(x,-x,z)=x(1,-1,0)+z(0,0,1)$. ;; **Base.** $\big((1,-1,0),(0,0,1)\big)$ : un plan, de dimension $3-1$.
c-euclidean-6 ¦ **Bilinéarité.** $\left\|\sum u_i\right\|^2=\left\langle\sum_iu_i,\sum_ju_j\right\rangle=\sum_{i,j}\langle u_i,u_j\rangle$. ;; **Orthogonalité.** $\langle u_i,u_j\rangle=0$ pour $i\neq j$. ;; **Conclusion.** Il reste $\sum_i\|u_i\|^2$ (théorème de Pythagore généralisé).
c-euclidean-9 ¦ **Projeté.** Sur la droite dirigée par $u=(1,1)$ : $p=\dfrac{\langle v,u\rangle}{\|u\|^2}u=\dfrac42(1,1)=(2,2)$. ;; **Reste.** $v-p=(1,-1)$, orthogonal à $u$. ;; **Distance.** $\|v-p\|=\sqrt2$.
c-sec-calcul-0 ¦ **Développement.** $A(x)=4x^2+12x+9-(x^2-2x+1)=3x^2+14x+8$. ;; **Factorisation.** Avec $a^2-b^2=(a-b)(a+b)$ : $A(x)=\big((2x+3)-(x-1)\big)\big((2x+3)+(x-1)\big)=(x+4)(3x+2)$. ;; **Équation.** Un produit est nul si et seulement si un facteur est nul : $S=\left\{-4,\,-\tfrac23\right\}$.
c-sec-calcul-1 ¦ **Distributivité.** $k(a-b)=ka-kb$. ;; **Calcul.** $3\times2x-3\times5=6x-15$.
c-sec-calcul-2 ¦ **Double distributivité.** $(x+4)(x-7)=x^2-7x+4x-28$. ;; **Réduction.** $-7x+4x=-3x$, d'où $x^2-3x-28$.
c-sec-calcul-3 ¦ **Facteur commun.** $6x^2=3x\times2x$ et $9x=3x\times3$. ;; **Factorisation.** $3x(2x+3)$. ;; **Contrôle.** En développant, on retrouve $6x^2+9x$.
c-sec-calcul-4 ¦ **Identité.** $(a-b)^2=a^2-2ab+b^2$ avec $a=x$, $b=5$. ;; **Calcul.** $x^2-10x+25$.
c-sec-calcul-5 ¦ **Différence de carrés.** $49=7^2$, donc $x^2-49=x^2-7^2$. ;; **Factorisation.** $(x-7)(x+7)$.
c-sec-calcul-6 ¦ **Carré parfait.** $x^2+2\times5\times x+5^2$, de la forme $a^2+2ab+b^2$. ;; **Factorisation.** $(x+5)^2$.
c-sec-calcul-7 ¦ **Règles.** $a^ma^n=a^{m+n}$ et $\dfrac{a^m}{a^n}=a^{m-n}$. ;; **Calcul.** $2^{3+4-5}=2^2=4$.
c-sec-calcul-8 ¦ **Facteur commun.** La parenthèse $(x+1)$ figure dans les deux termes. ;; **Mise en facteur.** $(x+1)\big((x-2)+(3x+5)\big)$. ;; **Réduction.** $(x+1)(4x+3)$.
c-sec-calcul-9 ¦ **Différence de carrés.** $(2x-1)^2-4^2$. ;; **Factorisation.** $(2x-1-4)(2x-1+4)$. ;; **Réduction.** $(2x-5)(2x+3)$.
c-sec-calcul-10 ¦ **Conditions.** $x\neq0$ et $x\neq-1$. ;; **Même dénominateur.** $\dfrac{x+1}{x(x+1)}-\dfrac{x}{x(x+1)}$. ;; **Résultat.** $\dfrac1{x(x+1)}$.
c-sec-calcul-11 ¦ **Carrés parfaits.** $50=25\times2$ et $18=9\times2$. ;; **Simplification.** $\sqrt{50}=5\sqrt2$ et $\sqrt{18}=3\sqrt2$. ;; **Somme.** $8\sqrt2$.
c-sec-calcul-12 ¦ **Expression conjuguée.** On multiplie numérateur et dénominateur par $\sqrt3+1\neq0$. ;; **Dénominateur.** $(\sqrt3-1)(\sqrt3+1)=3-1=2$. ;; **Résultat.** $\dfrac{\sqrt3+1}{2}$.
c-sec-calcul-13 ¦ **Écriture.** $101=100+1$ et $99=100-1$. ;; **Identité.** $(a+b)(a-b)=a^2-b^2$. ;; **Calcul.** $100^2-1^2=10\,000-1=9\,999$.
c-sec-calcul-14 ¦ **Membre de gauche.** $\sqrt{9+16}=\sqrt{25}=5$. ;; **Membre de droite.** $\sqrt9+\sqrt{16}=3+4=7$. ;; **Conclusion.** $5\neq7$ : en général $\sqrt{a+b}\neq\sqrt a+\sqrt b$ (un contre-exemple suffit).
c-sec-calcul-15 ¦ **Notation.** Les entiers consécutifs s'écrivent $n$ et $n+1$. ;; **Différence.** $(n+1)^2-n^2=n^2+2n+1-n^2=2n+1$. ;; **Conclusion.** $2n+1$ est de la forme $2\times\text{entier}+1$ : il est impair.
c-sec-calcul-16 ¦ **Regroupement.** $n(n+3)=n^2+3n$ et $(n+1)(n+2)=n^2+3n+2$. ;; **Changement d'écriture.** Avec $X=n^2+3n$, l'expression vaut $X(X+2)+1$. ;; **Carré.** $X^2+2X+1=(X+1)^2$. ;; **Conclusion.** C'est $(n^2+3n+1)^2$, un carré parfait.
c-sec-calcul-17 ¦ **Identité.** $(a+b)^2=a^2+2ab+b^2$. ;; **Isolement.** $a^2+b^2=(a+b)^2-2ab$. ;; **Calcul.** $25-2\times3=19$.
c-sec-calcul-18 ¦ **Facteur commun.** $x^3-x=x(x^2-1)$. ;; **Différence de carrés.** $x^2-1=(x-1)(x+1)$. ;; **Résultat.** $x(x-1)(x+1)$.
c-sec-calcul-19 ¦ **Valeur interdite.** $x^2-6x+9=(x-3)^2$ s'annule pour $x=3$. ;; **Factorisation.** $\dfrac{(x-3)(x+3)}{(x-3)^2}$. ;; **Simplification.** Pour $x\neq3$ : $\dfrac{x+3}{x-3}$.
c-sec-calcul-20 ¦ **Carré positif.** Pour $a,b\ge0$ : $(\sqrt a-\sqrt b)^2\ge0$. ;; **Développement.** $a-2\sqrt{ab}+b\ge0$. ;; **Conclusion.** $\dfrac{a+b}{2}\ge\sqrt{ab}$, avec égalité si et seulement si $a=b$.
c-sec-equations-0 ¦ **Zéros des facteurs.** $2x-1=0$ pour $x=\tfrac12$ et $x+3=0$ pour $x=-3$. ;; **Signe de chaque facteur.** $x+3$ est négatif avant $-3$, positif après ; $2x-1$ est négatif avant $\tfrac12$, positif après. ;; **Tableau de signes.** Avant $-3$ : deux facteurs négatifs, produit positif. Entre $-3$ et $\tfrac12$ : signes contraires, produit négatif. Après $\tfrac12$ : deux facteurs positifs, produit positif. ;; **Solutions.** $S=\left[-3,\tfrac12\right]$, bornes incluses car l'inégalité est large.
c-sec-equations-1 ¦ **Équivalences.** $5x-7=8\iff5x=15$. ;; **Division par $5\neq0$.** $x=3$. ;; **Solution.** $S=\{3\}$.
c-sec-equations-2 ¦ **Développement.** $2x+6=4x$. ;; **Regroupement.** $6=2x$. ;; **Solution.** $x=3$, donc $S=\{3\}$. Contrôle : $2\times6=12=4\times3$.
c-sec-equations-3 ¦ **Soustraction.** On retranche $4$ aux deux membres : le sens est conservé. ;; **Résultat.** $x\le5$. ;; **Solutions.** $S=\,]-\infty,5]$.
c-sec-equations-4 ¦ **Factorisation.** $x^2-25=0\iff(x-5)(x+5)=0$. ;; **Produit nul.** $x=5$ ou $x=-5$. ;; **Solutions.** $S=\{-5,5\}$.
c-sec-equations-5 ¦ **Substitution.** Pour $x=2$, le membre de gauche vaut $3\times2-1=5$. ;; **Comparaison.** Il est égal au membre de droite. ;; **Conclusion.** Oui, $2$ est solution.
c-sec-equations-6 ¦ **Regroupement.** $4x-2x=7+3$. ;; **Réduction.** $2x=10$. ;; **Solution.** $x=5$. Contrôle : $17=17$.
c-sec-equations-7 ¦ **Regroupement.** $-x-2x\ge9-3$, soit $-3x\ge6$. ;; **Division par $-3<0$.** Le sens de l'inégalité change : $x\le-2$. ;; **Solutions.** $S=\,]-\infty,-2]$.
c-sec-equations-8 ¦ **Dénominateur commun.** On multiplie les deux membres par $6>0$ : $3(x+1)-2x=6$. ;; **Réduction.** $x+3=6$. ;; **Solution.** $S=\{3\}$.
c-sec-equations-9 ¦ **Carré nul.** $(x-2)^2=0$ si et seulement si $x-2=0$. ;; **Solution.** $S=\{2\}$, solution unique.
c-sec-equations-10 ¦ **Double inégalité.** On retranche $3$ aux trois membres : $-4<2x\le4$. ;; **Division par $2>0$.** $-2<x\le2$. ;; **Solutions.** $S=\,]-2,2]$.
c-sec-equations-11 ¦ **Mise en équation.** Soit $x$ le nombre : $3x-5=x+9$. ;; **Résolution.** $2x=14$. ;; **Conclusion.** Le nombre est $7$. Contrôle : $16=16$.
c-sec-equations-12 ¦ **Condition.** $x\neq3$. ;; **Quotient nul.** Un quotient est nul si et seulement si son numérateur est nul (dénominateur non nul). ;; **Résolution.** $2x+1=0$, soit $x=-\tfrac12\neq3$. ;; **Solutions.** $S=\left\{-\tfrac12\right\}$.
c-sec-equations-13 ¦ **Factorisation.** $x^2\le16\iff(x-4)(x+4)\le0$. ;; **Tableau de signes.** Entre $-4$ et $4$, $x-4$ est négatif et $x+4$ positif : le produit est négatif. En dehors, les deux facteurs ont le même signe : il est positif. ;; **Solutions.** $S=[-4,4]$, et non seulement $x\le4$.
c-sec-equations-15 ¦ **Carrés égaux.** $a^2=b^2\iff a=b$ ou $a=-b$. ;; **Premier cas.** $x-3=2x+1$ donne $x=-4$. ;; **Second cas.** $x-3=-2x-1$ donne $x=\tfrac23$. ;; **Solutions.** $S=\left\{-4,\tfrac23\right\}$.
c-sec-equations-16 ¦ **Inéquation.** A est plus avantageux quand $20+0{,}5x<0{,}9x$. ;; **Résolution.** $20<0{,}4x$, donc $x>50$. ;; **Conclusion.** Au-delà de $50$ km ; à $50$ km exactement, les deux coûtent $45$ €.
c-sec-vectors-0 ¦ **Parallélogramme.** Les diagonales ont même milieu : $[AC]$ a pour milieu $(2,4)$, donc $D=(2\times2-5,\,2\times4-3)=(-1,5)$. ;; **Côtés.** $AB^2=20$ et $BC^2=20$ : deux côtés consécutifs égaux, c'est un losange. ;; **Diagonale.** $AC^2=40=AB^2+BC^2$ : l'angle en $B$ est droit. ;; **Conclusion.** $ABCD$ est un carré.
c-sec-vectors-1 ¦ **Coordonnées.** $\overrightarrow{AB}=(5-2,\,3-(-1))=(3,4)$. ;; **Longueur.** En repère orthonormé, $AB=\sqrt{9+16}=5$.
c-sec-vectors-2 ¦ **Règle.** On additionne les coordonnées de même rang. ;; **Calcul.** $(1+3,\,2-5)=(4,-3)$.
c-sec-vectors-3 ¦ **Produit par un réel.** Chaque coordonnée est multipliée par $3$. ;; **Résultat.** $3u=(-6,3)$.
c-sec-vectors-4 ¦ **Test.** Un point appartient à la droite si ses coordonnées vérifient l'équation. ;; **Calcul.** $3\times2-1=5=y_M$. ;; **Conclusion.** $M$ appartient à la droite.
c-sec-vectors-5 ¦ **Formule.** $m=\dfrac{y_B-y_A}{x_B-x_A}$ avec $x_B\neq x_A$. ;; **Calcul.** $\dfrac{5-1}{2-0}=2$.
c-sec-vectors-7 ¦ **Pente de la seconde.** $\dfrac{4-0}{3-1}=2$. ;; **Critère.** Deux droites non verticales sont parallèles si et seulement si elles ont la même pente. ;; **Conclusion.** Elles sont parallèles (et distinctes, car $(1,0)$ n'est pas sur $y=2x+1$).
c-sec-vectors-8 ¦ **Traduction.** $\overrightarrow{AB}=u$ signifie $x_B-1=3$ et $y_B-4=-2$. ;; **Résultat.** $B(4,2)$.
c-sec-vectors-9 ¦ **Égalité des ordonnées.** $2x-1=-x+5$. ;; **Résolution.** $3x=6$, donc $x=2$. ;; **Ordonnée.** $y=2\times2-1=3$. Le point commun est $(2,3)$.
c-sec-vectors-10 ¦ **Longueurs.** $CA=\sqrt{2^2+5^2}=\sqrt{29}$ et $CB=\sqrt{(-2)^2+5^2}=\sqrt{29}$. ;; **Conclusion.** $CA=CB$ : le triangle est isocèle en $C$.
c-sec-vectors-11 ¦ **Abscisses égales.** Les deux points ont pour abscisse $3$ : la droite est verticale et n'a pas de coefficient directeur. ;; **Équation.** $x=3$.
c-sec-vectors-12 ¦ **Forme.** $y=-2x+p$. ;; **Point imposé.** $4=-2\times1+p$, donc $p=6$. ;; **Équation.** $y=-2x+6$.
c-sec-vectors-14 ¦ **Carrés des côtés.** $AB^2=20$, $AC^2=5$, $BC^2=25$. ;; **Réciproque de Pythagore.** $AB^2+AC^2=BC^2$. ;; **Conclusion.** Le triangle est rectangle en $A$, non isocèle.
c-sec-vectors-15 ¦ **Critère.** $u$ et $v$ sont colinéaires si et seulement si $\det(u,v)=0$. ;; **Équation.** $2\times6-3m=0$. ;; **Résultat.** $m=4$.
c-sec-vectors-16 ¦ **Distances au centre.** $\Omega A=\sqrt{3^2+4^2}=5$ et $\Omega B=\sqrt{(-3)^2+(-4)^2}=5$. ;; **Conclusion.** Les deux points sont sur le cercle de centre $\Omega$ et de rayon $5$ (ils sont même diamétralement opposés).
c-sec-vectors-17 ¦ **Caractérisation.** $I$ est le milieu de $[AA']$. ;; **Équations.** $\dfrac{2+x}{2}=5$ et $\dfrac{3+y}{2}=1$. ;; **Résultat.** $A'(8,-1)$.
c-sec-functions-0 ¦ **Image.** $f(-3)=9-4=5$. ;; **Antécédents de $5$.** $x^2=9$, soit $x=-3$ ou $x=3$. ;; **Zéros.** $f(x)=(x-2)(x+2)=0$ pour $x=\pm2$. ;; **Signe.** $f<0$ sur $]-2,2[$ et $f>0$ sur $]-\infty,-2[\cup]2,+\infty[$.
c-sec-functions-1 ¦ **Substitution.** $f(-2)=(-2)^2+(-2)$. ;; **Calcul.** $4-2=2$.
c-sec-functions-2 ¦ **Équation.** Chercher l'antécédent de $0$, c'est résoudre $2x-6=0$. ;; **Solution.** $x=3$.
c-sec-functions-3 ¦ **Condition.** La racine carrée exige $x-1\ge0$. ;; **Domaine.** $[1,+\infty[$.
c-sec-functions-4 ¦ **Fonction inverse.** $x\mapsto\dfrac1x$, définie pour $x\neq0$. ;; **Image.** L'image de $4$ est $\dfrac14$.
c-sec-functions-5 ¦ **Propriété.** La fonction racine carrée est strictement croissante sur $[0,+\infty[$. ;; **Application.** $0\le5<7$. ;; **Conclusion.** $\sqrt5<\sqrt7$.
c-sec-functions-6 ¦ **Zéro.** $5-x=0$ pour $x=5$. ;; **Sens.** La fonction affine a pour pente $-1<0$ : elle décroît. ;; **Signe.** Positive pour $x<5$, nulle en $5$, négative pour $x>5$.
c-sec-functions-7 ¦ **Variations.** La pente $-2$ est négative : $f$ est décroissante sur $\mathbb R$. ;; **Comparaison.** $1{,}1<1{,}2$ et $f$ décroît, donc l'ordre s'inverse. ;; **Conclusion.** $f(1{,}1)>f(1{,}2)$.
c-sec-functions-8 ¦ **Factorisation.** $x^2<9\iff(x-3)(x+3)<0$. ;; **Signe.** Négatif strictement entre les racines. ;; **Solutions.** $S=\,]-3,3[$.
c-sec-functions-9 ¦ **Condition.** $x\neq0$. ;; **Équivalence.** $\dfrac1x=4\iff1=4x$. ;; **Solution.** $S=\left\{\tfrac14\right\}$.
c-sec-functions-10 ¦ **Domaine.** $x\ge0$. ;; **Croissance.** Les deux membres sont positifs : $\sqrt x\ge3\iff x\ge9$. ;; **Solutions.** $S=[9,+\infty[$.
c-sec-functions-11 ¦ **Différence.** $x-x^2=x(1-x)$. ;; **Signe sur $[0,1]$.** $x\ge0$ et $1-x\ge0$, donc la différence est positive. ;; **Conclusion.** $x^2\le x$ sur $[0,1]$ ; pour $x>1$, c'est $x^2$ le plus grand.
c-sec-functions-12 ¦ **Pente.** $m=\dfrac{f(4)-f(1)}{4-1}=\dfrac{9-3}{3}=2$. ;; **Ordonnée à l'origine.** $f(1)=2+p=3$, donc $p=1$. ;; **Fonction.** $f(x)=2x+1$, et $f(4)=9$.
c-sec-functions-13 ¦ **Équation.** $x^2=x+2\iff x^2-x-2=0$. ;; **Factorisation.** $(x+1)(x-2)=0$. ;; **Points.** $(-1,1)$ et $(2,4)$.
c-sec-functions-14 ¦ **Différence.** $x^2-(2x-1)=x^2-2x+1=(x-1)^2$. ;; **Signe.** Un carré est positif ou nul. ;; **Conclusion.** $x^2\ge2x-1$ pour tout réel, avec égalité en $x=1$.
c-sec-functions-15 ¦ **Forme canonique.** $-x^2+4x=-(x-2)^2+4$. ;; **Majoration.** $-(x-2)^2\le0$, donc $f(x)\le4$. ;; **Maximum.** $4$, atteint en $x=2$.
c-sec-functions-16 ¦ **Calcul.** $f(-x)=(-x)^3=-x^3=-f(x)$, sur $\mathbb R$ symétrique par rapport à $0$. ;; **Interprétation.** $f$ est impaire : sa courbe est symétrique par rapport à l'origine.
c-sec-functions-17 ¦ **Hypothèse.** Soient $0<a<b$. ;; **Différence.** $\dfrac1a-\dfrac1b=\dfrac{b-a}{ab}$. ;; **Signe.** $b-a>0$ et $ab>0$. ;; **Conclusion.** $\dfrac1a>\dfrac1b$ : la fonction inverse est strictement décroissante sur $]0,+\infty[$.
c-sec-probability-0 ¦ **Effectif total.** $3+5+8+4=20$. ;; **Moyenne.** $\dfrac{24+50+96+56}{20}=\dfrac{226}{20}=11{,}3$. ;; **Médiane.** Les effectifs cumulés sont $3,8,16$ : les 10e et 11e notes valent $12$, la médiane est $12$. ;; **Fréquence.** $\dfrac{8+4}{20}=0{,}6$.
c-sec-probability-1 ¦ **Fréquence.** $\dfrac{7}{28}=0{,}25$. ;; **Pourcentage.** $0{,}25=25\,\%$.
c-sec-probability-2 ¦ **Définition.** L'étendue est la différence entre le maximum et le minimum. ;; **Calcul.** $15-3=12$.
c-sec-probability-3 ¦ **Équiprobabilité.** Huit faces de même probabilité. ;; **Cas favorables.** $2,4,6,8$ : quatre faces. ;; **Probabilité.** $\dfrac48=\dfrac12$.
c-sec-probability-4 ¦ **Contraire.** $P(\overline A)=1-P(A)$. ;; **Calcul.** $1-0{,}85=0{,}15$.
c-sec-probability-5 ¦ **Somme.** $10+20+30=60$. ;; **Moyenne.** $\dfrac{60}{3}=20$.
c-sec-probability-6 ¦ **Moyenne pondérée.** $\dfrac{3\times12+2\times15}{3+2}$. ;; **Calcul.** $\dfrac{66}{5}=13{,}2$.
c-sec-probability-7 ¦ **Série rangée.** $2,5,7,11$, de quatre valeurs. ;; **Valeurs centrales.** $5$ et $7$. ;; **Médiane.** $\dfrac{5+7}{2}=6$.
c-sec-probability-8 ¦ **Décalage.** Chaque valeur est augmentée de $2$ et l'ordre est conservé. ;; **Position.** La moyenne et la médiane augmentent de $2$. ;; **Dispersion.** Le maximum et le minimum augmentent tous deux de $2$ : l'étendue est inchangée.
c-sec-probability-9 ¦ **Contraire.** « Au moins un pile » est le contraire de « deux faces ». ;; **Deux faces.** $\dfrac12\times\dfrac12=\dfrac14$. ;; **Résultat.** $1-\dfrac14=\dfrac34$.
c-sec-probability-10 ¦ **Formule.** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. ;; **Calcul.** $0{,}6+0{,}5-0{,}2=0{,}9$.
c-sec-probability-11 ¦ **Coefficients.** Hausse : $1{,}2$. Baisse : $0{,}8$. ;; **Global.** $1{,}2\times0{,}8=0{,}96$. ;; **Conclusion.** Non : le prix a baissé de $4\,\%$.
c-sec-probability-12 ¦ **Univers.** $30$ élèves équiprobables. ;; **Cas favorables.** $6$ filles à lunettes. ;; **Probabilité.** $\dfrac{6}{30}=\dfrac15$. Les $18$ filles ne servent pas ici.
c-sec-probability-13 ¦ **Univers.** $36$ couples équiprobables. ;; **Favorables.** $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$. ;; **Probabilité.** $\dfrac{6}{36}=\dfrac16$.
c-sec-probability-14 ¦ **Total actuel.** $4\times11=44$. ;; **Total visé.** $5\times12=60$. ;; **Note nécessaire.** $60-44=16$.
c-sec-probability-15 ¦ **Durées.** $\dfrac{60}{60}=1$ h puis $\dfrac{60}{30}=2$ h. ;; **Vitesse moyenne.** Distance totale sur durée totale : $\dfrac{120}{3}=40$ km/h. ;; **Piège.** Ce n'est pas $45$ km/h, moyenne des deux vitesses.
c-sec-probability-16 ¦ **Somme.** $(x_1+a)+\dots+(x_n+a)=(x_1+\dots+x_n)+na$. ;; **Division par $n$.** La nouvelle moyenne vaut $\dfrac{x_1+\dots+x_n}{n}+a$. ;; **Conclusion.** La moyenne est augmentée de $a$.
c-sec-probability-18 ¦ **Univers.** Avec remise : $9$ couples équiprobables. ;; **Somme $>4$.** $(2,3)$, $(3,2)$, $(3,3)$. ;; **Probabilité.** $\dfrac39=\dfrac13$.
c-pre-quadratic-1 ¦ **Discriminant.** $\Delta=(-5)^2-4\times1\times4=9>0$. ;; **Racines.** $\dfrac{5\pm3}{2}$. ;; **Solutions.** $S=\{1,4\}$.
c-pre-quadratic-2 ¦ **Début d'un carré.** $x^2+6x=(x+3)^2-9$. ;; **Forme canonique.** $x^2+6x+5=(x+3)^2-9+5=(x+3)^2-4$.
c-pre-quadratic-3 ¦ **Tout d'un côté.** $x^2-7x=0$. ;; **Factorisation.** $x(x-7)=0$. ;; **Solutions.** $S=\{0,7\}$. Diviser par $x$ ferait perdre $0$.
c-pre-quadratic-4 ¦ **Carré parfait.** $x^2-6x+9=(x-3)^2$. ;; **Équation.** $(x-3)^2=0$. ;; **Solution double.** $S=\{3\}$.
c-pre-quadratic-5 ¦ **Discriminant.** $\Delta=1-4=-3<0$. ;; **Conclusion.** Aucune solution réelle : $S=\varnothing$. Le trinôme est strictement positif.
c-pre-quadratic-6 ¦ **Facteur commun.** $3(x^2-x-2)$. ;; **Racines.** $-1$ est racine et le produit vaut $-2$ : l'autre est $2$. ;; **Factorisation.** $3(x-2)(x+1)$.
c-pre-quadratic-7 ¦ **Abscisse.** $\alpha=-\dfrac{b}{2a}=2$. ;; **Ordonnée.** $\beta=f(2)=-4+8+1=5$. ;; **Nature.** $a=-1<0$ : le sommet $(2,5)$ est un maximum.
c-pre-quadratic-8 ¦ **Racines.** $\Delta=25$, racines $-2$ et $3$. ;; **Signe.** $a=1>0$ : négatif entre les racines. ;; **Solutions.** $S=\,]-2,3[$.
c-pre-quadratic-10 ¦ **Racine évidente.** $2-5+3=0$ : $1$ est racine. ;; **Produit des racines.** $\dfrac ca=\dfrac32$. ;; **Seconde racine.** $\dfrac32$. ;; **Solutions.** $S=\left\{1,\tfrac32\right\}$.
c-pre-quadratic-11 ¦ **Somme et produit.** Les nombres sont les racines de $x^2-7x+12=0$. ;; **Discriminant.** $\Delta=49-48=1$. ;; **Résultat.** $3$ et $4$.
c-pre-quadratic-12 ¦ **Équation.** $x^2-2x-3=0$. ;; **Racines.** $x=-1$ ou $x=3$. ;; **Ordonnées.** $y=x^2$. ;; **Points.** $(-1,1)$ et $(3,9)$.
c-pre-quadratic-13 ¦ **Modèle.** Longueur $x$, largeur $10-x$ avec $0<x<10$. ;; **Aire.** $A(x)=x(10-x)=25-(x-5)^2$. ;; **Maximum.** $25$, atteint pour $x=5$ : le rectangle est un carré.
c-pre-quadratic-14 ¦ **Domaine.** $x\neq1$. ;; **Facteurs.** $\dfrac{(x-2)(x+2)}{x-1}$, de valeurs charnières $-2,1,2$. ;; **Tableau de signes.** Négatif, positif, négatif, positif sur les quatre intervalles successifs. ;; **Solutions.** $S=[-2,1[\,\cup\,[2,+\infty[$.
c-pre-quadratic-15 ¦ **Forme factorisée.** $f(x)=a(x+1)(x-3)$. ;; **Condition.** $f(0)=-3a=6$, donc $a=-2$. ;; **Trinôme.** $f(x)=-2(x+1)(x-3)$.
c-pre-quadratic-16 ¦ **Changement de variable.** $X=x^2\ge0$ : $X^2-13X+36=0$. ;; **Racines.** $\Delta=169-144=25$, $X=4$ ou $X=9$. ;; **Retour.** $x=\pm2$ ou $x=\pm3$. ;; **Solutions.** $S=\{-3,-2,2,3\}$.
c-pre-quadratic-17 ¦ **Changement de variable.** $X=\sqrt x\ge0$ : $X^2-X-6=0$. ;; **Racines.** $X=3$ ou $X=-2$. ;; **Condition.** Seul $X=3\ge0$ convient. ;; **Solution.** $x=9$.
c-pre-quadratic-18 ¦ **Condition.** Une unique solution équivaut à $\Delta=0$. ;; **Discriminant.** $m^2-16=0$. ;; **Valeurs.** $m=4$ ou $m=-4$.
c-pre-quadratic-19 ¦ **Intersection.** $x^2=2x+k\iff x^2-2x-k=0$. ;; **Tangence.** Un seul point commun : $\Delta=0$. ;; **Calcul.** $4+4k=0$, donc $k=-1$, au point $(1,1)$.
c-pre-scalar-1 ¦ **Formule en repère orthonormé.** $u\cdot v=xx'+yy'$. ;; **Calcul.** $1\times2+4\times(-1)=-2$.
c-pre-scalar-2 ¦ **Norme.** $\|u\|=\sqrt{x^2+y^2}$. ;; **Calcul.** $\sqrt{25+144}=\sqrt{169}=13$.
c-pre-scalar-3 ¦ **Formule.** $u\cdot v=\|u\|\,\|v\|\cos\theta$. ;; **Calcul.** $3\times4\times\tfrac12=6$.
c-pre-scalar-4 ¦ **Formule.** $u\cdot v=\|u\|\,\|v\|\cos\theta$ pour des vecteurs non nuls. ;; **Orthogonalité.** $\theta=90^\circ$ et $\cos90^\circ=0$. ;; **Conclusion.** $u\cdot v=0$ (et aussi si l'un des vecteurs est nul).
c-pre-scalar-5 ¦ **Propriété.** $u\cdot u=\|u\|^2$, car l'angle entre $u$ et lui-même est nul. ;; **Calcul.** $7^2=49$.
c-pre-scalar-6 ¦ **Vecteurs colinéaires de sens contraires.** L'angle vaut $180^\circ$ et $\cos180^\circ=-1$. ;; **Calcul.** $u\cdot v=2\times5\times(-1)=-10$.
c-pre-scalar-7 ¦ **Critère.** Orthogonaux si et seulement si le produit scalaire est nul. ;; **Équation.** $2x+3\times(-4)=0$, soit $2x=12$. ;; **Solution.** $x=6$.
c-pre-scalar-9 ¦ **Développement.** $\|u+v\|^2=\|u\|^2+2u\cdot v+\|v\|^2$. ;; **Calcul.** $4+2\times(-1)+9=11$.
c-pre-scalar-10 ¦ **Développement.** $\|u+v\|^2=\|u\|^2+2u\cdot v+\|v\|^2$. ;; **Équation.** $49=9+2u\cdot v+25$. ;; **Résultat.** $u\cdot v=\dfrac{15}{2}$.
c-pre-scalar-11 ¦ **Al-Kashi.** Avec $\theta$ entre les côtés $5$ et $8$ : $7^2=5^2+8^2-2\times5\times8\cos\theta$. ;; **Calcul.** $49=89-80\cos\theta$, donc $\cos\theta=\tfrac12$. ;; **Angle.** $\theta=60^\circ$.
c-pre-scalar-12 ¦ **Caractérisation.** $M(x,y)$ est sur la droite si et seulement si $\overrightarrow{AM}\cdot u=0$. ;; **Calcul.** $3(x-1)+1\times(y-2)=0$. ;; **Équation.** $3x+y-5=0$.
c-pre-scalar-13 ¦ **Projection.** $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}$, où $H$ est le projeté de $C$ sur $(AB)$. ;; **Même sens.** $H$ est du côté de $B$ : le produit vaut $AB\times AH$. ;; **Résultat.** $6\times4=24$.
c-pre-scalar-17 ¦ **Développement.** $\|u+v\|^2=\|u\|^2+2u\cdot v+\|v\|^2$. ;; **Équivalence.** $\|u+v\|^2=\|u\|^2+\|v\|^2\iff2u\cdot v=0$. ;; **Conclusion.** C'est exactement $u\perp v$.
c-pre-sequences-0 ¦ **Relation.** $u_{n+1}=1{,}05u_n+50$, donc $u_1=1100$ et $u_2=1205$. ;; **Suite auxiliaire.** $v_{n+1}=u_{n+1}+1000=1{,}05u_n+1050=1{,}05(u_n+1000)=1{,}05v_n$. ;; **Terme général.** $v_0=2000$, donc $v_n=2000\times1{,}05^n$. ;; **Retour.** $u_n=2000\times1{,}05^n-1000$.
c-pre-sequences-1 ¦ **Terme général.** $u_n=u_0+nr$. ;; **Calcul.** $u_5=2+5\times(-3)=-13$.
c-pre-sequences-2 ¦ **Terme général.** $u_n=u_0q^n$. ;; **Calcul.** $u_4=5\times2^4=80$.
c-pre-sequences-3 ¦ **Différences.** $7-3=11-7=15-11=4$. ;; **Conclusion.** Sur les termes donnés, la différence est constante : suite arithmétique de raison $4$.
c-pre-sequences-4 ¦ **Quotients.** $\dfrac62=\dfrac{18}6=\dfrac{54}{18}=3$. ;; **Conclusion.** Sur les termes donnés, le quotient est constant : suite géométrique de raison $3$.
c-pre-sequences-5 ¦ **Formule explicite.** On remplace $n$ par $3$. ;; **Calcul.** $u_3=3^2+1=10$.
c-pre-sequences-6 ¦ **Formule.** $1+2+\dots+n=\dfrac{n(n+1)}{2}$. ;; **Calcul.** $\dfrac{100\times101}{2}=5050$.
c-pre-sequences-7 ¦ **Écart entre deux termes.** $u_8-u_3=(8-3)r$, soit $15=5r$ : $r=3$. ;; **Premier terme.** $u_0=u_3-3r=7-9=-2$.
c-pre-sequences-8 ¦ **Rapport.** $\dfrac{u_5}{u_2}=q^3=8$, donc $q=2$ (seul réel dont le cube vaut $8$). ;; **Premier terme.** $u_0=\dfrac{u_2}{q^2}=\dfrac{12}{4}=3$.
c-pre-sequences-9 ¦ **Différence.** $u_{n+1}-u_n=-2(n+1)+7-(-2n+7)=-2$. ;; **Signe.** Elle est strictement négative pour tout $n$. ;; **Conclusion.** La suite est strictement décroissante.
c-pre-sequences-10 ¦ **Signe.** $u_n=4\times0{,}7^n>0$. ;; **Quotient.** $\dfrac{u_{n+1}}{u_n}=0{,}7<1$. ;; **Conclusion.** La suite est strictement décroissante.
c-pre-sequences-11 ¦ **Dernier terme.** $u_{10}=3+10\times2=23$. ;; **Somme.** Nombre de termes $\times$ moyenne des extrêmes : $11\times\dfrac{3+23}{2}$. ;; **Résultat.** $143$. Il y a bien $11$ termes de $u_0$ à $u_{10}$.
c-pre-sequences-12 ¦ **Somme géométrique.** Raison $\tfrac12$, six termes. ;; **Formule.** $\dfrac{1-(1/2)^6}{1-1/2}$. ;; **Résultat.** $2\times\dfrac{63}{64}=\dfrac{63}{32}$.
c-pre-sequences-13 ¦ **Coefficient.** Perdre $10\,\%$ revient à multiplier par $0{,}9$. ;; **Après trois ans.** $2000\times0{,}9^3=2000\times0{,}729$. ;; **Valeur.** $1458$ €.
c-pre-sequences-14 ¦ **Développement.** $u_n=n^2+2n+1-n^2=2n+1$. ;; **Différence.** $u_{n+1}-u_n=2$, constante. ;; **Conclusion.** Arithmétique, de premier terme $u_0=1$ et de raison $2$.
c-pre-sequences-15 ¦ **Deux écritures.** $S=1+2+\dots+n$ et $S=n+(n-1)+\dots+1$. ;; **Addition terme à terme.** Chaque paire vaut $n+1$, et il y en a $n$ : $2S=n(n+1)$. ;; **Conclusion.** $S=\dfrac{n(n+1)}{2}$.
c-pre-sequences-16 ¦ **Notation.** $S=1+q+\dots+q^n$, donc $qS=q+q^2+\dots+q^{n+1}$. ;; **Soustraction.** Les termes communs se compensent : $S-qS=1-q^{n+1}$. ;; **Conclusion.** $q\neq1$ : $S=\dfrac{1-q^{n+1}}{1-q}$.
c-pre-sequences-17 ¦ **Somme télescopique.** $u_n=u_0+\sum_{k=0}^{n-1}(u_{k+1}-u_k)=\sum_{k=0}^{n-1}(2k+1)$. ;; **Calcul.** $2\times\dfrac{(n-1)n}{2}+n=n^2$. ;; **Conclusion.** $u_n=n^2$, valable aussi pour $n=0$.
c-pre-derivative-0 ¦ **Dérivée.** $f'(x)=\dfrac{2x(x+1)-(x^2+3)}{(x+1)^2}=\dfrac{(x-1)(x+3)}{(x+1)^2}$. ;; **Signe.** Sur $]-1,+\infty[$, $x+3>0$ et $(x+1)^2>0$ : $f'$ a le signe de $x-1$. ;; **Variations.** $f$ décroît sur $]-1,1]$ et croît sur $[1,+\infty[$. ;; **Minimum.** $f(1)=2$.
c-pre-derivative-1 ¦ **Linéarité.** $(x^2)'=2x$ et $(x)'=1$. ;; **Résultat.** $f'(x)=10x-3$.
c-pre-derivative-2 ¦ **Domaine.** $x\neq0$. ;; **Dérivées usuelles.** $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ et $(x)'=1$. ;; **Résultat.** $f'(x)=1-\dfrac1{x^2}$.
c-pre-derivative-3 ¦ **Dérivabilité.** $\sqrt x$ est dérivable pour $x>0$, avec $f'(x)=\dfrac1{2\sqrt x}$. ;; **Valeur.** $f'(4)=\dfrac14$.
c-pre-derivative-4 ¦ **Taux.** Pour $h\neq0$ : $\dfrac{(3+h)^2-9}{h}=\dfrac{6h+h^2}{h}=6+h$. ;; **Limite.** Quand $h\to0$, il tend vers $6$. ;; **Conclusion.** $f'(3)=6$.
c-pre-derivative-5 ¦ **Taux.** Pour $f(x)=c$ : $\dfrac{f(a+h)-f(a)}{h}=\dfrac{c-c}{h}=0$. ;; **Conclusion.** La dérivée est nulle en tout point.
c-pre-derivative-6 ¦ **Produit.** $(uv)'=u'v+uv'$ avec $u=3x+1$, $v=x-2$. ;; **Calcul.** $3(x-2)+(3x+1)\times1$. ;; **Résultat.** $6x-5$.
c-pre-derivative-7 ¦ **Domaine.** $x\neq-2$. ;; **Quotient.** $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$. ;; **Résultat.** $\dfrac{(x+2)-x}{(x+2)^2}=\dfrac{2}{(x+2)^2}$.
c-pre-derivative-8 ¦ **Valeurs.** $f(1)=1$ et $f'(x)=3x^2$, donc $f'(1)=3$. ;; **Formule.** $y=f'(1)(x-1)+f(1)$. ;; **Tangente.** $y=3x-2$.
c-pre-derivative-9 ¦ **Dérivée.** $f'(x)=2x-6$, négative avant $3$, positive après. ;; **Variations.** $f$ décroît sur $]-\infty,3]$ puis croît. ;; **Minimum.** $f(3)=9-18+1=-8$.
c-pre-derivative-10 ¦ **Condition.** Tangente horizontale si et seulement si $f'(x)=0$. ;; **Équation.** $3x^2-12=0$, soit $x=\pm2$. ;; **Points.** $(-2,16)$ et $(2,-16)$.
c-pre-derivative-11 ¦ **Composée.** $\big((2x+1)^2\big)'=2\times2\times(2x+1)$. ;; **Résultat.** $f'(x)=4(2x+1)=8x+4$. ;; **Contrôle.** En développant $4x^2+4x+1$, on retrouve $8x+4$.
c-pre-derivative-12 ¦ **Dérivée.** $f'(x)=2x+4$. ;; **Signe.** Négative avant $-2$, positive après : minimum en $-2$. ;; **Valeur.** $f(-2)=4-8=-4$.
c-pre-derivative-13 ¦ **Tangente en $a$.** $y=2a(x-a)+a^2=2ax-a^2$. ;; **Différence.** $x^2-(2ax-a^2)=(x-a)^2\ge0$. ;; **Conclusion.** La courbe est au-dessus de chaque tangente, avec un seul point commun.
c-pre-derivative-14 ¦ **Fonction.** $A(x)=4x-x^3$, dérivable sur $[0,2]$. ;; **Dérivée.** $A'(x)=4-3x^2$, positive si $x<\dfrac2{\sqrt3}$, négative ensuite. ;; **Maximum.** En $x=\dfrac{2}{\sqrt3}$. ;; **Valeur.** $A=\dfrac{2}{\sqrt3}\left(4-\dfrac43\right)=\dfrac{16}{3\sqrt3}$.
c-pre-derivative-15 ¦ **Tangente en $0$.** $y=f'(0)x+f(0)$. ;; **Calculs.** $f(0)=b$ et $f'(x)=2x+a$, donc $f'(0)=a$. ;; **Identification avec $y=2x+1$.** $a=2$ et $b=1$.
c-pre-derivative-16 ¦ **Taux.** Pour $h\neq0$ et $a+h\neq0$ : $\dfrac{\frac1{a+h}-\frac1a}{h}=\dfrac{a-(a+h)}{ha(a+h)}=\dfrac{-1}{a(a+h)}$. ;; **Limite.** Quand $h\to0$, $a(a+h)\to a^2\neq0$. ;; **Conclusion.** La dérivée en $a$ vaut $-\dfrac1{a^2}$.
c-pre-derivative-17 ¦ **Dérivée.** $M'(x)=1-\dfrac{100}{x^2}=\dfrac{(x-10)(x+10)}{x^2}$. ;; **Signe.** Pour $x>0$, c'est celui de $x-10$. ;; **Minimum.** Atteint en $x=10$, avec $M(10)=20$.
c-pre-exponential-0 ¦ **Dérivée.** $f'(x)=-e^x+(2-x)e^x=(1-x)e^x$. ;; **Variations.** $e^x>0$ : $f$ croît sur $]-\infty,1]$, décroît ensuite ; maximum $f(1)=e$. ;; **Signe.** Celui de $2-x$ : positif avant $2$, négatif après. ;; **Tangente en $0$.** $f(0)=2$, $f'(0)=1$ : $y=x+2$.
c-pre-exponential-1 ¦ **Règle.** $e^ae^b=e^{a+b}$. ;; **Calcul.** $e^{3-1}=e^2$.
c-pre-exponential-2 ¦ **Règle.** $(e^a)^n=e^{na}$. ;; **Résultat.** $(e^x)^2=e^{2x}$.
c-pre-exponential-3 ¦ **Cercle trigonométrique.** L'angle $\pi$ correspond au point $(-1,0)$ et $\tfrac\pi2$ au point $(0,1)$. ;; **Lecture.** $\cos$ est l'abscisse, $\sin$ l'ordonnée. ;; **Résultat.** $\cos\pi=-1$ et $\sin\tfrac\pi2=1$.
c-pre-exponential-4 ¦ **Proportionnalité.** $180^\circ$ correspond à $\pi$ rad. ;; **Calcul.** $60^\circ=\dfrac{180^\circ}{3}$, soit $\dfrac\pi3$ rad.
c-pre-exponential-5 ¦ **Écriture.** $1=e^0$. ;; **Injectivité.** $\exp$ est strictement croissante : $e^x=e^0\iff x=0$.
c-pre-exponential-6 ¦ **Injectivité.** $e^a=e^b\iff a=b$. ;; **Équation.** $x^2=4$. ;; **Solutions.** $S=\{-2,2\}$.
c-pre-exponential-7 ¦ **Écriture.** $1=e^0$. ;; **Croissance.** $\exp$ est strictement croissante : $3x-1\le0$. ;; **Solutions.** $S=\left]-\infty,\tfrac13\right]$.
c-pre-exponential-8 ¦ **Produit.** $(uv)'=u'v+uv'$ avec $u=x$, $v=e^x$. ;; **Résultat.** $e^x+xe^x=(1+x)e^x$.
c-pre-exponential-9 ¦ **Règles.** Au numérateur, $e^{2x}\times e^1=e^{2x+1}$. ;; **Quotient.** $e^{2x+1-(x-1)}$. ;; **Résultat.** $e^{x+2}$.
c-pre-exponential-10 ¦ **Dérivée.** $(e^{-x})'=-e^{-x}$. ;; **Signe.** $e^{-x}>0$ donc la dérivée est strictement négative. ;; **Conclusion.** La fonction est strictement décroissante sur $\mathbb R$.
c-pre-exponential-11 ¦ **Cercle.** $\cos x=0$ correspond aux points d'abscisse nulle : $(0,1)$ et $(0,-1)$. ;; **Sur $[0,2\pi]$.** $S=\left\{\dfrac\pi2,\dfrac{3\pi}2\right\}$.
c-pre-exponential-12 ¦ **Quotient.** $u_n=e^{2n}>0$ et $\dfrac{u_{n+1}}{u_n}=e^{2n+2-2n}=e^2$. ;; **Conclusion.** Géométrique de raison $e^2$ et de premier terme $u_0=1$.
c-pre-exponential-13 ¦ **Règle.** $e^{1+2}=e^1\times e^2$, un produit et non une somme. ;; **Ordres de grandeur.** $e^3\approx20{,}1$ tandis que $e+e^2\approx10{,}1$. ;; **Conclusion.** Non.
c-pre-exponential-14 ¦ **Carré.** $e^{2x}-2e^x+1=(e^x-1)^2$. ;; **Signe.** Un carré est positif ou nul. ;; **Égalité.** $e^x=1$, c'est-à-dire $x=0$.
c-pre-exponential-15 ¦ **Changement de variable.** $X=e^x>0$ : $X^2-(e+1)X+e=0$. ;; **Factorisation.** $(X-1)(X-e)=0$. ;; **Retour.** $e^x=1$ ou $e^x=e$. ;; **Solutions.** $S=\{0,1\}$.
c-pre-exponential-16 ¦ **Fonction auxiliaire.** $g(x)=e^x-x$, avec $g'(x)=e^x-1$. ;; **Variations.** $g$ décroît sur $]-\infty,0]$ et croît ensuite. ;; **Minimum.** $g(0)=1>0$. ;; **Conclusion.** $e^x>x$ pour tout réel $x$.
c-pre-probability-0 ¦ **Probabilités totales.** $P(R)=P(U_1)P_{U_1}(R)+P(U_2)P_{U_2}(R)=0{,}5\times0{,}6+0{,}5\times0{,}2=0{,}4$. ;; **Inversion.** $P_R(U_1)=\dfrac{P(U_1\cap R)}{P(R)}=\dfrac{0{,}3}{0{,}4}=0{,}75$. ;; **Interprétation.** Ce n'est plus $0{,}5$ : tirer une rouge rend $U_1$ plus probable.
c-pre-probability-1 ¦ **Probabilités composées.** $P(A\cap B)=P(A)\times P_A(B)$. ;; **Calcul.** $0{,}8\times0{,}5=0{,}4$.
c-pre-probability-2 ¦ **Définition.** $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$, avec $P(A)>0$. ;; **Calcul.** $\dfrac{0{,}1}{0{,}4}=0{,}25$.
c-pre-probability-3 ¦ **Contraire conditionnel.** $P_A(\overline B)=1-P_A(B)$. ;; **Calcul.** $1-0{,}3=0{,}7$.
c-pre-probability-4 ¦ **Critère.** Indépendants si $P(A\cap B)=P(A)P(B)$. ;; **Calcul.** $0{,}5\times0{,}2=0{,}1$. ;; **Conclusion.** Égalité : ils sont indépendants.
c-pre-probability-5 ¦ **Loi.** Chaque face a la probabilité $\tfrac16$. ;; **Espérance.** $\dfrac{1+2+3+4+5+6}{6}=\dfrac{21}{6}=3{,}5$.
c-pre-probability-6 ¦ **Condition.** Les probabilités d'une loi sont positives et de somme $1$. ;; **Somme.** $0{,}2+0{,}5+0{,}4=1{,}1$. ;; **Conclusion.** Non, ce n'est pas une loi de probabilité.
c-pre-probability-7 ¦ **Partition.** Les trois fournisseurs $F_1,F_2,F_3$. ;; **Probabilités totales.** $P(D)=0{,}5\times0{,}01+0{,}3\times0{,}02+0{,}2\times0{,}03$. ;; **Résultat.** $0{,}005+0{,}006+0{,}006=0{,}017$.
c-pre-probability-8 ¦ **Condition.** On se restreint aux $80$ clients en ligne. ;; **Calcul.** $\dfrac{20}{80}=0{,}25$.
c-pre-probability-9 ¦ **Espérance.** $E(X)=(-2)\times0{,}5+0\times0{,}3+5\times0{,}2$. ;; **Calcul.** $-1+0+1=0$. ;; **Interprétation.** Sur un grand nombre de parties, le gain moyen est nul : le jeu est équitable.
c-pre-probability-10 ¦ **Espérance.** $E(X)=\tfrac12\times0+\tfrac12\times2=1$. ;; **Variance.** $V(X)=\tfrac12(0-1)^2+\tfrac12(2-1)^2$. ;; **Résultat.** $V(X)=1$.
c-pre-probability-11 ¦ **Indépendance.** Deux réussites : $0{,}7\times0{,}7=0{,}49$. ;; **Contraire.** Aucune réussite : $0{,}3\times0{,}3=0{,}09$. ;; **Au moins une.** $1-0{,}09=0{,}91$.
c-pre-probability-12 ¦ **Indépendance.** $A$ et $\overline B$ sont aussi indépendants. ;; **Calcul.** $P(A\cap\overline B)=0{,}4\times(1-0{,}3)=0{,}28$.
c-pre-probability-13 ¦ **Gain brut moyen.** $20\times0{,}1+0\times0{,}9=2$ €. ;; **Jeu équitable.** Le gain net moyen est nul : la mise doit valoir $2$ €.
c-pre-probability-14 ¦ **Partition de $A$.** $P(A)=P(A\cap B)+P(A\cap\overline B)$. ;; **Indépendance.** $P(A\cap\overline B)=P(A)-P(A)P(B)$. ;; **Factorisation.** $P(A)\big(1-P(B)\big)=P(A)P(\overline B)$. ;; **Conclusion.** $A$ et $\overline B$ sont indépendants.
c-pre-probability-15 ¦ **Probabilité de défaut.** $P(D)=0{,}017$. ;; **Intersection.** $P(F_3\cap D)=0{,}2\times0{,}03=0{,}006$. ;; **Conditionnelle.** $P_D(F_3)=\dfrac{0{,}006}{0{,}017}=\dfrac6{17}$.
c-pre-probability-18 ¦ **Transfert.** $E(aX+b)=\sum_i(ax_i+b)p_i$. ;; **Linéarité de la somme.** $a\sum_ix_ip_i+b\sum_ip_i$. ;; **Conclusion.** Comme $\sum_ip_i=1$ : $E(aX+b)=aE(X)+b$.
c-spe-reduction-1 ¦ **Matrice diagonale.** $XI-A=\operatorname{diag}(X-3,X-3,X-5)$. ;; **Déterminant.** Produit des coefficients diagonaux. ;; **Résultat.** $\chi_A=(X-3)^2(X-5)$.
c-spe-reduction-2 ¦ **Propriété.** $\chi_A$ étant scindé, la trace est la somme des valeurs propres (avec multiplicité) et le déterminant leur produit. ;; **Résultat.** Trace $1+2+3=6$, déterminant $1\times2\times3=6$.
c-spe-reduction-3 ¦ **Liberté.** Des vecteurs propres associés à des valeurs propres distinctes forment une famille libre. ;; **Dimension.** On obtient $n$ vecteurs propres libres en dimension $n$ : une base. ;; **Conclusion.** La matrice est diagonalisable (la réciproque est fausse).
c-spe-reduction-4 ¦ **Polynôme caractéristique.** Matrice triangulaire : $\chi_A=(X-1)(X-3)$. ;; **Cayley-Hamilton.** $\chi_A(A)=0$. ;; **Relation.** $(A-I)(A-3I)=0$, soit $A^2-4A+3I=0$.
c-spe-reduction-5 ¦ **Hypothèse.** $A^p=0$ et $AX=\lambda X$ avec $X\neq0$. ;; **Puissance.** $A^pX=\lambda^pX=0$, donc $\lambda=0$. ;; **Existence.** $A$ n'est pas inversible, donc $0$ est bien valeur propre. ;; **Conclusion.** La seule valeur propre est $0$.
c-spe-reduction-7 ¦ **Polynôme annulateur.** $p^2=p$ : $X(X-1)$ annule $p$. ;; **Critère.** Un endomorphisme annulé par un polynôme scindé à racines simples est diagonalisable. ;; **Conclusion.** $p$ est diagonalisable, de spectre inclus dans $\{0,1\}$.
c-spe-reduction-8 ¦ **Polynôme annulateur.** $X^2-1=(X-1)(X+1)$ annule $s$. ;; **Spectre.** Les valeurs propres sont parmi ses racines : $\{-1,1\}$. ;; **Diagonalisabilité.** Ce polynôme est scindé à racines simples (sur $\mathbb R$) : $s$ est diagonalisable.
c-spe-reduction-10 ¦ **Matrice diagonalisable.** Le polynôme minimal est scindé à racines simples, de racines les valeurs propres. ;; **Spectre.** $\{2,3\}$. ;; **Résultat.** $\mu=(X-2)(X-3)$, et non $(X-2)^2(X-3)$.
c-spe-reduction-11 ¦ **Isolement.** $A^2-3A=-2I$, soit $A(3I-A)=2I$. ;; **Inverse.** $A\times\dfrac12(3I-A)=I$. ;; **Conclusion.** $A$ est inversible et $A^{-1}=\dfrac12(3I-A)$.
c-spe-reduction-12 ¦ **Hypothèse.** Soit $x\in E_\lambda(u)$ : $u(x)=\lambda x$. ;; **Commutation.** $u(v(x))=v(u(x))=v(\lambda x)=\lambda v(x)$. ;; **Conclusion.** $v(x)\in E_\lambda(u)$ : le sous-espace propre est stable par $v$.
c-spe-reduction-15 ¦ **Équation caractéristique.** $r^2-5r+6=0$, de racines $2$ et $3$. ;; **Forme générale.** $u_n=a\,2^n+b\,3^n$. ;; **Conditions.** $a+b=0$ et $2a+3b=1$, donc $b=1$, $a=-1$. ;; **Solution.** $u_n=3^n-2^n$.
c-spe-reduction-17 ¦ **Annulateur.** $A^k=I$ : le polynôme $X^k-1$ annule $A$. ;; **Racines.** Sur $\mathbb C$, $X^k-1$ est scindé avec $k$ racines distinctes (les racines $k$-ièmes de l'unité). ;; **Critère.** $A$ est diagonalisable.
c-spe-symmetric-1 ¦ **Symétrie.** La matrice est réelle et égale à sa transposée. ;; **Théorème spectral.** Toute matrice symétrique réelle est diagonalisable en base orthonormée. ;; **Ici.** Valeurs propres $3$ (vecteur $(1,1)$) et $-1$ (vecteur $(1,-1)$).
c-spe-symmetric-2 ¦ **Rotation.** $R$ est orthogonale : $R^{\top}R=I$. ;; **Inverse.** $R^{-1}=R^{\top}$. ;; **Interprétation.** La transposée de $R_\theta$ est $R_{-\theta}$, la rotation d'angle opposé.
c-spe-symmetric-3 ¦ **Réflexion.** C'est la symétrie orthogonale par rapport à une droite : elle fixe la droite et change le signe de la normale. ;; **Valeurs propres.** $1$ et $-1$. ;; **Déterminant.** Leur produit : $-1$.
c-spe-symmetric-4 ¦ **Critère.** Une matrice est orthogonale si ses colonnes forment une base orthonormée. ;; **Vérification.** $(0,1)$ et $(1,0)$ sont de norme $1$ et de produit scalaire nul. ;; **Conclusion.** Oui : $M^{\top}M=I_2$.
c-spe-symmetric-5 ¦ **Calcul.** $\|MX\|^2=(MX)^{\top}(MX)=X^{\top}M^{\top}MX$. ;; **Orthogonalité.** $M^{\top}M=I$, donc $\|MX\|^2=\|X\|^2$. ;; **Conclusion.** $\|MX\|=\|X\|$ : $M$ est une isométrie.
c-spe-symmetric-6 ¦ **Matrice diagonale.** $Me_1=4e_1$ et $Me_2=-e_2$. ;; **Résultat.** Valeurs propres $4$ et $-1$, vecteurs propres $e_1$ et $e_2$ (à un facteur non nul près), qui forment une base orthonormée.
c-spe-symmetric-8 ¦ **Produit.** Le coefficient $(1,1)$ de $R_\alpha R_\beta$ vaut $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$, et $(2,1)$ vaut $\sin(\alpha+\beta)$. ;; **Conclusion.** $R_\alpha R_\beta=R_{\alpha+\beta}$ : les rotations planes commutent.
c-spe-symmetric-9 ¦ **Images de la base.** La réflexion d'axe $y=x$ échange $(1,0)$ et $(0,1)$. ;; **Colonnes.** La matrice a pour colonnes ces images : $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
c-spe-symmetric-10 ¦ **Polynôme caractéristique.** $(5-\lambda)^2-16=(1-\lambda)(9-\lambda)$. ;; **Vecteurs propres.** $(1,1)$ pour $9$ et $(1,-1)$ pour $1$, orthogonaux. ;; **Normalisation.** $P=\dfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ est orthogonale et $P^{\top}AP=\operatorname{diag}(9,1)$.
c-spe-symmetric-11 ¦ **Symétrie.** La matrice est symétrique réelle. ;; **Critère.** Elle est définie positive si toutes ses valeurs propres sont strictement positives. ;; **Valeurs propres.** $3$ et $1$. ;; **Conclusion.** Oui.
c-spe-symmetric-12 ¦ **Hypothèse.** $M^{\top}M=I$ et $N^{\top}N=I$. ;; **Calcul.** $(MN)^{\top}(MN)=N^{\top}M^{\top}MN=N^{\top}N=I$. ;; **Conclusion.** $MN$ est orthogonale.
c-spe-symmetric-14 ¦ **Orthogonalité.** Les colonnes sont orthonormées et le déterminant vaut $1$ : c'est une rotation. ;; **Angle.** $(1,0)$ devient $(0,1)$. ;; **Conclusion.** Rotation d'angle $\dfrac\pi2$.
c-spe-symmetric-16 ¦ **Symétrie.** $(A^{\top}A)^{\top}=A^{\top}(A^{\top})^{\top}=A^{\top}A$. ;; **Positivité.** Pour tout $X$ : $X^{\top}A^{\top}AX=(AX)^{\top}(AX)=\|AX\|^2\ge0$. ;; **Conclusion.** $A^{\top}A$ est symétrique positive.
c-spe-symmetric-17 ¦ **Symétrie.** $A^{\top}=A$. ;; **Norme.** Pour tout $X$ : $\|AX\|^2=X^{\top}A^{\top}AX=X^{\top}A^2X=0$. ;; **Conclusion.** $AX=0$ pour tout $X$, donc $A=0$.
c-spe-groups-0 ¦ **Générateurs.** La classe de $k$ engendre $\mathbb Z/12\mathbb Z$ si et seulement si $\operatorname{PGCD}(k,12)=1$ : classes de $1,5,7,11$. ;; **Noyau.** $3k\equiv0\ [12]\iff k\equiv0\ [4]$ : $\ker f=\{0,4,8\}$. ;; **Image.** $\operatorname{Im}f=\{0,3,6,9\}$. ;; **Contrôle.** $|\operatorname{Im}f|=12/|\ker f|=4$.
c-spe-groups-1 ¦ **Définition.** Le neutre $e$ vérifie $x+e=e+x=x$ pour tout $x$. ;; **Ici.** $e=0$.
c-spe-groups-2 ¦ **Recherche.** On veut $5k\equiv1\ [7]$. ;; **Solution.** $5\times3=15=2\times7+1$. ;; **Inverse.** $\overline5^{-1}=\overline3$.
c-spe-groups-3 ¦ **Neutre.** Pour la multiplication, c'est $1$. ;; **Inverses.** $2$ n'a pas d'inverse dans $\mathbb Z$, car $\dfrac12\notin\mathbb Z$. ;; **Conclusion.** $(\mathbb Z,\times)$ n'est pas un groupe.
c-spe-groups-4 ¦ **Ordre.** C'est le plus petit $n\ge1$ tel que $(-1)^n=1$. ;; **Calcul.** $-1\neq1$ et $(-1)^2=1$. ;; **Ordre.** $2$.
c-spe-groups-5 ¦ **Multiples.** $1\times\overline2=\overline2$, $2\times\overline2=\overline4$, $3\times\overline2=\overline0$. ;; **Ordre.** C'est le premier multiple nul : $3$.
c-spe-groups-6 ¦ **Inversibles.** Les classes premières avec $10$ : $1,3,7,9$. ;; **Puissances de $3$.** $3^1=3$, $3^2=9$, $3^3=27\equiv7$, $3^4=81\equiv1$. ;; **Conclusion.** $3$ est d'ordre $4$, égal au cardinal : le groupe est cyclique.
c-spe-groups-7 ¦ **Définition.** $\ker=\{x\in\mathbb R\mid e^x=1\}$, $1$ étant le neutre d'arrivée. ;; **Résolution.** $e^x=1\iff x=0$. ;; **Conclusion.** Noyau $\{0\}$ : le morphisme est injectif.
c-spe-groups-8 ¦ **Définition.** $\ker=\{t\in\mathbb R\mid e^{it}=1\}$. ;; **Résolution.** $\cos t=1$ et $\sin t=0$ équivalent à $t\in2\pi\mathbb Z$. ;; **Noyau.** $2\pi\mathbb Z$ : le morphisme n'est pas injectif.
c-spe-groups-9 ¦ **Neutre.** $1^n=1$ : l'ensemble $\mathbb U_n$ est non vide. ;; **Stabilité.** Si $a^n=b^n=1$, alors $(ab^{-1})^n=a^n(b^n)^{-1}=1$. ;; **Conclusion.** $\mathbb U_n$ est un sous-groupe de $(\mathbb C^*,\times)$.
c-spe-groups-10 ¦ **À droite.** $(gh)(h^{-1}g^{-1})=g(hh^{-1})g^{-1}=gg^{-1}=e$. ;; **À gauche.** $(h^{-1}g^{-1})(gh)=h^{-1}(g^{-1}g)h=e$. ;; **Conclusion.** Par unicité de l'inverse, $(gh)^{-1}=h^{-1}g^{-1}$.
c-spe-groups-11 ¦ **Ordre.** $(1\,2\,3)^3=\mathrm{id}$ et les puissances précédentes ne sont pas l'identité : ordre $3$. ;; **Signature.** Un $p$-cycle a pour signature $(-1)^{p-1}$. ;; **Résultat.** $(-1)^2=+1$.
c-spe-groups-12 ¦ **Ordre de composition.** On applique d'abord $(2\,3)$, puis $(1\,2)$. ;; **Images.** $1\mapsto2$, $2\mapsto3$, $3\mapsto1$. ;; **Résultat.** C'est le cycle $(1\,2\,3)$.
c-spe-groups-13 ¦ **Test des six classes.** $4x$ vaut successivement $0,4,2,0,4,2$. ;; **Solutions.** $x=2$ et $x=5$. ;; **Remarque.** Une équation du premier degré à deux solutions : $\mathbb Z/6\mathbb Z$ n'est pas un corps ($4$ n'y est pas inversible).
c-spe-groups-14 ¦ **Inverses.** $x^2=e$ signifie $x^{-1}=x$. ;; **Application à $xy$.** $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$. ;; **Conclusion.** Le groupe est commutatif.
c-spe-groups-15 ¦ **Élément.** Comme $|G|=p\ge2$, il existe $x\neq e$. ;; **Lagrange.** L'ordre de $x$ divise $p$, premier : c'est $1$ ou $p$. ;; **Exclusion.** $x\neq e$ donc son ordre n'est pas $1$. ;; **Conclusion.** $\langle x\rangle$ a $p$ éléments : $G=\langle x\rangle$ est cyclique.
c-spe-groups-16 ¦ **Neutre.** $f(e)=e'$, donc $e'\in\operatorname{Im}f$. ;; **Stabilité.** Pour $f(x),f(y)$ dans l'image : $f(x)f(y)^{-1}=f(x)f(y^{-1})=f(xy^{-1})$. ;; **Conclusion.** $\operatorname{Im}f$ est un sous-groupe du groupe d'arrivée.
c-spe-function-series-1 ¦ **Pour $x\in[0,1[$.** $x^n\to0$. ;; **En $x=1$.** $1^n=1$. ;; **Limite simple.** $f(x)=0$ sur $[0,1[$ et $f(1)=1$. Elle est discontinue : la convergence n'est pas uniforme.
c-spe-function-series-2 ¦ **En $0$.** Le terme est nul. ;; **Pour $x>0$.** $\dfrac{x}{1+nx}\sim\dfrac1n\to0$. ;; **Limite simple.** La fonction nulle sur $\mathbb R_+$.
c-spe-function-series-3 ¦ **Limite simple.** $f(x)=x$. ;; **Norme uniforme.** $\sup_{\mathbb R}|f_n(x)-f(x)|=\dfrac1n$. ;; **Conclusion.** Ce nombre tend vers $0$ : la convergence est uniforme sur $\mathbb R$, bien que $f$ ne soit pas bornée.
c-spe-function-series-4 ¦ **En $0$.** $f_n(0)=0$. ;; **Pour $x>0$.** $\dfrac{nx}{nx+1}\to1$. ;; **Limite.** Elle vaut $0$ en $0$ et $1$ ailleurs : discontinue, donc la convergence n'est pas uniforme.
c-spe-function-series-5 ¦ **Majoration.** $\left|\dfrac{\sin x}{n}\right|\le\dfrac1n$. ;; **Atteinte.** Égalité en $x=\dfrac\pi2$. ;; **Borne supérieure.** $\dfrac1n$, qui tend vers $0$ : convergence uniforme.
c-spe-function-series-6 ¦ **Majoration.** Pour $x\ge0$ : $1+nx\ge nx$, donc $0\le\dfrac{x}{1+nx}\le\dfrac1n$. ;; **Norme uniforme.** $\sup_{\mathbb R_+}|f_n|\le\dfrac1n\to0$. ;; **Conclusion.** Convergence uniforme vers la fonction nulle.
c-spe-function-series-7 ¦ **Simple.** $f_n(0)=0$ et, pour $x>0$, $nxe^{-nx}\to0$ par croissances comparées. ;; **Uniforme.** $f_n\left(\dfrac1n\right)=e^{-1}$, donc $\sup|f_n-0|\ge e^{-1}$. ;; **Conclusion.** Pas de convergence uniforme sur $\mathbb R_+$.
c-spe-function-series-8 ¦ **Variations.** $f_n'(x)=n e^{-nx}(1-nx)$, négative pour $x\ge\dfrac1n$. ;; **Rang.** Dès que $\dfrac1n\le a$, $f_n$ décroît sur $[a,+\infty[$. ;; **Supremum.** $\sup_{[a,+\infty[}f_n=f_n(a)=nae^{-na}$. ;; **Conclusion.** Il tend vers $0$ : convergence uniforme sur $[a,+\infty[$.
c-spe-function-series-10 ¦ **Majoration.** Pour $x\ge0$ : $0\le\dfrac{e^{-nx}}{n^2}\le\dfrac1{n^2}$, avec égalité en $0$. ;; **Norme infinie.** $\left\|u_n\right\|_\infty=\dfrac1{n^2}$. ;; **Conclusion.** $\sum\dfrac1{n^2}$ converge : convergence normale sur $\mathbb R_+$.
c-spe-function-series-14 ¦ **Uniforme.** Il existe $n$ tel que $|f(x)-f_n(x)|\le1$ pour tout $x$. ;; **Borne de $f_n$.** $|f_n|\le M$. ;; **Inégalité triangulaire.** $|f(x)|\le|f(x)-f_n(x)|+|f_n(x)|\le M+1$. ;; **Conclusion.** $f$ est bornée.
c-spe-function-series-15 ¦ **Continuité de la limite.** $f$, limite uniforme de fonctions continues, est continue donc intégrable. ;; **Majoration.** $\left|\int_a^bf_n-\int_a^bf\right|\le\int_a^b|f_n-f|\le(b-a)\sup_{[a,b]}|f_n-f|$. ;; **Conclusion.** Le majorant tend vers $0$, donc $\int f_n\to\int f$.
c-spe-power-series-0 ¦ **Rayon.** $\dfrac{a_{n+1}}{a_n}=\dfrac{n+1}{n+2}\to1$, donc $R=1$. ;; **Somme.** Pour $0<|x|<1$ : $xf(x)=\sum_{n\ge1}\dfrac{x^n}{n}=-\ln(1-x)$, et $f(0)=1$. ;; **En $1$.** Série harmonique, divergente. ;; **En $-1$.** Série alternée convergente, de somme $\ln2$.
c-spe-power-series-1 ¦ **Règle de d'Alembert.** $\left|\dfrac{a_{n+1}}{a_n}\right|=\dfrac{n}{n+1}\to1$. ;; **Rayon.** $R=1$.
c-spe-power-series-2 ¦ **Quotient.** $\dfrac{(n+1)!}{n!}=n+1\to+\infty$. ;; **Rayon.** $R=0$ : la série ne converge qu'en $x=0$.
c-spe-power-series-3 ¦ **Série exponentielle.** $e^u=\sum_{n\ge0}\dfrac{u^n}{n!}$ pour tout $u$. ;; **Substitution.** $u=2x$. ;; **Résultat.** $e^{2x}=\sum_{n\ge0}\dfrac{2^n}{n!}x^n$, de rayon infini.
c-spe-power-series-4 ¦ **Série géométrique.** $\dfrac1{1-q}=\sum q^n$ pour $|q|<1$. ;; **Substitution.** $q=-x$. ;; **Résultat.** $\dfrac1{1+x}=\sum_{n\ge0}(-1)^nx^n$, de rayon $1$.
c-spe-power-series-5 ¦ **Théorème.** Une série entière se dérive terme à terme sur son intervalle ouvert de convergence. ;; **Calcul.** $\sum_{n\ge1}\dfrac{nx^{n-1}}{n!}=\sum_{n\ge1}\dfrac{x^{n-1}}{(n-1)!}$. ;; **Changement d'indice.** C'est $\sum_{k\ge0}\dfrac{x^k}{k!}$ : $\exp'=\exp$.
c-spe-power-series-6 ¦ **Quotient.** $\dfrac{(n+1)^2}{n^2}\to1$. ;; **Rayon.** $R=1$.
c-spe-power-series-7 ¦ **Changement de variable.** $\sum\dfrac{x^{2n}}{4^n}=\sum\left(\dfrac{x^2}{4}\right)^n$, géométrique. ;; **Convergence.** Si et seulement si $\dfrac{x^2}{4}<1$, soit $|x|<2$. ;; **Rayon.** $R=2$.
c-spe-power-series-8 ¦ **Point de départ.** $\sum_{n\ge0}x^n=\dfrac1{1-x}$ pour $|x|<1$. ;; **Dérivation terme à terme.** $\sum_{n\ge1}nx^{n-1}=\dfrac1{(1-x)^2}$. ;; **Multiplication par $x$.** $\sum_{n\ge1}nx^n=\dfrac{x}{(1-x)^2}$.
c-spe-power-series-9 ¦ **Dérivée.** $\dfrac1{1+x}=\sum_{n\ge0}(-1)^nx^n$ pour $|x|<1$. ;; **Intégration terme à terme.** Avec $\ln(1+0)=0$. ;; **Résultat.** $\ln(1+x)=\sum_{n\ge1}\dfrac{(-1)^{n+1}}{n}x^n$, de rayon $1$.
c-spe-power-series-10 ¦ **Reconnaissance.** $\dfrac{(-1)^nx^n}{n!}=\dfrac{(-x)^n}{n!}$. ;; **Somme.** C'est la série de l'exponentielle en $-x$ : $e^{-x}$, pour tout réel.
c-spe-power-series-11 ¦ **Éléments simples.** $\dfrac1{(1-x)(1-2x)}=\dfrac2{1-2x}-\dfrac1{1-x}$. ;; **Développements.** $2\sum(2x)^n-\sum x^n$. ;; **Résultat.** $\sum_{n\ge0}(2^{n+1}-1)x^n$. ;; **Rayon.** $R=\min\left(\dfrac12,1\right)=\dfrac12$.
c-spe-power-series-12 ¦ **Quotient.** $\dfrac{a_{n+1}}{a_n}=\dfrac{(2n+2)(2n+1)}{(n+1)^2}\to4$. ;; **Rayon.** $R=\dfrac14$.
c-spe-power-series-13 ¦ **Définition.** $\operatorname{ch}x=\dfrac{e^x+e^{-x}}{2}$. ;; **Somme.** Les termes impairs se compensent, les pairs s'ajoutent. ;; **Résultat.** $\operatorname{ch}x=\sum_{n\ge0}\dfrac{x^{2n}}{(2n)!}$, de rayon infini.
c-spe-power-series-15 ¦ **Hypothèse.** $y=\sum a_nx^n$ de rayon $R>0$. ;; **Équation.** $y'=y$ impose, par unicité des coefficients, $(n+1)a_{n+1}=a_n$. ;; **Récurrence.** $a_n=\dfrac{a_0}{n!}$. ;; **Solutions.** $y=a_0e^x$, de rayon infini, ce qui valide le calcul.
c-spe-power-series-17 ¦ **Somme générale.** Pour $|x|<1$, en dérivant et multipliant par $x$ deux fois : $\sum_{n\ge1}n^2x^n=\dfrac{x(1+x)}{(1-x)^3}$. ;; **Valeur.** En $x=\tfrac12$ : $\dfrac{\frac12\times\frac32}{\frac18}$. ;; **Résultat.** $6$.
c-spe-integrals-0 ¦ **Intégrabilité.** $t\mapsto t^ne^{-t}$ est continue sur $[0,+\infty[$ et $t^ne^{-t}=o\left(\dfrac1{t^2}\right)$ en $+\infty$ : $I_n$ converge. ;; **Par parties sur $[0,X]$.** $\int_0^Xt^ne^{-t}dt=-X^ne^{-X}+n\int_0^Xt^{n-1}e^{-t}dt$ pour $n\ge1$. ;; **Limite.** $X^ne^{-X}\to0$, d'où $I_n=nI_{n-1}$. ;; **Conclusion.** $I_0=1$, donc par récurrence $I_n=n!$.
c-spe-integrals-1 ¦ **Problème en $0$.** $\ln t$ n'est pas bornée près de $0$ : on intègre sur $[\varepsilon,1]$. ;; **Primitive.** $[t\ln t-t]_\varepsilon^1=-1-\varepsilon\ln\varepsilon+\varepsilon$. ;; **Limite.** $\varepsilon\ln\varepsilon\to0$ : l'intégrale converge et vaut $-1$.
c-spe-integrals-2 ¦ **Borne infinie.** On intègre sur $[1,X]$. ;; **Primitive.** $\left[-\dfrac1{2t^2}\right]_1^X=\dfrac12-\dfrac1{2X^2}$. ;; **Limite.** L'intégrale converge et vaut $\dfrac12$.
c-spe-integrals-3 ¦ **Primitive.** $\int_0^X\dfrac{dt}{1+t^2}=\arctan X$. ;; **Limite.** $\arctan X\to\dfrac\pi2$. ;; **Conclusion.** L'intégrale converge et vaut $\dfrac\pi2$.
c-spe-integrals-4 ¦ **Primitive.** $\int_1^X\dfrac{dt}{\sqrt t}=2\sqrt X-2$. ;; **Limite.** Elle vaut $+\infty$. ;; **Conclusion.** L'intégrale diverge (Riemann d'exposant $\tfrac12\le1$).
c-spe-integrals-5 ¦ **Problème en $0$.** On intègre sur $[\varepsilon,1]$. ;; **Primitive.** $\left[2\sqrt t\right]_\varepsilon^1=2-2\sqrt\varepsilon$. ;; **Limite.** L'intégrale converge et vaut $2$.
c-spe-integrals-6 ¦ **Positivité et majoration.** Pour $t\ge1$ : $t^2\ge t$, donc $0<e^{-t^2}\le e^{-t}$. ;; **Référence.** $\int_1^{+\infty}e^{-t}dt=e^{-1}$ converge. ;; **Comparaison.** L'intégrale converge.
c-spe-integrals-7 ¦ **Primitive.** $\dfrac1{t\ln t}=\dfrac{u'}{u}$ avec $u=\ln t>0$ : une primitive est $\ln(\ln t)$. ;; **Calcul.** $\ln(\ln X)-\ln(\ln2)$. ;; **Conclusion.** Cela tend vers $+\infty$ : l'intégrale diverge.
c-spe-integrals-8 ¦ **Par parties sur $[0,X]$.** $\int_0^Xte^{-t}dt=\left[-(t+1)e^{-t}\right]_0^X=1-(X+1)e^{-X}$. ;; **Limite.** $(X+1)e^{-X}\to0$. ;; **Valeur.** $1$.
c-spe-integrals-9 ¦ **Par parties.** $u=\ln t$, $v'=\dfrac1{t^2}$ sur $[1,X]$. ;; **Calcul.** $\left[-\dfrac{\ln t}t\right]_1^X+\int_1^X\dfrac{dt}{t^2}=-\dfrac{\ln X}{X}+1-\dfrac1X$. ;; **Limite.** L'intégrale converge et vaut $1$.
c-spe-integrals-10 ¦ **Majoration.** Pour $t\ge1$ : $\left|\dfrac{\sin t}{t^2}\right|\le\dfrac1{t^2}$. ;; **Référence.** $\int_1^{+\infty}\dfrac{dt}{t^2}$ converge. ;; **Conclusion.** L'intégrale converge absolument, donc converge.
c-spe-integrals-11 ¦ **Seul problème.** En $0$. ;; **Équivalent.** $\dfrac1{t+t^2}=\dfrac1{t(1+t)}\sim\dfrac1t$, positif. ;; **Comparaison.** $\int_0^1\dfrac{dt}{t}$ diverge : l'intégrale diverge.
c-spe-integrals-12 ¦ **Éléments simples.** $\dfrac1{(1+t)(2+t)}=\dfrac1{1+t}-\dfrac1{2+t}$. ;; **Primitive.** $\ln\dfrac{1+t}{2+t}$. ;; **Bornes.** La limite en $+\infty$ est $\ln1=0$ et la valeur en $0$ est $\ln\dfrac12$. ;; **Résultat.** $0-\ln\dfrac12=\ln2$.
c-exp-arithmetic-9 ¦ **Réécriture.** $3^{2n}=9^n$. ;; **Congruence.** $9\equiv1\ [8]$, donc $9^n\equiv1^n=1\ [8]$. ;; **Conclusion.** $8$ divise $3^{2n}-1$ pour tout $n\in\mathbb N$.
c-exp-arithmetic-15 ¦ **Décomposition.** $2520=8\times315=2^3\times3^2\times5\times7$. ;; **Diviseurs.** Un diviseur s'écrit $2^a3^b5^c7^d$ avec $0\le a\le3$, $0\le b\le2$, $0\le c\le1$, $0\le d\le1$. ;; **Comptage.** $4\times3\times2\times2=48$.
c-exp-arithmetic-18 ¦ **Puissance utile.** $3^3=27=2\times13+1\equiv1\ [13]$. ;; **Division de l'exposant.** $1000=3\times333+1$. ;; **Conclusion.** $3^{1000}=(3^3)^{333}\times3\equiv3\ [13]$ : le reste est $3$.
c-exp-graphs-0 ¦ **Adjacence.** $a_{ij}=1$ si les sommets $i$ et $j$ sont reliés : $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. ;; **Carré.** $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$. ;; **Théorème.** Le coefficient $(i,j)$ de $A^2$ compte les chemins de longueur $2$. ;; **Réponse.** $2$ chemins de $1$ à $1$ et $1$ chemin de $1$ à $2$ (par $3$).
c-exp-graphs-1 ¦ **Ligne par colonne.** $AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$. ;; **Dans l'autre ordre.** $BA=\begin{pmatrix}1&2\\3&7\end{pmatrix}$. ;; **Conclusion.** $AB\neq BA$ : le produit matriciel n'est pas commutatif.
c-exp-graphs-2 ¦ **Lemme des poignées de main.** La somme des degrés vaut le double du nombre d'arêtes. ;; **Somme.** $2+2+3+3+4=14$. ;; **Arêtes.** $7$.
c-exp-graphs-4 ¦ **Condition.** $\pi=(a,b)$ vérifie $\pi P=\pi$ et $a+b=1$. ;; **Première équation.** $a=0{,}9a+0{,}3b$, soit $0{,}1a=0{,}3b$ : $a=3b$. ;; **Normalisation.** $4b=1$. ;; **Loi invariante.** $\pi=(0{,}75\;;\,0{,}25)$.
c-exp-graphs-n1 ¦ **Somme coefficient par coefficient.** $A+B=\begin{pmatrix}5&1\\2&5\end{pmatrix}$. ;; **Produit par un réel.** $3A=\begin{pmatrix}3&0\\6&9\end{pmatrix}$.
c-exp-graphs-n2 ¦ **Produit.** Le coefficient $(i,j)$ de $AI_2$ est $\sum_ka_{ik}\delta_{kj}=a_{ij}$. ;; **Conclusion.** $AI_2=A$, et de même $I_2A=A$.
c-exp-graphs-n3 ¦ **Lecture.** Chaque $1$ de la ligne désigne un voisin. ;; **Degré.** Il y a trois $1$ : le degré vaut $3$.
c-exp-graphs-n4 ¦ **Double comptage.** Une arête $\{i,j\}$ donne $a_{ij}=a_{ji}=1$. ;; **Somme.** Elle vaut donc deux fois le nombre d'arêtes. ;; **Résultat.** $18/2=9$ arêtes.
c-exp-graphs-n5 ¦ **Déterminant.** $3\times2-1\times5=1$. ;; **Critère.** Il est non nul : la matrice est inversible. ;; **Inverse.** $\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$.
c-exp-graphs-n7 ¦ **Évolution.** $\pi_{n+1}=\pi_nP$. ;; **Premier pas.** $\pi_1=(1,0)P=(0{,}5\;;\,0{,}5)$. ;; **Second pas.** $\pi_2=\pi_1P=(0{,}5\times0{,}5+0{,}5\times0{,}2\;;\,0{,}5\times0{,}5+0{,}5\times0{,}8)=(0{,}35\;;\,0{,}65)$.
c-exp-graphs-n8 ¦ **Équation.** $\pi=(a,b)$ avec $\pi P=\pi$ : $a=0{,}5a+0{,}2b$, soit $5a=2b$. ;; **Normalisation.** $a+b=1$. ;; **Loi invariante.** $\pi=\left(\dfrac27,\dfrac57\right)$.
c-exp-graphs-n9 ¦ **Contre-exemple.** Un seul arc de $1$ vers $2$ donne $a_{12}=1$ et $a_{21}=0$. ;; **Conclusion.** Non : la symétrie n'est garantie que pour un graphe non orienté.
c-exp-graphs-n10 ¦ **Déterminant.** $1\times4-2\times2=0$ : la matrice n'est pas inversible. ;; **Noyau.** La seconde ligne est le double de la première, il reste $x+2y=0$. ;; **Colonne.** $X=\begin{pmatrix}2\\-1\end{pmatrix}\neq0$ vérifie $AX=0$.
c-exp-graphs-n12 ¦ **Isolement.** $A^2-3A=-2I$, soit $A(3I-A)=2I$. ;; **Inverse.** $A\times\dfrac12(3I-A)=I$, et les deux facteurs commutent. ;; **Conclusion.** $A$ est inversible et $A^{-1}=\dfrac12(3I-A)$.
c-spe-differential-1 ¦ **Équations indépendantes.** $x=\alpha e^{2t}$ et $y=\beta e^{-t}$. ;; **Comportement.** $y\to0$ toujours ; $e^{2t}\to+\infty$. ;; **Conclusion.** Les solutions tendant vers $0$ sont celles avec $\alpha=0$.
c-spe-differential-2 ¦ **Vecteur d'état.** $X=(y,y')$ vérifie $X'=(y',\,-2y-3y')$. ;; **Matrice.** $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. ;; **Valeurs propres.** $\chi_A=X^2+3X+2=(X+1)(X+2)$ : $-1$ et $-2$.
c-spe-differential-3 ¦ **Définition.** $W=f g'-f'g$. ;; **Calcul.** $e^x\times2e^{2x}-e^x\times e^{2x}=e^{3x}$. ;; **Conclusion.** $W$ ne s'annule pas : la famille est libre.
c-spe-differential-4 ¦ **Puissances.** $D^k=\operatorname{diag}(1,2^k)$. ;; **Série.** $e^{tD}=\sum_k\dfrac{t^kD^k}{k!}=\operatorname{diag}\left(\sum\dfrac{t^k}{k!},\sum\dfrac{(2t)^k}{k!}\right)$. ;; **Résultat.** $e^{tD}=\operatorname{diag}(e^t,e^{2t})$.
c-spe-differential-5 ¦ **Nilpotence.** $N^2=0$. ;; **Série finie.** $e^{tN}=I+tN$. ;; **Résultat.** $\begin{pmatrix}1&t\\0&1\end{pmatrix}$.
c-spe-differential-10 ¦ **Seconde équation.** $y'=2y$ et $y(0)=1$ : $y=e^{2t}$. ;; **Première.** $x'-x=e^{2t}$, de solution particulière $e^{2t}$, donc $x=e^{2t}+Ce^t$. ;; **Condition.** $x(0)=1+C=0$ : $C=-1$. ;; **Solution.** $x=e^{2t}-e^t$, $y=e^{2t}$.
c-spe-differential-18 ¦ **Complexification.** $z=x+iy$ vérifie $z'=(x-2y)+i(2x+y)=(1+2i)z$. ;; **Condition.** $z(0)=1$, donc $z=e^{(1+2i)t}$. ;; **Parties réelle et imaginaire.** $x=e^t\cos2t$ et $y=e^t\sin2t$.
c-term-logarithm-1 ¦ **Propriétés.** $\ln(a^n)=n\ln a$ et $\ln\dfrac1a=-\ln a$. ;; **Calcul.** $\ln8=3\ln2$ et $\ln\dfrac12=-\ln2$. ;; **Somme.** $2\ln2$.
c-term-logarithm-2 ¦ **Domaine.** $x>0$. ;; **Équivalence.** $\ln x=3\iff x=e^3$ (bijectivité). ;; **Solutions.** $S=\{e^3\}$.
c-term-logarithm-3 ¦ **Logarithme.** Les deux membres sont strictement positifs : $2x=\ln5$. ;; **Solution.** $x=\dfrac{\ln5}{2}$.
c-term-logarithm-4 ¦ **Condition.** $\ln u$ exige $u>0$. ;; **Résolution.** $4-2x>0\iff x<2$. ;; **Domaine.** $]-\infty,2[$.
c-term-logarithm-5 ¦ **Positivité.** $u(x)=x^2+1>0$ sur $\mathbb R$. ;; **Formule.** $(\ln u)'=\dfrac{u'}{u}$. ;; **Résultat.** $f'(x)=\dfrac{2x}{x^2+1}$.
c-term-logarithm-6 ¦ **Domaine.** $x>1$. ;; **Croissance de l'exponentielle.** $\ln(x-1)\le0\iff x-1\le1$. ;; **Solutions.** $S=\,]1,2]$.
c-term-logarithm-7 ¦ **Écriture.** $e^3\sqrt e=e^3\times e^{1/2}=e^{7/2}$. ;; **Réciprocité.** $\ln(e^a)=a$. ;; **Résultat.** $\dfrac72$.
c-term-logarithm-9 ¦ **Domaine.** $x>0$. ;; **Changement de variable.** $X=\ln x$ : $X^2-3X+2=0$, soit $X=1$ ou $X=2$. ;; **Retour.** $x=e$ ou $x=e^2$. ;; **Solutions.** $S=\{e,\,e^2\}$.
c-term-logarithm-10 ¦ **Changement de variable.** $X=e^x>0$ : $X^2-5X+6=0$, soit $X=2$ ou $X=3$. ;; **Retour.** Les deux sont positifs : $x=\ln2$ ou $x=\ln3$. ;; **Solutions.** $S=\{\ln2,\,\ln3\}$.
c-term-logarithm-12 ¦ **Inéquation.** $1{,}03^n\ge2$. ;; **Logarithme.** $n\ln1{,}03\ge\ln2$, avec $\ln1{,}03>0$ : $n\ge\dfrac{\ln2}{\ln1{,}03}\approx23{,}45$. ;; **Réponse.** $n$ entier : il faut $24$ ans.
c-term-logarithm-13 ¦ **Dérivée.** Sur $]0,+\infty[$ : $g'(x)=\dfrac{1-\ln x}{x^2}$. ;; **Signe.** Celui de $1-\ln x$, positif pour $x<e$. ;; **Variations.** $g$ croît sur $]0,e]$ puis décroît. ;; **Maximum.** $g(e)=\dfrac1e$.
c-term-integrals-0 ¦ **Intégration par parties.** $u=x$, $v'=e^x$, donc $u'=1$ et $v=e^x$, fonctions $\mathcal C^1$. ;; **Formule.** $I=[xe^x]_0^1-\int_0^1e^x\,dx$. ;; **Calcul.** $I=e-(e-1)=1$.
c-term-integrals-1 ¦ **Linéarité.** Primitives de $3x^2$, $-4x$ et $5$ : $x^3$, $-2x^2$, $5x$. ;; **Primitives.** $F(x)=x^3-2x^2+5x+C$, $C\in\mathbb R$.
c-term-integrals-2 ¦ **Sur $]0,+\infty[$.** Une primitive de $\dfrac1x$ est $\ln x$ ; de $e^{2x}$, $\dfrac{e^{2x}}{2}$. ;; **Résultat.** $F(x)=\ln x+\dfrac{e^{2x}}2$.
c-term-integrals-3 ¦ **Primitive.** $x^2$. ;; **Évaluation.** $3^2-1^2=8$.
c-term-integrals-4 ¦ **Primitive.** $e^x$. ;; **Évaluation.** $e^{\ln2}-e^0=2-1=1$.
c-term-integrals-5 ¦ **Primitive.** $\ln x$ sur $]0,+\infty[$. ;; **Évaluation.** $\ln e-\ln1=1-0=1$.
c-term-integrals-6 ¦ **Primitives.** $F(x)=x^2+C$. ;; **Condition.** $F(1)=1+C=5$, donc $C=4$. ;; **Résultat.** $F(x)=x^2+4$.
c-term-integrals-7 ¦ **Primitive.** $-\cos x$. ;; **Évaluation.** $-\cos\pi+\cos0=1+1=2$.
c-term-integrals-8 ¦ **Forme $\dfrac{u'}{u}$.** Avec $u=x^2+1>0$. ;; **Primitive.** $\ln(x^2+1)$. ;; **Évaluation.** $\ln2-\ln1=\ln2$.
c-term-integrals-9 ¦ **Forme $\dfrac{u'}{u^2}$.** $u=x^2+1$, $u'=2x$ : primitive $-\dfrac1{2(x^2+1)}$. ;; **Évaluation.** $-\dfrac14+\dfrac12=\dfrac14$.
c-term-integrals-10 ¦ **Positivité.** $x^2+1>0$ : l'aire est $\int_0^2(x^2+1)\,dx$. ;; **Primitive.** $\dfrac{x^3}3+x$. ;; **Aire.** $\dfrac83+2=\dfrac{14}3$ unités d'aire.
c-term-integrals-11 ¦ **Définition.** Valeur moyenne : $\dfrac1{3-0}\int_0^3x^2\,dx$. ;; **Intégrale.** $\left[\dfrac{x^3}{3}\right]_0^3=9$. ;; **Résultat.** $\dfrac93=3$.
c-term-integrals-12 ¦ **Par parties.** $u=\ln x$, $v'=1$. ;; **Formule.** $[x\ln x]_1^e-\int_1^e1\,dx$. ;; **Calcul.** $e-(e-1)=1$.
c-term-integrals-13 ¦ **Position.** Sur $[0,1]$, $x-x^2=x(1-x)\ge0$. ;; **Aire.** $\int_0^1(x-x^2)\,dx$. ;; **Calcul.** $\dfrac12-\dfrac13=\dfrac16$.
c-term-integrals-14 ¦ **Intégrale.** $\left[\dfrac{x^4}4\right]_{-1}^1=0$, les aires algébriques se compensent (fonction impaire). ;; **Aire géométrique.** C'est $\int_{-1}^1|x^3|\,dx=2\int_0^1x^3\,dx$. ;; **Résultat.** $\dfrac12$.
c-term-integrals-15 ¦ **Par parties.** $u=x$, $v'=\sin x$, $v=-\cos x$. ;; **Formule.** $[-x\cos x]_0^\pi+\int_0^\pi\cos x\,dx$. ;; **Calcul.** $\pi+[\sin x]_0^\pi=\pi$.
c-term-integrals-17 ¦ **Linéarité.** $I_n+I_{n+1}=\int_0^1\dfrac{x^n(1+x)}{1+x}\,dx=\int_0^1x^n\,dx=\dfrac1{n+1}$. ;; **Premier terme.** $I_0=[\ln(1+x)]_0^1=\ln2$. ;; **Déduction.** $I_1=1-I_0=1-\ln2$.
c-term-integrals-18 ¦ **Par parties.** $u=x^2$, $v'=e^x$. ;; **Formule.** $[x^2e^x]_0^1-2\int_0^1xe^x\,dx$. ;; **Seconde intégrale.** $\int_0^1xe^x\,dx=1$. ;; **Résultat.** $e-2$.
c-term-integrals-20 ¦ **Position.** $e^x\ge x+1$ pour tout réel (la courbe est au-dessus de sa tangente en $0$). ;; **Aire.** $\int_0^1(e^x-x-1)\,dx$. ;; **Calcul.** $(e-1)-\dfrac12-1=e-\dfrac52$.
c-term-differential-0 ¦ **Solution constante.** $0=-2y+8$ donne $y=4$. ;; **Solutions.** $y=Ce^{-2x}+4$. ;; **Condition.** $y(0)=C+4=1$ : $C=-3$. ;; **Résultat.** $y=4-3e^{-2x}$, de limite $4$ en $+\infty$.
c-term-differential-1 ¦ **Théorème.** Les solutions de $y'=ay$ sont $x\mapsto Ce^{ax}$ ; ici $a=5$. ;; **Condition.** $y(0)=C=2$. ;; **Solution.** $y=2e^{5x}$.
c-term-differential-2 ¦ **Dérivée.** $y'=3e^{3x}$. ;; **Second membre.** $3y-3=3(e^{3x}+1)-3=3e^{3x}$. ;; **Conclusion.** Les deux membres sont égaux pour tout $x$ : c'est une solution.
c-term-differential-3 ¦ **Solution constante.** $y=-3$. ;; **Homogène.** $y'=y$ : $Ce^x$. ;; **Solutions.** $y=Ce^x-3$, $C\in\mathbb R$.
c-term-differential-4 ¦ **Solution constante.** $-0{,}5u+6=0$ donne $u=12$. ;; **Solutions.** $u=Ce^{-0{,}5t}+12$. ;; **Condition.** $u(0)=0$ : $C=-12$. ;; **Résultat.** $u(t)=12\big(1-e^{-0{,}5t}\big)$, de limite $12$.
c-term-differential-5 ¦ **Solution.** $N(t)=N_0e^{-kt}$ avec $N_0>0$. ;; **Condition.** $N(8)=\dfrac{N_0}{2}$ donne $e^{-8k}=\dfrac12$. ;; **Constante.** $k=\dfrac{\ln2}{8}$ par jour.
c-term-differential-n1 ¦ **Primitives.** $y'=2x+3$ donne $y=x^2+3x+C$. ;; **Condition.** $y(0)=C=1$. ;; **Solution.** $y=x^2+3x+1$.
c-term-differential-n2 ¦ **Solution.** $y=3e^{-4x}$. ;; **Variations.** $y'=-12e^{-4x}<0$ : décroissante sur $\mathbb R$. ;; **Limite.** $e^{-4x}\to0$, donc $y\to0$ en $+\infty$.
c-term-differential-n3 ¦ **Solution constante.** Si $y=k$, alors $y'=0$. ;; **Équation.** $0=3k-12$. ;; **Résultat.** $y=4$.
c-term-differential-n4 ¦ **Forme réduite.** $2y'+6y=0\iff y'=-3y$. ;; **Solutions.** $y=Ce^{-3x}$, $C\in\mathbb R$.
c-term-differential-n5 ¦ **Solution constante.** $0=2y-4$ donne $y=2$. ;; **Solutions.** $y=Ce^{2x}+2$. ;; **Condition.** $C+2=5$, donc $C=3$. ;; **Résultat.** $y=3e^{2x}+2$.
c-term-differential-n6 ¦ **Forme réduite.** $y'=\dfrac y3+2$. ;; **Solutions.** Solution constante $-6$, d'où $y=Ce^{x/3}-6$. ;; **Condition.** $y(0)=C-6=0$. ;; **Résultat.** $y=6e^{x/3}-6$.
c-term-differential-n7 ¦ **Solutions.** $y=Ce^{x/2}$. ;; **Condition.** $y(2)=Ce=3$, donc $C=3e^{-1}$. ;; **Résultat.** $y=3e^{(x-2)/2}$.
c-term-differential-n8 ¦ **Sans résoudre.** L'équation donne $y'(0)=-y(0)+2=-3$. ;; **Tangente.** $y=y'(0)x+y(0)$. ;; **Résultat.** $y=-3x+5$.
c-term-differential-n9 ¦ **Solution.** $y=2e^{ax}$, puisque $y(0)=2$. ;; **Condition.** $y(1)=2e^a=6$, soit $e^a=3$. ;; **Résultat.** $a=\ln3$.
c-term-differential-n11 ¦ **Solution.** $P(t)=2000\,e^{0{,}03t}$. ;; **Doublement.** $P(t)=4000\iff e^{0{,}03t}=2$. ;; **Temps.** $t=\dfrac{\ln2}{0{,}03}\approx23{,}1$ années, quelle que soit la population initiale.
c-term-differential-n13 ¦ **Dérivée.** $g'(x)=e^{-2x}-2xe^{-2x}=-2g(x)+e^{-2x}$ : $g$ est solution. ;; **Homogène.** $y'=-2y$ : $Ce^{-2x}$. ;; **Toutes les solutions.** $y=(x+C)e^{-2x}$.
c-term-counting-0 ¦ **Total.** $10^4=10\,000$ codes. ;; **Contraire.** Sans aucun $7$ : $9^4=6\,561$. ;; **Résultat.** $10\,000-6\,561=3\,439$.
c-term-counting-1 ¦ **Principe multiplicatif.** Les trois choix sont indépendants. ;; **Calcul.** $3\times4\times2=24$ menus.
c-term-counting-2 ¦ **Permutations.** Ranger $5$ objets distincts, c'est les ordonner. ;; **Calcul.** $5!=120$.
c-term-counting-3 ¦ **Combinaisons.** L'ordre ne compte pas dans un binôme. ;; **Calcul.** $\dbinom{10}2=\dfrac{10\times9}2=45$.
c-term-counting-4 ¦ **Podiums.** L'ordre compte : $8\times7\times6=336$. ;; **Groupes.** L'ordre ne compte pas : $\dbinom83=56$. ;; **Lien.** $56=\dfrac{336}{3!}$.
c-term-counting-5 ¦ **Binôme de Newton.** $(1+1)^n=\sum_{k=0}^n\dbinom nk1^k1^{n-k}$. ;; **Conclusion.** La somme vaut $2^n$, nombre total de parties d'un ensemble à $n$ éléments.
c-term-counting-n1 ¦ **Principe additif.** Les deux catégories sont disjointes et on prend un seul livre. ;; **Calcul.** $5+3=8$ choix.
c-term-counting-n2 ¦ **Triplets.** $26$ choix pour chaque position, avec répétition. ;; **Calcul.** $26^3=17\,576$.
c-term-counting-n3 ¦ **Simplification.** $7!=7\times6\times5!$. ;; **Résultat.** $7\times6=42$.
c-term-counting-n4 ¦ **Formule.** $\dbinom73=\dfrac{7\times6\times5}{3\times2\times1}$. ;; **Résultat.** $35$.
c-term-counting-n5 ¦ **Lettres distinctes.** M, A, T, H, S : $5!=120$ anagrammes. ;; **Commençant par M.** M est fixé, on permute les $4$ autres : $4!=24$.
c-term-counting-n6 ¦ **Rôles distincts.** L'ordre compte. ;; **Calcul.** $10\times9\times8=720$ bureaux.
c-term-counting-n7 ¦ **Deux choix indépendants.** $\dbinom63=20$ pour les filles, $\dbinom52=10$ pour les garçons. ;; **Produit.** $20\times10=200$ équipes.
c-term-counting-n10 ¦ **Binôme.** $(x+2)^4=\sum_{k=0}^4\dbinom4kx^k2^{4-k}$. ;; **Coefficients.** $1,4,6,4,1$. ;; **Développement.** $x^4+8x^3+24x^2+32x+16$.
c-term-counting-n11 ¦ **Matchs.** Un match est une paire de joueurs : $\dbinom n2=45$. ;; **Équation.** $n(n-1)=90$, soit $n^2-n-90=0$. ;; **Solution positive.** $n=10$.
c-term-counting-n12 ¦ **Terme général.** $\dbinom6k(2x)^k$. ;; **Pour $k=3$.** $\dbinom63\times2^3=20\times8$. ;; **Coefficient.** $160$.
c-term-counting-n15 ¦ **Binôme.** $(1+(-1))^n=\sum_{k=0}^n\dbinom nk(-1)^k$. ;; **Premier membre.** $0^n=0$ pour $n\ge1$. ;; **Conclusion.** La somme alternée est nulle.
c-term-limits-0 ¦ **Fonction.** $f(x)=x^3+x-1$ est continue et $f'(x)=3x^2+1>0$ : strictement croissante. ;; **Valeurs.** $f(0)=-1<0<f(1)=1$. ;; **Théorème des valeurs intermédiaires (cas monotone).** Il existe une unique solution dans $]0,1[$, et aucune autre sur $\mathbb R$.
c-term-limits-1 ¦ **Forme $\dfrac\infty\infty$.** On factorise par $x$ : $\dfrac{3-1/x}{1+2/x}$. ;; **Limite.** $3$.
c-term-limits-2 ¦ **Forme $\infty-\infty$.** $x^2-5x=x^2\left(1-\dfrac5x\right)$. ;; **Produit.** $x^2\to+\infty$ et la parenthèse tend vers $1$. ;; **Limite.** $+\infty$.
c-term-limits-4 ¦ **Conjugué.** $\sqrt{x^2+x}-x=\dfrac{x}{\sqrt{x^2+x}+x}$. ;; **Pour $x>0$.** C'est $\dfrac1{\sqrt{1+1/x}+1}$. ;; **Limite.** $\dfrac12$.
c-term-limits-n1 ¦ **Factorisation.** Pour $x>0$ : $\dfrac1x\times\dfrac{2+3/x^2}{1+1/x^3}$. ;; **Limite.** Le second facteur tend vers $2$ et $\dfrac1x\to0$ : la limite est $0$.
c-term-limits-n2 ¦ **Exponentielle.** $e^{-x}\to0$. ;; **Limite.** $f(x)\to3$. ;; **Asymptote.** La droite $y=3$ est asymptote horizontale en $+\infty$.
c-term-limits-n3 ¦ **Factorisation.** $-x^3+x=x^3\left(-1+\dfrac1{x^2}\right)$. ;; **Produit.** $x^3\to+\infty$ et la parenthèse tend vers $-1$. ;; **Limite.** $-\infty$.
c-term-limits-n4 ¦ **Valeur et limite à gauche.** $f(1)=1$, limite à gauche $1$. ;; **À droite.** $2x-1\to1$. ;; **Conclusion.** Les trois coïncident : $f$ est continue en $1$.
c-term-limits-n5 ¦ **Forme $\dfrac00$.** Pour $x\neq2$ : $\dfrac{(x-2)(x+2)}{x-2}=x+2$. ;; **Limite.** $4$.
c-term-limits-n6 ¦ **Numérateur.** Il tend vers $4>0$. ;; **À droite.** $x-3\to0^+$ : limite $+\infty$. ;; **À gauche.** $x-3\to0^-$ : limite $-\infty$.
c-term-limits-n8 ¦ **Intérieur.** $4+\dfrac1x\to4$. ;; **Composition.** La racine est continue en $4$. ;; **Limite.** $2$.
c-term-limits-n9 ¦ **Minoration.** $\cos x\ge-1$, donc $x+\cos x\ge x-1$. ;; **Comparaison.** $x-1\to+\infty$. ;; **Limite.** $+\infty$.
c-term-limits-n10 ¦ **Limite à gauche.** $2a+1$. ;; **Valeur en $2$.** $f(2)=4$, égale à la limite à droite. ;; **Continuité.** $2a+1=4$, donc $a=\dfrac32$.
c-term-limits-n12 ¦ **Taux d'accroissement.** $\dfrac{e^x-1}{x}=\dfrac{\exp(x)-\exp(0)}{x-0}$. ;; **Dérivabilité.** Il tend vers $\exp'(0)=1$.
c-term-limits-n13 ¦ **Conjugué.** $\sqrt{x+1}-\sqrt x=\dfrac{1}{\sqrt{x+1}+\sqrt x}$. ;; **Limite.** Le dénominateur tend vers $+\infty$ : la limite est $0$.
c-sec-numbers-0 ¦ **Interprétation.** $|x-4|<3$ : la distance de $x$ à $4$ est strictement inférieure à $3$. ;; **Équivalence.** $-3<x-4<3$. ;; **Solutions.** $S=\,]1,7[$.
c-sec-numbers-1 ¦ **Calcul.** $\dfrac{12}{4}=3$. ;; **Ensemble.** $3$ est un entier naturel : le plus petit ensemble est $\mathbb N$.
c-sec-numbers-2 ¦ **Intersection.** $x$ doit vérifier $-2\le x\le5$ et $3<x\le8$. ;; **Résultat.** $]3,5]$.
c-sec-numbers-3 ¦ **Valeurs absolues.** $|3-8|=|-5|=5$ et $|-2|=2$. ;; **Somme.** $7$.
c-sec-numbers-4 ¦ **Notation.** $n$, $n+1$, $n+2$. ;; **Somme.** $3n+3=3(n+1)$. ;; **Conclusion.** $n+1$ est entier : la somme est un multiple de $3$.
c-sec-numbers-5 ¦ **Écriture.** $n$ impair : $n=2k+1$. ;; **Carré.** $n^2=4k^2+4k+1=2(2k^2+2k)+1$. ;; **Conclusion.** $n^2$ est impair.
c-sec-numbers-n1 ¦ **Critère.** Un décimal a un développement décimal fini. ;; **Ici.** $\dfrac13=0{,}333\ldots$ est illimité, car le dénominateur $3$ n'a pas pour facteurs seulement $2$ et $5$. ;; **Conclusion.** Rationnel mais non décimal.
c-sec-numbers-n2 ¦ **Définition.** $|x|$ est la distance de $x$ à $0$. ;; **Résultat.** $|-7|=7$.
c-sec-numbers-n3 ¦ **Borne incluse.** $-2$ vérifie $x\ge-2$ : crochet fermé. ;; **Infini.** Toujours ouvert. ;; **Intervalle.** $[-2,+\infty[$.
c-sec-numbers-n4 ¦ **Test.** On essaie $2,3,5,7$, car $11^2>91$. ;; **Divisibilité.** $91=7\times13$. ;; **Conclusion.** $91$ n'est pas premier.
c-sec-numbers-n5 ¦ **Distance.** La distance de $x$ à $5$ ne dépasse pas $2$. ;; **Équivalence.** $3\le x\le7$. ;; **Solutions.** $S=[3,7]$.
c-sec-numbers-n6 ¦ **Deux cas.** $|a|=4\iff a=4$ ou $a=-4$. ;; **Résolution.** $x=3$ ou $x=-5$. ;; **Solutions.** $S=\{-5,3\}$.
c-sec-numbers-n7 ¦ **Recouvrement.** Les intervalles ont en commun $[2,4]$. ;; **Réunion.** $[1,6]$.
c-sec-numbers-n8 ¦ **Carrés.** $1{,}41^2=1{,}9881<2$ et $1{,}42^2=2{,}0164>2$. ;; **Croissance.** La racine carrée conserve l'ordre. ;; **Encadrement.** $1{,}41<\sqrt2<1{,}42$.
c-sec-numbers-n9 ¦ **Divisions successives.** $360=8\times45$. ;; **Facteurs premiers.** $8=2^3$ et $45=3^2\times5$. ;; **Résultat.** $2^3\times3^2\times5$.
c-sec-numbers-n10 ¦ **Décompositions.** $84=42\times2$ et $126=42\times3$. ;; **Simplification.** $\dfrac23$, irréductible.
c-sec-numbers-n11 ¦ **Décalage.** $100x=27{,}2727\ldots$. ;; **Soustraction.** $100x-x=27$. ;; **Fraction.** $x=\dfrac{27}{99}=\dfrac3{11}$.
c-sec-numbers-n12 ¦ **Écritures.** $a=2k+1$, $b=2m+1$. ;; **Produit.** $ab=4km+2k+2m+1=2(2km+k+m)+1$. ;; **Conclusion.** Le produit est impair.
c-sec-numbers-n13 ¦ **Écritures.** Deux multiples de $a$ : $ka$ et $ma$ avec $k,m$ entiers. ;; **Somme.** $ka+ma=(k+m)a$. ;; **Conclusion.** $k+m$ est entier : la somme est un multiple de $a$.
c-pre-geometry-0 ¦ **Carrés complétés.** $(x-2)^2-4+(y+3)^2-9-3=0$. ;; **Forme réduite.** $(x-2)^2+(y+3)^2=16$. ;; **Lecture.** Centre $(2,-3)$, rayon $4$.
c-pre-geometry-1 ¦ **Caractérisation.** $\overrightarrow{AM}\cdot n=0$. ;; **Calcul.** $3(x-1)-(y-2)=0$. ;; **Équation.** $3x-y-1=0$.
c-pre-geometry-2 ¦ **Propriété.** La droite $ax+by+c=0$ a pour vecteur directeur $(-b,a)$. ;; **Ici.** $\vec u(-5,2)$.
c-pre-geometry-3 ¦ **Définition.** $M$ est sur le cercle si $\Omega M^2=R^2$. ;; **Équation.** $(x+1)^2+(y-4)^2=9$.
c-pre-geometry-4 ¦ **Perpendiculaire.** Elle est dirigée par le vecteur normal $(1,1)$ : $(3+t,\,3+t)$. ;; **Intersection.** $(3+t)+(3+t)-2=0$ donne $t=-2$. ;; **Projeté.** $(1,1)$.
c-pre-geometry-5 ¦ **Produit scalaire.** $\overrightarrow{MA}\cdot\overrightarrow{MB}=x(x-4)+y(y-2)=0$. ;; **Forme réduite.** $(x-2)^2+(y-1)^2=5$. ;; **Ensemble.** Le cercle de diamètre $[AB]$.
c-pre-geometry-n1 ¦ **Propriété.** $ax+by+c=0$ a pour vecteur normal $(a,b)$. ;; **Ici.** $(4,-3)$.
c-pre-geometry-n2 ¦ **Substitution.** $(1-1)^2+2^2=4$. ;; **Conclusion.** L'égalité est vérifiée : le point est sur le cercle.
c-pre-geometry-n3 ¦ **Forme.** $(x-0)^2+(y-0)^2=R^2$ avec $R^2=49$. ;; **Rayon.** $7$ (positif).
c-pre-geometry-n4 ¦ **Vecteur normal $(1,1)$.** Équation $x+y+c=0$. ;; **Passage par $O$.** $c=0$. ;; **Droite.** $x+y=0$.
c-pre-geometry-n5 ¦ **Direction.** La droite $2x-y+3=0$ est dirigée par $(1,2)$, qui est donc normal à la perpendiculaire. ;; **Équation.** $(x-4)+2(y-1)=0$. ;; **Résultat.** $x+2y-6=0$.
c-pre-geometry-n6 ¦ **Substitution.** $y=3-x$ : $x^2+(3-x)^2=5$. ;; **Équation.** $x^2-3x+2=0$, soit $x=1$ ou $x=2$. ;; **Points.** $(1,2)$ et $(2,1)$.
c-pre-geometry-n7 ¦ **Milieu.** $(2,1)$. ;; **Vecteur normal.** $\overrightarrow{AB}(4,2)$. ;; **Équation.** $4(x-2)+2(y-1)=0$, soit $2x+y-5=0$.
c-pre-geometry-n8 ¦ **Centre.** Milieu de $[AB]$ : $(3,2)$. ;; **Diamètre.** $AB=\sqrt{16+4}=2\sqrt5$. ;; **Rayon.** $\sqrt5$.
c-pre-geometry-n9 ¦ **Carré complété.** $x^2+2x+y^2+5=(x+1)^2+y^2+4$. ;; **Équation.** $(x+1)^2+y^2=-4$. ;; **Conclusion.** Une somme de carrés ne peut être négative : l'ensemble est vide.
c-pre-geometry-n10 ¦ **Projeté.** La perpendiculaire passant par $O$ est $(3t,4t)$. ;; **Intersection.** $9t+16t=10$, soit $t=\dfrac25$. ;; **Point.** $H\left(\tfrac65,\tfrac85\right)$. ;; **Distance.** $OH=\sqrt{\dfrac{36+64}{25}}=2$.
c-pre-geometry-n12 ¦ **Propriété.** La tangente est perpendiculaire au rayon $[OM]$, avec $M(3,4)$. ;; **Équation.** $3(x-3)+4(y-4)=0$. ;; **Résultat.** $3x+4y=25$.
c-pre-geometry-n13 ¦ **Triangle.** L'angle en $(0,0)$ est droit. ;; **Propriété.** L'hypoténuse est un diamètre du cercle circonscrit. ;; **Résultat.** Centre $(2,3)$, rayon $\dfrac{\sqrt{52}}2=\sqrt{13}$.
c-pre-geometry-n14 ¦ **Substitution.** $x^2+(x+3)^2=2$, soit $2x^2+6x+7=0$. ;; **Discriminant.** $36-56=-20<0$. ;; **Conclusion.** Aucun point commun.
c-pre-geometry-n15 ¦ **Forme canonique.** $y=(x-2)^2+3$. ;; **Sommet.** $(2,3)$, un minimum. ;; **Axe.** La droite $x=2$.
c-spe-symmetric-0 ¦ **Polynôme caractéristique.** $\chi_A=\lambda^2+\lambda-6=(\lambda-2)(\lambda+3)$ : valeurs propres $2$ et $-3$. ;; **Vecteurs propres.** $(2,1)$ pour $2$ et $(1,-2)$ pour $-3$, orthogonaux car $A$ est symétrique. ;; **Base orthonormée.** $\dfrac{(2,1)}{\sqrt5}$ et $\dfrac{(1,-2)}{\sqrt5}$. ;; **Extremums.** Dans cette base, $X^{\top}AX=2a^2-3b^2$ avec $a^2+b^2=1$ : maximum $2$ et minimum $-3$, atteints en ces vecteurs propres.
`;
/* « 0,6 » dans une formule : sans accolades, LaTeX ajoute un espace après la virgule. Seulement ces exercices-là : ailleurs, « (1,2) » est un couple de coordonnées. */
const virgules = text => String(text).replace(/\$[^$]+\$/g, m => m.replace(/(\d),(\d)/g, "$1{,}$2"));
for (const e of window.EXERCISES) if (/^(?:term-ex-(?:1|5|6|15)|m4-8[12])$/.test(e.id)) { e.question = virgules(e.question); e.solutionSteps = e.solutionSteps.map(virgules); e.answer = virgules(e.answer); }
const byId = new Map(window.EXERCISES.map(e => [e.id, e]));
for (const line of DATA.split("\n")) {
  const at = line.indexOf(" ¦ ");
  if (at < 0) continue;
  const exercise = byId.get(line.slice(0, at));
  if (!exercise) throw new Error("Correction sans exercice : " + line.slice(0, at));
  exercise.solutionSteps = line.slice(at + 3).split(" ;; ");
  exercise.answer = exercise.solutionSteps[exercise.solutionSteps.length - 1];
}

/* Indices propres à chaque exercice, à la place des conseils communs à tout un chapitre (relecture du 28 déc. 2026).
   Une ligne : identifiant ¦ second indice, ou identifiant ¦ premier indice ¦ second indice. */
const INDICES = String.raw`
m4-3 ¦ La limite ℓ, si elle existe, vérifie ℓ = √(2 + ℓ).
m4-6 ¦ Écris f(x)g(x) − f(a)g(a) = f(x)(g(x) − g(a)) + g(a)(f(x) − f(a)). ¦ Près de a, f est bornée : |f(x)| ≤ |f(a)| + 1.
m4-7 ¦ Dérive séparément x³ et −2x.
m4-8 ¦ La tangente a pour équation y = f(2) + f′(2)(x − 2).
m4-9 ¦ Factorise la dérivée, puis calcule f(−1) et f(1).
m4-10 ¦ La dérivée du sinus est le cosinus.
m4-11 ¦ Le point c est inférieur à b : compare les exponentielles.
m4-12 ¦ Autre voie : quantité conjuguée, puis |x| ≤ √(1 + x²).
m4-13 ¦ La fonction change de signe entre 0 et 1 : quel théorème utiliser ?
m4-16 ¦ Pour l'application, choisis u = x et v′ = eˣ.
m4-19 ¦ La famille est libre si les deux coefficients sont forcément nuls.
m4-20 ¦ Le second vecteur est-il un multiple du premier ?
m4-18 ¦ Le noyau d'une application linéaire est toujours un sous-espace vectoriel.
m4-22 ¦ Additionne les deux équations obtenues.
m4-23 ¦ Ici a = 3, b = 1, c = 2 et d = 4.
m4-24 ¦ Pour la réciproque, sépare les cas a ≠ 0 et a = 0.
m4-25 ¦ Tout vecteur s'écrit (x, y) = (x, 0) + (0, y).
m4-26 ¦ Attention au signe du second produit.
m4-27 ¦ Si u et v sont orthogonaux, ‖u + v‖² = ‖u‖² + ‖v‖².
m4-28 ¦ Pars de ‖x − ty‖² ≥ 0, vrai pour tout réel t.
m4-29 ¦ Calcule ⟨v₂, u₁⟩ et ‖u₁‖².
m4-30 ¦ Le premier vecteur est déjà unitaire.
m4-31 ¦ 4T doit être un multiple de 2π.
m4-32 ¦ Toutes les dérivées de eˣ valent 1 en 0.
m4-33 ¦ Pars de ln(1 + x) = x − x²/2 + o(x²).
m4-34 ¦ Calcule l'image de (1, 0), puis celle de (0, 1).
m4-37 ¦ Applique le théorème du rang.
m4-38 ¦ Que devient A¹⁻ᵖ quand A tend vers +∞ ?
m4-39 ¦ Dans un triangle, un côté est plus court que la somme des deux autres.
m4-40 ¦ Le carré d'une norme est le produit scalaire du vecteur avec lui-même.
m4-41 ¦ Vérifie les trois hypothèses : continuité, dérivabilité, valeurs égales aux bornes.
m4-43 ¦ Une suite convergente est bornée.
m4-45 ¦ Prends deux points quelconques a et b de l'intervalle, avec a < b.
m4-46 ¦ Une fonction strictement croissante ne prend chaque valeur qu'une fois.
m4-47 ¦ L'équation donne z = −x − y : sépare ensuite x et y.
m4-48 ¦ Trois vecteurs libres en dimension 3 forment une base.
m4-49 ¦ Le noyau d'une application injective est réduit à 0.
m4-50 ¦ N'oublie pas de normaliser aussi le second vecteur.
m4-51 ¦ À la fin, vérifie que le produit scalaire des deux vecteurs est nul.
m4-54 ¦ Le comportement de ε puissance α + 1 dépend du signe de α + 1.
m4-55 ¦ Deux inégalités de sens opposés donnent la valeur absolue.
m4-56 ¦ La limite ℓ vérifie ℓ² = 2.
m4-57 ¦ Pour le contre-exemple, essaie f(x) = x sur [0, 1].
m4-58 ¦ Si (t, t, t) appartient à F, que vaut t ?
m4-59 ¦ Si le noyau est nul, que vaut la dimension de l'image ?
m4-61 ¦ Le quotient ln t / t tend vers 0 en +∞.
m4-62 ¦ 4T doit être un multiple de 2π.
m4-63 ¦ Quelles sont les coordonnées du point du cercle associé à l'angle x ?
m4-65 ¦ Toutes les dérivées de eˣ valent 1 en 0.
m4-66 ¦ Pars de ln(1 + x) = x − x²/2 + o(x²).
m4-67 ¦ Développe (1 − x)(1 + x + x² + x³).
m4-69 ¦ La suite 1/n est dans l'intervalle : quelle est sa limite ?
m4-70 ¦ Une partie fermée et bornée de ℝ, non vide, contient ses bornes.
m4-71 ¦ Le conjugué change le signe de la partie imaginaire.
m4-73 ¦ i² = −1, et (−i)² aussi.
m4-74 ¦ Vérifie en développant.
m4-75 ¦ La somme des multiplicités vaut ici le degré, 3.
m4-76 ¦ Remplace X par 2.
m4-77 ¦ Une fois x trouvé, remplace-le dans x − y = 1.
m4-78 ¦ La deuxième équation donne y = 2x.
m4-79 ¦ Les deux égalités peuvent-elles être vraies en même temps ?
m4-80 ¦ Les faces paires sont 2, 4 et 6.
m4-81 ¦ On divise par la probabilité de la condition, P(B).
m4-82 ¦ E(X) = p et V(X) = p(1 − p).
m4-83 ¦ Pour montrer qu'il n'y en a pas d'autres, dérive le produit de y par e⁻³ˣ.
m4-84 ¦ Remplace x par 0 dans la solution générale.
m4-85 ¦ Quelles fonctions ont pour dérivée 2x ?
m4-86 ¦ Attention au signe du second produit.
m4-87 ¦ Deux vecteurs sont orthogonaux si leur produit scalaire est nul.
m4-88 ¦ Calcule ⟨v, u⟩ et ‖u‖².
m4-89 ¦ Si |q| < 1, la somme vaut 1/(1 − q).
m4-90 ¦ Regroupe 1/3 + 1/4, puis 1/5 + … + 1/8, et minore chaque bloc.
m4-91 ¦ Pour p > 0, compare la série à une intégrale.
l1-basis-2 ¦ Additionne les deux équations du système.
l1-basis-3 ¦ Combien de vecteurs au plus dans une famille libre du plan ?
l1-series-1 ¦ Si |q| < 1, la somme vaut 1/(1 − q).
l1-series-2 ¦ Minore chaque bloc par le nombre de termes fois le plus petit.
l1-matrix-1 ¦ Une matrice est inversible si son déterminant n'est pas nul.
l1-matrix-2 ¦ Échange a et d, change le signe de b et de c, puis divise par le déterminant.
l1-matrix-3 ¦ Vérifie ta solution dans les deux équations de départ.
term-ex-1 ¦ La raison est comprise entre 0 et 1.
term-ex-2 ¦ La limite ℓ vérifie ℓ = (ℓ + 6)/3.
term-ex-4 ¦ Une fois le signe de la dérivée connu, calcule f(3).
term-ex-5 ¦ On divise par la probabilité de la condition, P(B).
term-ex-6 ¦ Ici n = 5, k = 2 et p = 0,2.
term-ex-7 ¦ Ajoute 2 et 1, puis 3i et −5i.
term-ex-8 ¦ La partie réelle est négative et la partie imaginaire positive.
term-ex-9 ¦ Attention au signe de la troisième coordonnée.
term-ex-10 ¦ Le vecteur AM a pour coordonnées (x − 1, y − 2, z).
term-ex-11 ¦ Les solutions sont (5 ± √Δ)/2.
term-ex-12 ¦ Un trinôme est du signe de a à l'extérieur des racines.
term-ex-13 ¦ Il y a n + 1 termes, le premier vaut 3 et la raison 1/2.
term-ex-14 ¦ Le signe de la différence donne la position de la courbe.
term-ex-15 ¦ Multiplie le long de chaque chemin, puis additionne.
term-ex-16 ¦ Élever à la puissance 8 multiplie l'argument par 8.
term-ex-17 ¦ B est dans le plan si ses coordonnées vérifient l'équation.
term-ex-18 ¦ Factorise m² − m − 2, puis étudie son signe.
`;
for (const line of INDICES.split("\n")) {
  const [id, ...hints] = line.split(" ¦ ");
  if (!hints.length) continue;
  const exercise = byId.get(id);
  if (!exercise) throw new Error("Indice sans exercice : " + id);
  exercise.hints = hints.length === 2 ? hints : [exercise.hints[0], hints[0]];
}
})();
