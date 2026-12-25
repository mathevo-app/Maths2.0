/* Configuration publique Mathevo.
   Renseigne ces valeurs après création du projet Supabase et déploiement du Worker.
   La clé anon Supabase est publique (les règles RLS protègent les données).
   Ne jamais placer ici SUPABASE_SERVICE_ROLE_KEY, STRIPE_SECRET_KEY ou un secret webhook. */
window.MATHS2_CONFIG={
 accountsEnabled:true, // Authentification Supabase activée.
 progressSyncEnabled:true, // Synchronisation de la progression entre appareils (compte connecté).
 supabaseUrl:"https://oppuxvbxojfqalbvchtq.supabase.co",
 supabaseAnonKey:"sb_publishable_MbjibQDvS64A08v5Qy-oww_uK8EFduq",
 salesEnabled:false, // Vente fermée : « Bientôt disponible » à la place des boutons d'achat. Passer à true pour l'ouvrir.
 premiumOffert:true, // Tant que la vente est fermée : contrôles sans limite, sujets n° 2 et impression ouverts à tous. false : réservés à Premium tout de suite. Sans effet une fois la vente ouverte.
 workerUrl:"https://mathevo-billing.mathevoapp.workers.dev"
};
