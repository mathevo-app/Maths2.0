/* Moteur graphique du labo : plan 2D (zoom, déplacement, points à glisser) et vue 3D (rotation, zoom). */
(function (root) {
  "use strict";
  const M = root.MathEvoLabMath;
  /* Papier et encre. Une couleur est un nom (« blue ») ou un nom et une opacité (« blue/.25 ») : elle est traduite
     au moment du dessin, selon le thème clair ou nuit, et garde le même rôle d'une expérience à l'autre. */
  const PALETTES = {
    light: { background: "#ffffff", paper: "rgba(43,86,190,.085)", grid: "rgba(43,86,190,.2)", axis: "#2b3658", text: "#141d3d", muted: "#4d587e", blue: "#1f4fd8", amber: "#d2620a", green: "#0f8a5f", red: "#d02a4c", violet: "#7b45c9", white: "#141d3d", slate: "#8c98bd" },
    dark: { background: "#161f38", paper: "rgba(160,182,255,.05)", grid: "rgba(160,182,255,.13)", axis: "#a9b5d8", text: "#eef2ff", muted: "#a9b5d8", blue: "#8fb0ff", amber: "#f4b26a", green: "#74d3a8", red: "#ff97ab", violet: "#c5a7ff", white: "#eef2ff", slate: "#66739b" }
  };
  const COLORS = Object.freeze(Object.fromEntries(Object.keys(PALETTES.light).map(name => [name, name])));
  const theme = () => root.document?.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const inks = new Map();
  function ink(color, mode = theme()) {
    const key = mode + color;
    if (inks.has(key)) return inks.get(key);
    const [name, alpha] = String(color).split("/"), hex = PALETTES[mode][name];
    const value = !hex ? color : alpha === undefined ? hex : "rgba(" + [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(",") + "," + Number(alpha) + ")";
    inks.set(key, value);
    return value;
  }
  // Nombres et lettres du repère dans les caractères des formules (assets/fonts, chargés par cahier.css).
  const FONT = '"MathEvo Maths", "Cambria Math", Georgia, serif', ITALIC = '"MathEvo Maths Italique", "MathEvo Maths", "Cambria Math", Georgia, serif';
  const letters = value => /^[a-zα-ω][₀-₉ₙₖ′]?$/i.test(value) ? ITALIC : FONT;
  const format = (value, digits = 2) => {
    if (!Number.isFinite(value)) return "non défini";
    const rounded = Math.abs(value) < 0.5 * Math.pow(10, -digits) ? 0 : value;
    return rounded.toLocaleString("fr-FR", { maximumFractionDigits: digits }).replace(/[  ]/g, " ");
  };

  function prepare(canvas, minHeight, maxHeight, ratio, minWidth = 260) {
    const width = Math.max(minWidth, Math.round(canvas.parentElement.clientWidth || 800));
    const height = Math.round(Math.max(minHeight, Math.min(maxHeight, width * ratio)));
    const density = Math.min(root.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * density) || canvas.height !== Math.round(height * density)) {
      canvas.width = Math.round(width * density); canvas.height = Math.round(height * density);
    }
    canvas.style.height = height + "px";
    const context = canvas.getContext("2d");
    context.setTransform(density, 0, 0, density, 0, 0);
    context.fillStyle = ink("background"); context.fillRect(0, 0, width, height);
    return { context, width, height };
  }

  /* Trait d'encre : une seule passe, bouts ronds. */
  function pen(ctx, color, width, dash) {
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = ink(color); ctx.lineWidth = width; ctx.setLineDash(dash || []);
    ctx.stroke(); ctx.setLineDash([]);
  }
  /* Point : pastille cernée de la couleur du papier, pour se détacher des courbes. */
  function dot(ctx, x, y, radius, color, hollow) {
    ctx.beginPath(); ctx.arc(x, y, radius + 1.6, 0, Math.PI * 2); ctx.fillStyle = ink("background"); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, hollow ? radius - .4 : radius, 0, Math.PI * 2);
    if (hollow) { ctx.strokeStyle = ink(color); ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = ink(color); ctx.fill(); }
  }
  /* Nombres et lettres : jamais de contour. */
  function write(ctx, value, x, y, color) { ctx.fillStyle = ink(color); ctx.fillText(value, x, y); }

  /* ---------- Plan ---------- */
  function Plot2D(canvas, hooks, options = {}) {
    const thumb = !!options.thumb;
    let reveal = 1, clipped = false;
    let view = { cx: 0, cy: 0, spanX: 10, spanY: 6 }, initial = null, equal = false;
    let width = 800, height = 450, ctx = null;
    const pointers = new Map();
    let dragging = null, pinch = null;

    const scaleX = () => equal ? Math.min(width / view.spanX, height / view.spanY) : width / view.spanX;
    const scaleY = () => equal ? scaleX() : height / view.spanY;
    const X = x => width / 2 + (x - view.cx) * scaleX();
    const Y = y => height / 2 - (y - view.cy) * scaleY();
    const fromScreen = (px, py) => [view.cx + (px - width / 2) / scaleX(), view.cy - (py - height / 2) / scaleY()];
    const bounds = () => { const [xmin, ymax] = fromScreen(0, 0), [xmax, ymin] = fromScreen(width, height); return { xmin, xmax, ymin, ymax }; };

    function setView(next) {
      equal = !!next.equal;
      view = { cx: (next.x[0] + next.x[1]) / 2, cy: (next.y[0] + next.y[1]) / 2, spanX: next.x[1] - next.x[0], spanY: next.y[1] - next.y[0] };
      initial = { ...view };
    }
    function zoomAt(factor, px = width / 2, py = height / 2) {
      const spanX = view.spanX * factor, spanY = view.spanY * factor;
      if (spanX < 1e-4 || spanX > 2000) return;
      const [x, y] = fromScreen(px, py);
      view = { cx: x + (view.cx - x) * factor, cy: y + (view.cy - y) * factor, spanX, spanY };
      hooks.changed();
    }
    const reset = () => { view = { ...initial }; hooks.changed(); };
    const panBy = (dx, dy) => { view.cx -= dx / scaleX(); view.cy += dy / scaleY(); hooks.changed(); };

    /* Dessin */
    function begin() {
      if (clipped) { ctx.restore(); clipped = false; }
      const p = thumb ? prepare(canvas, 110, 170, 0.52, 140) : prepare(canvas, 300, 540, 0.62); ctx = p.context; width = p.width; height = p.height;
    }
    // Apparition : le dessin se trace de gauche à droite, comme à la main.
    function unveil() { if (reveal >= 1 || clipped) return; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, width * reveal, height); ctx.clip(); clipped = true; }
    function finish() {
      if (!clipped) return;
      ctx.restore(); clipped = false;
    }
    const path = points => { ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); };
    function stroke(style) {
      pen(ctx, style.color || COLORS.blue, thumb ? (style.width || 2) * 0.75 : style.width || 2, style.dash);
    }
    // Ensemble de segments tracés d'un seul tenant (lignes de niveau).
    function segments(list, style = {}) { if (!list.length) return; ctx.beginPath(); for (const [a, b] of list) { ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(b[0]), Y(b[1])); } stroke(style); }
    function line(a, b, style = {}) { path([a, b]); stroke(style); }
    function polyline(points, style = {}) { if (points.length < 2) return; path(points); stroke(style); }
    function polygon(points, style = {}) {
      path(points); ctx.closePath();
      if (style.fill) { ctx.fillStyle = ink(style.fill); ctx.fill(); }
      if (style.color) stroke(style);
    }
    function text(position, value, style = {}) {
      if (thumb) return;
      ctx.font = (style.size || 16) + "px " + letters(value); ctx.textAlign = style.align || "left"; ctx.textBaseline = "middle";
      const x = (style.screen ? position[0] : X(position[0])) + (style.dx || 0), y = (style.screen ? position[1] : Y(position[1])) + (style.dy || 0);
      write(ctx, value, x, y, style.color || COLORS.text);
    }
    function point(p, style = {}) {
      if (!p.every(Number.isFinite)) return;
      dot(ctx, X(p[0]), Y(p[1]), (style.r || 5) * (thumb ? 0.65 : 1), style.color || COLORS.blue, style.hollow);
    }
    function arrow(from, to, style = {}) {
      const dx = X(to[0]) - X(from[0]), dy = Y(to[1]) - Y(from[1]), length = Math.hypot(dx, dy);
      if (length < 2) { point(to, { color: style.color, r: 4 }); return; }
      const angle = Math.atan2(dy, dx), size = Math.min(13, length * 0.4), x = X(to[0]), y = Y(to[1]);
      // Le trait s'arrête à la base de la pointe : l'extrémité reste nette.
      line(from, fromScreen(x - size * .8 * Math.cos(angle), y - size * .8 * Math.sin(angle)), { width: 2.6, ...style });
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - size * Math.cos(angle - 0.42), y - size * Math.sin(angle - 0.42)); ctx.lineTo(x - size * Math.cos(angle + 0.42), y - size * Math.sin(angle + 0.42)); ctx.closePath();
      ctx.fillStyle = ink(style.color || COLORS.blue); ctx.fill();
      if (style.label) text(to, style.label, { color: style.color, size: 19, dx: 16, dy: -18 });
    }
    // Courbe échantillonnée à la précision de l'écran ; elle est interrompue aux sauts et hors du domaine.
    function fn(f, style = {}) {
      const b = bounds(), from = Math.max(b.xmin, style.from ?? -Infinity), to = Math.min(b.xmax, style.to ?? Infinity);
      if (!(to > from)) return;
      const samples = Math.max(2, Math.ceil((X(to) - X(from)) * 1.5)), limit = (b.ymax - b.ymin) * 3;
      let segment = [], previous = null;
      const flush = () => { polyline(segment, style); segment = []; };
      for (let i = 0; i <= samples; i++) {
        const x = from + (to - from) * i / samples, y = f(x);
        if (!Number.isFinite(y) || Math.abs(y - view.cy) > limit) { flush(); previous = null; continue; }
        if (previous !== null && Math.abs(y - previous.y) > (b.ymax - b.ymin) * 0.08) {
          // Un vrai saut ne se réduit pas quand on prend le milieu ; une pente raide, si.
          const middle = f((x + previous.x) / 2);
          if (!Number.isFinite(middle) || Math.min(Math.abs(middle - y), Math.abs(middle - previous.y)) < Math.abs(y - previous.y) * 0.02) flush();
        }
        segment.push([x, y]); previous = { x, y };
      }
      flush();
    }
    // « nu » : le papier quadrillé seul, pour une figure ; « y: false » : une droite graduée, sans axe vertical.
    function axes(options = {}) {
      const b = bounds(), nu = !!options.nu, sansY = nu || options.y === false;
      const stepX = options.piX ? Math.PI / (view.spanX > 14 ? 1 : 2) : M.niceStep(b.xmax - b.xmin, Math.max(3, width / 85));
      const stepY = M.niceStep(b.ymax - b.ymin, Math.max(3, height / 60));
      const axisY = Math.max(14, Math.min(height - 14, Y(0))), axisX = Math.max(34, Math.min(width - 12, X(0)));
      const piLabel = k => { const halves = Math.round(k * stepX / (Math.PI / 2)); if (!halves) return "0"; const sign = halves < 0 ? "−" : "", n = Math.abs(halves); return sign + (n % 2 ? (n === 1 ? "" : n) + "π/2" : (n === 2 ? "" : n / 2) + "π"); };
      const digits = step => Math.max(0, Math.min(6, -Math.floor(Math.log10(step) + 1e-9)));
      const number = (value, step) => format(value, digits(step)).replace("-", "−");
      // Papier millimétré : cinq petits carreaux par graduation.
      if (!thumb) {
        const rule = (from, to, step, draw) => { for (let k = Math.ceil(from / step); k * step <= to; k++) if (k % 5) draw(k * step); };
        ctx.beginPath();
        rule(b.xmin, b.xmax, stepX / 5, x => { ctx.moveTo(X(x), 0); ctx.lineTo(X(x), height); });
        rule(b.ymin, b.ymax, stepY / 5, y => { ctx.moveTo(0, Y(y)); ctx.lineTo(width, Y(y)); });
        ctx.strokeStyle = ink("paper"); ctx.lineWidth = 1; ctx.stroke();
      }
      for (let k = Math.ceil(b.xmin / stepX); k * stepX <= b.xmax; k++) {
        const x = k * stepX; line([x, b.ymin], [x, b.ymax], { color: COLORS.grid, width: 1 });
        if ((k !== 0 || sansY) && !nu && options.xTicks !== false && X(x) > 16 && X(x) < width - 26) text([X(x), axisY + 13], options.piX ? piLabel(k) : number(x, stepX), { screen: true, axis: true, align: "center", color: COLORS.muted, size: 15 });
      }
      for (let k = Math.ceil(b.ymin / stepY); k * stepY <= b.ymax; k++) {
        const y = k * stepY; line([b.xmin, y], [b.xmax, y], { color: COLORS.grid, width: 1 });
        if (k !== 0 && !sansY && options.yTicks !== false && Y(y) > (X(0) > 0 && X(0) < 38 ? 30 : 14) && Y(y) < height - 12) text([X(0) > 0 && X(0) < 38 ? X(0) + 7 : axisX - 7, Y(y)], number(y, stepY), { screen: true, axis: true, align: X(0) > 0 && X(0) < 38 ? "left" : "right", color: COLORS.muted, size: 15 });
      }
      if (!nu) line([b.xmin, 0], [b.xmax, 0], { color: COLORS.axis, width: 1.4 });
      if (!sansY) line([0, b.ymin], [0, b.ymax], { color: COLORS.axis, width: 1.4 });
      if (!thumb && !nu) {
        // Flèches au bout des axes, quand ils sont visibles.
        ctx.beginPath();
        if (Y(0) > 0 && Y(0) < height) { ctx.moveTo(width - 9, Y(0) - 4.5); ctx.lineTo(width - 1, Y(0)); ctx.lineTo(width - 9, Y(0) + 4.5); }
        if (!sansY && X(0) > 0 && X(0) < width) { ctx.moveTo(X(0) - 4.5, 9); ctx.lineTo(X(0), 1); ctx.lineTo(X(0) + 4.5, 9); }
        ctx.strokeStyle = ink("axis"); ctx.lineWidth = 1.4; ctx.stroke();
      }
      if (!nu) text([width - 10, axisY - 13], options.xLabel ?? "x", { screen: true, axis: true, align: "right", color: COLORS.axis, size: 17 });
      if (!sansY) text([axisX + 10, 13], options.yLabel ?? "y", { screen: true, axis: true, color: COLORS.axis, size: 17 });
      unveil();
    }
    // Point à saisir : anneau pâle et pastille, pour donner envie de le déplacer.
    function handle(h) {
      const x = X(h.x), y = Y(h.y), color = h.color || COLORS.amber;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fillStyle = ink(color + "/.14"); ctx.fill();
      ctx.strokeStyle = ink(color + "/.55"); ctx.lineWidth = 1.2; ctx.stroke();
      dot(ctx, x, y, 7, color);
    }

    /* Souris, stylet et doigt */
    const position = event => { const r = canvas.getBoundingClientRect(); return [(event.clientX - r.left) * width / (r.width || width), (event.clientY - r.top) * height / (r.height || height)]; };
    const handleAt = ([px, py]) => hooks.handles().map(h => ({ h, d: Math.hypot(X(h.x) - px, Y(h.y) - py) })).filter(o => o.d <= 24).sort((a, b) => a.d - b.d)[0]?.h || null;
    function onDown(event) {
      const p = position(event);
      pointers.set(event.pointerId, p);
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* pointeur simulé */ }
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { distance: Math.hypot(a[0] - b[0], a[1] - b[1]) }; dragging = null; return; }
      const hit = handleAt(p);
      dragging = hit ? { id: hit.id } : { pan: p };
    }
    function onMove(event) {
      const p = position(event);
      if (!pointers.has(event.pointerId)) { canvas.style.cursor = handleAt(p) ? "grab" : "move"; return; }
      pointers.set(event.pointerId, p);
      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()], distance = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (distance > 10) { zoomAt(pinch.distance / distance, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch.distance = distance; }
        return;
      }
      if (!dragging) return;
      if (dragging.id) {
        const target = hooks.handles().find(h => h.id === dragging.id);
        if (target) { const [x, y] = fromScreen(...p); target.move(x, y); hooks.changed(true); }
      } else { panBy(p[0] - dragging.pan[0], event.pointerType === "touch" ? 0 : p[1] - dragging.pan[1]); dragging.pan = p; }
    }
    function onUp(event) { pointers.delete(event.pointerId); if (pointers.size < 2) pinch = null; if (!pointers.size) dragging = null; }
    // Au doigt : saisir un point ou pincer bloque le défilement ; sinon la page défile verticalement.
    function onTouch(event) {
      const touch = event.touches[0];
      if (event.touches.length > 1 || (touch && handleAt(position(touch)))) event.preventDefault();
    }
    const onWheel = event => { event.preventDefault(); zoomAt(event.deltaY > 0 ? 1.12 : 1 / 1.12, ...position(event)); };
    const listeners = thumb ? [] : [["pointerdown", onDown], ["pointermove", onMove], ["pointerup", onUp], ["pointercancel", onUp], ["wheel", onWheel], ["touchstart", onTouch], ["touchmove", onTouch]];
    listeners.forEach(([name, f]) => canvas.addEventListener(name, f, { passive: false }));
    canvas.style.touchAction = "pan-y";

    return {
      COLORS, format, setView, reset, zoom: zoomAt, pan: panBy, begin, finish, setReveal: value => { reveal = value; }, segments, axes, fn, line, polyline, polygon, point, arrow, text, handle, bounds,
      screen: (x, y) => [X(x), Y(y)], fromScreen, size: () => ({ width, height }), getView: () => ({ ...view }),
      destroy: () => listeners.forEach(([name, f]) => canvas.removeEventListener(name, f))
    };
  }

  // Teinte du relief pour q entre −1 et 1.
  const RELIEF = [[-1, [58, 98, 214]], [0, [214, 226, 255]], [.55, [255, 214, 170]], [1, [236, 128, 62]]];
  function relief(q) {
    const v = Math.max(-1, Math.min(1, q)), k = Math.max(1, RELIEF.findIndex(([at]) => v <= at)), [a, from] = RELIEF[k - 1], [b, to] = RELIEF[k];
    return from.map((c, i) => c + (to[i] - c) * (v - a) / (b - a));
  }

  /* ---------- Espace : z est la verticale, repère direct ---------- */
  function Plot3D(canvas, hooks, options = {}) {
    const thumb = !!options.thumb;
    let reveal = 1;
    const start = { azimuth: -0.65, elevation: 0.5, zoom: 1 };
    let camera = { ...start }, width = 800, height = 450, ctx = null;
    const pointers = new Map();
    let pinch = null;

    function project([x, y, z]) {
      // Apparition : la caméra pivote et s'approche, le relief se soulève.
      const azimuth = camera.azimuth - (1 - reveal) * 1.3;
      z *= 0.15 + 0.85 * reveal;
      const ca = Math.cos(azimuth), sa = Math.sin(azimuth), ce = Math.cos(camera.elevation), se = Math.sin(camera.elevation);
      const xr = x * ca - y * sa, yr = x * sa + y * ca, unit = Math.min(width / 8, height / 6) * camera.zoom * (0.72 + 0.28 * reveal);
      return { x: width / 2 + xr * unit, y: height * 0.55 - (z * ce + yr * se) * unit, depth: yr * ce - z * se };
    }
    function begin() {
      const p = thumb ? prepare(canvas, 110, 170, 0.52, 140) : prepare(canvas, 300, 540, 0.66); ctx = p.context; width = p.width; height = p.height;
      // Sol quadrillé, pour donner la profondeur.
      for (let k = -4; k <= 4; k++) {
        const v = k / 2, alpha = k % 4 === 0 ? 0.38 : 0.2;
        for (const ends of [[[v, -2, -1.7], [v, 2, -1.7]], [[-2, v, -1.7], [2, v, -1.7]]]) {
          const a = project(ends[0]), b = project(ends[1]);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = ink("slate/" + alpha); ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    function line(points, style = {}) {
      ctx.beginPath(); points.forEach((p, i) => { const q = project(p); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      pen(ctx, style.color || COLORS.blue, style.width || 2, style.dash);
    }
    function point(p, style = {}) { const q = project(p); dot(ctx, q.x, q.y, (style.r || 6) * (thumb ? 0.65 : 1), style.color || COLORS.white); }
    function text(p, value, style = {}) {
      if (thumb) return;
      const q = style.screen ? { x: p[0], y: p[1] } : project(p);
      ctx.font = (style.size || 17) + "px " + letters(value); ctx.textAlign = "left"; ctx.textBaseline = "middle";
      write(ctx, value, q.x + 6, q.y, style.color || COLORS.text);
    }
    // Solide convexe : contour des points projetés, rempli d'une teinte transparente.
    function volume(points, style = {}) {
      const p = points.map(project).sort((a, b) => a.x - b.x || a.y - b.y), cote = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
      const moitie = liste => { const h = []; for (const q of liste) { while (h.length > 1 && cote(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } return h.slice(0, -1); };
      ctx.beginPath(); [...moitie(p), ...moitie([...p].reverse())].forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath();
      if (style.fill) { ctx.fillStyle = ink(style.fill); ctx.fill(); }
      if (style.color) pen(ctx, style.color, style.width || 1.6, style.dash);
    }
    function surface(f, range, cells = 30, alpha = 0.9) {
      const step = (range[1] - range[0]) / cells, faces = [];
      let top = 0.2;
      for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
        const corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => { const x = range[0] + (i + a) * step, y = range[0] + (j + b) * step; return [x, y, f(x, y)]; });
        if (!corners.every(c => Number.isFinite(c[2]))) continue;
        const projected = corners.map(project), z = corners.reduce((s, c) => s + c[2], 0) / 4;
        top = Math.max(top, Math.abs(z));
        // Éclairage : la normale de la facette, calculée sur ses diagonales, face à une lumière haute.
        const u = corners[2].map((v, k) => v - corners[0][k]), w = corners[3].map((v, k) => v - corners[1][k]);
        const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], size = Math.hypot(...n) || 1;
        const light = Math.max(0, (-0.42 * n[0] - 0.5 * n[1] + 0.76 * n[2]) / size);
        faces.push({ projected, z, light, depth: projected.reduce((s, p) => s + p.depth, 0) / 4 });
      }
      faces.sort((a, b) => b.depth - a.depth);
      const night = theme() === "dark";
      for (const face of faces) {
        const q = face.z / top;
        ctx.beginPath(); face.projected.forEach((p, k) => k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath();
        // Bleu dans les creux, pâle au niveau zéro, orangé sur les sommets ; la lumière module la teinte.
        const [r, g, bl] = relief(q).map(c => Math.round(Math.min(255, c * (night ? 0.5 + 0.42 * face.light : 0.74 + 0.3 * face.light))));
        ctx.fillStyle = "rgba(" + r + "," + g + "," + bl + "," + alpha + ")"; ctx.fill();
        ctx.strokeStyle = night ? "rgba(238,242,255,.13)" : "rgba(20,29,61,.16)"; ctx.lineWidth = 0.7; ctx.stroke();
      }
    }
    function axes(labels = ["x", "y", "z"], length = 2.6) {
      [[length, 0, 0], [0, length, 0], [0, 0, length * 0.9]].forEach((end, i) => { line([[0, 0, 0], end], { color: COLORS.axis, width: 1.5 }); text(end, labels[i]); });
    }
    const rotate = (da, de) => { camera.azimuth += da; camera.elevation = Math.max(-0.1, Math.min(1.5, camera.elevation + de)); hooks.changed(); };
    const zoom = factor => { camera.zoom = Math.max(0.4, Math.min(3, camera.zoom / factor)); hooks.changed(); };
    const reset = () => { camera = { ...start }; hooks.changed(); };

    const onDown = e => { pointers.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch (error) { /* pointeur simulé */ } if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
    const onMove = e => {
      const previous = pointers.get(e.pointerId);
      if (!previous) return;
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      if (pointers.size === 2 && pinch) { const [a, b] = [...pointers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > 10) { zoom(pinch / d); pinch = d; } return; }
      rotate((e.clientX - previous[0]) * 0.01, (e.clientY - previous[1]) * 0.008);
    };
    const onUp = e => { pointers.delete(e.pointerId); if (pointers.size < 2) pinch = null; };
    const onWheel = e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : 1 / 1.1); };
    const listeners = thumb ? [] : [["pointerdown", onDown], ["pointermove", onMove], ["pointerup", onUp], ["pointercancel", onUp], ["wheel", onWheel]];
    listeners.forEach(([name, f]) => canvas.addEventListener(name, f, { passive: false }));
    // La vue 3D capte les gestes ; la page se fait défiler en dehors du graphique.
    canvas.style.touchAction = "none"; canvas.style.cursor = "grab";
    return {
      COLORS, format, begin, finish() {}, setReveal: value => { reveal = value; }, line, point, text, volume, surface, axes, rotate, zoom, reset, project, getView: () => ({ ...camera }),
      destroy: () => listeners.forEach(([name, f]) => canvas.removeEventListener(name, f))
    };
  }

  root.MathEvoPlot = Object.freeze({ Plot2D, Plot3D, COLORS, format, ink });
})(typeof globalThis !== "undefined" ? globalThis : this);
