export type Role = 'king' | 'minister' | 'police' | 'thief';

export interface Player {
  id: string;
  name: string;
  avatar: number;
  role: Role | null;
  roundScore: number;
  totalScore: number;
  wins: number;
  investigations: number;
}

export type GamePhase =
  | 'lobby'
  | 'roleReveal'
  | 'ministerGuess'
  | 'policeInvestigation'
  | 'kingReveal'
  | 'roundResults'
  | 'scoreboard';

export interface ScoringConfig {
  king: number;
  minister: number;
  policeCorrect: number;
  thiefCaught: number;
  thiefEscapes: number;
}

export interface GameSettings {
  sound: boolean;
  haptics: boolean;
  reducedMotion: boolean;
  language: 'en' | 'ml';
}
