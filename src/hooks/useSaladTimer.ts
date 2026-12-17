import { useCallback, useEffect, useRef, useState } from 'react';
import type { SaladItemId } from '../data/saladItems';
import { playCompletionChime } from '../utils/chime';
import {
  loadActiveTimer,
  saveActiveTimer,
  type TimerStatus,
} from '../utils/timerStorage';

export type { TimerStatus };

export function formatTimerSeconds(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
}

interface ResolvedTimerState {
  status: TimerStatus;
  remainingSeconds: number;
  endTime: number | null;
}

function resolveInitialState(
  itemId: SaladItemId,
  totalSeconds: number,
): ResolvedTimerState {
  const saved = loadActiveTimer();
  if (saved && saved.itemId === itemId && saved.totalSeconds === totalSeconds) {
    if (saved.status === 'running' && saved.endTime !== null) {
      const left = Math.max(
        0,
        Math.ceil((saved.endTime - Date.now()) / 1000),
      );
      if (left > 0) {
        return {
          status: 'running',
          remainingSeconds: left,
          endTime: saved.endTime,
        };
      }
      return {
        status: 'completed',
        remainingSeconds: 0,
        endTime: null,
      };
    }

    return {
      status: saved.status,
      remainingSeconds: Math.min(totalSeconds, saved.remainingSeconds),
      endTime: null,
    };
  }

  return {
    status: 'idle',
    remainingSeconds: totalSeconds,
    endTime: null,
  };
}

export function useSaladTimer(
  itemId: SaladItemId,
  durationSeconds: number,
  chimeEnabled: boolean = true,
) {
  const totalSeconds = Math.max(1, Math.round(durationSeconds));

  const initialRef = useRef<ResolvedTimerState | null>(null);
  if (initialRef.current === null) {
    initialRef.current = resolveInitialState(itemId, totalSeconds);
  }

  const [remainingSeconds, setRemainingSeconds] = useState(
    initialRef.current.remainingSeconds,
  );
  const [status, setStatus] = useState<TimerStatus>(initialRef.current.status);

  const endTimeRef = useRef<number | null>(initialRef.current.endTime);
  const remainingSecondsRef = useRef(initialRef.current.remainingSeconds);
  const chimeEnabledRef = useRef(chimeEnabled);
  const previousKeyRef = useRef(`${itemId}:${totalSeconds}`);

  useEffect(() => {
    chimeEnabledRef.current = chimeEnabled;
  }, [chimeEnabled]);

  // Persist initial resolved state on mount and re-resolve if item/duration changes
  useEffect(() => {
    const currentKey = `${itemId}:${totalSeconds}`;
    if (previousKeyRef.current !== currentKey) {
      previousKeyRef.current = currentKey;
      const next = resolveInitialState(itemId, totalSeconds);
      endTimeRef.current = next.endTime;
      remainingSecondsRef.current = next.remainingSeconds;
      setRemainingSeconds(next.remainingSeconds);
      setStatus(next.status);
      saveActiveTimer({
        itemId,
        status: next.status,
        totalSeconds,
        remainingSeconds: next.remainingSeconds,
        endTime: next.endTime,
      });
    } else {
      saveActiveTimer({
        itemId,
        status,
        totalSeconds,
        remainingSeconds,
        endTime: endTimeRef.current,
      });
    }
    // Intentionally sync on itemId / totalSeconds changes and initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId, totalSeconds]);

  const start = useCallback(() => {
    const startingSeconds =
      remainingSecondsRef.current <= 0
        ? totalSeconds
        : remainingSecondsRef.current;
    const nextEndTime = Date.now() + startingSeconds * 1000;
    endTimeRef.current = nextEndTime;
    remainingSecondsRef.current = startingSeconds;
    setRemainingSeconds(startingSeconds);
    setStatus('running');
    saveActiveTimer({
      itemId,
      status: 'running',
      totalSeconds,
      remainingSeconds: startingSeconds,
      endTime: nextEndTime,
    });
  }, [itemId, totalSeconds]);

  const pause = useCallback(() => {
    const left =
      endTimeRef.current !== null
        ? Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000))
        : remainingSecondsRef.current;
    endTimeRef.current = null;
    remainingSecondsRef.current = left;
    setRemainingSeconds(left);
    setStatus('paused');
    saveActiveTimer({
      itemId,
      status: 'paused',
      totalSeconds,
      remainingSeconds: left,
      endTime: null,
    });
  }, [itemId, totalSeconds]);

  const reset = useCallback(() => {
    endTimeRef.current = null;
    remainingSecondsRef.current = totalSeconds;
    setRemainingSeconds(totalSeconds);
    setStatus('idle');
    saveActiveTimer({
      itemId,
      status: 'idle',
      totalSeconds,
      remainingSeconds: totalSeconds,
      endTime: null,
    });
  }, [itemId, totalSeconds]);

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
      remainingSecondsRef.current = left;
      setRemainingSeconds(left);

      if (left <= 0) {
        endTimeRef.current = null;
        setStatus('completed');
        saveActiveTimer({
          itemId,
          status: 'completed',
          totalSeconds,
          remainingSeconds: 0,
          endTime: null,
        });
        if (chimeEnabledRef.current) {
          playCompletionChime();
        }
      }
    };

    tick();
    const intervalId = window.setInterval(tick, 200);
    return () => window.clearInterval(intervalId);
  }, [itemId, status, totalSeconds]);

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
