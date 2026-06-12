export interface SalaMember {
  id: string;
  name: string;
  username: string;
  avatar: string;
  points: number;
  streak: number;
  predictions: number;
  correct: number;
}

export const salaMembers: SalaMember[] = [
  { id: 'm1', name: 'Juan Farfán', username: '@juan_f', avatar: '🇵🇪', points: 110, streak: 3, predictions: 36, correct: 22 },
  { id: 'm2', name: 'María González', username: '@maria_gol', avatar: '🇲🇽', points: 98, streak: 0, predictions: 35, correct: 19 },
  { id: 'm3', name: 'Lucas Torres', username: '@lucas_10', avatar: '🇺🇾', points: 87, streak: 1, predictions: 34, correct: 17 },
  { id: 'm4', name: 'Sofía Kim', username: '@sofia_a', avatar: '🇫🇷', points: 75, streak: 0, predictions: 33, correct: 15 },
  { id: 'm5', name: 'Diego Ramírez', username: '@diego_r', avatar: '🇪🇸', points: 60, streak: 0, predictions: 30, correct: 12 },
];