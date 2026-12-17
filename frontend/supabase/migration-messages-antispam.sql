-- Anti-spam / anti-harcèlement sur la messagerie privée (public.messages)
--
-- Constat (audit sécurité du 17/12) : la policy RLS "messages_insert_sender"
-- autorise un utilisateur authentifié à insérer un message vers N'IMPORTE QUEL
-- recipient_id (seule contrainte : ce n'est pas lui-même). Comme les profils
-- sont lisibles publiquement, récupérer des user_id est trivial. Le backend
-- applique bien un rate-limit (60 req/min) sur sa propre route d'envoi, mais
-- un attaquant authentifié peut appeler directement l'API REST de Supabase
-- avec son propre jeton, en contournant entièrement le backend — il n'y a
-- alors plus aucune limite de débit.
--
-- Ce correctif ajoute un verrou côté base de données (trigger BEFORE INSERT),
-- donc impossible à contourner même en tapant directement dans l'API
-- Supabase : il ne change rien au fonctionnement normal (un utilisateur peut
-- toujours écrire à n'importe qui), il borne seulement le débit.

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
  -- Garde-fou redondant avec la policy RLS (défense en profondeur) : même si
  -- la policy venait à être mal reconfigurée plus tard, ce trigger empêche
  -- toujours d'insérer un message au nom de quelqu'un d'autre.
  if NEW.sender_id is distinct from auth.uid() then
    raise exception 'sender_id doit correspondre à l''utilisateur authentifié';
  end if;

  -- Débit global : au-delà de 20 messages/minute envoyés par ce compte, on
  -- considère qu'il s'agit d'un script plutôt que d'une conversation humaine.
  select count(*) into recent_count
  from public.messages
  where sender_id = NEW.sender_id
    and created_at > now() - interval '60 seconds';
  if recent_count >= 20 then
    raise exception 'Trop de messages envoyés, réessaie dans quelques instants.';
  end if;

  -- Anti-harcèlement ciblé : impossible d'ensevelir un destinataire précis
  -- sous des messages non lus.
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
