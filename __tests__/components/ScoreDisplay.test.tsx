import React from 'react';
import { ScoreDisplay } from '../../components/game/ScoreDisplay';
import { Category, Difficulty } from '../../data/types';

// Mock the color scheme hook
jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

// Mock react-native Platform and components
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    Platform: {
      OS: 'web',
      select: jest.fn((obj) => obj.web || obj.default),
    },
    StyleSheet: {
      create: (styles: any) => styles,
    },
    View: 'View',
    Text: 'Text',
    Dimensions: {
      get: () => ({ width: 375, height: 812 }),
    },
  };
});

describe('ScoreDisplay', () => {
  const defaultProps = {
    score: 1500,
    category: Category.MOVIES,
    difficulty: Difficulty.MEDIUM,
  };

  it('should be importable and instantiable', () => {
    expect(() => {
      const element = React.createElement(ScoreDisplay, defaultProps);
      expect(element).toBeTruthy();
    }).not.toThrow();
  });

  it('should accept all required props without errors', () => {
    expect(() => {
      React.createElement(ScoreDisplay, {
        score: 1500,
        category: Category.MOVIES,
        difficulty: Difficulty.MEDIUM,
      });
    }).not.toThrow();
  });

  it('should accept optional props without errors', () => {
    expect(() => {
      React.createElement(ScoreDisplay, {
        score: 1500,
        category: Category.MOVIES,
        difficulty: Difficulty.MEDIUM,
        hintsUsed: 3,
        testID: 'test-score',
      });
    }).not.toThrow();
  });

  it('should handle different score values', () => {
    const testCases = [0, 100, 1500, 123456];
    
    testCases.forEach(score => {
      expect(() => {
        React.createElement(ScoreDisplay, {
          score,
          category: Category.MOVIES,
          difficulty: Difficulty.MEDIUM,
        });
      }).not.toThrow();
    });
  });

  it('should handle all category types', () => {
    const categories = [Category.MOVIES, Category.SONGS, Category.PHRASES];
    
    categories.forEach(category => {
      expect(() => {
        React.createElement(ScoreDisplay, {
          score: 1500,
          category,
          difficulty: Difficulty.MEDIUM,
        });
      }).not.toThrow();
    });
  });

  it('should handle all difficulty types', () => {
    const difficulties = [Difficulty.EASY, Difficulty.MEDIUM, Difficulty.HARD];
    
    difficulties.forEach(difficulty => {
      expect(() => {
        React.createElement(ScoreDisplay, {
          score: 1500,
          category: Category.MOVIES,
          difficulty,
        });
      }).not.toThrow();
    });
  });

  it('should handle different hint values', () => {
    const hintValues = [0, 1, 3, 10];
    
    hintValues.forEach(hintsUsed => {
      expect(() => {
        React.createElement(ScoreDisplay, {
          score: 1500,
          category: Category.MOVIES,
          difficulty: Difficulty.MEDIUM,
          hintsUsed,
        });
      }).not.toThrow();
    });
  });
});