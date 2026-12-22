# Serveur du tuteur IA

`tutor-worker.js` est la version corrigée du Worker `shiny-credit-68ac`. **La modifier ici ne la déploie pas.**

- IA : Google Gemini (`gemini-3.1-flash-lite`, puis `gemini-3.5-flash-lite` s’il n’existe plus).
- Secrets : `GEMINI_API_KEY`, `TUTOR_INTERNAL_SECRET`. Variables : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ALLOWED_ORIGIN`, `GEMINI_MODEL` (facultatif).
- Conditions Google à régler avant d’ouvrir le tuteur au public : offre payante obligatoire pour des utilisateurs en Europe, et API interdite aux applications destinées aux moins de 18 ans.
- Liaison de service `BILLING` vers `mathevo-billing`.
- Toutes les fonctions IA sont réservées à Premium (essai gratuit compris).

## Aller chercher un sujet en ligne : `POST /api/subject`

Un navigateur ne peut pas lire un fichier d'un autre site sans l'accord de ce site (règle CORS) ; un serveur, si. Cette route reçoit `{ "url": "https://…" }` et rend soit le PDF (ou l'image), soit la liste des PDF d'une page (`{ "links": [...] }`).

- Un compte MathEvo suffit (pas besoin de Premium). Limite : 60 imports par heure et par compte, 20 Mo par fichier.
- HTTPS et sites publics seulement ; les adresses internes sont refusées, y compris après une redirection. Aucun cookie ni identifiant n'est transmis au site.
- Un site qui refuse la demande est respecté : l'élève est invité à télécharger le fichier lui-même.
- Tests : `node --test tests/sujets.test.cjs` (réseau simulé).

**À déployer à la main**, comme le reste de ce fichier : tant que ce n'est pas fait, l'application affiche « Le service d'import n'est pas encore activé » pour les sites protégés, et l'import par fichier fonctionne.
