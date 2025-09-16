import {
    getRandomSongPuzzle,
    getSongsByDifficulty,
    songPuzzles,
    validateSongPuzzles
} from '../../data/puzzles/songs';
import { Category, Difficulty } from '../../data/types';

describe('Song Puzzles', () => {
  describe('songPuzzles data structure', () => {
    it('should have puzzles for all difficulty levels', () => {
      const easyPuzzles = songPuzzles.filter(p => p.difficulty === Difficulty.EASY);
      const mediumPuzzles = songPuzzles.filter(p => p.difficulty === Difficulty.MEDIUM);
      const hardPuzzles = songPuzzles.filter(p => p.difficulty === Difficulty.HARD);

      expect(easyPuzzles.length).toBeGreaterThan(0);
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      expect(hardPuzzles.length).toBeGreaterThan(0);
    });

    it('should have all puzzles with songs category', () => {
      songPuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.SONGS);
      });
    });

    it('should have unique puzzle IDs', () => {
      const ids = songPuzzles.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });

    it('should have valid puzzle structure for each puzzle', () => {
      songPuzzles.forEach(puzzle => {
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
      songPuzzles.forEach(puzzle => {
        expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
      });
    });
  });

  describe('getSongsByDifficulty', () => {
    it('should return only easy puzzles when difficulty is easy', () => {
      const easyPuzzles = getSongsByDifficulty(Difficulty.EASY);
      
      expect(easyPuzzles.length).toBeGreaterThan(0);
      easyPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.EASY);
        expect(puzzle.category).toBe(Category.SONGS);
      });
    });

    it('should return only medium puzzles when difficulty is medium', () => {
      const mediumPuzzles = getSongsByDifficulty(Difficulty.MEDIUM);
      
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      mediumPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.MEDIUM);
        expect(puzzle.category).toBe(Category.SONGS);
      });
    });

    it('should return only hard puzzles when difficulty is hard', () => {
      const hardPuzzles = getSongsByDifficulty(Difficulty.HARD);
      
      expect(hardPuzzles.length).toBeGreaterThan(0);
      hardPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.HARD);
        expect(puzzle.category).toBe(Category.SONGS);
      });
    });
  });

  describe('getRandomSongPuzzle', () => {
    it('should return a puzzle of the requested difficulty', () => {
      const easyPuzzle = getRandomSongPuzzle(Difficulty.EASY);
      const mediumPuzzle = getRandomSongPuzzle(Difficulty.MEDIUM);
      const hardPuzzle = getRandomSongPuzzle(Difficulty.HARD);

      expect(easyPuzzle).toBeTruthy();
      expect(easyPuzzle?.difficulty).toBe(Difficulty.EASY);
      expect(easyPuzzle?.category).toBe(Category.SONGS);

      expect(mediumPuzzle).toBeTruthy();
      expect(mediumPuzzle?.difficulty).toBe(Difficulty.MEDIUM);
      expect(mediumPuzzle?.category).toBe(Category.SONGS);

      expect(hardPuzzle).toBeTruthy();
      expect(hardPuzzle?.difficulty).toBe(Difficulty.HARD);
      expect(hardPuzzle?.category).toBe(Category.SONGS);
    });

    it('should return null for invalid difficulty', () => {
      const invalidDifficulty = 'invalid' as Difficulty;
      const result = getRandomSongPuzzle(invalidDifficulty);
      expect(result).toBeNull();
    });
  });

  describe('validateSongPuzzles', () => {
    it('should return valid result for current song puzzle data', () => {
      const validation = validateSongPuzzles();
      
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toEqual([]);
    });

    it('should have proper validation structure', () => {
      const validation = validateSongPuzzles();
      
      expect(validation).toHaveProperty('isValid');
      expect(validation).toHaveProperty('errors');
      expect(Array.isArray(validation.errors)).toBe(true);
    });
  });

  describe('data quality checks', () => {
    it('should have balanced number of puzzles across difficulties', () => {
      const easyCount = getSongsByDifficulty(Difficulty.EASY).length;
      const mediumCount = getSongsByDifficulty(Difficulty.MEDIUM).length;
      const hardCount = getSongsByDifficulty(Difficulty.HARD).length;

      expect(easyCount).toBeGreaterThanOrEqual(5);
      expect(mediumCount).toBeGreaterThanOrEqual(5);
      expect(hardCount).toBeGreaterThanOrEqual(5);
    });

    it('should have appropriate emoji count per puzzle', () => {
      songPuzzles.forEach(puzzle => {
        expect(puzzle.emojis.length).toBeGreaterThanOrEqual(1);
        expect(puzzle.emojis.length).toBeLessThanOrEqual(6);
      });
    });

    it('should have song-specific content', () => {
      songPuzzles.forEach(puzzle => {
        // Song puzzles should have music-related answers
        expect(puzzle.answer).toBeTruthy();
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