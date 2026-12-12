/* Fonctions propres à l'application iPhone et iPad : rappel de révision, partage de la sauvegarde,
   retour tactile et barre d'état. Sans effet si les greffons natifs sont absents (aperçu dans un navigateur). */
(() => {
  "use strict";
  const plugins = window.Capacitor?.Plugins || {};
  const Notifications = plugins.LocalNotifications, Haptics = plugins.Haptics, StatusBar = plugins.StatusBar;
  const REMINDER_KEY = "mathevo_rappel_v1", REMINDER_ID = 1;

  StatusBar?.setStyle({ style: "DARK" }).catch(() => {});
  document.addEventListener("click", event => {
    if (event.target.closest?.(".nav-link,.nav-sublink,.btn.primary,.course-theme-card")) Haptics?.impact({ style: "LIGHT" }).catch(() => {});
  });

  /* ---------- Rappel quotidien de révision (notification locale, rien n'est envoyé à un serveur). */
  const readReminder = () => {
    try { return { on: false, time: "18:00", ...JSON.parse(localStorage.getItem(REMINDER_KEY) || "{}") }; }
    catch { return { on: false, time: "18:00" }; }
  };
  const saveReminder = value => { try { localStorage.setItem(REMINDER_KEY, JSON.stringify(value)); } catch {} };

  async function applyReminder(value) {
    if (!Notifications) return "Les rappels ne sont disponibles que dans l'application.";
    await Notifications.cancel({ notifications: [{ id: REMINDER_ID }] }).catch(() => {});
    if (!value.on) return "Rappel désactivé.";
    const permission = await Notifications.requestPermissions();
    if (permission.display !== "granted") {
      saveReminder({ ...value, on: false });
      return "Autorise les notifications dans les réglages de ton iPhone pour recevoir le rappel.";
    }
    const [hour, minute] = value.time.split(":").map(Number);
    await Notifications.schedule({
      notifications: [{ id: REMINDER_ID, title: "MathEvo", body: "C’est l’heure de réviser : quelques minutes suffisent.", schedule: { on: { hour, minute } } }]
    });
    return "Rappel programmé chaque jour à " + value.time + ".";
  }

  Notifications?.addListener("localNotificationActionPerformed", () => { location.hash = "review"; });

  function drawReminder() {
    const panel = document.querySelector('#settingsRoot [data-setting="notifications"]');
    if (!panel || panel.querySelector("#reminderOn")) return;
    const value = readReminder();
    const title = panel.querySelector("h2,h3") ?.cloneNode(true);
    panel.innerHTML = "";
    if (title) panel.append(title);
    panel.insertAdjacentHTML("beforeend",
      '<label class="reminder-row"><input type="checkbox" id="reminderOn"> Rappel de révision quotidien</label>' +
      '<label class="reminder-row">Heure <input type="time" id="reminderTime"></label>' +
      '<p class="setting-status" id="reminderStatus" role="status"></p>');
    const on = panel.querySelector("#reminderOn"), time = panel.querySelector("#reminderTime"), status = panel.querySelector("#reminderStatus");
    on.checked = value.on;
    time.value = value.time;
    const change = async () => {
      const next = { on: on.checked, time: time.value || "18:00" };
      saveReminder(next);
      try { status.textContent = await applyReminder(next); }
      catch { status.textContent = "Impossible de programmer le rappel."; }
      on.checked = readReminder().on;
    };
    on.onchange = change;
    time.onchange = change;
  }
  const settings = document.getElementById("settingsRoot");
  if (settings) new MutationObserver(drawReminder).observe(settings, { childList: true, subtree: true });
  drawReminder();

  /* ---------- Export : le téléchargement d'un fichier n'existe pas dans l'application, on ouvre le partage iOS. */
  document.addEventListener("click", async event => {
    if (!event.target.closest?.("#exportData") || !navigator.canShare) return;
    const state = JSON.parse(localStorage.getItem(window.MathEvoStore.KEY) || "{}");
    const payload = JSON.stringify({ app: "MathEvo", version: 1, exportedAt: new Date().toISOString(), state }, null, 2);
    const file = new File([payload], "mathevo-sauvegarde-" + new Date().toISOString().slice(0, 10) + ".json", { type: "application/json" });
    if (!navigator.canShare({ files: [file] })) return;
    event.stopPropagation();
    event.preventDefault();
    await navigator.share({ files: [file] }).catch(() => {});
  }, true);
})();
