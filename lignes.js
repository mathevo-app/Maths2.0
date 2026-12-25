/* Une formule trop large pour son cadre (téléphone, colonne étroite) passe à la ligne devant un signe, comme sur une copie.
   Fonctions pures, vérifiées par tests/lignes.test.cjs ; la mesure et le remplacement se font dans math-render.js (« ajuste »).
   « coupe » sert aux formules dans le texte : elle rend les morceaux du premier genre de coupure possible, du plus naturel au
   moins naturel. « empile » sert aux formules centrées : une ligne par étape, signes alignés. */
(function (root) {
"use strict";
const JETON = /\\(?:[A-Za-z]+|[\s\S])|[\s\S]/y;
const LOGIQUE = new Set(["\\iff", "\\implies", "\\Leftrightarrow", "\\Rightarrow", "\\Longrightarrow", "\\Longleftrightarrow", "\\Leftarrow"]);
const RELATION = new Set(["=", "<", ">", "\\approx", "\\simeq", "\\sim", "\\equiv", "\\neq", "\\ne", "\\leqslant", "\\geqslant", "\\leq", "\\geq", "\\le", "\\ge", "\\to", "\\longrightarrow", "\\mapsto", "\\longmapsto", "\\in", "\\notin", "\\subset", "\\cong", "\\propto"]);
const SOMME = new Set(["+", "-", "\\pm", "\\mp"]);
const ESPACE = new Set(["\\ ", "\\,", "\\;", "\\:", "~", "\\quad", "\\qquad"]);
const OUVRANT = new Set(["(", "[", "{", ",", ";", ":", "^", "_", "&", "|", "\\{", "\\times", "\\cdot", "\\div", "\\not", "\\lvert", "\\langle"]);

function jetons(tex) {
  const out = []; JETON.lastIndex = 0;
  for (let m; JETON.lastIndex < tex.length && (m = JETON.exec(tex));) out.push({ t: m[0], i: m.index });
  return out;
}

/* Coupures possibles, hors de toute accolade, parenthèse, valeur absolue ou intervalle : { i, fin, g } où g vaut 1 (équivalence,
   « ou », espace large, virgule suivie d'une espace), 2 (relation après la première), 3 (première relation) ou 4 (somme). */
function coupures(tex) {
  if (/\\tag\b|\\label\b/.test(tex)) return [];
  const js = jetons(tex), out = []; let prof = 0, relations = 0, avant = null;
  // Barres et crochets vont par deux ; en nombre impair au premier niveau, on ne peut pas s'y fier : ils sont ignorés.
  const compte = signes => { let p = 0, n = 0; js.forEach(({ t }, k) => { if (js[k - 1]?.t === "\\left" || js[k - 1]?.t === "\\right") return; if (t === "{" || t === "(" || t === "\\{" || t === "\\left" || t === "\\begin") p++; else if (t === "}" || t === ")" || t === "\\}" || t === "\\right" || t === "\\end") p = Math.max(0, p - 1); else if (!p && signes.includes(t)) n++; }); return n % 2 === 0; };
  const barres = compte(["|"]), crochets = compte(["[", "]"]); let dansBarre = false, dansCrochet = false;
  for (let k = 0; k < js.length; k++) {
    const { t, i } = js[k];
    if (/^\s$/.test(t)) continue;
    if (avant === null && t === "{" && js[k + 1]?.t === "}") { k++; avant = "{"; continue; } // « {} » en tête : le signe qui suit est déjà en début de ligne
    if (t === "\\left" || t === "\\right") { prof += t === "\\left" ? 1 : -1; k++; while (/^\s$/.test(js[k]?.t || "")) k++; avant = t === "\\left" ? "(" : ")"; continue; }
    if (t === "\\begin") prof++; else if (t === "\\end") prof--;
    else if (t === "{" || t === "(" || t === "\\{") prof++;
    else if (t === "}" || t === ")" || t === "\\}") prof = Math.max(0, prof - 1);
    // Argument facultatif : \sqrt[3]{…}, \xrightarrow[n\to+\infty]{…}.
    else if ((t === "\\sqrt" || t === "\\xrightarrow") && js[k + 1]?.t === "[") { while (js[k] && js[k].t !== "]") k++; avant = "]"; continue; }
    else if (!prof) {
      if (t === "\\\\" || t === "&") return [];
      if (t === "|" && barres) dansBarre = !dansBarre;
      else if ((t === "[" || t === "]") && crochets) dansCrochet = !dansCrochet;
      else if (!dansBarre && !dansCrochet) {
        const debut = avant === null, mot = t === "\\text" && js[k + 1]?.t === "{" && js[k + 2]?.t === " ";
        if (t === "\\quad" || t === "\\qquad") { let f = k + 1; while (ESPACE.has(js[f]?.t) || /^\s$/.test(js[f]?.t || "")) f++; if (!debut && js[f]) { out.push({ i, fin: js[f].i, g: 1, espace: true }); relations = 0; avant = null; } k = f - 1; continue; }
        if (mot) { if (!debut) { out.push({ i, fin: i, g: 1, mot: true }); } relations = 0; }
        else if (t === "," && ESPACE.has(js[k + 1]?.t)) { let f = k + 1; while (ESPACE.has(js[f]?.t) || /^\s$/.test(js[f]?.t || "")) f++; if (js[f]) { out.push({ i: i + 1, fin: js[f].i, g: 1, espace: true }); relations = 0; avant = null; k = f - 1; continue; } }
        else if (LOGIQUE.has(t)) { if (!debut) out.push({ i, fin: i, g: 1, logique: true }); relations = 0; }
        else if (RELATION.has(t)) { if (avant !== "\\not" && !RELATION.has(avant)) { relations++; if (!debut) out.push({ i, fin: i, g: relations > 1 ? 2 : 3 }); } }
        else if (SOMME.has(t) && !debut && !OUVRANT.has(avant) && !RELATION.has(avant) && !LOGIQUE.has(avant) && !SOMME.has(avant)) out.push({ i, fin: i, g: 4 });
      }
    }
    avant = t;
  }
  return out;
}

const STYLE = /^\s*\\displaystyle(?![A-Za-z])\s*/;
const net = morceau => morceau.trim().replace(/^\\text\{\s+/, "\\text{");
function tranche(tex, points) {
  const out = []; let debut = 0;
  points.forEach(p => { out.push(tex.slice(debut, p.i)); debut = p.fin; });
  out.push(tex.slice(debut));
  return out.map(net);
}

function coupe(source) {
  const style = STYLE.exec(source)?.[0] || "", tex = source.slice(style.length), points = coupures(tex);
  for (const g of [1, 2, 3, 4]) {
    const choix = points.filter(p => p.g === g);
    if (choix.length) return tranche(tex, choix).filter(Boolean).map(x => (style ? "\\displaystyle " : "") + (SOMME.has(x[0]) ? "{}" : "") + x);
  }
  return null;
}

/* Niveau 1 à 4 : toutes les coupures de genre inférieur ou égal. Rend null si ce niveau n'apporte rien de plus que le précédent. */
function empile(source, niveau) {
  const tex = source.replace(STYLE, ""), points = coupures(tex), choix = points.filter(p => p.g <= niveau);
  if (!choix.length || choix.length === points.filter(p => p.g < niveau).length) return null;
  const morceaux = tranche(tex, choix), logique = choix.some(p => p.logique);
  const lignes = morceaux.map((x, k) => {
    const p = choix[k - 1];
    if (p?.logique) { const m = /^\\[A-Za-z]+/.exec(x)[0]; return m + "\\ &" + x.slice(m.length); }
    if (p && p.g >= 4) return "&\\quad" + (SOMME.has(x[0]) ? "{}" : " ") + x;
    if (p && p.g >= 2) return (logique ? "&\\quad{}" : "&") + x;
    if (logique) return "&" + x;
    const signe = coupures(x).find(c => c.g === 3);
    return signe ? x.slice(0, signe.i) + "&" + x.slice(signe.i) : "&" + x;
  });
  return "\\begin{aligned}" + lignes.join("\\\\[3pt]") + "\\end{aligned}";
}

const api = { coupures, coupe, empile };
root.MathEvoLignes = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
