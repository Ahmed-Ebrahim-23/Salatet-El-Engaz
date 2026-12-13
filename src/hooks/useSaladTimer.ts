import { useCallback, useEffect, useRef, useState } from 'react';
import { playCompletionChime } from '../utils/chime';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export function formatTimerSeconds(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
}

export function useSaladTimer(durationMinutes: number) {
  const totalSeconds = Math.max(1, Math.round(durationMinutes * 60));

  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [status, setStatus] = useState<TimerStatus>('idle');

  const endTimeRef = useRef<number | null>(null);

  useEffect(() => {
    endTimeRef.current = null;
    setRemainingSeconds(totalSeconds);
    setStatus('idle');
  }, [totalSeconds]);

  const start = useCallback(() => {
    setRemainingSeconds((prev) => {
      const startingSeconds = prev <= 0 ? totalSeconds : prev;
      endTimeRef.current = Date.now() + startingSeconds * 1000;
      return startingSeconds;
    });
    setStatus('running');
  }, [totalSeconds]);

  const pause = useCallback(() => {
    if (endTimeRef.current !== null) {
      const left = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000),
      );
      setRemainingSeconds(left);
    }
    endTimeRef.current = null;
    setStatus('paused');
  }, []);

  const reset = useCallback(() => {
    endTimeRef.current = null;
    setRemainingSeconds(totalSeconds);
    setStatus('idle');
  }, [totalSeconds]);

  const toggle = useCallback(() => {
    if (status === 'running') {
      pause();
    } else {
      start();
    }
  }, [status, pause, start]);

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    const tick = () => {
      if (endTimeRef.current === null) {
        return;
      }
      const left = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000),
      );
      setRemainingSeconds(left);

      if (left <= 0) {
        endTimeRef.current = null;
        setStatus('completed');
        playCompletionChime();
      }
    };

    tick();
    const intervalId = window.setInterval(tick, 200);
    return () => window.clearInterval(intervalId);
  }, [status]);

  useEffect(() => {
    if (status === 'running') {
      document.title = `${formatTimerSeconds(remainingSeconds)} — Salatet El-Engaz`;
    } else {
      document.title = 'Salatet El-Engaz';
    }

    return () => {
      document.title = 'Salatet El-Engaz';
    };
  }, [status, remainingSeconds]);

  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;

  return {
    remainingSeconds,
    totalSeconds,
    progress,
    status,
    start,
    pause,
    toggle,
    reset,
  };
}
