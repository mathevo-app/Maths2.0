"""Analyse et géométrie euclidienne : limite, dérivée, intégrale, séries de Fourier, Gram-Schmidt."""
from style import *


def plain_axes(x_range, y_range, x_length, y_length, **kw):
    return Axes(x_range=x_range, y_range=y_range, x_length=x_length, y_length=y_length,
                axis_config={"color": AXIS, "stroke_width": 2.5, "include_ticks": True}, tips=False, **kw)


class EpsilonNConvergence(Lesson):
    def construct(self):
        self.opening("Suites et limites", "La définition ε-N",
                     "Que veut dire exactement : « la suite se rapproche de 1 » ?")
        axes = plain_axes([0, 22, 2], [0.5, 2.2, 0.5], 11.2, 4.0).shift(UP * 0.35 + LEFT * 0.3)
        ticks = VGroup(*[MathTex(str(n)).scale(0.5).set_color(MUTED).next_to(axes.c2p(n, 0.5), DOWN, buff=0.12)
                         for n in (1, 5, 10, 15, 20)])
        yticks = VGroup(*[MathTex(v).scale(0.55).set_color(MUTED).next_to(axes.c2p(0, y), LEFT, buff=0.14)
                          for v, y in (("1", 1), ("2", 2))])
        nlab = MathTex("n").scale(0.7).set_color(MUTED).next_to(axes.x_axis.get_end(), UP, buff=0.12)

        self.header("Étape 1", "On regarde les termes un par un")
        self.play(Create(axes), FadeIn(ticks, yticks, nlab), run_time=1.6)
        dots = VGroup(*[Dot(axes.c2p(n, 1 + 1 / n), radius=0.075, color=AMBER) for n in range(1, 22)])
        self.play(LaggedStart(*[FadeIn(d, scale=0.5) for d in dots], lag_ratio=0.22), run_time=5)
        self.say("Chaque point est un terme de la suite.", formula=r"u_n=1+\dfrac1n")
        limit = DashedLine(axes.c2p(0, 1), axes.c2p(22, 1), color=BLUE_, stroke_width=4, dash_length=0.14)
        limit_tag = MathTex(r"\ell=1").scale(0.75).set_color(BLUE_).next_to(axes.c2p(22, 1), RIGHT, buff=0.15)
        self.play(Create(limit), FadeIn(limit_tag), run_time=1.6)
        self.say("Les points descendent vers la droite d'ordonnée 1…",
                 "mais aucun ne la touche. Comment le dire avec précision ?")

        self.header("Étape 2", "On choisit une tolérance ε")
        eps = ValueTracker(0.3)
        band = always_redraw(lambda: Polygon(
            axes.c2p(0, 1 - eps.get_value()), axes.c2p(22, 1 - eps.get_value()),
            axes.c2p(22, 1 + eps.get_value()), axes.c2p(0, 1 + eps.get_value()),
            stroke_color=MINT, stroke_width=2, fill_color=MINT, fill_opacity=0.16))
        self.play(FadeIn(band), run_time=1.2)
        self.say("On trace une bande de demi-largeur ε autour de la limite. Ici ε = 0,3.",
                 formula=r"1-\varepsilon<u_n<1+\varepsilon")

        self.header("Étape 3", "On cherche le rang N")
        marker = None
        readout = None
        for value, rank, sentence in (
            (0.3, 4, "À partir du rang 4, tous les points restent dans la bande."),
            (0.15, 7, "Bande plus étroite : il faut aller plus loin, jusqu'au rang 7."),
            (0.1, 11, "Avec ε = 0,1, c'est à partir du rang 11."),
        ):
            anims = [eps.animate.set_value(value)]
            self.hush()
            if marker is not None:
                anims += [FadeOut(marker), FadeOut(readout)]
            self.play(*anims, run_time=1.8)
            marker = VGroup(
                DashedLine(axes.c2p(rank, 0.5), axes.c2p(rank, 1.75), color=VIOLET, stroke_width=4),
                MathTex("N=%d" % rank).scale(0.75).set_color(VIOLET).next_to(axes.c2p(rank, 1.75), UP, buff=0.1))
            readout = card(VGroup(
                MathTex(r"\varepsilon=" + str(value).replace(".", "{,}")).set_color(MINT),
                MathTex("N=%d" % rank).set_color(VIOLET)).arrange(DOWN, buff=0.18).scale(0.85)
            ).to_corner(UR, buff=0.35).shift(DOWN * 0.75)
            self.play(Create(marker), FadeIn(readout),
                      *[d.animate.set_color(MINT if i + 1 >= rank else CORAL) for i, d in enumerate(dots)], run_time=1.4)
            self.say(sentence, formula=r"\left|u_n-1\right|=\dfrac1n<%s\iff n>%s" % (
                str(value).replace(".", "{,}"), {4: r"3{,}33\ldots", 7: r"6{,}66\ldots", 11: "10"}[rank]))

        self.header("Étape 4", "Pour toutes les tolérances")
        self.say("On peut choisir ε aussi petit que l'on veut : un rang N existe toujours.",
                 "Il suffit de prendre un entier N plus grand que 1/ε.")
        self.recap([
            ("Une suite tend vers ℓ si, pour toute tolérance ε, elle finit par rester à moins de ε de ℓ.",
             r"\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon"),
            ("On choisit d'abord ε, puis on trouve N : le rang dépend de la tolérance.", None),
            ("Les premiers termes ne comptent pas : seule la fin de la suite décide.", None),
        ])


