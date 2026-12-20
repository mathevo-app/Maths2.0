-- MathEvo — durcissement sécurité (audit du 20 déc. 2026). NON EXÉCUTÉ : à lancer par le propriétaire dans
-- Supabase > SQL Editor, après relecture. Chaque instruction est idempotente et sans effet sur les données.

-- 1) Quota gratuit du tuteur (table et fonctions absentes de schema.sql : leur définition réelle est dans Supabase).
--    Par défaut, PostgREST expose toute fonction du schéma public à la clé anon : n'importe qui pourrait appeler
--    rpc/reserve_ai_message avec l'identifiant d'un autre élève et épuiser son quota. Seul le Worker (service_role) doit y accéder.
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

-- 2) Tables « Worker seulement » : RLS déjà activée sans règle (tout est refusé au navigateur) ;
--    on retire en plus les privilèges de table, en défense en profondeur.
revoke all on public.coach_threads, public.coach_live_sessions, public.coach_live_registrations, public.parent_links, public.beta_feedback from anon, authenticated;

-- 3) Une seule demande de garantie ouverte par élève, garantie par la base (le contrôle du Worker n'est pas atomique).
--    Échoue sans dommage si des doublons existent déjà : les résoudre d'abord.
create unique index if not exists coach_threads_one_open_garantie on public.coach_threads (user_id) where kind = 'garantie' and status = 'open';

-- 4) Vérification (à lancer ensuite, résultat attendu : aucune ligne).
-- select grantee, table_name, privilege_type from information_schema.role_table_grants
--   where table_schema = 'public' and grantee in ('anon','authenticated')
--     and table_name in ('user_subscriptions','coach_threads','coach_live_sessions','coach_live_registrations','parent_links','beta_feedback','ai_message_usage')
--     and privilege_type <> 'SELECT';
