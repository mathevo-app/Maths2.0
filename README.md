# MathEvo — Learning Studio

## Présentation
MathEvo est une application web progressive (PWA) en français pour apprendre, pratiquer et visualiser les mathématiques de la 3ème à la prépa.

- La racine du site (`index.html`) renvoie directement vers l'application.
- \`app.html\` ouvre directement l'espace de travail.
- `landing.html` renvoie aussi vers l'application (anciens liens).
- Le manifeste PWA ouvre l'espace de travail lorsqu'un utilisateur lance l'application installée.

## Contenu pédagogique actuel
- **76 notions**, de la 3ème à la prépa Spé.
- **2 253 exercices** avec indices et correction en étapes, dont 511 avancés et 311 problèmes complets (`problemes-*.js`), et **571 flashcards**.
- **Entraînement infini** : 358 compétences, pour les 76 notions, dont les questions sont fabriquées à la demande et corrigées tout de suite (`entrainement*.js`).
- **Contrôles blancs** tirés de l'entraînement : copie chronométrée, notée sur 20, corrigée au stylo rouge, refaite avec d'autres nombres et imprimable (`controles.js`).
- **Carnet d'erreurs** : chaque question manquée revient après 1, 3 et 7 jours (`carnet.js`).
- **76 fiches de révision** (697 formules et propriétés), avec un formulaire où chercher, un mode « Me tester » et l'impression (`fiches*.js`).
- **65 démonstrations** à reconstituer, avec des intrus expliqués (`preuves*.js`).
- **13 sujets blancs** complets avec corrigé, barème et auto-notation (`sujets-blancs.js`, `sujets-blancs-2.js`), et un atelier pour travailler sur un sujet trouvé en ligne (`sujets.js`).
- **62 expériences** au laboratoire visuel, du collège à la prépa ; chaque notion mène à la sienne (`lab/`).
- **9 vidéos Manim** placées dans les cours concernés et sous les expériences du labo (description dans `videos.js`).
- Parcours de révision espacée, suivi de progression, sauvegarde locale, import et export JSON, tuteur IA facultatif.

Les corrections sont structurées dans l'interface à partir des réponses rédigées ; leur exactitude mathématique et leur niveau de détail doivent encore faire l'objet d'une relecture pédagogique indépendante avant une commercialisation.

## Gratuit et Premium
- **Gratuit** : cours, fiches, démonstrations, laboratoire, entraînement infini, exercices faciles et intermédiaires, carnet d'erreurs, défis, interros éclair sans limite, un contrôle ou un devoir par semaine (du lundi au dimanche) et sept sujets complets.
- **Premium** ajoute : contrôles et devoirs sans limite, les six autres sujets complets (`premium: true` dans `sujets-blancs-2.js`), l'impression, les exercices avancés et les fonctions d'IA.
- `config.js` décide quand ces limites s'appliquent. Vente fermée (`salesEnabled:false`) et `premiumOffert:true` : contrôles, sujets et impression restent ouverts à tous, avec la mention « Premium, offert en ce moment ». Vente ouverte, ou `premiumOffert:false` : la version gratuite est limitée.
- **Réservé quoi qu'il arrive**, vente fermée comprise : le suivi des parents (Coach et Élite). `acces.js` (`droitDe`, `demande`) distingue un refus certain d'une réponse pas encore arrivée ou d'un service muet : on ne dit jamais « il faut un abonnement » à un abonné parce que le serveur tarde. Le dernier accès confirmé vaut 7 jours, pour le hors ligne.
- Pour voir la version limitée en local : `app.html?essai=gratuit`. Le nombre de contrôles par semaine est `PAR_SEMAINE` dans `acces.js` ; le tableau de la page Abonnements (`plans.js`) doit annoncer la même chose, `tests/acces.test.cjs` le vérifie.

## Navigation et expérience
- Les cours sont organisés par domaine, niveau et notion ; chaque chapitre se travaille en quatre étapes : comprendre, s'entraîner, approfondir, se tester (`parcours.js`).
- L'accueil propose la question du jour, l'objectif et le plan de travail jusqu'au prochain contrôle (`accueil.js`, `agenda.js`).
- La recherche (Ctrl + K) trouve un chapitre, une formule, une compétence, un exercice, une démonstration ou une expérience (`recherche.js`).
- Un défi envoyé à un ami contient les mêmes questions et le score à battre ; tout tient dans le lien, rien ne passe par un serveur (`defis.js`).
- Chaque fiche de cours distingue définitions, propriétés, théorèmes/démonstrations, exemple, méthodes et erreurs classiques.
- Les prérequis permettent de naviguer directement vers les notions nécessaires.
- Les exercices proposent deux indices ou plus et une correction découpée en étapes.
- Les niveaux Terminale, L1, L2 et approfondissement sont accessibles dans les sélecteurs lorsqu'ils contiennent du contenu.

## Déploiement GitHub Pages
1. Publier la branche principale à la racine du dépôt.
2. Conserver à la racine les ressources \`data.js\`, \`curriculum.js\`, \`app.js\`, \`style.css\`, \`config.js\` et \`sw.js\`.
3. Après déploiement, recharger avec Ctrl+F5 si une ancienne version reste en cache.
4. Vérifier le workflow GitHub Actions et tester les parcours sur ordinateur et mobile.

## Comptes, synchronisation et paiements
L'interface de compte et le pont Supabase/Cloudflare sont préparés dans le dépôt, mais les comptes et la synchronisation restent désactivés dans \`config.js\`. Aucun paiement ni abonnement n'est actif. Les offres et tarifs visibles sont des propositions, pas une vente disponible.

Ne jamais placer une clé service-role Supabase, une clé secrète Stripe ou un secret webhook dans le code client ou dans le dépôt.

## Données et confidentialité
La progression, les tentatives, les révisions et les brouillons sont stockés dans le navigateur via \`localStorage\`. Ils ne sont pas synchronisés entre appareils et peuvent être perdus si le stockage du navigateur est effacé.

Le tuteur IA transmet les messages et, le cas échéant, les images au Worker Cloudflare configuré. Le fournisseur de modèle, les durées de conservation et les modalités de traitement doivent être confirmés dans la configuration réelle et dans les conditions des prestataires.

Consulter :
- [Politique de confidentialité](privacy.html)
- [Mentions légales](legal.html)

## Conditions à satisfaire avant commercialisation
- Tester chaque parcours et chaque bouton dans les navigateurs et appareils cibles.
- Faire relire les cours, exercices, corrections et animations par un enseignant ou un spécialiste.
- Vérifier les quatre fichiers vidéo avec ffprobe (résolution, fréquence d'images, durée, poids) avant toute mention de qualité 4K/60 FPS.
- Compléter les mentions légales, la politique de confidentialité, les coordonnées de contact et les informations relatives aux sous-traitants.
- Définir le support utilisateur, les conditions d'utilisation et les modalités de traitement des demandes de suppression.
- Configurer et tester comptes/synchronisation si ces fonctions sont proposées au lancement.
- Définir les offres et le paiement seulement après validation du produit et de ses obligations.

Cette version est une bêta technique avancée, mais pas encore prête pour une ouverture publique large ni une commercialisation. Suivre la [checklist de préparation à la bêta](BETA_LAUNCH_CHECKLIST.md). Le déploiement technique ne vaut pas validation pédagogique, juridique ou commerciale.

## Organisation du code

| Fichier | Responsabilité |
| --- | --- |
| `app.js` | Vues, navigation, cours, exercices, révisions, tuteur. |
| `accueil.js`, `agenda.js` | Page du jour : question, objectif, programme du niveau ; date et chapitres du prochain contrôle. |
| `parcours.js`, `chapitres.js` | Les quatre étapes d'un chapitre ; bibliothèque des chapitres, partagée par plusieurs pages. |
| `entrainement.js`, `entrainement-lycee.js`, `entrainement-sup.js`, `entrainement-plus-*.js` | Moteur et catalogue de l'entraînement infini (fonctions pures). |
| `entrainement-page.js` | Page de l'entraînement, question et correction. |
| `controles.js`, `carnet.js`, `defis.js`, `impression.js` | Contrôles blancs, carnet d'erreurs, défis par lien (et petites fenêtres), impression. |
| `acces.js`, `plans.js`, `premium-preview.js` | Limites de la version gratuite, services réservés (suivi des parents), contenu des abonnements, page Abonnements. |
| `suivi.js`, `suivi.css` | Suivi des parents côté élève : résumé de la progression, envoi automatique, page « Suivi parents ». Styles des fenêtres d'abonnement. |
| `parents/` | Application des parents : page, textes en six langues, phrases « en clair », hors ligne. `parent.html` y redirige les anciens liens. |
| `avis.js`, `avis.css` | Page « Avis » : note en étoiles, avis publiés, relecture par le compte propriétaire. Aucun Worker : fonctions `avis_*` de la base, tables `app_reviews` et `app_owners` (bloc « Avis » de `backend/schema.sql`, qui dit aussi comment désigner le compte relecteur). Essai en local, avec des avis fictifs : `app.html?avisDemo=1#avis` (`avisDemo=fabien` pour la relecture). |
| `derive/` | L'ancien jeu DÉRIVE, retiré le 27 déc. 2026 : il ne reste qu'une redirection et un service worker qui efface la copie hors ligne des appareils. |
| `fiches.js`, `fiches-page.js`, `fiches-{college,lycee,sup}.js` | Fiches de révision : lecture et recherche, page, contenus. |
| `preuves.js`, `preuves-page.js`, `preuves-contenu.js` | Démonstrations à reconstituer. |
| `revisions.js`, `progression.js`, `recherche.js` | Page Révisions, page « Ma progression », recherche partout. |
| `clavier.js` | Clavier mathématique : touches et réponse en LaTeX, pavé sur téléphone. |
| `sujets.js`, `sujets-blancs.js`, `sujets-blancs-2.js` | Import et découpage de sujets, sujets blancs corrigés. |
| `schemas.js`, `schemas-lycee.js`, `schemas-sup.js` | Schémas des cours : moteur de figures (SVG et étiquettes LaTeX) et figures par notion. |
| `math-render.js`, `formules.js`, `lignes.js` | Rendu des textes et des formules ; détection des maths écrites en texte ordinaire ; retour à la ligne des formules trop larges. |
| `lab-loader.js`, `lab/` | Labo visuel chargé à la demande : calculs (`math.js`), moteur 2D/3D (`plot.js`), interface (`shell.js`), expériences. |
| `store.js` | Sauvegarde locale, copies de secours, règle de synchronisation ; écarte les valeurs inattendues au chargement. |
| `locales.js`, `locales-extra.js`, `locales-atelier.js` | Traductions de l'interface (six colonnes : fr, en, es, pt, de, it). |
| `account.js` | Comptes, abonnement, synchronisation. |
| `adaptive-engine/`, `adaptive-ui.js` | Parcours adaptatif et bilans Proof. |
| `backend/` | Worker de paiement et schéma SQL (déploiement séparé). |

