-- ============================================================
-- Migration : ajout de l'établissement FSS (Faculté des Sciences de la Santé, Cotonou)
-- À exécuter UNE fois dans Supabase > SQL Editor, APRÈS migration-gaza-formation.sql
-- (dont elle remplace le trigger handle_new_user). Sans danger si rejouée.
--
-- Cinq nouvelles filières : KINE (Kinésithérapie), NUTRI (Nutrition diététique),
-- ESAS (École Supérieure des Assistants Sociaux), MED (Médecine) et PHARMA (Pharmacie).
-- Durées : 3 ans, sauf MED (7 ans) et PHARMA (6 ans). Thème visuel : « fss ».
-- L'établissement d'un compte reste dérivé de son `programme` (frontend/content/cursus.json),
-- jamais stocké séparément : aucune nouvelle colonne.
--
-- Ordre conseillé en production : exécuter cette migration AVANT de déployer le frontend,
-- pour que les inscriptions FSS ne soient jamais refusées par la base.
-- ============================================================

-- 1) Filières autorisées
alter table public.profiles drop constraint if exists profiles_programme_check;
alter table public.profiles
  add constraint profiles_programme_check
  check (programme in ('IG', 'GRH', 'GBA', 'GFC', 'GTL', 'GC', 'PLAN', 'STAT', 'GAZA', 'KINE', 'NUTRI', 'ESAS', 'MED', 'PHARMA'));

-- 2) Années : jusqu'à 7, et cohérentes avec la filière (les comptes existants, tous <= 3, restent valides)
alter table public.profiles drop constraint if exists profiles_annee_check;
alter table public.profiles add constraint profiles_annee_check check (annee between 1 and 7);
alter table public.profiles drop constraint if exists profiles_annee_programme_check;
alter table public.profiles
  add constraint profiles_annee_programme_check
  check (annee <= case programme when 'MED' then 7 when 'PHARMA' then 6 else 3 end);

-- 3) Création du profil à l'inscription : accepte les filières FSS, valide l'année selon la filière
--    et choisit le thème « fss ».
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
