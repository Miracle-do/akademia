import type { CSSProperties } from 'react';
import { useChristmas } from '@/lib/christmas';
import { ChristmasTreeSticker, GiftStackSticker, HangingBauble, SnowDriftCorner, SnowflakeSvg } from './ChristmasStickers';

const FLAKES: Array<{ x: string; size: string; dur: string; delay: string; drift: string; opacity: string }> = [
  { x: '4%', size: '14px', dur: '17s', delay: '-2s', drift: '22px', opacity: '0.62' },
  { x: '11%', size: '10px', dur: '14s', delay: '-8s', drift: '-16px', opacity: '0.45' },
  { x: '19%', size: '16px', dur: '20s', delay: '-5s', drift: '18px', opacity: '0.52' },
  { x: '27%', size: '11px', dur: '15s', delay: '-11s', drift: '-20px', opacity: '0.42' },
  { x: '36%', size: '13px', dur: '19s', delay: '-3s', drift: '14px', opacity: '0.48' },
  { x: '45%', size: '10px', dur: '16s', delay: '-13s', drift: '20px', opacity: '0.38' },
  { x: '54%', size: '15px', dur: '22s', delay: '-7s', drift: '-18px', opacity: '0.5' },
  { x: '63%', size: '11px', dur: '15s', delay: '-1s', drift: '16px', opacity: '0.44' },
  { x: '72%', size: '16px', dur: '18s', delay: '-10s', drift: '-22px', opacity: '0.58' },
  { x: '80%', size: '12px', dur: '16s', delay: '-4s', drift: '14px', opacity: '0.46' },
  { x: '88%', size: '14px', dur: '21s', delay: '-9s', drift: '-16px', opacity: '0.55' },
  { x: '95%', size: '11px', dur: '14s', delay: '-6s', drift: '-14px', opacity: '0.48' },
];

interface ChristmasOverlayProps {
  /** Mode discret (ex: pages de lecture de cours, QCM, examens). */
  subtle?: boolean;
  /** Masque la boule suspendue et les cadeaux de coin (ex: auth mobile). */
  snowOnly?: boolean;
}

/**
 * Couche décorative de Noël : neige douce, boule suspendue et coins enneigés.
 * 100 % non interactive (pointer-events-none) et respecte prefers-reduced-motion.
 */
export default function ChristmasOverlay({ subtle = false, snowOnly = false }: ChristmasOverlayProps) {
  const { active } = useChristmas();
  if (!active) return null;

  const visibleFlakes = subtle ? FLAKES.slice(0, 6) : FLAKES;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Flocons flottants */}
      {visibleFlakes.map((f, i) => (
        <span
          key={i}
          className="xmas-snowflake"
          style={
            {
              '--flake-x': f.x,
              '--flake-size': f.size,
              '--flake-dur': f.dur,
              '--flake-delay': f.delay,
              '--flake-drift': f.drift,
              '--flake-opacity': subtle ? '0.28' : f.opacity,
            } as CSSProperties
          }
        >
          <SnowflakeSvg size={18} className="h-full w-full" />
        </span>
      ))}

      {/* Boule suspendue en haut à droite (desktop uniquement, hors mode lecture) */}
      {!subtle && !snowOnly && (
        <div className="fixed right-3 top-14 z-20 hidden lg:block xl:right-6">
          <HangingBauble size={34} variant="red" stringHeight={34} />
        </div>
      )}

      {/* Coins enneigés, sapin lumineux & petits cadeaux discrets en bas sur grands écrans */}
      {!subtle && !snowOnly && (
        <>
          <div className="fixed bottom-0 left-0 z-0 hidden w-56 opacity-95 xl:block lg:left-64">
            <SnowDriftCorner className="w-full" />
            <GiftStackSticker size={58} className="absolute bottom-1 left-1" />
            <ChristmasTreeSticker size={86} className="xmas-tree-glow absolute bottom-6 left-24" />
          </div>
          <div className="fixed bottom-0 right-0 z-0 hidden w-44 opacity-90 xl:block">
            <SnowDriftCorner flip className="w-full" />
            <GiftStackSticker size={56} className="absolute bottom-1 right-2 -scale-x-100" />
          </div>
        </>
      )}
    </div>
  );
}
