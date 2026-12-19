import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_SALAD_ITEMS, type SaladItem } from '../data/saladItems';
import { toLocalDateKey } from '../utils/dates';
import {
  createCompletedSession,
  DEFAULT_DAILY_GOAL_MINUTES,
  loadSessions,
  saveSessions,
  type CompletedSession,
} from '../utils/sessionStorage';

export interface TodayVegetableSummary {
  item: SaladItem;
  count: number;
  totalSeconds: number;
}

const ITEM_BY_ID = new Map(ALL_SALAD_ITEMS.map((item) => [item.id, item]));

export function useSessions() {
  const [sessions, setSessions] = useState<CompletedSession[]>(() =>
    loadSessions(),
  );

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  const addSession = useCallback((item: SaladItem) => {
    const newSession = createCompletedSession(item);
    setSessions((prev) => [newSession, ...prev]);
  }, []);

  const todayKey = toLocalDateKey();

  const todaySessions = useMemo(
    () => sessions.filter((session) => session.dateKey === todayKey),
    [sessions, todayKey],
  );

  const todayTotalSeconds = useMemo(
    () =>
      todaySessions.reduce(
        (sum, session) => sum + session.durationSeconds,
        0,
      ),
    [todaySessions],
  );

  const todayVegetables = useMemo<TodayVegetableSummary[]>(() => {
    const grouped = new Map<string, TodayVegetableSummary>();

    for (const session of todaySessions) {
      const item = ITEM_BY_ID.get(session.itemId);
      if (!item) {
        continue;
      }

      const existing = grouped.get(item.id);
      if (existing) {
        existing.count += 1;
        existing.totalSeconds += session.durationSeconds;
      } else {
        grouped.set(item.id, {
          item,
          count: 1,
          totalSeconds: session.durationSeconds,
        });
      }
    }

    return Array.from(grouped.values());
  }, [todaySessions]);

  return {
    sessions,
    todaySessions,
    todayVegetables,
    todayTotalSeconds,
    dailyGoalMinutes: DEFAULT_DAILY_GOAL_MINUTES,
    addSession,
  };
}
