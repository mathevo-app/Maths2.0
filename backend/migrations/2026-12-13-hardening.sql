-- Mathevo — durcissement Supabase (audit de sécurité du 13/12/2026).
-- NON APPLIQUÉ : à relire puis exécuter par le propriétaire du projet dans Supabase > SQL Editor.
-- Idempotent : peut être rejoué. À essayer d'abord sur un projet Supabase de test.
-- Sauvegarde conseillée avant exécution (Database > Backups).

-- 1) Compteur de messages IA et fonctions associées : réservés au serveur (service role).
--    Ces objets existent dans le projet en ligne mais pas dans schema.sql : leurs droits n'étaient pas vérifiables depuis le dépôt.
--    Sans cette étape, un utilisateur connecté pourrait appeler la fonction depuis le navigateur (/rest/v1/rpc/...) avec un
--    identifiant arbitraire et épuiser ou réinitialiser le quota d'un autre compte.
do $$
begin
  if to_regclass('public.ai_message_usage') is not null then
    execute 'alter table public.ai_message_usage enable row level security';
    execute 'revoke all on public.ai_message_usage from anon, authenticated';
  end if;
  if to_regprocedure('public.reserve_ai_message(uuid)') is not null then
    execute 'revoke execute on function public.reserve_ai_message(uuid) from public, anon, authenticated';
    execute 'grant execute on function public.reserve_ai_message(uuid) to service_role';
  end if;
  if to_regprocedure('public.release_ai_message(uuid)') is not null then
    execute 'revoke execute on function public.release_ai_message(uuid) from public, anon, authenticated';
    execute 'grant execute on function public.release_ai_message(uuid) to service_role';
  end if;
end $$;

-- 2) Visiteurs non connectés : aucun accès direct aux tables (RLS les bloque déjà, ceci est une seconde barrière).
revoke all on public.user_progress, public.user_subscriptions, public.beta_feedback from anon;
-- Les retours ne sont écrits et lus que par le Worker (service role).
revoke all on public.beta_feedback from authenticated;
-- Un abonnement n'est que lisible par son propriétaire (politique RLS existante) ; jamais modifiable depuis le navigateur.
revoke truncate, references, trigger on public.user_subscriptions, public.user_progress from authenticated;

-- 3) Taille bornée des données écrites directement depuis le navigateur (évite le stockage abusif).
--    « not valid » : les lignes existantes ne sont pas contrôlées, les nouvelles écritures le sont.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'user_progress_state_size') then
    alter table public.user_progress add constraint user_progress_state_size check (pg_column_size(state) <= 5000000) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'beta_feedback_message_size') then
    alter table public.beta_feedback add constraint beta_feedback_message_size check (char_length(message) <= 4000) not valid;
  end if;
end $$;

-- Vérification manuelle conseillée ensuite (avec deux comptes de test A et B) :
--   * A ne lit pas la ligne de B dans user_progress ni user_subscriptions ;
--   * A ne peut ni insérer ni modifier user_subscriptions (erreur « permission denied ») ;
--   * A ne peut pas appeler rpc/reserve_ai_message (erreur « permission denied »).