class DerivativeTangent(Lesson):
    def construct(self):
        self.opening("Dérivation", "De la sécante à la tangente",
                     "Comment mesurer la pente d'une courbe en un seul point ?")
        axes = plain_axes([-0.4, 3.0, 0.5], [-1, 8, 1], 8.0, 4.2).shift(LEFT * 2.4 + UP * 0.4)
        graph = axes.plot(lambda x: x * x, x_range=[-0.4, 2.8], color=BLUE_, stroke_width=6)
        name = MathTex("f(x)=x^2").scale(0.75).set_color(BLUE_).next_to(axes.c2p(2.8, 7.84), LEFT, buff=0.2)
        a = 1.0
        h = ValueTracker(1.6)
        A = Dot(axes.c2p(a, 1), color=AMBER, radius=0.09)
        a_tag = MathTex("A").scale(0.7).set_color(AMBER).next_to(A, UL, buff=0.05)
        B = always_redraw(lambda: Dot(axes.c2p(a + h.get_value(), (a + h.get_value()) ** 2), color=MINT, radius=0.09))

        def secant_line():
            m = 2 * a + h.get_value()
            line = lambda x: 1 + m * (x - a)
            x0, x1 = 0.35, min(2.9, a + 7 / m)
            return Line(axes.c2p(x0, line(x0)), axes.c2p(x1, line(x1)), color=AMBER, stroke_width=5)
        secant = always_redraw(secant_line)

        dx = always_redraw(lambda: DashedLine(axes.c2p(a, 1), axes.c2p(a + h.get_value(), 1), color=MUTED, stroke_width=3))
        dy = always_redraw(lambda: DashedLine(axes.c2p(a + h.get_value(), 1),
                                              axes.c2p(a + h.get_value(), (a + h.get_value()) ** 2), color=MUTED, stroke_width=3))

        h_label = VGroup(MathTex("h=").scale(0.9), FrNumber(1.6, num_decimal_places=2).scale(0.9)).arrange(RIGHT, buff=0.12)
        s_label = VGroup(T("pente de (AB)", 22, MUTED), FrNumber(3.6, num_decimal_places=2).scale(1.4).set_color(AMBER)).arrange(DOWN, buff=0.16)
        panel = card(VGroup(h_label, s_label).arrange(DOWN, buff=0.35), pad_x=0.55, pad_y=0.3).move_to(RIGHT * 4.6 + UP * 0.6)
        panel[0].stretch_to_fit_width(3.6)
        h_label[1].add_updater(lambda m: m.set_value(h.get_value()))
        s_label[1].add_updater(lambda m: m.set_value(2 * a + h.get_value()).set_color(AMBER))

        self.header("Étape 1", "Une droite qui coupe la courbe en deux points")
        self.play(Create(axes), Create(graph), FadeIn(name), run_time=2)
        self.play(FadeIn(A, a_tag), run_time=0.8)
        self.say("On veut la pente de la courbe au point A d'abscisse 1.")
        self.play(FadeIn(B), Create(secant), Create(dx), Create(dy), FadeIn(panel), run_time=1.6)
        self.say("On prend un second point B, décalé de h. La droite (AB) est une sécante.",
                 formula=r"\text{pente}=\dfrac{f(1+h)-f(1)}{h}")

        self.header("Étape 2", "On rapproche B de A")
        for value, sentence in ((0.8, "h diminue : B glisse vers A et la sécante pivote."),
                                (0.3, "La pente se rapproche d'un nombre précis."),
                                (0.02, "Quand B est presque sur A, la pente vaut presque 2.")):
            self.hush()
            self.play(h.animate.set_value(value), run_time=3.2, rate_func=smooth)
            self.say(sentence)

        self.header("Étape 3", "Le calcul le confirme")
        self.say("On développe le carré, puis on simplifie par h (h n'est pas nul).",
                 formula=r"\dfrac{(1+h)^2-1}{h}=\dfrac{2h+h^2}{h}=2+h")
        self.say("Quand h tend vers 0, 2 + h tend vers 2 : c'est le nombre dérivé en 1.",
                 formula=r"f'(1)=\lim_{h\to0}\,(2+h)=2")
        tangent = Line(axes.c2p(0.2, -0.6), axes.c2p(2.7, 4.4), color=MINT, stroke_width=6)
        tag = MathTex("y=2x-1").scale(0.75).set_color(MINT).next_to(axes.c2p(2.7, 4.4), RIGHT, buff=0.12)
        secant.clear_updaters()
        self.play(ReplacementTransform(secant, tangent), FadeIn(tag), FadeOut(B, dx, dy), run_time=2)
        self.say("La position limite des sécantes est la tangente en A.",
                 formula=r"y=f'(1)(x-1)+f(1)=2x-1")
        self.say("Le même calcul en un point a quelconque donne la fonction dérivée.",
                 formula=r"\dfrac{(a+h)^2-a^2}{h}=2a+h\ \xrightarrow[h\to0]{}\ 2a")
        h_label[1].clear_updaters()
        s_label[1].clear_updaters()
        self.recap([
            ("Le taux d'accroissement est la pente d'une sécante.", r"\dfrac{f(a+h)-f(a)}{h}"),
            ("Le nombre dérivé est sa limite : la pente de la tangente.", r"f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}"),
            ("Pour la fonction carré :", r"f'(a)=2a"),
        ])


