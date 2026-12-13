import { useState } from 'react';
import { SaladGrid } from './components/SaladGrid';
import { SaladTimer } from './components/SaladTimer';
import type { SaladItem } from './data/saladItems';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<SaladItem | null>(null);

  if (selectedItem) {
    return (
      <SaladTimer
        item={selectedItem}
        onBack={() => setSelectedItem(null)}
      />
    );
  }

  return <SaladGrid onSelect={setSelectedItem} />;
}
