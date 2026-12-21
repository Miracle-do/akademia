-- ============================================================
-- Akademia - Schéma Supabase & Règles Métier Universitaires
-- À exécuter dans la console Supabase : SQL Editor > New query > Run
-- ============================================================
-- Ce script est la source unique à jour : il inclut déjà le multi-filières/multi-établissements
-- (ex-migration-cursus.sql et ex-migration-gaza-formation.sql, repliées ici). Ces deux fichiers
-- restent présents pour un déploiement déjà en place sur une version antérieure de ce schéma.

-- 0) Optionnel : Nettoyage manuel des comptes de test (décommenter uniquement si souhaité)
-- delete from auth.users;

-- 1) Table des profils publics (Classement, filière, établissement)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text not null check (char_length(username) between 3 and 28),
  filiere     text check (filiere in ('ARI', 'AIP')),
  programme   text not null default 'IG' check (programme in ('IG', 'GRH', 'GBA', 'GFC', 'GTL', 'GC', 'PLAN', 'STAT', 'GAZA', 'KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA')),
  xp          integer not null default 0,
  level       integer not null default 1,
  streak      integer not null default 0,
  annee       smallint not null default 3 check (annee between 1 and 7),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Si la table existait déjà (déploiement antérieur au multi-filières), s'assurer que les colonnes et
-- contraintes sont à jour. filiere = spécialité (ARI/AIP, IG3 uniquement) ; programme = la filière
-- (classe) ; établissement = déduit de programme (content/cursus.json), jamais stocké séparément.
alter table public.profiles add column if not exists filiere text check (filiere in ('ARI', 'AIP'));

alter table public.profiles add column if not exists programme text not null default 'IG';
alter table public.profiles drop constraint if exists profiles_programme_check;
alter table public.profiles add constraint profiles_programme_check
  check (programme in ('IG', 'GRH', 'GBA', 'GFC', 'GTL', 'GC', 'PLAN', 'STAT', 'GAZA', 'KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA'));

-- Année d'études : 1 à 3 en général, 1 à 6 en Pharmacie (FSS) et 1 à 7 en Médecine (FSS). Les comptes créés
-- avant l'année 1 restent en 3ᵉ année.
-- Contrairement à la filière, elle reste modifiable (passage à l'année suivante chaque rentrée).
alter table public.profiles add column if not exists annee smallint not null default 3;
alter table public.profiles drop constraint if exists profiles_annee_check;
alter table public.profiles add constraint profiles_annee_check check (annee between 1 and 7);
-- Cohérence année / filière : pas de 5ᵉ année en Gestion, mais jusqu'à 7 en Médecine.
alter table public.profiles drop constraint if exists profiles_annee_programme_check;
alter table public.profiles add constraint profiles_annee_programme_check
  check (annee <= case programme when 'MED' then 7 when 'PHARMA' then 6 else 3 end);

create index if not exists profiles_annee_xp_idx on public.profiles (annee, xp desc);
-- Un classement = une classe (programme + année), trié par XP
create index if not exists profiles_classe_xp_idx on public.profiles (programme, annee, xp desc);

create unique index if not exists profiles_username_lower_idx on public.profiles (lower(username));
create index if not exists profiles_xp_idx on public.profiles (xp desc);
create index if not exists profiles_filiere_idx on public.profiles (filiere);

-- 2) Immutabilité de la filière : impossible de modifier sa filière une fois définie
create or replace function public.check_filiere_immutable()
returns trigger
language plpgsql
as $$
begin
  if old.filiere is not null and new.filiere is distinct from old.filiere then
    raise exception 'La filière ne peut plus être modifiée une fois choisie.';
  end if;
  return new;
end;
$$;

drop trigger if exists tr_profiles_filiere_immutable on public.profiles;
create trigger tr_profiles_filiere_immutable
  before update of filiere on public.profiles
  for each row execute function public.check_filiere_immutable();

-- 3) État complet de progression (privé)
create table if not exists public.user_state (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  state       jsonb not null,
  updated_at  timestamptz not null default now()
);

-- 4) Table des Battles Hebdomadaires (Lundi 00h00 -> Samedi 18h00)
create table if not exists public.battles (
  id           text primary key, -- ex: 'battle-2026-11-02'
  week_label   text not null,    -- ex: 'Semaine du 02/11 au 07/11'
  starts_at    timestamptz not null,
  ends_at      timestamptz not null,
  ari_score    integer not null default 0,
  aip_score    integer not null default 0,
  ari_members  integer not null default 0,
  aip_members  integer not null default 0,
  winner       text check (winner in ('ARI', 'AIP', 'EGALITE')),
  status       text not null default 'active' check (status in ('active', 'completed')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Une Battle oppose ARI et AIP au sein d'une même année d'études (3 = historique existant).
alter table public.battles add column if not exists annee smallint not null default 3 check (annee in (2, 3));
create index if not exists battles_status_idx on public.battles (status);
create index if not exists battles_ends_at_idx on public.battles (ends_at desc);

-- 5) Vue temps réel des totaux par filière
create or replace view public.filiere_scores as
select
  filiere,
  coalesce(sum(xp), 0)::integer as total_xp,
  count(id)::integer as total_members
from public.profiles
where filiere is not null
group by filiere;

-- 6) Sécurité (Row Level Security)
alter table public.profiles   enable row level security;
alter table public.user_state enable row level security;
alter table public.battles    enable row level security;

