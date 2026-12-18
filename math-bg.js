/* Décor des en-têtes : une pluie de grands symboles mathématiques lumineux qui tombent du haut vers le bas, sur
   plusieurs profondeurs (les plus proches tombent plus vite). Au passage de la souris, les symboles s'écartent,
   tournent et s'illuminent sous un halo. Purement décoratif : dessiné en CSS (aucun texte à traduire), figé si
   les animations sont désactivées dans les réglages ou sur l'appareil. */
(() => {
  "use strict";
  const SYMBOLS = ["∑", "∫", "π", "√", "∞", "Δ", "∂", "θ", "λ", "∇", "≤", "ℝ", "eˣ", "f′", "x²", "≈", "∀", "∃", "ln", "φ"];
  const COLORS = ["#a99bff", "#6fd8f0", "#8fa8ff", "#f59ad6", "#7ee8b5", "#ffd479"];
  // [sélecteur, nombre de symboles]
  const ZONES = [
    [".wrap.hero", 28],        // page d'accueil du site
    [".cta", 12],
    ["#view-home .hero", 22],  // « Bonjour, prêt à progresser ? »
    [".page-intro", 16]        // bannière de titre de toutes les autres pages
  ];

  const style = document.createElement("style");
  style.textContent =
    ".mbg-host{position:relative;isolation:isolate}" +
    ".page-intro.mbg-host{overflow:hidden;padding:30px 32px;border-radius:22px;border:1px solid rgba(130,151,198,.22);" +
    "background:radial-gradient(ellipse at 80% 30%,rgba(110,92,230,.30),transparent 55%),linear-gradient(120deg,#131c36,#10192d 50%,#0b2334);" +
    "box-shadow:0 18px 50px rgba(0,0,0,.22)}" +
    ".page-intro.mbg-host h1{margin-top:8px;color:#fff}.page-intro.mbg-host p{margin-bottom:0;color:#c3cee6}" +
    "#view-exercises .page-intro.mbg-host{padding:20px 24px}" +
    "@media(max-width:700px){.page-intro.mbg-host{padding:22px 18px}}" +
    ".mbg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;user-select:none;--hn:300}" +
    ".wrap.hero>.mbg{left:calc(50% - 50vw);right:calc(50% - 50vw)}" +
    // Halo qui suit la souris.
    ".mbg::before{content:'';position:absolute;left:var(--mx,50%);top:var(--my,50%);width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;" +
    "background:radial-gradient(circle,rgba(126,120,255,.30),rgba(80,200,235,.12) 40%,transparent 68%);opacity:0;transition:opacity .4s}" +
    ".mbg.lit::before{opacity:1}" +
    // Chute : --hn = hauteur de la zone, --v = vitesse (px/s), --p = avancement initial (0 à 1). La chute utilise
    // la propriété « translate », le relief de la souris la propriété « transform » : les deux se cumulent.
    ".mbg i{position:absolute;top:0;font-style:normal;color:var(--c);opacity:var(--o);font-family:Georgia,'Times New Roman',serif;line-height:1;" +
    "translate:0 calc(var(--p) * var(--hn) * 1px);" +
    "transform:translate(var(--dx,0px),var(--dy,0px)) rotate(var(--r,0deg)) scale(var(--k,1));transition:transform .45s cubic-bezier(.2,.9,.3,1.25),opacity .35s;" +
    "animation:mbg-fall calc((var(--hn) + 240) / var(--v) * 1s) linear calc(var(--p) * -1 * (var(--hn) + 240) / var(--v) * 1s) infinite}" +
    ".mbg i::after{content:attr(data-s);display:block;text-shadow:0 0 14px currentColor,0 0 34px currentColor;" +
    "animation:mbg-sway var(--t) ease-in-out var(--d) infinite alternate}" +
    ".mbg i.near{opacity:1}" +
    "@keyframes mbg-fall{from{translate:0 -120px}to{translate:0 calc(var(--hn) * 1px + 120px)}}" +
    "@keyframes mbg-sway{from{transform:translateX(-9px) rotate(-9deg)}to{transform:translateX(9px) rotate(10deg)}}" +
    "@media(max-width:820px),(hover:none) and (pointer:coarse){.mbg i:nth-child(even){display:none}.mbg i{zoom:.7;will-change:translate}}" +
    // La pluie est décorative et douce : elle tombe aussi quand le téléphone ou la tablette demande « moins d'animations »
    // (économie d'énergie, mode d'accessibilité), et ne s'arrête que si l'élève la coupe dans les réglages de l'app.
    "html[data-motion=off]:not([data-motion-user=off]) .mbg i{animation:mbg-fall calc((var(--hn) + 240) / var(--v) * 1s) linear calc(var(--p) * -1 * (var(--hn) + 240) / var(--v) * 1s) infinite!important}" +
    "html[data-motion=off]:not([data-motion-user=off]) .mbg i::after{animation:mbg-sway var(--t) ease-in-out var(--d) infinite alternate!important}" +
    "html[data-motion=off] .mbg i,html[data-motion=off] .mbg i::after{animation:none}";
  document.head.appendChild(style);

  const still = () => document.documentElement.dataset.motionUser === "off";
  const RADIUS = 190;

  function decorate(host, count) {
    if (host.classList.contains("mbg-host")) return;
    host.classList.add("mbg-host");
    const layer = document.createElement("div");
    layer.className = "mbg";
    layer.setAttribute("aria-hidden", "true");
    const columns = Math.ceil(Math.sqrt(count * 2.4));
    const items = [];
    for (let n = 0; n < count; n++) {
      // Colonnes régulières décalées au hasard, pour que la pluie soit répartie sans paquets.
      const x = ((n % columns) + .1 + Math.random() * .7) / columns * 100;
      const depth = Math.random();                 // 0 : lointain et lent, 1 : au premier plan et rapide
      // Plus discrets à gauche, là où se trouve le texte.
      const opacity = (.22 + depth * .36) * (x < 52 ? .55 : 1);
      const item = document.createElement("i");
      item.dataset.s = SYMBOLS[(n * 7 + count) % SYMBOLS.length];
      item.style.cssText = "left:" + Math.min(x, 94).toFixed(1) + "%;font-size:" + Math.round(28 + depth * 46) +
        "px;--c:" + COLORS[(n * 5 + 1) % COLORS.length] + ";--o:" + opacity.toFixed(2) +
        ";--v:" + (22 + depth * 46).toFixed(0) + ";--p:" + Math.random().toFixed(3) +
        ";--t:" + (3 + Math.random() * 4).toFixed(1) + "s;--d:-" + (Math.random() * 5).toFixed(1) + "s";
      layer.appendChild(item);
      items.push({ item, depth, dx: 0, dy: 0 });
    }
    host.prepend(layer);

    // La hauteur de la zone règle la durée de la chute ; elle change à l'ouverture d'une page ou au redimensionnement.
    const measure = () => layer.style.setProperty("--hn", String(Math.round(host.clientHeight)));
    measure();
    if (window.ResizeObserver) new ResizeObserver(measure).observe(host);
    else window.addEventListener("resize", measure);

    // Sur écran tactile il n'y a pas de survol : rien à suivre, donc aucun calcul pendant le défilement.
    if (window.matchMedia?.("(hover: none)").matches) return;
    let pointer = null, frame = 0;
    const reset = entry => { entry.item.classList.remove("near"); entry.dx = entry.dy = 0; ["--dx", "--dy", "--r", "--k"].forEach(p => entry.item.style.removeProperty(p)); };
    const update = () => {
      frame = 0;
      if (!pointer || still()) { layer.classList.remove("lit"); items.forEach(reset); return; }
      const box = layer.getBoundingClientRect();
      layer.style.setProperty("--mx", (pointer.x - box.left) + "px");
      layer.style.setProperty("--my", (pointer.y - box.top) + "px");
      layer.classList.add("lit");
      // Relief : les symboles proches glissent plus que les lointains.
      const px = pointer.x - (box.left + box.width / 2), py = pointer.y - (box.top + box.height / 2);
      for (const entry of items) {
        const { item, depth } = entry;
        // Position de chute du symbole, sans le décalage déjà appliqué par la souris.
        const rect = item.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - entry.dx - pointer.x;
        const dy = rect.top + rect.height / 2 - entry.dy - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 1 - distance / RADIUS);
        item.classList.toggle("near", force > 0);
        entry.dx = -px * (.015 + depth * .05) + dx / distance * force * 90;
        entry.dy = -py * (.02 + depth * .07) + dy / distance * force * 90;
        item.style.setProperty("--dx", entry.dx.toFixed(1) + "px");
        item.style.setProperty("--dy", entry.dy.toFixed(1) + "px");
        item.style.setProperty("--r", ((dx > 0 ? 1 : -1) * force * 90).toFixed(1) + "deg");
        item.style.setProperty("--k", (1 + force * .8).toFixed(2));
      }
      // Les symboles continuent de tomber : on suit la souris tant qu'elle est au-dessus de la zone.
      schedule();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = event => { pointer = { x: event.clientX, y: event.clientY }; schedule(); };
    const leave = () => { pointer = null; schedule(); };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerdown", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
  }

  for (const [selector, count] of ZONES)
    document.querySelectorAll(selector).forEach(host => decorate(host, count));
})();
