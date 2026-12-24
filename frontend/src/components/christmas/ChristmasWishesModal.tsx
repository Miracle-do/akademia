import { useEffect, useRef } from 'react';
import { Sparkles } from '@getpapillon/papicons';
import { christmasGreetingLabel, fireChristmasConfetti } from '@/lib/christmas';
import { Mascot } from '@/components/Mascot';
import {
  FairyLightsGarland,
  GiftStackSticker,
  HollySprig,
  SnowflakeSvg,
  SnowGlobeSticker,
  SparkleStar,
} from './ChristmasStickers';

interface ChristmasWishesModalProps {
  open: boolean;
  onClose: () => void;
  displayName?: string;
}

/**
 * Carte de vœux de Noël interactive (native <dialog>).
 * S'adapte automatiquement à tous les thèmes et modes clair/sombre.
 */
export default function ChristmasWishesModal({ open, onClose, displayName }: ChristmasWishesModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
      fireChristmasConfetti();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open]);

  if (!open) return null;

  const greeting = christmasGreetingLabel();
  const who = displayName ? `${displayName}, ` : '';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="xmas-wishes-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-visible rounded-4xl border border-line/70 bg-bg p-0 text-ink shadow-pop outline-none animate-pop"
    >
      <div className="relative overflow-hidden rounded-4xl">
        {/* Bandeau festif supérieur */}
        <div className="xmas-banner relative px-6 pb-8 pt-6 text-center text-white">
          <FairyLightsGarland className="absolute inset-x-0 top-0" />
          <SnowflakeSvg size={22} className="xmas-drift-local absolute left-5 top-8 text-white/30" />
          <SnowflakeSvg size={18} className="xmas-drift-local absolute right-6 top-10 text-white/25" />
          <SparkleStar size={16} color="#FDE047" className="xmas-star-pulse absolute left-14 bottom-4" />
          <SparkleStar size={14} color="#FFFFFF" className="xmas-star-pulse absolute right-14 bottom-5" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la carte de vœux"
            className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-base font-black text-white transition hover:bg-white/25"
          >
            ×
          </button>

          <div className="relative z-10 mt-2 flex items-end justify-center gap-2">
            <SnowGlobeSticker size={88} className="-rotate-3" />
            <Mascot mood="happy" santaHat size={108} className="-ml-3" />
          </div>

          <h2 id="xmas-wishes-title" className="xmas-script relative z-10 mt-2 text-4xl leading-none text-white drop-shadow">
            {greeting}
          </h2>
          <p className="relative z-10 mt-1 text-xs font-extrabold uppercase tracking-widest text-gold">
            L’équipe Akademia te souhaite le meilleur
          </p>
        </div>

        {/* Corps de la carte */}
        <div className="relative bg-card px-6 pb-6 pt-5 text-center">
          <HollySprig size={38} className="absolute -right-1 -top-5 rotate-12" />

          <p className="text-sm font-bold leading-relaxed text-ink">
            {who}que cette fin d’année t’apporte de la <span className="text-brand">paix</span>, de la{' '}
            <span className="text-brand">joie</span> et plein de réussite dans tes études !
          </p>
          <p className="mt-2.5 text-xs font-semibold leading-relaxed text-muted">
            Merci de faire vivre la communauté Akademia, à l’ENEAM, à la FSS et à GAZA FORMATION. Prends soin de toi,
            profite de tes proches… et on garde la flamme allumée pour la suite !
          </p>

          <div className="my-4 flex justify-center">
            <GiftStackSticker size={84} />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={fireChristmasConfetti}
              className="btn btn-primary flex-1"
            >
              <Sparkles size={16} /> Lancer la magie
            </button>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              className="btn btn-soft flex-1"
            >
              Retourner réviser
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
