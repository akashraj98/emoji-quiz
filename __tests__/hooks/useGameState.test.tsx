import { act, renderHook } from '@testing-library/react-hooks';
import React from 'react';
import { Category, Difficulty, Puzzle } from '../../data/types';
import { GameProvider, useCurrentPuzzle, useGameState, useGameStatus } from '../../hooks/useGameState';

// Mock puzzle for testing
const mockPuzzle: Puzzle = {
  id: 'test-1',
  emojis: ['🎬', '🦁', '👑'],
  answer: 'The Lion King',
  category: Category.MOVIES,
  difficulty: Difficulty.EASY,
  hints: ['Disney movie', 'About a lion', 'Simba is the main character'],
};

// Wrapper component for testing hooks
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GameProvider>{children}</GameProvider>
);

describe('useGameState', () => {
  it('should initialize with default state', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    expect(result.current.state.currentPuzzle).toBeNull();
    expect(result.current.state.score).toBe(0);
    expect(result.current.state.hintsUsed).toBe(0);
    expect(result.current.state.puzzlesCompleted).toBe(0);
    expect(result.current.state.category).toBe(Category.MOVIES);
    expect(result.current.state.difficulty).toBe(Difficulty.EASY);
    expect(result.current.state.isGameActive).toBe(false);
  });

  it('should initialize game with category and difficulty', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.SONGS, Difficulty.HARD);
    });

    expect(result.current.state.category).toBe(Category.SONGS);
    expect(result.current.state.difficulty).toBe(Difficulty.HARD);
    expect(result.current.state.isGameActive).toBe(true);
    expect(result.current.state.score).toBe(0);
    expect(result.current.state.puzzlesCompleted).toBe(0);
  });

  it('should load a puzzle', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.loadPuzzle(mockPuzzle);
    });

    expect(result.current.state.currentPuzzle).toEqual(mockPuzzle);
    expect(result.current.state.hintsUsed).toBe(0);
  });

  it('should handle correct answer submission', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.MOVIES, Difficulty.EASY);
      result.current.loadPuzzle(mockPuzzle);
    });

    const initialScore = result.current.state.score;
    const initialCompleted = result.current.state.puzzlesCompleted;

    act(() => {
      result.current.submitAnswer('The Lion King', true);
    });

    expect(result.current.state.score).toBeGreaterThan(initialScore);
    expect(result.current.state.puzzlesCompleted).toBe(initialCompleted + 1);
  });

  it('should handle incorrect answer submission', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.MOVIES, Difficulty.EASY);
      result.current.loadPuzzle(mockPuzzle);
    });

    const initialScore = result.current.state.score;
    const initialCompleted = result.current.state.puzzlesCompleted;

    act(() => {
      result.current.submitAnswer('Wrong Answer', false);
    });

    expect(result.current.state.score).toBe(initialScore);
    expect(result.current.state.puzzlesCompleted).toBe(initialCompleted);
  });

  it('should handle hint usage', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.loadPuzzle(mockPuzzle);
    });

    expect(result.current.state.hintsUsed).toBe(0);

    act(() => {
      result.current.useHint();
    });

    expect(result.current.state.hintsUsed).toBe(1);

    act(() => {
      result.current.useHint();
    });

    expect(result.current.state.hintsUsed).toBe(2);
  });

  it('should calculate score with hint penalty', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.MOVIES, Difficulty.EASY);
      result.current.loadPuzzle(mockPuzzle);
      result.current.useHint();
      result.current.useHint();
    });

    const initialScore = result.current.state.score;

    act(() => {
      result.current.submitAnswer('The Lion King', true);
    });

    // Score should be base score (100) minus hint penalty (2 * 10 = 20) = 80
    expect(result.current.state.score).toBe(initialScore + 80);
  });

  it('should handle next puzzle action', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.loadPuzzle(mockPuzzle);
      result.current.useHint();
    });

    expect(result.current.state.currentPuzzle).toEqual(mockPuzzle);
    expect(result.current.state.hintsUsed).toBe(1);

    act(() => {
      result.current.nextPuzzle();
    });

    expect(result.current.state.currentPuzzle).toBeNull();
    expect(result.current.state.hintsUsed).toBe(0);
  });

  it('should handle end game action', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.MOVIES, Difficulty.EASY);
      result.current.loadPuzzle(mockPuzzle);
    });

    expect(result.current.state.isGameActive).toBe(true);
    expect(result.current.state.currentPuzzle).toEqual(mockPuzzle);

    act(() => {
      result.current.endGame();
    });

    expect(result.current.state.isGameActive).toBe(false);
    expect(result.current.state.currentPuzzle).toBeNull();
  });

  it('should handle reset game action', () => {
    const { result } = renderHook(() => useGameState(), { wrapper });

    act(() => {
      result.current.initializeGame(Category.SONGS, Difficulty.HARD);
      result.current.loadPuzzle(mockPuzzle);
      result.current.useHint();
      result.current.submitAnswer('The Lion King', true);
    });

    expect(result.current.state.score).toBeGreaterThan(0);
    expect(result.current.state.puzzlesCompleted).toBeGreaterThan(0);
    expect(result.current.state.hintsUsed).toBeGreaterThan(0);

    act(() => {
      result.current.resetGame();
    });

    expect(result.current.state.score).toBe(0);
    expect(result.current.state.puzzlesCompleted).toBe(0);
    expect(result.current.state.hintsUsed).toBe(0);
    expect(result.current.state.currentPuzzle).toBeNull();
    expect(result.current.state.isGameActive).toBe(false);
    // Should preserve category and difficulty
    expect(result.current.state.category).toBe(Category.SONGS);
    expect(result.current.state.difficulty).toBe(Difficulty.HARD);
  });
});

