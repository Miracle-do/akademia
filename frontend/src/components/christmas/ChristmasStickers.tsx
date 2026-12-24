import { useId } from 'react';
import { cn } from '@/lib/utils';

interface StickerProps {
  size?: number;
  className?: string;
}

/**
 * Bonnet de Noël en style sticker brillant (inspiré du pack de stickers Akademia).
 * S'accroche sur la mascotte, les cartes KPI et les avatars.
 */
export function SantaHat({ size = 34, className }: StickerProps) {
  const uid = useId();
  const redId = `xmas-hat-red-${uid}`;
  const furId = `xmas-hat-fur-${uid}`;
  return (
    <svg
      width={size}
      height={Math.round(size * 0.82)}
      viewBox="0 0 64 52"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]', className)}
    >
      <defs>
        <linearGradient id={redId} x1="12" y1="6" x2="48" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5266" />
          <stop offset="48%" stopColor="#E11D38" />
          <stop offset="100%" stopColor="#9F1228" />
        </linearGradient>
        <linearGradient id={furId} x1="6" y1="30" x2="6" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F1F5FD" />
          <stop offset="100%" stopColor="#D6E0F5" />
        </linearGradient>
      </defs>

      {/* Corps du bonnet courbé */}
      <path
        d="M11 33C12 19 22 6 39 7C47 7.5 53 13 55 21C56.5 27 57 30 58 31C53 31.5 49 28 47 23C45.5 18 41 16 37 19C35 20.5 34.5 25 36 33Z"
        fill={`url(#${redId})`}
        stroke="#2B1420"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Pli / volume gauche */}
      <path
        d="M11 33C14 14 29 5 44 10L41 34Z"
        fill={`url(#${redId})`}
        stroke="#2B1420"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Reflet doux */}
      <path
        d="M19 24C21.5 15 28 11 35 12"
        stroke="rgb(255 255 255 / 0.45)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Bande de fourrure blanche */}
      <path
        d="M7 36C7 31.5 11.5 29 17 30.5C21 28 28 28 32 30.5C37 28 45 29 47.5 33.5C50 37.5 47.5 43.5 42 43.5C37 44 33 43 28 43.5C23 44 18 44 13 43.5C8.5 43 7 39.5 7 36Z"
        fill={`url(#${furId})`}
        stroke="#2B1420"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Pompon duveteux */}
      <circle cx="55.5" cy="29.5" r="7" fill={`url(#${furId})`} stroke="#2B1420" strokeWidth="2.8" />
      <circle cx="53.5" cy="27.2" r="2.2" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}

/**
 * Petit flocon cristallin à 6 branches.
 */
export function SnowflakeSvg({ size = 18, className }: StickerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 16 16)`}>
            <line x1="16" y1="3" x2="16" y2="29" />
            <polyline points="12.5,6.8 16,10.2 19.5,6.8" />
            <polyline points="12.5,25.2 16,21.8 19.5,25.2" />
          </g>
        ))}
        <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/**
 * Branche de houx vernissée avec 3 baies rouges.
 */
export function HollySprig({ size = 40, className }: StickerProps) {
  const leafId = `xmas-holly-leaf-${useId()}`;
  return (
    <svg
      width={size}
      height={Math.round(size * 0.85)}
      viewBox="0 0 56 48"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]', className)}
    >
      <defs>
        <linearGradient id={leafId} x1="8" y1="10" x2="46" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      {/* Feuille gauche */}
      <path
        d="M27 25C20 26 11 23 5 15C10 14 14 12 16 8C20 12 24 12 28 11C28 16 28 21 27 25Z"
        fill={`url(#${leafId})`}
        stroke="#0F2D1D"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M25 22C19 20 13 17 9 14" stroke="#BBF7D0" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      {/* Feuille droite */}
      <path
        d="M30 24C37 22 44 17 50 11C49 16 50 20 53 23C47 26 44 30 43 35C38 31 33 29 30 24Z"
        fill={`url(#${leafId})`}
        stroke="#0F2D1D"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M33 23C39 20 44 17 47 15" stroke="#BBF7D0" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      {/* Feuille basse */}
      <path
        d="M28 26C29 32 27 39 23 44C21 40 18 39 14 38C18 34 19 30 21 26Z"
        fill={`url(#${leafId})`}
        stroke="#0F2D1D"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 3 baies rouges */}
      <circle cx="24" cy="24" r="5" fill="#DC2626" stroke="#3B0A14" strokeWidth="2.2" />
      <circle cx="32.5" cy="25" r="5" fill="#EF4444" stroke="#3B0A14" strokeWidth="2.2" />
      <circle cx="28" cy="31" r="5" fill="#DC2626" stroke="#3B0A14" strokeWidth="2.2" />
      {/* Reflets */}
      <circle cx="22.4" cy="22.2" r="1.5" fill="#FFFFFF" opacity="0.85" />
      <circle cx="31" cy="23.2" r="1.5" fill="#FFFFFF" opacity="0.85" />
      <circle cx="26.5" cy="29.2" r="1.5" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}

