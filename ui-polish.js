/* Finitions de l'interface : halo qui suit la souris sur les cartes, barre de lecture, et bouton
   « Signaler une erreur » placé là où l'élève lit (exercice, cours, carte de révision, réponse du tuteur). */
(() => {
  "use strict";
  const GLOW = ".panel,.stat-card,.course-theme-card,.subscription-card,.course-item,.exercise-item,.quick-link";
  let frame = 0, last = null;
  document.addEventListener("pointermove", event => {
    last = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const card = last.target.closest?.(GLOW);
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--sx", (last.clientX - box.left) + "px");
      card.style.setProperty("--sy", (last.clientY - box.top) + "px");
    });
  }, { passive: true });

  const bar = document.createElement("div");
  bar.className = "read-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const progress = () => {
    const room = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (room > 80 ? Math.min(1, scrollY / room) : 0) + ")";
  };
  addEventListener("scroll", progress, { passive: true });

  function reportButton(kind, about) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "report-inline";
    button.dataset.report = kind;
    button.dataset.about = about.replace(/\s+/g, " ").trim().slice(0, 140);
    button.textContent = "⚑ Signaler une erreur";
    return button;
  }
  // [conteneur, catégorie du signalement, texte qui identifie ce qui est affiché]
  const ZONES = [["exerciseDetail", "exercice", "h2"], ["courseDetail", "cours", "h2"], ["reviewCard", "cours", "h2,h3,strong"]];
  for (const [id, kind, titleSelector] of ZONES) {
    const host = document.getElementById(id);
    if (!host) continue;
    const place = () => {
      const title = host.querySelector(titleSelector);
      if (title && !host.querySelector(":scope > .report-inline")) host.appendChild(reportButton(kind, title.textContent));
    };
    new MutationObserver(place).observe(host, { childList: true });
    place();
  }
  const chat = document.getElementById("chat");
  if (chat) new MutationObserver(() => {
    chat.querySelectorAll(".chat-message.assistant").forEach(message => {
      if (!message.querySelector(".report-inline")) message.appendChild(reportButton("autre", "réponse du tuteur IA : " + (message.querySelector(".chat-message-body")?.textContent || "").slice(0, 90)));
    });
  }).observe(chat, { childList: true, subtree: true });
})();
