export type SaladItemId =
  | 'olive'
  | 'lemon'
  | 'cucumber'
  | 'pepper'
  | 'tomato'
  | 'carrot'
  | 'avocado'
  | 'eggplant'
  | 'lettuce';

export interface SaladItem {
  id: SaladItemId;
  name: string;
  minutes: number;
  color: string;
}

export const SALAD_ITEMS: readonly SaladItem[] = [
  { id: 'olive', name: 'Olive', minutes: 5, color: '#7ED321' },
  { id: 'lemon', name: 'Lemon', minutes: 10, color: '#F5C518' },
  { id: 'cucumber', name: 'Cucumber', minutes: 15, color: '#4EC978' },
  { id: 'pepper', name: 'Bell Pepper', minutes: 20, color: '#9CCC3C' },
  { id: 'tomato', name: 'Tomato', minutes: 25, color: '#F04E6A' },
  { id: 'carrot', name: 'Carrot', minutes: 30, color: '#FF8A3D' },
  { id: 'avocado', name: 'Avocado', minutes: 40, color: '#C8DF4B' },
  { id: 'eggplant', name: 'Eggplant', minutes: 50, color: '#A855F7' },
  { id: 'lettuce', name: 'Lettuce', minutes: 60, color: '#5CCB6A' },
] as const;
