import { API_BASE_URL } from '@/data/supabase';
import { getStoredToken } from '@/data/repo';
import type { SuggestionCategory } from '@/lib/team';

// Boîte à idées (côté élève) : lecture de l'interrupteur du bandeau et envoi d'une proposition.
export async function fetchFeedbackEnabled(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/feedback/config`, { cache: 'no-store' });
    if (!res.ok) return false;
    const data = (await res.json()) as { enabled?: boolean };
    return data.enabled === true;
  } catch {
    return false;
  }
}

export interface SuggestionInput {
  message: string;
  category: SuggestionCategory;
  contact?: string;
  path: string;
  /** Champ piège : doit rester vide (les robots le remplissent). */
  website?: string;
}

export class SuggestionError extends Error {}

export async function sendSuggestion(input: SuggestionInput): Promise<void> {
  const token = getStoredToken();
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(input),
    });
  } catch {
    throw new SuggestionError('Impossible de nous joindre pour le moment. Vérifiez votre connexion et réessayez : on ne veut surtout pas perdre votre idée.');
  }
  if (res.ok) return;
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  throw new SuggestionError(data.error || 'Oups, l’envoi n’a pas fonctionné. Réessayez dans un instant.');
}
