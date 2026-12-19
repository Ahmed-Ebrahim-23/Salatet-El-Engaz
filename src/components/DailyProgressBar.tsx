import { Star } from 'lucide-react';
import type { TodayVegetableSummary } from '../hooks/useSessions';
import { TodaySaladPopover } from './TodaySaladPopover';

interface DailyProgressBarProps {
  totalSeconds: number;
  goalMinutes: number;
  vegetables: TodayVegetableSummary[];
}

const STAR_THRESHOLDS = [33, 66, 100] as const;

function formatProgressTime(totalSeconds: number): string {
  if (totalSeconds <= 0) {
    return '0 min';
  }
  if (totalSeconds < 60) {
    return `${totalSeconds}s`;
  }
  return `${Math.floor(totalSeconds / 60)} min`;
}

export function DailyProgressBar({
  totalSeconds,
  goalMinutes,
  vegetables,
}: DailyProgressBarProps) {
  const goalSeconds = Math.max(1, goalMinutes * 60);
  const rawPercent = (totalSeconds / goalSeconds) * 100;
  const percent = Math.min(100, rawPercent);
  const fillWidth = totalSeconds > 0 ? Math.max(2, percent) : 0;

  return (
    <footer className="mx-auto w-full max-w-xl pt-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1" aria-label="Daily milestones">
          {STAR_THRESHOLDS.map((threshold) => {
            const earned = percent >= threshold;
            return (
              <Star
                key={threshold}
                className="h-4.5 w-4.5 transition-colors duration-300"
                color={earned ? '#F5C518' : '#475569'}
                fill={earned ? '#F5C518' : 'none'}
                aria-hidden="true"
              />
            );
          })}
        </div>

        <p className="text-xs font-semibold tabular-nums text-slate-200 sm:text-sm">
          Today&apos;s Progress:{' '}
          <span className="text-cyan-300">
            {formatProgressTime(totalSeconds)}
          </span>{' '}
          <span className="text-slate-400">/ {goalMinutes} min</span>
        </p>

        <TodaySaladPopover vegetables={vegetables} />
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Today's focus progress"
        className="h-7 w-full overflow-hidden rounded-xl border border-cyan-400/50 bg-[#1D222A] p-1"
      >
        <div
          className="h-full rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 ease-out"
          style={{ width: `${fillWidth}%` }}
        />
      </div>
    </footer>
  );
}
