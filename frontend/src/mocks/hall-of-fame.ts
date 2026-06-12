export interface HallEntry {
  matchday: number;
  winner: string;
  winnerAvatar: string;
  loser: string;
  loserAvatar: string;
  points: number;
  date: string;
}

export const hallOfFame: HallEntry[] = [
  { matchday: 1, winner: 'Juan Farfán', winnerAvatar: '🇵🇪', loser: 'Diego Ramírez', loserAvatar: '🇪🇸', points: 45, date: 'Jun 15' },
  { matchday: 2, winner: 'María González', winnerAvatar: '🇲🇽', loser: 'Lucas Torres', loserAvatar: '🇺🇾', points: 38, date: 'Jun 16' },
];