`app-notebook.html` et `landing.html` ne sont plus que des redirections. Après toute modification d'un fichier, lancer `node scripts/version.cjs` : les numéros de version et la liste des fichiers hors ligne sont calculés d'après le contenu (le contrôle qualité vérifie leur cohérence). MathEvo et le suivi des parents ont chacun leur service worker et leurs caches (`mathevo-*`, `parents-*`) sur la même adresse : aucun n'efface ceux de l'autre.

**Habillage « Cahier ».** Les couleurs, polices et formes sont définies dans `cahier.css`, avec un thème clair et un thème nuit ; les pages plus récentes (contrôles, fiches, démonstrations, progression…) sont dans `atelier.css`, chargé en dernier. Les autres feuilles n'utilisent que ses jetons (`var(--surface)`, `var(--blue)`…) : ne pas y écrire de couleur en dur. Les polices (Inter et Playwrite France, licence OFL ; KaTeX pour les nombres du labo, licence MIT) sont dans `assets/fonts`.

## Tests

```bash
node scripts/validate-content.cjs
node adaptive-engine/tests.js
node adaptive-engine/integration-tests.js
node --test tests/*.test.cjs
```

Parcours navigateur : servir le dépôt sur `localhost`, puis ouvrir `/tests/e2e.html` (refuse tout autre hôte ; l'IA est simulée). Ils ne sont pas lancés par la CI.

## Contenus et MathEvo Proof

`course-revisions.js` et `exercise-revisions.js` contiennent la version de référence des démonstrations, contre-exemples, difficultés et nouveaux exercices ; ils sont chargés après les données d’origine. `proof-flow.js` gère la retranscription et sa confirmation, `tutor.js` les consignes du tuteur. MathEvo Proof reste en **bêta non validée** : voir `tests/proof-cases/README.md`.

## Tuteur, diagnostic et langues

- **Diagnostic ciblé** (`skills.js`, `skills-ui.js`) : six chapitres découpés en étapes, 38 questions corrigées automatiquement. Une bonne réponse ne vaut pas maîtrise. À faire relire par un enseignant.
- **Tuteur** (`tutor.js`, `tutor-tools.js`) : messages d'erreur, verdict « résultat / raisonnement », contrôle numérique des calculs annoncés par l'IA (ce n'est pas une preuve). Le serveur en ligne n'est pas dans ce dépôt ; une proposition non déployée est décrite dans `backend/TUTEUR.md`.
- **Langues** : seule la langue des explications du tuteur se choisit (français ou anglais, `state.prefs.tutorLanguage`). Pour la suite, garder quatre réglages indépendants : langue de l'interface, langue des explications, langue des contenus, programme (`state.adaptive.level`). L'interface et les contenus sont encore écrits en français dans le code ; les identifiants de notions, d'exercices et de questions sont indépendants de la langue et doivent le rester.



## Coach et Élite
Les abonnements Coach et Élite, l'espace Coaching et le suivi des parents sont décrits dans [COACHING.md](backend/COACHING.md).
