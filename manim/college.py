"""3ème : le théorème de Pythagore par découpage et le théorème de Thalès."""
from style import *


class PythagoreAires(Lesson):
    def construct(self):
        self.opening("3ème · Géométrie", "Le théorème de Pythagore",
                     "Pourquoi le carré construit sur le grand côté vaut-il les deux autres réunis ?")
        u = 0.66
        origin = np.array([-5.6, -2.3, 0])
        P = lambda x, y: origin + u * np.array([x, y, 0])
        poly = lambda pts, color, op: Polygon(*[P(*p) for p in pts], color=color, stroke_width=3, fill_color=color, fill_opacity=op)
        tri = [
            [(0, 0), (4, 0), (0, 3)],
            [(4, 0), (7, 0), (7, 4)],
            [(7, 4), (7, 7), (3, 7)],
            [(3, 7), (0, 7), (0, 3)],
        ]
        frame = Square(side_length=7 * u, color=INK, stroke_width=4).move_to(P(3.5, 3.5))

        def side_text(mob, y):
            return mob.move_to(RIGHT * 3.3 + UP * y)

        self.header("Étape 1", "Un triangle rectangle")
        one = poly(tri[0], BLUE_, 0.75).shift(RIGHT * 2.2 + UP * 0.8)
        corner = one.get_vertices()
        ra = RightAngle(Line(corner[0], corner[1]), Line(corner[0], corner[2]), length=0.3, color=INK)
        labels = VGroup(MathTex("b").next_to((corner[0] + corner[1]) / 2, DOWN, buff=0.15),
                        MathTex("a").next_to((corner[0] + corner[2]) / 2, LEFT, buff=0.15),
                        MathTex("c").next_to((corner[1] + corner[2]) / 2, UR, buff=0.08)).set_color(AMBER)
        self.play(FadeIn(one), Create(ra), FadeIn(labels), run_time=1.8)
        self.say("Il a deux côtés a et b qui forment l'angle droit, et une hypoténuse c.",
                 "On va montrer que c² = a² + b².")
        self.hush()
        self.play(FadeOut(ra, labels), one.animate.shift(LEFT * 2.2 + DOWN * 0.8), run_time=1.4)

        self.header("Étape 2", "Quatre copies dans un grand carré")
        triangles = VGroup(one, *[poly(t, BLUE_, 0.75) for t in tri[1:]])
        self.play(Create(frame), run_time=1.2)
        for t in triangles[1:]:
            self.play(FadeIn(t, scale=0.8), run_time=0.8)
        inner = poly([(4, 0), (7, 4), (3, 7), (0, 3)], AMBER, 0.45)
        c2 = MathTex("c^2").scale(1.4).move_to(P(3.5, 3.5))
        self.play(FadeIn(inner), FadeIn(c2), run_time=1.4)
        note = side_text(card(VGroup(T("grand carré", 22, MUTED),
                                     MathTex(r"4\text{ triangles}+c^2")).arrange(DOWN, buff=0.2), pad_y=0.3), 1.4)
        self.play(FadeIn(note), run_time=0.8)
        self.say("Le côté du grand carré mesure a + b.", "Au centre, il reste un carré de côté c : son aire est c².")

        self.header("Étape 3", "On fait glisser les triangles")
        self.hush()
        self.play(FadeOut(inner, c2), run_time=0.8)
        self.say("On déplace trois triangles, sans les tourner ni les découper.", hold=2.5)
        shifts = {2: (-3, -4), 1: (0, 3), 3: (4, 0)}
        for index, (dx, dy) in shifts.items():
            self.play(triangles[index].animate.shift(u * np.array([dx, dy, 0])), run_time=2)
            self.wait(0.5)

        self.header("Étape 4", "Que reste-t-il ?")
        big = poly([(0, 3), (4, 3), (4, 7), (0, 7)], MINT, 0.55)
        small = poly([(4, 0), (7, 0), (7, 3), (4, 3)], VIOLET, 0.6)
        b2 = MathTex("b^2").scale(1.3).move_to(P(2, 5))
        a2 = MathTex("a^2").scale(1.2).move_to(P(5.5, 1.5))
        self.play(FadeIn(big, small), FadeIn(a2, b2), run_time=1.8)
        note2 = side_text(card(VGroup(T("même grand carré", 22, MUTED),
                                      MathTex(r"4\text{ triangles}+a^2+b^2")).arrange(DOWN, buff=0.2), pad_y=0.3), -0.4)
        self.play(FadeIn(note2), run_time=0.8)
        self.say("Il reste deux carrés, de côtés a et b.", "Le grand carré et les quatre triangles n'ont pas changé.")
        conclusion = side_text(MathTex(r"c^2=a^2+b^2").scale(1.5).set_color(AMBER), -2.0)
        self.play(Write(conclusion), run_time=1.6)
        self.say("En retirant les quatre triangles des deux côtés, les aires restantes sont égales.")
        self.say("Exemple : avec a = 3 et b = 4, on trouve c = 5.",
                 formula=r"3^2+4^2=9+16=25=5^2")
        self.recap([
            ("Dans un triangle rectangle en A :", r"BC^2=AB^2+AC^2"),
            ("Pour un côté de l'angle droit, on soustrait.", r"AB^2=BC^2-AC^2"),
            ("Réciproquement, si l'égalité est vraie, le triangle est rectangle.", None),
        ])