/**
 * Petit cadeau emballé pour les bannières et boutons.
 */
export function GiftIconSticker({ size = 26, variant = 'red', className }: StickerProps & { variant?: 'red' | 'brand' | 'gold' }) {
  const palette =
    variant === 'brand'
      ? { box1: 'rgb(var(--brand-light))', box2: 'rgb(var(--brand-deep))', ribbon: '#FACC15', ribbonDeep: '#D97706' }
      : variant === 'gold'
        ? { box1: '#FDE047', box2: '#D97706', ribbon: '#EF4444', ribbonDeep: '#991B1B' }
        : { box1: '#F43F5E', box2: '#BE123C', ribbon: '#FACC15', ribbonDeep: '#CA8A04' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none shrink-0 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]', className)}
    >
      {/* Boucles du nœud */}
      <path
        d="M20 13C17 7 9.5 6.5 9.5 11.5C9.5 14.5 15 14.5 20 14Z"
        fill={palette.ribbon}
        stroke="#2B1420"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M20 13C23 7 30.5 6.5 30.5 11.5C30.5 14.5 25 14.5 20 14Z"
        fill={palette.ribbon}
        stroke="#2B1420"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Corps du cadeau */}
      <rect x="7" y="18" width="26" height="17" rx="3.5" fill={palette.box2} stroke="#2B1420" strokeWidth="2.4" />
      <rect x="8.5" y="18.5" width="12" height="15" rx="2" fill={palette.box1} opacity="0.55" />
      {/* Couvercle */}
      <rect x="5.5" y="13" width="29" height="6.5" rx="2.5" fill={palette.box1} stroke="#2B1420" strokeWidth="2.4" />
      {/* Ruban vertical */}
      <rect x="17" y="13" width="6" height="22" fill={palette.ribbon} stroke="#2B1420" strokeWidth="2" />
      {/* Nœud central */}
      <circle cx="20" cy="13.5" r="3" fill={palette.ribbonDeep} stroke="#2B1420" strokeWidth="2" />
      {/* Éclat */}
      <circle cx="11" cy="16" r="1.1" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

/**
 * Groupe de 3 cadeaux posés dans la neige (adapté au thème actif via --brand).
 */
