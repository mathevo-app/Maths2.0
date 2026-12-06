-- Mathevo — schéma Supabase initial.
-- À exécuter dans Supabase SQL Editor avant d'activer la synchronisation.
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
-- Borne la taille de la progression stockée (2 Mo) : un compte ne peut pas remplir la base.
alter table public.user_progress drop constraint if exists user_progress_state_size;
alter table public.user_progress add constraint user_progress_state_size check (pg_column_size(state) <= 2097152) not valid;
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
revoke all on public.beta_feedback from anon, authenticated;

-- Quota de messages gratuits du tuteur. Tout passe par le Worker (service role) : le navigateur n'y a aucun accès.
create table if not exists public.ai_message_usage (
  user_id uuid primary key references auth.users(id) on delete cascade,
  messages_used integer not null default 0 check (messages_used >= 0),
  updated_at timestamptz not null default now()
);
alter table public.ai_message_usage enable row level security;
revoke all on public.ai_message_usage from anon, authenticated;

-- Réserve un message de façon atomique : renvoie le nombre de messages utilisés, ou NULL si le quota est épuisé.
create or replace function public.reserve_ai_message(p_user_id uuid, p_limit integer default 20)
returns integer language plpgsql security definer set search_path = public as $$
declare used integer;
begin
  insert into public.ai_message_usage (user_id, messages_used) values (p_user_id, 0) on conflict (user_id) do nothing;
  update public.ai_message_usage set messages_used = messages_used + 1, updated_at = now()
    where user_id = p_user_id and messages_used < p_limit returning messages_used into used;
  return used;
end $$;

-- Rend un message réservé quand la requête IA échoue.
create or replace function public.release_ai_message(p_user_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.ai_message_usage set messages_used = greatest(0, messages_used - 1), updated_at = now() where user_id = p_user_id;
end $$;

-- Sans ces révocations, PostgreSQL laisse tout le monde (y compris la clé publique du navigateur) exécuter ces fonctions
-- et un élève pourrait remettre son compteur à zéro. Seul le service role du Worker peut les appeler.
revoke all on function public.reserve_ai_message(uuid, integer) from public, anon, authenticated;
revoke all on function public.release_ai_message(uuid) from public, anon, authenticated;
grant execute on function public.reserve_ai_message(uuid, integer) to service_role;
grant execute on function public.release_ai_message(uuid) to service_role;
