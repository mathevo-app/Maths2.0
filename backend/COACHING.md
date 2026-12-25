# MathEvo Coach et Élite : mise en service

Trois abonnements : **Premium** (inchangé, 14,99 €/mois avec engagement, 16,99 € sans), **Coach** (39,99 €/mois) et **Élite** (80 €/mois), sans engagement. Offre de lancement : les 10 premiers clients de chaque abonnement à −80 %.

L'application est prête (aucun code à modifier). Tant que `salesEnabled:false` dans `config.js`, rien ne s'achète : les cartes affichent « Bientôt disponible ». Pour essayer tout l'espace Coaching sans compte : ouvrir `app.html?coachDemo=1`.

## 1. Supabase
Exécuter la fin de `schema.sql` (section « Coaching ») dans SQL Editor : tables `coach_threads`, `coach_live_sessions`, `coach_live_registrations`, `parent_links`. Elles sont fermées au navigateur ; seul le Worker y accède.

Tant que ces tables manquent, la page « Suivi parents » affiche « Le service de suivi ne répond pas », l'espace Coaching aussi, et la suppression d'un compte échoue (le Worker efface aussi ces tables). Pour vérifier : ouvrir `https://mathevo-billing.mathevoapp.workers.dev/api/parent/summary?t=` suivi de 48 zéros. « Lien invalide ou désactivé » : la table existe. « Le service a rencontré une erreur » : elle manque.

## 2. Stripe
1. Créer deux prix récurrents mensuels : **Coach 39,99 €** et **Élite 80 €**.
2. Créer trois coupons « 80 % de réduction » avec **max_redemptions = 10** : un pour Premium, un pour Coach, un pour Élite. Choisir la durée (une fois, quelques mois ou pour toujours) : c'est à toi de la fixer ; le texte de l'application dit seulement « −80 % ».
3. Portail client Stripe : autoriser le **changement d'offre** entre les trois produits (sinon un abonné Premium ne peut pas passer à Coach sans résilier).

## 3. Cloudflare (Worker `mathevo-billing`)
Ajouter les variables :

| Variable | Valeur |
|---|---|
| `STRIPE_PRICE_COACH_MONTHLY` | identifiant `price_…` du prix Coach |
| `STRIPE_PRICE_ELITE_MONTHLY` | identifiant `price_…` du prix Élite |
| `STRIPE_COUPON_PREMIUM`, `STRIPE_COUPON_COACH`, `STRIPE_COUPON_ELITE` | identifiants des trois coupons (facultatif : sans coupon, pas de réduction) |
| `OWNER_USER_IDS` | ton identifiant de compte (déjà prévu) : tu as accès à tout et à l'**espace Fabien** (onglet du Coaching) |
| `RESEND_API_KEY`, `REPORT_EMAIL` | facultatifs : e-mails de réponse aux élèves, alerte à chaque demande |
| `MAIL_FROM` | facultatif, pour écrire aux parents : une adresse d'un domaine vérifié chez Resend, par exemple `MathEvo <suivi@mondomaine.fr>`. Sans elle, Resend n'accepte d'écrire qu'au propriétaire du compte, et l'application ne propose pas l'envoi par e-mail |

Redéployer ensuite `backend/worker.js` **à la main** (les Workers ne suivent pas les pushs). Pour l'e-mail hebdomadaire aux parents (avec `MAIL_FROM`) : ajouter un **déclencheur cron** au Worker (ex. `0 16 * * 5`, le vendredi).

## 4. Ouvrir la vente
Le passage à `salesEnabled:true` active aussi les limites de la version gratuite (un contrôle par semaine, sept sujets complets sur treize, pas d'impression) : voir « Gratuit et Premium » dans le README. Prévenir les élèves quelques jours avant.

Mettre `salesEnabled:true` dans `config.js` seulement quand le médiateur, les CGV et les mentions légales sont prêts (voir BETA_LAUNCH_CHECKLIST.md). Les CGV doivent décrire Coach et Élite : quotas (5 / 15 questions par mois, 1 bilan, 1 copie), délais de réponse (48 h / 24 h) et **les conditions de la garantie progression** (texte dans `plans.js`, constante `GUARANTEE`). La politique de confidentialité décrit déjà le suivi des parents (`privacy.html#parents`) ; elle doit encore mentionner les copies photographiées envoyées à Fabien.

## 5. Ce que tu fais au quotidien
Onglet **Espace Fabien** (Coaching) : tu vois les questions, demandes de bilan, copies et demandes de garantie en attente, tu réponds (date et lien de visio pour un bilan, note sur 20 pour une copie, mot pour les parents), et tu programmes les séances en direct (lien, replay).

## 6. Le suivi des parents
Une petite application à part, dans `parents/` (sa page, son manifeste, ses icônes, son hors ligne), réservée à Coach et Élite.

- **Côté élève** : page « Suivi parents » (`suivi.js`). L'élève crée le lien, le partage, voit exactement ce que voient ses parents, change de lien ou le coupe. Tant que le lien est actif, le résumé part tout seul quand il travaille : au plus une fois toutes les cinq minutes, et quand il quitte l'application.
- **Côté parent** : quatre écrans (en bref, chapitres, contrôles, aider), en six langues, installable sur l'écran d'accueil. Chaque chapitre a sa phrase « en clair » (`parents/notions.js`) : un nouveau chapitre doit avoir la sienne, `tests/suivi.test.cjs` le vérifie.
- **Essayer** : `parents/?demo=1` (élève fictif, signalé comme tel), ou `app.html?coachDemo=1` pour le côté élève. Les anciens liens `parent.html?t=…` mènent à la nouvelle adresse.
- **Sécurité** : lien secret de 48 caractères, révocable. Le Worker vérifie Coach ou Élite à la création, à chaque envoi et à chaque lecture ; sans abonnement, le lien est en pause. Voir ou couper son lien reste possible après la fin de l'abonnement.
- **Ancien Worker** (avant le 25 déc. 2026) : tout marche, avec moins de détails. Le calendrier des 7 jours, « Semaine après semaine », le nombre de chapitres acquis et le détail du prochain contrôle restent masqués jusqu'au redéploiement. Surtout, l'ancien ne demande que « un abonnement », Premium compris, et ne met pas le lien en pause quand l'abonnement s'arrête : à redéployer avant d'ouvrir la vente.

## Ce qui n'est pas automatique
- La garantie est **examinée par toi** : l'application vérifie les conditions et envoie le dossier, le geste commercial (mois offert) se fait dans Stripe.
- Les quotas du Worker et ceux affichés dans l'application (`plans.js`) doivent rester identiques.
