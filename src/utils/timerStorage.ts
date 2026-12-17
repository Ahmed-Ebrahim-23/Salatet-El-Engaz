import { SALAD_ITEMS, type SaladItemId } from '../data/saladItems';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export type AmbientTrackId = 'off' | 'rain' | 'brown' | 'wind';

export interface SoundSettings {
  chimeEnabled: boolean;
  ambientTrack: AmbientTrackId;
  ambientVolume: number;
}

export interface PersistedActiveTimer {
  itemId: SaladItemId;
  status: TimerStatus;
  totalSeconds: number;
  remainingSeconds: number;
  endTime: number | null;
}

export const ACTIVE_TIMER_KEY = 'salatet_active_timer_v1';
export const SOUND_SETTINGS_KEY = 'salatet_timer_audio_v1';

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  chimeEnabled: true,
  ambientTrack: 'off',
  ambientVolume: 0.35,
};

const VALID_ITEM_IDS = new Set<string>(SALAD_ITEMS.map((item) => item.id));
const VALID_STATUSES = new Set<string>([
  'idle',
  'running',
  'paused',
  'completed',
]);
const VALID_TRACKS = new Set<string>(['off', 'rain', 'brown', 'wind']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function clampVolume(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_SOUND_SETTINGS.ambientVolume;
  }
  return Math.min(1, Math.max(0, value));
}

export function loadActiveTimer(): PersistedActiveTimer | null {
  try {
    const raw = window.localStorage.getItem(ACTIVE_TIMER_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return null;
    }

    if (
      typeof parsed.itemId !== 'string' ||
      !VALID_ITEM_IDS.has(parsed.itemId) ||
      typeof parsed.status !== 'string' ||
      !VALID_STATUSES.has(parsed.status)
    ) {
      return null;
    }

    if (
      typeof parsed.totalSeconds !== 'number' ||
      !Number.isFinite(parsed.totalSeconds) ||
      parsed.totalSeconds <= 0 ||
      typeof parsed.remainingSeconds !== 'number' ||
      !Number.isFinite(parsed.remainingSeconds) ||
      parsed.remainingSeconds < 0
    ) {
      return null;
    }

    const endTime =
      typeof parsed.endTime === 'number' && Number.isFinite(parsed.endTime)
        ? parsed.endTime
        : null;

    return {
      itemId: parsed.itemId as SaladItemId,
      status: parsed.status as TimerStatus,
      totalSeconds: Math.round(parsed.totalSeconds),
      remainingSeconds: Math.round(parsed.remainingSeconds),
      endTime,
    };
  } catch {
    return null;
  }
}

export function saveActiveTimer(snapshot: PersistedActiveTimer): void {
  try {
    window.localStorage.setItem(ACTIVE_TIMER_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage write errors
  }
}

export function clearActiveTimer(): void {
  try {
    window.localStorage.removeItem(ACTIVE_TIMER_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function loadSoundSettings(): SoundSettings {
  try {
    const raw = window.localStorage.getItem(SOUND_SETTINGS_KEY);
    if (!raw) {
      return { ...DEFAULT_SOUND_SETTINGS };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return { ...DEFAULT_SOUND_SETTINGS };
    }

    const ambientTrack: AmbientTrackId =
      typeof parsed.ambientTrack === 'string' &&
      VALID_TRACKS.has(parsed.ambientTrack)
        ? (parsed.ambientTrack as AmbientTrackId)
        : DEFAULT_SOUND_SETTINGS.ambientTrack;

    return {
      chimeEnabled:
        typeof parsed.chimeEnabled === 'boolean'
          ? parsed.chimeEnabled
          : DEFAULT_SOUND_SETTINGS.chimeEnabled,
      ambientTrack,
      ambientVolume: clampVolume(parsed.ambientVolume),
    };
  } catch {
    return { ...DEFAULT_SOUND_SETTINGS };
  }
}

export function saveSoundSettings(settings: SoundSettings): void {
  try {
    window.localStorage.setItem(
      SOUND_SETTINGS_KEY,
      JSON.stringify({
        chimeEnabled: settings.chimeEnabled,
        ambientTrack: settings.ambientTrack,
        ambientVolume: clampVolume(settings.ambientVolume),
      }),
    );
  } catch {
    // Ignore storage write errors
  }
}
