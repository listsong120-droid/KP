import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { GamePhase, GameSettings, Player, Role, ScoringConfig } from './game-types';

export const DEFAULT_SCORING: ScoringConfig = {
  king: 100,
  minister: 80,
  policeCorrect: 50,
  thiefCaught: 0,
  thiefEscapes: 200,
};

const defaultPlayers = (): Player[] => [
  { id: '1', name: 'Aarav', avatar: 0, role: null, roundScore: 0, totalScore: 0, wins: 0, investigations: 0 },
  { id: '2', name: 'Meera', avatar: 1, role: null, roundScore: 0, totalScore: 0, wins: 0, investigations: 0 },
  { id: '3', name: 'Kiran', avatar: 2, role: null, roundScore: 0, totalScore: 0, wins: 0, investigations: 0 },
  { id: '4', name: 'Diya', avatar: 3, role: null, roundScore: 0, totalScore: 0, wins: 0, investigations: 0 },
];

interface GameContextValue {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  round: number;
  phase: GamePhase;
  setPhase: (phase: GamePhase) => void;
  suspectedId: string | null;
  setSuspectedId: (id: string | null) => void;
  policeGuessId: string | null;
  setPoliceGuessId: (id: string | null) => void;
  scoring: ScoringConfig;
  setScoring: (scoring: ScoringConfig) => void;
  settings: GameSettings;
  updateSettings: (settings: Partial<GameSettings>) => void;
  revealIndex: number;
  setRevealIndex: (index: number) => void;
  roundLocked: boolean;
  startRound: () => void;
  submitPoliceGuess: (playerId: string) => void;
  replayRound: () => void;
  resetScores: () => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [players, setPlayers] = useState<Player[]>(defaultPlayers);
  const [round, setRound] = useState(1);
  const [phase, setPhaseState] = useState<GamePhase>('lobby');
  const [suspectedId, setSuspectedId] = useState<string | null>(null);
  const [policeGuessId, setPoliceGuessId] = useState<string | null>(null);
  const [scoring, setScoring] = useState(DEFAULT_SCORING);
  const [revealIndex, setRevealIndex] = useState(0);
  const [roundLocked, setRoundLocked] = useState(false);
  const [settings, setSettings] = useState<GameSettings>({
    sound: true, haptics: true, reducedMotion: false, language: 'en',
  });

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('@kp.game');
        if (saved) {
          const data = JSON.parse(saved);
          if (Array.isArray(data.players)) setPlayers(data.players);
          if (typeof data.round === 'number') setRound(data.round);
          if (data.scoring) setScoring(data.scoring);
          if (data.settings) setSettings(data.settings);
        }
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('@kp.game', JSON.stringify({ players, round, scoring, settings })).catch(() => {});
  }, [players, round, scoring, settings]);

  const updateSettings = (patch: Partial<GameSettings>) => setSettings(current => ({ ...current, ...patch }));
  const setPhase = (next: GamePhase) => setPhaseState(next);

  const startRound = () => {
    const roles: Role[] = ['king', 'minister', 'police', 'thief'];
    const pool = [...roles];
    if (players.length > 4) {
      for (let i = 4; i < players.length; i += 1) pool.push(i % 2 === 0 ? 'minister' : 'police');
    }
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setPlayers(current => current.map((player, index) => ({
      ...player, role: pool[index] ?? 'king', roundScore: 0,
    })));
    setSuspectedId(null);
    setPoliceGuessId(null);
    setRevealIndex(0);
    setRoundLocked(false);
    setPhaseState('roleReveal');
  };

  const submitPoliceGuess = (playerId: string) => {
    if (roundLocked) return;
    setRoundLocked(true);
    setPoliceGuessId(playerId);
    const thief = players.find(player => player.role === 'thief');
    const correct = !!thief && thief.id === playerId;
    setPlayers(current => current.map(player => {
      let roundScore = 0;
      if (player.role === 'king') roundScore = scoring.king;
      if (player.role === 'minister') roundScore = scoring.minister;
      if (player.role === 'police') roundScore = correct ? scoring.policeCorrect : 0;
      if (player.role === 'thief') roundScore = correct ? scoring.thiefCaught : scoring.thiefEscapes;
      if (player.role === 'thief' && !correct) {
        return { ...player, roundScore, totalScore: player.totalScore + roundScore, wins: player.wins + 1 };
      }
      if (player.role === 'police' && correct) {
        return { ...player, roundScore, totalScore: player.totalScore + roundScore, wins: player.wins + 1, investigations: player.investigations + 1 };
      }
      return { ...player, roundScore, totalScore: player.totalScore + roundScore };
    }));
  };

  const replayRound = () => {
    setRound(current => current + 1);
    setRoundLocked(false);
    setPhaseState('lobby');
  };

  const resetScores = () => setPlayers(current => current.map(player => ({ ...player, roundScore: 0, totalScore: 0, wins: 0, investigations: 0 })));

  const resetGame = () => {
    setPlayers(defaultPlayers());
    setRound(1);
    setPhaseState('lobby');
    setSuspectedId(null);
    setPoliceGuessId(null);
    setRevealIndex(0);
    setRoundLocked(false);
  };

  const value = {
    players, setPlayers, round, phase, setPhase, suspectedId, setSuspectedId,
    policeGuessId, setPoliceGuessId, scoring, setScoring, settings, updateSettings,
    revealIndex, setRevealIndex, roundLocked, startRound, submitPoliceGuess, replayRound, resetScores, resetGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const value = useContext(GameContext);
  if (!value) throw new Error('useGame must be used inside GameProvider');
  return value;
}
