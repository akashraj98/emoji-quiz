/**
 * Core data types for the Guess the Emoji game
 */

// Enums for category and difficulty
export enum Category {
  MOVIES = 'movies',
  SONGS = 'songs',
  PHRASES = 'phrases'
}

export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

// Core game interfaces
export interface Puzzle {
  id: string;
  emojis: string[];
  answer: string;
  category: Category;
  difficulty: Difficulty;
  hints: string[];
}

export interface GameState {
  currentPuzzle: Puzzle | null;
  score: number;
  hintsUsed: number;
  puzzlesCompleted: number;
  category: Category;
  difficulty: Difficulty;
  isGameActive: boolean;
}

export interface UserProgress {
  totalScore: number;
  categoriesCompleted: Record<Category, number>;
  bestScores: Record<Category, number>;
  hintsUsedTotal: number;
}

// Game configuration types
export interface GameConfig {
  scoreMultipliers: Record<Difficulty, number>;
  hintPenalty: number;
  puzzlesPerCategory: number;
}

// Validation result types
export interface ValidationResult {
  isValid: boolean;
  normalizedAnswer?: string;
  error?: string;
}

// Game action types for state management
export type GameAction =
  | { type: 'INITIALIZE_GAME'; payload: { category: Category; difficulty: Difficulty } }
  | { type: 'LOAD_PUZZLE'; payload: Puzzle }
  | { type: 'SUBMIT_ANSWER'; payload: { answer: string; isCorrect: boolean } }
  | { type: 'USE_HINT' }
  | { type: 'NEXT_PUZZLE' }
  | { type: 'END_GAME' }
  | { type: 'RESET_GAME' };