class RiemannIntegral(Lesson):
    def construct(self):
        self.opening("Intégration", "L'aire sous une courbe",
                     "Comment calculer une aire dont le bord n'est pas droit ?")
        axes = plain_axes([0, 3.2, 1], [0, 10, 2], 7.8, 4.2).shift(LEFT * 2.5 + UP * 0.4)
        ticks = VGroup(*[MathTex(str(x)).scale(0.55).set_color(MUTED).next_to(axes.c2p(x, 0), DOWN, buff=0.12) for x in (1, 2, 3)],
                       MathTex("9").scale(0.55).set_color(MUTED).next_to(axes.c2p(0, 9), LEFT, buff=0.12))
        curve = axes.plot(lambda x: x * x, x_range=[0, 3], color=BLUE_, stroke_width=6)
        area = axes.get_area(curve, x_range=[0, 3], color=BLUE_, opacity=0.25)

        def bars(n, right):
            width = 3 / n
            group = VGroup()
            for k in range(n):
                x0 = k * width
                height = (x0 + width) ** 2 if right else x0 ** 2
                group.add(Polygon(axes.c2p(x0, 0), axes.c2p(x0 + width, 0), axes.c2p(x0 + width, height), axes.c2p(x0, height),
                                  stroke_color=AMBER if right else MINT, stroke_width=2 if n < 20 else 0.8,
                                  fill_color=AMBER if right else MINT, fill_opacity=0.24 if right else 0.45))
            return group

        def sums(n):
            w = 3 / n
            return sum((k * w) ** 2 for k in range(n)) * w, sum(((k + 1) * w) ** 2 for k in range(n)) * w

        def board(n):
            low, high = sums(n)
            fr = lambda v: ("%.2f" % v).replace(".", "{,}")
            rows = VGroup(
                T("rectangles : %d" % n, 24, INK, BOLD),
                VGroup(T("par défaut", 20, MINT), MathTex(fr(low)).set_color(MINT)).arrange(DOWN, buff=0.1),
                VGroup(T("par excès", 20, AMBER), MathTex(fr(high)).set_color(AMBER)).arrange(DOWN, buff=0.1),
            ).arrange(DOWN, buff=0.32)
            group = card(rows, pad_y=0.3)
            group[0].stretch_to_fit_width(3.6)
            return group.move_to(RIGHT * 4.6 + UP * 0.35)

        self.header("Étape 1", "La région à mesurer")
        self.play(Create(axes), FadeIn(ticks), Create(curve), run_time=2)
        self.play(FadeIn(area), run_time=1)
        self.say("On cherche l'aire située sous la courbe, entre 0 et 3.", formula=r"f(x)=x^2")
        self.play(FadeOut(area), run_time=0.6)

        self.header("Étape 2", "On encadre avec des rectangles")
        low, high, info = bars(3, False), bars(3, True), board(3)
        self.play(LaggedStart(*[GrowFromEdge(r, DOWN) for r in high], lag_ratio=0.4), run_time=2)
        self.say("Rectangles pris à droite : ils dépassent la courbe. L'aire est trop grande.",
                 formula=r"1\times(1^2+2^2+3^2)=14")
        self.play(LaggedStart(*[GrowFromEdge(r, DOWN) for r in low], lag_ratio=0.4), run_time=2)
        self.play(FadeIn(info), run_time=0.8)
        self.say("Rectangles pris à gauche : ils restent sous la courbe. L'aire est trop petite.",
                 formula=r"5\ \le\ \text{aire}\ \le\ 14")

        self.header("Étape 3", "On affine le découpage")
        for n, sentence in ((6, "Avec deux fois plus de rectangles, l'encadrement se resserre."),
                            (12, "Les deux sommes continuent de se rapprocher."),
                            (30, "L'écart entre les deux vaut 27 divisé par le nombre de rectangles."),
                            (90, "Les deux sommes tendent vers un même nombre.")):
            new_low, new_high, new_info = bars(n, False), bars(n, True), board(n)
            self.hush()
            self.play(ReplacementTransform(high, new_high), ReplacementTransform(low, new_low),
                      ReplacementTransform(info, new_info), run_time=2.2)
            low, high, info = new_low, new_high, new_info
            self.say(sentence)

        self.header("Étape 4", "La limite est l'intégrale")
        self.play(FadeOut(low, high), FadeIn(area), run_time=1.6)
        self.say("Ce nombre commun est l'aire cherchée : 9.", formula=r"\int_0^3 x^2\,dx=\dfrac{3^3}{3}=9")
        self.say("On retrouve le résultat avec une primitive de la fonction carré.",
                 formula=r"\int_0^b x^2\,dx=\left[\dfrac{x^3}{3}\right]_0^b=\dfrac{b^3}{3}")
        self.recap([
            ("On encadre l'aire par deux sommes de rectangles.", r"S_{\text{gauche}}\le\text{aire}\le S_{\text{droite}}\quad(f\text{ croissante})"),
            ("Quand la largeur tend vers 0, les deux sommes ont la même limite : l'intégrale.", None),
            ("En pratique, on calcule avec une primitive F de f.", r"\int_a^b f(x)\,dx=F(b)-F(a)"),
        ])


