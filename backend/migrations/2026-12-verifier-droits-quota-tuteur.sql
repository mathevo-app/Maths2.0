-- MathEvo — vérification et durcissement des droits du quota du tuteur.
-- NE PAS exécuter à l'aveugle : lis d'abord les résultats de la partie A dans Supabase > SQL Editor.
-- Rien ici ne supprime de données.

-- A. VÉRIFICATION (lecture seule). Chaque requête doit renvoyer « false ».
select p.proname, has_function_privilege('anon', p.oid, 'execute') as anon_peut_executer,
       has_function_privilege('authenticated', p.oid, 'execute') as connecte_peut_executer
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public' and p.proname in ('reserve_ai_message', 'release_ai_message');

select c.relname, c.relrowsecurity as rls_active,
       has_table_privilege('anon', c.oid, 'select,insert,update,delete') as anon_acces,
       has_table_privilege('authenticated', c.oid, 'insert,update,delete') as connecte_ecriture
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('ai_message_usage', 'user_subscriptions', 'beta_feedback', 'user_progress');
-- Attendu : rls_active = true partout, anon_acces = false partout, connecte_ecriture = false sauf user_progress.

-- Si la partie A montre des signatures différentes de celles ci-dessous (par exemple release_ai_message(uuid, integer)),
-- adapte les noms avant d'exécuter la partie B.

-- B. CORRECTION (si A montre un accès). Ne touche qu'aux droits, jamais aux lignes.
alter table if exists public.ai_message_usage enable row level security;
revoke all on public.ai_message_usage from anon, authenticated;
revoke all on function public.reserve_ai_message(uuid, integer) from public, anon, authenticated;
revoke all on function public.release_ai_message(uuid) from public, anon, authenticated;
grant execute on function public.reserve_ai_message(uuid, integer) to service_role;
grant execute on function public.release_ai_message(uuid) to service_role;
revoke all on public.beta_feedback from anon, authenticated;
