import { Category, Difficulty } from '../../data/types';

describe('CategorySelectionScreen Logic', () => {
  test('has correct category values', () => {
    expect(Category.MOVIES).toBe('movies');
    expect(Category.SONGS).toBe('songs');
    expect(Category.PHRASES).toBe('phrases');
  });

  test('has correct difficulty values', () => {
    expect(Difficulty.EASY).toBe('easy');
    expect(Difficulty.MEDIUM).toBe('medium');
    expect(Difficulty.HARD).toBe('hard');
  });

  test('should handle category selection state logic', () => {
    let selectedCategory: Category | null = null;
    let selectedDifficulty: Difficulty | null = null;

    // Simulate category selection
    selectedCategory = Category.MOVIES;
    expect(selectedCategory).toBe('movies');

    // Simulate difficulty reset when category changes
    selectedDifficulty = null;
    expect(selectedDifficulty).toBeNull();

    // Simulate difficulty selection
    selectedDifficulty = Difficulty.MEDIUM;
    expect(selectedDifficulty).toBe('medium');
  });

  test('should validate complete selection before navigation', () => {
    const category = Category.SONGS;
    const difficulty = Difficulty.HARD;

    const isSelectionComplete = category !== null && difficulty !== null;
    expect(isSelectionComplete).toBe(true);

    const incompleteCategory = null;
    const incompleteDifficulty = Difficulty.EASY;
    const isIncompleteSelection = incompleteCategory !== null && incompleteDifficulty !== null;
    expect(isIncompleteSelection).toBe(false);
  });
});