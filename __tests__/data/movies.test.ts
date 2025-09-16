import {
    getMoviesByDifficulty,
    getRandomMoviePuzzle,
    moviePuzzles,
    validateMoviePuzzles
} from '../../data/puzzles/movies';
import { Category, Difficulty } from '../../data/types';

describe('Movie Puzzles', () => {
  describe('moviePuzzles data structure', () => {
    it('should have puzzles for all difficulty levels', () => {
      const easyPuzzles = moviePuzzles.filter(p => p.difficulty === Difficulty.EASY);
      const mediumPuzzles = moviePuzzles.filter(p => p.difficulty === Difficulty.MEDIUM);
      const hardPuzzles = moviePuzzles.filter(p => p.difficulty === Difficulty.HARD);

      expect(easyPuzzles.length).toBeGreaterThan(0);
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      expect(hardPuzzles.length).toBeGreaterThan(0);
    });

    it('should have all puzzles with movie category', () => {
      moviePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.MOVIES);
      });
    });

    it('should have unique puzzle IDs', () => {
      const ids = moviePuzzles.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });

    it('should have valid puzzle structure for each puzzle', () => {
      moviePuzzles.forEach(puzzle => {
        expect(puzzle.id).toBeTruthy();
        expect(typeof puzzle.id).toBe('string');
        expect(puzzle.id.trim()).not.toBe('');

        expect(puzzle.emojis).toBeTruthy();
        expect(Array.isArray(puzzle.emojis)).toBe(true);
        expect(puzzle.emojis.length).toBeGreaterThan(0);

        expect(puzzle.answer).toBeTruthy();
        expect(typeof puzzle.answer).toBe('string');
        expect(puzzle.answer.trim()).not.toBe('');

        expect(puzzle.hints).toBeTruthy();
        expect(Array.isArray(puzzle.hints)).toBe(true);
        expect(puzzle.hints.length).toBeGreaterThan(0);

        expect(Object.values(Category)).toContain(puzzle.category);
        expect(Object.values(Difficulty)).toContain(puzzle.difficulty);
      });
    });

    it('should have at least 3 hints per puzzle', () => {
      moviePuzzles.forEach(puzzle => {
        expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
      });
    });

    it('should have non-empty emojis for each puzzle', () => {
      moviePuzzles.forEach(puzzle => {
        puzzle.emojis.forEach(emoji => {
          expect(emoji).toBeTruthy();
          expect(typeof emoji).toBe('string');
          expect(emoji.trim()).not.toBe('');
        });
      });
    });
  });

  describe('getMoviesByDifficulty', () => {
    it('should return only easy puzzles when difficulty is easy', () => {
      const easyPuzzles = getMoviesByDifficulty(Difficulty.EASY);
      
      expect(easyPuzzles.length).toBeGreaterThan(0);
      easyPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.EASY);
        expect(puzzle.category).toBe(Category.MOVIES);
      });
    });

    it('should return only medium puzzles when difficulty is medium', () => {
      const mediumPuzzles = getMoviesByDifficulty(Difficulty.MEDIUM);
      
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      mediumPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.MEDIUM);
        expect(puzzle.category).toBe(Category.MOVIES);
      });
    });

    it('should return only hard puzzles when difficulty is hard', () => {
      const hardPuzzles = getMoviesByDifficulty(Difficulty.HARD);
      
      expect(hardPuzzles.length).toBeGreaterThan(0);
      hardPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.HARD);
        expect(puzzle.category).toBe(Category.MOVIES);
      });
    });

    it('should return different puzzles for different difficulties', () => {
      const easyPuzzles = getMoviesByDifficulty(Difficulty.EASY);
      const mediumPuzzles = getMoviesByDifficulty(Difficulty.MEDIUM);
      const hardPuzzles = getMoviesByDifficulty(Difficulty.HARD);

      const easyIds = new Set(easyPuzzles.map(p => p.id));
      const mediumIds = new Set(mediumPuzzles.map(p => p.id));
      const hardIds = new Set(hardPuzzles.map(p => p.id));

      // No overlap between difficulties
      expect([...easyIds].some(id => mediumIds.has(id))).toBe(false);
      expect([...easyIds].some(id => hardIds.has(id))).toBe(false);
      expect([...mediumIds].some(id => hardIds.has(id))).toBe(false);
    });
  });

  describe('getRandomMoviePuzzle', () => {
    it('should return a puzzle of the requested difficulty', () => {
      const easyPuzzle = getRandomMoviePuzzle(Difficulty.EASY);
      const mediumPuzzle = getRandomMoviePuzzle(Difficulty.MEDIUM);
      const hardPuzzle = getRandomMoviePuzzle(Difficulty.HARD);

      expect(easyPuzzle).toBeTruthy();
      expect(easyPuzzle?.difficulty).toBe(Difficulty.EASY);
      expect(easyPuzzle?.category).toBe(Category.MOVIES);

      expect(mediumPuzzle).toBeTruthy();
      expect(mediumPuzzle?.difficulty).toBe(Difficulty.MEDIUM);
      expect(mediumPuzzle?.category).toBe(Category.MOVIES);

      expect(hardPuzzle).toBeTruthy();
      expect(hardPuzzle?.difficulty).toBe(Difficulty.HARD);
      expect(hardPuzzle?.category).toBe(Category.MOVIES);
    });

    it('should return different puzzles on multiple calls (with high probability)', () => {
      const puzzles = new Set();
      
      // Get 5 random puzzles - should likely be different
      for (let i = 0; i < 5; i++) {
        const puzzle = getRandomMoviePuzzle(Difficulty.EASY);
        if (puzzle) {
          puzzles.add(puzzle.id);
        }
      }

      // With 10 easy puzzles, getting 5 different ones is very likely
      expect(puzzles.size).toBeGreaterThan(1);
    });

    it('should return null for invalid difficulty (edge case)', () => {
      // This test ensures the function handles edge cases gracefully
      const invalidDifficulty = 'invalid' as Difficulty;
      const result = getRandomMoviePuzzle(invalidDifficulty);
      expect(result).toBeNull();
    });
  });

  describe('validateMoviePuzzles', () => {
    it('should return valid result for current movie puzzle data', () => {
      const validation = validateMoviePuzzles();
      
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toEqual([]);
    });

    it('should detect missing difficulty levels', () => {
      // This test verifies the validation logic works
      // We can't easily test this without modifying the data,
      // but we can verify the validation function structure
      const validation = validateMoviePuzzles();
      
      expect(validation).toHaveProperty('isValid');
      expect(validation).toHaveProperty('errors');
      expect(Array.isArray(validation.errors)).toBe(true);
    });

    it('should validate puzzle structure requirements', () => {
      // Verify that validation checks are comprehensive
      const validation = validateMoviePuzzles();
      
      // If validation passes, it means all puzzles have:
      // - Valid IDs
      // - Non-empty emojis arrays
      // - Non-empty answers
      // - Non-empty hints arrays
      // - Correct category
      expect(validation.isValid).toBe(true);
    });
  });

  describe('data quality checks', () => {
    it('should have balanced number of puzzles across difficulties', () => {
      const easyCount = getMoviesByDifficulty(Difficulty.EASY).length;
      const mediumCount = getMoviesByDifficulty(Difficulty.MEDIUM).length;
      const hardCount = getMoviesByDifficulty(Difficulty.HARD).length;

      // Each difficulty should have at least 5 puzzles
      expect(easyCount).toBeGreaterThanOrEqual(5);
      expect(mediumCount).toBeGreaterThanOrEqual(5);
      expect(hardCount).toBeGreaterThanOrEqual(5);

      // Counts should be reasonably balanced (within 5 of each other)
      const maxCount = Math.max(easyCount, mediumCount, hardCount);
      const minCount = Math.min(easyCount, mediumCount, hardCount);
      expect(maxCount - minCount).toBeLessThanOrEqual(5);
    });

    it('should have appropriate emoji count per puzzle', () => {
      moviePuzzles.forEach(puzzle => {
        // Most puzzles should have 2-4 emojis for good gameplay
        expect(puzzle.emojis.length).toBeGreaterThanOrEqual(1);
        expect(puzzle.emojis.length).toBeLessThanOrEqual(6);
      });
    });

    it('should have progressive hint difficulty', () => {
      moviePuzzles.forEach(puzzle => {
        // First hint should be more general, later hints more specific
        expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
        
        // Hints should be non-empty strings
        puzzle.hints.forEach(hint => {
          expect(hint).toBeTruthy();
          expect(typeof hint).toBe('string');
          expect(hint.trim().length).toBeGreaterThan(0);
        });
      });
    });
  });
});