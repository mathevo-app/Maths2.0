/* Décor des en-têtes : de grands symboles mathématiques lumineux, sur plusieurs profondeurs. Ils flottent,
   suivent la souris en relief, s'écartent à son approche et s'illuminent sous un halo.
   Purement décoratif : dessinés en CSS (aucun texte à traduire ni à mettre en forme), immobiles si les
   animations sont désactivées. */
(() => {
  "use strict";
  const SYMBOLS = ["∑", "∫", "π", "√", "∞", "Δ", "∂", "θ", "λ", "∇", "≤", "ℝ", "eˣ", "f′", "x²", "≈", "∀", "∃", "ln", "φ"];
  const COLORS = ["#a99bff", "#6fd8f0", "#8fa8ff", "#f59ad6", "#7ee8b5", "#ffd479"];
  // [sélecteur, nombre de symboles]
  const ZONES = [
    [".wrap.hero", 28],        // page d'accueil
    [".cta", 12],
    ["#view-home .hero", 20],  // « Bonjour, prêt à progresser ? »
    [".page-intro", 14]        // bannière de titre des autres pages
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
    ".mbg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;user-select:none}" +
    ".wrap.hero>.mbg{left:calc(50% - 50vw);right:calc(50% - 50vw)}" +
    // Halo qui suit la souris.
    ".mbg::before{content:'';position:absolute;left:var(--mx,50%);top:var(--my,50%);width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;" +
    "background:radial-gradient(circle,rgba(126,120,255,.30),rgba(80,200,235,.12) 40%,transparent 68%);opacity:0;transition:opacity .4s}" +
    ".mbg.lit::before{opacity:1}" +
    ".mbg i{position:absolute;font-style:normal;color:var(--c);opacity:var(--o);font-family:Georgia,'Times New Roman',serif;line-height:1;" +
    "transform:translate(var(--dx,0px),var(--dy,0px)) rotate(var(--r,0deg)) scale(var(--k,1));transition:transform .45s cubic-bezier(.2,.9,.3,1.25),opacity .35s}" +
    ".mbg i::after{content:attr(data-s);display:block;text-shadow:0 0 14px currentColor,0 0 34px currentColor;" +
    "animation:mbg-float var(--t) ease-in-out var(--d) infinite alternate}" +
    ".mbg i.near{opacity:1}" +
    "@keyframes mbg-float{from{transform:translate(-5px,-12px) rotate(-10deg)}to{transform:translate(6px,13px) rotate(11deg)}}" +
    "@media(max-width:700px){.mbg i:nth-child(even){display:none}.mbg i{zoom:.7}}" +
    "@media(prefers-reduced-motion:reduce){.mbg i::after{animation:none}}";
  document.head.appendChild(style);

  const still = () => document.documentElement.dataset.motion === "off" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const RADIUS = 190;

  function decorate(host, count) {
    if (host.classList.contains("mbg-host")) return;
    host.classList.add("mbg-host");
    const layer = document.createElement("div");
    layer.className = "mbg";
    layer.setAttribute("aria-hidden", "true");
    const columns = Math.ceil(Math.sqrt(count * 2.4)), rows = Math.ceil(count / columns);
    const items = [];
    for (let n = 0; n < count; n++) {
      // Réparti sur une grille puis décalé au hasard, pour éviter les paquets.
      const x = ((n % columns) + .1 + Math.random() * .7) / columns * 100;
      const y = (Math.floor(n / columns) + .05 + Math.random() * .65) / rows * 100;
      const depth = Math.random();                 // 0 : lointain, 1 : au premier plan
      // Plus discrets à gauche, là où se trouve le texte.
      const opacity = (.22 + depth * .36) * (x < 52 ? .55 : 1);
      const item = document.createElement("i");
      item.dataset.s = SYMBOLS[(n * 7 + count) % SYMBOLS.length];
      item.style.cssText = "left:" + Math.min(x, 94).toFixed(1) + "%;top:" + Math.min(y, 78).toFixed(1) + "%;font-size:" + Math.round(28 + depth * 46) +
        "px;--c:" + COLORS[(n * 5 + 1) % COLORS.length] + ";--o:" + opacity.toFixed(2) +
        ";--t:" + (3 + Math.random() * 4).toFixed(1) + "s;--d:-" + (Math.random() * 5).toFixed(1) + "s";
      layer.appendChild(item);
      items.push({ item, depth });
    }
    host.prepend(layer);

    let pointer = null, frame = 0;
    const reset = item => { item.classList.remove("near"); ["--dx", "--dy", "--r", "--k"].forEach(p => item.style.removeProperty(p)); };
    const update = () => {
      frame = 0;
      if (!pointer || still()) { layer.classList.remove("lit"); items.forEach(({ item }) => reset(item)); return; }
      const box = layer.getBoundingClientRect();
      layer.style.setProperty("--mx", (pointer.x - box.left) + "px");
      layer.style.setProperty("--my", (pointer.y - box.top) + "px");
      layer.classList.add("lit");
      // Relief : les symboles proches glissent plus que les lointains.
      const px = pointer.x - (box.left + box.width / 2), py = pointer.y - (box.top + box.height / 2);
      for (const { item, depth } of items) {
        const dx = box.left + item.offsetLeft + item.offsetWidth / 2 - pointer.x;
        const dy = box.top + item.offsetTop + item.offsetHeight / 2 - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 1 - distance / RADIUS);
        item.classList.toggle("near", force > 0);
        item.style.setProperty("--dx", (-px * (.015 + depth * .05) + dx / distance * force * 90).toFixed(1) + "px");
        item.style.setProperty("--dy", (-py * (.02 + depth * .07) + dy / distance * force * 90).toFixed(1) + "px");
        item.style.setProperty("--r", ((dx > 0 ? 1 : -1) * force * 90).toFixed(1) + "deg");
        item.style.setProperty("--k", (1 + force * .8).toFixed(2));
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

  for (const [selector, count] of ZONES)
    document.querySelectorAll(selector).forEach(host => decorate(host, count));
})();