class ThalesProportions(Lesson):
    def construct(self):
        self.opening("3ème · Géométrie", "Le théorème de Thalès",
                     "Comment mesurer une longueur que l'on ne peut pas atteindre ?")
        A = np.array([-4.2, 2.65, 0])
        B = np.array([-6.0, -1.25, 0])
        C = np.array([-0.4, -1.25, 0])
        k = ValueTracker(0.6)
        M = lambda: A + k.get_value() * (B - A)
        N = lambda: A + k.get_value() * (C - A)
        triangle = Polygon(A, B, C, color=INK, stroke_width=4)
        names = VGroup(MathTex("A").next_to(A, UP, buff=0.12), MathTex("B").next_to(B, DL, buff=0.08),
                       MathTex("C").next_to(C, DR, buff=0.08))
        line = always_redraw(lambda: Line(M() + LEFT * 0.7, N() + RIGHT * 0.7, color=AMBER, stroke_width=6))
        dm = always_redraw(lambda: Dot(M(), color=AMBER, radius=0.08))
        dn = always_redraw(lambda: Dot(N(), color=AMBER, radius=0.08))
        lm = always_redraw(lambda: MathTex("M").set_color(AMBER).next_to(M(), UL, buff=0.1))
        ln = always_redraw(lambda: MathTex("N").set_color(AMBER).next_to(N(), UR, buff=0.1))

        rows = VGroup()
        numbers = []
        for formula, color in ((r"\dfrac{AM}{AB}=", BLUE_), (r"\dfrac{AN}{AC}=", MINT), (r"\dfrac{MN}{BC}=", VIOLET)):
            number = FrNumber(0.6, num_decimal_places=2).set_color(color)
            numbers.append((number, color))
            rows.add(VGroup(MathTex(formula).set_color(color), number).arrange(RIGHT, buff=0.18))
        rows.arrange(DOWN, buff=0.42)
        board = card(rows, pad_x=0.7, pad_y=0.35).move_to(RIGHT * 4.0 + UP * 0.2)
        for number, color in numbers:
            number.add_updater(lambda m, color=color: m.set_value(k.get_value()).set_color(color))

        self.header("Étape 1", "Une droite parallèle à un côté")
        self.play(Create(triangle), FadeIn(names), run_time=1.6)
        self.play(Create(line), FadeIn(dm, dn, lm, ln), run_time=1.6)
        self.say("M est sur (AB), N est sur (AC), et la droite (MN) est parallèle à (BC).")
        self.play(FadeIn(board), run_time=1)
        self.say("Comparons chaque longueur du petit triangle à celle du grand.")

        self.header("Étape 2", "On déplace la parallèle")
        for value, sentence in ((0.35, "La droite monte : les trois quotients diminuent ensemble."),
                                (0.8, "Elle descend : ils augmentent ensemble."),
                                (0.5, "Ils restent toujours égaux entre eux.")):
            self.hush()
            self.play(k.animate.set_value(value), run_time=3)
            self.say(sentence)
        self.say("C'est le théorème de Thalès : le petit triangle est une réduction du grand.",
                 formula=r"\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}")

        self.header("Étape 3", "Mesurer un arbre avec son ombre")
        for number, _ in numbers:
            number.clear_updaters()
        for mob in (line, dm, dn, lm, ln):
            mob.clear_updaters()
        self.hush()
        self.play(FadeOut(triangle, names, line, dm, dn, lm, ln, board), run_time=1)
        tip = np.array([4.6, -2.0, 0])
        unit = 0.62
        foot = tip + LEFT * 12 * unit
        top = foot + UP * 9 * unit * 0.6
        stick_foot = tip + LEFT * 2 * unit
        stick_top = stick_foot + UP * 1.5 * unit * 0.6
        ground = Line(foot + LEFT * 0.8, tip + RIGHT * 0.8, color=AXIS, stroke_width=4)
        trunk = Line(foot, top, color=MINT, stroke_width=10)
        crown = Circle(radius=0.62, fill_color=MINT, fill_opacity=0.35, stroke_color=MINT).move_to(top + DOWN * 0.25)
        stick = Line(stick_foot, stick_top, color=AMBER, stroke_width=8)
        ray = DashedLine(top, tip, color=AMBER, stroke_width=4)
        h_tree = MathTex("h=?").set_color(MINT).next_to(trunk, LEFT, buff=0.2)
        h_stick = MathTex(r"1{,}5\text{ m}").scale(0.75).set_color(AMBER).next_to(stick, LEFT, buff=0.12)
        brace1 = Brace(Line(stick_foot, tip), DOWN, color=MUTED)
        t1 = MathTex(r"2\text{ m}").scale(0.7).next_to(brace1, DOWN, buff=0.05)
        total = DoubleArrow(foot + DOWN * 0.95, tip + DOWN * 0.95, buff=0, color=MUTED, stroke_width=3, max_tip_length_to_length_ratio=0.04)
        t2 = MathTex(r"12\text{ m}").scale(0.7).next_to(total, UP, buff=0.04).shift(LEFT * 1.6)
        scene = VGroup(ground, trunk, crown, stick, ray, h_tree, h_stick, brace1, t1, total, t2).shift(UP * 1.25)
        self.play(Create(ground), Create(trunk), FadeIn(crown), run_time=1.4)
        self.play(Create(stick), Create(ray), run_time=1.6)
        self.play(FadeIn(h_tree, h_stick, brace1, t1, total, t2), run_time=1.4)
        self.say("Le bâton et l'arbre sont verticaux, donc parallèles.",
                 "Le même rayon de soleil passe par leurs sommets et touche le sol au même point.")
        self.say("On écrit l'égalité de Thalès depuis ce point.", formula=r"\dfrac{h}{1{,}5}=\dfrac{12}{2}")
        self.say("Le produit en croix donne la hauteur de l'arbre : 9 mètres.", formula=r"h=\dfrac{1{,}5\times12}{2}=9")
        self.recap([
            ("Si (MN) est parallèle à (BC) :", r"\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}"),
            ("On part toujours du point A, commun aux deux droites.", None),
            ("Pour prouver un parallélisme, on utilise la réciproque.", r"\dfrac{AM}{AB}=\dfrac{AN}{AC}\ \Rightarrow\ (MN)\parallel(BC)"),
        ])
