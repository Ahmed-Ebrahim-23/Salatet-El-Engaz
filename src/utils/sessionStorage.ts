import {
  ALL_SALAD_ITEMS,
  getSaladItemDurationSeconds,
  type SaladItem,
  type SaladItemId,
} from '../data/saladItems';
import { toLocalDateKey } from './dates';

export const SESSIONS_STORAGE_KEY = 'salatet_sessions_v1';
export const DEFAULT_DAILY_GOAL_MINUTES = 120;

export interface CompletedSession {
  id: string;
  itemId: SaladItemId;
  durationSeconds: number;
  completedAt: string;
  dateKey: string;
}

const VALID_ITEM_IDS = new Set<string>(ALL_SALAD_ITEMS.map((item) => item.id));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createCompletedSession(item: SaladItem): CompletedSession {
  const now = new Date();
  return {
    id: createId(),
    itemId: item.id,
    durationSeconds: getSaladItemDurationSeconds(item),
    completedAt: now.toISOString(),
    dateKey: toLocalDateKey(now),
  };
}

export function loadSessions(): CompletedSession[] {
  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((entry): entry is CompletedSession => {
      if (!isRecord(entry)) {
        return false;
      }
      return (
        typeof entry.id === 'string' &&
        entry.id.trim().length > 0 &&
        typeof entry.itemId === 'string' &&
        VALID_ITEM_IDS.has(entry.itemId) &&
        typeof entry.durationSeconds === 'number' &&
        Number.isFinite(entry.durationSeconds) &&
        entry.durationSeconds > 0 &&
        typeof entry.completedAt === 'string' &&
        entry.completedAt.length > 0 &&
        typeof entry.dateKey === 'string' &&
        entry.dateKey.trim().length > 0
      );
    });
  } catch {
    return [];
  }
}

export function saveSessions(sessions: CompletedSession[]): void {
  try {
    window.localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore storage write errors
  }
}
