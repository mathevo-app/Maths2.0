/* Clavier mathématique. Toutes les touches et la réponse en cours sont écrites en LaTeX.
   Téléphone et tablette : pavé fixé en bas de l'écran, à la place du clavier du système.
   Ordinateur : une rangée de touches et un aperçu sous le champ.
   L'écriture (« enTex ») et les gestes d'édition (« appuie ») sont des fonctions pures : tests/clavier.test.cjs. */
(function (root) {
"use strict";

/* ---------- De la saisie au LaTeX ----------
   Lecture tolérante : une réponse inachevée s'affiche quand même, avec une case vide là où il manque quelque chose.
   Les priorités sont celles du correcteur (lab/math.js) : l'élève voit donc ce qui sera réellement compris. */
const CARET = "\u0001", CARET_TEX = "\\rule[-.22em]{.075em}{1.1em}", VIDE = "\\square ";
const NOMS = { sqrt: 1, arctan: "\\arctan", exp: "\\exp", cos: "\\cos", sin: "\\sin", tan: "\\tan", abs: 1, log: "\\log", ln: "\\ln", pi: "\\pi " };
const ORDRE = Object.keys(NOMS).sort((a, b) => b.length - a.length);

function lexemes(text) {
  const out = [], motif = /(\d\u0001?)+([.,]\u0001?(\d\u0001?)*)?|[A-Za-z]+|\s+|[^]/y;
  let m;
  while ((m = motif.exec(text))) {
    const s = m[0];
    if (/^\s/.test(s)) continue;
    if (/^\d/.test(s)) { out.push({ t: "nombre", v: s }); continue; }
    if (/^[A-Za-z]/.test(s)) {
      for (let mot = s; mot;) {
        const nom = ORDRE.find(n => mot.startsWith(n)) || mot[0];
        out.push({ t: nom.length > 1 ? "nom" : "lettre", v: nom }); mot = mot.slice(nom.length);
      }
      continue;
    }
    out.push(s === "π" ? { t: "nom", v: "pi" } : { t: { "−": "-", "–": "-", "*": "×", "·": "×", "÷": "/", ":": "/" }[s] || s });
  }
  return out;
}

function enTex(text, position) {
  const source = String(text ?? "");
  const jetons = lexemes(position === undefined ? source : source.slice(0, position) + CARET + source.slice(position));
  let i = 0;
  const voit = t => jetons[i]?.t === t, prend = t => voit(t) ? jetons[i++] : null;
  const debute = () => ["nombre", "nom", "lettre", "(", "√", "∅"].includes(jetons[i]?.t);
  const caret = () => prend(CARET) ? CARET_TEX : "";
  // Un nœud garde son contenu sans parenthèses quand il en a : inutile de les écrire dans une fraction ou un exposant.
  const nu = n => n.dedans ?? n.tex;

  function somme() {
    let tex = "";
    for (;;) {
      if (prend("-")) tex += "-"; else if (prend("+")) tex += "+"; else if (tex) return tex;
      tex += produit().tex;
      if (!voit("+") && !voit("-")) return tex;
    }
  }
  function produit() {
    let gauche = facteur();
    for (;;) {
      if (prend("×")) gauche = { tex: gauche.tex + "\\times " + signe() };
      else if (prend("/")) { const droite = facteur(); gauche = { tex: "\\frac{" + nu(gauche) + "}{" + nu(droite) + "}" + caret() }; }
      else if (debute()) gauche = { tex: gauche.tex + facteur().tex };
      else return gauche;
    }
  }
  const signe = () => { const avant = caret(), moins = voit("-"); const f = facteur(); return avant + (moins ? "(" + f.tex + ")" : f.tex); };
  function facteur() {
    const avant = caret();
    if (prend("-")) return { tex: avant + "-" + facteur().tex };
    if (prend("+")) return { tex: avant + facteur().tex };
    let n = atome(avant);
    for (;;) {
      if (prend("²")) n = { tex: base(n) + "^{2}" + caret() };
      else if (prend("³")) n = { tex: base(n) + "^{3}" + caret() };
      else if (prend("^")) n = { tex: base(n) + "^{" + nu(facteur()) + "}" + caret() };
      else return n;
    }
  }
  const base = n => "{" + (n.tex || VIDE) + "}";
  // Contenu d'une parenthèse déjà ouverte ; elle peut ne pas être fermée.
  function groupe() {
    const dedans = voit(")") ? VIDE : somme();
    const ferme = !!prend(")");
    return { dedans, ferme };
  }
  function atome(avant) {
    const j = jetons[i];
    if (!j || !debute()) return { tex: avant || VIDE };
    i++;
    if (j.t === "nombre") return { tex: avant + j.v.replace(/[.,]/, "{,}").replaceAll(CARET, CARET_TEX) };
    if (j.t === "lettre") return { tex: avant + (j.v === "e" ? "\\mathrm{e}" : j.v) + caret() };
    if (j.t === "∅") return { tex: avant + "\\varnothing " + caret() };
    if (j.t === "(") {
      const g = groupe(), apres = caret();
      return { tex: avant + "\\left(" + g.dedans + "\\right" + (g.ferme ? ")" : ".") + apres, dedans: avant + g.dedans + apres };
    }
    if (j.t === "√" || j.v === "sqrt") {
      if (prend("(")) return { tex: avant + "\\sqrt{" + groupe().dedans + "}" + caret() };
      return { tex: avant + "\\sqrt{" + (voit("nombre") || voit("lettre") ? atome("").tex : caret() || VIDE) + "}" };
    }
    if (j.v === "pi") return { tex: avant + "\\pi " + caret() };
    const arg = prend("(") ? groupe() : { dedans: caret() || VIDE, ferme: true };
    if (j.v === "abs") return { tex: avant + "\\left|" + arg.dedans + "\\right|" + caret() };
    if (j.v === "exp") return { tex: avant + "\\mathrm{e}^{" + arg.dedans + "}" + caret() };
    return { tex: avant + NOMS[j.v] + "\\left(" + arg.dedans + "\\right" + (arg.ferme ? ")" : ".") + caret() };
  }

  let tex = "";
  while (i < jetons.length) {
    const j = jetons[i];
    if (j.t === ";") { i++; tex += "\\;;\\;" + (i === jetons.length ? VIDE : ""); }
    else if (j.t === "=") { i++; tex += "="; }
    else if (debute() || ["-", "+", CARET, "/", "×", "^", "²", "³"].includes(j.t)) tex += somme();
    else { i++; tex += "\\text{" + (/[\p{L}%€°'’!?|]/u.test(j.t) ? j.t : "?") + "}"; }
  }
  return tex;
}

/* ---------- Édition ---------- */
const JETON = /(√|e\^|ln|cos|sin|tan|abs|[/^])?\($/, VALEUR = /[0-9A-Za-zπ)²³]$/;
const fermante = (value, ouvre) => { for (let k = ouvre, n = 0; k < value.length; k++) { if (value[k] === "(") n++; else if (value[k] === ")" && !--n) return k; } return -1; };
const ouvrante = (value, ferme) => { for (let k = ferme, n = 0; k >= 0; k--) { if (value[k] === ")") n++; else if (value[k] === "(" && !--n) return k; } return -1; };

// etat = { value, start, end } ; rend le nouvel état. « touche » est l'identifiant d'une touche.
function appuie(etat, touche) {
  const { value } = etat, start = etat.start ?? value.length, end = etat.end ?? start;
  const avant = value.slice(0, start), apres = value.slice(end), choisi = value.slice(start, end);
  const pose = (v, p) => ({ value: v, start: p, end: p });
  const insere = (a, b = "") => pose(avant + a + choisi + b + apres, start + a.length + (choisi ? choisi.length + b.length : 0));
  const remplace = a => pose(avant + a + apres, start + a.length);
  const suit = !choisi && VALEUR.test(avant);
  switch (touche) {
    case "gauche": {
      if (choisi) return pose(value, start);
      const saut = /\)[/^]\($/.exec(avant) || JETON.exec(avant);
      return pose(value, Math.max(0, start - (saut ? saut[0].length : 1)));
    }
    case "droite": {
      if (choisi) return pose(value, end);
      const saut = /^\)[/^]\(|^(√|e\^|ln|cos|sin|tan|abs|[/^])\(/.exec(apres);
      return pose(value, Math.min(value.length, end + (saut ? saut[0].length : 1)));
    }
    case "efface": {
      if (choisi) return remplace("");
      if (!avant) return pose(value, 0);
      // Une parenthèse fermante ne s'efface pas seule : le curseur entre d'abord dans le groupe.
      if (avant.endsWith(")") && ouvrante(value, start - 1) >= 0) return pose(value, start - 1);
      if (avant.endsWith("(")) {
        const debut = start - JETON.exec(avant)[0].length, fin = fermante(value, start - 1);
        return pose(value.slice(0, debut) + (fin < 0 ? value.slice(start) : value.slice(start, fin) + value.slice(fin + 1)), debut);
      }
      return pose(avant.slice(0, -1) + apres, start - 1);
    }
    case "vide": return pose("", 0);
    case "fraction": return choisi ? pose(avant + "(" + choisi + ")/()" + apres, start + choisi.length + 4) : suit ? insere("/(", ")") : pose(avant + "()/()" + apres, start + 1);
    case "carre": return choisi ? insere("(", ")²") : suit ? remplace("²") : pose(avant + "()²" + apres, start + 1);
    case "puissance": return choisi ? pose(avant + "(" + choisi + ")^()" + apres, start + choisi.length + 4) : suit ? insere("^(", ")") : pose(avant + "()^()" + apres, start + 1);
    case "racine": return insere("√(", ")");
    case "exp": return insere("e^(", ")");
    case "ln": case "cos": case "sin": case "tan": case "abs": return insere(touche + "(", ")");
    case "(": return insere("(", ")");
    case ")": return !choisi && apres.startsWith(")") ? pose(value, end + 1) : remplace(")");
    default: return remplace(touche);
  }
}

/* ---------- Touches ---------- */
const NOM_TOUCHE = { fraction: "Fraction", carre: "Au carré", puissance: "Puissance", racine: "Racine carrée", exp: "Exponentielle", ln: "Logarithme népérien", cos: "Cosinus", sin: "Sinus", tan: "Tangente", abs: "Valeur absolue", "π": "Pi", e: "Nombre e", i: "Nombre i", ";": "Point-virgule, entre deux valeurs", "∅": "Aucune solution", "×": "Multiplier", "−": "Moins", "+": "Plus", ",": "Virgule", "(": "Ouvrir une parenthèse", ")": "Fermer la parenthèse", efface: "Effacer", gauche: "Curseur à gauche", droite: "Curseur à droite" };
const texDe = (t, v) => ({ fraction: "\\dfrac{a}{b}", carre: v + "^2", puissance: v + "^n", racine: "\\sqrt{" + v + "}", exp: "\\mathrm{e}^{" + v + "}", ln: "\\ln", cos: "\\cos", sin: "\\sin", tan: "\\tan", abs: "\\lvert " + v + "\\rvert", "π": "\\pi", e: "\\mathrm{e}", "∅": "\\varnothing", "×": "\\times", "−": "-", ",": "{,}", ";": "\\,;\\," }[t] || t);
const FONCTIONS = {
  nombre: () => ["racine", "carre", "puissance", "π", "e", "ln"],
  expr: v => [v, "carre", "puissance", "racine", "exp", "ln", "cos", "sin", "tan", "π", "e", "abs"],
  liste: () => [";", "racine", "carre", "puissance", "π", "∅"],
  complexe: () => ["i", "racine", "carre", "puissance", "π", "e"]
};
// Le pavé : trois rangées de chiffres et d'opérations, puis la rangée de validation.
const PAVE = ["7", "8", "9", "+", "−", "efface", "4", "5", "6", "×", "fraction", "gauche", "1", "2", "3", "(", ")", "droite"];
const lettre = o => o.type === "expr" ? o.v || "x" : "a";
const fonctions = o => (FONCTIONS[o.type] || FONCTIONS.nombre)(lettre(o));
const rangee = o => [...fonctions(o), "fraction", "(", ")"].filter(t => !["tan", "abs"].includes(t));

const api = { enTex, appuie, fonctions, rangee, PAVE };
root.MathEvoClavier = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (!root.document) return;

/* ---------- Affichage ---------- */
const doc = root.document, html = doc.documentElement, CLE = "mathevo_clavier";
const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dessins = new Map();
// Formule dessinée par MathJax ; en attendant (ou hors ligne au premier lancement), le texte simple reste affiché.
function peint(host, tex, secours, garde) {
  const jax = root.MathJax;
  try {
    if (!jax?.tex2svg) throw new Error("MathJax n’est pas prêt");
    let node = garde && dessins.get(tex);
    if (!node) { node = jax.tex2svg(tex, { display: false }); node.querySelector("mjx-assistive-mml")?.remove(); if (garde) dessins.set(tex, node); }
    host.replaceChildren(garde ? node.cloneNode(true) : node);
    return true;
  } catch (error) { host.textContent = secours; return false; }
}
const quandPret = f => { let n = 0; const essai = () => root.MathJax?.tex2svg ? f() : n++ < 80 && setTimeout(essai, 250); essai(); };
const bouton = (t, o, classe = "") => '<button type="button" tabindex="-1" class="' + classe + '" data-touche="' + esc(t) + '" aria-label="' + esc(NOM_TOUCHE[t] || t) + '"><span aria-hidden="true">' + esc({ fraction: "a/b", carre: "a²", puissance: "aⁿ", racine: "√", exp: "eˣ", abs: "|a|" }[t] || t) + "</span></button>";
const ICONES = { efface: "M9 5.5h10.5v13H9L3.5 12zM11.8 9.5l5 5M16.800 9.500l-5 5", gauche: "M14.500 6 8.500 12l6 6", droite: "M9.500 6l6 6-6 6", bas: "M6 9.500l6 6 6-6" };
const svg = n => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONES[n] + '"/></svg>';
const habille = (host, o) => host.querySelectorAll("[data-touche]").forEach(b => { const t = b.dataset.touche; if (ICONES[t]) b.innerHTML = svg(t); else peint(b.firstElementChild, texDe(t, lettre(o)), b.textContent, true); });

const tactile = () => (root.matchMedia?.("(pointer: coarse)").matches || html.dataset.device === "phone") && preference() !== "systeme";
const preference = () => { try { return root.localStorage.getItem(CLE); } catch (error) { return null; } };
const prefere = v => { try { v ? root.localStorage.setItem(CLE, v) : root.localStorage.removeItem(CLE); } catch (error) { /* stockage indisponible */ } };

let pave = null, actif = null, ouvertAvant = false;
function construit() {
  pave = doc.createElement("div");
  pave.className = "mp"; pave.id = "mathPad"; pave.hidden = true;
  pave.setAttribute("role", "group"); pave.setAttribute("aria-label", "Clavier mathématique");
  doc.body.append(pave);
  // Le champ garde le curseur : aucune touche ne prend le focus.
  let repete = 0;
  const stop = () => { clearInterval(repete); clearTimeout(repete); repete = 0; };
  pave.addEventListener("pointerdown", event => {
    event.preventDefault();
    const b = event.target.closest("[data-touche]"); if (!b || !actif) return;
    b.classList.add("appui"); setTimeout(() => b.classList.remove("appui"), 130);
    actif.tape(b.dataset.touche);
    if (["efface", "gauche", "droite"].includes(b.dataset.touche)) repete = setTimeout(() => { repete = setInterval(() => actif?.tape(b.dataset.touche), 90); }, 420);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(n => pave.addEventListener(n, stop));
  pave.addEventListener("click", event => {
    const b = event.target.closest("button"); if (!b || !actif) return;
    // Lecteur d'écran ou clavier physique : le clic arrive sans appui préalable.
    if (b.dataset.touche && event.detail === 0) actif.tape(b.dataset.touche);
    if (b.dataset.pad === "fermer") { ouvertAvant = false; ferme(); }
    if (b.dataset.pad === "abc") { prefere("systeme"); const c = actif; ferme(); c.mode(); c.input.blur(); c.input.focus(); }
    if (b.dataset.pad === "valider") actif.input.form?.requestSubmit();
  });
  doc.addEventListener("pointerdown", event => { if (actif && !pave.hidden && !event.target.closest?.(".mp,.tq")) { ouvertAvant = false; ferme(); } });
  root.addEventListener("resize", () => { if (actif && !pave.hidden) place(false); });
}
function ouvre(champ) {
  if (!pave) construit();
  const o = champ.options;
  if (actif !== champ || pave.hidden) {
    actif = champ;
    pave.innerHTML = '<button type="button" class="mp-poignee" data-pad="fermer" tabindex="-1" aria-label="Fermer le clavier">' + svg("bas") + "</button>" +
      '<div class="mp-fonctions">' + fonctions(o).map(t => bouton(t, o, "mp-f")).join("") + "</div>" +
      '<div class="mp-pave">' + PAVE.map(t => bouton(t, o, /^\d$/.test(t) ? "mp-n" : "mp-o")).join("") +
      '<button type="button" class="mp-o" data-pad="abc" tabindex="-1" aria-label="Utiliser le clavier du téléphone">abc</button>' + bouton("0", o, "mp-n") + bouton(",", o, "mp-n") +
      '<button type="button" class="mp-valider" data-pad="valider" tabindex="-1">Valider</button></div>';
    habille(pave, o);
    pave.hidden = false; ouvertAvant = true;
    doc.body.classList.add("pad-ouvert"); champ.boite.classList.add("actif");
  }
  place(true);
}
// L'énoncé et le champ restent visibles au-dessus du pavé.
function place(defile) {
  const hauteur = pave.offsetHeight;
  html.style.setProperty("--pad-h", hauteur + "px");
  if (!defile) return;
  const zone = actif.boite.getBoundingClientRect(), bas = root.innerHeight - hauteur - 14;
  const haut = (actif.boite.closest(".tq") || actif.boite).getBoundingClientRect().top;
  if (zone.bottom > bas) root.scrollBy({ top: Math.min(zone.bottom - bas, Math.max(0, haut - 8)) || zone.bottom - bas, behavior: root.MathEvoPrefs?.scrollBehavior?.() || "auto" });
}
function ferme() {
  if (!pave || pave.hidden) return;
  pave.hidden = true; doc.body.classList.remove("pad-ouvert"); html.style.removeProperty("--pad-h");
  const c = actif; actif = null; c?.boite.classList.remove("actif"); c?.dessine();
}

/* Branche le clavier sur un champ. « boite » contient le champ et l'écran .tq-ecran ; « touches » reçoit la rangée. */
function branche({ input, boite, ecran, touches, type, v, auto }) {
  const champ = { input, boite, options: { type, v }, dessine, tape, mode };
  function dessine() {
    const tactileActif = boite.classList.contains("tactile"), visible = actif === champ;
    const texte = input.value;
    if (!texte && !visible) { ecran.innerHTML = tactileActif ? '<span class="tq-vide">Touche ici pour répondre</span>' : ""; ecran.hidden = !tactileActif; return; }
    const position = tactileActif && visible ? input.selectionStart ?? texte.length : undefined;
    const tex = enTex(texte, position);
    ecran.hidden = !texte && !tactileActif;
    if (!peint(ecran, tex || "\\,", tactileActif ? texte : "")) return;
    const curseur = ecran.querySelector("rect[data-bgcolor]");
    if (curseur) { const a = curseur.getBoundingClientRect(), b = ecran.getBoundingClientRect(); if (a.right > b.right - 14) ecran.scrollLeft += a.right - b.right + 28; else if (a.left < b.left + 14) ecran.scrollLeft -= b.left - a.left + 28; }
  }
  function tape(touche) {
    if (input.disabled) return;
    const suite = appuie({ value: input.value, start: input.selectionStart ?? input.value.length, end: input.selectionEnd ?? input.value.length }, touche);
    if (suite.value.length > 100) return;
    input.value = suite.value;
    input.focus({ preventScroll: true });
    input.setSelectionRange(suite.start, suite.end);
    dessine();
  }
  function mode() {
    const oui = !!tactile();
    boite.classList.toggle("tactile", oui);
    input.inputMode = oui ? "none" : "text";
    touches.hidden = oui;
    dessine();
  }
  const retour = root.matchMedia?.("(pointer: coarse)").matches || html.dataset.device === "phone";
  touches.innerHTML = rangee(champ.options).map(t => bouton(t, champ.options)).join("") + (retour ? '<button type="button" class="tq-pave" data-pave>Clavier maths</button>' : "");
  habille(touches, champ.options);
  touches.addEventListener("pointerdown", event => { if (event.target.closest("[data-touche]")) event.preventDefault(); });
  touches.addEventListener("click", event => {
    const b = event.target.closest("button"); if (!b) return;
    if (b.dataset.touche) tape(b.dataset.touche);
    else { prefere(null); mode(); input.focus({ preventScroll: true }); ouvre(champ); dessine(); }
  });
  boite.addEventListener("pointerdown", event => {
    if (!boite.classList.contains("tactile") || input.disabled) return;
    event.preventDefault();
    if (actif !== champ) { input.focus({ preventScroll: true }); input.setSelectionRange(input.value.length, input.value.length); ouvre(champ); dessine(); }
  });
  input.addEventListener("focus", () => { if (boite.classList.contains("tactile")) { ouvre(champ); dessine(); } });
  input.addEventListener("input", dessine);
  input.addEventListener("keyup", () => { if (actif === champ) dessine(); });
  mode();
  quandPret(() => { if (!input.isConnected) return; habille(touches, champ.options); if (actif === champ) habille(pave, champ.options); dessine(); });
  if (auto && ouvertAvant && boite.classList.contains("tactile")) { input.focus({ preventScroll: true }); ouvre(champ); dessine(); }
  return { ferme: () => { if (actif === champ) { ferme(); ouvertAvant = true; } }, dessine };
}
api.branche = branche; api.ferme = ferme;
})(typeof globalThis !== "undefined" ? globalThis : this);
