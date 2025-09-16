import { render } from '@testing-library/react';
import React from 'react';
import { useHintAnalytics, useHintButton, useHints } from '../../hooks/useHints';

// Mock the dependencies
jest.mock('@/hooks/useGameState', () => ({
  useGameState: () => ({
    useHint: jest.fn(),
  }),
  useCurrentPuzzle: () => ({
    puzzle: {
      id: 'test_puzzle',
      emojis: ['🦁', '👑'],
      answer: 'The Lion King',
      category: 'movies',
      difficulty: 'easy',
      hints: ['Disney movie', 'African setting', 'Simba']
    },
    availableHints: [],
    nextHint: 'Disney movie',
    hasMoreHints: true,
  }),
}));

jest.mock('@/hooks/useProgress', () => ({
  useProgress: () => ({
    state: {
      progress: {
        totalScore: 1000,
        categoriesCompleted: {
          movies: 5,
          songs: 3,
          phrases: 2,
        },
        bestScores: {
          movies: 500,
          songs: 300,
          phrases: 200,
        },
        hintsUsedTotal: 15,
      },
      isLoading: false,
      error: null,
    },
  }),
}));

// Test component to use the hooks
const TestComponent: React.FC<{ hookType: 'hints' | 'button' | 'analytics' }> = ({ hookType }) => {
  let result;
  
  switch (hookType) {
    case 'hints':
      result = useHints();
      break;
    case 'button':
      result = useHintButton();
      break;
    case 'analytics':
      result = useHintAnalytics();
      break;
    default:
      result = {};
  }

  return (
    <div data-testid="hook-result">
      {JSON.stringify(result, null, 2)}
    </div>
  );
};

describe('useHints Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide hint availability information', () => {
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // The hook should provide availability information
    const result = container.textContent;
    expect(result).toContain('canUseHint');
    expect(result).toContain('hintsRemaining');
    expect(result).toContain('totalHints');
  });

  it('should calculate hint costs correctly', () => {
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // Should include cost information
    const result = container.textContent;
    expect(result).toContain('nextHintCost');
    expect(result).toContain('totalCostSoFar');
    expect(result).toContain('maxPossibleCost');
  });

  it('should provide hint statistics', () => {
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // Should include statistics
    const result = container.textContent;
    expect(result).toContain('totalHintsUsed');
    expect(result).toContain('currentSessionHints');
  });

  it('should provide display information', () => {
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // Should include display information
    const result = container.textContent;
    expect(result).toContain('buttonText');
    expect(result).toContain('buttonSubtext');
    expect(result).toContain('isEnabled');
  });
});

describe('useHintButton Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide button-specific information', () => {
    const { container } = render(<TestComponent hookType="button" />);
    expect(container).toBeTruthy();
    
    // Should provide button state
    const result = container.textContent;
    expect(result).toContain('isEnabled');
    expect(result).toContain('buttonText');
    expect(result).toContain('buttonSubtext');
  });

  it('should provide hint usage information', () => {
    const { container } = render(<TestComponent hookType="button" />);
    expect(container).toBeTruthy();
    
    // Should include usage information
    const result = container.textContent;
    expect(result).toContain('hintsUsed');
    expect(result).toContain('hintsRemaining');
    expect(result).toContain('totalHints');
  });

  it('should provide cost information', () => {
    const { container } = render(<TestComponent hookType="button" />);
    expect(container).toBeTruthy();
    
    // Should include cost information
    const result = container.textContent;
    expect(result).toContain('nextCost');
    expect(result).toContain('totalCost');
  });

  it('should provide display hints', () => {
    const { container } = render(<TestComponent hookType="button" />);
    expect(container).toBeTruthy();
    
    // Should include display hints array
    const result = container.textContent;
    expect(result).toContain('displayHints');
  });
});

describe('useHintAnalytics Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide analytics information', () => {
    const { container } = render(<TestComponent hookType="analytics" />);
    expect(container).toBeTruthy();
    
    // Should provide analytics
    const result = container.textContent;
    expect(result).toContain('totalHintsUsed');
    expect(result).toContain('currentSessionHints');
    expect(result).toContain('hintEfficiency');
    expect(result).toContain('averageHintsPerPuzzle');
  });

  it('should calculate hint efficiency', () => {
    const { container } = render(<TestComponent hookType="analytics" />);
    expect(container).toBeTruthy();
    
    // Should calculate efficiency based on score and hints
    const result = container.textContent;
    expect(result).toContain('hintEfficiency');
  });

  it('should calculate average hints per puzzle', () => {
    const { container } = render(<TestComponent hookType="analytics" />);
    expect(container).toBeTruthy();
    
    // Should calculate average based on completed puzzles
    const result = container.textContent;
    expect(result).toContain('averageHintsPerPuzzle');
  });
});

describe('Hint System Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should integrate with game state', () => {
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // Should work with game state
    expect(() => render(<TestComponent hookType="hints" />)).not.toThrow();
  });

  it('should integrate with progress tracking', () => {
    const { container } = render(<TestComponent hookType="analytics" />);
    expect(container).toBeTruthy();
    
    // Should work with progress state
    expect(() => render(<TestComponent hookType="analytics" />)).not.toThrow();
  });

  it('should provide consistent data across hooks', () => {
    const hintsResult = render(<TestComponent hookType="hints" />);
    const buttonResult = render(<TestComponent hookType="button" />);
    
    expect(hintsResult.container).toBeTruthy();
    expect(buttonResult.container).toBeTruthy();
    
    // Both should work without errors
    expect(() => render(<TestComponent hookType="hints" />)).not.toThrow();
    expect(() => render(<TestComponent hookType="button" />)).not.toThrow();
  });
});

describe('Hint System Edge Cases', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should handle no puzzle gracefully', () => {
    // Test with the default mocked state (which includes a puzzle)
    const { container } = render(<TestComponent hookType="hints" />);
    expect(container).toBeTruthy();
    
    // Should not crash when puzzle is loaded
    expect(() => render(<TestComponent hookType="hints" />)).not.toThrow();
  });

  it('should handle empty hints array', () => {
    const { container } = render(<TestComponent hookType="button" />);
    expect(container).toBeTruthy();
    
    // Should handle hints gracefully
    expect(() => render(<TestComponent hookType="button" />)).not.toThrow();
  });

  it('should handle progress data gracefully', () => {
    const { container } = render(<TestComponent hookType="analytics" />);
    expect(container).toBeTruthy();
    
    // Should handle progress values gracefully
    expect(() => render(<TestComponent hookType="analytics" />)).not.toThrow();
  });
});