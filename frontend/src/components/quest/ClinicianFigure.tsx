import { useEffect, useId, useRef } from 'react';
import './quest.css';

/**
 * Le Dr Carmen Assogba : une silhouette en blouse et calot chirurgical, masque relevé,
 * qui veille sur le Staff Fantôme. Même technique que HoodedFigure (couches SVG en
 * profondeur CSS 3D, inclinaison au pointeur) mais habillage clinique — blanc/rouge FSS
 * au lieu du vert hacker, croix médicale au lieu d'étincelles, halo doux au lieu de radar agressif.
 */
export function ClinicianFigure({ size = 140, talk = false, tilt = true, className = '' }: { size?: number; talk?: boolean; tilt?: boolean; className?: string }) {
  const id = useId().replace(/:/g, '');
  const rig = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tilt || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = rig.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
        el.style.transform = `rotateY(${(dx * 18).toFixed(1)}deg) rotateX(${(-dy * 12).toFixed(1)}deg)`;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, [tilt]);

  const L = (z: number, children: React.ReactNode) => (
    <svg className="layer" viewBox="0 0 240 300" style={{ transform: `translateZ(${z}px)` }} aria-hidden="true">{children}</svg>
  );

  return (
    <div className={`qx-fig ${talk ? 'talk' : ''} ${className}`} style={{ width: size, height: size * 1.25 }} role="img" aria-label="Le Dr Carmen Assogba, en blouse, masque abaissé">
      <div className="rig" ref={rig}>
        {L(-60, (
          <>
            <defs>
              <radialGradient id={`${id}h`}><stop offset="0" stopColor="#ff9b9b" stopOpacity=".4" /><stop offset=".6" stopColor="#C8202F" stopOpacity=".14" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
            </defs>
            <circle className="halo" cx="120" cy="130" r="122" fill={`url(#${id}h)`} />
            <g className="radar" stroke="#2fb8a6" strokeOpacity=".28" fill="none">
              <circle cx="120" cy="130" r="150" strokeDasharray="2 10" />
              <circle cx="120" cy="130" r="112" strokeDasharray="1 8" />
              <circle cx="120" cy="130" r="78" strokeDasharray="1 6" />
            </g>
            <g className="sparks" stroke="#C8202F" strokeWidth="1.6" strokeLinecap="round" opacity=".85">
              {[['28', '36', 0], ['206', '48', -1.1], ['18', '192', -2], ['218', '214', -.5], ['200', '168', -1.7]].map(([x, y, d]) => (
                <g key={String(x)} className="spark" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}>
                  <path d={`M${x} ${Number(y) - 5} V${Number(y) + 5} M${Number(x) - 5} ${y} H${Number(x) + 5}`} />
                </g>
              ))}
            </g>
          </>
        ))}
        {L(0, (
          <>
            <defs>
              <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f6f8" /><stop offset="1" stopColor="#d7dee4" /></linearGradient>
            </defs>
            <path d="M12 300 C 20 236 58 204 120 198 C 182 204 220 236 228 300 Z" fill={`url(#${id}c)`} />
            <path d="M12 300 C 20 236 58 204 120 198" fill="none" stroke="#C8202F" strokeOpacity=".55" strokeWidth="2.2" />
            <path d="M228 300 C 220 236 182 204 120 198" fill="none" stroke="#C8202F" strokeOpacity=".55" strokeWidth="2.2" />
            <path d="M66 232 C 78 262 82 282 80 300 M174 232 C 162 262 158 282 160 300 M120 204 V300" fill="none" stroke="#0f172a" strokeOpacity=".06" strokeWidth="2" />
          </>
        ))}
        {/* Tête entière (calot, visage, regard, masque) en un seul plan : une même rotation 3D rigide,
            pour que le masque reste toujours exactement en place sur le visage, à toute inclinaison. */}
        {L(26, (
          <>
            <defs>
              <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fb8a6" /><stop offset=".55" stopColor="#17867a" stopOpacity=".92" /><stop offset="1" stopColor="#0b4f48" /></linearGradient>
              <radialGradient id={`${id}v`} cx=".5" cy=".4" r=".65"><stop offset="0" stopColor="#a6744f" /><stop offset=".7" stopColor="#8a5a3b" /><stop offset="1" stopColor="#6e4429" /></radialGradient>
            </defs>
            {/* Calot chirurgical : ne couvre que le haut du crâne, le visage reste à découvert */}
            <path d="M120 16 C 70 16 46 56 48 96 C 49 104 54 110 62 110 C 60 76 85 54 120 54 C 155 54 180 76 178 110 C 186 110 191 104 192 96 C 194 56 170 16 120 16 Z" fill={`url(#${id}d)`} />
            <path d="M120 16 C 70 16 46 56 48 96" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2.4" />
            <path d="M120 16 C 170 16 194 56 192 96" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2.4" />
            <path d="M120 18 C 102 30 92 46 90 62" fill="none" stroke="#ffffff" strokeOpacity=".2" strokeWidth="3" strokeLinecap="round" />
            {/* Visage, teint chaud */}
            <path d="M120 64 C 86 64 66 92 68 126 C 70 164 92 192 120 194 C 148 192 170 164 172 126 C 174 92 154 64 120 64 Z" fill={`url(#${id}v)`} />
            {/* Sourcils et regard calme */}
            <path d="M80 110 C 88 104 98 103 106 107 M134 107 C 142 103 152 104 160 110" fill="none" stroke="#3a2415" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
            <g className="eye">
              <ellipse cx="94" cy="120" rx="9" ry="6" fill="#fdf2e9" />
              <circle cx="95" cy="120" r="4.2" fill="#2b1810" />
              <circle cx="96.5" cy="118.3" r="1.2" fill="#fff" opacity=".85" />
            </g>
            <g className="eye">
              <ellipse cx="146" cy="120" rx="9" ry="6" fill="#fdf2e9" />
              <circle cx="147" cy="120" r="4.2" fill="#2b1810" />
              <circle cx="148.5" cy="118.3" r="1.2" fill="#fff" opacity=".85" />
            </g>
            {/* Masque chirurgical abaissé sur le nez et la bouche, cordons vers le calot */}
            <path d="M94 128 C 92 124 92 120 96 114 L 86 100" fill="none" stroke="#dce7ea" strokeWidth="3" strokeLinecap="round" />
            <path d="M146 128 C 148 124 148 120 144 114 L 154 100" fill="none" stroke="#dce7ea" strokeWidth="3" strokeLinecap="round" />
            <path d="M93 128 C 104 121 136 121 147 128 C 150 142 148 156 140 164 C 128 170 112 170 100 164 C 92 156 90 142 93 128 Z" fill="#eef4f6" stroke="#C8202F" strokeOpacity=".4" strokeWidth="1.6" />
            <path d="M98 138 H142 M97 148 H143" fill="none" stroke="#C8202F" strokeOpacity=".22" strokeWidth="1.4" />
          </>
        ))}
        {L(56, (
          <>
            <defs>
              <radialGradient id={`${id}s`}><stop offset="0" stopColor="#C8202F" stopOpacity=".35" /><stop offset="1" stopColor="#C8202F" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse cx="120" cy="296" rx="84" ry="22" fill={`url(#${id}s)`} />
          </>
        ))}
      </div>
    </div>
  );
}
