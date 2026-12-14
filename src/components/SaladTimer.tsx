import { useEffect } from 'react';
import type { SaladItem } from '../data/saladItems';
import { useFullscreen } from '../hooks/useFullscreen';
import { formatTimerSeconds, useSaladTimer } from '../hooks/useSaladTimer';
import { SaladIcon } from './SaladIcon';

interface SaladTimerProps {
  item: SaladItem;
  onBack: () => void;
}

const RADIUS = 124;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function SaladTimer({ item, onBack }: SaladTimerProps) {
  const { remainingSeconds, progress, status, toggle, reset } = useSaladTimer(
    item.minutes,
  );
  const { isFullscreen, isSupported, toggleFullscreen } = useFullscreen();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        toggle();
      } else if (event.code === 'Escape' && !document.fullscreenElement) {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggle, onBack]);

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const isRunning = status === 'running';

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-10">
      <div className="absolute top-6 left-6 flex items-center gap-3">
        {isSupported && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#3E4654] bg-[#2C323C] text-slate-300 transition-colors hover:bg-[#353C48] hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
          >
            {isFullscreen ? (
              <svg
                viewBox="0 0 24 24"
                className="h-4.5 w-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-4.5 w-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onBack}
          aria-label="Back to salad items"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#F04E6A] transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>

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
          {status === 'completed' && (
            <span className="mt-2 text-xs font-medium tracking-wide text-slate-300">
              Done!
            </span>
          )}
        </div>
      </div>

      <div className="relative mt-14 flex items-center justify-center">
        <button
          type="button"
          onClick={reset}
          aria-label="Reset timer"
          className="absolute -left-16 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#3E4654] bg-[#2C323C] text-slate-300 transition-colors hover:bg-[#353C48] hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
          className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none active:scale-95 sm:h-18 sm:w-18"
          style={{
            backgroundColor: item.color,
            boxShadow: `0 10px 28px ${item.color}55`,
          }}
        >
          {isRunning ? (
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
              <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="ml-0.5 h-7 w-7"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.5 5.25a.75.75 0 0 1 1.13-.65l11 6.75a.75.75 0 0 1 0 1.3l-11 6.75A.75.75 0 0 1 7.5 18.75V5.25Z" />
            </svg>
          )}
        </button>
      </div>
    </main>
  );
}
