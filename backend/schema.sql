-- Mathevo — schéma Supabase initial.
-- À exécuter dans Supabase SQL Editor avant d'activer la synchronisation.
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
drop policy if exists "Users can read their own progress" on public.user_progress;
drop policy if exists "Users can insert their own progress" on public.user_progress;
drop policy if exists "Users can update their own progress" on public.user_progress;
drop policy if exists "Users read their own progress" on public.user_progress;
create policy "Users read their own progress" on public.user_progress for select using (auth.uid() = user_id);
drop policy if exists "Users insert their own progress" on public.user_progress;
create policy "Users insert their own progress" on public.user_progress for insert with check (auth.uid() = user_id);
drop policy if exists "Users update their own progress" on public.user_progress;
create policy "Users update their own progress" on public.user_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.user_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  status text not null default 'inactive',
  price_id text,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.user_subscriptions enable row level security;
drop policy if exists "Users read their own subscription" on public.user_subscriptions;
create policy "Users read their own subscription" on public.user_subscriptions for select using (auth.uid() = user_id);
-- Personne ne peut s'attribuer Premium depuis le navigateur : seul le serveur (service role) écrit ici.
revoke insert, update, delete, truncate on public.user_subscriptions from anon, authenticated;

create table if not exists public.beta_feedback (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  category text not null,
  rating integer check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.beta_feedback enable row level security;
-- Les retours sont insérés par le Worker avec la clé service role, jamais depuis le navigateur.

-- ===== Coaching MathEvo Coach / Élite (ajout du 18 déc. 2026) =====
-- Tout passe par le Worker (clé service role) : aucune règle de lecture n'est ouverte au navigateur.
-- Un fil = une question, une demande de bilan, une copie à corriger ou une demande de garantie.
create table if not exists public.coach_threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  kind text not null check (kind in ('question','bilan','copie','garantie')),
  title text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'open' check (status in ('open','done')),
  reply text,
  reply_payload jsonb,
  created_at timestamptz not null default now(),
  replied_at timestamptz
);
create index if not exists coach_threads_user_idx on public.coach_threads (user_id, created_at desc);
create index if not exists coach_threads_open_idx on public.coach_threads (status, created_at);
alter table public.coach_threads enable row level security;

-- Séances en direct (créées par Fabien depuis l'espace propriétaire de l'application).
create table if not exists public.coach_live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  duration_min integer not null default 60,
  level text,
  join_url text,
  replay_url text,
  created_at timestamptz not null default now()
);
alter table public.coach_live_sessions enable row level security;
create table if not exists public.coach_live_registrations (
  session_id uuid not null references public.coach_live_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (session_id, user_id)
);
alter table public.coach_live_registrations enable row level security;

-- Lien de suivi pour les parents : un jeton secret, révocable, qui donne accès à un résumé (jamais au compte).
create table if not exists public.parent_links (
  user_id uuid primary key references auth.users(id) on delete cascade,
  token text not null unique,
  parent_email text,
  weekly boolean not null default false,
  snapshot jsonb,
  snapshot_at timestamptz,
  last_sent_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.parent_links enable row level security;

-- Rien n'est ouvert au navigateur ; le Worker, lui, doit pouvoir lire et écrire.
revoke all on public.coach_threads, public.coach_live_sessions, public.coach_live_registrations, public.parent_links from anon, authenticated;
grant all on public.coach_threads, public.coach_live_sessions, public.coach_live_registrations, public.parent_links to service_role;
-- Les nouvelles tables sont visibles tout de suite par l'API, sans attendre.
notify pgrst, 'reload schema';

-- ===== Durcissement et quota du tuteur (audit de sécurité du 27 déc. 2026) =====
-- À EXÉCUTER À LA MAIN dans Supabase SQL Editor, après vérification : voir SECURITY_AUDIT.md.
-- 1. Quota des messages gratuits du tuteur. Le Worker (routes /api/ai-quota/*) et la suppression de compte
--    (/api/account/delete) utilisent cette table : sans elle, la suppression d'un compte échouerait.
--    Si la table et les fonctions existent déjà en production, vérifie leur contenu avant de relancer ce bloc.
create table if not exists public.ai_message_usage (
  user_id uuid primary key references auth.users(id) on delete cascade,
  messages_used integer not null default 0 check (messages_used >= 0),
  updated_at timestamptz not null default now()
);
alter table public.ai_message_usage enable row level security;
revoke all on public.ai_message_usage from anon, authenticated;
grant all on public.ai_message_usage to service_role;

-- Réserve un message gratuit (20 au plus) : renvoie le nombre utilisé, ou NULL si la limite est atteinte.
create or replace function public.reserve_ai_message(p_user_id uuid) returns integer
language plpgsql security definer set search_path = public as $$
declare used integer;
begin
  insert into public.ai_message_usage as u (user_id, messages_used) values (p_user_id, 1)
  on conflict (user_id) do update set messages_used = u.messages_used + 1, updated_at = now()
    where u.messages_used < 20
  returning u.messages_used into used;
  return used;
end $$;

-- Rend un message réservé quand l'appel à l'IA a échoué.
create or replace function public.release_ai_message(p_user_id uuid) returns integer
language plpgsql security definer set search_path = public as $$
declare used integer;
begin
  update public.ai_message_usage set messages_used = greatest(0, messages_used - 1), updated_at = now()
  where user_id = p_user_id returning messages_used into used;
  return used;
end $$;

-- Ces fonctions donnent des droits : seul le Worker (service role) peut les appeler, jamais un navigateur.
revoke all on function public.reserve_ai_message(uuid), public.release_ai_message(uuid) from public, anon, authenticated;
grant execute on function public.reserve_ai_message(uuid), public.release_ai_message(uuid) to service_role;

-- 2. Défense en profondeur : le navigateur (anon / authenticated) n'a besoin que de lire et écrire sa propre progression
--    et de lire son abonnement. Les règles RLS filtrent déjà les lignes ; on retire en plus les droits inutiles.
revoke all on public.user_progress from anon;
revoke delete, truncate, references, trigger on public.user_progress from authenticated;
revoke all on public.user_subscriptions from anon;
revoke all on public.beta_feedback from anon, authenticated;
grant all on public.beta_feedback to service_role;
notify pgrst, 'reload schema';
