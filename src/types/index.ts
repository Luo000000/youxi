export interface Player {
  id: string;
  name: string;
  avatar: string;
  rank: number;
  score: number;
  globalRank: number;
  isCurrentUser?: boolean;
}

export interface GameState {
  score: number;
  highScore: number;
  jumpCount: number;
  isPlaying: boolean;
  isPaused: boolean;
}

export interface AppState {
  soundEnabled: boolean;
  musicEnabled: boolean;
  highScore: number;
}
