/* Moteur graphique du labo : plan 2D (zoom, déplacement, points à glisser) et vue 3D (rotation, zoom). */
(function (root) {
  "use strict";
  const M = root.MathEvoLabMath;
  // Palette « néon » sur fond nuit : chaque couleur garde son rôle d'une expérience à l'autre.
  const COLORS = Object.freeze({ background: "#070b1f", grid: "rgba(126,148,255,.11)", axis: "rgba(186,201,255,.62)", text: "#e8edff", muted: "#939fca", blue: "#38d6ff", amber: "#ffc247", green: "#3dffa9", red: "#ff5c8d", violet: "#b67dff", white: "#ffffff" });
  const FONT = '"DM Sans", system-ui, sans-serif';
  const format = (value, digits = 2) => {
    if (!Number.isFinite(value)) return "non défini";
    const rounded = Math.abs(value) < 0.5 * Math.pow(10, -digits) ? 0 : value;
    return rounded.toLocaleString("fr-FR", { maximumFractionDigits: digits }).replace(/[  ]/g, " ");
  };

  /* Fond « cosmos » : dégradé, halos colorés et étoiles fixes, peint une fois par taille puis recopié. */
  const backdrops = new Map();
  function backdrop(width, height, density) {
    const key = width + "x" + height + "x" + density;
    if (backdrops.has(key)) return backdrops.get(key);
    const layer = root.document.createElement("canvas");
    layer.width = Math.round(width * density); layer.height = Math.round(height * density);
    const c = layer.getContext("2d");
    c.setTransform(density, 0, 0, density, 0, 0);
    const base = c.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, "#0d1033"); base.addColorStop(0.55, "#070b1f"); base.addColorStop(1, "#04101f");
    c.fillStyle = base; c.fillRect(0, 0, width, height);
    for (const [x, y, radius, color] of [[0.12, 0.05, 0.75, "118,82,255,.30"], [0.95, 0.9, 0.7, "0,196,255,.20"], [0.88, 0.08, 0.45, "255,70,160,.14"], [0.2, 1, 0.5, "30,255,170,.08"]]) {
      const glow = c.createRadialGradient(x * width, y * height, 0, x * width, y * height, radius * width);
      glow.addColorStop(0, "rgba(" + color + ")"); glow.addColorStop(1, "rgba(" + color.replace(/[^,]+$/, "0") + ")");
      c.fillStyle = glow; c.fillRect(0, 0, width, height);
    }
    // Étoiles placées par une suite déterministe : le fond ne scintille pas d'une image à l'autre.
    for (let i = 1; i <= Math.round(width * height / 5200); i++) {
      const x = (i * 0.7548776662) % 1 * width, y = (i * 0.5698402909) % 1 * height;
      c.fillStyle = "rgba(205,218,255," + (0.08 + (i * 7 % 11) / 34) + ")";
      c.beginPath(); c.arc(x, y, i % 13 === 0 ? 1.3 : 0.6, 0, Math.PI * 2); c.fill();
    }
    if (backdrops.size > 24) backdrops.clear();
    backdrops.set(key, layer);
    return layer;
  }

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
    context.drawImage(backdrop(width, height, density), 0, 0, width, height);
    return { context, width, height };
  }

  /* Trace le chemin courant avec un halo : deux passes larges et translucides, le trait, puis un cœur clair. */
  function glow(ctx, color, width, dash) {
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = color; ctx.setLineDash(dash || []);
    if (width >= 1.5 && !(dash && dash.length)) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.09; ctx.lineWidth = width * 5.5; ctx.stroke();
      ctx.globalAlpha = 0.2; ctx.lineWidth = width * 2.4; ctx.stroke();
      ctx.restore();
    }
    ctx.lineWidth = width; ctx.stroke();
    if (width >= 2.5 && !(dash && dash.length)) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = "#fff"; ctx.lineWidth = width * 0.3; ctx.stroke(); ctx.restore(); }
    ctx.setLineDash([]);
  }
  /* Point lumineux : aura, puis bille éclairée par le haut. */
  function orb(ctx, x, y, radius, color, hollow) {
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = color;
    ctx.globalAlpha = 0.12; ctx.beginPath(); ctx.arc(x, y, radius * 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(x, y, radius * 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = hollow ? COLORS.background : color; ctx.fill();
    ctx.strokeStyle = hollow ? color : "rgba(255,255,255,.75)"; ctx.lineWidth = hollow ? 2.2 : 1; ctx.stroke();
    if (!hollow && radius > 3.5) { ctx.beginPath(); ctx.arc(x - radius * 0.28, y - radius * 0.3, radius * 0.34, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill(); }
  }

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
    // Apparition : le dessin se révèle de gauche à droite, derrière un faisceau lumineux.
    function unveil() { if (reveal >= 1 || clipped) return; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, width * reveal, height); ctx.clip(); clipped = true; }
    function finish() {
      if (!clipped) return;
      ctx.restore(); clipped = false;
      const x = width * reveal, beam = ctx.createLinearGradient(x - 46, 0, x, 0);
      beam.addColorStop(0, "rgba(56,214,255,0)"); beam.addColorStop(1, "rgba(150,230,255,.28)");
      ctx.fillStyle = beam; ctx.fillRect(x - 46, 0, 46, height);
      ctx.fillStyle = "rgba(220,248,255,.85)"; ctx.fillRect(x - 1, 0, 1.5, height);
    }
    const path = points => { ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); };
    function stroke(style) {
      if (style.glow === false) { ctx.strokeStyle = style.color || COLORS.blue; ctx.lineWidth = style.width || 2; ctx.setLineDash(style.dash || []); ctx.lineCap = "round"; ctx.stroke(); ctx.setLineDash([]); return; }
      glow(ctx, style.color || COLORS.blue, thumb ? (style.width || 2) * 0.75 : style.width || 2, style.dash);
    }
    // Ensemble de segments tracés d'un seul tenant (lignes de niveau) : un halo sans perles aux raccords.
    function segments(list, style = {}) { if (!list.length) return; ctx.beginPath(); for (const [a, b] of list) { ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(b[0]), Y(b[1])); } stroke(style); }
    function line(a, b, style = {}) { path([a, b]); stroke(style); }
    function polyline(points, style = {}) { if (points.length < 2) return; path(points); stroke(style); }
    function polygon(points, style = {}) {
      path(points); ctx.closePath();
      if (style.fill) {
        const rgba = style.color && /^rgba\((\d+,\s*\d+,\s*\d+),\s*([\d.]+)\)$/.exec(style.fill);
        if (rgba) {
          // Les rectangles et parallélogrammes cernés reçoivent un dégradé vertical, plus lumineux en haut.
          const ys = points.map(p => Y(p[1])), top = Math.min(...ys), bottom = Math.max(...ys);
          const gradient = ctx.createLinearGradient(0, top, 0, Math.max(top + 1, bottom));
          gradient.addColorStop(0, "rgba(" + rgba[1] + "," + Math.min(0.85, rgba[2] * 1.9) + ")"); gradient.addColorStop(1, "rgba(" + rgba[1] + "," + rgba[2] * 0.45 + ")");
          ctx.fillStyle = gradient;
        } else ctx.fillStyle = style.fill;
        ctx.fill();
      }
      if (style.color) stroke(style);
    }
    function text(position, value, style = {}) {
      if (thumb) return;
      ctx.font = (style.bold ? "700 " : "500 ") + (style.size || 12) + "px " + FONT; ctx.textAlign = style.align || "left"; ctx.textBaseline = "middle";
      const x = (style.screen ? position[0] : X(position[0])) + (style.dx || 0), y = (style.screen ? position[1] : Y(position[1])) + (style.dy || 0);
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(6,9,28,.85)"; ctx.lineJoin = "round"; ctx.strokeText(value, x, y);
      ctx.fillStyle = style.color || COLORS.text; ctx.fillText(value, x, y);
    }
    function point(p, style = {}) {
      if (!p.every(Number.isFinite)) return;
      orb(ctx, X(p[0]), Y(p[1]), (style.r || 5) * (thumb ? 0.65 : 1), style.color || COLORS.blue, style.hollow);
    }
    function arrow(from, to, style = {}) {
      const dx = X(to[0]) - X(from[0]), dy = Y(to[1]) - Y(from[1]), length = Math.hypot(dx, dy);
      if (length < 2) { point(to, { color: style.color, r: 4 }); return; }
      line(from, to, { width: 3, ...style });
      const angle = Math.atan2(dy, dx), size = Math.min(12, length * 0.4), x = X(to[0]), y = Y(to[1]);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - size * Math.cos(angle - 0.42), y - size * Math.sin(angle - 0.42)); ctx.lineTo(x - size * Math.cos(angle + 0.42), y - size * Math.sin(angle + 0.42)); ctx.closePath();
      ctx.save(); ctx.shadowColor = style.color || COLORS.blue; ctx.shadowBlur = 14; ctx.fillStyle = style.color || COLORS.blue; ctx.fill(); ctx.restore();
      if (style.label) text(to, style.label, { color: style.color, bold: true, dx: 9, dy: -9 });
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
    function axes(options = {}) {
      const b = bounds();
      const stepX = options.piX ? Math.PI / (view.spanX > 14 ? 1 : 2) : M.niceStep(b.xmax - b.xmin, Math.max(3, width / 85));
      const stepY = M.niceStep(b.ymax - b.ymin, Math.max(3, height / 60));
      const axisY = Math.max(14, Math.min(height - 14, Y(0))), axisX = Math.max(34, Math.min(width - 12, X(0)));
      const piLabel = k => { const halves = Math.round(k * stepX / (Math.PI / 2)); if (!halves) return "0"; const sign = halves < 0 ? "−" : "", n = Math.abs(halves); return sign + (n % 2 ? (n === 1 ? "" : n) + "π/2" : (n === 2 ? "" : n / 2) + "π"); };
      const digits = step => Math.max(0, Math.min(6, -Math.floor(Math.log10(step) + 1e-9)));
      for (let k = Math.ceil(b.xmin / stepX); k * stepX <= b.xmax; k++) {
        const x = k * stepX; line([x, b.ymin], [x, b.ymax], { color: COLORS.grid, width: 1, glow: false });
        if (k !== 0 && options.xTicks !== false) text([X(x), axisY + 11], options.piX ? piLabel(k) : format(x, digits(stepX)), { screen: true, align: "center", color: COLORS.muted, size: 11 });
      }
      for (let k = Math.ceil(b.ymin / stepY); k * stepY <= b.ymax; k++) {
        const y = k * stepY; line([b.xmin, y], [b.xmax, y], { color: COLORS.grid, width: 1, glow: false });
        if (k !== 0) text([axisX - 6, Y(y)], format(y, digits(stepY)), { screen: true, align: "right", color: COLORS.muted, size: 11 });
      }
      line([b.xmin, 0], [b.xmax, 0], { color: COLORS.axis, width: 1.3, glow: false }); line([0, b.ymin], [0, b.ymax], { color: COLORS.axis, width: 1.3, glow: false });
      text([width - 8, axisY - 10], options.xLabel || "x", { screen: true, align: "right", color: COLORS.muted });
      text([axisX + 8, 12], options.yLabel || "y", { screen: true, color: COLORS.muted });
      unveil();
    }
    // Point à saisir : halo large et double anneau, pour donner envie de le déplacer.
    function handle(h) {
      const x = X(h.x), y = Y(h.y), color = h.color || COLORS.amber;
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = color;
      ctx.globalAlpha = 0.14; ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 15.5, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.globalAlpha = 0.4; ctx.lineWidth = 1; ctx.setLineDash([3, 5]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      orb(ctx, x, y, 5.5, color);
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
        const v = k / 2, alpha = k % 4 === 0 ? 0.2 : 0.09;
        for (const ends of [[[v, -2, -1.7], [v, 2, -1.7]], [[-2, v, -1.7], [2, v, -1.7]]]) {
          const a = project(ends[0]), b = project(ends[1]);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = "rgba(130,150,255," + alpha + ")"; ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    function line(points, style = {}) {
      ctx.beginPath(); points.forEach((p, i) => { const q = project(p); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      glow(ctx, style.color || COLORS.blue, style.width || 2, style.dash);
    }
    function point(p, style = {}) { const q = project(p); orb(ctx, q.x, q.y, (style.r || 6) * (thumb ? 0.65 : 1), style.color || COLORS.white); }
    function text(p, value, style = {}) {
      if (thumb) return;
      const q = style.screen ? { x: p[0], y: p[1] } : project(p);
      ctx.font = (style.bold === false ? "500 " : "700 ") + (style.size || 12) + "px " + FONT; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(6,9,28,.85)"; ctx.strokeText(value, q.x + 5, q.y); ctx.fillStyle = style.color || COLORS.text; ctx.fillText(value, q.x + 5, q.y);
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
      for (const face of faces) {
        const q = face.z / top;
        ctx.beginPath(); face.projected.forEach((p, k) => k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath();
        // Cyan au niveau zéro, violet puis rose en montant, or aux sommets ; modulé par la lumière.
        const hue = q < 0 ? 190 + 35 * q : 190 + 150 * q + 60 * Math.pow(q, 4);
        ctx.fillStyle = "hsla(" + Math.round(hue) + ",92%," + Math.round(26 + 34 * face.light + 6 * q + 12 * Math.pow(face.light, 6)) + "%," + alpha + ")"; ctx.fill();
        ctx.strokeStyle = "rgba(225,240,255,.17)"; ctx.lineWidth = 0.7; ctx.stroke();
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
      COLORS, format, begin, finish() {}, setReveal: value => { reveal = value; }, line, point, text, surface, axes, rotate, zoom, reset, project, getView: () => ({ ...camera }),
      destroy: () => listeners.forEach(([name, f]) => canvas.removeEventListener(name, f))
    };
  }

  root.MathEvoPlot = Object.freeze({ Plot2D, Plot3D, COLORS, format });
})(typeof globalThis !== "undefined" ? globalThis : this);
