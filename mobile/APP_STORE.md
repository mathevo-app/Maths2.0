# MathEvo sur l'App Store

## Ce que contient la version iPhone et iPad

Elle est construite à partir du site (`npm run build`), avec ces différences imposées par les règles d'Apple :

| Règle | Choix fait |
|---|---|
| 3.1.1 : un contenu numérique payant passe par l'achat intégré d'Apple | Aucun achat, aucune mention de Premium ni de Stripe, exercices « Avancé » non inclus. Un abonnement pris sur le site n'ouvre rien dans l'application |
| 5.1.2 : accord avant tout envoi à une IA tierce | Aucune fonction d'IA (tuteur, Proof, examens et colles générés). Évite aussi l'interdiction de Gemini pour les moins de 18 ans |
| 2.2 : pas de version d'essai | Aucune mention « bêta » |
| 2.5.2 : pas de code téléchargé | MathJax, PDF.js, Supabase et la police sont dans l'application |
| 4.2 : plus qu'un site emballé | Fonctionne hors ligne, rappel de révision quotidien, partage natif, retour tactile |
| 5.1.1(v) : suppression du compte | « Mon compte » puis « Supprimer mon compte » |

Identifiant de l'application : `fr.mathevo.app` (définitif après le premier envoi ; il se change avant, dans `capacitor.config.json` et le projet Xcode).

## Ce qu'il te reste à faire

1. **Compléter les informations légales** (refus probable sinon) : `privacy.html` section 6 et `legal.html` contiennent encore « à renseigner ». Il faut un nom, une adresse électronique de contact et une adresse.
2. **S'inscrire à l'Apple Developer Program** (99 € par an) : <https://developer.apple.com/programs/enroll/>.
   En Europe, Apple demande aussi de déclarer si tu es un « professionnel » (DSA) ; dans ce cas tes coordonnées sont affichées sur la fiche.
3. **Créer l'identifiant** `fr.mathevo.app` (Certificates, IDs & Profiles), puis **l'application** dans App Store Connect.
4. **Créer une clé d'API** : App Store Connect → Users and Access → Integrations → App Store Connect API, rôle **Admin**. Télécharger le fichier `.p8` (possible une seule fois).
5. Sur GitHub → Settings → Secrets and variables → Actions, ajouter :
   `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (tout le contenu du fichier `.p8`). Ne jamais mettre ces valeurs dans le dépôt.
6. GitHub → Actions → **Application iPhone** → Run workflow, cocher « Envoyer ».
7. **Essayer sur un iPhone avec TestFlight** avant de soumettre : connexion, suppression de compte, signalement, rappel, ajout d'une photo, export.
8. Remplir la fiche ci-dessous, ajouter les captures (iPhone 6,9 pouces et iPad 13 pouces), puis soumettre.

## Fiche proposée

- **Nom** : MathEvo
- **Sous-titre** : Maths, de la 3ème à la prépa
- **Catégorie** : Éducation
- **Âge** : 4+
- **Mots-clés** : maths,mathématiques,prépa,lycée,terminale,exercices,révisions,analyse,algèbre,bac,licence
- **Adresse de confidentialité** : https://mathevo.mathevoapp.workers.dev/privacy.html
- **Adresse d'assistance** : une page avec ton adresse de contact (à créer à l'étape 1)

**Description**

> MathEvo t'accompagne en mathématiques, de la 3ème à la prépa.
>
> • Des cours structurés : définitions, propriétés et démonstrations
> • Plus de 1 700 exercices corrigés, faciles et intermédiaires
> • Un entraînement infini : les nombres changent, la correction est immédiate
> • Des contrôles blancs notés sur 20, et des fiches de révision
> • Un carnet d'erreurs et des révisions qui reviennent au bon moment
> • Un laboratoire visuel et des animations pour comprendre
> • Un suivi de ta progression, chapitre par chapitre
>
> Tout fonctionne hors ligne et sans compte. Un compte gratuit permet de retrouver ta progression sur tes autres appareils.

**Confidentialité de l'app (questionnaire)** : données collectées, liées à l'utilisateur, sans suivi publicitaire : adresse e-mail, nom (prénom), identifiant utilisateur, contenu utilisateur (progression, brouillons), assistance (signalements). Finalité : fonctionnement de l'application.

**Note pour l'examinateur**

> No account is required: tap "Passer" or continue as guest. The app is free, has no purchases and no generative AI. All content works offline. Native features: daily review reminder (Settings > Notifications), native share for backup export. Account deletion: "Mon compte" > "Supprimer mon compte".

## Plus tard : vendre Premium dans l'application

Il faudra l'achat intégré d'Apple (produits dans App Store Connect, greffon d'achat, vérification des reçus par le serveur). Pour le tuteur IA : un écran d'accord avant le premier envoi, et un fournisseur dont les conditions autorisent les mineurs.

Apple reste seul juge : une application construite à partir d'un site peut être refusée au titre de la règle 4.2.
