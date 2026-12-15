import { useCallback, useEffect, useState } from 'react';
import {
  resumeAmbientIfSuspended,
  setAmbientVolume as applyAmbientVolume,
  startAmbient,
  stopAmbient,
} from '../utils/ambientSound';
import {
  loadSoundSettings,
  saveSoundSettings,
  type AmbientTrackId,
  type SoundSettings,
} from '../utils/timerStorage';

export function useSoundSettings(isTimerCompleted: boolean) {
  const [settings, setSettings] = useState<SoundSettings>(() =>
    loadSoundSettings(),
  );

  useEffect(() => {
    saveSoundSettings(settings);
  }, [settings]);

  useEffect(() => {
    if (settings.ambientTrack === 'off' || isTimerCompleted) {
      stopAmbient();
      return;
    }

    startAmbient(settings.ambientTrack, settings.ambientVolume);
  }, [settings.ambientTrack, settings.ambientVolume, isTimerCompleted]);

  useEffect(() => {
    applyAmbientVolume(settings.ambientVolume);
  }, [settings.ambientVolume]);

  useEffect(() => {
    if (settings.ambientTrack === 'off' || isTimerCompleted) {
      return;
    }

    const handleUserGesture = () => {
      resumeAmbientIfSuspended();
    };

    window.addEventListener('pointerdown', handleUserGesture, {
      once: true,
      passive: true,
    });
    window.addEventListener('keydown', handleUserGesture, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener('pointerdown', handleUserGesture);
      window.removeEventListener('keydown', handleUserGesture);
    };
  }, [settings.ambientTrack, isTimerCompleted]);

  useEffect(() => {
    return () => {
      stopAmbient();
    };
  }, []);

  const toggleChime = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      chimeEnabled: !prev.chimeEnabled,
    }));
  }, []);

  const setAmbientTrack = useCallback((ambientTrack: AmbientTrackId) => {
    setSettings((prev) => ({
      ...prev,
      ambientTrack,
    }));
  }, []);

  const setAmbientVolume = useCallback((ambientVolume: number) => {
    const clamped = Math.min(1, Math.max(0, ambientVolume));
    setSettings((prev) => ({
      ...prev,
      ambientVolume: clamped,
    }));
  }, []);

  return {
    chimeEnabled: settings.chimeEnabled,
    ambientTrack: settings.ambientTrack,
    ambientVolume: settings.ambientVolume,
    toggleChime,
    setAmbientTrack,
    setAmbientVolume,
  };
}
