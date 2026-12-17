import { Pause, Play, RotateCcw } from 'lucide-react';

interface TimerControlsProps {
  accentColor: string;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
}

export function TimerControls({
  accentColor,
  isRunning,
  onToggle,
  onReset,
}: TimerControlsProps) {
  return (
    <div className="relative mt-14 flex items-center justify-center">
      <button
        type="button"
        onClick={onReset}
        aria-label="Reset timer"
        className="absolute -left-16 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#3E4654] bg-[#2C323C] text-slate-300 transition-colors hover:bg-[#353C48] hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
      >
        <RotateCcw className="h-4.5 w-4.5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onToggle}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
        className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none active:scale-95 sm:h-18 sm:w-18"
        style={{
          backgroundColor: accentColor,
          boxShadow: `0 10px 28px ${accentColor}55`,
        }}
      >
        {isRunning ? (
          <Pause className="h-7 w-7" fill="currentColor" aria-hidden="true" />
        ) : (
          <Play
            className="ml-0.5 h-7 w-7"
            fill="currentColor"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}
