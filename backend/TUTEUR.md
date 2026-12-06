# Serveur du tuteur IA

`tutor-worker.js` est la version corrigée du Worker `shiny-credit-68ac`. **La modifier ici ne la déploie pas.**

- Secrets : `OPENAI_API_KEY`, `TUTOR_INTERNAL_SECRET`. Variables : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ALLOWED_ORIGIN`, `OPENAI_MODEL` (facultatif).
- Liaison de service `BILLING` vers `mathevo-billing`.
- Compte gratuit : 20 messages (compteur dans Supabase). MathEvo Proof : Premium.
- Les fonctions SQL `reserve_ai_message` et `release_ai_message` et la table `ai_message_usage` sont définies dans `schema.sql`, avec des droits réservés au service role. Sur un projet déjà en ligne, exécute d'abord la partie A de `migrations/2026-12-verifier-droits-quota-tuteur.sql` pour vérifier que le navigateur ne peut pas les appeler.
- Le tuteur refuse les comptes anonymes ou sans e-mail confirmé et limite chaque compte (Premium compris) à 30 requêtes par 10 minutes et par instance. Ajoute aussi une règle Cloudflare « Rate limiting » sur `/api/tutor`.
