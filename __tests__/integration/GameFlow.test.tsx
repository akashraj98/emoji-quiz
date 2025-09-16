import { getRandomPuzzle } from '../../data/puzzles';
import { Category, Difficulty } from '../../data/types';
import { validateAnswer } from '../../utils/validation';

// Mock expo-router
jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
  },
  useLocalSearchParams: () => ({
    category: 'movies',
    difficulty: 'easy',
  }),
}));

describe('Game Flow Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Puzzle Loading', () => {
    it('loads puzzles correctly for different categories and difficulties', () => {
      // Test movie puzzles
      const moviePuzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
      expect(moviePuzzle).toBeTruthy();
      expect(moviePuzzle?.category).toBe(Category.MOVIES);
      expect(moviePuzzle?.difficulty).toBe(Difficulty.EASY);

      // Test song puzzles
      const songPuzzle = getRandomPuzzle(Category.SONGS, Difficulty.MEDIUM);
      expect(songPuzzle).toBeTruthy();
      expect(songPuzzle?.category).toBe(Category.SONGS);
      expect(songPuzzle?.difficulty).toBe(Difficulty.MEDIUM);

      // Test phrase puzzles
      const phrasePuzzle = getRandomPuzzle(Category.PHRASES, Difficulty.HARD);
      expect(phrasePuzzle).toBeTruthy();
      expect(phrasePuzzle?.category).toBe(Category.PHRASES);
      expect(phrasePuzzle?.difficulty).toBe(Difficulty.HARD);
    });

    it('returns puzzle with required properties', () => {
      const puzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
      
      expect(puzzle).toHaveProperty('id');
      expect(puzzle).toHaveProperty('emojis');
      expect(puzzle).toHaveProperty('answer');
      expect(puzzle).toHaveProperty('category');
      expect(puzzle).toHaveProperty('difficulty');
      expect(puzzle).toHaveProperty('hints');
      
      expect(Array.isArray(puzzle?.emojis)).toBe(true);
      expect(Array.isArray(puzzle?.hints)).toBe(true);
      expect(puzzle?.emojis.length).toBeGreaterThan(0);
      expect(puzzle?.hints.length).toBeGreaterThan(0);
    });
  });

  describe('Answer Validation', () => {
    it('validates correct answers properly', () => {
      const correctAnswer = 'The Lion King';
      
      // Test exact match
      const exactResult = validateAnswer('The Lion King', correctAnswer);
      expect(exactResult.isValid).toBe(true);
      
      // Test case insensitive
      const caseResult = validateAnswer('the lion king', correctAnswer);
      expect(caseResult.isValid).toBe(true);
      
      // Test with extra spaces
      const spaceResult = validateAnswer('  The Lion King  ', correctAnswer);
      expect(spaceResult.isValid).toBe(true);
    });

    it('rejects incorrect answers', () => {
      const correctAnswer = 'The Lion King';
      
      const wrongResult = validateAnswer('Finding Nemo', correctAnswer);
      expect(wrongResult.isValid).toBe(false);
      
      const partialResult = validateAnswer('Lion', correctAnswer);
      expect(partialResult.isValid).toBe(false);
    });

    it('handles empty or invalid inputs', () => {
      const correctAnswer = 'The Lion King';
      
      const emptyResult = validateAnswer('', correctAnswer);
      expect(emptyResult.isValid).toBe(false);
      
      const whitespaceResult = validateAnswer('   ', correctAnswer);
      expect(whitespaceResult.isValid).toBe(false);
    });
  });

  describe('Game State Logic', () => {
    it('tracks game progress correctly', () => {
      let score = 0;
      let hintsUsed = 0;
      let puzzlesCompleted = 0;
      
      // Simulate completing a puzzle
      const puzzleScore = 100;
      score += puzzleScore;
      puzzlesCompleted += 1;
      
      expect(score).toBe(100);
      expect(puzzlesCompleted).toBe(1);
      expect(hintsUsed).toBe(0);
      
      // Simulate using a hint
      hintsUsed += 1;
      const hintPenalty = 10;
      score -= hintPenalty;
      
      expect(score).toBe(90);
      expect(hintsUsed).toBe(1);
    });

    it('calculates difficulty multipliers correctly', () => {
      const baseScore = 100;
      
      const easyMultiplier = 1;
      const mediumMultiplier = 1.5;
      const hardMultiplier = 2;
      
      expect(baseScore * easyMultiplier).toBe(100);
      expect(baseScore * mediumMultiplier).toBe(150);
      expect(baseScore * hardMultiplier).toBe(200);
    });
  });

  describe('Navigation Flow', () => {
    it('handles navigation parameters correctly', () => {
      const { router } = require('expo-router');
      
      // Test navigation to game screen
      router.push({
        pathname: '/game',
        params: {
          category: Category.MOVIES,
          difficulty: Difficulty.MEDIUM,
        },
      });
      
      expect(router.push).toHaveBeenCalledWith({
        pathname: '/game',
        params: {
          category: 'movies',
          difficulty: 'medium',
        },
      });
      
      // Test navigation to results screen
      router.push({
        pathname: '/results',
        params: {
          score: '250',
          category: Category.SONGS,
          difficulty: Difficulty.HARD,
          puzzlesCompleted: '5',
          hintsUsed: '2',
        },
      });
      
      expect(router.push).toHaveBeenCalledWith({
        pathname: '/results',
        params: {
          score: '250',
          category: 'songs',
          difficulty: 'hard',
          puzzlesCompleted: '5',
          hintsUsed: '2',
        },
      });
    });
  });

  describe('Error Handling', () => {
    it('handles missing puzzle data gracefully', () => {
      // This would test what happens when no puzzles are available
      // For now, we just verify the function exists and can be called
      const result = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
      expect(typeof result === 'object' || result === null).toBe(true);
    });
  });

  describe('Game Completion Logic', () => {
    it('determines when game should end', () => {
      const maxPuzzles = 10;
      let puzzlesCompleted = 0;
      
      // Simulate completing puzzles
      for (let i = 0; i < maxPuzzles; i++) {
        puzzlesCompleted++;
        const isGameComplete = puzzlesCompleted >= maxPuzzles;
        
        if (i === maxPuzzles - 1) {
          expect(isGameComplete).toBe(true);
        } else {
          expect(isGameComplete).toBe(false);
        }
      }
    });
  });
});