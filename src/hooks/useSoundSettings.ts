import { useCallback, useEffect, useRef, useState } from 'react';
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

export function useSoundSettings() {
  const [settings, setSettings] = useState<SoundSettings>(() =>
    loadSoundSettings(),
  );

  useEffect(() => {
    saveSoundSettings(settings);
  }, [settings]);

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

export function useAmbientAudio(
  ambientTrack: AmbientTrackId,
  ambientVolume: number,
  isRunning: boolean,
) {
  const volumeRef = useRef(ambientVolume);
  volumeRef.current = ambientVolume;

  useEffect(() => {
    if (ambientTrack === 'off' || !isRunning) {
      stopAmbient();
      return;
    }

    startAmbient(ambientTrack, volumeRef.current);
  }, [ambientTrack, isRunning]);

  useEffect(() => {
    if (ambientTrack !== 'off' && isRunning) {
      applyAmbientVolume(ambientVolume);
    }
  }, [ambientTrack, ambientVolume, isRunning]);

  useEffect(() => {
    if (ambientTrack === 'off' || !isRunning) {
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
  }, [ambientTrack, isRunning]);

  useEffect(() => {
    return () => {
      stopAmbient();
    };
  }, []);
}
