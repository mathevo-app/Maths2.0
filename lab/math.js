/* Calculs du labo visuel : fonctions pures, sans dessin ; testées par tests/lab.test.cjs. */
(function (root) {
  "use strict";
  const EPS = 1e-9;

  /* ---------- Formules saisies par l'étudiant : analyse sans eval ---------- */
  const FUNCTIONS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log, sqrt: Math.sqrt, abs: Math.abs, arctan: Math.atan };
  const CONSTANTS = { pi: Math.PI, e: Math.E };

  function compile(source, variables = ["x"]) {
    const text = String(source || "").replace(/,/g, ".").replace(/π/g, "pi").replace(/−/g, "-").replace(/²/g, "^2").replace(/³/g, "^3");
    if (!text.trim()) throw new Error("Formule vide.");
    if (text.length > 120) throw new Error("Formule trop longue.");
    const tokens = [];
    const pattern = /\s*(?:(\d+(?:\.\d+)?|\.\d+)|([A-Za-z]+)|([-+*/^()]))/y;
    let position = 0;
    while (position < text.trimEnd().length) {
      pattern.lastIndex = position;
      const m = pattern.exec(text);
      if (!m) throw new Error("Caractère non reconnu : « " + text.slice(position).trim()[0] + " ».");
      position = pattern.lastIndex;
      if (m[1]) tokens.push({ type: "number", value: Number(m[1]) });
      else if (m[2]) {
        let word = m[2];
        // « ax » signifie a·x : on découpe les suites de lettres en noms connus.
        const names = [...Object.keys(FUNCTIONS), ...Object.keys(CONSTANTS), ...variables].sort((a, b) => b.length - a.length);
        while (word) {
          const name = names.find(n => word.startsWith(n));
          if (!name) throw new Error("Nom inconnu : « " + word + " ».");
          tokens.push({ type: "name", value: name });
          word = word.slice(name.length);
        }
      } else tokens.push({ type: m[3] });
    }
    let index = 0;
    const peek = () => tokens[index];
    const take = type => peek() && peek().type === type ? tokens[index++] : null;
    const startsValue = t => !!t && (t.type === "number" || t.type === "name" || t.type === "(");
    function sum() {
      let left = product();
      for (;;) {
        if (take("+")) { const a = left, b = product(); left = s => a(s) + b(s); }
        else if (take("-")) { const a = left, b = product(); left = s => a(s) - b(s); }
        else return left;
      }
    }
    function product() {
      let left = unary();
      for (;;) {
        if (take("*")) { const a = left, b = unary(); left = s => a(s) * b(s); }
        else if (take("/")) { const a = left, b = unary(); left = s => a(s) / b(s); }
        else if (startsValue(peek())) { const a = left, b = power(); left = s => a(s) * b(s); }
        else return left;
      }
    }
    function unary() {
      if (take("-")) { const a = unary(); return s => -a(s); }
      if (take("+")) return unary();
      return power();
    }
    function power() {
      const base = atom();
      if (take("^")) { const exponent = unary(); return s => Math.pow(base(s), exponent(s)); }
      return base;
    }
    function atom() {
      const token = tokens[index++];
      if (!token) throw new Error("Formule incomplète.");
      if (token.type === "number") return () => token.value;
      if (token.type === "(") {
        const inner = sum();
        if (!take(")")) throw new Error("Parenthèse non fermée.");
        return inner;
      }
      if (token.type === "name") {
        const name = token.value;
        if (name in FUNCTIONS) {
          if (!peek() || peek().type !== "(") throw new Error("Écris " + name + "(…) avec des parenthèses.");
          const argument = atom();
          return s => FUNCTIONS[name](argument(s));
        }
        if (name in CONSTANTS) return () => CONSTANTS[name];
        return s => s[name];
      }
      throw new Error("Symbole inattendu : « " + token.type + " ».");
    }
    const result = sum();
    if (index < tokens.length) throw new Error("Formule mal formée.");
    return result;
  }

  /* ---------- Analyse ---------- */
  const factorial = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };

  function riemann(f, a, b, n, method) {
    const h = (b - a) / n;
    let total = 0;
    for (let i = 0; i < n; i++) {
      const left = a + i * h;
      if (method === "left") total += f(left);
      else if (method === "right") total += f(left + h);
      else if (method === "trapezoid") total += (f(left) + f(left + h)) / 2;
      else total += f(left + h / 2);
    }
    return total * h;
  }

  const SEQUENCES = {
    inverse: { label: "1 + 1/n", tex: "u_n=1+\\frac1n", u: n => 1 + 1 / n, limit: 1 },
    alternate: { label: "(−1)ⁿ / n", tex: "u_n=\\frac{(-1)^n}{n}", u: n => (n % 2 ? -1 : 1) / n, limit: 0 },
    geometric: { label: "0,9ⁿ", tex: "u_n=0{,}9^n", u: n => Math.pow(0.9, n), limit: 0 },
    euler: { label: "(1 + 1/n)ⁿ", tex: "u_n=\\left(1+\\frac1n\\right)^n", u: n => Math.pow(1 + 1 / n, n), limit: Math.E },
    oscillate: { label: "(−1)ⁿ (divergente)", tex: "u_n=(-1)^n", u: n => (n % 2 ? -1 : 1), limit: null },
    root: { label: "√n (tend vers +∞)", tex: "u_n=\\sqrt n", u: n => Math.sqrt(n), limit: null }
  };

  /* Plus petit rang N tel que |u_n − l| < ε pour tout n ≥ N. Pour les suites convergentes proposées,
     |u_n − l| décroît : le premier indice qui convient est donc le bon. */
  function minimalRank(sequence, epsilon, maximum = 100000) {
    if (sequence.limit === null) return null;
    for (let n = 1; n <= maximum; n++) if (Math.abs(sequence.u(n) - sequence.limit) < epsilon) return n;
    return null;
  }

  /* Étude ε-δ avec des bornes supérieures exactes pour chaque fonction proposée. */
  const LIMIT_CASES = {
    square: { a: 1, L: 1, value: true, tex: "f(x)=x^2", f: x => x * x, sup: d => 2 * d + d * d },
    jump: { a: 1, L: 1, value: true, tex: "f(x)=x^2\\ (x\\le1),\\ x^2+1\\ (x>1)", f: x => x > 1 ? x * x + 1 : x * x, sup: d => (1 + d) * (1 + d) },
    sinc: { a: 0, L: 1, value: false, tex: "f(x)=\\frac{\\sin x}{x}\\ (x\\ne0)", f: x => x === 0 ? NaN : Math.sin(x) / x, sup: d => 1 - Math.sin(d) / d },
    wild: { a: 0, L: 0, value: false, tex: "f(x)=\\sin(1/x)\\ (x\\ne0)", f: x => x === 0 ? NaN : Math.sin(1 / x), sup: () => 1 }
  };
  // sup désigne la borne supérieure de |f(x) − L| sur le voisinage ouvert ; elle n'est pas atteinte, sauf pour sin(1/x).
  function epsilonDelta(key, delta, epsilon) {
    const c = LIMIT_CASES[key], sup = c.sup(delta);
    const works = key === "wild" ? epsilon > 1 : sup <= epsilon + 1e-12;
    let counterexample = null;
    if (!works) {
      if (key === "wild") { const k = Math.ceil((1 / delta / Math.PI - 0.5) / 2) + 1; counterexample = 1 / (Math.PI / 2 + 2 * Math.PI * k); }
      else {
        for (let i = 1; i <= 4000 && counterexample === null; i++) {
          const offset = delta * (1 - i / 4001);
          for (const x of [c.a + offset, c.a - offset]) if (x !== c.a && Math.abs(c.f(x) - c.L) >= epsilon) { counterexample = x; break; }
        }
      }
    }
    return { sup, works, counterexample };
  }

  const CURVES = {
    square: { tex: "x^2", f: x => x * x, d: x => 2 * x, F: x => x * x * x / 3 },
    cubic: { tex: "x^3-3x", f: x => x * x * x - 3 * x, d: x => 3 * x * x - 3, F: x => x ** 4 / 4 - 3 * x * x / 2 },
    sine: { tex: "\\sin x", f: Math.sin, d: Math.cos, F: x => -Math.cos(x) },
    exp: { tex: "e^x", f: Math.exp, d: Math.exp, F: Math.exp },
    absolute: { tex: "|x|", f: Math.abs, d: x => x === 0 ? NaN : Math.sign(x), F: x => x * Math.abs(x) / 2 }
  };

  const TAYLOR = {
    exp: { tex: "e^x", f: Math.exp, coefficient: k => 1 / factorial(k), radius: Infinity },
    sin: { tex: "\\sin x", f: Math.sin, coefficient: k => k % 2 ? (k % 4 === 1 ? 1 : -1) / factorial(k) : 0, radius: Infinity },
    cos: { tex: "\\cos x", f: Math.cos, coefficient: k => k % 2 ? 0 : (k % 4 === 0 ? 1 : -1) / factorial(k), radius: Infinity },
    log: { tex: "\\ln(1+x)", f: x => x > -1 ? Math.log(1 + x) : NaN, coefficient: k => k ? (k % 2 ? 1 : -1) / k : 0, radius: 1 },
    inverse: { tex: "\\frac{1}{1-x}", f: x => x === 1 ? NaN : 1 / (1 - x), coefficient: () => 1, radius: 1 }
  };
  const taylorValue = (key, order, x) => { let sum = 0, p = 1; for (let k = 0; k <= order; k++) { sum += TAYLOR[key].coefficient(k) * p; p *= x; } return sum; };

  const SERIES = {
    geometric: { first: 0, term: (n, p) => Math.pow(p, n), sum: p => Math.abs(p) < 1 ? 1 / (1 - p) : null, converges: p => Math.abs(p) < 1 },
    riemann: { first: 1, term: (n, p) => Math.pow(n, -p), sum: p => Math.abs(p - 2) < EPS ? Math.PI ** 2 / 6 : null, converges: p => p > 1 + EPS },
    alternating: { first: 1, term: n => (n % 2 ? 1 : -1) / n, sum: () => Math.LN2, converges: () => true }
  };
  function partialSums(key, parameter, count) {
    const s = SERIES[key], out = [];
    let total = 0;
    for (let i = 0; i < count; i++) { const n = s.first + i, term = s.term(n, parameter); total += term; out.push({ n, term, sum: total }); }
    return out;
  }

  const fourierSquare = (count, x) => { let s = 0; for (let k = 0; k < count; k++) s += Math.sin((2 * k + 1) * x) / (2 * k + 1); return 4 / Math.PI * s; };

  // Antécédents de y sur [a,b] : changements de signe puis dichotomie ; les sauts ne sont pas des racines.
  function antecedents(f, y, a, b, steps = 2000) {
    const roots = [], g = x => f(x) - y;
    const keep = x => { if (!roots.some(r => Math.abs(r - x) < (b - a) / steps * 2)) roots.push(x); };
    for (let i = 0; i < steps; i++) {
      let left = a + (b - a) * i / steps, right = a + (b - a) * (i + 1) / steps;
      let gl = g(left); const gr = g(right);
      if (!Number.isFinite(gl) || !Number.isFinite(gr)) continue;
      if (Math.abs(gl) < 1e-10) keep(left);
      else if (gl * gr < 0) {
        for (let k = 0; k < 50; k++) { const mid = (left + right) / 2, gm = g(mid); if (gl * gm <= 0) right = mid; else { left = mid; gl = gm; } }
        if (Math.abs(g((left + right) / 2)) < 1e-5) keep((left + right) / 2);
      }
    }
    if (Math.abs(g(b)) < 1e-10) keep(b);
    return roots;
  }

  /* ---------- Plusieurs variables ---------- */
  const SURFACES = {
    bowl: { label: "Paraboloïde", tex: "f(x,y)=\\frac{x^2+y^2}{3}", f: (x, y) => (x * x + y * y) / 3, grad: (x, y) => [2 * x / 3, 2 * y / 3] },
    saddle: { label: "Selle", tex: "f(x,y)=\\frac{x^2-y^2}{3}", f: (x, y) => (x * x - y * y) / 3, grad: (x, y) => [2 * x / 3, -2 * y / 3] },
    wave: { label: "Surface ondulée", tex: "f(x,y)=\\sin x\\cos y", f: (x, y) => Math.sin(x) * Math.cos(y), grad: (x, y) => [Math.cos(x) * Math.cos(y), -Math.sin(x) * Math.sin(y)] },
    gauss: { label: "Gaussienne", tex: "f(x,y)=2e^{-(x^2+y^2)/2}", f: (x, y) => 2 * Math.exp(-(x * x + y * y) / 2), grad: (x, y) => { const v = 2 * Math.exp(-(x * x + y * y) / 2); return [-x * v, -y * v]; } }
  };

  // Carrés marchants : segments approchant la ligne de niveau f = level.
  function contour(f, level, bounds, n) {
    const [x0, x1, y0, y1] = bounds, dx = (x1 - x0) / n, dy = (y1 - y0) / n, segments = [];
    const values = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => f(x0 + i * dx, y0 + j * dy) - level));
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const points = [];
      for (let k = 0; k < 4; k++) {
        const [a, b] = corners[k], [c, d] = corners[(k + 1) % 4], u = values[a][b], v = values[c][d];
        if ((u < 0) !== (v < 0)) { const t = u / (u - v); points.push([x0 + (a + (c - a) * t) * dx, y0 + (b + (d - b) * t) * dy]); }
      }
      if (points.length >= 2) segments.push([points[0], points[1]]);
      if (points.length === 4) segments.push([points[2], points[3]]);
    }
    return segments;
  }

  function rungeKutta(f, x, y, target, steps) {
    const h = (target - x) / steps, path = [[x, y]];
    for (let i = 0; i < steps; i++) {
      const k1 = f(x, y), k2 = f(x + h / 2, y + h * k1 / 2), k3 = f(x + h / 2, y + h * k2 / 2), k4 = f(x + h, y + h * k3);
      y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x += h;
      if (!Number.isFinite(y) || Math.abs(y) > 1e4) break;
      path.push([x, y]);
    }
    return path;
  }

  /* ---------- Algèbre en dimension 2. Une matrice est [a, b, c, d] = lignes (a b) puis (c d). ---------- */
  const apply = (m, v) => [m[0] * v[0] + m[1] * v[1], m[2] * v[0] + m[3] * v[1]];
  const multiply = (m, n) => [m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3], m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3]];
  const det = m => m[0] * m[3] - m[1] * m[2];
  const trace = m => m[0] + m[3];
  const scaleOf = m => Math.max(1, ...m.map(Math.abs));
  const inverse = m => { const d = det(m); return Math.abs(d) < EPS * scaleOf(m) ** 2 ? null : [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d]; };
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
  const norm = u => Math.hypot(u[0], u[1]);
  const unit = u => { const n = norm(u); return n < EPS ? [0, 0] : [u[0] / n, u[1] / n]; };

  function rank(m) {
    if (m.every(x => Math.abs(x) < EPS)) return 0;
    return Math.abs(det(m)) < 1e-9 * scaleOf(m) ** 2 ? 1 : 2;
  }
  function kernelImage(m) {
    const r = rank(m);
    if (r === 2) return { rank: 2, kernel: [], image: [[m[0], m[2]], [m[1], m[3]]] };
    if (r === 0) return { rank: 0, kernel: [[1, 0], [0, 1]], image: [] };
    const row = Math.hypot(m[0], m[1]) > EPS ? [m[0], m[1]] : [m[2], m[3]];
    const column = Math.hypot(m[0], m[2]) > EPS ? [m[0], m[2]] : [m[1], m[3]];
    return { rank: 1, kernel: [[-row[1], row[0]]], image: [column] };
  }

  /* Valeurs et vecteurs propres réels, avec les cas particuliers séparés. */
  function eigen(m) {
    const [a, b, c, d] = m, t = a + d, D = det(m);
    let disc = t * t - 4 * D;
    if (Math.abs(disc) < 1e-9 * scaleOf(m) ** 2) disc = 0;
    if (disc < 0) return { kind: "complex", real: t / 2, imaginary: Math.sqrt(-disc) / 2, values: [], vectors: [], diagonalizableOverR: false };
    const vectorFor = value => {
      if (Math.abs(b) > EPS) return [b, value - a];
      if (Math.abs(c) > EPS) return [value - d, c];
      return Math.abs(value - a) <= Math.abs(value - d) ? [1, 0] : [0, 1];
    };
    if (disc === 0) {
      const value = t / 2;
      if (Math.abs(b) < EPS && Math.abs(c) < EPS) return { kind: "scalar", values: [value, value], vectors: [[1, 0], [0, 1]], diagonalizableOverR: true };
      return { kind: "defective", values: [value, value], vectors: [vectorFor(value)], diagonalizableOverR: false };
    }
    const values = [(t + Math.sqrt(disc)) / 2, (t - Math.sqrt(disc)) / 2];
    return { kind: "distinct", values, vectors: values.map(vectorFor), diagonalizableOverR: true };
  }

  function diagonalize(m) {
    const e = eigen(m);
    if (!e.diagonalizableOverR) return null;
    const [u, v] = e.vectors, P = [u[0], v[0], u[1], v[1]];
    return { P, D: [e.values[0], 0, 0, e.values[1]], inverse: inverse(P) };
  }
  function matrixPower(m, k) { let result = [1, 0, 0, 1]; for (let i = 0; i < k; i++) result = multiply(result, m); return result; }

  function project(v, u) {
    const length = dot(u, u);
    if (length < EPS) return null;
    const coefficient = dot(v, u) / length;
    return { coefficient, vector: [coefficient * u[0], coefficient * u[1]] };
  }
  function gramSchmidt(v1, v2) {
    if (norm(v1) < 1e-8) return { independent: false, reason: "v₁ est nul." };
    const e1 = unit(v1), p = project(v2, v1), w2 = [v2[0] - p.vector[0], v2[1] - p.vector[1]];
    if (norm(w2) < 1e-6 * Math.max(1, norm(v2))) return { independent: false, reason: "v₂ est colinéaire à v₁ : le reste est nul.", e1, projection: p.vector, w2 };
    return { independent: true, e1, projection: p.vector, coefficient: p.coefficient, w2, e2: unit(w2) };
  }

  // Graduations « rondes » : pas de la forme 1, 2 ou 5 × 10^k.
  function niceStep(range, target) {
    const raw = range / Math.max(1, target), power = Math.pow(10, Math.floor(Math.log10(raw))), ratio = raw / power;
    return (ratio < 1.5 ? 1 : ratio < 3.5 ? 2 : ratio < 7.5 ? 5 : 10) * power;
  }

  /* ---------- Collège, lycée, probabilités ---------- */
  const moyenne = v => v.reduce((a, b) => a + b, 0) / v.length;
  const mediane = v => { const t = [...v].sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };
  const pgcd = (a, b) => b ? pgcd(b, a % b) : Math.abs(a);

  // Hasard reproductible : une même série redonne toujours les mêmes tirages.
  function hasard(graine) {
    let a = Math.imul(graine + 1, 2654435761) >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const EPREUVES = {
    de: { issues: [1, 2, 3, 4, 5, 6], p: Array(6).fill(1 / 6), tire: r => Math.floor(6 * r()) },
    somme: { issues: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], p: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map(k => k / 36), tire: r => Math.floor(6 * r()) + Math.floor(6 * r()) },
    piece: { issues: ["pile", "face"], p: [.5, .5], tire: r => r() < .5 ? 0 : 1 }
  };
  function frequences(cle, n, graine) {
    const e = EPREUVES[cle], r = hasard(graine), vus = e.issues.map(() => 0);
    for (let k = 0; k < n; k++) vus[e.tire(r)]++;
    return vus.map(v => v / n);
  }

  /* Algorithme d'Euclide en images : dans un rectangle a × b, on pose les plus grands carrés possibles, puis on recommence
     dans ce qui reste. Carrés [x, y, côté, étape], divisions [dividende, diviseur, quotient, reste]. */
  function euclide(a, b) {
    const carres = [], divisions = []; let x = 0, y = 0, l = a, h = b;
    while (l > 0 && h > 0) {
      const large = l >= h, petit = Math.min(l, h), grand = Math.max(l, h), q = Math.floor(grand / petit);
      for (let k = 0; k < q; k++) { carres.push([x, y, petit, divisions.length]); if (large) x += petit; else y += petit; }
      divisions.push([grand, petit, q, grand - q * petit]);
      if (large) l -= q * petit; else h -= q * petit;
    }
    return { carres, divisions, pgcd: divisions[divisions.length - 1][1] };
  }

  /* Solutions de f(x) ≤ k (« le ») ou f(x) ≥ k (« ge ») : intervalles [gauche, droite, gauche fermée, droite fermée]. */
  const REFERENCES = {
    carre: { f: x => x * x, tex: "x^2", domaine: [-Infinity, Infinity] }, inverse: { f: x => 1 / x, tex: "\\dfrac1x", domaine: [-Infinity, Infinity] },
    racine: { f: x => Math.sqrt(x), tex: "\\sqrt x", domaine: [0, Infinity] }, cube: { f: x => x * x * x, tex: "x^3", domaine: [-Infinity, Infinity] },
    absolue: { f: x => Math.abs(x), tex: "|x|", domaine: [-Infinity, Infinity] }
  };
  function inequation(cle, sens, k) {
    const I = Infinity, le = sens === "le", tout = [[-I, I, false, false]];
    if (cle === "carre" || cle === "absolue") {
      const r = cle === "carre" ? Math.sqrt(k) : k;
      if (le) return k < 0 ? [] : [[-r || 0, r, true, true]];
      return k <= 0 ? tout : [[-I, -r, false, true], [r, I, true, false]];
    }
    if (cle === "racine") return le ? (k < 0 ? [] : [[0, k * k, true, true]]) : [[k <= 0 ? 0 : k * k, I, true, false]];
    if (cle === "cube") return le ? [[-I, Math.cbrt(k), false, true]] : [[Math.cbrt(k), I, true, false]];
    if (k === 0) return le ? [[-I, 0, false, false]] : [[0, I, false, false]];
    if (le) return k > 0 ? [[-I, 0, false, false], [1 / k, I, true, false]] : [[1 / k, 0, true, false]];
    return k > 0 ? [[0, 1 / k, false, true]] : [[-I, 1 / k, false, true], [0, I, false, false]];
  }

  // Points de l'escalier d'une suite uₙ₊₁ = f(uₙ).
  function recurrence(f, u0, n) { const u = [u0]; for (let k = 0; k < n; k++) u.push(f(u[k])); return u; }

  // Test de dépistage : p = part de malades, se = sensibilité, sp = spécificité.
  function depistage(p, se, sp) {
    const vp = p * se, fn = p * (1 - se), fp = (1 - p) * (1 - sp), vn = (1 - p) * sp, positif = vp + fp;
    return { vp, fn, fp, vn, positif, valeur: positif > 0 ? vp / positif : null };
  }

  const coefficient = (n, k) => { if (k < 0 || k > n) return 0; let c = 1; for (let i = 1; i <= Math.min(k, n - k); i++) c = Math.round(c * (n - Math.min(k, n - k) + i) / i); return c; };
  function binomiale(n, p, k) {
    if (k < 0 || k > n) return 0;
    if (p <= 0 || p >= 1) return k === (p <= 0 ? 0 : n) ? 1 : 0;
    let l = k * Math.log(p) + (n - k) * Math.log(1 - p); for (let i = 1; i <= k; i++) l += Math.log((n - k + i) / i);
    return Math.exp(l);
  }
  function poisson(lambda, k) { let l = -lambda + k * Math.log(lambda); for (let i = 2; i <= k; i++) l -= Math.log(i); return Math.exp(l); }
  const gauss = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  // Fonction de répartition de la loi normale centrée réduite, par la méthode de Simpson.
  function repartition(x) { const b = clampNumber(x, -8, 8), n = 200, h = b / n; let s = gauss(0) + gauss(b); for (let i = 1; i < n; i++) s += gauss(i * h) * (i % 2 ? 4 : 2); return 0.5 + s * h / 3; }
  const clampNumber = (v, a, b) => Math.max(a, Math.min(b, v));

  // Graphes : puissances de la matrice d'adjacence et liste des chaînes d'une longueur donnée.
  function puissanceMatrice(m, n) {
    const produit = (a, b) => a.map(l => b[0].map((_, j) => l.reduce((s, x, k) => s + x * b[k][j], 0)));
    let r = m.map((l, i) => l.map((_, j) => i === j ? 1 : 0)); for (let k = 0; k < n; k++) r = produit(r, m); return r;
  }
  function chaines(m, depart, arrivee, n) {
    let liste = [[depart]]; for (let k = 0; k < n; k++) liste = liste.flatMap(c => m[c[c.length - 1]].flatMap((x, j) => x ? [[...c, j]] : []));
    return liste.filter(c => c[c.length - 1] === arrivee);
  }

  const norme = (v, p) => p === Infinity ? Math.max(Math.abs(v[0]), Math.abs(v[1])) : Math.pow(Math.pow(Math.abs(v[0]), p) + Math.pow(Math.abs(v[1]), p), 1 / p);
  // Aire sous x ↦ 1/x^α entre 1 et A.
  const aireRiemann = (alpha, A) => Math.abs(alpha - 1) < EPS ? Math.log(A) : (Math.pow(A, 1 - alpha) - 1) / (1 - alpha);
  // Tracé de la tortue : n fois « avancer, tourner » ; la figure se referme quand les angles tournés font un nombre entier de tours.
  function tortue(n, pas, angle) {
    const points = [[0, 0]]; let cap = 0;
    for (let k = 0; k < n; k++) { const [x, y] = points[k], t = cap * Math.PI / 180; points.push([x + pas * Math.cos(t), y + pas * Math.sin(t)]); cap += angle; }
    return { points, cap, ferme: angle % 360 !== 0 && n * angle % 360 === 0 };
  }

  const api = Object.freeze({
    moyenne, mediane, pgcd, EPREUVES, frequences, euclide, REFERENCES, inequation, recurrence, depistage, coefficient, binomiale, poisson, gauss, repartition, puissanceMatrice, chaines, norme, aireRiemann, tortue,
    compile, factorial, riemann, SEQUENCES, minimalRank, LIMIT_CASES, epsilonDelta, CURVES, TAYLOR, taylorValue, SERIES, partialSums, fourierSquare, antecedents,
    SURFACES, contour, rungeKutta, apply, multiply, det, trace, inverse, dot, norm, unit, rank, kernelImage, eigen, diagonalize, matrixPower, project, gramSchmidt, niceStep
  });
  root.MathEvoLabMath = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
