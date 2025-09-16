import {
    getPhrasesByDifficulty,
    getRandomPhrasePuzzle,
    phrasePuzzles,
    validatePhrasePuzzles
} from '../../data/puzzles/phrases';
import { Category, Difficulty } from '../../data/types';

describe('Phrase Puzzles', () => {
  describe('phrasePuzzles data structure', () => {
    it('should have puzzles for all difficulty levels', () => {
      const easyPuzzles = phrasePuzzles.filter(p => p.difficulty === Difficulty.EASY);
      const mediumPuzzles = phrasePuzzles.filter(p => p.difficulty === Difficulty.MEDIUM);
      const hardPuzzles = phrasePuzzles.filter(p => p.difficulty === Difficulty.HARD);

      expect(easyPuzzles.length).toBeGreaterThan(0);
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      expect(hardPuzzles.length).toBeGreaterThan(0);
    });

    it('should have all puzzles with phrases category', () => {
      phrasePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });

    it('should have unique puzzle IDs', () => {
      const ids = phrasePuzzles.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });

    it('should have valid puzzle structure for each puzzle', () => {
      phrasePuzzles.forEach(puzzle => {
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
      phrasePuzzles.forEach(puzzle => {
        expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
      });
    });
  });

  describe('getPhrasesByDifficulty', () => {
    it('should return only easy puzzles when difficulty is easy', () => {
      const easyPuzzles = getPhrasesByDifficulty(Difficulty.EASY);
      
      expect(easyPuzzles.length).toBeGreaterThan(0);
      easyPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.EASY);
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });

    it('should return only medium puzzles when difficulty is medium', () => {
      const mediumPuzzles = getPhrasesByDifficulty(Difficulty.MEDIUM);
      
      expect(mediumPuzzles.length).toBeGreaterThan(0);
      mediumPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.MEDIUM);
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });

    it('should return only hard puzzles when difficulty is hard', () => {
      const hardPuzzles = getPhrasesByDifficulty(Difficulty.HARD);
      
      expect(hardPuzzles.length).toBeGreaterThan(0);
      hardPuzzles.forEach(puzzle => {
        expect(puzzle.difficulty).toBe(Difficulty.HARD);
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });
  });

  describe('getRandomPhrasePuzzle', () => {
    it('should return a puzzle of the requested difficulty', () => {
      const easyPuzzle = getRandomPhrasePuzzle(Difficulty.EASY);
      const mediumPuzzle = getRandomPhrasePuzzle(Difficulty.MEDIUM);
      const hardPuzzle = getRandomPhrasePuzzle(Difficulty.HARD);

      expect(easyPuzzle).toBeTruthy();
      expect(easyPuzzle?.difficulty).toBe(Difficulty.EASY);
      expect(easyPuzzle?.category).toBe(Category.PHRASES);

      expect(mediumPuzzle).toBeTruthy();
      expect(mediumPuzzle?.difficulty).toBe(Difficulty.MEDIUM);
      expect(mediumPuzzle?.category).toBe(Category.PHRASES);

      expect(hardPuzzle).toBeTruthy();
      expect(hardPuzzle?.difficulty).toBe(Difficulty.HARD);
      expect(hardPuzzle?.category).toBe(Category.PHRASES);
    });

    it('should return null for invalid difficulty', () => {
      const invalidDifficulty = 'invalid' as Difficulty;
      const result = getRandomPhrasePuzzle(invalidDifficulty);
      expect(result).toBeNull();
    });
  });

  describe('validatePhrasePuzzles', () => {
    it('should return valid result for current phrase puzzle data', () => {
      const validation = validatePhrasePuzzles();
      
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toEqual([]);
    });

    it('should have proper validation structure', () => {
      const validation = validatePhrasePuzzles();
      
      expect(validation).toHaveProperty('isValid');
      expect(validation).toHaveProperty('errors');
      expect(Array.isArray(validation.errors)).toBe(true);
    });
  });

  describe('data quality checks', () => {
    it('should have balanced number of puzzles across difficulties', () => {
      const easyCount = getPhrasesByDifficulty(Difficulty.EASY).length;
      const mediumCount = getPhrasesByDifficulty(Difficulty.MEDIUM).length;
      const hardCount = getPhrasesByDifficulty(Difficulty.HARD).length;

      expect(easyCount).toBeGreaterThanOrEqual(5);
      expect(mediumCount).toBeGreaterThanOrEqual(5);
      expect(hardCount).toBeGreaterThanOrEqual(5);
    });

    it('should have appropriate emoji count per puzzle', () => {
      phrasePuzzles.forEach(puzzle => {
        expect(puzzle.emojis.length).toBeGreaterThanOrEqual(1);
        expect(puzzle.emojis.length).toBeLessThanOrEqual(6);
      });
    });

    it('should have phrase-specific content', () => {
      phrasePuzzles.forEach(puzzle => {
        // Phrase puzzles should represent common sayings or idioms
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

    it('should have diverse phrase types', () => {
      // Check that we have a good variety of phrase types
      const answers = phrasePuzzles.map(p => p.answer.toLowerCase());
      
      // Should have some common idioms and sayings
      expect(answers.length).toBeGreaterThan(20); // Total should be substantial
      
      // Answers should be varied in length and content
      const shortAnswers = answers.filter(a => a.split(' ').length <= 3);
      const longAnswers = answers.filter(a => a.split(' ').length > 3);
      
      expect(shortAnswers.length).toBeGreaterThan(0);
      expect(longAnswers.length).toBeGreaterThan(0);
    });
  });
});