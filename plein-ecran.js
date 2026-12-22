/* Tuteur IA en plein écran : le bouton du coin agrandit la discussion à toute la fenêtre, et passe le navigateur
   en plein écran quand il le permet. Échap, le bouton ou un changement d'onglet reviennent à l'affichage normal. */
(function () {
"use strict";
const panel = document.querySelector("#view-tutor .tutor-panel"), button = document.getElementById("tutorFull"), rootEl = document.documentElement;
if (!panel || !button) return;
const ICONS = { ouvrir: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", fermer: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" };
let open = false, native = false;
function paint() {
  const label = open ? "Quitter le plein écran" : "Plein écran";
  button.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (open ? ICONS.fermer : ICONS.ouvrir) + '"/></svg>';
  button.setAttribute("aria-label", label); button.title = label; button.setAttribute("aria-pressed", String(open));
}
function set(value) {
  if (open === value) return;
  open = value; rootEl.classList.toggle("tuteur-plein", open); paint();
  if (open && rootEl.dataset.device !== "phone" && rootEl.requestFullscreen) rootEl.requestFullscreen().then(() => { native = true; if (!open) document.exitFullscreen().catch(() => {}); }).catch(() => {});
  if (!open && native) { native = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  const chat = document.getElementById("chat"); if (chat) chat.scrollTop = chat.scrollHeight;
}
button.onclick = () => { set(!open); button.focus({ preventScroll: true }); };
document.addEventListener("fullscreenchange", () => { if (native && !document.fullscreenElement) { native = false; set(false); } });
document.addEventListener("keydown", event => { if (event.key === "Escape" && open && !document.querySelector("dialog[open]")) set(false); });
// Quitter l'onglet, ou perdre l'accès au tuteur, ferme le plein écran.
new MutationObserver(() => { const view = document.getElementById("view-tutor"); if (open && (!view.classList.contains("active") || view.classList.contains("tutor-locked"))) set(false); }).observe(document.getElementById("view-tutor"), { attributes: true, attributeFilter: ["class"] });
paint();
})();
