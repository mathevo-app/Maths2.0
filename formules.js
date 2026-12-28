/* Repère les mathématiques écrites en texte ordinaire (« f(x) ≤ 2 », « la suite uₙ », « pour n ≥ N ») et les met en LaTeX.
   Difficulté : distinguer les variables des mots français d'une lettre (« il y a », « l'aire », « a pour limite ») et des
   unités (« 2 h », « 30 m »). Fonction pure, vérifiée par tests/formules.test.cjs. */
(function (root) {
"use strict";
const SYMBOLES = { "<=": "\\leqslant ", ">=": "\\geqslant ", "ℝ": "\\mathbb{R}", "ℕ": "\\mathbb{N}", "ℤ": "\\mathbb{Z}", "ℚ": "\\mathbb{Q}", "ℂ": "\\mathbb{C}", "ℙ": "\\mathbb{P}", "𝔼": "\\mathbb{E}", "𝕂": "\\mathbb{K}", "∈": "\\in ", "∉": "\\notin ", "∋": "\\ni ", "∀": "\\forall ", "∃": "\\exists ", "⇒": "\\Rightarrow ", "⟹": "\\Rightarrow ", "⇔": "\\Leftrightarrow ", "⟺": "\\Leftrightarrow ", "⇐": "\\Leftarrow ", "→": "\\to ", "⟶": "\\to ", "↦": "\\mapsto ", "⟼": "\\mapsto ", "↪": "\\hookrightarrow ", "≤": "\\leqslant ", "≥": "\\geqslant ", "⩽": "\\leqslant ", "⩾": "\\geqslant ", "≠": "\\neq ", "≈": "\\approx ", "≃": "\\simeq ", "≡": "\\equiv ", "≅": "\\cong ", "∼": "\\sim ", "≪": "\\ll ", "≫": "\\gg ", "∝": "\\propto ", "∞": "\\infty ", "∑": "\\sum ", "Σ": "\\sum ", "∏": "\\prod ", "∫": "\\int ", "∬": "\\iint ", "∂": "\\partial ", "∇": "\\nabla ", "×": "\\times ", "÷": "\\div ", "·": "\\cdot ", "⋅": "\\cdot ", "±": "\\pm ", "∓": "\\mp ", "−": "-", "⊥": "\\perp ", "∧": "\\wedge ", "∨": "\\vee ", "¬": "\\neg ", "⊗": "\\otimes ", "⊕": "\\oplus ", "∩": "\\cap ", "∪": "\\cup ", "∖": "\\setminus ", "⊂": "\\subset ", "⊄": "\\not\\subset ", "⊆": "\\subseteq ", "⊃": "\\supset ", "⊇": "\\supseteq ", "∅": "\\varnothing ", "∘": "\\circ ", "°": "^{\\circ}", "‖": "\\|", "∥": "\\parallel ", "∣": "\\mid ", "⊤": "\\top ", "…": "\\dots ", "⋯": "\\cdots ", "%": "\\%", "⟨": "\\langle ", "⟩": "\\rangle " };
const GRECQUES = { "α": "\\alpha", "β": "\\beta", "γ": "\\gamma", "δ": "\\delta", "ε": "\\varepsilon", "ζ": "\\zeta", "η": "\\eta", "θ": "\\theta", "κ": "\\kappa", "λ": "\\lambda", "μ": "\\mu", "ν": "\\nu", "ξ": "\\xi", "π": "\\pi", "ρ": "\\rho", "σ": "\\sigma", "τ": "\\tau", "φ": "\\varphi", "ϕ": "\\phi", "χ": "\\chi", "ψ": "\\psi", "ω": "\\omega", "Γ": "\\Gamma", "Δ": "\\Delta", "Θ": "\\Theta", "Λ": "\\Lambda", "Π": "\\Pi", "Φ": "\\Phi", "Ψ": "\\Psi", "Ω": "\\Omega", "ℓ": "\\ell" };
const INDICES = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₊": "+", "₋": "-", "ₐ": "a", "ₑ": "e", "ₕ": "h", "ᵢ": "i", "ⱼ": "j", "ₖ": "k", "ₗ": "l", "ₘ": "m", "ₙ": "n", "ₒ": "o", "ₚ": "p", "ᵣ": "r", "ₛ": "s", "ₜ": "t", "ᵤ": "u", "ᵥ": "v", "ₓ": "x", "ᵦ": "b" };
const EXPOSANTS = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "⁼": "=", "ⁱ": "i", "ⁿ": "n", "ᵃ": "a", "ᵇ": "b", "ᶜ": "c", "ᵈ": "d", "ᵉ": "e", "ʰ": "h", "ʲ": "j", "ᵏ": "k", "ˡ": "l", "ᵐ": "m", "ᵒ": "o", "ᵖ": "p", "ʳ": "r", "ˢ": "s", "ᵗ": "t", "ᵘ": "u", "ᵛ": "v", "ʷ": "w", "ˣ": "x", "ʸ": "y", "ᶻ": "z", "ᵀ": "T", "ᴺ": "N", "ᶿ": "\\theta ", "ᵅ": "\\alpha ", "ᵝ": "\\beta " };
const classe = o => Object.keys(o).join("").replace(/[\]\\^-]/g, "\\$&");
const op = n => "\\operatorname{" + n + "}";
// Fonctions suivies d'un argument avec ou sans parenthèses ; « stricte » : parenthèse obligatoire (« min » peut être une minute).
const FONCTIONS = { sin: "\\sin", cos: "\\cos", tan: "\\tan", ln: "\\ln", log: "\\log", exp: "\\exp", det: "\\det", dim: "\\dim", ker: "\\ker", Ker: "\\ker", arg: "\\arg", arctan: "\\arctan", arcsin: "\\arcsin", arccos: "\\arccos", rg: op("rg"), Im: op("Im"), Re: op("Re"), lim: "\\lim" };
const STRICTES = { max: "\\max", min: "\\min", sup: "\\sup", inf: "\\inf", ch: op("ch"), sh: op("sh"), th: op("th"), Vect: op("Vect"), tr: op("tr"), Card: op("Card"), card: op("card"), Cov: op("Cov"), Var: op("Var"), PGCD: op("PGCD"), pgcd: op("pgcd"), PPCM: op("PPCM"), proj: op("proj"), Mat: op("Mat"), GL: op("GL"), Sp: op("Sp"), id: "\\mathrm{id}" };
const L = "A-Za-z" + classe(GRECQUES), MOT = "A-Za-zÀ-ÖØ-öø-ÿœŒæÆ";
const SUP = "[" + classe(EXPOSANTS) + "]+", SUB = "[" + classe(INDICES) + "]+";
const PAREN = "\\((?:[^()]|\\([^()]*\\))*\\)"; // un niveau de parenthèses imbriquées
const DECOR = "(?:\u0304|['′″]+|" + SUB + "|" + SUP + "|_(?:\\{[^{}]*\\}|\\d+|[" + L + "])|\\^(?:\\{[^{}]*\\}|" + PAREN + "|[-−]?\\d+|[" + L + "]))*";
const MOTIF = new RegExp([
  "(?<gras>\\*\\*)", "(?<saut>\\n\\s*)", "(?<espace>\\s+)",
  "(?<elision>(?:[cdjlmnstCDJLMNST]|[Qq]u|[Ll]orsqu|[Pp]uisqu|[Jj]usqu|[Qq]uelqu|[Pp]resqu)['’](?=[" + MOT + "]))",
  "(?<compose>[eE]-(?:mail|learning)s?|T-shirts?)",
  "(?<serie>[Yy] a-t-il|a-t-(?:il|elle|on)|(?:[Ii]l|qu’il|qu'il|s’il|s'il|n’|n') ?y (?:a|en a|avait|aura)(?![" + MOT + "]))",
  "(?<matrice>\\[\\[[^\\[\\]\\n]*\\](?:\\s*[,;]\\s*\\[[^\\[\\]\\n]*\\])+\\]|\\(\\([^()\\n]*\\)(?:\\s*[,;]\\s*\\([^()\\n]*\\))+\\))",
  "(?<etiquette>ε[-‑–][Nδ])",
  "(?<unite>°\\s?[CF](?![" + MOT + "])|(?:€|km|cm|mm|m|g|kg|mg|L|J|kWh|kW|W|N|mol)\\s?/\\s?(?:km|cm|kg|mol|min|h|s|L|m|K)[²³]?(?![" + MOT + "(+*/^=])|(?:km|cm|mm|dm|hm|dam)[²³]|(?<=\\d\\s)(?:[cmd]?L|kg|mg|min|[ckmd]m|h)(?=\\s*=\\s*\\d))",
  "(?<mot>[" + MOT + "]{2,}\\d*(?:[-‑'’][" + MOT + "]+)*|[À-ÖØ-öø-ÿœŒ]|[A-Z]\\d+(?![" + classe(INDICES) + "\\d]))",
  "(?<nombre>\\d+(?:[   ]\\d{3})*(?:[.,]\\d+)?)",
  "(?<lettre>[" + L + "]" + DECOR + ")",
  "(?<sup>(?:" + SUP + "|" + SUB + "|\\^(?:\\{[^{}]*\\}|" + PAREN + "|[-−]?\\d+|[" + L + "])|(?<=[)\\]|])['′″]+|_(?:\\{[^{}]*\\}|\\d+|[" + L + "])|['′″](?=[(\\s,.;:)]|$)))",
  "(?<racine>[√∛])",
  "(?<ouvre>[(\\[{⟨])", "(?<ferme>[)\\]}⟩])",
  "(?<relation><=|>=|[=<>≤≥⩽⩾≠≈≃≡≅∼≪≫∝∈∉∋⊂⊄⊆⊃⊇⇒⟹⇔⟺⇐→⟶↦⟼↪∣])",
  "(?<operateur>[-−+*/×÷·⋅±∓⊥∧∨⊗⊕∩∪∖∘])",
  "(?<signe>[∀∃∑Σ∏∫∬∂∇¬∞∅ℝℕℤℚℂℙ𝔼𝕂⊤])",
  "(?<barre>[|‖])", "(?<apres>[!%°])", "(?<points>[…⋯])",
  "(?<virgule>[,;])", "(?<autre>[^])"
].join("|"), "yu");