describe('useGameStatus', () => {
  it('should return correct game status', () => {
    const { result } = renderHook(() => useGameStatus(), { wrapper });

    expect(result.current.isGameActive).toBe(false);
    expect(result.current.hasCurrentPuzzle).toBe(false);
    expect(result.current.canUseHint).toBe(false);
    expect(result.current.currentScore).toBe(0);
    expect(result.current.puzzlesCompleted).toBe(0);
    expect(result.current.hintsUsed).toBe(0);
  });

  it('should update status when game is initialized', () => {
    const { result } = renderHook(() => {
      const gameState = useGameState();
      const gameStatus = useGameStatus();
      return { gameState, gameStatus };
    }, { wrapper });

    act(() => {
      result.current.gameState.initializeGame(Category.PHRASES, Difficulty.MEDIUM);
      result.current.gameState.loadPuzzle(mockPuzzle);
    });

    expect(result.current.gameStatus.isGameActive).toBe(true);
    expect(result.current.gameStatus.hasCurrentPuzzle).toBe(true);
    expect(result.current.gameStatus.canUseHint).toBe(true);
    expect(result.current.gameStatus.category).toBe(Category.PHRASES);
    expect(result.current.gameStatus.difficulty).toBe(Difficulty.MEDIUM);
  });

  it('should track hint availability correctly', () => {
    const { result } = renderHook(() => {
      const gameState = useGameState();
      const gameStatus = useGameStatus();
      return { gameState, gameStatus };
    }, { wrapper });

    act(() => {
      result.current.gameState.loadPuzzle(mockPuzzle);
    });

    expect(result.current.gameStatus.canUseHint).toBe(true);

    // Use all available hints
    act(() => {
      result.current.gameState.useHint();
      result.current.gameState.useHint();
      result.current.gameState.useHint();
    });

    expect(result.current.gameStatus.canUseHint).toBe(false);
    expect(result.current.gameStatus.hintsUsed).toBe(3);
  });
});

describe('useCurrentPuzzle', () => {
  it('should return null puzzle when no puzzle is loaded', () => {
    const { result } = renderHook(() => useCurrentPuzzle(), { wrapper });

    expect(result.current.puzzle).toBeNull();
    expect(result.current.availableHints).toEqual([]);
    expect(result.current.nextHint).toBeNull();
    expect(result.current.hasMoreHints).toBe(false);
  });

  it('should return puzzle information when puzzle is loaded', () => {
    const { result } = renderHook(() => {
      const gameState = useGameState();
      const currentPuzzle = useCurrentPuzzle();
      return { gameState, currentPuzzle };
    }, { wrapper });

    act(() => {
      result.current.gameState.loadPuzzle(mockPuzzle);
    });

    expect(result.current.currentPuzzle.puzzle).toEqual(mockPuzzle);
    expect(result.current.currentPuzzle.availableHints).toEqual([]);
    expect(result.current.currentPuzzle.nextHint).toBe('Disney movie');
    expect(result.current.currentPuzzle.hasMoreHints).toBe(true);
  });

  it('should track hint progression correctly', () => {
    const { result } = renderHook(() => {
      const gameState = useGameState();
      const currentPuzzle = useCurrentPuzzle();
      return { gameState, currentPuzzle };
    }, { wrapper });

    act(() => {
      result.current.gameState.loadPuzzle(mockPuzzle);
    });

    // Use first hint
    act(() => {
      result.current.gameState.useHint();
    });

    expect(result.current.currentPuzzle.availableHints).toEqual(['Disney movie']);
    expect(result.current.currentPuzzle.nextHint).toBe('About a lion');
    expect(result.current.currentPuzzle.hasMoreHints).toBe(true);

    // Use second hint
    act(() => {
      result.current.gameState.useHint();
    });

    expect(result.current.currentPuzzle.availableHints).toEqual(['Disney movie', 'About a lion']);
    expect(result.current.currentPuzzle.nextHint).toBe('Simba is the main character');
    expect(result.current.currentPuzzle.hasMoreHints).toBe(true);

    // Use third hint
    act(() => {
      result.current.gameState.useHint();
    });

    expect(result.current.currentPuzzle.availableHints).toEqual([
      'Disney movie',
      'About a lion',
      'Simba is the main character',
    ]);
    expect(result.current.currentPuzzle.nextHint).toBeNull();
    expect(result.current.currentPuzzle.hasMoreHints).toBe(false);
  });
});

describe('GameProvider', () => {
  it('should throw error when useGameState is used outside provider', () => {
    // Mock console.error to suppress error output during test
    const originalError = console.error;
    console.error = jest.fn();

    try {
      const { result } = renderHook(() => useGameState());
      
      // If we get here, the hook didn't throw during render
      // Check if there's an error in the result
      expect(result.error).toBeDefined();
      expect((result.error as Error)?.message).toBe('useGameState must be used within a GameProvider');
    } catch (error) {
      // If renderHook throws, check the error message
      expect((error as Error).message).toBe('useGameState must be used within a GameProvider');
    } finally {
      console.error = originalError;
    }
  });
});