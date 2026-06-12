export interface Player {
  id: string;
  name: string;
  username: string;
  avatar: string;
  points: number;
  predictions: number;
  correct: number;
  streak: number;
  team: string;
}

export const rankings: Player[] = [
  { id: 'u1', name: 'Carlos Mendoza', username: '@carlos_m', avatar: '🇦🇷', points: 142, predictions: 38, correct: 29, streak: 4, team: 'Argentina' },
  { id: 'u2', name: 'Lucía Pérez', username: '@lucia_p', avatar: '🇧🇷', points: 138, predictions: 38, correct: 27, streak: 2, team: 'Brasil' },
  { id: 'u3', name: 'Diego Ramírez', username: '@diego_r', avatar: '🇪🇸', points: 125, predictions: 37, correct: 25, streak: 0, team: 'España' },
  { id: 'u4', name: 'Sofía Kim', username: '@sofia_k', avatar: '🇫🇷', points: 118, predictions: 38, correct: 24, streak: 1, team: 'Francia' },
  { id: 'u5', name: 'Juan Farfán', username: '@juan_f', avatar: '🇵🇪', points: 110, predictions: 36, correct: 22, streak: 3, team: 'Perú' },
  { id: 'u6', name: 'María González', username: '@maria_g', avatar: '🇲🇽', points: 98, predictions: 35, correct: 19, streak: 0, team: 'México' },
  { id: 'u7', name: 'Lucas Torres', username: '@lucas_t', avatar: '🇺🇾', points: 87, predictions: 34, correct: 17, streak: 1, team: 'Uruguay' },
];