const MOTS_DE_DEUX = new Set("et ou de du la le un en au si ne se ce sa on il an tu me te je ni or va vu eu nu as es us ta ma ça cm mm km kg cl dl ml vs ex id do ré mi fa st nd rd th to of in is it at an as or no be we".split(" "));
function lexemes(texte) {
  const out = []; MOTIF.lastIndex = 0;
  for (let m; MOTIF.lastIndex < texte.length && (m = MOTIF.exec(texte));) {
    const t = Object.keys(m.groups).find(k => m.groups[k] !== undefined), v = m[0], dernier = out.at(-1);
    // « [0,1] », « v = (1,2) » : la virgule sépare deux nombres ; « f(0,5) », « (0,9)ⁿ » : elle est décimale.
    const couple = t === "nombre" && /^\d+,\d+$/.test(v) && /^[\])}]/.test(texte.slice(MOTIF.lastIndex)), k = /^[-−+]$/.test(dernier?.v) ? -2 : -1, o = out.at(k), q = out.at(k - 1);
    if (couple && o?.t === "ouvre" && (o.v !== "(" || !["lettre", "fonction", "nombre", "sup"].includes(q?.t) && !new RegExp("^[" + classe(EXPOSANTS) + "*/×^]").test(texte.slice(MOTIF.lastIndex + 1)))) { const [a, b] = v.split(","); out.push({ t, v: a }, { t: "virgule", v: "," }, { t, v: b }); continue; }
    // « x1 » : l'indice est collé à sa lettre.
    if (t === "nombre" && dernier?.t === "lettre" && dernier.v.length === 1 && /^\d+$/.test(v)) { dernier.v += "_{" + v + "}"; continue; }
    out.push({ t, v });
  }
  out.forEach((x, i) => { if (/^m[²³]$/.test(x.v) && out[i - 1]?.t === "espace" && out[i - 2]?.t === "nombre") x.t = "unite"; });
  // « Concours CCINP · MP » : le point médian sépare des mots, il ne multiplie rien.
  out.forEach((x, i) => { if (x.v === "·" && out[i - 1]?.t === "espace" && out[i + 1]?.t === "espace" && [out[i - 2], out[i + 2]].some(y => y?.t === "mot" && !(y.v in FONCTIONS) && !(y.v in STRICTES))) x.t = "autre"; });
  const lie = x => ["sup", "relation"].includes(x?.t) || x?.t === "operateur" && x.v !== "-";
  out.forEach((j, i) => {
    const suivant = out[i + 1], ensuite = suivant?.t === "espace" ? out[i + 2] : suivant;
    if (j.t === "mot" && (j.v in FONCTIONS) && ((suivant?.t === "ouvre" && suivant.v !== "[") || ["sup"].includes(suivant?.t) || (j.v !== "lim" && (["lettre", "signe"].includes(ensuite?.t) && (!["a", "y"].includes(ensuite.v) || lie(out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1]) || !["mot", "elision"].includes(out[out.indexOf(ensuite) + 1]?.t === "espace" ? out[out.indexOf(ensuite) + 2]?.t : out[out.indexOf(ensuite) + 1]?.t)) || ensuite?.t === "mot" && ensuite.v in FONCTIONS)) || (["sin", "cos", "ln", "exp"].includes(j.v) && ensuite?.t === "nombre"))) j.t = "fonction";
    else if (j.t === "mot" && (j.v in STRICTES) && (suivant?.v === "(" || suivant?.t === "sup" || /^(sup|inf|max|min)$/.test(j.v) && ensuite?.t === "barre")) j.t = "fonction";
    // |zw|
    else if (j.t === "mot" && /^[a-z]{2}$/.test(j.v) && out[i - 1]?.v === "|" && suivant?.v === "|") j.t = "segment";
    // ln(ab), f(xy)
    else if (j.t === "mot" && /^[a-z]{2}$/.test(j.v) && out[i - 1]?.v === "(" && suivant?.v === ")" && ["fonction", "lettre", "racine"].includes(out[i - 2]?.t)) j.t = "segment";
    // dx, dt après une intégrale ou une fonction.
    else if (j.t === "mot" && /^d[xtuyzsr]$/.test(j.v) && !(j.v === "du" && ensuite?.t === "mot") && (["ferme", "sup", "lettre", "signe", "nombre", "operateur"].includes((out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1])?.t) || suivant?.v === "/")) j.t = "segment";
    // Deux ou trois capitales collées à une opération : une longueur ou un produit (« AM/AB », « AB² », « (MN) »).
    else if (j.t === "mot" && /^[A-Z]{2,3}$/.test(j.v) && !/^(DL|TVI|TAF|IPP|PDF|QCM|CC|DS)$/.test(j.v) && (["sup", "relation"].includes(suivant?.t) || lie(out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1]) || ["relation", "operateur"].includes(ensuite?.t) && ensuite.v !== "-" || (out[i - 1]?.t === "ouvre" && suivant?.t === "ferme"))) j.t = "segment";
    // « Ce^{3x} », « 3xy », « Av = λv », « N0/2 »
    else if (j.t === "mot" && /^[A-Za-z]{2}$/.test(j.v) && suivant?.t === "sup" || j.t === "mot" && /^[a-z]{2,3}$/.test(j.v) && out[i - 1]?.t === "nombre" && !/^(cm|mm|km|kg|dm|mg|cl|ml|min|ans|er|re|nd|e|ème)$/.test(j.v)) j.t = "segment";
    else if (j.t === "mot" && /^[A-Z][a-z]$/.test(j.v) && !/^(Le|La|Un|On|Il|Si|Et|Ou|En|Au|Du|De|Ce|Se|Sa|Ne|Tu|Je|Ma|Ta|Me|Te|Va)$/.test(j.v) && (lie(ensuite) || lie(out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1]) || /^[-−]$/.test((out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1])?.v))) j.t = "segment";
    else if (j.t === "mot" && /^[A-Z]\d$/.test(j.v) && !/^[LM][123]$/.test(j.v) && (lie(ensuite) || lie(out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1]))) { j.t = "lettre"; j.v = j.v[0] + "_{" + j.v[1] + "}"; }
    else if (j.v === "au" && ensuite?.v === "+") j.t = "segment";
    // Deux minuscules collées à une opération : un produit (« ay + b », « ab² »), sauf si c'est un mot ou une unité.
    else if (j.t === "mot" && /^[a-z][a-zA-Z]$/.test(j.v) && !MOTS_DE_DEUX.has(j.v)) {
      const avant = out[i - 1]?.t === "espace" ? out[i - 2] : out[i - 1];
      if (lie(avant) || lie(ensuite) || ensuite?.t === "operateur" && suivant.t === "operateur" && out[i + 2]?.t !== "mot") j.t = "segment";
    }
  });
  return out;
}