-- Politiques profiles (lecture pour authenticated/anon, écriture gérée exclusivement via backend/service_role)
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles for select to authenticated using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

-- Politiques user_state (lecture de son propre état, écriture gérée exclusivement via backend/service_role)
drop policy if exists "state_select_own" on public.user_state;
create policy "state_select_own" on public.user_state for select to authenticated using (auth.uid() = user_id);

drop policy if exists "state_insert_own" on public.user_state;
drop policy if exists "state_update_own" on public.user_state;

-- Politiques battles (lecture pour tous, écriture gérée via backend/service role)
drop policy if exists "battles_select" on public.battles;
create policy "battles_select" on public.battles for select to authenticated using (true);

-- Permissions de base pour les rôles authenticated et anon (lecture seule sur progression/profils)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
revoke insert, update, delete on public.profiles from anon, authenticated;
grant select on public.user_state to authenticated;
revoke insert, update, delete on public.user_state from anon, authenticated;
grant select on public.battles to anon, authenticated;
grant select on public.filiere_scores to anon, authenticated;

-- 7) Création automatique du profil et de l'état initial à l'inscription avec établissement, filière et spécialité
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  wanted_username  text := nullif(trim(new.raw_user_meta_data->>'username'), '');
  wanted_programme text := upper(nullif(trim(new.raw_user_meta_data->>'programme'), ''));
  wanted_filiere   text := upper(nullif(trim(new.raw_user_meta_data->>'filiere'), ''));
  wanted_annee     text := nullif(trim(new.raw_user_meta_data->>'annee'), '');
  final_username   text;
  valid_programme  text := 'IG';
  valid_annee      smallint := 3;
  valid_filiere    text := null;   -- spécialité : IG3 uniquement
  max_annee        smallint := 3;  -- 6 en Pharmacie, 7 en Médecine (FSS)
  initial_theme    text := 'ciel';
begin
  if wanted_programme in ('IG', 'GRH', 'GBA', 'GFC', 'GTL', 'GC', 'PLAN', 'STAT', 'GAZA', 'KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA') then
    valid_programme := wanted_programme;
  end if;
  max_annee := case valid_programme when 'MED' then 7 when 'PHARMA' then 6 else 3 end;
  if wanted_annee ~ '^[1-7]$' and wanted_annee::smallint <= max_annee then
    valid_annee := wanted_annee::smallint;
  end if;
  if valid_programme = 'IG' and valid_annee = 3 and wanted_filiere in ('ARI', 'AIP') then
    valid_filiere := wanted_filiere;
  end if;

  initial_theme := case
    when valid_filiere = 'AIP' then 'violet'
    when valid_programme = 'GRH' then 'corail'
    when valid_programme = 'GBA' then 'cyan'
    when valid_programme = 'GFC' then 'emeraude'
    when valid_programme = 'GTL' then 'ambre'
    when valid_programme = 'GC' then 'rose'
    when valid_programme = 'PLAN' then 'ardoise'
    when valid_programme = 'STAT' then 'bordeaux'
    when valid_programme = 'GAZA' then 'marine-or'
    when valid_programme in ('KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA') then 'fss'
    else 'ciel'
  end;

  final_username := coalesce(wanted_username, 'etudiant_' || substr(replace(new.id::text, '-', ''), 1, 6));
  begin
    insert into public.profiles (id, username, filiere, programme, annee)
    values (new.id, final_username, valid_filiere, valid_programme, valid_annee)
    on conflict (id) do update
      set filiere = coalesce(public.profiles.filiere, excluded.filiere);
  exception when unique_violation then
    -- pseudo déjà pris : ajout d'un suffixe unique pour ne jamais bloquer l'inscription
    insert into public.profiles (id, username, filiere, programme, annee)
    values (new.id, left(final_username, 20) || '_' || substr(replace(new.id::text, '-', ''), 1, 5), valid_filiere, valid_programme, valid_annee)
    on conflict (id) do nothing;
  end;

  insert into public.user_state (user_id, state)
  values (
    new.id,
    jsonb_build_object(
      'v', 1,
      'filiere', valid_filiere,
      'theme', initial_theme,
      'xp', 0,
      'streak', 0,
      'bestStreak', 0,
      'lastActive', null,
      'daily', jsonb_build_object('date', to_char(now() at time zone 'utc', 'YYYY-MM-DD'), 'xp', 0),
      'dailyGoal', 50,
      'chaptersRead', '{}'::jsonb,
      'attempts', '[]'::jsonb,
      'badges', '{}'::jsonb,
      'review', '{}'::jsonb,
      'chapterStats', '{}'::jsonb,
      'examBest', '{}'::jsonb,
      'counters', jsonb_build_object('quizzes', 0, 'perfectQuizzes', 0, 'blitzBest', 0, 'maxCombo', 0, 'cardsKnown', 0, 'exams', 0)
    )
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill automatique : garantit qu'aucun compte dans auth.users ne se retrouve sans profil
insert into public.profiles (id, username, programme, annee, filiere)
select
  u.id,
  coalesce(nullif(trim(u.raw_user_meta_data->>'username'), ''), 'etudiant_' || substr(replace(u.id::text, '-', ''), 1, 6)),
  case
    when upper(trim(u.raw_user_meta_data->>'programme')) in ('IG', 'GRH', 'GBA', 'GFC', 'GTL', 'GC', 'PLAN', 'STAT', 'GAZA', 'KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA')
      then upper(trim(u.raw_user_meta_data->>'programme'))
    else 'IG'
  end,
  case
    when trim(u.raw_user_meta_data->>'annee') ~ '^[1-7]$'
     and trim(u.raw_user_meta_data->>'annee')::smallint <= case upper(trim(u.raw_user_meta_data->>'programme')) when 'MED' then 7 when 'PHARMA' then 6 else 3 end
      then trim(u.raw_user_meta_data->>'annee')::smallint
    else 3
  end,
  case when upper(trim(u.raw_user_meta_data->>'filiere')) in ('ARI', 'AIP') then upper(trim(u.raw_user_meta_data->>'filiere')) else null end
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id)
on conflict (id) do nothing;

