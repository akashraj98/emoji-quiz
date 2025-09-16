import {
    allPuzzles,
    getPuzzlesByCategory,
    getPuzzlesByCategoryAndDifficulty,
    getPuzzleStats,
    getRandomPuzzle,
    validateAllPuzzles
} from '../../data/puzzles';
import { Category, Difficulty } from '../../data/types';

describe('Puzzle Index', () => {
  describe('allPuzzles', () => {
    it('should contain puzzles from all categories', () => {
      const categories = new Set(allPuzzles.map(p => p.category));
      
      expect(categories.has(Category.MOVIES)).toBe(true);
      expect(categories.has(Category.SONGS)).toBe(true);
      expect(categories.has(Category.PHRASES)).toBe(true);
    });

    it('should contain puzzles of all difficulties', () => {
      const difficulties = new Set(allPuzzles.map(p => p.difficulty));
      
      expect(difficulties.has(Difficulty.EASY)).toBe(true);
      expect(difficulties.has(Difficulty.MEDIUM)).toBe(true);
      expect(difficulties.has(Difficulty.HARD)).toBe(true);
    });

    it('should have a substantial number of puzzles', () => {
      expect(allPuzzles.length).toBeGreaterThanOrEqual(30);
    });
  });

  describe('getPuzzlesByCategory', () => {
    it('should return only puzzles from the specified category', () => {
      const moviePuzzles = getPuzzlesByCategory(Category.MOVIES);
      const songPuzzles = getPuzzlesByCategory(Category.SONGS);
      const phrasePuzzles = getPuzzlesByCategory(Category.PHRASES);

      moviePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.MOVIES);
      });

      songPuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.SONGS);
      });

      phrasePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });

    it('should return non-empty arrays for all categories', () => {
      expect(getPuzzlesByCategory(Category.MOVIES).length).toBeGreaterThan(0);
      expect(getPuzzlesByCategory(Category.SONGS).length).toBeGreaterThan(0);
      expect(getPuzzlesByCategory(Category.PHRASES).length).toBeGreaterThan(0);
    });
  });

  describe('getPuzzlesByCategoryAndDifficulty', () => {
    it('should return puzzles matching both category and difficulty', () => {
      const easyMovies = getPuzzlesByCategoryAndDifficulty(Category.MOVIES, Difficulty.EASY);
      const mediumSongs = getPuzzlesByCategoryAndDifficulty(Category.SONGS, Difficulty.MEDIUM);
      const hardPhrases = getPuzzlesByCategoryAndDifficulty(Category.PHRASES, Difficulty.HARD);

      easyMovies.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.MOVIES);
        expect(puzzle.difficulty).toBe(Difficulty.EASY);
      });

      mediumSongs.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.SONGS);
        expect(puzzle.difficulty).toBe(Difficulty.MEDIUM);
      });

      hardPhrases.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.PHRASES);
        expect(puzzle.difficulty).toBe(Difficulty.HARD);
      });
    });

    it('should return non-empty arrays for all valid combinations', () => {
      const categories = [Category.MOVIES, Category.SONGS, Category.PHRASES];
      const difficulties = [Difficulty.EASY, Difficulty.MEDIUM, Difficulty.HARD];

      categories.forEach(category => {
        difficulties.forEach(difficulty => {
          const puzzles = getPuzzlesByCategoryAndDifficulty(category, difficulty);
          expect(puzzles.length).toBeGreaterThan(0);
        });
      });
    });
  });

  describe('getRandomPuzzle', () => {
    it('should return a puzzle matching the specified category and difficulty', () => {
      const randomEasyMovie = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
      const randomMediumSong = getRandomPuzzle(Category.SONGS, Difficulty.MEDIUM);
      const randomHardPhrase = getRandomPuzzle(Category.PHRASES, Difficulty.HARD);

      expect(randomEasyMovie).toBeTruthy();
      expect(randomEasyMovie?.category).toBe(Category.MOVIES);
      expect(randomEasyMovie?.difficulty).toBe(Difficulty.EASY);

      expect(randomMediumSong).toBeTruthy();
      expect(randomMediumSong?.category).toBe(Category.SONGS);
      expect(randomMediumSong?.difficulty).toBe(Difficulty.MEDIUM);

      expect(randomHardPhrase).toBeTruthy();
      expect(randomHardPhrase?.category).toBe(Category.PHRASES);
      expect(randomHardPhrase?.difficulty).toBe(Difficulty.HARD);
    });

    it('should return different puzzles on multiple calls (with high probability)', () => {
      const puzzles = new Set();
      
      // Get 5 random puzzles from the same category/difficulty
      for (let i = 0; i < 5; i++) {
        const puzzle = getRandomPuzzle(Category.MOVIES, Difficulty.EASY);
        if (puzzle) {
          puzzles.add(puzzle.id);
        }
      }

      // Should likely get different puzzles
      expect(puzzles.size).toBeGreaterThan(1);
    });

    it('should return null for invalid combinations (edge case)', () => {
      // This tests the function's robustness
      const invalidCategory = 'invalid' as Category;
      const result = getRandomPuzzle(invalidCategory, Difficulty.EASY);
      expect(result).toBeNull();
    });
  });

  describe('getPuzzleStats', () => {
    it('should return accurate statistics', () => {
      const stats = getPuzzleStats();

      expect(stats.totalPuzzles).toBe(allPuzzles.length);
      expect(stats.totalPuzzles).toBeGreaterThan(0);
    });

    it('should have correct category counts', () => {
      const stats = getPuzzleStats();
      const movieCount = getPuzzlesByCategory(Category.MOVIES).length;
      const songCount = getPuzzlesByCategory(Category.SONGS).length;
      const phraseCount = getPuzzlesByCategory(Category.PHRASES).length;

      expect(stats.byCategory[Category.MOVIES]).toBe(movieCount);
      expect(stats.byCategory[Category.SONGS]).toBe(songCount);
      expect(stats.byCategory[Category.PHRASES]).toBe(phraseCount);
    });

    it('should have correct difficulty counts', () => {
      const stats = getPuzzleStats();
      const easyCount = allPuzzles.filter(p => p.difficulty === Difficulty.EASY).length;
      const mediumCount = allPuzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length;
      const hardCount = allPuzzles.filter(p => p.difficulty === Difficulty.HARD).length;

      expect(stats.byDifficulty[Difficulty.EASY]).toBe(easyCount);
      expect(stats.byDifficulty[Difficulty.MEDIUM]).toBe(mediumCount);
      expect(stats.byDifficulty[Difficulty.HARD]).toBe(hardCount);
    });

    it('should have correct category and difficulty combination counts', () => {
      const stats = getPuzzleStats();

      // Test a few combinations
      const easyMovies = getPuzzlesByCategoryAndDifficulty(Category.MOVIES, Difficulty.EASY).length;
      const mediumSongs = getPuzzlesByCategoryAndDifficulty(Category.SONGS, Difficulty.MEDIUM).length;
      const hardPhrases = getPuzzlesByCategoryAndDifficulty(Category.PHRASES, Difficulty.HARD).length;

      expect(stats.byCategoryAndDifficulty[Category.MOVIES][Difficulty.EASY]).toBe(easyMovies);
      expect(stats.byCategoryAndDifficulty[Category.SONGS][Difficulty.MEDIUM]).toBe(mediumSongs);
      expect(stats.byCategoryAndDifficulty[Category.PHRASES][Difficulty.HARD]).toBe(hardPhrases);
    });

    it('should have totals that add up correctly', () => {
      const stats = getPuzzleStats();

      // Category totals should add up to total puzzles
      const categoryTotal = Object.values(stats.byCategory).reduce((sum, count) => sum + count, 0);
      expect(categoryTotal).toBe(stats.totalPuzzles);

      // Difficulty totals should add up to total puzzles
      const difficultyTotal = Object.values(stats.byDifficulty).reduce((sum, count) => sum + count, 0);
      expect(difficultyTotal).toBe(stats.totalPuzzles);
    });
  });

  describe('validateAllPuzzles', () => {
    it('should return valid result for current puzzle data', () => {
      const validation = validateAllPuzzles();
      
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toEqual([]);
    });

    it('should have proper validation structure', () => {
      const validation = validateAllPuzzles();
      
      expect(validation).toHaveProperty('isValid');
      expect(validation).toHaveProperty('errors');
      expect(Array.isArray(validation.errors)).toBe(true);
    });

    it('should validate unique IDs across all categories', () => {
      // This test ensures no duplicate IDs exist
      const validation = validateAllPuzzles();
      
      if (!validation.isValid) {
        const duplicateError = validation.errors.find(error => 
          error.includes('Duplicate puzzle IDs')
        );
        expect(duplicateError).toBeUndefined();
      }
    });
  });

  describe('Data integrity', () => {
    it('should have balanced distribution across categories', () => {
      const stats = getPuzzleStats();
      const counts = Object.values(stats.byCategory);
      const maxCount = Math.max(...counts);
      const minCount = Math.min(...counts);

      // Categories should be reasonably balanced (within 10 puzzles of each other)
      expect(maxCount - minCount).toBeLessThanOrEqual(10);
    });

    it('should have balanced distribution across difficulties', () => {
      const stats = getPuzzleStats();
      const counts = Object.values(stats.byDifficulty);
      const maxCount = Math.max(...counts);
      const minCount = Math.min(...counts);

      // Difficulties should be reasonably balanced
      expect(maxCount - minCount).toBeLessThanOrEqual(15);
    });

    it('should have sufficient puzzles for gameplay', () => {
      const stats = getPuzzleStats();

      // Each category should have at least 10 puzzles
      Object.values(stats.byCategory).forEach(count => {
        expect(count).toBeGreaterThanOrEqual(10);
      });

      // Each difficulty should have at least 10 puzzles
      Object.values(stats.byDifficulty).forEach(count => {
        expect(count).toBeGreaterThanOrEqual(10);
      });

      // Each category-difficulty combination should have at least 3 puzzles
      Object.values(stats.byCategoryAndDifficulty).forEach(categoryStats => {
        Object.values(categoryStats).forEach(count => {
          expect(count).toBeGreaterThanOrEqual(3);
        });
      });
    });
  });
});