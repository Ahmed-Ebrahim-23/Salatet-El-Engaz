import { useCallback, useEffect, useState } from 'react';

export function useFullscreen() {
  const isSupported =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false,
  );

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!isSupported) {
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen rejections (e.g., browser policy or user cancellation)
    }
  }, [isSupported]);

  const exitFullscreen = useCallback(async () => {
    if (!isSupported || !document.fullscreenElement) {
      return;
    }

    try {
      await document.exitFullscreen();
    } catch {

    }
  }, [isSupported]);

  return { isFullscreen, isSupported, toggleFullscreen, exitFullscreen };
}