-- Ne force une spécialité (ARI/AIP) que pour les comptes IG3 qui n'en ont pas ; les autres classes n'en ont pas.
update public.profiles p
set filiere = coalesce(
  (select case when upper(us.state->>'filiere') in ('ARI', 'AIP') then upper(us.state->>'filiere') else null end from public.user_state us where us.user_id = p.id),
  'ARI'
)
where p.programme = 'IG' and p.annee = 3 and (p.filiere is null or p.filiere not in ('ARI', 'AIP'));

-- 5) Messages privés entre deux comptes
create table if not exists public.messages (
  id           uuid primary key default gen_random_uuid(),
  sender_id    uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  body         text not null check (char_length(trim(body)) between 1 and 2000),
  created_at   timestamptz not null default now(),
  read_at      timestamptz,
  check (sender_id <> recipient_id)
);
create index if not exists messages_sender_created_idx on public.messages (sender_id, created_at desc);
create index if not exists messages_recipient_created_idx on public.messages (recipient_id, created_at desc);

alter table public.messages enable row level security;

drop policy if exists "messages_select_participants" on public.messages;
create policy "messages_select_participants" on public.messages
  for select to authenticated
  using (auth.uid() = sender_id or auth.uid() = recipient_id);

drop policy if exists "messages_insert_sender" on public.messages;
create policy "messages_insert_sender" on public.messages
  for insert to authenticated
  with check (auth.uid() = sender_id and sender_id <> recipient_id and read_at is null);

drop policy if exists "messages_update_recipient_read" on public.messages;
create policy "messages_update_recipient_read" on public.messages
  for update to authenticated
  using (auth.uid() = recipient_id)
  with check (auth.uid() = recipient_id);

drop policy if exists "messages_delete_participant" on public.messages;
create policy "messages_delete_participant" on public.messages
  for delete to authenticated
  using (auth.uid() = sender_id or auth.uid() = recipient_id);

-- Suppression personnelle : masquer un message sans effacer la copie de l’autre participant
create table if not exists public.message_deletions (
  user_id     uuid not null references auth.users(id) on delete cascade,
  message_id  uuid not null references public.messages(id) on delete cascade,
  deleted_at  timestamptz not null default now(),
  primary key (user_id, message_id)
);
create index if not exists message_deletions_user_idx on public.message_deletions (user_id, deleted_at desc);
alter table public.message_deletions enable row level security;

drop policy if exists "message_deletions_select_own" on public.message_deletions;
create policy "message_deletions_select_own" on public.message_deletions
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "message_deletions_insert_own_participant" on public.message_deletions;
create policy "message_deletions_insert_own_participant" on public.message_deletions
  for insert to authenticated
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.messages m
      where m.id = message_id and (m.sender_id = auth.uid() or m.recipient_id = auth.uid())
    )
  );

