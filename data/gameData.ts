import { Category, Difficulty, GameConfig } from './types';

/**
 * Default game configuration
 */
export const DEFAULT_GAME_CONFIG: GameConfig = {
  scoreMultipliers: {
    [Difficulty.EASY]: 1,
    [Difficulty.MEDIUM]: 1.5,
    [Difficulty.HARD]: 2
  },
  hintPenalty: 10, // Points deducted per hint used
  puzzlesPerCategory: 10 // Number of puzzles per category/difficulty combination
};

/**
 * Base score for completing a puzzle
 */
export const BASE_PUZZLE_SCORE = 100;

/**
 * Category display names
 */
export const CATEGORY_NAMES: Record<Category, string> = {
  [Category.MOVIES]: 'Movies',
  [Category.SONGS]: 'Songs',
  [Category.PHRASES]: 'Phrases'
};

/**
 * Difficulty display names
 */
export const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  [Difficulty.EASY]: 'Easy',
  [Difficulty.MEDIUM]: 'Medium',
  [Difficulty.HARD]: 'Hard'
};

/**
 * Category emojis for display
 */
export const CATEGORY_EMOJIS: Record<Category, string[]> = {
  [Category.MOVIES]: ['🎬', '🍿', '🎭'],
  [Category.SONGS]: ['🎵', '🎶', '🎤'],
  [Category.PHRASES]: ['💭', '💬', '📝']
};

/**
 * Calculates score for a completed puzzle
 */
export function calculatePuzzleScore(
  difficulty: Difficulty,
  hintsUsed: number,
  config: GameConfig = DEFAULT_GAME_CONFIG
): number {
  const baseScore = BASE_PUZZLE_SCORE;
  const multiplier = config.scoreMultipliers[difficulty];
  const hintPenalty = hintsUsed * config.hintPenalty;
  
  const finalScore = Math.max(0, (baseScore * multiplier) - hintPenalty);
  return Math.round(finalScore);
}

/**
 * Gets the maximum possible score for a puzzle (no hints used)
 */
export function getMaxPuzzleScore(
  difficulty: Difficulty,
  config: GameConfig = DEFAULT_GAME_CONFIG
): number {
  return Math.round(BASE_PUZZLE_SCORE * config.scoreMultipliers[difficulty]);
}

/**
 * Advanced scoring configuration
 */
export const ADVANCED_SCORING = {
  // Time-based scoring bonuses (if implemented later)
  timeBonus: {
    fastSolve: 20, // Bonus for solving quickly
    mediumSolve: 10, // Bonus for moderate speed
    slowSolve: 0 // No bonus for slow solving
  },
  
  // Streak bonuses
  streakBonus: {
    multiplier: 0.1, // 10% bonus per consecutive correct answer
    maxStreak: 5 // Maximum streak bonus (50% total)
  },
  
  // Perfect game bonuses
  perfectGameBonus: {
    noHints: 50, // Bonus for completing without hints
    allCorrect: 100 // Bonus for getting all puzzles correct
  }
};

/**
 * Calculate hint penalty based on number of hints used
 */
export function calculateHintPenalty(
  hintsUsed: number,
  config: GameConfig = DEFAULT_GAME_CONFIG
): number {
  return hintsUsed * config.hintPenalty;
}

/**
 * Calculate streak bonus for consecutive correct answers
 */
export function calculateStreakBonus(
  streakCount: number,
  baseScore: number
): number {
  const maxStreak = ADVANCED_SCORING.streakBonus.maxStreak;
  const effectiveStreak = Math.min(streakCount, maxStreak);
  const bonusMultiplier = effectiveStreak * ADVANCED_SCORING.streakBonus.multiplier;
  
  return Math.round(baseScore * bonusMultiplier);
}

/**
 * Calculate total score for a game session
 */
