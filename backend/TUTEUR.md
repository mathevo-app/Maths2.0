# Serveur du tuteur IA

`tutor-worker.js` est la version corrigée du Worker `shiny-credit-68ac`. **La modifier ici ne la déploie pas.**

- IA : Google Gemini (`gemini-3.1-flash-lite`, puis `gemini-3.5-flash-lite` s’il n’existe plus).
- Secrets : `GEMINI_API_KEY`, `TUTOR_INTERNAL_SECRET`. Variables : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ALLOWED_ORIGIN`, `GEMINI_MODEL` (facultatif).
- Conditions Google à régler avant d’ouvrir le tuteur au public : offre payante obligatoire pour des utilisateurs en Europe, et API interdite aux applications destinées aux moins de 18 ans.
- Liaison de service `BILLING` vers `mathevo-billing`.
- Compte gratuit : 20 messages (compteur dans Supabase). MathEvo Proof : Premium.
- Les fonctions SQL `reserve_ai_message` et `release_ai_message` ne sont pas dans ce dépôt.
