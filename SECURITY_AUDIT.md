# Audit de sécurité MathEvo — 27 décembre 2026

Périmètre : code du dépôt (`backend/worker.js`, `backend/tutor-worker.js`, `backend/schema.sql`, frontend, workflows, dépendances).
**Non vérifié** : la configuration réelle de Stripe, de Supabase (RLS en production) et de Cloudflare, auxquels cet audit n'a pas accès. Rien n'a été déployé, aucune donnée réelle n'a été lue ni modifiée.

## 1. Résumé

Le socle est **sain** : les points les plus délicats (signature des webhooks, relecture de l'état chez Stripe, Premium décidé côté serveur, tarifs choisis côté serveur, aucun secret dans le dépôt, échappement HTML) sont déjà bien traités et couverts par des tests. Niveau de risque global : **moyen**. Un défaut réel de gravité élevée (XSS stocké visant l'espace propriétaire) a été corrigé ; le risque principal restant est financier (coût du tuteur IA, politique de remboursement) et dépend de réglages que vous seul pouvez faire.

## 2. Vulnérabilités et points d'attention

| # | Gravité | Composant | Constat (preuve) | État |
|---|---|---|---|---|
| 1 | **Élevée** | `/api/coach/thread` + `coaching.js` (espace propriétaire) | Les « photos » d'une copie n'étaient pas contrôlées côté serveur (`payload` libre, 1,5 Mo). L'espace propriétaire les injecte dans `<a href>` / `<img src>` : une adresse `javascript:` envoyée par un abonné Élite s'exécute dans la session du propriétaire (qui a accès aux routes `/api/coach/admin/*`) ; une adresse https tierce révèle son IP. | **Corrigé** (serveur : `data:image/(jpeg\|png\|webp);base64` uniquement, 3 max ; client : filtre identique). Tests ajoutés. |
| 2 | **Moyenne** | `tutor-worker.js` | Aucune limite par compte : un compte Premium (ou un jeton copié) pouvait enchaîner des appels Gemini avec des images de 8 Mo, donc coût non borné. | **Atténué** : 30 appels / 10 min et 10 photos / 10 min par compte, 413 immédiat si `Content-Length` > 9 Mo. Limite *par instance* du Worker : voir « Actions » pour la limite exacte. |
| 3 | **Moyenne** | `schema.sql` / `/api/account/delete` | La table `ai_message_usage` et les fonctions `reserve_ai_message` / `release_ai_message` sont utilisées par le Worker mais **absentes de `schema.sql`**. Si elles n'existent pas en production, la suppression de compte échoue (HTTP 500) : droit à l'effacement non garanti. Les droits d'exécution des fonctions ne sont pas versionnés. | **Corrigé dans le fichier** (table, RLS, fonctions `security definer`, `execute` réservé au service role). **À exécuter par vous** (migration). |
| 4 | **Moyenne** | Webhook Stripe | Seuls les évènements d'abonnement sont traités. Un remboursement (`charge.refunded`) ou une contestation (`charge.dispute.created`) ne retire pas Premium : l'accès dure jusqu'à la fin de période si vous ne résiliez pas l'abonnement dans Stripe. | **Non modifié** : c'est une décision commerciale (voir « Décisions »). |
| 5 | **Moyenne** | Prix | Le code et l'application affichent **14,99 € / 16,99 € / 125,99 € / 144,99 €** (Premium), 39,99 € (Coach), 80 € (Élite), alors que votre demande indique 5,99 €/mois et 49,99 €/an. Le montant réellement facturé est celui du `price_…` Stripe configuré dans Cloudflare : impossible à vérifier d'ici. Le texte « 16,99 € » est aussi codé en dur dans `worker.js` (essai gratuit) et `plans.js`. | **Non modifié**. À trancher par vous. |
| 6 | Faible | Limites de débit (`rateLimit`, `/api/subject`, `/api/parent/*`) | Compteurs en mémoire propres à chaque instance Cloudflare : contournables en répartissant les requêtes. | Limite acceptée en « au mieux » ; règle Cloudflare recommandée. |
| 7 | Faible | `/api/subject` | Tout compte gratuit peut faire télécharger un PDF/image (≤ 20 Mo, 60/h/instance) par le Worker : usage comme relais. Protections SSRF présentes (HTTPS, pas d'IP, domaines réservés, redirections revérifiées, aucun cookie). | Non modifié (choix produit documenté dans le code). |
| 8 | Faible | `/api/parent/send`, envoi hebdomadaire | Un abonné Coach/Élite peut faire envoyer un e-mail (avec son prénom saisi librement) à n'importe quelle adresse ; limité à 3 / 10 min / instance. Risque d'abus de votre domaine d'envoi. | Non modifié ; confirmation du parent (double opt-in) recommandée. |
| 9 | Faible | Essai gratuit | L'éligibilité se base sur le compte Stripe lié à l'e-mail : de nouveaux comptes obtiennent de nouveaux essais. | Non modifié (activer Stripe Radar / limiter par empreinte de carte si abus constaté). |
| 10 | Faible | CSP et en-têtes | La CSP est dans une balise `<meta>` : `script-src 'unsafe-inline'` et `connect-src https:` sont larges, `frame-ancestors` / `X-Frame-Options` ne sont pas applicables via `<meta>` (clickjacking possible). Les jetons Supabase sont dans `localStorage` (comportement standard de supabase-js) : un XSS les exposerait. | Non modifié (changer la CSP demande de retirer les scripts inline : risque de casse). En-têtes proposés plus bas. |
| 11 | Faible | Dépendances `mobile/` | `npm audit` : `tar` (critique) et `canvas`/`@mapbox/node-pre-gyp` (outils de compilation, non livrés à l'utilisateur) ; `pdfjs-dist` 3.11.174 concerné par la faille d'exécution de code via PDF piégé, **déjà neutralisée** par `isEvalSupported:false` (`app.js:1283`, `sujets.js:132`) et SRI sur le script. Aucune dépendance côté site web (pas de `package.json` racine). | Non modifié : la montée de version de `pdfjs-dist` (v4, modules ES) est un changement majeur à tester. |
| 12 | Faible | Workflows GitHub | `ios.yml` n'avait pas de `permissions`. | **Corrigé** (`contents: read`). |
| 13 | Info | Fonctions « Premium » côté navigateur | Contrôles, sujets, impression : verrous uniquement dans le navigateur (le contenu est statique et public). Aucun impact sur l'IA, le coaching et le suivi parents, qui sont contrôlés par le serveur. | Accepté. |
| 14 | Info | Résiliation / engagement | Formule « avec engagement 12 mois » : résiliation bloquée par le serveur et par un portail Stripe sans bouton d'annulation. L'annulation en ligne est sinon possible (`/api/portal`, `flow=cancel`) et l'accès reste ouvert jusqu'à la fin de la période payée. | Non modifié : **validation juridique** (consommateurs, résiliation en ligne, rétractation, reconduction tacite). |

### Ce qui a été vérifié et fonctionne (preuve : code + tests existants `tests/billing.test.cjs`, `plans.test.cjs`, `coach.test.cjs`)
- Webhook : signature HMAC sur le corps brut, tolérance 5 min, comparaison à durée constante, corps ≤ 1 Mo ; faux webhook → 400.
- Idempotence et désordre : chaque évènement relit l'abonnement chez Stripe (rejouer ou inverser l'ordre ne change rien) ; un ancien abonnement ne remplace pas un plus récent.
- Premium = statut `active`/`trialing` + prix connu + échéance non dépassée (+3 jours de grâce) ; `past_due`, `unpaid`, `canceled`, `incomplete` refusés. En mode Stripe test, personne n'est Premium sauf `ALLOW_TEST_MODE=true`.
- Prix et produits choisis côté serveur (liste fermée `PLANS`, identifiants lus dans les variables Cloudflare) ; utilisateur lu depuis le jeton Supabase, jamais depuis le corps de la requête ; l'abonnement à résilier est relu côté serveur.
- Double achat refusé (409) ; CORS limité à `ALLOWED_ORIGIN` ; erreurs génériques (aucun détail Stripe/Supabase renvoyé).
- Supabase : RLS activée sur toutes les tables du schéma ; `user_subscriptions` en écriture réservée au service role ; tables de coaching fermées au navigateur ; le client n'utilise que `select/insert/update` sur `user_progress`.
- Tuteur : jeton Supabase vérifié, Premium vérifié via le Worker de facturation, rôles limités à `user`/`assistant`, taille du texte et des images bornée, erreurs du fournisseur masquées.
- Aucune clé secrète dans l'arbre ni dans l'historique git (recherche par motifs `sk_live`, `whsec_`, `sb_secret_`, `AIza…`, clé Resend, etc.). La clé `sb_publishable_…` de `config.js` est publique par conception.
- HTML : les données serveur affichées passent par `esc()` ; le rendu du tuteur échappe avant mise en forme.

## 3. Fichiers modifiés

- `backend/worker.js` : `cleanPhotos()` (photos de copie), `Object.hasOwn` sur le type de demande, charge utile non tableau.
- `coaching.js` : l'espace propriétaire n'affiche que des images `data:image/…`.
- `backend/tutor-worker.js` : `throttle()` (par compte), contrôle de `Content-Length`.
- `backend/schema.sql` : bloc final (quota IA, RLS, retrait des droits inutiles) — **non exécuté**.
- `.github/workflows/ios.yml` : `permissions: contents: read`.
- `app.html`, `sw.js` : numéros de version (`node scripts/version.cjs`) pour que `coaching.js` soit rechargé.
- `tests/securite.test.cjs` : 8 tests de non-régression.
- `SECURITY_AUDIT.md` : ce rapport.

## 4. Tests

- Exécutés : `node --test tests/*.test.cjs` → **750 réussis, 0 échec** (742 existants + 8 nouveaux) ; `node adaptive-engine/tests.js`, `node adaptive-engine/integration-tests.js`, `node scripts/validate-content.cjs` : OK ; vérification de syntaxe des deux Workers : OK.
- Les 8 nouveaux tests couvrent : photos `javascript:` / https / SVG / HTML / plus de 3 refusées et rien d'enregistré ; types de demande `constructor`/`__proto__` refusés ; limite de 30 appels et de 10 photos par compte au tuteur ; corps annoncé trop gros refusé avant lecture ; absence de compte → 401 sans appel à l'IA ; rôle `system` du navigateur ignoré ; contenu de `schema.sql` (RLS, droits des fonctions).
- **Non exécutés** (pas d'accès à vos services, et interdits en production) : RLS réelle avec deux comptes, webhooks Stripe réels, quotas du tuteur en production. Procédures ci-dessous.

## 5. Actions pour vous

1. **Confirmer les prix** : ouvrez Stripe > Catalogue produits et comparez chaque `price_…` avec les variables Cloudflare (`STRIPE_PRICE_*`) et avec 14,99 / 16,99 / 125,99 / 144,99 / 39,99 / 80 € affichés dans l'application. Si la grille 5,99 €/49,99 € est la bonne, dites-le-moi : il faudra modifier `plans.js`, `account.js`, `premium-preview.js`, `app.html`, `locales-extra.js` et `worker.js` ensemble (un test doit alors les garder cohérents).
2. **Migration SQL** (après accord) : dans Supabase > SQL Editor, vérifiez d'abord si `ai_message_usage`, `reserve_ai_message` et `release_ai_message` existent déjà (`select proname from pg_proc where proname like '%ai_message%';`). Si oui, comparez leur contenu avant d'exécuter le dernier bloc de `backend/schema.sql` ; sinon exécutez-le.
3. **Vérifier la RLS en production** (deux comptes de test) : connecté en A, avec la clé publique, `select * from user_progress` ne doit renvoyer que A ; un `update … where user_id = <B>` doit toucher 0 ligne ; `insert into user_subscriptions …` doit être refusé ; `rpc/reserve_ai_message` doit être refusé (401/403/404). Contrôle global : `select tablename from pg_tables where schemaname='public' and not rowsecurity;` doit être vide.
4. **Limite de débit durable** : Cloudflare > Sécurité > WAF > Règles de limitation de débit : `/api/tutor` (ex. 30 requêtes / 10 min par IP), `/api/checkout`, `/api/portal`, `/api/account/delete`, `/api/feedback`, `/api/parent/summary`. Prévoyez aussi un **plafond de dépense** dans la console Google (Gemini).
5. **Déployer** : les Workers ne se mettent pas à jour par un simple push (`backend/README.md`). Après relecture, déployez `worker.js` et `tutor-worker.js`, et publiez le site, quand vous le décidez.
6. **Remboursements / contestations** : dites-moi si Premium doit être coupé à la contestation ou au remboursement ; j'ajouterai alors les évènements `charge.dispute.created` / `charge.refunded` au webhook (et à l'abonnement déclaré dans Stripe). Entre-temps, résiliez l'abonnement dans Stripe lors d'un remboursement.
7. **Stripe** : activez la signature sur un webhook dédié au Worker de production, vérifiez les évènements cochés (`README`), et que la clé de production n'est **pas** en `sk_test_`. Surveillez Stripe Radar.
8. **Juridique** : faire valider CGV, mentions légales, politique de confidentialité, droit de rétractation (contenu numérique), résiliation en ligne, engagement de 12 mois et reconduction annuelle. Je ne garantis aucune conformité.
9. **En-têtes HTTP** (si le site est servi par Cloudflare, par un fichier `_headers` — hébergement non confirmé d'ici) : `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Content-Security-Policy: frame-ancestors 'none'` (ajoutez `X-Frame-Options: DENY`) ; pour l'application iOS, les pages encapsulées ne sont pas concernées.
10. **Rotation** : aucune clé exposée n'a été trouvée, donc aucune rotation n'est nécessaire à ce stade.

## 6. Risques restants

- RLS, variables Cloudflare et configuration Stripe réelles non vérifiées.
- Limites de débit « au mieux » tant que la règle Cloudflare n'est pas posée.
- CSP permissive (`unsafe-inline`) : un XSS futur aurait un impact plus grand, d'où l'importance de garder `esc()` partout.
- Données personnelles : e-mail dupliqué dans `coach_threads.user_email`, e-mail du parent, résumé de progression, retours utilisateurs — supprimés avec le compte ; le client Stripe (facturation) n'est pas supprimé (conservation légale à confirmer). Journaux Cloudflare : ne reçoivent pas les conversations du tuteur (seuls le statut et le message d'erreur du fournisseur d'IA sont écrits).
- Pas d'export des données personnelles en libre-service (droit d'accès) : à prévoir ou à traiter sur demande.
- `pdfjs-dist` 3.x et dépendances de build `mobile/` à mettre à jour lors d'une prochaine version iOS.
