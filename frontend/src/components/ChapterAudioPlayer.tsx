import { RefObject } from 'react';
import { Cross, Pause, Play, Volume } from '@getpapillon/papicons';
import { cn } from '@/lib/utils';
import { useChapterSpeech } from '@/lib/useChapterSpeech';

/**
 * Lecture audio d'un chapitre (accessibilité / révision mains libres), via la synthèse
 * vocale du navigateur : aucun serveur, aucun coût, mais qualité de voix variable selon
 * l'appareil. Le bloc en cours de lecture est surligné (classe .tts-active, voir index.css).
 */
export function ChapterAudioPlayer({ containerRef, resetKey }: { containerRef: RefObject<HTMLElement | null>; resetKey: unknown }) {
  const { status, rate, play, pause, stop, cycleRate } = useChapterSpeech(containerRef, resetKey);

  if (status === 'unsupported') return null;

  return (
    <div className="card mb-4 flex flex-wrap items-center gap-2.5 p-3 sm:p-3.5">
      <span className="flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-muted">
        <Volume size={16} className="text-brand" />
        Écouter ce chapitre
      </span>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={status === 'playing' ? pause : play}
          className="btn btn-primary !px-3.5 !py-1.5 text-xs"
        >
          {status === 'playing' ? <Pause size={15} /> : <Play size={15} />}
          {status === 'playing' ? 'Pause' : status === 'paused' ? 'Reprendre' : 'Lire'}
        </button>
        {status !== 'idle' && (
          <button type="button" onClick={stop} className="btn btn-soft !px-2.5 !py-1.5 text-xs" aria-label="Arrêter la lecture">
            <Cross size={15} />
          </button>
        )}
        <button
          type="button"
          onClick={cycleRate}
          className={cn('btn btn-soft !px-2.5 !py-1.5 text-xs font-mono font-extrabold')}
          aria-label="Changer la vitesse de lecture"
          title="Vitesse de lecture"
        >
          {rate}×
        </button>
      </div>
    </div>
  );
}
