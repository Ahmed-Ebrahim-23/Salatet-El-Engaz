import { useEffect, useRef, useState } from 'react';
import {
  getSaladItemDurationSeconds,
  type SaladItem,
} from '../data/saladItems';
import { useFullscreen } from '../hooks/useFullscreen';
import { formatTimerSeconds, useSaladTimer } from '../hooks/useSaladTimer';
import { useAmbientAudio, useSoundSettings } from '../hooks/useSoundSettings';
import type { AmbientTrackId } from '../utils/timerStorage';
import { SaladIcon } from './SaladIcon';

interface SaladTimerProps {
  item: SaladItem;
  onBack: () => void;
}

const RADIUS = 124;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const AMBIENT_OPTIONS: readonly { id: AmbientTrackId; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'rain', label: 'Rain' },
  { id: 'brown', label: 'Brown' },
  { id: 'wind', label: 'Breeze' },
] as const;

export function SaladTimer({ item, onBack }: SaladTimerProps) {
  const sound = useSoundSettings();
  const { remainingSeconds, progress, status, toggle, reset } = useSaladTimer(
    item.id,
    getSaladItemDurationSeconds(item),
    sound.chimeEnabled,
  );
  const isRunning = status === 'running';
  useAmbientAudio(sound.ambientTrack, sound.ambientVolume, isRunning);
  const { isFullscreen, isSupported, toggleFullscreen } = useFullscreen();
  const [isSoundMenuOpen, setIsSoundMenuOpen] = useState(false);
  const soundMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isSoundMenuOpen) {
      return;
    }

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        soundMenuRef.current &&
        !soundMenuRef.current.contains(event.target as Node)
      ) {
        setIsSoundMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [isSoundMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        const target = event.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.tagName === 'BUTTON')
        ) {
          return;
        }
        event.preventDefault();
        toggle();
      } else if (event.code === 'Escape') {
        if (isSoundMenuOpen) {
          setIsSoundMenuOpen(false);
        } else if (!document.fullscreenElement) {
          onBack();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggle, onBack, isSoundMenuOpen]);

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const hasAmbientActive = sound.ambientTrack !== 'off';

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

      <div ref={soundMenuRef} className="absolute top-6 right-6 z-20">
        <button
          type="button"
          onClick={() => setIsSoundMenuOpen((prev) => !prev)}
          aria-label="Timer audio settings"
          aria-expanded={isSoundMenuOpen}
          title="Timer audio"
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-[#2C323C] transition-colors hover:bg-[#353C48] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
          style={{
            borderColor: hasAmbientActive ? `${item.color}88` : '#3E4654',
            color: hasAmbientActive ? item.color : '#cbd5e1',
          }}
        >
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
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
            <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
          {hasAmbientActive && (
            <span
              className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
          )}
        </button>

        {isSoundMenuOpen && (
          <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#363E4A] bg-[#1E232B] p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Completion Chime
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={sound.chimeEnabled}
                aria-label="Toggle completion chime"
                onClick={sound.toggleChime}
                className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
                style={{
                  backgroundColor: sound.chimeEnabled ? item.color : '#363E4A',
                }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    sound.chimeEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="mt-4 border-t border-[#2E3540] pt-3">
              <p className="text-xs font-semibold text-slate-200">
                Ambient Sound
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {AMBIENT_OPTIONS.map((option) => {
                  const isActive = sound.ambientTrack === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => sound.setAmbientTrack(option.id)}
                      className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
                      style={
                        isActive
                          ? {
                              backgroundColor: `${item.color}24`,
                              borderColor: item.color,
                              color: item.color,
                            }
                          : {
                              backgroundColor: '#262B33',
                              borderColor: '#363E4A',
                              color: '#cbd5e1',
                            }
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {hasAmbientActive && (
              <div className="mt-4 border-t border-[#2E3540] pt-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Volume</span>
                  <span className="tabular-nums">
                    {Math.round(sound.ambientVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(sound.ambientVolume * 100)}
                  onChange={(e) =>
                    sound.setAmbientVolume(Number(e.target.value) / 100)
                  }
                  aria-label="Ambient volume"
                  className="mt-2 w-full cursor-pointer"
                  style={{ accentColor: item.color }}
                />
                {!isRunning && (
                  <p className="mt-2 text-[11px] text-slate-400">
                    Plays while timer is running
                  </p>
                )}
              </div>
            )}
          </div>
        )}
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
