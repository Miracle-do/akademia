// Établissements, filières, années et spécialités. Source unique : content/cursus.json (partagée avec le backend).
import raw from '../../content/cursus.json';
import type { AnneeId, FiliereId, ModuleMeta, ThemeId } from './types';

export type ProgrammeId = 'IG' | 'GRH' | 'GBA' | 'GFC' | 'GTL' | 'GC' | 'PLAN' | 'STAT' | 'GAZA' | 'KINE' | 'NUTRI' | 'ESAS' | 'MED' | 'PHARMA';
export type InstitutionId = 'eneam' | 'gaza-formation' | 'fss';

export interface Programme {
  id: ProgrammeId;
  short: string;
  name: string;
  institution: InstitutionId;
  theme: ThemeId;
  annees: AnneeId[];
  /** Spécialités par année, ex. { '3': ['ARI','AIP'] } pour IG. */
  specialites?: Record<string, FiliereId[]>;
}
export interface Specialite {
  id: FiliereId;
  name: string;
  theme: ThemeId;
  color: string;
}
export interface Institution {
  id: InstitutionId;
  name: string;
  fullName: string;
  logo: string;
}

export const PROGRAMMES = raw.programmes as Programme[];
export const SPECIALITES = raw.specialites as Record<FiliereId, Specialite>;
export const INSTITUTIONS = (raw.institutions ?? []) as Institution[];
/** Plus grand nombre d'années d'une filière (7 : Médecine à la FSS). Dérivé de cursus.json. */
export const MAX_ANNEE = Math.max(...PROGRAMMES.flatMap((p) => p.annees));
/** Toutes les années possibles (1 à MAX_ANNEE), toutes filières confondues. */
export const ANNEES: AnneeId[] = Array.from({ length: MAX_ANNEE }, (_, i) => (i + 1) as AnneeId);
export const DEFAULT_PROGRAMME: ProgrammeId = 'IG';
export const DEFAULT_INSTITUTION: InstitutionId = 'eneam';
export const BATTLE_CLASS = 'IG3';

const byId = new Map(PROGRAMMES.map((p) => [p.id, p]));
const institutionById = new Map(INSTITUTIONS.map((i) => [i.id, i]));

export function institutionFor(programme: unknown): InstitutionId {
  return programmeMeta(programme).institution ?? DEFAULT_INSTITUTION;
}
export function institutionMeta(id: InstitutionId): Institution | undefined {
  return institutionById.get(id);
}
export function programmesForInstitution(institution: InstitutionId): Programme[] {
  return PROGRAMMES.filter((p) => (p.institution ?? DEFAULT_INSTITUTION) === institution);
}

export function normalizeProgramme(value: unknown): ProgrammeId {
  const id = typeof value === 'string' ? value.trim().toUpperCase() : '';
  return byId.has(id as ProgrammeId) ? (id as ProgrammeId) : DEFAULT_PROGRAMME;
}
/** Année d'études : entier de 1 à MAX_ANNEE ; sinon 3 (comptes existants). La cohérence avec la filière : `clampAnnee`. */
export function normalizeAnneeValue(value: unknown): AnneeId {
  const n = Number.parseInt(String(value ?? '').replace(/\D/g, ''), 10);
  return (Number.isInteger(n) && n >= 1 && n <= MAX_ANNEE ? n : 3) as AnneeId;
}
export const programmeMeta = (id: unknown): Programme => byId.get(normalizeProgramme(id))!;

/** Années proposées par une filière (ex. 1 à 7 en Médecine, 1 à 3 en Gestion). */
export const anneesFor = (programme: unknown): AnneeId[] => programmeMeta(programme).annees;
/** Ramène une année dans les bornes de la filière (ex. 6 → 3 en Gestion), pour garder une classe valide quand on change de filière. */
export function clampAnnee(programme: unknown, annee: unknown): AnneeId {
  const list = anneesFor(programme);
  const a = normalizeAnneeValue(annee);
  return list.includes(a) ? a : list[list.length - 1];
}

export function specialitesFor(programme: unknown, annee: unknown): FiliereId[] {
  return programmeMeta(programme).specialites?.[String(normalizeAnneeValue(annee))] ?? [];
}
export function normalizeSpecialiteFor(programme: unknown, annee: unknown, value: unknown): FiliereId | null {
  const id = typeof value === 'string' ? (value.trim().toUpperCase() as FiliereId) : null;
  return id && specialitesFor(programme, annee).includes(id) ? id : null;
}

