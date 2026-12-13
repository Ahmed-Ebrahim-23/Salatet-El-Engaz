import { SALAD_ITEMS, type SaladItem } from '../data/saladItems';
import { SaladIcon } from './SaladIcon';

interface SaladGridProps {
  onSelect: (item: SaladItem) => void;
}

export function SaladGrid({ onSelect }: SaladGridProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <div className="grid grid-cols-3 gap-x-10 gap-y-10 sm:gap-x-16 sm:gap-y-12">
        {SALAD_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`${item.name} - ${item.minutes} minutes`}
            className="group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl p-2 outline-none transition-transform duration-200 hover:scale-110 focus-visible:ring-2 focus-visible:ring-white/40 active:scale-95"
          >
            <div
              className="transition-all duration-200"
              style={{
                filter: `drop-shadow(0 8px 18px ${item.color}28)`,
              }}
            >
              <SaladIcon id={item.id} className="h-16 w-16 sm:h-20 sm:w-20" />
            </div>
            <span
              className="text-base font-bold tabular-nums sm:text-lg"
              style={{ color: item.color }}
            >
              {item.minutes}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
