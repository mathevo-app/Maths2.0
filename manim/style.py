"""Charte commune des animations MathEvo : titre, étapes, légendes lisibles et « à retenir ».

Zones de l'écran (hauteur 8, largeur 14,2) : bandeau d'étape en haut, figure au milieu,
légende en bas. Chaque légende reste affichée assez longtemps pour être lue.
"""
import textwrap

from manim import *
import numpy as np

BG = "#07111F"
PANEL = "#101D36"
EDGE = "#2B3F66"
INK = "#F1F5FF"
MUTED = "#9FB0CF"
BLUE_ = "#5BC8F5"
AMBER = "#FFC15E"
MINT = "#5FE3B5"
VIOLET = "#B39CFF"
CORAL = "#FF8E8E"
AXIS = "#7C90B5"
GRID = "#22355A"

config.background_color = BG
FONT = "Segoe UI"


def T(text, size=28, color=INK, weight=NORMAL, width=None):
    """Texte net : dessiné en grand puis réduit, pour un espacement régulier des lettres."""
    # Le texte est mis en page sur une toile très large : Pango ne coupe jamais une ligne tout seul.
    with tempconfig({"pixel_width": 16000, "pixel_height": 9000}):
        mob = Text(text, font=FONT, font_size=size * 4, color=color, weight=weight).scale(0.25)
    if width and mob.width > width:
        mob.scale_to_fit_width(width)
    return mob


def lines_of(text, size=28, color=INK, width=12.6, chars=72, align=ORIGIN):
    """Coupe une longue phrase en lignes régulières (centrées, ou alignées à gauche)."""
    rows = VGroup(*[T(part, size, color, width=width) for part in textwrap.wrap(text, chars)])
    return rows.arrange(DOWN, buff=0.12, aligned_edge=align)


class FrNumber(DecimalNumber):
    """Nombre décimal écrit à la française, avec une virgule."""

    def _get_num_string(self, number):
        return super()._get_num_string(number).replace(".", ",")


def card(content, pad_x=0.45, pad_y=0.28, fill=PANEL, edge=EDGE, opacity=0.96):
    box = RoundedRectangle(
        corner_radius=0.22, width=content.width + 2 * pad_x, height=content.height + 2 * pad_y,
        fill_color=fill, fill_opacity=opacity, stroke_color=edge, stroke_width=2,
    ).move_to(content)
    return VGroup(box, content)


class LessonMixin:
    """Outils de mise en page partagés par les scènes 2D et 3D."""

    _header = None
    _caption = None

    def fix(self, *mobs):
        """En 3D, le texte reste collé à l'écran. Sans effet en 2D."""

    def read_time(self, chars):
        return max(3.0, 1.4 + 0.055 * chars)

    def opening(self, kicker, title, question):
        k = T(kicker.upper(), 20, VIOLET, BOLD)
        t = T(title, 54, INK, BOLD, width=12.6)
        line = Line(LEFT * 1.4, RIGHT * 1.4, color=MINT, stroke_width=5)
        q = lines_of(question, 28, MUTED, width=12.2, chars=64)
        group = VGroup(k, t, line, q).arrange(DOWN, buff=0.42)
        self.fix(group)
        self.play(FadeIn(k, shift=UP * 0.2), run_time=0.8)
        self.play(Write(t), run_time=1.6)
        self.play(Create(line), FadeIn(q, shift=UP * 0.2), run_time=1.2)
        self.wait(self.read_time(len(question)) + 0.8)
        self.play(FadeOut(group, shift=UP * 0.3), run_time=0.8)

    def header(self, badge, title):
        pill_text = T(badge.upper(), 17, BG, BOLD)
        pill = RoundedRectangle(corner_radius=0.19, width=pill_text.width + 0.42, height=0.44,
                                fill_color=MINT, fill_opacity=1, stroke_width=0)
        pill_text.move_to(pill)
        label = T(title, 27, INK, BOLD, width=10.6)
        group = VGroup(VGroup(pill, pill_text), label).arrange(RIGHT, buff=0.3).to_corner(UL, buff=0.35)
        group.set_z_index(20)
        self.fix(group)
        if self._header is None:
            self.play(FadeIn(group, shift=RIGHT * 0.25), run_time=0.7)
        else:
            self.play(FadeOut(self._header, shift=UP * 0.15), FadeIn(group, shift=UP * 0.15), run_time=0.7)
        self._header = group

    def say(self, *lines, formula=None, hold=None, color=INK, scale=0.82):
        """Affiche une légende en bas de l'écran (une ou deux lignes, et une formule facultative)."""
        parts = [lines_of(line, 25, color, chars=80) for line in lines]
        if formula is not None:
            tex = MathTex(*formula) if isinstance(formula, (list, tuple)) else MathTex(formula)
            tex.scale(scale).set_color(AMBER)
            if tex.width > 12.6:
                tex.scale_to_fit_width(12.6)
            parts.append(tex)
        content = VGroup(*parts).arrange(DOWN, buff=0.16)
        group = card(content, pad_y=0.2).to_edge(DOWN, buff=0.18)
        group.set_z_index(20)
        self.fix(group)
        if self._caption is None:
            self.play(FadeIn(group, shift=UP * 0.2), run_time=0.7)
        else:
            self.play(FadeOut(self._caption), FadeIn(group), run_time=0.7)
        self._caption = group
        self.wait(hold if hold is not None else self.read_time(sum(len(x) for x in lines) + (24 if formula else 0)))

    def hush(self):
        if self._caption is not None:
            self.play(FadeOut(self._caption), run_time=0.4)
            self._caption = None

    def recap(self, items):
        """items : liste de (phrase, formule ou None). Tout le reste disparaît."""
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.9)
        self._header = self._caption = None
        title = T("À retenir", 44, MINT, BOLD)
        rows = VGroup()
        for index, (sentence, formula) in enumerate(items, 1):
            dot = Circle(radius=0.25, fill_color=VIOLET, fill_opacity=1, stroke_width=0)
            number = T(str(index), 20, BG, BOLD).move_to(dot)
            body = VGroup(lines_of(sentence, 26, INK, width=10.4, chars=62, align=LEFT))
            if formula:
                tex = MathTex(formula).scale(0.85).set_color(AMBER)
                if tex.width > 10.4:
                    tex.scale_to_fit_width(10.4)
                body.add(tex)
            body.arrange(DOWN, buff=0.14, aligned_edge=LEFT)
            rows.add(VGroup(VGroup(dot, number), body).arrange(RIGHT, buff=0.35))
        rows.arrange(DOWN, buff=0.42, aligned_edge=LEFT)
        group = VGroup(title, rows).arrange(DOWN, buff=0.55)
        if group.height > 7.4:
            group.scale_to_fit_height(7.4)
        self.fix(group)
        self.play(FadeIn(title, shift=UP * 0.2), run_time=0.8)
        for row in rows:
            self.play(FadeIn(row, shift=RIGHT * 0.25), run_time=0.9)
            self.wait(1.4)
        self.wait(5)


class Lesson(LessonMixin, Scene):
    pass