export function GiftStackSticker({ size = 84, className }: StickerProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.78)}
      viewBox="0 0 116 90"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.22)]', className)}
    >
      {/* Neige sous les cadeaux */}
      <ellipse cx="58" cy="78" rx="50" ry="10" fill="#F1F5FF" stroke="#261B3B" strokeWidth="2.2" />
      <ellipse cx="54" cy="75" rx="38" ry="6" fill="#FFFFFF" opacity="0.9" />

      {/* Petit houx derrière */}
      <path d="M22 48C14 44 10 38 11 32C17 34 22 36 27 42Z" fill="#16A34A" stroke="#102C1D" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M90 50C98 46 103 40 103 33C97 35 92 38 87 44Z" fill="#16A34A" stroke="#102C1D" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Grand cadeau rouge arrière */}
      <g transform="translate(36 16)">
        <path d="M25 14C20 4 10 4 11 11C11.5 15 19 15 25 14Z" fill="#FACC15" stroke="#2B1420" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M25 14C30 4 40 4 39 11C38.5 15 31 15 25 14Z" fill="#FACC15" stroke="#2B1420" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="4" y="18" width="42" height="40" rx="5" fill="#DC2626" stroke="#2B1420" strokeWidth="2.6" />
        <rect x="2" y="13" width="46" height="10" rx="4" fill="#F43F5E" stroke="#2B1420" strokeWidth="2.6" />
        <rect x="20" y="13" width="10" height="45" fill="#FACC15" stroke="#2B1420" strokeWidth="2.2" />
        <rect x="4" y="34" width="42" height="7" fill="#FACC15" opacity="0.22" />
        <circle cx="25" cy="14" r="4" fill="#F59E0B" stroke="#2B1420" strokeWidth="2.2" />
      </g>

      {/* Cadeau couleur du thème à gauche */}
      <g transform="translate(10 38)">
        <path d="M18 11C14 4 7 4 8 9C8.5 12 14 12 18 11Z" fill="#FACC15" stroke="#2B1420" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 11C22 4 29 4 28 9C27.5 12 22 12 18 11Z" fill="#FACC15" stroke="#2B1420" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="3" y="14" width="30" height="26" rx="4" fill="rgb(var(--brand))" stroke="#2B1420" strokeWidth="2.5" />
        <rect x="1.5" y="10" width="33" height="7.5" rx="3" fill="rgb(var(--brand-light))" stroke="#2B1420" strokeWidth="2.5" />
        <rect x="14.5" y="10" width="7" height="30" fill="#FACC15" stroke="#2B1420" strokeWidth="2" />
        <circle cx="18" cy="11" r="3" fill="#F59E0B" stroke="#2B1420" strokeWidth="2" />
      </g>

      {/* Cadeau blanc crème à droite */}
      <g transform="translate(70 43)">
        <path d="M16 9C13 3 7 3 8 7.5C8.5 10 13 10 16 9Z" fill="#EF4444" stroke="#2B1420" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M16 9C19 3 25 3 24 7.5C23.5 10 19 10 16 9Z" fill="#EF4444" stroke="#2B1420" strokeWidth="2.1" strokeLinejoin="round" />
        <rect x="2" y="12" width="28" height="23" rx="3.5" fill="#F8FAFC" stroke="#2B1420" strokeWidth="2.4" />
        <rect x="0.5" y="8.5" width="31" height="6.5" rx="2.8" fill="#FFFFFF" stroke="#2B1420" strokeWidth="2.4" />
        <rect x="13" y="8.5" width="6" height="26.5" fill="#EF4444" stroke="#2B1420" strokeWidth="1.9" />
        <circle cx="16" cy="9.5" r="2.8" fill="#DC2626" stroke="#2B1420" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/**
 * Sapin de Noël illustré (étoile dorée, guirlandes de neige, boules rouges/or/thème, lumières & cadeaux).
 */
