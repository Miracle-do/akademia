import { useMemo } from 'react';
import { Grid } from '@getpapillon/papicons';
import type { ExamDiagram } from '@/lib/types';

/**
 * Rendu d'un schéma d'épreuve (topologie réseau, protocole, etc.).
 * Le SVG vient du contenu (`content/modules/**`), jamais d'une entrée utilisateur : l'injection est sans risque.
 * Les couleurs du SVG utilisent les variables de thème (rgb(var(--ink)) etc.) pour rester lisibles en clair/sombre.
 */
export default function ExamDiagramCard({ diagram }: { diagram: ExamDiagram }) {
  const markup = useMemo(() => ({ __html: diagram.svg }), [diagram.svg]);
  return (
    <figure className="my-4 overflow-hidden rounded-3xl border-2 border-line bg-card shadow-sm">
      {diagram.title && (
        <figcaption className="flex items-center gap-2 border-b border-line bg-soft/70 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-brand">
          <Grid size={15} />
          {diagram.title}
        </figcaption>
      )}
      <div className="overflow-x-auto p-3 sm:p-5 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full" dangerouslySetInnerHTML={markup} />
      {diagram.caption && (
        <figcaption className="border-t border-line px-4 py-2 text-center text-[11px] font-bold text-muted">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
}
