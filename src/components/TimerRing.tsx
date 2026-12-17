import type { SaladItem } from '../data/saladItems';
import { formatTimerSeconds } from '../hooks/useSaladTimer';
import { SaladIcon } from './SaladIcon';

interface TimerRingProps {
  item: SaladItem;
  remainingSeconds: number;
  progress: number;
  isCompleted: boolean;
}

const RADIUS = 124;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TimerRing({
  item,
  remainingSeconds,
  progress,
  isCompleted,
}: TimerRingProps) {
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-76 sm:w-76">
      <svg
        viewBox="0 0 280 280"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="140"
          cy="140"
          r={RADIUS}
          fill="none"
          stroke="#323842"
          strokeWidth="6"
        />
        <circle
          cx="140"
          cy="140"
          r={RADIUS}
          fill="none"
          stroke={item.color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-300 ease-linear"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <SaladIcon id={item.id} className="h-20 w-20 sm:h-24 sm:w-24" />
        <div
          className="mt-5 rounded-xl bg-[#1C2027] px-5 py-2 text-2xl font-bold tracking-wider tabular-nums shadow-inner sm:text-3xl"
          style={{ color: item.color }}
        >
          {formatTimerSeconds(remainingSeconds)}
        </div>
        {isCompleted && (
          <span className="mt-2 text-xs font-medium tracking-wide text-slate-300">
            Done!
          </span>
        )}
      </div>
    </div>
  );
}
