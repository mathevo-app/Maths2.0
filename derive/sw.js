/* Le jeu DÉRIVE a été retiré. Les appareils qui l'avaient déjà ouvert le gardaient hors ligne : cette version efface cette copie puis
   se désinstalle. À conserver plusieurs mois, le temps que ces appareils reviennent. Les parties enregistrées ne sont pas touchées. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(nom => nom.startsWith("derive-")).map(nom => caches.delete(nom)));
  await self.registration.unregister();
})()));
