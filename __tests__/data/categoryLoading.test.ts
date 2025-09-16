import { moviePuzzles } from '../../data/puzzles/movies';
import { phrasePuzzles } from '../../data/puzzles/phrases';
import { songPuzzles } from '../../data/puzzles/songs';
import { Category, Difficulty } from '../../data/types';

describe('Category-Specific Puzzle Loading', () => {
  describe('Cross-category validation', () => {
    it('should have no overlapping puzzle IDs across categories', () => {
      const movieIds = new Set(moviePuzzles.map(p => p.id));
      const songIds = new Set(songPuzzles.map(p => p.id));
      const phraseIds = new Set(phrasePuzzles.map(p => p.id));

      // Check no overlap between movies and songs
      expect([...movieIds].some(id => songIds.has(id))).toBe(false);
      
      // Check no overlap between movies and phrases
      expect([...movieIds].some(id => phraseIds.has(id))).toBe(false);
      
      // Check no overlap between songs and phrases
      expect([...songIds].some(id => phraseIds.has(id))).toBe(false);
    });

    it('should have consistent difficulty distribution across categories', () => {
      const categories = [
        { name: 'movies', puzzles: moviePuzzles },
        { name: 'songs', puzzles: songPuzzles },
        { name: 'phrases', puzzles: phrasePuzzles }
      ];

      categories.forEach(category => {
        const easyCount = category.puzzles.filter(p => p.difficulty === Difficulty.EASY).length;
        const mediumCount = category.puzzles.filter(p => p.difficulty === Difficulty.MEDIUM).length;
        const hardCount = category.puzzles.filter(p => p.difficulty === Difficulty.HARD).length;

        // Each category should have puzzles for all difficulties
        expect(easyCount).toBeGreaterThan(0);
        expect(mediumCount).toBeGreaterThan(0);
        expect(hardCount).toBeGreaterThan(0);

        // Should have at least 5 puzzles per difficulty
        expect(easyCount).toBeGreaterThanOrEqual(5);
        expect(mediumCount).toBeGreaterThanOrEqual(5);
        expect(hardCount).toBeGreaterThanOrEqual(5);
      });
    });

    it('should have correct category assignments', () => {
      // All movie puzzles should have MOVIES category
      moviePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.MOVIES);
      });

      // All song puzzles should have SONGS category
      songPuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.SONGS);
      });

      // All phrase puzzles should have PHRASES category
      phrasePuzzles.forEach(puzzle => {
        expect(puzzle.category).toBe(Category.PHRASES);
      });
    });
  });

  describe('Difficulty-based puzzle organization', () => {
    it('should organize puzzles correctly by difficulty within each category', () => {
      const allCategories = [
        { category: Category.MOVIES, puzzles: moviePuzzles },
        { category: Category.SONGS, puzzles: songPuzzles },
        { category: Category.PHRASES, puzzles: phrasePuzzles }
      ];

      allCategories.forEach(({ category, puzzles }) => {
        const difficulties = [Difficulty.EASY, Difficulty.MEDIUM, Difficulty.HARD];
        
        difficulties.forEach(difficulty => {
          const difficultyPuzzles = puzzles.filter(p => p.difficulty === difficulty);
          
          // Should have puzzles for this difficulty
          expect(difficultyPuzzles.length).toBeGreaterThan(0);
          
          // All puzzles should have correct category and difficulty
          difficultyPuzzles.forEach(puzzle => {
            expect(puzzle.category).toBe(category);
            expect(puzzle.difficulty).toBe(difficulty);
          });
        });
      });
    });

    it('should have appropriate difficulty progression in puzzle complexity', () => {
      const allCategories = [moviePuzzles, songPuzzles, phrasePuzzles];

      allCategories.forEach(puzzles => {
        const easyPuzzles = puzzles.filter(p => p.difficulty === Difficulty.EASY);
        const mediumPuzzles = puzzles.filter(p => p.difficulty === Difficulty.MEDIUM);
        const hardPuzzles = puzzles.filter(p => p.difficulty === Difficulty.HARD);

        // Easy puzzles should generally have shorter answers or more obvious connections
        const avgEasyLength = easyPuzzles.reduce((sum, p) => sum + p.answer.length, 0) / easyPuzzles.length;
        const avgHardLength = hardPuzzles.reduce((sum, p) => sum + p.answer.length, 0) / hardPuzzles.length;

        // This is a general trend, not a strict rule, so we allow some flexibility
        expect(avgEasyLength).toBeLessThanOrEqual(avgHardLength + 10);
      });
    });
  });

  describe('Category loading functionality', () => {
    it('should be able to load puzzles by category and difficulty combination', () => {
      const testCombinations = [
        { category: Category.MOVIES, difficulty: Difficulty.EASY, puzzles: moviePuzzles },
        { category: Category.MOVIES, difficulty: Difficulty.MEDIUM, puzzles: moviePuzzles },
        { category: Category.MOVIES, difficulty: Difficulty.HARD, puzzles: moviePuzzles },
        { category: Category.SONGS, difficulty: Difficulty.EASY, puzzles: songPuzzles },
        { category: Category.SONGS, difficulty: Difficulty.MEDIUM, puzzles: songPuzzles },
        { category: Category.SONGS, difficulty: Difficulty.HARD, puzzles: songPuzzles },
        { category: Category.PHRASES, difficulty: Difficulty.EASY, puzzles: phrasePuzzles },
        { category: Category.PHRASES, difficulty: Difficulty.MEDIUM, puzzles: phrasePuzzles },
        { category: Category.PHRASES, difficulty: Difficulty.HARD, puzzles: phrasePuzzles }
      ];

      testCombinations.forEach(({ category, difficulty, puzzles }) => {
        const filteredPuzzles = puzzles.filter(p => 
          p.category === category && p.difficulty === difficulty
        );

        expect(filteredPuzzles.length).toBeGreaterThan(0);
        
        filteredPuzzles.forEach(puzzle => {
          expect(puzzle.category).toBe(category);
          expect(puzzle.difficulty).toBe(difficulty);
        });
      });
    });

    it('should have sufficient puzzle variety for gameplay', () => {
      // Each category should have enough puzzles for a good game session
      expect(moviePuzzles.length).toBeGreaterThanOrEqual(15);
      expect(songPuzzles.length).toBeGreaterThanOrEqual(15);
      expect(phrasePuzzles.length).toBeGreaterThanOrEqual(15);

      // Total puzzle count should be substantial
      const totalPuzzles = moviePuzzles.length + songPuzzles.length + phrasePuzzles.length;
      expect(totalPuzzles).toBeGreaterThanOrEqual(45);
    });
  });

  describe('Data integrity across categories', () => {
    it('should have consistent data structure across all categories', () => {
      const allPuzzles = [...moviePuzzles, ...songPuzzles, ...phrasePuzzles];

      allPuzzles.forEach(puzzle => {
        // Basic structure validation
        expect(puzzle).toHaveProperty('id');
        expect(puzzle).toHaveProperty('emojis');
        expect(puzzle).toHaveProperty('answer');
        expect(puzzle).toHaveProperty('category');
        expect(puzzle).toHaveProperty('difficulty');
        expect(puzzle).toHaveProperty('hints');

        // Type validation
        expect(typeof puzzle.id).toBe('string');
        expect(Array.isArray(puzzle.emojis)).toBe(true);
        expect(typeof puzzle.answer).toBe('string');
        expect(Object.values(Category)).toContain(puzzle.category);
        expect(Object.values(Difficulty)).toContain(puzzle.difficulty);
        expect(Array.isArray(puzzle.hints)).toBe(true);

        // Content validation
        expect(puzzle.id.trim()).not.toBe('');
        expect(puzzle.emojis.length).toBeGreaterThan(0);
        expect(puzzle.answer.trim()).not.toBe('');
        expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
      });
    });

    it('should have unique identifiers across all categories', () => {
      const allPuzzles = [...moviePuzzles, ...songPuzzles, ...phrasePuzzles];
      const allIds = allPuzzles.map(p => p.id);
      const uniqueIds = new Set(allIds);

      expect(allIds.length).toBe(uniqueIds.size);
    });
  });
});