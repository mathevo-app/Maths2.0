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

-- ===== Avis des élèves (ajout du 27 déc. 2026) =====
-- Un avis par compte, publié après relecture dans l'application (page « Avis », compte propriétaire). Effacé avec le compte.
create table if not exists public.app_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  message text not null default '' check (char_length(message) <= 600),
  first_name text not null default '' check (char_length(first_name) <= 20),
  status text not null default 'pending' check (status in ('pending','published','refused')),
  reason text,
  reply text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists app_reviews_status_idx on public.app_reviews (status, updated_at desc);
alter table public.app_reviews enable row level security;
revoke all on public.app_reviews from anon, authenticated;
grant all on public.app_reviews to service_role;
notify pgrst, 'reload schema';
