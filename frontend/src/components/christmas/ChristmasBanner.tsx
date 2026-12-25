import { ArrowRight } from '@getpapillon/papicons';
import { christmasGreetingLabel, useChristmas } from '@/lib/christmas';
import { FairyLightsGarland, GiftIconSticker, SnowflakeSvg, SparkleStar } from './ChristmasStickers';

interface ChristmasBannerProps {
  onOpenWishes: () => void;
}

/**
 * Bannière festive en haut de la plateforme (style maquette Noël).
 * Dismissible (mémorisée pour la saison) et adaptée aux 11 thèmes + mode sombre.
 */
export default function ChristmasBanner({ onOpenWishes }: ChristmasBannerProps) {
  const { active, bannerDismissed, hideBanner } = useChristmas();
  if (!active || bannerDismissed) return null;

  const greeting = christmasGreetingLabel();

  return (
    <div
      role="region"
      aria-label="Message de Noël Akademia"
      className="xmas-banner relative z-30 overflow-hidden text-white shadow-sm"
    >
      {/* Flocons & étoiles discrets */}
      <SnowflakeSvg size={18} className="xmas-drift-local absolute left-4 top-1.5 hidden text-white/25 sm:block" />
      <SnowflakeSvg size={14} className="xmas-drift-local absolute bottom-1 left-24 hidden text-white/20 md:block" />
      <SparkleStar size={12} color="rgb(255 255 255 / 0.45)" className="absolute right-44 top-1.5 hidden sm:block" />
      <SnowflakeSvg size={16} className="xmas-drift-local absolute right-14 bottom-1 hidden text-white/25 md:block" />
      <FairyLightsGarland className="pointer-events-none absolute inset-x-0 -bottom-3 h-6 opacity-90" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-center sm:justify-start sm:text-left">
          <GiftIconSticker size={22} variant="red" className="shrink-0" />
          <p className="truncate text-xs font-extrabold leading-snug sm:text-[13.5px]">
            <span className="text-gold">{greeting}</span>{' '}
            <span className="hidden font-bold text-white/95 md:inline">
              Que cette période soit remplie de paix, de réussite et de bons moments.
            </span>
            <span className="font-bold text-white/95 md:hidden">
              Paix, réussite & belles révisions !
            </span>
          </p>
          <GiftIconSticker size={20} variant="gold" className="hidden shrink-0 lg:block" />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenWishes}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-slate-900 shadow-sm transition hover:scale-[1.03] hover:brightness-95 active:scale-95 sm:px-3.5 sm:py-1.5 sm:text-xs"
          >
            <span className="hidden sm:inline">Découvrir nos vœux</span>
            <span className="sm:hidden">Nos vœux</span>
            <ArrowRight size={13} className="shrink-0" />
          </button>

          <button
            type="button"
            onClick={hideBanner}
            aria-label="Masquer la bannière de Noël"
            title="Masquer"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
