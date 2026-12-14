/* Vidéos Manim : une seule description par vidéo, affichée dans les cours et sous les expériences du labo.
   La formule est écrite en texte à côté de la vidéo. Rien n'est téléchargé avant la lecture. */
(function (root) {
  "use strict";
  const VIDEOS = {
    epsilon: { file: "epsilon_n_convergence", title: "La définition ε-N",
      equation: "\\(\\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N},\\ \\forall n\\geq N,\\ |u_n-\\ell|<\\varepsilon\\)",
      question: "Avant de lancer : pour la suite 1 + 1/n et ε = 0,1, à partir de quel rang les termes restent-ils à moins de ε de 1 ?",
      description: "La vidéo essaie trois tolérances (0,3 puis 0,15 puis 0,1), cherche à chaque fois le rang N, puis énonce la définition : un rang N pour chaque ε > 0." },
    derivative: { file: "derivative_tangent", title: "De la sécante à la tangente",
      equation: "\\(f'(a)=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}\\), et pour \\(f(x)=x^2\\) : \\(f'(a)=2a\\)",
      question: "Avant de lancer : quand h tend vers 0, vers quelle valeur tend la pente de la sécante de la parabole au point d’abscisse 1 ?",
      description: "Le point B glisse vers A et la sécante pivote jusqu’à devenir la tangente. Le calcul confirme que la pente vaut 2 + h, puis se généralise en f′(a) = 2a." },
    integral: { file: "riemann_integral", title: "Approcher une aire",
      equation: "\\(\\displaystyle\\int_0^b x^2\\,dx=\\dfrac{b^3}{3}\\) pour \\(b\\geq0\\)",
      question: "Avant de lancer : avec des rectangles pris à droite sous une fonction croissante, la somme est-elle trop grande ou trop petite ?",
      description: "Des rectangles pris à gauche et à droite encadrent l’aire sous la parabole entre 0 et 3. En affinant le découpage, les deux sommes se rejoignent en 9." },
    euler: { file: "euler_helix", title: "Exponentielle complexe",
      equation: "\\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\)",
      question: "Avant de lancer : où se trouve le point d’affixe exp(iθ) quand θ parcourt les réels ?",
      description: "Le point parcourt le cercle unité. Sa vitesse, obtenue en multipliant par i, reste perpendiculaire au rayon. Avec θ comme troisième coordonnée, la rotation devient une hélice." },
    fourier: { file: "fourier_square", title: "Sommes de Fourier d'un signal carré",
      equation: "\\(S_N(x)=\\dfrac4\\pi\\displaystyle\\sum_{k=0}^{N-1}\\dfrac{\\sin((2k+1)x)}{2k+1}\\)",
      question: "Avant de lancer : près d'un saut, l'écart avec le signal carré peut-il devenir petit partout à la fois ?",
      description: "Les sinus s’ajoutent un à un jusqu’à cinquante termes. La vidéo montre le dépassement de Gibbs près des sauts : il se resserre quand N augmente, sans disparaître." },
    gram: { file: "gram_schmidt_geometry", title: "Gram–Schmidt en géométrie",
      equation: "\\(w_2=v_2-\\dfrac{\\langle v_2,v_1\\rangle}{\\|v_1\\|^2}v_1,\\quad \\langle v_1,w_2\\rangle=0\\)",
      question: "Avant de lancer : que faut-il retirer à v₂ pour obtenir un vecteur orthogonal à v₁ ?",
      description: "On projette v₂ = (1,2) sur v₁ = (2,1), on retire cette projection pour obtenir un vecteur orthogonal, puis on normalise les deux vecteurs." },
    diagonalization: { file: "diagonalization_journey", title: "Parcours de diagonalisation",
      equation: "\\(D=P^{-1}AP\\), soit \\(A=PDP^{-1}\\)",
      question: "Avant de lancer : comment agit A sur un vecteur propre ?",
      description: "La grille montre les directions qui ne tournent pas, puis viennent le polynôme caractéristique, la base propre et le calcul des puissances d’une matrice 2 × 2." },
    pythagore: { file: "pythagore_aires", title: "Pythagore par découpage",
      equation: "\\(BC^2=AB^2+AC^2\\) dans un triangle rectangle en \\(A\\)",
      question: "Avant de lancer : avec quatre triangles identiques dans un grand carré, quelle aire reste-t-il au centre ?",
      description: "Quatre triangles rectangles glissent dans un même carré : l’aire restante vaut d’abord c², puis a² + b²." },
    thales: { file: "thales_proportions", title: "Thalès et les proportions",
      equation: "\\(\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac{MN}{BC}\\) quand \\((MN)\\parallel(BC)\\)",
      question: "Avant de lancer : si la droite parallèle descend, que deviennent les trois quotients ?",
      description: "La parallèle se déplace et les trois quotients restent égaux. La vidéo termine par la mesure d’un arbre avec son ombre." }
  };
  // Cours où chaque vidéo éclaire directement la notion. Fourier reste dans le labo : aucun cours ne traite les séries de fonctions.
  const BY_TOPIC = {
    "term-sequences": "epsilon", "limits": "epsilon",
    "term-functions": "derivative", "derivative": "derivative",
    "integrals": "integral",
    "complex": "euler", "term-complex": "euler",
    "euclidean": "gram",
    "b3-pythagore": "pythagore",
    "b3-thales": "thales",
    "eigenvalues": "diagonalization"
  };
  const RATES = [0.5, 0.75, 1, 1.25, 1.5];
  const escape = text => String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const src = key => "assets/manim/" + VIDEOS[key].file + ".mp4";

  function markup(key) {
    const video = VIDEOS[key];
    if (!video) return "";
    return '<div class="video-block" data-video="' + key + '"><div class="eyebrow">VOIR L’IDÉE EN MOUVEMENT</div><h3>' + escape(video.title) + '</h3>' +
      '<p class="video-question">' + escape(video.question) + '</p>' +
      '<video controls playsinline preload="none" aria-label="' + escape("Animation : " + video.title) + '"><source src="' + src(key) + '" type="video/mp4"></video>' +
      '<div class="video-rates" role="group" aria-label="Vitesse de lecture"><span>Vitesse</span>' + RATES.map(rate => '<button type="button" data-video-rate="' + rate + '" aria-pressed="' + (rate === 1) + '">' + String(rate).replace(".", ",") + '×</button>').join("") + '</div>' +
      '<div class="video-equation">' + escape(video.equation) + '</div><p class="video-description">' + escape(video.description) + '</p></div>';
  }

  if (root.document) root.document.addEventListener("click", event => {
    const button = event.target.closest?.("[data-video-rate]");
    if (!button) return;
    const block = button.closest(".video-block"), video = block.querySelector("video"), rate = Number(button.dataset.videoRate);
    // defaultPlaybackRate conserve le choix si la vidéo n'est pas encore chargée.
    video.defaultPlaybackRate = rate;
    video.playbackRate = rate;
    block.querySelectorAll("[data-video-rate]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
  });

  const api = Object.freeze({ VIDEOS, BY_TOPIC, markup, src });
  root.MathEvoVideos = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
