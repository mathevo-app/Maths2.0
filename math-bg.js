/* Symboles mathématiques en fond des en-têtes : ils flottent doucement et s'écartent de la souris (ou du doigt).
   Purement décoratif : dessinés en CSS (aucun texte à traduire ni à mettre en forme), immobiles si les
   animations sont désactivées. */
(() => {
  "use strict";
  const SYMBOLS = ["∑", "∫", "π", "√", "∞", "Δ", "∂", "θ", "λ", "∇", "≤", "ℝ", "eˣ", "f′", "x²", "≈", "∀", "∃", "ln", "φ"];
  // [sélecteur, nombre de symboles, début horizontal en %, intensité]
  const ZONES = [
    [".wrap.hero", 26, 0, .30],        // page d'accueil
    [".cta", 12, 0, .26],
    ["#view-home .hero", 20, 0, .30],  // « Bonjour, prêt à progresser ? »
    [".page-intro", 9, 58, .26]        // titres des autres pages : à droite, loin du texte
  ];

  const style = document.createElement("style");
  style.textContent =
    ".mbg-host{position:relative;isolation:isolate}" +
    ".page-intro.mbg-host{min-height:96px}" +
    ".mbg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;user-select:none}" +
    ".wrap.hero>.mbg{left:calc(50% - 50vw);right:calc(50% - 50vw)}" +
    ".mbg i{position:absolute;font-style:normal;color:#a9b4ff;opacity:var(--o);font-family:Georgia,'Times New Roman',serif;line-height:1;" +
    "transform:translate(var(--dx,0px),var(--dy,0px)) rotate(var(--r,0deg)) scale(var(--k,1));transition:transform .35s ease-out,opacity .35s,color .35s}" +
    ".mbg i::after{content:attr(data-s);display:block;animation:mbg-float var(--t) ease-in-out var(--d) infinite alternate}" +
    ".mbg i.near{color:#6fe3f2;opacity:.85}" +
    "@keyframes mbg-float{from{transform:translateY(-6px) rotate(-5deg)}to{transform:translateY(7px) rotate(6deg)}}" +
    "@media(max-width:700px){.mbg i:nth-child(even){display:none}}" +
    "@media(prefers-reduced-motion:reduce){.mbg i::after{animation:none}}";
  document.head.appendChild(style);

  const still = () => document.documentElement.dataset.motion === "off" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const RADIUS = 130;

  function decorate(host, count, from, opacity) {
    if (host.classList.contains("mbg-host")) return;
    host.classList.add("mbg-host");
    const layer = document.createElement("div");
    layer.className = "mbg";
    layer.setAttribute("aria-hidden", "true");
    const columns = Math.ceil(Math.sqrt(count * 2.2)), rows = Math.ceil(count / columns);
    const items = [];
    for (let n = 0; n < count; n++) {
      // Réparti sur une grille puis décalé au hasard, pour éviter les paquets.
      const x = from + ((n % columns) + .15 + Math.random() * .7) / columns * (100 - from);
      const y = (Math.floor(n / columns) + .1 + Math.random() * .7) / rows * 100;
      const item = document.createElement("i");
      item.dataset.s = SYMBOLS[(n * 7 + count) % SYMBOLS.length];
      item.style.cssText = "left:" + Math.min(x, 96) + "%;top:" + Math.min(y, 88) + "%;font-size:" + Math.round(17 + Math.random() * 21) +
        "px;--o:" + opacity + ";--t:" + (3 + Math.random() * 4).toFixed(1) + "s;--d:-" + (Math.random() * 4).toFixed(1) + "s";
      layer.appendChild(item);
      items.push(item);
    }
    host.prepend(layer);

    let pointer = null, frame = 0;
    const reset = item => { item.classList.remove("near"); ["--dx", "--dy", "--r", "--k"].forEach(p => item.style.removeProperty(p)); };
    const update = () => {
      frame = 0;
      if (!pointer || still()) { items.forEach(reset); return; }
      const box = layer.getBoundingClientRect();
      for (const item of items) {
        const dx = box.left + item.offsetLeft + item.offsetWidth / 2 - pointer.x;
        const dy = box.top + item.offsetTop + item.offsetHeight / 2 - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance > RADIUS) { reset(item); continue; }
        const force = 1 - distance / RADIUS;
        item.classList.add("near");
        item.style.setProperty("--dx", (dx / distance * force * 55).toFixed(1) + "px");
        item.style.setProperty("--dy", (dy / distance * force * 55).toFixed(1) + "px");
        item.style.setProperty("--r", ((dx > 0 ? 1 : -1) * force * 45).toFixed(1) + "deg");
        item.style.setProperty("--k", (1 + force * .6).toFixed(2));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = event => { pointer = { x: event.clientX, y: event.clientY }; schedule(); };
    const leave = () => { pointer = null; schedule(); };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerdown", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
  }

  for (const [selector, count, from, opacity] of ZONES)
    document.querySelectorAll(selector).forEach(host => decorate(host, count, from, opacity));
})();
