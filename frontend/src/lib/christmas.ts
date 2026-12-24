import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type ChristmasPref = 'auto' | 'on' | 'off';

const PREF_KEY = 'akademia:christmas';
const BANNER_DISMISSED_PREFIX = 'akademia:christmas:banner-dismissed:';
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

/** Retourne vrai pendant la saison des fêtes (1er décembre → 7 janvier inclus). */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const m = date.getMonth(); // 0 = janv., 11 = déc.
  const d = date.getDate();
  return (m === 11 && d >= 1) || (m === 0 && d <= 7);
}

/** Année saisonnière (ex: déc. 2026 et janv. 2027 partagent la saison « 2026 »). */
export function christmasSeasonKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  return String(date.getMonth() === 0 ? y - 1 : y);
}

function readQueryOverride(): ChristmasPref | null {
  if (typeof window === 'undefined') return null;
  try {
    const v = new URLSearchParams(window.location.search).get('noel');
    if (v === '1' || v === 'on' || v === 'true') return 'on';
    if (v === '0' || v === 'off' || v === 'false') return 'off';
    if (v === 'auto') return 'auto';
  } catch {
    /* ignore */
  }
  return null;
}

export function readChristmasPref(): ChristmasPref {
  try {
    const q = readQueryOverride();
    if (q) return q;
    const v = localStorage.getItem(PREF_KEY);
    if (v === 'on' || v === 'off' || v === 'auto') return v;
  } catch {
    /* ignore */
  }
  return 'auto';
}

export function isChristmasActive(pref: ChristmasPref = readChristmasPref()): boolean {
  if (pref === 'on') return true;
  if (pref === 'off') return false;
  return isChristmasSeason();
}

export function applyChristmas(pref: ChristmasPref = readChristmasPref()): boolean {
  const active = isChristmasActive(pref);
  if (typeof document !== 'undefined') {
    if (active) document.documentElement.setAttribute('data-christmas', 'on');
    else document.documentElement.removeAttribute('data-christmas');
  }
  return active;
}

export function setChristmasPref(pref: ChristmasPref) {
  try {
    localStorage.setItem(PREF_KEY, pref);
  } catch {
    /* ignore */
  }
  applyChristmas(pref);
  notify();
}

export function isBannerDismissed(): boolean {
  try {
    return localStorage.getItem(BANNER_DISMISSED_PREFIX + christmasSeasonKey()) === '1';
  } catch {
    return false;
  }
}

export function dismissBanner() {
  try {
    localStorage.setItem(BANNER_DISMISSED_PREFIX + christmasSeasonKey(), '1');
  } catch {
    /* ignore */
  }
  notify();
}

export function resetBannerDismissed() {
  try {
    localStorage.removeItem(BANNER_DISMISSED_PREFIX + christmasSeasonKey());
  } catch {
    /* ignore */
  }
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** Préférence + état actif + bannière de Noël réactifs dans toute l'application. */
export function useChristmas() {
  const pref = useSyncExternalStore(subscribe, readChristmasPref, () => 'auto' as ChristmasPref);
  const bannerDismissed = useSyncExternalStore(subscribe, isBannerDismissed, () => false);
  const active = isChristmasActive(pref);

  useEffect(() => {
    applyChristmas(pref);
  }, [pref]);

  const setPref = useCallback((next: ChristmasPref) => setChristmasPref(next), []);
  const hideBanner = useCallback(() => dismissBanner(), []);
  const showBanner = useCallback(() => resetBannerDismissed(), []);

  return { pref, active, bannerDismissed, setPref, hideBanner, showBanner };
}

/** Confettis festifs de Noël (rouge, or, sapin, neige + couleur du thème actif). */
export function fireChristmasConfetti() {
  if (typeof window === 'undefined') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  let brandHex = '#7C3AED';
  try {
    const rgb = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim();
    const parts = rgb.split(/\s+/).map(Number);
    if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
      brandHex = `rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`;
    }
  } catch {
    /* ignore */
  }

  const colors = ['#E11D48', '#FACC15', '#16A34A', '#FFFFFF', '#F59E0B', brandHex];
  void import('canvas-confetti').then(({ default: confetti }) => {
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.58 }, colors });
    window.setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 65, origin: { x: 0.05, y: 0.65 }, colors });
      confetti({ particleCount: 55, angle: 120, spread: 65, origin: { x: 0.95, y: 0.65 }, colors });
    }, 220);
  });
}

/** Message d'ouverture des vœux de Noël (adapté à l'année en cours). */
export function christmasGreetingLabel(date: Date = new Date()): string {
  const m = date.getMonth();
  const d = date.getDate();
  if (m === 0) return 'Joyeuses fêtes & Bonne année !';
  if (m === 11 && d === 25) return 'Joyeux Noël !';
  if (m === 11 && d === 24) return 'Joyeux réveillon de Noël !';
  if (m === 11 && d >= 26) return 'Joyeuses fêtes de fin d’année !';
  return 'Joyeux Noël !';
}