export interface Identity {
  programme: ProgrammeId;
  annee: AnneeId;
  /** Spécialité ARI/AIP : uniquement en IG3, sinon null. */
  filiere: FiliereId | null;
  theme: ThemeId;
}
export function identityOf(v: { programme?: unknown; annee?: unknown; filiere?: unknown } = {}): Identity {
  const programme = normalizeProgramme(v.programme);
  const annee = normalizeAnneeValue(v.annee);
  const filiere = normalizeSpecialiteFor(programme, annee, v.filiere);
  return { programme, annee, filiere, theme: themeFor(programme, annee, filiere) };
}

export function themeFor(programme: unknown, annee: unknown, specialite: unknown): ThemeId {
  const spec = normalizeSpecialiteFor(programme, annee, specialite);
  return spec ? SPECIALITES[spec].theme : programmeMeta(programme).theme;
}

/** « IG3 », « GRH2 »… */
export const classCode = (programme: unknown, annee: unknown): string => `${normalizeProgramme(programme)}${normalizeAnneeValue(annee)}`;
/** « IG3 · ARI » ou « GRH2 ». */
export function classLabel(programme: unknown, annee: unknown, specialite?: unknown): string {
  const spec = normalizeSpecialiteFor(programme, annee, specialite);
  return `${classCode(programme, annee)}${spec ? ` · ${spec}` : ''}`;
}
export const anneeLabel = (annee: unknown): string => {
  const a = normalizeAnneeValue(annee);
  return a === 1 ? '1ʳᵉ année' : `${a}ᵉ année`;
};
export const isBattleClass = (programme: unknown, annee: unknown): boolean => classCode(programme, annee) === BATTLE_CLASS;

export function parseClassCode(code: string | null | undefined): { programme: ProgrammeId; annee: AnneeId } | null {
  const m = /^([A-Za-z]+)([1-7])$/.exec(String(code ?? '').trim());
  if (!m || !byId.has(m[1].toUpperCase() as ProgrammeId)) return null;
  const annee = Number(m[2]) as AnneeId;
  return anneesFor(m[1].toUpperCase()).includes(annee) ? { programme: m[1].toUpperCase() as ProgrammeId, annee } : null;
}

// ---------- Contenu : quels modules pour quelle classe ----------
/** Codes d'accès d'un étudiant : sa classe, et classe + spécialité (ex. IG3 et IG3-ARI). */
export function accessCodes(programme: unknown, annee: unknown, specialite?: unknown): string[] {
  const base = classCode(programme, annee);
  const spec = normalizeSpecialiteFor(programme, annee, specialite);
  return spec ? [base, `${base}-${spec}`] : [base];
}
/** Classes visées par un module (`cursus`). Ancien format : `annee: 2` = IG2 ; rien = IG3. */
export function moduleCodes(m: Pick<ModuleMeta, 'cursus' | 'annee'>): string[] {
  if (Array.isArray(m.cursus) && m.cursus.length) return m.cursus.map(String);
  return [`IG${normalizeAnneeValue(m.annee)}`];
}
export function moduleVisibleFor(m: Pick<ModuleMeta, 'cursus' | 'annee'>, programme: unknown, annee: unknown, specialite?: unknown): boolean {
  const mine = accessCodes(programme, annee, specialite);
  return moduleCodes(m).some((c) => mine.includes(c));
}
/** Établissement visé par un module, déduit de ses codes `cursus` (ex. ["MED1"] → fss). */
export function institutionForModule(m: Pick<ModuleMeta, 'cursus' | 'annee'>): InstitutionId {
  for (const code of moduleCodes(m)) {
    const parsed = parseClassCode(code.split('-')[0]);
    if (parsed) return institutionFor(parsed.programme);
  }
  return DEFAULT_INSTITUTION;
}

/**
 * Les modules d'une autre classe sont-ils ouverts à la lecture ? Non pour l'instant : on peut les parcourir
 * (aperçu : description et plan des chapitres) mais pas les ouvrir ; l'accès complet est prévu en option.
 * Passer à `true` pour tout ouvrir (la limite est côté interface : voir ModuleGate).
 */
export const OPEN_OTHER_CLASSES = false;
