import { Check, Cross as X } from '@getpapillon/papicons';
import { cn } from '@/lib/utils';

/**
 * Options cliquables d'une question à choix multiples (épreuves).
 * Avant verrouillage : simples boutons sélectionnables (une ou plusieurs réponses).
 * Après verrouillage (`locked`) : la ou les bonnes réponses sont surlignées en vert,
 * un choix incorrect sélectionné est surligné en rouge, les autres s'estompent.
 */
export default function ExamChoices({
  choices,
  correctIndices,
  picked,
  locked,
  onPick,
}: {
  choices: string[];
  correctIndices: number[];
  picked: number[];
  locked: boolean;
  onPick: (i: number) => void;
}) {
  return (
    <div className="mt-3 grid gap-2">
      {choices.map((o, i) => {
        const isCorrect = correctIndices.includes(i);
        const isPicked = picked.includes(i);
        return (
          <button
            key={i}
            type="button"
            disabled={locked}
            onClick={() => onPick(i)}
            className={cn(
              'rounded-2xl border-2 px-4 py-2.5 text-left text-sm font-bold transition',
              locked && isCorrect
                ? 'border-good bg-good/15'
                : locked && isPicked && !isCorrect
                  ? 'border-bad bg-bad/10'
                  : !locked
                    ? 'border-line bg-card hover:-translate-y-0.5 hover:border-brand'
                    : 'border-line bg-card opacity-50',
              !locked && isPicked && 'border-brand bg-brand/10',
            )}
          >
            <span className="mr-2 font-mono text-xs text-muted">{String.fromCharCode(65 + i)}</span>
            {o}
            {locked && isCorrect && <Check size={16} className="float-right mt-0.5 shrink-0 text-good" />}
            {locked && isPicked && !isCorrect && <X size={16} className="float-right mt-0.5 shrink-0 text-bad" />}
          </button>
        );
      })}
    </div>
  );
}
