import { Salad } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { TodayVegetableSummary } from '../hooks/useSessions';
import { SaladIcon } from './SaladIcon';

interface TodaySaladPopoverProps {
  vegetables: TodayVegetableSummary[];
}

export function TodaySaladPopover({ vegetables }: TodaySaladPopoverProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isOpen = isHovered || isPinned;
  const totalCount = vegetables.reduce((sum, entry) => sum + entry.count, 0);

  useEffect(() => {
    if (!isPinned) {
      return;
    }

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsPinned(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        setIsPinned(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPinned]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        onClick={() => setIsPinned((prev) => !prev)}
        aria-label="Show today's salad"
        aria-expanded={isOpen}
        title="Today's salad"
        className="relative flex cursor-pointer items-center justify-center rounded-xl p-1 transition-transform duration-150 hover:scale-110 focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:outline-none"
      >
        <img
          src="/favicon.svg"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-7 w-7 select-none"
        />
        {totalCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold tabular-nums text-slate-950">
            {totalCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          role="region"
          aria-label="Today's salad breakdown"
          className="absolute right-0 bottom-full z-20 pb-2"
        >
          <div className="w-64 rounded-2xl border border-[#363E4A] bg-[#1E232B] p-4 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Salad
                  className="h-4 w-4 text-emerald-400"
                  aria-hidden="true"
                />
                <h2 className="text-xs font-bold text-slate-100">
                  Today&apos;s Salad
                </h2>
              </div>
              {totalCount > 0 && (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-300">
                  {totalCount}
                </span>
              )}
            </div>

            {vegetables.length === 0 ? (
              <p className="mt-3 text-xs text-slate-400">
                No sessions completed today yet.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {vegetables.map((entry) => (
                  <div
                    key={entry.item.id}
                    title={entry.item.name}
                    className="flex items-center gap-1.5 rounded-xl border border-[#323946] bg-[#262B33] px-2.5 py-1.5"
                  >
                    <SaladIcon id={entry.item.id} className="h-7 w-7" />
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: entry.item.color }}
                    >
                      ×{entry.count}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
