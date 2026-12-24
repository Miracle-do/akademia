-- ============================================================
-- Migration sécurité : empêcher TOUTE écriture en base hors du backend (service_role)
-- À exécuter UNE fois dans Supabase > SQL Editor. Sans danger si rejouée.
--
-- Prérequis sur le backend (Render) : SUPABASE_SERVICE_ROLE_KEY doit être définie.
-- ============================================================

-- 1) Bloquer toute écriture directe dans user_state depuis les clients (anon / authenticated).
--    Seul le backend (service_role) et le trigger handle_new_user (postgres) peuvent écrire.
drop policy if exists "state_insert_own" on public.user_state;
drop policy if exists "state_update_own" on public.user_state;
revoke insert, update, delete on public.user_state from anon, authenticated;

-- 2) Protéger les colonnes de progression dans public.profiles contre toute modification client.
--    Seul le backend (service_role) ou un script SQL admin (postgres) peut modifier xp, level, streak,
--    character_id ou badge_tier.
create or replace function public.protect_profile_progression()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.xp := 0;
      new.level := 1;
      new.streak := 0;
    elsif tg_op = 'UPDATE' then
      if new.xp is distinct from old.xp
         or new.level is distinct from old.level
         or new.streak is distinct from old.streak
         or (to_jsonb(new)->>'character_id') is distinct from (to_jsonb(old)->>'character_id')
         or (to_jsonb(new)->>'badge_tier') is distinct from (to_jsonb(old)->>'badge_tier') then
        raise exception 'Modification directe de la progression interdite.';
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists tr_profiles_protect_progression on public.profiles;
create trigger tr_profiles_protect_progression
  before insert or update on public.profiles
  for each row execute function public.protect_profile_progression();

-- 3) Empêcher aussi les clients de créer/modifier/supprimer directement public.profiles via REST.
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
revoke insert, update, delete on public.profiles from anon, authenticated;

-- 4) Bloquer toute écriture directe dans progress_action_receipts, messages et message_deletions
--    (tout passe désormais par les routes Express du backend ; la lecture SELECT reste active pour Realtime).
do $$
begin
  if to_regclass('public.progress_action_receipts') is not null then
    execute 'drop policy if exists "progress_receipts_own" on public.progress_action_receipts';
    execute 'revoke all on public.progress_action_receipts from anon, authenticated';
    execute 'grant all on public.progress_action_receipts to service_role';
  end if;

  if to_regclass('public.messages') is not null then
    execute 'drop policy if exists "messages_insert_sender" on public.messages';
    execute 'drop policy if exists "messages_update_recipient_read" on public.messages';
    execute 'drop policy if exists "messages_delete_participant" on public.messages';
    execute 'revoke insert, update, delete on public.messages from anon, authenticated';
    execute 'grant select on public.messages to authenticated';
    execute 'grant all on public.messages to service_role';
  end if;

  if to_regclass('public.message_deletions') is not null then
    execute 'drop policy if exists "message_deletions_insert_own_participant" on public.message_deletions';
    execute 'drop policy if exists "message_deletions_delete_own" on public.message_deletions';
    execute 'revoke insert, update, delete on public.message_deletions from anon, authenticated';
    execute 'grant select on public.message_deletions to authenticated';
    execute 'grant all on public.message_deletions to service_role';
  end if;

  if to_regprocedure('public.hide_conversation(uuid)') is not null then
    execute 'revoke all on function public.hide_conversation(uuid) from public, anon, authenticated';
  end if;
end;
$$;

-- 5) Vérification : doit retourner 0 ligne (aucune permission INSERT/UPDATE/DELETE pour anon ou authenticated).
select grantee, table_name, privilege_type
from information_schema.table_privileges
where table_schema = 'public'
  and grantee in ('anon', 'authenticated')
  and privilege_type in ('INSERT', 'UPDATE', 'DELETE')
order by table_name, grantee, privilege_type;

-- 6) Diagnostic : Top 20 des comptes par XP (pour repérer d'éventuels comptes falsifiés avant la migration).
select id, username, programme, annee, filiere, xp, level, streak, created_at, updated_at
from public.profiles
order by xp desc
limit 20;
