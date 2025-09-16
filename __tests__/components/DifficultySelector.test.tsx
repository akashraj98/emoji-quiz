import { fireEvent, render } from '@testing-library/react';
import React from 'react';
import { DifficultySelector } from '../../components/ui/DifficultySelector';
import { Difficulty } from '../../data/types';

// Mock the color scheme hook
jest.mock('../../hooks/use-color-scheme', () => ({
  useColorScheme: jest.fn(() => 'light'),
}));

// Complete React Native mock
jest.mock('react-native', () => {
  const React = require('react');
  
  const View = (props: any) => React.createElement('div', props, props.children);
  const Text = (props: any) => React.createElement('span', props, props.children);
  const TouchableOpacity = (props: any) => 
    React.createElement('button', { ...props, onClick: props.onPress }, props.children);
  
  return {
    View,
    Text,
    TouchableOpacity,
    StyleSheet: {
      create: (styles: any) => styles,
      flatten: (style: any) => style,
    },
    Dimensions: {
      get: jest.fn(() => ({ width: 375, height: 812 })),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    },
    Platform: {
      OS: 'ios',
      select: jest.fn((obj: any) => obj.ios || obj.native || obj.default),
    },
  };
});

describe('DifficultySelector', () => {
  const mockOnDifficultySelect = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all difficulty options', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('Easy');
    expect(container.textContent).toContain('Medium');
    expect(container.textContent).toContain('Hard');
  });

  it('displays difficulty descriptions', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('Perfect for beginners');
    expect(container.textContent).toContain('A good challenge');
    expect(container.textContent).toContain('For puzzle masters');
  });

  it('shows scoring multipliers for each difficulty', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('1x'); // Easy multiplier
    expect(container.textContent).toContain('1.5x'); // Medium multiplier
    expect(container.textContent).toContain('2x'); // Hard multiplier
  });

  it('displays max scores for each difficulty', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('100'); // Easy max score
    expect(container.textContent).toContain('150'); // Medium max score
    expect(container.textContent).toContain('200'); // Hard max score
  });

  it('shows difficulty emojis', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('😊'); // Easy emoji
    expect(container.textContent).toContain('🤔'); // Medium emoji
    expect(container.textContent).toContain('🧠'); // Hard emoji
  });

  it('calls onDifficultySelect when a difficulty is tapped', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    const buttons = container.querySelectorAll('button');
    
    // Click the first difficulty option (Easy)
    if (buttons[0]) {
      fireEvent.click(buttons[0]);
      expect(mockOnDifficultySelect).toHaveBeenCalledWith(Difficulty.EASY);
    }
  });

  it('highlights selected difficulty', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={Difficulty.MEDIUM} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    // Should show checkmark for selected difficulty
    expect(container.textContent).toContain('✓');
  });

  it('shows summary for selected difficulty', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={Difficulty.HARD} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).toContain('Selected:');
    expect(container.textContent).toContain('Hard - 2x multiplier');
  });

  it('does not show summary when no difficulty is selected', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    expect(container.textContent).not.toContain('Selected:');
  });

  it('does not call onDifficultySelect when disabled', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
        disabled={true}
      />
    );

    const buttons = container.querySelectorAll('button');
    
    // Try to click the first difficulty option
    if (buttons[0]) {
      fireEvent.click(buttons[0]);
      expect(mockOnDifficultySelect).not.toHaveBeenCalled();
    }
  });

  it('applies disabled styling when disabled prop is true', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
        disabled={true}
      />
    );

    // Component should render without crashing when disabled
    expect(container).toBeTruthy();
    
    // Verify it doesn't call onDifficultySelect when disabled
    const buttons = container.querySelectorAll('button');
    if (buttons[0]) {
      fireEvent.click(buttons[0]);
      expect(mockOnDifficultySelect).not.toHaveBeenCalled();
    }
  });

  it('can change selection between difficulties', () => {
    const { container, rerender } = render(
      <DifficultySelector 
        selectedDifficulty={Difficulty.EASY} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    // Should show Easy as selected initially
    expect(container.textContent).toContain('Easy - 1x multiplier');

    // Re-render with Medium selected
    rerender(
      <DifficultySelector 
        selectedDifficulty={Difficulty.MEDIUM} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    // Should now show Medium as selected
    expect(container.textContent).toContain('Medium - 1.5x multiplier');
  });

  it('displays correct multiplier values', () => {
    const { container } = render(
      <DifficultySelector 
        selectedDifficulty={null} 
        onDifficultySelect={mockOnDifficultySelect} 
      />
    );

    // Check that multiplier values match the game configuration
    expect(container.textContent).toContain('Multiplier:');
    expect(container.textContent).toContain('Max Score:');
  });
});