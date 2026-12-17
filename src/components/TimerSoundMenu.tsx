import { Headphones } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AmbientTrackId } from '../utils/timerStorage';

interface TimerSoundMenuProps {
  accentColor: string;
  isRunning: boolean;
  chimeEnabled: boolean;
  ambientTrack: AmbientTrackId;
  ambientVolume: number;
  onToggleChime: () => void;
  onSelectTrack: (track: AmbientTrackId) => void;
  onVolumeChange: (volume: number) => void;
}

const AMBIENT_OPTIONS: readonly { id: AmbientTrackId; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'rain', label: 'Rain' },
  { id: 'brown', label: 'Brown' },
  { id: 'wind', label: 'Breeze' },
] as const;

export function TimerSoundMenu({
  accentColor,
  isRunning,
  chimeEnabled,
  ambientTrack,
  ambientVolume,
  onToggleChime,
  onSelectTrack,
  onVolumeChange,
}: TimerSoundMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsideClick = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        event.stopImmediatePropagation();
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape, { capture: true });
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape, { capture: true });
    };
  }, [isOpen]);

  const hasAmbientActive = ambientTrack !== 'off';

  return (
    <div ref={menuRef} className="absolute top-6 right-6 z-20">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Timer audio settings"
        aria-expanded={isOpen}
        title="Timer audio"
        className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-[#2C323C] transition-colors hover:bg-[#353C48] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
        style={{
          borderColor: hasAmbientActive ? `${accentColor}88` : '#3E4654',
          color: hasAmbientActive ? accentColor : '#cbd5e1',
        }}
      >
        <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
        {hasAmbientActive && (
          <span
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#363E4A] bg-[#1E232B] p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200">
              Completion Chime
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={chimeEnabled}
              aria-label="Toggle completion chime"
              onClick={onToggleChime}
              className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
              style={{
                backgroundColor: chimeEnabled ? accentColor : '#363E4A',
              }}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  chimeEnabled ? 'translate-x-6' : 'translate-x-1'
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
                const isActive = ambientTrack === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectTrack(option.id)}
                    className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
                    style={
                      isActive
                        ? {
                            backgroundColor: `${accentColor}24`,
                            borderColor: accentColor,
                            color: accentColor,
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
                  {Math.round(ambientVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(ambientVolume * 100)}
                onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                aria-label="Ambient volume"
                className="mt-2 w-full cursor-pointer"
                style={{ accentColor }}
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
  );
}