class FourierSquareWave(Lesson):
    def construct(self):
        self.opening("Séries de fonctions", "Sommes de Fourier d'un signal carré",
                     "Peut-on fabriquer un signal en créneau avec des vagues parfaitement lisses ?")
        axes = plain_axes([-PI, PI, PI / 2], [-1.5, 1.5, 0.5], 11.0, 4.0).shift(UP * 0.3 + LEFT * 0.4)
        ticks = VGroup(MathTex(r"-\pi").scale(0.6).set_color(MUTED).next_to(axes.c2p(-PI, 0), DOWN, buff=0.14),
                       MathTex(r"\pi").scale(0.6).set_color(MUTED).next_to(axes.c2p(PI, 0), DOWN, buff=0.14),
                       MathTex("1").scale(0.6).set_color(MUTED).next_to(axes.c2p(0, 1), LEFT, buff=0.14),
                       MathTex("-1").scale(0.6).set_color(MUTED).next_to(axes.c2p(0, -1), RIGHT, buff=0.14))
        square = VGroup(Line(axes.c2p(-PI, -1), axes.c2p(0, -1), color=INK, stroke_width=4),
                        Line(axes.c2p(0, 1), axes.c2p(PI, 1), color=INK, stroke_width=4)).set_opacity(0.55)

        def harmonic(k, color, width=3):
            return axes.plot(lambda x: 4 / PI * np.sin((2 * k + 1) * x) / (2 * k + 1),
                             x_range=[-PI, PI, 0.01], color=color, stroke_width=width, use_smoothing=False)

        def partial(n, color=AMBER):
            ks = np.arange(n)
            return axes.plot(lambda x: 4 / PI * np.sum(np.sin((2 * ks + 1) * x) / (2 * ks + 1)),
                             x_range=[-PI, PI, 0.004], color=color, stroke_width=5, use_smoothing=False)

        def counter(n):
            return card(MathTex("N=%d" % n).set_color(AMBER)).to_corner(UR, buff=0.35).shift(DOWN * 0.7)

        self.header("Étape 1", "Le signal à imiter")
        self.play(Create(axes), FadeIn(ticks), run_time=1.4)
        self.play(Create(square), run_time=1.4)
        self.say("Le signal vaut 1 à droite de zéro et −1 à gauche.", "Il saute brusquement : ce n'est pas une courbe lisse.")

        self.header("Étape 2", "On ajoute des sinus un à un")
        total = partial(1)
        count = counter(1)
        self.play(Create(total), FadeIn(count), run_time=2)
        self.say("Première vague : un seul sinus. La forme générale est déjà là.", formula=r"S_1(x)=\dfrac4\pi\sin x")
        for n, formula, sentence in (
            (2, r"+\ \dfrac4\pi\cdot\dfrac{\sin 3x}{3}", "On ajoute un sinus trois fois plus rapide et trois fois plus petit."),
            (3, r"+\ \dfrac4\pi\cdot\dfrac{\sin 5x}{5}", "Puis un sinus cinq fois plus rapide : les plateaux s'aplatissent."),
        ):
            wave = harmonic(n - 1, VIOLET)
            self.hush()
            self.play(Create(wave), run_time=2)
            self.say(sentence, formula=formula)
            new_total, new_count = partial(n), counter(n)
            self.play(Transform(total, new_total), FadeOut(wave), ReplacementTransform(count, new_count), run_time=2)
            count = new_count
            self.wait(1.4)

        self.header("Étape 3", "De plus en plus de termes")
        for n, sentence in ((6, "Six termes : les bords deviennent raides."),
                            (15, "Quinze termes : loin du saut, la courbe colle au créneau."),
                            (50, "Cinquante termes : presque un créneau… sauf près du saut.")):
            new_total, new_count = partial(n), counter(n)
            self.hush()
            self.play(Transform(total, new_total), ReplacementTransform(count, new_count), run_time=2.4)
            count = new_count
            self.say(sentence)

        self.header("Étape 4", "Le phénomène de Gibbs")
        ring = Circle(radius=0.42, color=CORAL, stroke_width=5).move_to(axes.c2p(0.1, 1.12))
        peak = DashedLine(axes.c2p(0, 1.179), axes.c2p(PI, 1.179), color=CORAL, stroke_width=3)
        self.play(Create(ring), Create(peak), run_time=1.6)
        self.say("Près du saut, une bosse dépasse toujours d'environ 9 % de la hauteur du saut.",
                 "En ajoutant des termes, elle se resserre mais ne disparaît pas.")
        self.say("La convergence a lieu en chaque point, mais elle n'est pas uniforme.")
        self.recap([
            ("Un signal en créneau s'approche par des sommes de sinus de fréquences impaires.",
             r"S_N(x)=\dfrac4\pi\sum_{k=0}^{N-1}\dfrac{\sin((2k+1)x)}{2k+1}"),
            ("En chaque point, les sommes tendent vers la valeur du signal (0 au saut).", None),
            ("Le dépassement de Gibbs montre que la convergence n'est pas uniforme.", None),
        ])


