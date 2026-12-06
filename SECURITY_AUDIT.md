# Audit de sécurité MathEvo — 6 décembre 2026

Périmètre : code du dépôt (`backend/worker.js`, `backend/tutor-worker.js`, `backend/schema.sql`, frontend, CI). Aucun accès à Supabase, Stripe ou Cloudflare : l'état réel de ces services n'a **pas** été vérifié. Aucune valeur de secret n'a été lue ni affichée.

## Résumé
Le code était déjà solide (signature Stripe, relecture de l'abonnement chez Stripe, tarifs côté serveur, quotas côté serveur, `esc()` avant tout `innerHTML`, SRI sur les scripts externes, aucun secret dans l'historique Git). Les écarts confirmés concernent surtout le **quota du tuteur** et les **comptes jetables**. Risque global : moyen, dépendant de la configuration réelle de Supabase (voir « À vérifier »).

## Vulnérabilités
| Gravité | Composant | Constat | Statut |
|---|---|---|---|
| Élevé (à confirmer en ligne) | Supabase : `reserve_ai_message` / `release_ai_message` | Ces fonctions n'étaient pas dans le dépôt. Par défaut PostgreSQL permet à tout le monde de les exécuter : avec la clé publique, un élève pourrait appeler `release_ai_message` sur son identifiant et remettre son quota gratuit à zéro (tuteur illimité, coût OpenAI). | Définitions sécurisées ajoutées à `schema.sql` + script de vérification. **Non appliqué en ligne.** |
| Moyen | Workers | Un compte anonyme (si activé dans Supabase) ou sans e-mail confirmé pouvait obtenir 20 messages gratuits : multiplication de comptes = coûts IA. | Corrigé : refus 403 (tests). |
| Moyen | Tuteur | Aucune limite de débit pour les comptes Premium : une boucle de requêtes (images 8 Mo, `detail:high`) coûte cher. | Corrigé : 30 requêtes / 10 min / compte / instance (au mieux). Règle Cloudflare recommandée. |
| Faible | Worker facturation | `/api/subscription` sans limite ; CORS annonçait l'en-tête interne `X-Tutor-Internal-Secret`. | Corrigé. |
| Faible | Supabase | `user_progress.state` sans borne de taille ; `beta_feedback` sans révocation explicite. | Contrainte 2 Mo (`not valid`, n'affecte pas l'existant) et `revoke` ajoutés à `schema.sql`. |
| Moyen (inhérent) | Frontend | Le verrou Premium des collections/exercices avancés est côté navigateur : le contenu est dans `data.js` public, `isPremium` est modifiable dans la console. Aucune donnée de paiement n'est en jeu ; le tuteur IA et Proof, eux, sont verrouillés côté serveur. | Non corrigé (nécessiterait de servir ce contenu depuis un serveur). Décision produit. |
| Moyen (décision) | Stripe | Remboursements (`charge.refunded`) et litiges (`charge.dispute.created`) ne retirent pas Premium : l'accès dure tant que l'abonnement Stripe est actif. `past_due` coupe Premium immédiatement ; un abonnement résilié reste actif jusqu'à la fin de période payée + 3 jours de grâce. | Non modifié : politique commerciale à valider. |
| Faible | CSP | `script-src 'unsafe-inline'` (scripts inline dans `app.html`), `connect-src https:` (nécessaire à l'import de PDF par lien), pas de `frame-ancestors` (impossible en balise meta sur GitHub Pages). Jetons Supabase en `localStorage` (standard supabase-js). | Non modifié : compatibilité. |
| Faible | CI | Actions GitHub épinglées par tag, pas par SHA ; `render-manim.yml` a `contents: write` (limité à `main`, aucune entrée utilisateur interpolée). | Non modifié. |

Points vérifiés sans défaut : signature du webhook (corps brut, tolérance 5 min, comparaison constante), rejeu/désordre des webhooks (état toujours relu chez Stripe), prix choisis côté serveur via variables, `success_url` n'accorde rien, client/abonnement toujours issus du compte authentifié, résiliation via l'abonnement enregistré côté serveur, routes de quota protégées par secret interne, mode test bloqué, erreurs publiques génériques, corps de requête bornés, `richText` échappe avant balisage, aucun `service_role` côté client, aucune dépendance npm.

## Fichiers modifiés
`backend/worker.js`, `backend/tutor-worker.js`, `backend/schema.sql`, `backend/migrations/2026-12-verifier-droits-quota-tuteur.sql` (nouveau), `backend/TUTEUR.md`, `tests/billing.test.cjs`, `tests/plans.test.cjs`, `tests/tutor.test.cjs`, `tests/unit.test.cjs`, ce rapport.

## Tests
`node --test tests/*.test.cjs` : 123 réussis, 0 échec (5 nouveaux : comptes anonymes/non confirmés, limite de débit Premium, schéma du quota, CORS). `adaptive-engine/tests.js` et `scripts/validate-content.cjs` réussis. Les Workers sont testés avec Stripe/Supabase/OpenAI **simulés** ; rien n'a été exécuté contre les vrais services. Non testés : RLS réelle avec deux comptes, webhook réel Stripe (CLI), cycle remboursement/litige.

## Actions pour toi (rien n'a été déployé)
1. **Supabase** : exécute la partie A de `backend/migrations/2026-12-verifier-droits-quota-tuteur.sql`. Si `anon_peut_executer` ou `connecte_peut_executer` vaut `true`, exécute la partie B (droits seulement, aucune donnée supprimée) et considère les compteurs existants comme potentiellement falsifiés.
2. **Supabase Auth** : confirmation d'e-mail activée, connexions anonymes désactivées, CAPTCHA (Turnstile) sur l'inscription, politique de mot de passe (le client n'exige que 8 caractères).
3. **Déployer** `worker.js` et `tutor-worker.js` après relecture (ces changements refusent les comptes non confirmés : vérifie un compte réel avant).
4. **Cloudflare** : règle Rate limiting sur `/api/tutor` et `/api/checkout` (le compteur en mémoire est par instance) ; vérifier que `ALLOWED_ORIGIN` est défini sur les deux Workers.
5. **Stripe** : vérifier que les 4 prix correspondent à 5,99 / 6,99 / 49,99 / 59,99 € (le code lit les montants dans Stripe, pas dans le dépôt ; l'énoncé de mission parle de 5,99/49,99, l'application propose quatre formules) ; décider de la politique remboursement/litige et ajouter `charge.dispute.created` si besoin ; tester avec Stripe CLI sur un Worker de test.
6. **Juridique** (à valider avec un professionnel) : engagement 12 mois sans résiliation, reconduction annuelle, droit de rétractation, mentions légales et identité du responsable de traitement (`privacy.html` §6 incomplet), fournisseur IA (OpenAI) et sa durée de conservation, conservation Stripe après suppression de compte.

## Risques restants
Configuration réelle de Supabase/Stripe/Cloudflare non vérifiée ; limite de débit en mémoire contournable en changeant d'instance ; contenu Premium statique public ; consentement/transfert de données vers le fournisseur IA à documenter.
