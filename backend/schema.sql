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

-- ===== Avis des élèves (page « Avis ») =====
-- Ce bloc suffit à lui seul : aucun Worker à déployer. Il peut être relancé sans risque.
-- Un avis par compte, publié après relecture dans l'application. Effacé avec le compte.
-- Le navigateur n'a jamais accès aux tables : il passe par les fonctions ci-dessous, qui décident qui a le droit de quoi.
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

-- Le ou les comptes qui relisent les avis. À remplir une fois, à la main :
-- insert into public.app_owners (user_id) values ('UID du compte (Authentication > Users)') on conflict do nothing;
create table if not exists public.app_owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.app_owners enable row level security;
revoke all on public.app_owners from anon, authenticated;
grant all on public.app_owners to service_role;

-- Les motifs de refus sont fixés ici. Une note basse n'en est jamais un.
create or replace function public.avis_motifs() returns json
language sql immutable set search_path = '' as $$
  select json_build_object('insulte','Propos insultants ou haineux','perso','Information personnelle','horssujet','Sans rapport avec MathEvo','pub','Publicité ou lien')
$$;

create or replace function public.avis_proprietaire() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.app_owners where user_id = auth.uid())
$$;

-- Un avis tel que le voient son auteur et le relecteur.
create or replace function public.avis_forme(r public.app_reviews) returns jsonb
language sql stable set search_path = '' as $$
  select case when r.id is null then null else jsonb_build_object(
    'rating', r.rating, 'message', r.message, 'firstName', r.first_name, 'date', r.updated_at, 'reply', coalesce(r.reply, ''),
    'status', r.status, 'reason', coalesce(public.avis_motifs() ->> r.reason, '')) end
$$;

-- Pour tout le monde : les avis publiés, leur moyenne et leur répartition, sans aucun identifiant de compte.
create or replace function public.avis_publics() returns jsonb
language sql stable security definer set search_path = '' as $$
  with publies as (
    select rating, message, first_name, reply, updated_at from public.app_reviews
    where status = 'published' order by updated_at desc limit 1000
  )
  select jsonb_build_object(
    'count', (select count(*) from publies),
    'average', (select round(avg(rating), 1) from publies),
    'split', (select jsonb_agg((select count(*) from publies p where p.rating = n) order by n) from generate_series(1, 5) n),
    'reviews', coalesce((
      select jsonb_agg(jsonb_build_object('rating', rating, 'message', message, 'firstName', first_name, 'date', updated_at, 'reply', coalesce(reply, '')) order by updated_at desc)
      from (select * from publies order by updated_at desc limit 50) r), '[]'::jsonb))
$$;

create or replace function public.avis_mien() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r public.app_reviews;
begin
  if auth.uid() is null then raise exception 'Connecte-toi à ton compte.' using errcode = 'PT401'; end if;
  select * into r from public.app_reviews where user_id = auth.uid();
  return jsonb_build_object('review', public.avis_forme(r), 'owner', public.avis_proprietaire());
end $$;

create or replace function public.avis_envoie(p_note numeric, p_message text default '', p_prenom text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  moi uuid := auth.uid();
  texte text := regexp_replace(coalesce(p_message, ''), '^\s+|\s+$', '', 'g');
  nom text := regexp_replace(coalesce(p_prenom, ''), '^\s+|\s+$', '', 'g');
  r public.app_reviews;
begin
  if moi is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then raise exception 'Connecte-toi à ton compte.' using errcode = 'PT401'; end if;
  if public.avis_proprietaire() then raise exception 'Tu ne peux pas noter ta propre application.' using errcode = 'PT403'; end if;
  if p_note is null or p_note not in (1, 2, 3, 4, 5) then raise exception 'Choisis une note de 1 à 5 étoiles.'; end if;
  if char_length(texte) > 600 then raise exception 'Ton avis est trop long.'; end if;
  -- Un prénom seul : ni nom de famille, ni pseudo avec des chiffres. Beaucoup d'élèves sont mineurs.
  if nom <> '' and nom !~ '^[[:alpha:]][[:alpha:]''’-]{0,19}$' then raise exception 'Écris seulement ton prénom, ou laisse la case vide.'; end if;
  if texte ~* 'https?:|www\.|\S@\S|(?:\d[\s.-]?){9,}' then raise exception 'Retire les liens, les adresses e-mail et les numéros de téléphone de ton avis.'; end if;
  -- Modifié, l'avis repasse en relecture et l'ancienne réponse disparaît.
  insert into public.app_reviews (user_id, rating, message, first_name, status, updated_at)
  values (moi, p_note::integer, texte, nom, 'pending', clock_timestamp())
  on conflict (user_id) do update set rating = excluded.rating, message = excluded.message, first_name = excluded.first_name,
    status = 'pending', reason = null, reply = null, updated_at = excluded.updated_at
  returning * into r;
  return jsonb_build_object('review', public.avis_forme(r));
end $$;

create or replace function public.avis_retire() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Connecte-toi à ton compte.' using errcode = 'PT401'; end if;
  delete from public.app_reviews where user_id = auth.uid();
  return jsonb_build_object('review', null);
end $$;

create or replace function public.avis_relecture() returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.avis_proprietaire() then raise exception 'Réservé au propriétaire de l''application.' using errcode = 'PT403'; end if;
  return json_build_object('reviews', coalesce((
    select jsonb_agg(public.avis_forme(a) || jsonb_build_object('id', a.id, 'version', a.updated_at) order by a.updated_at desc)
    from public.app_reviews a
    where a.id in (select id from public.app_reviews order by updated_at desc limit 200)), '[]'::jsonb),
    'reasons', public.avis_motifs());
end $$;

-- « p_version » : si l'élève a modifié son avis entre-temps, on ne publie pas un texte qui n'a pas été relu.
create or replace function public.avis_decide(p_id uuid, p_version text, p_statut text, p_motif text default '', p_reponse text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not public.avis_proprietaire() then raise exception 'Réservé au propriétaire de l''application.' using errcode = 'PT403'; end if;
  if p_statut is null or p_statut not in ('published', 'refused') then raise exception 'Décision invalide.'; end if;
  if p_statut = 'refused' and (public.avis_motifs() ->> coalesce(p_motif, '')) is null then raise exception 'Choisis un motif de refus.'; end if;
  update public.app_reviews set status = p_statut,
    reason = case when p_statut = 'refused' then p_motif end,
    reply = nullif(left(regexp_replace(coalesce(p_reponse, ''), '^\s+|\s+$', '', 'g'), 600), '')
  where id = p_id and updated_at = p_version::timestamptz;
  if not found then raise exception 'Cet avis vient d''être modifié ou retiré. Recharge la page.' using errcode = 'PT409'; end if;
  return jsonb_build_object('ok', true);
end $$;

-- Supabase ouvre toute nouvelle fonction à tout le monde : on referme, puis on n'ouvre que le nécessaire.
revoke all on function public.avis_motifs(), public.avis_proprietaire(), public.avis_forme(public.app_reviews), public.avis_publics(), public.avis_mien(),
  public.avis_envoie(numeric, text, text), public.avis_retire(), public.avis_relecture(), public.avis_decide(uuid, text, text, text, text) from public, anon, authenticated;
grant execute on function public.avis_publics() to anon, authenticated;
grant execute on function public.avis_mien(), public.avis_envoie(numeric, text, text), public.avis_retire(), public.avis_relecture(), public.avis_decide(uuid, text, text, text, text) to authenticated;

notify pgrst, 'reload schema';
