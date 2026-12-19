import {
  SALAD_ITEMS,
  TEST_SALAD_ITEM,
  type SaladItem,
} from '../data/saladItems';
import type { TodayVegetableSummary } from '../hooks/useSessions';
import { DailyProgressBar } from './DailyProgressBar';
import { SaladIcon } from './SaladIcon';

interface SaladGridProps {
  onSelect: (item: SaladItem) => void;
  todayVegetables: TodayVegetableSummary[];
  todayTotalSeconds: number;
  dailyGoalMinutes: number;
}

export function SaladGrid({
  onSelect,
  todayVegetables,
  todayTotalSeconds,
  dailyGoalMinutes,
}: SaladGridProps) {
  return (
    <main className="flex min-h-screen flex-col justify-between px-6 py-8">
      <section className="my-auto flex flex-col items-center">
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
                <SaladIcon
                  id={item.id}
                  className="h-16 w-16 sm:h-20 sm:w-20"
                />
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

        {import.meta.env.DEV && (
          <button
            type="button"
            onClick={() => onSelect(TEST_SALAD_ITEM)}
            aria-label="Test Timer - 5 seconds"
            className="mt-10 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#3E4654] bg-[#2C323C] px-4 py-2 text-xs font-semibold text-slate-300 transition-all duration-150 hover:border-[#38BDF8]/60 hover:bg-[#353C48] hover:text-[#38BDF8] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none active:scale-95"
          >
            <SaladIcon id="test" className="h-5 w-5" />
            <span>Test Timer · 5s</span>
          </button>
        )}
      </section>

      <DailyProgressBar
        totalSeconds={todayTotalSeconds}
        goalMinutes={dailyGoalMinutes}
        vegetables={todayVegetables}
      />
    </main>
  );
}
