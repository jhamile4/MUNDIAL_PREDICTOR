export interface Prediction {
  id: string;
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  predictedHome: number;
  predictedAway: number;
  actualHome?: number;
  actualAway?: number;
  points?: number;
  status: 'pending' | 'correct' | 'wrong' | 'partial';
  date: string;
}

export const predictions: Prediction[] = [
  { id: 'p1', matchId: 'm6', homeTeam: 'Perú', awayTeam: 'Colombia', homeFlag: '🇵🇪', awayFlag: '🇨🇴', predictedHome: 1, predictedAway: 2, actualHome: 1, actualAway: 2, points: 5, status: 'correct', date: '2026-06-17' },
  { id: 'p2', matchId: 'm7', homeTeam: 'Holanda', awayTeam: 'Bélgica', homeFlag: '🇳🇱', awayFlag: '🇧🇪', predictedHome: 2, predictedAway: 1, actualHome: 1, actualAway: 1, points: 0, status: 'wrong', date: '2026-06-18' },
  { id: 'p3', matchId: 'm1', homeTeam: 'Argentina', awayTeam: 'Brasil', homeFlag: '🇦🇷', awayFlag: '🇧🇷', predictedHome: 2, predictedAway: 1, status: 'pending', date: '2026-06-15' },
];