"""Exponentielle complexe : la rotation sur le cercle unité, puis l'hélice."""
from style import *


class EulerHelix(LessonMixin, ThreeDScene):
    def fix(self, *mobs):
        self.add_fixed_in_frame_mobjects(*mobs)
        self.remove(*mobs)

    def construct(self):
        self.set_camera_orientation(phi=0, theta=-90 * DEGREES)
        self.opening("Nombres complexes", "La formule d'Euler",
                     "Pourquoi l'exponentielle d'un nombre imaginaire dessine-t-elle un cercle ?")
        R = 2.05
        O = np.array([-2.2, -0.05, 0])
        P = lambda t: O + R * np.array([np.cos(t), np.sin(t), 0])
        axes = VGroup(Arrow(O + LEFT * 2.6, O + RIGHT * 2.75, buff=0, color=AXIS, stroke_width=3, max_tip_length_to_length_ratio=0.05),
                      Arrow(O + DOWN * 2.4, O + UP * 2.6, buff=0, color=AXIS, stroke_width=3, max_tip_length_to_length_ratio=0.05))
        names = VGroup(MathTex(r"\mathrm{Re}").scale(0.6).set_color(MUTED).next_to(O + RIGHT * 2.75, DOWN, buff=0.1),
                       MathTex(r"\mathrm{Im}").scale(0.6).set_color(MUTED).next_to(O + UP * 2.6, LEFT, buff=0.1))
        circle = Circle(radius=R, color=BLUE_, stroke_width=5).move_to(O)
        theta = ValueTracker(0.75)
        radius = always_redraw(lambda: Line(O, P(theta.get_value()), color=AMBER, stroke_width=6))
        dot = always_redraw(lambda: Dot(P(theta.get_value()), color=AMBER, radius=0.11))
        cos_line = always_redraw(lambda: Line(O, O + RIGHT * R * np.cos(theta.get_value()), color=MINT, stroke_width=8))
        sin_line = always_redraw(lambda: Line(O + RIGHT * R * np.cos(theta.get_value()), P(theta.get_value()), color=VIOLET, stroke_width=8))
        arc = always_redraw(lambda: Arc(radius=0.5, start_angle=0, angle=theta.get_value(), arc_center=O, color=AMBER, stroke_width=4))

        def side(mob, y):
            mob.move_to(RIGHT * 3.9 + UP * y)
            self.fix(mob)
            return mob

        self.header("Étape 1", "Le cercle de rayon 1")
        self.play(FadeIn(axes, names), Create(circle), run_time=2)
        self.play(Create(radius), FadeIn(dot), Create(arc), run_time=1.4)
        self.play(Create(cos_line), Create(sin_line), run_time=1.4)
        legend = side(card(VGroup(
            MathTex(r"\cos\theta").set_color(MINT), MathTex(r"\sin\theta").set_color(VIOLET),
            MathTex(r"e^{i\theta}=\cos\theta+i\sin\theta").scale(0.85).set_color(AMBER)).arrange(DOWN, buff=0.3), pad_y=0.3), 0.9)
        self.play(FadeIn(legend), run_time=0.8)
        self.say("Le point d'angle θ a pour abscisse cos θ et pour ordonnée sin θ.",
                 "La formule d'Euler le note d'un seul symbole.")

        self.header("Étape 2", "On fait varier θ")
        values = side(MathTex(r"e^{i0}=1").set_color(INK), -1.4)
        self.play(theta.animate.set_value(0.0001), FadeIn(values), run_time=1.8)
        self.say("Pour θ = 0, le point est en 1.")
        for angle, formula, sentence in (
            (PI / 2, r"e^{i\pi/2}=i", "Un quart de tour : on arrive en i."),
            (PI, r"e^{i\pi}=-1", "Un demi-tour : on arrive en −1. C'est l'identité d'Euler."),
            (TAU, r"e^{2i\pi}=1", "Un tour complet : retour au point de départ."),
        ):
            self.hush()
            new_values = MathTex(formula).set_color(INK).move_to(RIGHT * 3.9 + DOWN * 1.4)
            self.fix(new_values)
            self.play(theta.animate.set_value(angle), FadeOut(values), FadeIn(new_values), run_time=3, rate_func=smooth)
            values = new_values
            self.say(sentence)

        self.header("Étape 3", "Pourquoi un cercle")
        self.hush()
        self.play(theta.animate.set_value(TAU + PI / 4), FadeOut(values), FadeOut(legend), run_time=1.8)
        t0 = TAU + PI / 4
        speed = Arrow(P(t0), P(t0) + 1.45 * np.array([-np.sin(t0), np.cos(t0), 0]), buff=0, color=CORAL, stroke_width=7)
        right = RightAngle(Line(P(t0), O), Line(P(t0), speed.get_end()), length=0.26, color=CORAL)
        derivative = side(card(VGroup(
            T("la vitesse du point", 22, MUTED),
            MathTex(r"\dfrac{d}{d\theta}e^{i\theta}=i\,e^{i\theta}").set_color(CORAL)).arrange(DOWN, buff=0.22), pad_y=0.3), 0.6)
        self.play(GrowArrow(speed), Create(right), FadeIn(derivative), run_time=1.8)
        self.say("Multiplier par i, c'est tourner d'un quart de tour.",
                 "La vitesse est donc toujours perpendiculaire au rayon : la distance à 0 ne change pas.")
        self.say("Le point reste à la distance 1 et avance à vitesse 1 : il parcourt le cercle unité.")

        self.header("Étape 4", "Le temps devient la troisième dimension")
        for mob in (radius, dot, cos_line, sin_line, arc):
            mob.clear_updaters()
        self.hush()
        self.play(FadeOut(derivative, speed, right, radius, dot, cos_line, sin_line, arc, names, axes, circle), run_time=1.2)

        H = lambda t: np.array([1.7 * np.cos(t), 1.7 * np.sin(t), 0.42 * t - 1.6])
        floor = ParametricFunction(lambda t: np.array([1.7 * np.cos(t), 1.7 * np.sin(t), -1.6]), t_range=[0, TAU], color=EDGE, stroke_width=3)
        frame = VGroup(Line(np.array([-2.3, 0, -1.6]), np.array([2.3, 0, -1.6]), color=AXIS, stroke_width=2),
                       Line(np.array([0, -2.3, -1.6]), np.array([0, 2.3, -1.6]), color=AXIS, stroke_width=2),
                       Line(np.array([0, 0, -1.6]), np.array([0, 0, 2.2]), color=AXIS, stroke_width=2))
        helix = ParametricFunction(H, t_range=[0, 2 * TAU - 3.4], color=MINT, stroke_width=6)
        self.move_camera(phi=72 * DEGREES, theta=-48 * DEGREES, run_time=2.4, added_anims=[FadeIn(floor, frame)])
        runner = Dot3D(H(0), radius=0.11, color=AMBER)
        formula = MathTex(r"t\mapsto(\cos t,\ \sin t,\ t)").set_color(MINT).to_corner(UR, buff=0.35).shift(DOWN * 0.75)
        self.fix(formula)
        self.play(FadeIn(runner, formula), run_time=0.8)
        self.say("On élève le point à mesure que l'angle augmente : le cercle devient une hélice.", hold=1.5)
        self.begin_ambient_camera_rotation(rate=0.12)
        self.play(Create(helix), MoveAlongPath(runner, helix), run_time=9, rate_func=linear)
        self.say("Vue de dessus, l'hélice redonne exactement le cercle.")
        self.stop_ambient_camera_rotation()
        self.move_camera(phi=0, theta=-90 * DEGREES, run_time=3)
        self.wait(2)
        self._header = self._caption = None
        self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.9)
        self.clear()
        self.recap([
            ("La formule d'Euler relie l'exponentielle et la trigonométrie.", r"e^{i\theta}=\cos\theta+i\sin\theta"),
            ("Le point d'affixe exp(iθ) parcourt le cercle unité.", r"|e^{i\theta}|=1"),
            ("Multiplier par exp(iθ), c'est tourner de l'angle θ.", r"e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}"),
        ])
