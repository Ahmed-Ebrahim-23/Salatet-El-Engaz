import { useState } from 'react';
import { SaladGrid } from './components/SaladGrid';
import { SaladTimer } from './components/SaladTimer';
import { ALL_SALAD_ITEMS, type SaladItem } from './data/saladItems';
import { useSessions } from './hooks/useSessions';
import { clearActiveTimer, loadActiveTimer } from './utils/timerStorage';

function resolveRestoredItem(): SaladItem | null {
  const saved = loadActiveTimer();
  if (!saved) {
    return null;
  }
  return ALL_SALAD_ITEMS.find((item) => item.id === saved.itemId) ?? null;
}

export default function App() {
  const [selectedItem, setSelectedItem] = useState<SaladItem | null>(() =>
    resolveRestoredItem(),
  );
  const {
    todayVegetables,
    todayTotalSeconds,
    dailyGoalMinutes,
    addSession,
  } = useSessions();

  const handleBack = () => {
    clearActiveTimer();
    setSelectedItem(null);
  };

  const handleConfirmSession = (item: SaladItem) => {
    addSession(item);
    clearActiveTimer();
    setSelectedItem(null);
  };

  if (selectedItem) {
    return (
      <SaladTimer
        item={selectedItem}
        onBack={handleBack}
        onConfirmSession={handleConfirmSession}
      />
    );
  }

  return (
    <SaladGrid
      onSelect={setSelectedItem}
      todayVegetables={todayVegetables}
      todayTotalSeconds={todayTotalSeconds}
      dailyGoalMinutes={dailyGoalMinutes}
    />
  );
}
