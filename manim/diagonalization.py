"""Diagonalisation d'une matrice 2 × 2 : vecteurs propres, polynôme caractéristique, changement de base."""
from style import *

CENTER = np.array([-3.6, -0.05, 0])
UNIT = 0.95


def pt(x, y):
    return CENTER + UNIT * np.array([x, y, 0])


def vec(x, y, color):
    return Arrow(CENTER, pt(x, y), buff=0, color=color, stroke_width=8,
                 max_tip_length_to_length_ratio=0.18, max_stroke_width_to_length_ratio=12).set_z_index(3)


class DiagonalizationJourney(Lesson):
    def construct(self):
        self.opening("Réduction des matrices", "Comprendre la diagonalisation",
                     "Peut-on trouver des directions dans lesquelles une matrice ne fait qu'étirer ?")

        # La grille est limitée à la moitié gauche : un cache protège le texte de droite.
        def grid():
            lines = VGroup()
            for k in range(-6, 7):
                lines.add(Line(pt(k, -6), pt(k, 6), color=GRID, stroke_width=2),
                          Line(pt(-6, k), pt(6, k), color=GRID, stroke_width=2))
            return lines
        fixed = grid().set_opacity(0.45)
        moving = grid().set_color(BLUE_).set_opacity(0.35)
        axes = VGroup(Line(pt(-3.4, 0), pt(3.4, 0), color=AXIS, stroke_width=2.5),
                      Line(pt(0, -2.6), pt(0, 2.9), color=AXIS, stroke_width=2.5))
        cover = Rectangle(width=7.4, height=8.2, fill_color=BG, fill_opacity=1, stroke_width=0).move_to(RIGHT * 3.7).set_z_index(4)

        def side(mob, y):
            return mob.move_to(RIGHT * 3.5 + UP * y).set_z_index(10)

        matrix = side(MathTex(r"A=\begin{pmatrix}2&1\\1&2\end{pmatrix}"), 2.0)
        band = Rectangle(width=15, height=1.1, fill_color=BG, fill_opacity=1, stroke_width=0).move_to(UP * 3.55).set_z_index(5)
        self.add(cover, band)
        self.header("Étape 1", "Une matrice déforme le plan")
        self.play(FadeIn(fixed, moving, axes), FadeIn(matrix), run_time=1.8)
        a = vec(1, 0, AMBER)
        b = vec(0, 1, CORAL)
        self.play(GrowArrow(a), GrowArrow(b), run_time=1.2)
        self.say("Appliquer A, c'est déplacer chaque point du plan.", "Regardons ce que deviennent deux vecteurs ordinaires.")
        ghost_a, ghost_b = a.copy().set_opacity(0.3), b.copy().set_opacity(0.3)
        self.add(ghost_a, ghost_b)
        self.hush()
        self.play(Transform(a, vec(2, 1, AMBER)), Transform(b, vec(1, 2, CORAL)),
                  ApplyMatrix([[2, 1], [1, 2]], moving, about_point=CENTER), run_time=4)
        self.say("Ils ont changé de longueur ET de direction.",
                 formula=r"A\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}\qquad A\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}")

        self.header("Étape 2", "Des directions qui ne tournent pas")
        self.hush()
        self.play(FadeOut(a, b, ghost_a, ghost_b), Transform(moving, grid().set_color(BLUE_).set_opacity(0.35)), run_time=1.6)
        v1, v2 = vec(0.8, 0.8, MINT), vec(1.3, -1.3, VIOLET)
        l1 = DashedLine(pt(-2.7, -2.7), pt(2.7, 2.7), color=MINT, stroke_width=3).set_z_index(2)
        l2 = DashedLine(pt(-2.4, 2.4), pt(2.4, -2.4), color=VIOLET, stroke_width=3).set_z_index(2)
        self.play(Create(l1), Create(l2), GrowArrow(v1), GrowArrow(v2), run_time=1.8)
        self.say("Essayons les vecteurs (1, 1) et (1, −1) : on les suit sur leur droite.")
        self.hush()
        self.play(Transform(v1, vec(2.4, 2.4, MINT)), Transform(v2, vec(1.3, -1.3, VIOLET)),
                  ApplyMatrix([[2, 1], [1, 2]], moving, about_point=CENTER), run_time=4)
        eig = side(VGroup(
            MathTex(r"Av_1=3\,v_1").set_color(MINT),
            MathTex(r"Av_2=1\cdot v_2").set_color(VIOLET)).arrange(DOWN, buff=0.35), 0.3)
        self.play(FadeIn(eig), run_time=1)
        self.say("Ils restent sur leur droite : l'un est multiplié par 3, l'autre ne bouge pas.",
                 "Ce sont des vecteurs propres ; 3 et 1 sont les valeurs propres.")

        self.header("Étape 3", "Trouver les valeurs propres par le calcul")
        picture = VGroup(fixed, moving, axes, v1, v2, l1, l2)
        self.hush()
        self.play(FadeOut(picture, matrix, eig, cover, band), run_time=1.2)

        def board(*formulas, y=0.6, buff=0.45):
            group = VGroup(*[MathTex(f) for f in formulas]).arrange(DOWN, buff=buff).move_to(UP * y)
            if group.width > 12:
                group.scale_to_fit_width(12)
            return group

        work = board(r"Av=\lambda v\quad\Longleftrightarrow\quad(A-\lambda I)v=0")
        self.play(Write(work), run_time=2)
        self.say("On cherche un vecteur v non nul vérifiant cette égalité.",
                 "Cela n'est possible que si la matrice A − λI n'est pas inversible.")
        work2 = board(r"\chi_A(\lambda)=\det(A-\lambda I)=\det\begin{pmatrix}2-\lambda&1\\1&2-\lambda\end{pmatrix}")
        self.play(ReplacementTransform(work, work2), run_time=1.6)
        self.say("Son déterminant doit être nul : c'est le polynôme caractéristique.")
        work3 = board(r"\chi_A(\lambda)=(2-\lambda)^2-1^2", r"=(2-\lambda-1)(2-\lambda+1)", r"=(1-\lambda)(3-\lambda)")
        self.play(ReplacementTransform(work2, work3), run_time=1.6)
        self.say("On reconnaît une différence de deux carrés.", "Les racines sont 1 et 3 : ce sont les valeurs propres.")

        self.header("Étape 4", "Trouver les vecteurs propres")
        work4 = board(r"(A-3I)v=0:\quad\begin{cases}-x+y=0\\x-y=0\end{cases}\quad\Longrightarrow\quad v_1=\begin{pmatrix}1\\1\end{pmatrix}",
                      r"(A-I)v=0:\quad\begin{cases}x+y=0\\x+y=0\end{cases}\quad\Longrightarrow\quad v_2=\begin{pmatrix}1\\-1\end{pmatrix}", buff=0.6, y=0.3)
        self.hush()
        self.play(FadeOut(work3), Write(work4), run_time=2.4)
        self.say("Pour chaque valeur propre, on résout un système linéaire.",
                 "Les solutions retrouvent les deux directions vues sur le dessin.")

        self.header("Étape 5", "Changer de base")
        self.hush()
        work5 = board(r"P=(v_1\ v_2)=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\qquad D=\begin{pmatrix}3&0\\0&1\end{pmatrix}",
                      r"P^{-1}=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}", r"D=P^{-1}AP\qquad\Longleftrightarrow\qquad A=PDP^{-1}", buff=0.5, y=0.35)
        work5[2].set_color(AMBER)
        self.play(FadeOut(work4), FadeIn(work5[0]), run_time=1.4)
        self.say("Les colonnes de P sont les vecteurs propres.", "D contient les valeurs propres, dans le même ordre.")
        self.play(FadeIn(work5[1], work5[2]), run_time=1.4)
        self.say("Dans la base (v₁, v₂), la transformation ne fait qu'étirer : sa matrice est D.")

        self.header("Étape 6", "À quoi cela sert")
        work6 = board(r"A^n=PD^nP^{-1}", r"D^n=\begin{pmatrix}3^n&0\\0&1\end{pmatrix}",
                      r"A^n=\dfrac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}", buff=0.45, y=0.35)
        self.hush()
        self.play(FadeOut(work5), Write(work6), run_time=2.6)
        self.say("Élever une matrice diagonale à la puissance n est immédiat.",
                 "On obtient ainsi la puissance n-ième de A sans la multiplier n fois.")
        self.recap([
            ("Un vecteur propre est un vecteur non nul qui garde sa direction.", r"Av=\lambda v,\quad v\neq0"),
            ("Les valeurs propres sont les racines du polynôme caractéristique.", r"\det(A-\lambda I)=0"),
            ("A est diagonalisable s'il existe une base de vecteurs propres.", r"A=PDP^{-1}"),
        ])
