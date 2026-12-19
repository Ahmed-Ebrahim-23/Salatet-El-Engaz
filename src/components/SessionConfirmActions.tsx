import { Check, X } from 'lucide-react';
import {
  getSaladItemDurationSeconds,
  type SaladItem,
} from '../data/saladItems';

interface SessionConfirmActionsProps {
  item: SaladItem;
  onConfirm: () => void;
  onDiscard: () => void;
}

function formatDurationLabel(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  return `${Math.round(seconds / 60)} min`;
}

export function SessionConfirmActions({
  item,
  onConfirm,
  onDiscard,
}: SessionConfirmActionsProps) {
  const durationLabel = formatDurationLabel(getSaladItemDurationSeconds(item));

  return (
    <div className="mt-12 flex flex-col items-center">
      <p className="text-center text-xs text-slate-400">
        Add this{' '}
        <span className="font-semibold" style={{ color: item.color }}>
          {durationLabel} {item.name}
        </span>{' '}
        session to today&apos;s salad?
      </p>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onDiscard}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#3E4654] bg-[#2C323C] px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-[#353C48] hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none active:scale-95"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Discard</span>
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none active:scale-95"
          style={{
            backgroundColor: item.color,
            boxShadow: `0 10px 24px ${item.color}45`,
          }}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Add to Salad</span>
        </button>
      </div>
    </div>
  );
}
