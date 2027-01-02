import { RefObject, useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export const SPEECH_RATES = [0.85, 1, 1.25, 1.5] as const;

const HIGHLIGHT_CLASS = 'tts-active';
const BLOCK_SELECTOR = 'h2, h3, h4, p, li, blockquote, figcaption, tr';

function supported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/** Texte "lisible" d'un bloc : on ignore le MathML dupliqué de KaTeX, et on lit une ligne de tableau cellule par cellule. */
function cleanText(el: Element): string {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll('.katex-mathml').forEach((n) => n.remove());
  if (clone.tagName === 'TR') {
    const cells = Array.from(clone.querySelectorAll('th, td'));
    return cells
      .map((c) => (c.textContent ?? '').replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join(', ');
  }
  return (clone.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** Liste ordonnée des blocs à lire, sans doublons (paragraphe déjà inclus dans son <li>/<blockquote>, sous-liste déjà incluse dans son <li> parent). */
function collectBlocks(root: HTMLElement): HTMLElement[] {
  const all = Array.from(root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR));
  return all.filter((el) => {
    if (el.tagName === 'P' && (el.closest('li') || el.closest('blockquote'))) return false;
    if (el.tagName === 'LI' && el.parentElement?.closest('li')) return false;
    return cleanText(el).length > 0;
  });
}

/**
 * Lecture audio d'un chapitre via la synthèse vocale du navigateur (Web Speech API).
 * Lit les blocs du conteneur `containerRef` l'un après l'autre, surligne le bloc en cours
 * et s'arrête/se réinitialise quand `resetKey` change (changement de chapitre).
 */
export function useChapterSpeech(containerRef: RefObject<HTMLElement | null>, resetKey: unknown) {
  const [status, setStatus] = useState<SpeechStatus>(supported() ? 'idle' : 'unsupported');
  const [rateIndex, setRateIndex] = useState(1);
  const blocksRef = useRef<HTMLElement[]>([]);
  const indexRef = useRef(0);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const activeElRef = useRef<HTMLElement | null>(null);
  const rateIndexRef = useRef(rateIndex);
  rateIndexRef.current = rateIndex;

  useEffect(() => {
    if (!supported()) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      voiceRef.current =
        voices.find((v) => /^fr/i.test(v.lang) && /france|fr-fr/i.test(`${v.name} ${v.lang}`)) ??
        voices.find((v) => /^fr/i.test(v.lang)) ??
        null;
    };
    pick();
    window.speechSynthesis.addEventListener('voiceschanged', pick);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', pick);
  }, []);

  const clearHighlight = useCallback(() => {
    activeElRef.current?.classList.remove(HIGHLIGHT_CLASS);
    activeElRef.current = null;
  }, []);

  const speakFrom = useCallback(
    (start: number) => {
      const blocks = blocksRef.current;
      if (start >= blocks.length) {
        clearHighlight();
        indexRef.current = 0;
        setStatus('idle');
        return;
      }
      indexRef.current = start;
      const el = blocks[start];
      clearHighlight();
      el.classList.add(HIGHLIGHT_CLASS);
      activeElRef.current = el;
      const rect = el.getBoundingClientRect();
      if (rect.top < 90 || rect.bottom > window.innerHeight - 40) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const utter = new SpeechSynthesisUtterance(cleanText(el));
      utter.lang = 'fr-FR';
      if (voiceRef.current) utter.voice = voiceRef.current;
      utter.rate = SPEECH_RATES[rateIndexRef.current];
      utter.onend = () => {
        if (indexRef.current === start) speakFrom(start + 1);
      };
      utter.onerror = () => {
        if (indexRef.current === start) speakFrom(start + 1);
      };
      window.speechSynthesis.speak(utter);
    },
    [clearHighlight],
  );

  const stop = useCallback(() => {
    if (!supported()) return;
    window.speechSynthesis.cancel();
    clearHighlight();
    indexRef.current = 0;
    setStatus('idle');
  }, [clearHighlight]);

  // Changement de chapitre (ou démontage) : on coupe net la lecture en cours.
  useEffect(() => {
    if (!supported()) return;
    return () => {
      window.speechSynthesis.cancel();
      clearHighlight();
      indexRef.current = 0;
      blocksRef.current = [];
      setStatus('idle');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const play = useCallback(() => {
    if (!supported() || !containerRef.current) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }
    blocksRef.current = collectBlocks(containerRef.current);
    setStatus('playing');
    speakFrom(0);
  }, [status, containerRef, speakFrom]);

  const pause = useCallback(() => {
    if (!supported() || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [status]);

  const cycleRate = useCallback(() => {
    setRateIndex((i) => (i + 1) % SPEECH_RATES.length);
  }, []);

  return { status, rate: SPEECH_RATES[rateIndex], play, pause, stop, cycleRate };
}