export function ChristmasTreeSticker({ size = 132, className }: StickerProps) {
  const uid = useId();
  const pineId = `xmas-pine-${uid}`;
  const starId = `xmas-star-gold-${uid}`;
  const haloId = `xmas-star-halo-${uid}`;
  return (
    <svg
      width={size}
      height={Math.round(size * 1.12)}
      viewBox="0 0 140 156"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.28)]', className)}
    >
      <defs>
        <linearGradient id={pineId} x1="40" y1="24" x2="104" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id={starId} x1="58" y1="4" x2="82" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Base enneigée */}
      <ellipse cx="70" cy="142" rx="56" ry="11" fill="#EAF0FF" stroke="#1E193B" strokeWidth="2.6" />
      <ellipse cx="70" cy="139" rx="46" ry="6.5" fill="#FFFFFF" />

      {/* Tronc */}
      <rect x="61" y="118" width="18" height="22" rx="4" fill="#7C4A27" stroke="#24150B" strokeWidth="2.6" />

      {/* Étage 3 (bas) */}
      <path
        d="M70 58C48 80 28 100 20 116C26 125 46 128 70 128C94 128 114 125 120 116C112 100 92 80 70 58Z"
        fill={`url(#${pineId})`}
        stroke="#0F2D1D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Neige douce sur étage 3 */}
      <path
        d="M27 112C44 120 96 120 113 112"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* Étage 2 (milieu) */}
      <path
        d="M70 36C52 56 36 73 29 88C36 96 52 99 70 99C88 99 104 96 111 88C104 73 88 56 70 36Z"
        fill={`url(#${pineId})`}
        stroke="#0F2D1D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M35 84C51 92 89 92 105 84"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* Étage 1 (haut) */}
      <path
        d="M70 19C57 35 45 50 40 62C46 69 57 72 70 72C83 72 94 69 100 62C95 50 83 35 70 19Z"
        fill={`url(#${pineId})`}
        stroke="#0F2D1D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M46 58C56 64 84 64 94 58"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.92"
      />

      {/* Guirlandes lumineuses */}
      <path d="M51 51C62 56 78 56 89 51" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.8" />
      <path d="M39 76C56 84 84 84 101 76" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.8" />
      <path d="M31 103C54 114 86 114 109 103" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.8" />

      {/* Boules décoratives */}
      <circle cx="60" cy="48" r="4.8" fill="#EF4444" stroke="#2B1420" strokeWidth="2" />
      <circle cx="80" cy="54" r="4.5" fill="#FACC15" stroke="#2B1420" strokeWidth="2" />
      <circle cx="52" cy="74" r="5.2" fill="rgb(var(--brand-light))" stroke="#1E193B" strokeWidth="2" />
      <circle cx="71" cy="78" r="5.4" fill="#EF4444" stroke="#2B1420" strokeWidth="2" />
      <circle cx="91" cy="74" r="5" fill="#FACC15" stroke="#2B1420" strokeWidth="2" />
      <circle cx="43" cy="102" r="5.6" fill="#EF4444" stroke="#2B1420" strokeWidth="2" />
      <circle cx="63" cy="106" r="5.5" fill="#FACC15" stroke="#2B1420" strokeWidth="2" />
      <circle cx="83" cy="105" r="5.4" fill="rgb(var(--brand-light))" stroke="#1E193B" strokeWidth="2" />
      <circle cx="100" cy="102" r="5.2" fill="#EF4444" stroke="#2B1420" strokeWidth="2" />

      {/* Lumières scintillantes */}
      <circle cx="70" cy="42" r="2.6" fill="#FEF08A" className="xmas-bulb-a" style={{ color: '#FEF08A' }} />
      <circle cx="62" cy="68" r="2.4" fill="#FFFFFF" className="xmas-bulb-b" style={{ color: '#FFFFFF' }} />
      <circle cx="82" cy="84" r="2.5" fill="#FEF08A" className="xmas-bulb-a" style={{ color: '#FEF08A' }} />
      <circle cx="54" cy="95" r="2.5" fill="#FEF08A" className="xmas-bulb-b" style={{ color: '#FEF08A' }} />
      <circle cx="74" cy="117" r="2.6" fill="#FFFFFF" className="xmas-bulb-a" style={{ color: '#FFFFFF' }} />

      {/* Reflets blancs sur les boules */}
      <circle cx="58.5" cy="46.4" r="1.4" fill="#FFFFFF" opacity="0.8" />
      <circle cx="69.5" cy="76.2" r="1.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="41.4" cy="100.3" r="1.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="98.4" cy="100.3" r="1.4" fill="#FFFFFF" opacity="0.8" />

      {/* Halo + étoile dorée */}
      <circle cx="70" cy="16" r="18" fill={`url(#${haloId})`} className="xmas-star-pulse" />
      <path
        d="M70 2.5L73.9 10.6L82.8 11.9L76.4 18.1L77.9 27L70 22.8L62.1 27L63.6 18.1L57.2 11.9L66.1 10.6Z"
        fill={`url(#${starId})`}
        stroke="#78350F"
        strokeWidth="2.3"
        strokeLinejoin="round"
        className="xmas-star-pulse"
      />

      {/* Mini cadeaux au pied du sapin */}
      <g transform="translate(22 116)">
        <rect x="2" y="6" width="26" height="21" rx="3" fill="#EF4444" stroke="#2B1420" strokeWidth="2.3" />
        <rect x="12" y="6" width="5.5" height="21" fill="#FACC15" stroke="#2B1420" strokeWidth="1.8" />
        <path d="M15 6C11 1 5 2 6 5.5C6.5 7 11 7 15 6Z" fill="#FACC15" stroke="#2B1420" strokeWidth="1.8" />
        <path d="M15 6C19 1 25 2 24 5.5C23.5 7 19 7 15 6Z" fill="#FACC15" stroke="#2B1420" strokeWidth="1.8" />
      </g>
      <g transform="translate(91 119)">
        <rect x="1" y="5" width="22" height="19" rx="3" fill="#F8FAFC" stroke="#2B1420" strokeWidth="2.2" />
        <rect x="9.5" y="5" width="5" height="19" fill="rgb(var(--brand))" stroke="#2B1420" strokeWidth="1.6" />
        <path d="M12 5C9 1 4 2 5 4.5C5.5 6 9 6 12 5Z" fill="rgb(var(--brand))" stroke="#2B1420" strokeWidth="1.6" />
        <path d="M12 5C15 1 20 2 19 4.5C18.5 6 15 6 12 5Z" fill="rgb(var(--brand))" stroke="#2B1420" strokeWidth="1.6" />
      </g>
      <g transform="translate(56 123)">
        <rect x="1" y="4" width="22" height="17" rx="3" fill="rgb(var(--brand))" stroke="#1E193B" strokeWidth="2.2" />
        <rect x="9.5" y="4" width="5" height="17" fill="#FACC15" stroke="#1E193B" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/**
 * Boule de Noël suspendue avec balancement doux.
 */
