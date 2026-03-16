export interface TypingStats {
  wpm: number;
  accuracy: number;
  rawWpm: number;
  characters: number;
  errors: number;
  time: number;
}

export interface HistoryPoint {
  time: number;
  wpm: number;
  rawWpm: number;
  errors: number;
}

export type TestMode = 'time' | 'words';
export type TestDuration = 15 | 30 | 60 | 120;
export type WordCount = 10 | 25 | 50 | 100;
