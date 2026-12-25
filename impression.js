/* Impression (ou « Enregistrer en PDF ») d'une feuille : contrôle, corrigé, fiche. La feuille est construite à part,
   ses formules sont composées, puis elle seule est imprimée (atelier.css, @media print), toujours en noir sur blanc. */
(function (root) {
"use strict";
const doc = root.document;
if (!doc) return;
let enCours = false;
// La version de l'App Store n'a pas d'impression.
const possible = () => root.MATHEVO_STORE_BUILD !== true && typeof root.print === "function";

async function imprime(html, titre) {
  if (enCours || !possible()) return false;
  if (!root.MathEvoAcces.permet("impression")) { root.MathEvoAcces.propose("impression"); return false; }
  enCours = true;
  doc.getElementById("impression")?.remove();
  const feuille = doc.createElement("div");
  feuille.id = "impression"; feuille.setAttribute("aria-hidden", "true"); feuille.dataset.noI18n = "";
  feuille.innerHTML = html;
  doc.body.append(feuille);
  const avant = doc.title;
  try { await root.MathEvoRender.typesetExercise(feuille); } catch (error) { console.warn("Impression :", error); }
  const fin = () => { root.removeEventListener("afterprint", fin); clearTimeout(garde); doc.title = avant; feuille.remove(); doc.documentElement.classList.remove("en-impression"); enCours = false; };
  const garde = setTimeout(fin, 60000); // certains navigateurs n'annoncent pas la fin de l'impression
  root.addEventListener("afterprint", fin);
  doc.documentElement.classList.add("en-impression");
  if (titre) doc.title = titre; // nom proposé pour le PDF
  // Une image de plus : les formules sont à l'écran avant l'ouverture de la fenêtre d'impression.
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  root.print();
  return true;
}
root.MathEvoImpression = { imprime, possible };
})(typeof globalThis !== "undefined" ? globalThis : this);
