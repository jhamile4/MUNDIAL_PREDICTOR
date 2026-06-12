export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  date: string;
  time: string;
  group?: string;
  stage: string;
  stadium: string;
  status: 'upcoming' | 'live' | 'finished';
  homeScore?: number;
  awayScore?: number;
  pointsAtStake: number;
  countdownDays: number;
  countdownHours: number;
  predicted?: boolean;
  locked?: boolean;
}

export const matches: Match[] = [
  { id: 'm1', homeTeam: 'Argentina', awayTeam: 'Brasil', homeFlag: 'AR', awayFlag: 'BR', date: '15 Jun', time: '18:00', group: 'A', stage: 'Fase de Grupos', stadium: 'MetLife Stadium', status: 'upcoming', pointsAtStake: 5, countdownDays: 4, countdownHours: 6 },
  { id: 'm2', homeTeam: 'España', awayTeam: 'Francia', homeFlag: 'ES', awayFlag: 'FR', date: '15 Jun', time: '21:00', group: 'B', stage: 'Fase de Grupos', stadium: 'SoFi Stadium', status: 'upcoming', pointsAtStake: 5, countdownDays: 4, countdownHours: 9 },
  { id: 'm3', homeTeam: 'Alemania', awayTeam: 'Portugal', homeFlag: 'DE', awayFlag: 'PT', date: '16 Jun', time: '18:00', group: 'C', stage: 'Fase de Grupos', stadium: 'AT&T Stadium', status: 'upcoming', pointsAtStake: 5, countdownDays: 5, countdownHours: 6 },
  { id: 'm4', homeTeam: 'México', awayTeam: 'Uruguay', homeFlag: 'MX', awayFlag: 'UY', date: '16 Jun', time: '21:00', group: 'D', stage: 'Fase de Grupos', stadium: 'Azteca', status: 'upcoming', pointsAtStake: 5, countdownDays: 5, countdownHours: 9 },
  { id: 'm5', homeTeam: 'Inglaterra', awayTeam: 'Italia', homeFlag: 'GB', awayFlag: 'IT', date: '17 Jun', time: '18:00', group: 'E', stage: 'Fase de Grupos', stadium: 'Rose Bowl', status: 'upcoming', pointsAtStake: 5, countdownDays: 6, countdownHours: 6 },
  { id: 'm6', homeTeam: 'Perú', awayTeam: 'Colombia', homeFlag: 'XX', awayFlag: 'CO', date: '17 Jun', time: '21:00', group: 'F', stage: 'Fase de Grupos', stadium: 'Hard Rock', status: 'finished', homeScore: 1, awayScore: 2, pointsAtStake: 5, countdownDays: 0, countdownHours: 0 },
  { id: 'm7', homeTeam: 'Holanda', awayTeam: 'Bélgica', homeFlag: 'NL', awayFlag: 'XX', date: '18 Jun', time: '18:00', group: 'G', stage: 'Fase de Grupos', stadium: 'Levi Stadium', status: 'live', homeScore: 1, awayScore: 1, pointsAtStake: 5, countdownDays: 0, countdownHours: 0 },
]