drop policy if exists "message_deletions_delete_own" on public.message_deletions;
create policy "message_deletions_delete_own" on public.message_deletions
  for delete to authenticated using (auth.uid() = user_id);

revoke all on public.message_deletions from anon, authenticated;
grant select, insert, delete on public.message_deletions to authenticated;

create or replace function public.hide_conversation(p_partner_id uuid)
returns void
language sql
security invoker
set search_path = public
as $$
  insert into public.message_deletions (user_id, message_id)
  select auth.uid(), m.id
  from public.messages m
  where auth.uid() is not null
    and p_partner_id <> auth.uid()
    and (
      (m.sender_id = auth.uid() and m.recipient_id = p_partner_id)
      or (m.sender_id = p_partner_id and m.recipient_id = auth.uid())
    )
  on conflict (user_id, message_id) do nothing;
$$;
revoke all on function public.hide_conversation(uuid) from public, anon;
grant execute on function public.hide_conversation(uuid) to authenticated;

revoke all on public.messages from anon, authenticated;
grant select, insert on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;
grant delete on public.messages to authenticated;

-- Anti-spam / anti-harcèlement : la policy ci-dessus autorise l'insertion vers
-- n'importe quel destinataire (seule contrainte : pas soi-même), et un appel
-- direct à l'API Supabase avec son propre jeton contourne le rate-limit du
-- backend. Ce trigger borne le débit côté base, impossible à contourner.
create or replace function public.enforce_message_rate_limit()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  recent_count integer;
  unread_to_recipient integer;
begin
  if NEW.sender_id is distinct from auth.uid() then
    raise exception 'sender_id doit correspondre à l''utilisateur authentifié';
  end if;

  select count(*) into recent_count
  from public.messages
  where sender_id = NEW.sender_id
    and created_at > now() - interval '60 seconds';
  if recent_count >= 20 then
    raise exception 'Trop de messages envoyés, réessaie dans quelques instants.';
  end if;

  select count(*) into unread_to_recipient
  from public.messages
  where sender_id = NEW.sender_id
    and recipient_id = NEW.recipient_id
    and read_at is null;
  if unread_to_recipient >= 15 then
    raise exception 'Trop de messages non lus déjà envoyés à ce destinataire.';
  end if;

  return NEW;
end;
$$;

drop trigger if exists messages_rate_limit on public.messages;
create trigger messages_rate_limit
  before insert on public.messages
  for each row execute function public.enforce_message_rate_limit();

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end;
$$;

alter table public.messages replica identity full;

-- 6) Abonnements Web Push (gérés uniquement par le backend)
create table if not exists public.push_subscriptions (
  endpoint    text primary key check (endpoint like 'https://%'),
  user_id     uuid not null references auth.users(id) on delete cascade,
  subscription jsonb not null,
  updated_at  timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;
grant all on public.push_subscriptions to service_role;

-- 7) Reçus d’actions pour rendre la synchronisation hors ligne idempotente
create table if not exists public.progress_action_receipts (
  user_id     uuid not null references auth.users(id) on delete cascade,
  action_id   uuid not null,
  result      jsonb not null,
  created_at  timestamptz not null default now(),
  primary key (user_id, action_id)
);
alter table public.progress_action_receipts enable row level security;
drop policy if exists "progress_receipts_own" on public.progress_action_receipts;
create policy "progress_receipts_own" on public.progress_action_receipts
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
revoke all on public.progress_action_receipts from anon, authenticated;
grant select, insert on public.progress_action_receipts to authenticated;
-- Notifications : boîte de réception, rappels d'inactivité, mémoire des nouveautés de contenu.
-- À exécuter une fois dans Supabase (SQL Editor). Sans danger si relancé.

-- 1) Boîte de réception (écrite et lue uniquement par le backend, avec la clé service)
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  kind        text not null,
  title       text not null,
  body        text not null,
  url         text not null default '/',
  tag         text,
  created_at  timestamptz not null default now(),
  read_at     timestamptz
);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);
create index if not exists notifications_tag_idx on public.notifications (user_id, tag) where read_at is null;
alter table public.notifications enable row level security;
revoke all on public.notifications from anon, authenticated;
grant all on public.notifications to service_role;

-- 2) Étape du dernier rappel d'inactivité envoyé à chaque utilisateur
create table if not exists public.reminder_state (
  user_id          uuid primary key references auth.users(id) on delete cascade,
  stage            int not null default 0,
  last_reminder_at timestamptz
);
alter table public.reminder_state enable row level security;
revoke all on public.reminder_state from anon, authenticated;
grant all on public.reminder_state to service_role;

-- 3) Petite mémoire clé/valeur du backend (liste du contenu déjà annoncé)
create table if not exists public.app_kv (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.app_kv enable row level security;
revoke all on public.app_kv from anon, authenticated;
grant all on public.app_kv to service_role;