class GramSchmidtGeometry(Lesson):
    def construct(self):
        self.opening("Espaces euclidiens", "Le procédé de Gram-Schmidt",
                     "Comment fabriquer deux vecteurs perpendiculaires à partir de deux vecteurs quelconques ?")
        plane = NumberPlane(x_range=[-2, 3, 1], y_range=[-1, 3, 1], x_length=6.0, y_length=4.8,
                            background_line_style={"stroke_color": GRID, "stroke_width": 1.5},
                            axis_config={"stroke_color": AXIS, "stroke_width": 2.5}).shift(LEFT * 3.5 + UP * 0.2)
        o = plane.c2p(0, 0)
        arrow = lambda end, color: Arrow(o, plane.c2p(*end), buff=0, color=color, stroke_width=7,
                                         max_tip_length_to_length_ratio=0.16, max_stroke_width_to_length_ratio=10)
        v1, v2 = arrow((2, 1), BLUE_), arrow((1, 2), AMBER)
        t1 = MathTex("v_1").scale(0.8).set_color(BLUE_).next_to(plane.c2p(2, 1), RIGHT, buff=0.1)
        t2 = MathTex("v_2").scale(0.8).set_color(AMBER).next_to(plane.c2p(1, 2), UP, buff=0.1)

        def side(title, formula, color, y):
            group = card(VGroup(T(title, 21, MUTED), MathTex(formula).scale(0.72).set_color(color)).arrange(DOWN, buff=0.14), pad_y=0.18)
            if group.width > 6.3:
                group.scale_to_fit_width(6.3)
            return group.move_to(RIGHT * 3.5 + UP * y)

        self.header("Étape 1", "Deux vecteurs de départ")
        self.play(Create(plane), run_time=1.5)
        self.play(GrowArrow(v1), GrowArrow(v2), FadeIn(t1, t2), run_time=1.8)
        data = side("les données", r"v_1=(2,1)\qquad v_2=(1,2)", INK, 2.4)
        self.play(FadeIn(data), run_time=0.8)
        self.say("Ils ne sont pas perpendiculaires : leur produit scalaire n'est pas nul.",
                 formula=r"\langle v_1,v_2\rangle=2\times1+1\times2=4\neq0")

        self.header("Étape 2", "L'ombre de v₂ sur v₁")
        proj_end = (1.6, 0.8)
        drop = DashedLine(plane.c2p(1, 2), plane.c2p(*proj_end), color=MUTED, stroke_width=4)
        proj = arrow(proj_end, VIOLET)
        square = RightAngle(Line(plane.c2p(*proj_end), o), Line(plane.c2p(*proj_end), plane.c2p(1, 2)), length=0.24, color=MINT)
        self.play(Create(drop), run_time=1.4)
        self.play(GrowArrow(proj), Create(square), run_time=1.6)
        projection = side("projection de v₂ sur v₁", r"p=\dfrac{\langle v_2,v_1\rangle}{\|v_1\|^2}v_1=\dfrac45(2,1)", VIOLET, 1.07)
        self.play(FadeIn(projection), run_time=0.8)
        self.say("La projection p est la partie de v₂ portée par v₁.",
                 "On la calcule avec le produit scalaire et la norme au carré de v₁.")

        self.header("Étape 3", "On retire cette partie")
        rest = Arrow(plane.c2p(*proj_end), plane.c2p(1, 2), buff=0, color=MINT, stroke_width=7,
                     max_tip_length_to_length_ratio=0.2, max_stroke_width_to_length_ratio=10)
        self.play(GrowArrow(rest), run_time=1.4)
        w2 = arrow((-0.6, 1.2), MINT)
        t3 = MathTex("w_2").scale(0.8).set_color(MINT).next_to(plane.c2p(-0.6, 1.2), LEFT, buff=0.1)
        self.say("Ce qui reste, v₂ − p, est perpendiculaire à v₁.", "On le ramène à l'origine.")
        self.play(TransformFromCopy(rest, w2), FadeIn(t3), run_time=2)
        remainder = side("le reste", r"w_2=v_2-p=\left(-\dfrac35,\dfrac65\right)", MINT, -0.37)
        self.play(FadeIn(remainder), run_time=0.8)
        self.say("Vérification : le produit scalaire est bien nul.",
                 formula=r"\langle v_1,w_2\rangle=2\times\left(-\dfrac35\right)+1\times\dfrac65=0")

        self.header("Étape 4", "On normalise")
        u = 1 / np.sqrt(5)
        q1, q2 = arrow((2 * u, u), BLUE_), arrow((-u, 2 * u), MINT)
        circle = Circle(radius=np.linalg.norm(plane.c2p(1, 0) - o), color=EDGE, stroke_width=3).move_to(o)
        self.play(FadeOut(v2, proj, drop, rest, square, t2), Create(circle), run_time=1.2)
        self.play(Transform(v1, q1), Transform(w2, q2),
                  t1.animate.become(MathTex("q_1").scale(0.7).set_color(BLUE_).next_to(plane.c2p(2 * u, u), RIGHT, buff=0.08)),
                  t3.animate.become(MathTex("q_2").scale(0.7).set_color(MINT).next_to(plane.c2p(-u, 2 * u), LEFT, buff=0.08)),
                  run_time=2.2)
        final = side("base orthonormée", r"q_1=\dfrac{(2,1)}{\sqrt5}\qquad q_2=\dfrac{(-1,2)}{\sqrt5}", INK, -1.75)
        self.play(FadeIn(final), run_time=0.8)
        self.say("On divise chaque vecteur par sa norme : ils sont maintenant de longueur 1.")
        self.recap([
            ("On garde le premier vecteur.", r"w_1=v_1"),
            ("On retire du suivant sa projection sur les précédents.",
             r"w_2=v_2-\dfrac{\langle v_2,w_1\rangle}{\|w_1\|^2}w_1"),
            ("On divise chaque vecteur obtenu par sa norme.", r"q_i=\dfrac{w_i}{\|w_i\|}"),
        ])