export function calculateGameScore(
  puzzleScores: number[],
  perfectGameBonuses: { noHints: boolean; allCorrect: boolean } = { noHints: false, allCorrect: false }
): number {
  const baseScore = puzzleScores.reduce((sum, score) => sum + score, 0);
  let bonusScore = 0;
  
  // Add perfect game bonuses
  if (perfectGameBonuses.noHints) {
    bonusScore += ADVANCED_SCORING.perfectGameBonus.noHints;
  }
  
  if (perfectGameBonuses.allCorrect) {
    bonusScore += ADVANCED_SCORING.perfectGameBonus.allCorrect;
  }
  
  return baseScore + bonusScore;
}

/**
 * Get score breakdown for display purposes
 */
export function getScoreBreakdown(
  difficulty: Difficulty,
  hintsUsed: number,
  streakCount: number = 0,
  config: GameConfig = DEFAULT_GAME_CONFIG
): {
  baseScore: number;
  difficultyMultiplier: number;
  difficultyBonus: number;
  hintPenalty: number;
  streakBonus: number;
  finalScore: number;
} {
  const baseScore = BASE_PUZZLE_SCORE;
  const difficultyMultiplier = config.scoreMultipliers[difficulty];
  const difficultyBonus = Math.round(baseScore * (difficultyMultiplier - 1));
  const hintPenalty = calculateHintPenalty(hintsUsed, config);
  const scoreAfterDifficulty = Math.round(baseScore * difficultyMultiplier);
  const streakBonus = calculateStreakBonus(streakCount, scoreAfterDifficulty);
  const finalScore = Math.max(0, scoreAfterDifficulty - hintPenalty + streakBonus);
  
  return {
    baseScore,
    difficultyMultiplier,
    difficultyBonus,
    hintPenalty,
    streakBonus,
    finalScore
  };
}

/**
 * Determine performance rating based on score percentage
 */
export function getPerformanceRating(
  actualScore: number,
  maxPossibleScore: number
): 'excellent' | 'good' | 'fair' | 'poor' {
  const percentage = (actualScore / maxPossibleScore) * 100;
  
  if (percentage >= 90) return 'excellent';
  if (percentage >= 75) return 'good';
  if (percentage >= 50) return 'fair';
  return 'poor';
}

/**
 * Get performance rating display information
 */
export const PERFORMANCE_RATINGS = {
  excellent: {
    label: 'Excellent!',
    emoji: '🌟',
    color: '#FFD700',
    message: 'Outstanding performance!'
  },
  good: {
    label: 'Good Job!',
    emoji: '👍',
    color: '#32CD32',
    message: 'Well done!'
  },
  fair: {
    label: 'Not Bad',
    emoji: '👌',
    color: '#FFA500',
    message: 'Keep practicing!'
  },
  poor: {
    label: 'Try Again',
    emoji: '💪',
    color: '#FF6347',
    message: 'You can do better!'
  }
};

/**
 * Calculate category completion percentage
 */
export function calculateCategoryProgress(
  completedPuzzles: number,
  totalPuzzles: number
): number {
  if (totalPuzzles === 0) return 0;
  return Math.round((completedPuzzles / totalPuzzles) * 100);
}

/**
 * Get difficulty-based scoring information for display
 */
export function getDifficultyInfo(difficulty: Difficulty): {
  name: string;
  multiplier: number;
  maxScore: number;
  description: string;
  emoji: string;
} {
  const multiplier = DEFAULT_GAME_CONFIG.scoreMultipliers[difficulty];
  const maxScore = getMaxPuzzleScore(difficulty);
  
  const difficultyInfo = {
    [Difficulty.EASY]: {
      name: 'Easy',
      description: 'Perfect for beginners',
      emoji: '😊'
    },
    [Difficulty.MEDIUM]: {
      name: 'Medium',
      description: 'A good challenge',
      emoji: '🤔'
    },
    [Difficulty.HARD]: {
      name: 'Hard',
      description: 'For puzzle masters',
      emoji: '🧠'
    }
  };
  
  return {
    ...difficultyInfo[difficulty],
    multiplier,
    maxScore
  };
}