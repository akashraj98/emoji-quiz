// Export all puzzle categories
export * from './movies';
export * from './phrases';
export * from './songs';

// Re-export types for convenience
export * from '../types';

import { Category, Difficulty, Puzzle } from '../types';
import { moviePuzzles } from './movies';
import { phrasePuzzles } from './phrases';
import { songPuzzles } from './songs';

/**
 * All puzzles combined from all categories
 */
export const allPuzzles: Puzzle[] = [
  ...moviePuzzles,
  ...songPuzzles,
  ...phrasePuzzles
];

/**
 * Get puzzles by category
 */
export function getPuzzlesByCategory(category: Category): Puzzle[] {
  return allPuzzles.filter(puzzle => puzzle.category === category);
}

/**
 * Get puzzles by category and difficulty
 */
export function getPuzzlesByCategoryAndDifficulty(
  category: Category,
  difficulty: Difficulty
): Puzzle[] {
  return allPuzzles.filter(
    puzzle => puzzle.category === category && puzzle.difficulty === difficulty
  );
}

/**
 * Get a random puzzle by category and difficulty
 */
export function getRandomPuzzle(
  category: Category,
  difficulty: Difficulty
): Puzzle | null {
  const puzzles = getPuzzlesByCategoryAndDifficulty(category, difficulty);
  if (puzzles.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * puzzles.length);
  return puzzles[randomIndex];
}

/**
 * Get puzzle statistics
 */
export function getPuzzleStats(): {
  totalPuzzles: number;
  byCategory: Record<Category, number>;
  byDifficulty: Record<Difficulty, number>;
  byCategoryAndDifficulty: Record<Category, Record<Difficulty, number>>;
} {
  const byCategory = {
    [Category.MOVIES]: moviePuzzles.length,
    [Category.SONGS]: songPuzzles.length,
    [Category.PHRASES]: phrasePuzzles.length
  };

  const byDifficulty = {
    [Difficulty.EASY]: allPuzzles.filter(p => p.difficulty === Difficulty.EASY).length,
    [Difficulty.MEDIUM]: allPuzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length,
    [Difficulty.HARD]: allPuzzles.filter(p => p.difficulty === Difficulty.HARD).length
  };

  const byCategoryAndDifficulty = {
    [Category.MOVIES]: {
      [Difficulty.EASY]: moviePuzzles.filter(p => p.difficulty === Difficulty.EASY).length,
      [Difficulty.MEDIUM]: moviePuzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length,
      [Difficulty.HARD]: moviePuzzles.filter(p => p.difficulty === Difficulty.HARD).length
    },
    [Category.SONGS]: {
      [Difficulty.EASY]: songPuzzles.filter(p => p.difficulty === Difficulty.EASY).length,
      [Difficulty.MEDIUM]: songPuzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length,
      [Difficulty.HARD]: songPuzzles.filter(p => p.difficulty === Difficulty.HARD).length
    },
    [Category.PHRASES]: {
      [Difficulty.EASY]: phrasePuzzles.filter(p => p.difficulty === Difficulty.EASY).length,
      [Difficulty.MEDIUM]: phrasePuzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length,
      [Difficulty.HARD]: phrasePuzzles.filter(p => p.difficulty === Difficulty.HARD).length
    }
  };

  return {
    totalPuzzles: allPuzzles.length,
    byCategory,
    byDifficulty,
    byCategoryAndDifficulty
  };
}

/**
 * Validate all puzzle data integrity
 */
export function validateAllPuzzles(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check for duplicate IDs across all categories
  const allIds = allPuzzles.map(p => p.id);
  const uniqueIds = new Set(allIds);
  if (allIds.length !== uniqueIds.size) {
    errors.push('Duplicate puzzle IDs found across categories');
  }
  
  // Validate each puzzle structure
  allPuzzles.forEach((puzzle, index) => {
    if (!puzzle.id || puzzle.id.trim() === '') {
      errors.push(`Puzzle at index ${index} has invalid ID`);
    }
    
    if (!puzzle.emojis || puzzle.emojis.length === 0) {
      errors.push(`Puzzle ${puzzle.id} has no emojis`);
    }
    
    if (!puzzle.answer || puzzle.answer.trim() === '') {
      errors.push(`Puzzle ${puzzle.id} has no answer`);
    }
    
    if (!puzzle.hints || puzzle.hints.length === 0) {
      errors.push(`Puzzle ${puzzle.id} has no hints`);
    }
    
    if (!Object.values(Category).includes(puzzle.category)) {
      errors.push(`Puzzle ${puzzle.id} has invalid category`);
    }
    
    if (!Object.values(Difficulty).includes(puzzle.difficulty)) {
      errors.push(`Puzzle ${puzzle.id} has invalid difficulty`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}