const MATHS = new Set(["lettre", "nombre", "sup", "racine", "relation", "operateur", "signe", "barre", "apres", "points", "fonction", "segment", "espace", "etiquette", "matrice"]);
const ATOME = new Set(["lettre", "nombre", "signe", "racine", "fonction", "segment"]);
const indice = (s, table) => [...s].map(c => table[c] || c).join("");
const accolade = s => s.length === 1 || /^\\[a-z]+$/i.test(s) ? s.length === 1 ? s : "{" + s + "}" : "{" + s + "}";

// Une lettre et ses indices, exposants et primes.
function lettre(s) {
  let out = GRECQUES[s[0]] || s[0], reste = s.slice(1), m;
  if (reste && /^[A-Za-z]/.test(reste)) out += " ";
  while (reste) {
    if (reste[0] === "\u0304") { out = "\\overline{" + out.trim() + "}"; reste = reste.slice(1); continue; }
    if ((m = /^['′″]+/.exec(reste))) out += m[0].replace(/′/g, "'").replace(/″/g, "''");
    else if ((m = new RegExp("^" + SUB).exec(reste))) out += "_" + accolade(indice(m[0], INDICES));
    else if ((m = new RegExp("^" + SUP).exec(reste))) out += "^" + accolade(indice(m[0], EXPOSANTS));
    else if ((m = /^([_^])(?:\{([^{}]*)\}|\(((?:[^()]|\([^()]*\))*)\)|([\s\S]\d*))/u.exec(reste)) || (m = /^([_^])()()([-−]\d+)/.exec(reste))) out += m[1] + "{" + corps(lexemes(m[2] ?? m[3] ?? m[4])) + "}";
    else return out + reste;
    reste = reste.slice(m[0].length);
  }
  return out;
}

// « cm³ », « g/L », « °C » : en caractères droits, comme il se doit pour une unité.
const unite = v => (/^°/.test(v) ? "{}^{\\circ}\\mathrm{" + v.replace(/^°\s?/, "") + "}" : "\\mathrm{" + v.replace(/[²³]$/, "").replace(/\s/g, "").replace("€", "\\text{€}") + "}" + (/²$/.test(v) ? "^2" : /³$/.test(v) ? "^3" : ""));

/* Traduit une suite de lexèmes mathématiques. */
function corps(j) {
  let out = "";
  const groupe = i => { let n = 0; for (let k = i; k < j.length; k++) { if (j[k].t === "ouvre") n++; else if (j[k].t === "ferme" && !--n) return k; } return -1; };
  for (let i = 0; i < j.length; i++) {
    const { t, v } = j[i];
    if (t === "espace") { if (/\\[a-zA-Z]+$/.test(out)) out += " "; continue; }
    if (t === "nombre") out += v.replace(/[.,](?=\d+$)/, "{,}").replace(/[   ](?=\d)/g, "\\,");
    else if (t === "lettre") out += (/\\[a-zA-Z]+$/.test(out) ? " " : "") + lettre(v);
    else if (t === "segment") out += (/\\[a-zA-Z]+$/.test(out) ? " " : "") + (/^d[xtuyzsr]$/.test(v) ? (out && !/[/ ]$/.test(out) ? "\\," : "") + "\\mathrm{d}" + v[1] : v === "Id" ? "\\mathrm{Id}" : v);
    else if (t === "etiquette") out += "\\varepsilon\\text{-}" + (v[2] === "δ" ? "\\delta" : v[2]);
    else if (t === "intervalle") out += v;
    else if (t === "matrice") out += "\\begin{pmatrix}" + v.slice(2, -2).split(/[\])]\s*[,;]\s*[\[(]/).map(l => l.split(/\s*[,;]\s*/).map(x => corps(lexemes(x))).join("&")).join("\\\\") + "\\end{pmatrix}";
    else if (t === "unite") out += unite(v);
    else if (t === "sup") out += v[0] === "^" || v[0] === "_" ? v[0] + "{" + corps(lexemes(v.slice(1).replace(/^[{(]|[)}]$/g, ""))) + "}" : /['′″]/.test(v) ? v.replace(/′/g, "'").replace(/″/g, "''") : v[0] in INDICES ? "_" + accolade(indice(v, INDICES)) : "^" + accolade(indice(v, EXPOSANTS).trim());
    else if (t === "fonction") {
      const nom = FONCTIONS[v] || STRICTES[v];
      // lim(h→0) devient une limite avec son indice.
      if (v === "lim" && j[i + 1]?.t === "ouvre") { const f = groupe(i + 1); if (f > 0 && j.slice(i + 2, f).some(x => /[→⟶]/.test(x.v))) { out += "\\lim_{" + corps(j.slice(i + 2, f)) + "}"; i = f; continue; } }
      out += nom;
    }
    else if (t === "racine") {
      const n = v === "∛" ? "\\sqrt[3]{" : "\\sqrt{"; let k = i + 1; while (j[k]?.t === "espace") k++;
      if (j[k]?.t === "ouvre") { const f = groupe(k); out += n + corps(j.slice(k + 1, f < 0 ? j.length : f)) + "}"; i = f < 0 ? j.length : f; }
      else if (j[k]) { out += n + corps([j[k]]) + "}"; i = k; } else out += "\\surd ";
    }
    else if (t === "ouvre" || t === "ferme") out += v === "{" ? "\\{" : v === "}" ? "\\}" : SYMBOLES[v] || v;
    else if (t === "barre") out += v === "‖" ? "\\|" : "|";
    else if (t === "virgule") out += v === ";" ? "\\,;" : ",";
    else if (v === "*") out += "\\times ";
    else if (v === "<" || v === ">") out += " " + v + " ";
    else out += SYMBOLES[v] || v;
  }
  return out.trim();
}

const UNITES = /^(m|h|s|g|L|l|t|N|V|W|J|K|C|A|B)$/;
const APPEL_A = /^(en|de|du|que|par|vers|point|borne|réel|réels|racine|paramètre|paramètres|nombre|nombres|abscisse|abscisses|entier|entiers|valeur|coefficient|entre|si|pour|où|coefficients|longueur|affixe|affixes|côté|côtés|terme|et|ou|lire|avec|points|bornes|divise|dans|sur|selon)$/i;

/* Texte ordinaire → même texte où chaque formule est encadrée par \( et \).
   contexte.formuleAvant : le texte suit immédiatement une formule (« $30$ m » : m est une unité). */
function enFormules(texte, contexte = {}) {
  // Un texte déjà en LaTeX, ou qui cite du code Python, n'est pas touché.
  if (!texte || /\\[a-zA-Z(\[]/.test(texte) || /\b(elif|def|print|while|return|range|import)\b|==/.test(texte)) return texte;
  const j = regroupeIntervalles(lexemes(texte.replace(/Ā/g, "A\u0304")));
  // Parenthèses entièrement mathématiques : elles font partie de la formule ; les autres sont de la ponctuation.
  const pile = [], math = new Set();
  j.forEach((x, i) => {
    if (x.t === "ouvre") pile.push(i);
    else if (x.t === "ferme" && pile.length) { const o = pile.pop(), dedans = j.slice(o + 1, i); if (({ "(": ")", "[": "]", "{": "}", "⟨": "⟩" })[j[o].v] === x.v && dedans.some(y => y.t !== "espace") && (j[o - 1]?.t !== "mot" || dedans.some(y => y.t === "virgule") && false) && dedans.every((y, k) => MATHS.has(y.t) || y.t === "intervalle" || y.t === "virgule" || math.has(o + 1 + k)) && j[o - 1]?.t !== "mot" && (["lettre", "fonction", "sup"].includes(j[o - 1]?.t) || dedans.some(y => y.t === "virgule") || !/^\s*\d+([.,]\d+)?\s*%?$/.test(dedans.map(y => y.v).join("")))) { math.add(o); math.add(i); } }
  });
  const estMath = i => i >= 0 && i < j.length && (MATHS.has(j[i].t) || j[i].t === "intervalle" || math.has(i));
  const out = []; let i = 0;
  while (i < j.length) {
    if (j[i].t === "unite" || j[i].t === "lettre" && /^m[²³]$/.test(j[i].v) && uniteAire(j, i, contexte)) { out.push("\\(" + unite(j[i].v) + "\\)"); i++; continue; }
    if (!estMath(i) || j[i].t === "espace") { out.push(j[i].v); i++; continue; }
    // Portion maximale ; la virgule n'est admise qu'entre parenthèses.
    let f = i, niveau = 0;
    for (; f < j.length; f++) { const x = j[f]; if (math.has(f)) { niveau += x.t === "ouvre" ? 1 : -1; if (niveau < 0) break; continue; } if (x.t === "virgule" && niveau > 0) continue; if (!estMath(f)) break; }
    if (f === i) { out.push(j[i].v); i++; continue; }
    out.push(portion(j, i, f, contexte)); i = f;
  }
  return out.join("");
}

// « 30 m² », « en m³ » : une aire ou un volume ; « m² + 1 » : une variable au carré.
function uniteAire(j, i, contexte) {
  const avant = j[i - 1]?.t === "espace" ? j[i - 2] : j[i - 1], apres = j[i + 1]?.t === "espace" ? j[i + 2] : j[i + 1];
  if (avant?.t === "nombre" && j[i - 1].t === "espace") return true;
  return !["operateur", "relation"].includes(apres?.t) && (avant ? avant.t === "nombre" || avant.t === "mot" && /^(en|de|chaque|par|au)$/.test(avant.v) : !!contexte.formuleAvant);
}

// ]a, b[ et [0 ; 1[ : les crochets tournés vers l'extérieur ne s'apparient pas comme des parenthèses.
function regroupeIntervalles(j) {
  const out = [];
  for (let i = 0; i < j.length; i++) {
    if (/^[\[\]]$/.test(j[i].v)) {
      let k = i + 1, virgules = 0;
      while (k < j.length && k < i + 24 && !/^[\[\]]$/.test(j[k].v) && (MATHS.has(j[k].t) || j[k].t === "virgule" || /^[()]$/.test(j[k].v))) { if (j[k].t === "virgule") virgules++; k++; }
      if (virgules === 1 && /^[\[\]]$/.test(j[k]?.v || "") && !(j[i].v === "]" && j[k].v === "]" && i && out.at(-1)?.t === "ouvre")) {
        const dedans = j.slice(i + 1, k), c = dedans.findIndex(x => x.t === "virgule");
        out.push({ t: "intervalle", v: j[i].v + corps(dedans.slice(0, c)) + "\\,;" + corps(dedans.slice(c + 1)) + j[k].v, texte: j.slice(i, k + 1).map(x => x.v).join("") }); i = k; continue;
      }
    }
    out.push(j[i]);
  }
  return out;
}

const brut = j => j.map(x => x.texte ?? x.v).join("");
const vide = x => x.t === "espace";
function portion(j, debut, fin, contexte) {
  // Découpe aux espaces qui séparent deux choses sans lien (« x y » dans une liste), puis traite chaque morceau.
  const morceaux = []; let courant = debut, niveau = 0, enchaine = false;
  const net = (i, pas) => { let k = i + pas; while (k >= debut && k < fin && vide(j[k])) k += pas; return k >= debut && k < fin ? j[k] : undefined; };
  for (let i = debut; i < fin; i++) {
    if (j[i].t === "ouvre") niveau++; else if (j[i].t === "ferme") niveau--;
    if (!vide(j[i]) || niveau > 0) continue;
    const g = net(i, -1), d = net(i, 1); if (!g || !d) continue;
    const lie = ["relation", "operateur", "fonction", "racine"].includes(g.t) || ["relation", "operateur", "fonction"].includes(d.t) || g.v === "∀" || g.v === "∃" || /^[∑Σ∏∫∬∂∇¬]$/.test(g.v) || g.t === "barre" && d.t !== "lettre" || d.t === "signe" && g.t !== "lettre";
    // « a x + b y » : produit implicite dans une expression, jamais avec un verbe ou un pronom.
    // Après une opération, les facteurs suivants appartiennent à la même formule : « A = P D P⁻¹ ».
    const nu = x => x.t === "lettre" && x.v.length === 1, suivantD = net(j.indexOf(d), 1), debutD = nu(d) && j[j.indexOf(d) + 1]?.t === "ouvre", verbe = x => /^[ay]$/.test(x.v);
    const unite = g.t === "nombre" && nu(d) && UNITES.test(d.v);
    const suite = !unite && !["nombre", "virgule", "apres", "points", "barre"].includes(d.t) && (
      (enchaine || ["relation", "operateur", "fonction"].includes(net(j.indexOf(g), -1)?.t)) && ["lettre", "nombre", "segment", "ferme", "sup"].includes(g.t) && (!verbe(d) || d.v === "y" && ["relation", "operateur"].includes(suivantD?.t)) && (["lettre", "segment", "ouvre"].includes(d.t))
      || !verbe(g) && !verbe(d) && ["lettre", "segment", "ferme", "sup", "nombre"].includes(g.t) && ["lettre", "segment"].includes(d.t) && (!nu(d) || debutD) && !(g.t === "nombre" && !nu(d) && j[j.indexOf(d)].v.length > 6)
      || g.t === "sup" && /^[∫∑Σ∏]$/.test(j.slice(debut, j.indexOf(g)).reverse().find(x => x.t !== "sup")?.v || "")
      || d.t === "segment" && /^d[xtuyzsr]$/.test(d.v));
    enchaine = lie || suite;
    const produit = ATOME.has(g.t) && ATOME.has(d.t) && g.t !== "segment" && d.t === "lettre" && !/^[ay]$/.test(d.v) === true && net(j.indexOf(d), 1)?.t === "operateur";
    const factorise = d.t === "ouvre" && ["lettre", "nombre"].includes(g.t) && !/^[ay]$/.test(g.v) && g.v.length < 4;
    // lim(h→0) (…)/h, (a + b) (c + d)
    let o = i; if (g.t === "ferme") { let n = 0; for (o = j.indexOf(g); o >= debut; o--) { if (j[o].t === "ferme") n++; else if (j[o].t === "ouvre" && !--n) break; } }
    const apresGroupe = g.t === "ferme" && (d.t === "ouvre" || j[o - 1]?.v === "lim" && ["lettre", "barre", "fonction", "racine"].includes(d.t));
    if (lie || suite || produit || factorise || apresGroupe) continue;
    morceaux.push([courant, i], [i, i + 1]); courant = i + 1;
  }
  morceaux.push([courant, fin]);
  return morceaux.map(([a, b]) => a === b ? "" : b === a + 1 && vide(j[a]) ? j[a].v : fragment(j, a, b, contexte)).join("");
}

const SYMBOLES_SEULS = c => (SYMBOLES[c] || c).trim();
function fragment(j, a, b, contexte) {
  // Les opérateurs qui ne relient rien (tirets, flèches décoratives) restent du texte.
  let avant = "", apres = "";
  const pendant = x => vide(x) || ["relation", "apres", "points"].includes(x.t) || x.t === "operateur";
  while (b > a) {
    const x = j[b - 1], y = j[b - 2];
    if (vide(x) || x.t === "operateur" || x.t === "relation" || x.t === "points" || (x.t === "apres" && (!y || vide(y) || x.v === "%" && y.t === "nombre"))) { apres = brut([x]) + apres; b--; } else break;
  }
  while (a < b && pendant(j[a]) && !(/^[-−+±]$/.test(j[a].v) && b - a > 1 && !vide(j[a + 1]))) { avant += brut([j[a]]); a++; }
  // « = produit scalaire » : le signe isolé est tout de même composé ; une flèche seule reste une décoration.
  const signes = s => s.replace(/[=≈≠≤≥∈⇒⇔×÷]/g, c => "\\(" + SYMBOLES_SEULS(c) + "\\)");
  avant = signes(avant); apres = signes(apres);
  if (a >= b) return avant + apres;
  const m = j.slice(a, b), t = brut(m), utile = m.filter(x => !vide(x));
  // Une seule barre dans des parenthèses : une probabilité conditionnelle, P(A | B).
  if (m.filter(x => x.v === "|").length % 2) { if (m.filter(x => x.v === "|").length === 1 && /\([^()]*\|[^()]*\)/.test(t)) return avant + "\\(" + corps(m).replace("|", "\\mid ") + "\\)" + apres; return avant + t + apres; }
  const ouvrants = m.reduce((s, x) => s + (x.t === "ouvre") - (x.t === "ferme"), 0); if (ouvrants) return avant + t + apres;
  const formule = () => avant + "\\(" + corps(m) + "\\)" + apres;
  if (utile.length === 1) return seul(j, a, utile[0], contexte) ? formule() : avant + t + apres;
  const sansLettre = !utile.some(x => ["lettre", "signe", "fonction", "segment", "racine", "intervalle", "matrice"].includes(x.t));
  if (sansLettre) {
    // « 3/4 » ou « 12-15 » peuvent être une note, une date ou une fourchette ; « 2 + 3 = 5 » est un calcul.
    if (utile.at(-1).v === "°" || utile[0].t === "ouvre" && utile.some(x => x.t === "virgule") || utile.some(x => /^[=<>≤≥≠≈×÷+²³⁴−]/.test(x.v) || x.t === "sup") && utile.some(x => x.t === "nombre")) return formule();
    return avant + t + apres;
  }
  // « (A) », « (S) » : un repère entre parenthèses ; « km/h », « m/s » : une unité.
  if (/^\(?(km|m|g|kg|L)\s*\/\s*(h|s|L|m|min)[²³]?\)?$/.test(t.trim())) return avant + t + apres;
  if (/^[a-z]\s?\/\s?[a-z]$/.test(t) && /^(m\/s|m\/h|g\/L|s\/m)$/.test(t.replace(/\s/g, ""))) return avant + t + apres;
  return formule();
}

// Une lettre isolée est-elle une variable ?
function seul(j, i, x, contexte) {
  // Hors du français, « a », « e », « o », « y » ou « I » sont surtout des mots.
  if (contexte.langue && contexte.langue !== "fr" && /^[aeiouyAEIOUY]$/.test(x.v)) return false;
  if (["intervalle", "etiquette", "signe", "matrice", "segment"].includes(x.t)) return true;
  if (x.t !== "lettre") return false;
  if (x.v.length > 1 || GRECQUES[x.v]) return true;
  if (j[i - 1]?.t === "ouvre" && j[i - 2]?.t === "mot") return false; // « notion(s) »
  const avant = j[i - 1]?.t === "espace" ? j[i - 2] : j[i - 1], suivant = j[i + 1]?.t === "espace" ? j[i + 2] : j[i + 1], colle = j[i + 1];
  if (UNITES.test(x.v) && (avant?.t === "nombre" || (!avant && contexte.formuleAvant && !/^[=<>≤≥+−-]/.test(suivant?.v || "") && /^[mhsgLlt]$/.test(x.v)))) return false;
  // « 8 km en m », « 2 m³ en L » : on convertit vers une unité, ce n'est pas une variable.
  if (UNITES.test(x.v) && avant?.t === "mot" && avant.v === "en") {
    const debut = j.slice(0, i).filter(y => y.t !== "espace").slice(0, -1), source = debut.at(-1);
    if (source ? /^(km|hm|dam|dm|cm|mm|kg|hg|mg|cL|mL|cl|ml|min|[mgLhs][²³]?)$/.test(source.v) && (debut.length === 1 ? !!contexte.formuleAvant : debut.at(-2).t === "nombre") : !!contexte.formuleAvant && x.v === "L") return false;
  }
  if (x.v === "h" && avant?.t === "operateur" && avant.v === "/") return false;
  if (!avant && /^[A-Z]$/.test(x.v) && /^[.)]$/.test(colle?.v || "")) return false;
  if (avant?.t === "mot" && /^(partie|chapitre|tome|annexe|catégorie|vitamine|option|groupe)$/i.test(avant.v)) return false;
  if (x.v === "J" && avant?.v === "jour") return false; // « le jour J »
  const fin = !suivant || /^[,;:.?!)»”"\]]$/.test(suivant.v);
  if (x.v === "a") {
    if (suivant?.t === "mot" && /^(est|et|ou|sont|si|dans|avec|quand|lorsque|par|sur|puis|vers|donne|divise|vaut|tend|parcourt|appartient|désigne|vérifie|prend|doit|peut|reste|devient|change|augmente|diminue)$/.test(suivant.v)) return !avant || avant.t !== "mot" || APPEL_A.test(avant.v);
    return fin && !!avant && (avant.t === "mot" ? APPEL_A.test(avant.v) : /^[,«(“]$/.test(avant.v)) || (fin && !!contexte.formuleAvant && false);
  }
  if (/^[yY]$/.test(x.v)) {
    if (avant?.t === "mot" && /^(et|ou|puis|par|de|variable|en|que|inconnue|inconnues|élimine|éliminer|réel|droite|fonction|fonctions|dans|sur|entre)$/i.test(avant.v)) return !suivant || suivant.t !== "mot" || /^(est|et|dans|en|fixé|sont|pour|avec|de|par|puis|on|tels|vérifie|vérifient)$/.test(suivant.v);
    return !!avant && /^[,«(“]$/.test(avant.v) && (fin || suivant?.t === "mot" && /^(et|dans|sont)$/.test(suivant.v)) || !avant && suivant?.t === "mot" && /^(fixé|est)$/.test(suivant.v);
  }
  return true;
}

const api = { enFormules };
root.MathEvoFormules = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
