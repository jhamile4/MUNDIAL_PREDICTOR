export interface Challenge {
  id: string;
  text: string;
  difficulty: 'facil' | 'medio' | 'dificil' | 'legendario';
  icon: string;
}

export const challenges: Challenge[] = [
  { id: 'c1', text: 'Cambia tu foto de perfil por el escudo del equipo rival durante 24 horas', difficulty: 'facil', icon: 'ri-image-edit-line' },
  { id: 'c2', text: 'Graba un audio de 30 segundos narrando tu derrota como comentarista deportivo', difficulty: 'medio', icon: 'ri-mic-line' },
  { id: 'c3', text: 'Escribe un poema de 4 líneas dedicado al campeón de la sala y publícalo en el chat', difficulty: 'medio', icon: 'ri-quill-pen-line' },
  { id: 'c4', text: 'Haz 25 flexiones, grábate y sube el video al chat de la sala', difficulty: 'dificil', icon: 'ri-heart-pulse-line' },
  { id: 'c5', text: 'Cambia tu apodo en la sala a "Aprendiz del Campeón" por 3 días completos', difficulty: 'facil', icon: 'ri-user-settings-line' },
  { id: 'c6', text: 'Publica en tus redes: "El campeón de mi sala es mejor que yo prediciendo fútbol 🏆"', difficulty: 'dificil', icon: 'ri-share-line' },
  { id: 'c7', text: 'Dibuja a mano el escudo del equipo campeón y súbelo al chat', difficulty: 'medio', icon: 'ri-brush-line' },
  { id: 'c8', text: 'Canta el himno del equipo ganador en un audio y compártelo en el chat', difficulty: 'dificil', icon: 'ri-music-line' },
  { id: 'c9', text: 'Tu próxima predicción vale doble — si fallas, pierdes el doble de puntos', difficulty: 'legendario', icon: 'ri-fire-line' },
  { id: 'c10', text: 'Escribe 100 palabras en el chat explicando por qué el campeón es un genio del fútbol', difficulty: 'medio', icon: 'ri-file-text-line' },
];

export interface ActiveChallenge {
  id: string;
  text: string;
  difficulty: Challenge['difficulty'];
  icon: string;
  winnerName: string;
  loserName: string;
  matchday: number;
  date: string;
}

export interface ChallengeRecord extends ActiveChallenge {
  completedAt: string;
}

export const difficultyConfig = {
  facil:      { label: 'Fácil',      color: '#4ADE80', bg: 'bg-green-500/10',  border: 'border-green-500/20',  points: 5  },
  medio:      { label: 'Medio',      color: '#FACC15', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', points: 10 },
  dificil:    { label: 'Difícil',    color: '#F97316', bg: 'bg-orange-500/10', border: 'border-orange-500/20', points: 15 },
  legendario: { label: 'Legendario', color: '#E8002D', bg: 'bg-red-500/10',    border: 'border-red-500/20',    points: 25 },
};