export function HangingBauble({
  size = 42,
  variant = 'red',
  stringHeight = 36,
  className,
}: StickerProps & { variant?: 'red' | 'brand' | 'gold'; stringHeight?: number }) {
  const uid = useId();
  const gradId = `xmas-bauble-${variant}-${uid}`;
  const c =
    variant === 'brand'
      ? { a: 'rgb(var(--brand-light))', b: 'rgb(var(--brand-deep))', dec: 'rgb(255 255 255 / 0.65)' }
      : variant === 'gold'
        ? { a: '#FEF08A', b: '#D97706', dec: '#FFFFFF' }
        : { a: '#FB7185', b: '#BE123C', dec: '#FDE047' };

  return (
    <div className={cn('xmas-sway pointer-events-none inline-flex flex-col items-center select-none', className)}>
      <div className="w-[2px] bg-gradient-to-b from-amber-300/70 to-amber-500" style={{ height: stringHeight }} />
      <svg
        width={size}
        height={Math.round(size * 1.15)}
        viewBox="0 0 44 50"
        fill="none"
        aria-hidden="true"
        className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.22)]"
      >
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor={c.a} />
            <stop offset="100%" stopColor={c.b} />
          </radialGradient>
        </defs>
        {/* Anneau + capuchon doré */}
        <circle cx="22" cy="5.5" r="3.2" stroke="#D97706" strokeWidth="2.2" />
        <rect x="16" y="8" width="12" height="6" rx="2" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
        {/* Boule */}
        <circle cx="22" cy="29" r="16.5" fill={`url(#${gradId})`} stroke="#2B1420" strokeWidth="2.4" />
        {/* Reflet brillant */}
        <path d="M13 24C14 19 17.5 16.5 21 16.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        <circle cx="15" cy="28" r="1.8" fill="#FFFFFF" opacity="0.55" />
        {/* Motif central */}
        {variant === 'red' ? (
          <g stroke={c.dec} strokeWidth="1.6" strokeLinecap="round">
            <line x1="22" y1="22" x2="22" y2="36" />
            <line x1="15" y1="29" x2="29" y2="29" />
            <line x1="17" y1="24" x2="27" y2="34" />
            <line x1="27" y1="24" x2="17" y2="34" />
          </g>
        ) : variant === 'gold' ? (
          <path
            d="M22 22L23.8 26.8L29 27.2L25 30.5L26.2 35.5L22 32.8L17.8 35.5L19 30.5L15 27.2L20.2 26.8Z"
            fill={c.dec}
            opacity="0.9"
          />
        ) : (
          <path d="M8 25C16 29 28 29 36 25M8 33C16 37 28 37 36 33" stroke={c.dec} strokeWidth="2.4" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

/**
 * Guirlande d'ampoules chaudes qui scintillent doucement.
 */
export function FairyLightsGarland({ className }: { className?: string }) {
  const bulbs = [
    { x: 24, y: 18, color: '#FDE047', cls: 'xmas-bulb-a' },
    { x: 64, y: 24, color: '#FB7185', cls: 'xmas-bulb-b' },
    { x: 108, y: 21, color: '#FDE047', cls: 'xmas-bulb-a' },
    { x: 152, y: 26, color: '#34D399', cls: 'xmas-bulb-b' },
    { x: 196, y: 21, color: '#FDE047', cls: 'xmas-bulb-a' },
    { x: 238, y: 25, color: '#FB7185', cls: 'xmas-bulb-b' },
    { x: 280, y: 19, color: '#FDE047', cls: 'xmas-bulb-a' },
  ];
  return (
    <svg
      viewBox="0 0 304 38"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none h-7 w-full select-none', className)}
      preserveAspectRatio="xMidYMin meet"
    >
      <path
        d="M0 10C40 24 80 24 120 14C160 28 210 26 252 14C272 20 290 19 304 10"
        stroke="rgb(var(--ink) / 0.35)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {bulbs.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <rect x="-2.5" y="-5" width="5" height="4" rx="1" fill="rgb(var(--ink) / 0.65)" />
          <ellipse
            cx="0"
            cy="3.5"
            rx="4.5"
            ry="6"
            fill={b.color}
            style={{ color: b.color }}
            className={b.cls}
          />
          <circle cx="-1.5" cy="1.8" r="1.4" fill="#FFFFFF" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Boule à neige magique avec un mini sapin à l'intérieur (pour la carte de vœux).
 */
export function SnowGlobeSticker({ size = 112, className }: StickerProps) {
  const uid = useId();
  const skyId = `xmas-globe-sky-${uid}`;
  const baseId = `xmas-globe-base-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none drop-shadow-[0_10px_22px_rgba(0,0,0,0.22)]', className)}
    >
      <defs>
        <radialGradient id={skyId} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="65%" stopColor="#7DD3FC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="rgb(var(--brand))" stopOpacity="0.42" />
        </radialGradient>
        <linearGradient id={baseId} x1="28" y1="86" x2="92" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgb(var(--brand-light))" />
          <stop offset="100%" stopColor="rgb(var(--brand-deep))" />
        </linearGradient>
      </defs>

      {/* Sphère de verre */}
      <circle cx="60" cy="51" r="40" fill={`url(#${skyId})`} stroke="#1E193B" strokeWidth="3" />

      {/* Sol enneigé */}
      <path d="M27 74C38 66 82 66 93 74C86 84 74 90 60 90C46 90 34 84 27 74Z" fill="#FFFFFF" />

      {/* Mini sapin */}
      <rect x="56.5" y="64" width="7" height="10" rx="2" fill="#7C4A27" />
      <path d="M60 40L44 64H76L60 40Z" fill="#15803D" stroke="#0F2D1D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 29L48 48H72L60 29Z" fill="#16A34A" stroke="#0F2D1D" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="60" cy="27" r="4" fill="#FACC15" stroke="#78350F" strokeWidth="1.6" />
      <circle cx="53" cy="56" r="2.6" fill="#EF4444" />
      <circle cx="65" cy="54" r="2.6" fill="#FACC15" />
      <circle cx="60" cy="42" r="2.4" fill="#FB7185" />

      {/* Flocons à l'intérieur */}
      {[
        [38, 38, 2.2],
        [45, 25, 1.8],
        [75, 32, 2.3],
        [81, 52, 2],
        [40, 56, 1.7],
        [68, 22, 1.5],
        [49, 64, 1.6],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.95" />
      ))}

      {/* Reflet courbé sur le verre */}
      <path d="M34 41C36 29 44 21 55 18.5" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />

      {/* Socle */}
      <path d="M30 88C30 82 90 82 90 88L95 104C95 109 25 109 25 104Z" fill={`url(#${baseId})`} stroke="#1E193B" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="60" cy="87" rx="30" ry="5" fill="rgb(var(--brand-light))" stroke="#1E193B" strokeWidth="2.4" />
      <rect x="44" y="94" width="32" height="5.5" rx="2.75" fill="#FACC15" opacity="0.9" />
    </svg>
  );
}

/**
 * Coin de neige avec silhouettes de sapins (s'adapte au thème via --soft / --brand).
 */
export function SnowDriftCorner({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 180 110"
      fill="none"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none',
        flip && '-scale-x-100',
        className,
      )}
    >
      <path
        d="M0 110V26C28 34 46 52 72 64C102 78 140 82 180 110H0Z"
        fill="rgb(var(--brand) / 0.14)"
      />
      {/* Petits sapins lointains */}
      <path d="M26 78L36 52L46 78H26Z" fill="rgb(var(--brand) / 0.24)" />
      <path d="M46 84L53 66L60 84H46Z" fill="rgb(var(--brand) / 0.18)" />
      {/* Neige premier plan */}
      <path
        d="M0 110V64C34 62 66 78 96 86C124 94 152 94 180 110H0Z"
        fill="rgb(var(--card) / 0.85)"
      />
    </svg>
  );
}

/**
 * Étoile scintillante 4 branches (jaune or / thème).
 */
export function SparkleStar({ size = 18, color = '#FACC15', className }: StickerProps & { color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <path
        d="M12 1.5C13.2 7.5 16.5 10.8 22.5 12C16.5 13.2 13.2 16.5 12 22.5C10.8 16.5 7.5 13.2 1.5 12C7.5 10.8 10.8 7.5 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}
