import { LogOut, Maximize, Minimize } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import {
  getSaladItemDurationSeconds,
  type SaladItem,
} from '../data/saladItems';
import { useFullscreen } from '../hooks/useFullscreen';
import { useSaladTimer } from '../hooks/useSaladTimer';
import { useAmbientAudio, useSoundSettings } from '../hooks/useSoundSettings';
import { SessionConfirmActions } from './SessionConfirmActions';
import { TimerControls } from './TimerControls';
import { TimerRing } from './TimerRing';
import { TimerSoundMenu } from './TimerSoundMenu';

interface SaladTimerProps {
  item: SaladItem;
  onBack: () => void;
  onConfirmSession: (item: SaladItem) => void;
}

const IGNORED_SPACE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON']);

export function SaladTimer({ item, onBack, onConfirmSession }: SaladTimerProps) {
  const sound = useSoundSettings();
  const { remainingSeconds, progress, status, toggle, reset } = useSaladTimer(
    item.id,
    getSaladItemDurationSeconds(item),
    sound.chimeEnabled,
  );
  const isRunning = status === 'running';
  useAmbientAudio(sound.ambientTrack, sound.ambientVolume, isRunning);
  const { isFullscreen, isSupported, toggleFullscreen, exitFullscreen } =
    useFullscreen();

  const handleBack = useCallback(() => {
    void exitFullscreen();
    onBack();
  }, [exitFullscreen, onBack]);

  const handleConfirmSession = useCallback(() => {
    void exitFullscreen();
    onConfirmSession(item);
  }, [exitFullscreen, onConfirmSession, item]);

  const isCompleted = status === 'completed';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        if (isCompleted) {
          return;
        }
        const target = event.target as HTMLElement | null;
        if (target && IGNORED_SPACE_TAGS.has(target.tagName)) {
          return;
        }
        event.preventDefault();
        toggle();
      } else if (event.code === 'Escape' && !document.fullscreenElement) {
        handleBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggle, handleBack, isCompleted]);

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
              <Minimize className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Maximize className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        )}

        <button
          type="button"
          onClick={handleBack}
          aria-label="Back to salad items"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#F04E6A] transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
        >
          <LogOut className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <TimerSoundMenu
        accentColor={item.color}
        isRunning={isRunning}
        chimeEnabled={sound.chimeEnabled}
        ambientTrack={sound.ambientTrack}
        ambientVolume={sound.ambientVolume}
        onToggleChime={sound.toggleChime}
        onSelectTrack={sound.setAmbientTrack}
        onVolumeChange={sound.setAmbientVolume}
      />

      <TimerRing
        item={item}
        remainingSeconds={remainingSeconds}
        progress={progress}
        isCompleted={isCompleted}
      />

      {isCompleted ? (
        <SessionConfirmActions
          item={item}
          onConfirm={handleConfirmSession}
          onDiscard={reset}
        />
      ) : (
        <TimerControls
          accentColor={item.color}
          isRunning={isRunning}
          onToggle={toggle}
          onReset={reset}
        />
      )}
    </main>
  );
}
